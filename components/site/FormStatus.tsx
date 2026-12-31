"use client";

import { useSite } from "@/components/site/SiteData";
import type { LeadStatus } from "@/lib/use-lead";

/** Hidden honeypot field: people never see it, form-filling bots do. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function FormStatus({ status }: { status: LeadStatus }) {
  const { contact } = useSite();
  const text = {
    idle: "",
    sending: "Sending…",
    sent: "Thank you. Your request has been sent and we will follow up.",
    email_app: `Your email app should now be open with the request ready to send. If not, write to ${contact.email}.`,
    error: `We could not send that. Please try again, or write to ${contact.email}.`,
  }[status];
  return (
    <p role="status" className={`text-[14px] ${status === "error" ? "text-destructive" : "text-forest"}`}>
      {text}
    </p>
  );
}
