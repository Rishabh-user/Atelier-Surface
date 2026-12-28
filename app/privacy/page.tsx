import type { Metadata } from "next";

import PageHero from "@/components/site/PageHero";
import { formsDeliveredByServer, gaId } from "@/content/integrations";
import { contact } from "@/content/surfaces";

// DRAFT: describes what the site does today. Needs legal review, and must be
// updated when analytics, a form service or a CRM is added.
export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the Atelier Surfaces website handles the information you share with us.",
};

const sections = [
  {
    h: "What you send us",
    p: formsDeliveredByServer
      ? "When you submit a sample, quote, trade or contact form, the website sends what you typed to Atelier Surfaces through an email or customer-management service. We use it to answer your request."
      : "The sample, quote, trade and contact forms open a message in your own email app. The website does not store what you type. We receive it only if you send that email, and we use it to answer your request.",
  },
  {
    h: "Your cart",
    p: "The slabs you add to the cart are saved in your browser's local storage, on your device. Clearing the cart or your browser data removes them.",
  },
  {
    h: "Videos and other services",
    p: "YouTube videos load only after you press play, using YouTube's privacy-enhanced player. The FLORIM stone slab film is streamed from florim.com. Those services then receive technical data such as your IP address under their own policies.",
  },
  {
    h: "Hosting logs",
    p: "Our hosting provider may record technical data, such as IP address, browser type and pages requested, to run and protect the site.",
  },
  { h: "Trade accounts and orders", p: "If you apply for or use an account, we store your name, business, email, password (in hashed form), price tier and the orders you place, including delivery addresses, to run your account. Signing in sets a cookie that keeps you signed in for up to eight hours." },
    {
    h: "Analytics and advertising",
    p: gaId
      ? "We use Google Analytics to see which pages are visited and which forms are used. Google sets cookies and receives technical data about your visit. We do not use advertising cookies."
      : "The site does not currently use analytics or advertising cookies. We will update this policy before that changes.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Privacy Policy" }]}
        eyebrow="Your information"
        title="Privacy policy"
        lead="What this website collects, and what happens to it."
      />
      <section className="section-pad">
        <div className="mx-auto max-w-[760px]">
          <p className="text-[13px] uppercase tracking-[0.16em] text-sage">
            Draft, pending legal review · Last updated December 28, 2026
          </p>
          {sections.map((s) => (
            <div key={s.h} className="mt-10">
              <h2 className="font-serif text-[30px] leading-tight text-ink">{s.h}</h2>
              <p className="mt-3 text-[16px] leading-[1.8] text-foreground/85">{s.p}</p>
            </div>
          ))}
          <div className="mt-10">
            <h2 className="font-serif text-[30px] leading-tight text-ink">Questions and requests</h2>
            <p className="mt-3 text-[16px] leading-[1.8] text-foreground/85">
              To ask what we hold about you, or to have it corrected or deleted, email{" "}
              <a href={`mailto:${contact.email}`} className="underline underline-offset-4">{contact.email}</a>{" "}
              or write to Atelier Surfaces, {contact.address}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
