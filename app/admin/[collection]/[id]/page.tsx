import Link from "next/link";
import { notFound } from "next/navigation";

import DocForm, { type Options } from "@/components/admin/DocForm";
import { finishes } from "@/content/designs";
import { collections } from "@/lib/cms/collections";
import { defaults, isCollection, type Doc } from "@/lib/cms/defaults";
import { listMedia } from "@/lib/cms/media";
import { blank, templateOf } from "@/lib/cms/shape";
import { readCollection } from "@/lib/cms/store";
import { requireUser } from "@/lib/portal/auth";

const images = (value: unknown): string[] =>
  typeof value === "string" ? (/^\/(img|hero|slabs|media)\/[^?]+$/.test(value) ? [value] : []) : value && typeof value === "object" ? Object.values(value).flatMap(images) : [];

const choice = (...values: string[]) => values.map((v) => ({ value: v, label: v }));

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function DocPage({ params }: { params: Promise<{ collection: string; id: string }> }) {
  await requireUser("manager", "editor");
  const { collection, id: raw } = await params;
  if (!isCollection(collection)) notFound();
  const info = collections[collection];
  const id = raw === "_new" ? null : decodeURIComponent(raw);
  const [docs, products, brands, parts, banners, media] = await Promise.all([
    readCollection(collection), readCollection("products"), readCollection("brands"), readCollection("parts"), readCollection("banners"), listMedia(),
  ]);
  const doc = id === null ? undefined : docs.find((d) => d.id === id);
  if (id === null ? !info.editable : !doc) notFound();

  const extra = collection === "custom" ? [{ id: "", title: "", eyebrow: "", lead: "", sections: [{ heading: "", body: "" }], seo: { title: "", description: "" } }] : [];
  const template = info.editable ? templateOf([...(defaults[collection] as Doc[]), ...docs, ...extra]) : templateOf([doc]);

  const options: Options = {
    images: [...new Set([...media.map((m) => `/media/${m.id}`), ...images([products, banners, docs, defaults.pages])])],
    products: products.map((p) => ({ value: p.id, label: String(p.name) })),
    selects: {
      finish: choice(...finishes),
      look: choice("Marble", "Stone", "Color"),
      basisTag: choice("FLORIM-STATED", "NAMED COUNTERPART", "VISUAL COMPARISON", "DESIGN COLOR"),
      brandSlug: brands.map((b) => ({ value: b.id, label: String(b.name) })),
      ...(collection === "products" && { part: parts.map((p) => ({ value: p.id, label: String(p.title) })) }),
    },
  };

  return (
    <div>
      <Link href={`/admin/${collection}`} className="text-[13px] text-sage underline underline-offset-4">All {info.label.toLowerCase()}</Link>
      <h1 className="display-h2 mb-2 mt-3">{doc ? info.name(doc) || doc.id : `New ${info.one}`}</h1>
      <p className="mb-8 text-[14px] text-sage">
        Put *asterisks* around words in a heading to set them in the accent italic.
        {info.path && doc && (
          <>
            {" "}
            <Link href={info.path(doc.id)} target="_blank" className="underline underline-offset-4">View on the website</Link>
          </>
        )}
      </p>
      <DocForm key={id ?? "new"} collection={collection} id={id} template={template} initial={doc ?? blank(template)} options={options} addressKey={info.key} />
    </div>
  );
}
