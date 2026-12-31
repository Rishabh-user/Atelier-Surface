"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpenCheck, Boxes, Building2, ClipboardList, ExternalLink, FilePlus2, FileText, GalleryHorizontal, Images, Layers, LayoutDashboard,
  LogOut, Mail, Map, Menu, Newspaper, Package, PanelLeftClose, PanelLeftOpen, Settings, ShoppingCart, Shapes, Tags, Users, X,
} from "lucide-react";

import { logout } from "@/app/portal/actions";
import { cn } from "@/lib/utils";

const icons = {
  dashboard: LayoutDashboard, orders: ClipboardList, inventory: Boxes, prices: Tags, accounts: Users, quickbooks: BookOpenCheck, messages: Mail,
  order: ShoppingCart, products: Package, sets: Layers, parts: Map, brands: Building2, applications: Shapes, articles: Newspaper, pages: FileText,
  custom: FilePlus2, banners: GalleryHorizontal, media: Images, settings: Settings,
};

export type NavGroup = { title: string; items: { label: string; href: string; icon: keyof typeof icons }[] };

const KEY = "as_sidebar";
const listeners = new Set<() => void>();
const subscribe = (f: () => void) => {
  listeners.add(f);
  return () => void listeners.delete(f);
};
const read = () => localStorage.getItem(KEY) === "collapsed";

export default function DashboardShell({ groups, name, role, children }: { groups: NavGroup[]; name: string; role: string; children: React.ReactNode }) {
  const path = usePathname();
  const collapsed = React.useSyncExternalStore(subscribe, read, () => false);
  const [open, setOpen] = React.useState(false);
  const toggle = () => {
    localStorage.setItem(KEY, collapsed ? "open" : "collapsed");
    listeners.forEach((f) => f());
  };
  // The longest address that matches wins, so /portal/admin does not also light up for /portal/admin/pricing.
  const active = groups
    .flatMap((g) => g.items.map((i) => ({ ...i, group: g.title })))
    .filter((i) => path === i.href || path.startsWith(`${i.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0];
  const initials = name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  const sidebar = (mini: boolean) => (
    <div className="flex h-full flex-col bg-forest-deep text-off-white">
      <div className={cn("flex h-16 shrink-0 items-center border-b border-off-white/10", mini ? "justify-center" : "justify-between px-5")}>
        {!mini && (
          <Link href="/admin" onClick={() => setOpen(false)}>
            <Image src="/brand/atelier-surfaces-logo-light.png" alt="Atelier Surfaces" width={90} height={45} className="h-9 w-auto" />
          </Link>
        )}
        <button type="button" onClick={toggle} aria-label={mini ? "Expand sidebar" : "Collapse sidebar"} className="hidden size-9 items-center justify-center rounded-md text-off-white/70 hover:bg-off-white/10 hover:text-off-white lg:flex">
          {mini ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}
        </button>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="flex size-9 items-center justify-center lg:hidden">
          <X className="size-5" />
        </button>
      </div>

      <nav aria-label="Dashboard" className="sidebar-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
        {groups.map((g) => (
          <div key={g.title} className="mb-5">
            {mini ? <span className="mx-auto mb-2 block h-px w-6 bg-off-white/15" /> : <p className="mb-2 px-3 text-[10px] font-medium uppercase tracking-[0.2em] text-champagne">{g.title}</p>}
            <ul className="space-y-0.5">
              {g.items.map((i) => {
                const Icon = icons[i.icon];
                const on = active?.href === i.href;
                return (
                  <li key={i.href}>
                    <Link
                      href={i.href}
                      onClick={() => setOpen(false)}
                      title={mini ? i.label : undefined}
                      aria-current={on ? "page" : undefined}
                      className={cn(
                        "flex h-10 items-center gap-3 rounded-md text-[14px] transition-colors lg:h-9",
                        mini ? "justify-center" : "px-3",
                        on ? "bg-off-white text-forest-deep" : "text-off-white/75 hover:bg-off-white/10 hover:text-off-white",
                      )}
                    >
                      <Icon className="size-[18px] shrink-0" strokeWidth={1.6} />
                      <span className={mini ? "sr-only" : "truncate"}>{i.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className={cn("shrink-0 border-t border-off-white/10 p-3", mini && "flex flex-col items-center gap-2")}>
        <div className={cn("flex items-center gap-3", !mini && "px-2 pb-3")}>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-champagne text-[12px] font-semibold text-forest-deep">{initials}</span>
          {!mini && (
            <span className="min-w-0">
              <span className="block truncate text-[14px]">{name}</span>
              <span className="block truncate text-[12px] text-off-white/55">{role}</span>
            </span>
          )}
        </div>
        <form action={logout} className={mini ? "" : "w-full"}>
          <button title={mini ? "Sign out" : undefined} className={cn("flex h-10 items-center gap-3 rounded-md text-[14px] text-off-white/75 hover:bg-off-white/10 hover:text-off-white", mini ? "w-10 justify-center" : "w-full px-3")}>
            <LogOut className="size-[18px]" strokeWidth={1.6} />
            <span className={mini ? "sr-only" : ""}>Sign out</span>
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-ivory text-ink">
      <aside className={cn("sticky top-0 hidden h-screen shrink-0 lg:block", collapsed ? "w-[76px]" : "w-[264px]")}>{sidebar(collapsed)}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="absolute inset-0 bg-ink/50" />
          <aside className="relative h-full w-[280px] max-w-[85vw]">{sidebar(false)}</aside>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b border-line bg-off-white px-4 lg:px-8">
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="flex size-10 items-center justify-center border border-line lg:hidden">
            <Menu className="size-5" />
          </button>
          <p className="min-w-0 truncate text-[14px] text-sage">
            {active && <span className="hidden sm:inline">{active.group} / </span>}
            <span className="text-ink">{active?.label ?? "Portal"}</span>
          </p>
          <a href="/" target="_blank" rel="noreferrer" className="ml-auto flex shrink-0 items-center gap-2 border border-line px-3 py-2 text-[13px] hover:bg-ivory">
            View website <ExternalLink className="size-3.5" />
          </a>
        </header>
        <div className="w-full flex-1 p-4 sm:p-6 lg:p-8">
          <div className="min-h-full border border-line bg-off-white p-4 sm:p-6 lg:p-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
