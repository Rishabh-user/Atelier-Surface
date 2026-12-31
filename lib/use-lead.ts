"use client";

import * as React from "react";

import { useSite } from "@/components/site/SiteData";
import { track } from "@/lib/track";

export type LeadStatus = "idle" | "sending" | "sent" | "email_app" | "error";

/**
 * Submits a website form. If no delivery service is configured on the server,
 * falls back to opening the visitor's email app with the message filled in.
 */
export function useLead(leadType: string) {
  const { contact } = useSite();
  const [status, setStatus] = React.useState<LeadStatus>("idle");
  const opened = React.useRef(0);
  React.useEffect(() => {
    opened.current = Date.now();
  }, []);

  async function send(form: FormData, subject: string, body: string) {
    const get = (k: string) => String(form.get(k) ?? "").trim();
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          subject,
          body,
          name: get("name"),
          email: get("email"),
          company: get("company"),
          kind: leadType,
          website: get("website"),
          elapsed: Date.now() - opened.current,
        }),
      });
      if (res.ok) {
        track("generate_lead", { lead_type: leadType });
        setStatus("sent");
      } else if (res.status === 503) {
        window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        track("lead_email_opened", { lead_type: leadType });
        setStatus("email_app");
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return { status, send };
}
