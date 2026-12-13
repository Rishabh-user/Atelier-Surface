import Link from "next/link";
import Logo from "@/components/site/Logo";
import { contact } from "@/content/surfaces";

export default function SiteFooter() {
  return (
    <footer className="bg-ink px-[var(--edge)] pb-10 pt-20 text-off-white/80">
      <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo tone="light" className="h-16" />
          <p className="mt-6 max-w-[34ch] text-[14px] leading-[1.7] text-off-white/65">
            Florim Stone porcelain slabs for kitchens, baths, fireplaces, interior walls and more.
            Made in Italy. Supplied from Atlanta.
          </p>
        </div>
        <div>
          <h3 className="eyebrow mb-5 font-sans text-champagne">Explore</h3>
          <ul className="space-y-3 text-[14px]">
            {[
              ["Collection", "/collection"],
              ["Design origins", "/design-origins"],
              ["Performance", "/performance"],
              ["Applications", "/applications"],
              ["Trade program", "/trade"],
              ["About", "/about"],
              ["FAQ", "/faq"],
              ["Contact", "/contact"],
            ].map(([l, h]) => (
              <li key={h}><Link href={h} className="hover:text-off-white">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow mb-5 font-sans text-champagne">Visit</h3>
          <address className="text-[14px] not-italic leading-[1.7]">
            Atelier Surfaces
            <br />
            {contact.address}
          </address>
        </div>
        <div>
          <h3 className="eyebrow mb-5 font-sans text-champagne">Contact</h3>
          <ul className="space-y-3 text-[14px]">
            <li><a href={contact.phoneHref} className="hover:text-off-white">{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`} className="break-all hover:text-off-white">{contact.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-[1440px] flex-col gap-2 border-t border-off-white/15 pt-6 text-[11px] uppercase tracking-[0.18em] text-off-white/50 md:flex-row md:justify-between">
        <span>© 2026 Atelier Surfaces</span>
        <span>Florim Stone · Made in Italy</span>
      </div>
    </footer>
  );
}
