"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { collections, reserved } from "@/lib/cms/collections";
import { defaults, isCollection, type Doc } from "@/lib/cms/defaults";
import { deleteImage, saveImage } from "@/lib/cms/media";
import { coerce, templateOf } from "@/lib/cms/shape";
import { readCollection, removeDoc, reorder, seed, writeDoc } from "@/lib/cms/store";
import { requireUser } from "@/lib/portal/auth";

const editor = () => requireUser("manager", "editor");

export type SaveResult = { error?: string; id?: string };

export async function saveDoc(collection: string, id: string | null, data: unknown): Promise<SaveResult> {
  const user = await editor();
  if (!isCollection(collection)) return { error: "Unknown section." };
  const info = collections[collection];
  if (id === null && !info.editable) return { error: "Entries cannot be added here." };

  try {
    const existing = await readCollection(collection);
    const current = id === null ? undefined : existing.find((d) => d.id === id);
    if (id !== null && !current) return { error: "That entry no longer exists." };
    const template = templateOf([...(defaults[collection] as Doc[]), ...existing, ...(collection === "custom" ? [customTemplate] : [])]);
    // Fixed slots keep their own shape; collections share one.
    const doc = coerce(info.editable ? template : current, data) as Record<string, unknown>;

    let docId = id;
    if (docId === null) {
      docId = String((data as Record<string, unknown>)[info.key!] ?? "").trim();
      if (collection === "banners") {
        if (!/^\/[a-z0-9-/]{1,120}$/.test(docId)) return { error: "Enter the page address, starting with /." };
      } else if (!/^[a-z0-9-]{1,80}$/.test(docId)) return { error: "The web address may use lower-case letters, numbers and hyphens only." };
      if (existing.some((d) => d.id === docId)) return { error: "That web address is already used." };
      if (collection === "custom" && reserved.includes(docId)) return { error: "The site already uses that address." };
    }
    // The address of a saved entry never changes: links would break.
    if (info.key === "part") doc.part = Number(docId);
    else if (info.key) doc[info.key] = docId;

    complete(collection, doc);
    if (collection === "products") {
      const codes = (doc.codes ?? []) as { sku: string }[];
      if (!codes.length || codes.some((c) => !/^[A-Za-z0-9-]{1,30}$/.test(c.sku))) return { error: "Each product needs at least one finish with an article number." };
      const taken = new Set(existing.filter((d) => d.id !== docId).flatMap((d) => (d.codes as { sku: string }[]).map((c) => c.sku)));
      if (codes.some((c) => taken.has(c.sku))) return { error: "Another product already uses that article number." };
      doc.href = `/collection/${docId}`;
    }
    if (collection === "settings" && docId === "contact") {
      const c = doc as { email: string; phone: string };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email) || c.phone.replace(/\D/g, "").length < 10) return { error: "Enter a valid email and phone number." };
    }

    await writeDoc(collection, { ...doc, id: docId } as Doc, user.email);
    updateTag("content");
    return { id: docId };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "The change could not be saved." };
  }
}

export async function deleteDoc(f: FormData) {
  await editor();
  const collection = String(f.get("collection"));
  if (!isCollection(collection) || !collections[collection].editable) redirect("/admin");
  const id = String(f.get("id"));
  const docs = await readCollection(collection);
  // The site needs at least one of each of these to build its pages.
  if (docs.length > 1 || collection === "custom") {
    await removeDoc(collection, id);
    updateTag("content");
  }
  redirect(`/admin/${collection}`);
}

export async function moveDoc(f: FormData) {
  await editor();
  const collection = String(f.get("collection"));
  if (!isCollection(collection)) redirect("/admin");
  await reorder(collection, String(f.get("id")), f.get("by") === "-1" ? -1 : 1);
  updateTag("content");
}

export async function uploadImage(f: FormData): Promise<{ url?: string; error?: string }> {
  await editor();
  const file = f.get("file");
  try {
    if (!(file instanceof File)) throw new Error("Choose an image first.");
    return { url: await saveImage(file) };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "The image could not be uploaded." };
  }
}

export async function removeImage(f: FormData) {
  await editor();
  await deleteImage(String(f.get("id")));
  redirect("/admin/media");
}

/** Copies all built-in content into the database, so everything is stored there. */
export async function importContent() {
  await editor();
  for (const c of Object.keys(defaults)) if (isCollection(c)) await seed(c);
  updateTag("content");
  redirect("/admin");
}

/** Refuses entries that would break a page, and fills sensible starting values. */
function complete(collection: string, doc: Record<string, unknown>) {
  const need: Record<string, string> = { products: "name", brands: "name", applications: "name", sets: "title", parts: "title", articles: "title", custom: "title" };
  if (need[collection] && !String(doc[need[collection]] ?? "").trim()) throw new Error(`Enter a ${need[collection]}.`);
  if (collection === "products") {
    doc.brandSlug ||= "florim";
    doc.part ||= 1;
    doc.look ||= "Marble";
    doc.basisTag ||= "VISUAL COMPARISON";
    const palette = (doc.palette ?? []) as string[];
    doc.palette = ["#cfc8bc", "#bdb4a6", "#8d8478", "#a79d8e"].map((c, i) => palette[i] || c);
    for (const code of (doc.codes ?? []) as { finish?: string }[]) code.finish ||= "Matte";
    return;
  }
  if (collection === "articles") doc.date ||= new Date().toISOString().slice(0, 10);
  // Every other picture on the site is required: an empty one breaks its page.
  const missing = (value: unknown, key = ""): boolean =>
    typeof value === "string" ? /^(src|image)$/.test(key) && !value : value && typeof value === "object" ? Object.entries(value).some(([k, v]) => missing(v, k)) : false;
  if (collection !== "custom" && missing(doc)) throw new Error("Choose an image for every picture field.");
}

const customTemplate = { id: "", title: "", eyebrow: "", lead: "", sections: [{ heading: "", body: "" }], seo: { title: "", description: "" } };
