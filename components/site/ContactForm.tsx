"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contact } from "@/content/surfaces";
import { cn } from "@/lib/utils";

const topics = [
  { id: "samples", label: "Request samples" },
  { id: "quote", label: "Project quote" },
  { id: "trade", label: "Trade account / pricing" },
  { id: "visit", label: "Plan a slab-yard visit" },
  { id: "other", label: "Something else" },
];

const field =
  "w-full border border-line bg-off-white px-4 py-3.5 text-[15px] text-ink outline-none transition-colors placeholder:text-sage/70 focus:border-forest";

/**
 * No backend yet: submitting opens the visitor's email app with the request
 * pre-filled and addressed to Atelier Surfaces. Swap for an API route or
 * form service when one is chosen.
 */
export default function ContactForm() {
  const sp = useSearchParams();
  const topic = sp.get("topic") ?? undefined;
  const design = sp.get("design") ?? undefined;
  const [t, setT] = React.useState(topics.some((x) => x.id === topic) ? topic! : "samples");
  const [sent, setSent] = React.useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const label = topics.find((x) => x.id === t)?.label ?? "Enquiry";
    const lines: string[] = [`Topic: ${label}`, `Name: ${get("name")}`];
    if (get("company")) lines.push(`Company: ${get("company")}`);
    lines.push(`Role: ${get("role")}`, `Email: ${get("email")}`);
    if (get("phone")) lines.push(`Phone: ${get("phone")}`);
    if (t === "quote") {
      if (get("location")) lines.push(`Project city / ZIP: ${get("location")}`);
      if (get("timing")) lines.push(`Target installation date: ${get("timing")}`);
      if (get("application")) lines.push(`Application: ${get("application")}`);
      if (get("count")) lines.push(`Estimated slab count: ${get("count")}`);
      if (get("help")) lines.push(`Looking for: ${get("help")}`);
    }
    if (get("designs")) lines.push(`Designs / finish / article number: ${get("designs")}`);
    lines.push("", get("message"));
    const body = lines.join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Florim Stone: ${label}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7">
      <fieldset>
        <legend className="eyebrow mb-3 text-sage">I would like to</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={t === x.id}
              onClick={() => setT(x.id)}
              className={cn(
                "border px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] transition-colors",
                t === x.id ? "border-forest bg-forest text-off-white" : "border-line text-ink/70 hover:border-ink hover:text-ink",
              )}
            >
              {x.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-2 block text-sage">Name *</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block text-sage">Email *</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block text-sage">Company</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block text-sage">Phone</span>
          <input name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
        <label className="block sm:col-span-2">
          <span className="eyebrow mb-2 block text-sage">I am a</span>
          <select name="role" defaultValue="Homeowner" className={field}>
            {["Homeowner", "Designer / architect", "Builder / remodeler", "Fabricator / stone shop", "Other"].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        {t === "quote" && (
          <>
            <label className="block">
              <span className="eyebrow mb-2 block text-sage">Project city / ZIP</span>
              <input name="location" className={field} />
            </label>
            <label className="block">
              <span className="eyebrow mb-2 block text-sage">Target installation date</span>
              <input name="timing" placeholder="e.g. March 2027" className={field} />
            </label>
            <label className="block">
              <span className="eyebrow mb-2 block text-sage">Application</span>
              <input name="application" placeholder="Countertop, backsplash, vanity, etc." className={field} />
            </label>
            <label className="block">
              <span className="eyebrow mb-2 block text-sage">Estimated slab count, if known</span>
              <input name="count" className={field} />
            </label>
            <label className="block sm:col-span-2">
              <span className="eyebrow mb-2 block text-sage">I am looking for</span>
              <select name="help" defaultValue="Quote" className={field}>
                {["Quote", "Samples", "Slab-yard visit"].map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
          </>
        )}
        <label className="block sm:col-span-2">
          <span className="eyebrow mb-2 block text-sage">Designs of interest</span>
          <input name="designs" defaultValue={design} placeholder={t === "quote" ? "Design, finish or article number" : "e.g. Verde Alpi, Eternal Gold A"} className={field} />
        </label>
        <label className="block sm:col-span-2">
          <span className="eyebrow mb-2 block text-sage">{t === "quote" ? "Approximate dimensions / additional notes" : "Tell us about the project"}</span>
          <textarea name="message" rows={5} className={field} />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <Button type="submit" size="lg">
          Send request <Send />
        </Button>
        {sent && (
          <p role="status" className="text-[14px] text-forest">
            Your email app should now be open with the request ready to send. If not, write to {contact.email}.
          </p>
        )}
      </div>
    </form>
  );
}
