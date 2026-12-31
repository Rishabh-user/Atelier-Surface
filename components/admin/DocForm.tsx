"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Plus, X } from "lucide-react";

import { saveDoc, uploadImage } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { blank } from "@/lib/cms/shape";

export type Options = {
  images: string[];
  products: { value: string; label: string }[];
  selects: Record<string, { value: string; label: string }[]>;
};

type Json = unknown;
type Obj = Record<string, unknown>;

export const input = "w-full border border-line bg-off-white px-3 py-2 text-[14px] text-ink outline-none focus:border-forest";
const iconButton = "inline-flex size-8 shrink-0 items-center justify-center border border-line text-ink hover:border-ink disabled:opacity-30";

const names: Record<string, string> = {
  seo: "Search engine title & description", hero: "Top of the page", t: "Title", c: "Text", q: "Question", a: "Answer", h: "Heading", p: "Paragraphs",
  sku: "Article number", src: "Image", alt: "Image description", href: "Link", slugs: "Designs", designs: "Designs", featured: "Designs shown",
  brandSlug: "Brand", part: "Origins group", basisTag: "Origin basis", basisLabel: "Basis wording", paletteText: "Palette (words)", palette: "Swatch colors",
  pattern: "Short description", codes: "Finishes", h1: "Page heading", lead: "Introduction", crumb: "Menu trail name", cta: "Button",
};
const label = (k: string) => names[k] ?? k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
const longKeys = /^(story|body|lead|copy|intro|description|summary|note|a|c|p|text|answer)$/i;
const designKeys = /^(slugs|featured|designs)$/;
const isImage = (key: string, value: string) => /^(src|image)$/i.test(key) || /^\/(img|hero|slabs|media|brand)\//.test(value);

function ImageField({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: Options }) {
  const [open, setOpen] = React.useState(false);
  const [message, setMessage] = React.useState("");
  const [uploaded, setUploaded] = React.useState<string[]>([]);

  async function upload(file: File | undefined) {
    if (!file) return;
    setMessage("Uploading…");
    const f = new FormData();
    f.set("file", file);
    const result = await uploadImage(f);
    if (result.url) {
      setUploaded((u) => [result.url!, ...u]);
      onChange(result.url);
      setMessage("Uploaded. Save the form to use it.");
    } else setMessage(result.error ?? "Upload failed.");
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {value ? <img src={value} alt="" className="size-16 shrink-0 border border-line object-cover" /> : <span className="size-16 shrink-0 border border-dashed border-line" />}
        <div className="min-w-0 flex-1 space-y-2">
          <input className={input} value={value} onChange={(e) => onChange(e.target.value)} aria-label="Image address" />
          <div className="flex flex-wrap items-center gap-3 text-[13px]">
            <button type="button" className="text-link text-ink" onClick={() => setOpen((v) => !v)}>{open ? "Close library" : "Choose from library"}</button>
            <label className="text-link cursor-pointer text-ink">
              Upload new
              <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => void upload(e.target.files?.[0])} />
            </label>
            <span role="status" className="text-sage">{message}</span>
          </div>
        </div>
      </div>
      {open && (
        <ul className="grid max-h-72 grid-cols-4 gap-2 overflow-y-auto border border-line p-2 sm:grid-cols-6 lg:grid-cols-8">
          {[...new Set([...uploaded, ...options.images])].map((src) => (
            <li key={src}>
              <button type="button" onClick={() => { onChange(src); setOpen(false); }} className="block w-full border border-line hover:border-forest" title={src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={src} loading="lazy" className="aspect-square w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Move({ index, length, onMove, onRemove }: { index: number; length: number; onMove: (by: -1 | 1) => void; onRemove: () => void }) {
  return (
    <div className="flex gap-1">
      <button type="button" className={iconButton} aria-label="Move up" disabled={index === 0} onClick={() => onMove(-1)}><ArrowUp className="size-3.5" /></button>
      <button type="button" className={iconButton} aria-label="Move down" disabled={index === length - 1} onClick={() => onMove(1)}><ArrowDown className="size-3.5" /></button>
      <button type="button" className={iconButton} aria-label="Remove" onClick={onRemove}><X className="size-3.5" /></button>
    </div>
  );
}

const moved = <T,>(list: T[], i: number, by: number) => {
  const next = [...list];
  [next[i], next[i + by]] = [next[i + by], next[i]];
  return next;
};

function Field({ name, template, value, onChange, options }: { name: string; template: Json; value: Json; onChange: (v: Json) => void; options: Options }) {
  if (Array.isArray(template)) {
    const list = Array.isArray(value) ? value : [];
    if (designKeys.test(name)) {
      const chosen = list as string[];
      const title = (v: string) => options.products.find((p) => p.value === v)?.label ?? v;
      return (
        <fieldset className="space-y-2">
          <legend className="eyebrow mb-2 text-sage">{label(name)}</legend>
          {chosen.map((v, i) => (
            <div key={v} className="flex items-center justify-between gap-3 border border-line px-3 py-1.5 text-[14px]">
              {title(v)}
              <Move index={i} length={chosen.length} onMove={(by) => onChange(moved(chosen, i, by))} onRemove={() => onChange(chosen.filter((x) => x !== v))} />
            </div>
          ))}
          <select className={input} value="" aria-label={`Add to ${label(name)}`} onChange={(e) => e.target.value && onChange([...chosen, e.target.value])}>
            <option value="">Add a design…</option>
            {options.products.filter((p) => !chosen.includes(p.value)).map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
        </fieldset>
      );
    }
    const item = template[0] ?? "";
    const grouped = typeof item === "object";
    return (
      <fieldset className="space-y-3">
        <legend className="eyebrow mb-2 text-sage">{label(name)}</legend>
        {list.map((v, i) => (
          <div key={i} className={grouped ? "border border-line bg-ivory/50 p-4" : "flex items-start gap-2"}>
            {grouped && (
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[12px] text-sage">{i + 1}</span>
                <Move index={i} length={list.length} onMove={(by) => onChange(moved(list, i, by))} onRemove={() => onChange(list.filter((_, k) => k !== i))} />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <Field name={name} template={item} value={v} options={options} onChange={(next) => onChange(list.map((x, k) => (k === i ? next : x)))} />
            </div>
            {!grouped && <Move index={i} length={list.length} onMove={(by) => onChange(moved(list, i, by))} onRemove={() => onChange(list.filter((_, k) => k !== i))} />}
          </div>
        ))}
        <button type="button" className="inline-flex items-center gap-1.5 text-[13px] text-forest" onClick={() => onChange([...list, blank(item)])}>
          <Plus className="size-3.5" /> Add
        </button>
      </fieldset>
    );
  }

  if (template && typeof template === "object") {
    const obj = (value ?? {}) as Obj;
    return (
      <div className="space-y-4">
        {Object.entries(template).map(([k, t]) => {
          const child = <Field name={k} template={t} value={obj[k]} options={options} onChange={(v) => onChange({ ...obj, [k]: v })} />;
          if (Array.isArray(t)) return <React.Fragment key={k}>{child}</React.Fragment>;
          return (
            <div key={k}>
              <span className="eyebrow mb-1.5 block text-sage">{label(k)}</span>
              {typeof t === "object" ? <div className="border-l-2 border-line pl-4">{child}</div> : child}
            </div>
          );
        })}
      </div>
    );
  }

  const choices = options.selects[name];
  if (choices) {
    return (
      <select className={input} aria-label={label(name)} value={String(value ?? "")} onChange={(e) => onChange(typeof template === "number" ? Number(e.target.value) : e.target.value)}>
        <option value="">Choose…</option>
        {choices.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
      </select>
    );
  }
  if (typeof template === "number") return <input type="number" className={input} aria-label={label(name)} value={Number(value ?? 0)} onChange={(e) => onChange(Number(e.target.value))} />;
  const text = String(value ?? "");
  if (name === "palette") return <input type="color" aria-label="Color" value={/^#[0-9a-f]{6}$/i.test(text) ? text : "#cccccc"} onChange={(e) => onChange(e.target.value)} />;
  if (isImage(name, text)) return <ImageField value={text} onChange={onChange} options={options} />;
  if (longKeys.test(name) || text.length > 70)
    return <textarea className={input} aria-label={label(name)} rows={Math.min(12, Math.max(3, Math.ceil(text.length / 90) + 1))} value={text} onChange={(e) => onChange(e.target.value)} />;
  return <input className={input} aria-label={label(name)} value={text} onChange={(e) => onChange(e.target.value)} />;
}

export default function DocForm({
  collection,
  id,
  template,
  initial,
  options,
  addressKey,
}: {
  collection: string;
  id: string | null;
  template: Json;
  initial: Json;
  options: Options;
  /** The field holding the entry's address: editable only while the entry is new. */
  addressKey?: string;
}) {
  const [doc, setDoc] = React.useState<Obj>(initial as Obj);
  const [message, setMessage] = React.useState<{ text: string; error?: boolean }>();
  const [pending, start] = React.useTransition();
  const router = useRouter();
  const hidden = new Set(["id", "href", ...(addressKey ? [addressKey] : [])]);
  // "href" is hidden only where it is the product's own address.
  if (collection !== "products") hidden.delete("href");
  const shown = Object.fromEntries(Object.entries(template as Obj).filter(([k]) => !hidden.has(k)));

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const result = await saveDoc(collection, id, doc);
          if (result.error) setMessage({ text: result.error, error: true });
          else if (id === null) router.push(`/admin/${collection}/${encodeURIComponent(result.id!)}`);
          else setMessage({ text: "Saved. The website now shows this." });
        });
      }}
    >
      {id === null && addressKey && (
        <label className="block">
          <span className="eyebrow mb-1.5 block text-sage">
            {collection === "banners" ? "Page address, e.g. /about" : collection === "parts" ? "Group number" : "Web address (lower-case, hyphens). Cannot be changed later"}
          </span>
          <input required className={input} value={String(doc[addressKey] || "")} onChange={(e) => setDoc({ ...doc, [addressKey]: e.target.value })} />
        </label>
      )}
      <Field name="" template={shown} value={doc} onChange={(v) => { setDoc(v as Obj); setMessage(undefined); }} options={options} />
      <div className="sticky bottom-0 flex items-center gap-4 border-t border-line bg-off-white py-4">
        <Button type="submit" size="lg" disabled={pending}>{pending ? "Saving…" : "Save"}</Button>
        {message && <p role="status" className={message.error ? "text-destructive" : "text-forest"}>{message.text}</p>}
      </div>
    </form>
  );
}
