"use client";

import * as React from "react";
import Link from "next/link";
import { Send } from "lucide-react";

import { FormStatus, Honeypot } from "@/components/site/FormStatus";
import { Button } from "@/components/ui/button";
import { useLead } from "@/lib/use-lead";

const field =
  "w-full border border-line bg-off-white px-4 py-3.5 text-[15px] text-ink outline-none transition-colors focus:border-forest";

const inputs = [
  { name: "company", label: "Business name *", required: true, autoComplete: "organization" },
  { name: "name", label: "Contact name *", required: true, autoComplete: "name" },
  { name: "email", label: "Business email *", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone *", type: "tel", required: true, autoComplete: "tel" },
  { name: "city", label: "City and state *", required: true },
  { name: "site", label: "Business website" },
  { name: "years", label: "Years in business" },
  { name: "volume", label: "Estimated slabs per month" },
];

export default function TradeAccountForm() {
  const { status, send } = useLead("trade_account");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [...inputs.map((i) => ({ name: i.name, label: i.label })), { name: "type", label: "Business type" }, { name: "resale", label: "Resale certificate" }, { name: "message", label: "Notes" }]
      .map((i) => [i.label.replace(" *", ""), String(f.get(i.name) ?? "").trim()])
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`);
    void send(f, `Trade account application: ${String(f.get("company"))}`, lines.join("\n"));
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        {inputs.map(({ label, ...p }) => (
          <label key={p.name} className="block">
            <span className="eyebrow mb-2 block text-sage">{label}</span>
            <input {...p} className={field} />
          </label>
        ))}
        <label className="block">
          <span className="eyebrow mb-2 block text-sage">Business type</span>
          <select name="type" className={field}>
            {["Countertop fabricator", "Architect / interior designer", "Kitchen and bath showroom", "Builder / developer", "Remodeling contractor"].map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block text-sage">Resale certificate available?</span>
          <select name="resale" className={field}>
            {["Yes", "No", "Not applicable"].map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="eyebrow mb-2 block text-sage">Anything else we should know</span>
          <textarea name="message" rows={4} className={field} />
        </label>
      </div>
      <p className="text-[13px] text-sage">Do not send tax ID numbers or documents here. We will ask for them securely. See our <Link href="/privacy" className="underline underline-offset-4">privacy policy</Link>.</p>
      <Button type="submit" size="lg" disabled={status === "sending"}>Submit application <Send /></Button>
      <FormStatus status={status} />
    </form>
  );
}
