"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";

import { CartButton } from "@/components/cart/CartDrawer";
import Logo from "@/components/site/Logo";
import { buttonVariants } from "@/components/ui/button";
import { contact } from "@/content/surfaces";
import { cn } from "@/lib/utils";

const links = [
  { label: "Products", href: "/collection" },
  { label: "Brands", href: "/brands" },
  { label: "Applications", href: "/applications" },
  { label: "Inspiration", href: "/inspiration" },
  { label: "Trade", href: "/trade" },
  { label: "Resources", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const moreLinks = [
  { label: "Request trade pricing", href: "/contact?topic=trade" },
  { label: "Design Origins", href: "/design-origins" },
  { label: "Performance", href: "/performance" },
  { label: "Apply for a trade account", href: "/trade/apply" },
];

export default function SiteNav() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();


  React.useEffect(() => {
    // Hysteresis: the utility bar changes the header height, which shifts the page.
    // Collapse well past the top and only expand again at the very top, so the bar
    // can never flicker between states around a single threshold.
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((was) => (was ? y > 6 : y > 80));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-off-white">
      {/* Utility bar: collapses away once the page scrolls */}
      <div
        className={cn(
          "hidden overflow-clip whitespace-nowrap bg-forest-deep text-off-white/85 transition-[max-height] duration-300 md:block",
          scrolled ? "max-h-0" : "max-h-10",
        )}
      >
        <div className="flex h-10 items-center justify-between px-[var(--edge)] text-[11px] tracking-[0.08em]">
          <p className="hidden items-center gap-2 uppercase tracking-[0.2em] lg:flex">
            <MapPin className="size-3.5 text-champagne" aria-hidden="true" />
            Premium architectural surfaces · Georgia
          </p>
          <div className="ml-auto flex items-center gap-8">
            <Link href="/trade/apply" className="uppercase tracking-[0.2em] hover:text-off-white">Apply for a trade account</Link>
            <a href={contact.phoneHref} className="flex items-center gap-2 hover:text-off-white">
              <Phone className="size-3.5 text-champagne" aria-hidden="true" />
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-off-white">
              <Mail className="size-3.5 text-champagne" aria-hidden="true" />
              {contact.email}
            </a>
          </div>
        </div>
      </div>

      <div className={cn("border-b border-line transition-shadow duration-300", scrolled && "shadow-[0_8px_30px_rgba(20,23,19,0.07)]")}>
        <nav
          aria-label="Primary"
          className={cn(
            "flex items-center justify-between gap-8 px-[var(--edge)] transition-[padding] duration-300",
            scrolled ? "py-2" : "py-3",
          )}
        >
          <Link href="/" aria-label="Atelier Surfaces home" className="shrink-0">
            <Logo className={cn("transition-[height] duration-300", scrolled ? "h-11" : "h-14")} />
          </Link>

          <ul className="hidden items-center gap-5 xl:flex 2xl:gap-9">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={pathname.startsWith(l.href) ? "page" : undefined}
                  className="group relative whitespace-nowrap py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-ink 2xl:text-[12px] 2xl:tracking-[0.18em]"
                >
                  {l.label}
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-forest transition-transform duration-300 group-hover:scale-x-100",
                      pathname.startsWith(l.href) ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <CartButton />
            <Link href="/contact?topic=samples" className={cn(buttonVariants({ size: "default" }), "hidden sm:inline-flex")}>
              Request samples <ArrowUpRight />
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-11 items-center justify-center border border-line text-ink xl:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-64px)] overflow-y-auto border-b border-line bg-off-white px-[var(--edge)] pb-8 pt-2 text-ink shadow-xl xl:hidden">
          <ul className="divide-y divide-line">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-3 font-serif text-2xl">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] uppercase tracking-[0.14em]">
            {moreLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="border border-line py-3 text-center">{l.label}</Link>
            ))}
          </div>
          <Link href="/contact?topic=samples" onClick={() => setOpen(false)} className={cn(buttonVariants({ size: "lg" }), "mt-6 w-full")}>
            Request samples
          </Link>
          <p className="mt-5 text-[13px] text-sage">
            {contact.phone} · {contact.email}
          </p>
        </div>
      )}
    </header>
  );
}
