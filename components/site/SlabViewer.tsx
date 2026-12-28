"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Maximize2, Minus, Plus, X } from "lucide-react";

const LEVELS = [1, 2, 3, 4];

/** Full-screen view of a slab photo. Zoom with the buttons; scroll or swipe to move around. Works on touch. */
export default function SlabViewer({ src, name }: { src: string; name: string }) {
  const [open, setOpen] = React.useState(false);
  const [zoom, setZoom] = React.useState(1);
  const opener = React.useRef<HTMLButtonElement>(null);
  const close = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const back = opener.current;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      back?.focus();
    };
  }, [open]);

  const button = "flex size-10 items-center justify-center border border-off-white/40 text-off-white transition-colors hover:bg-off-white hover:text-ink disabled:opacity-30";
  const step = (d: number) => setZoom((z) => LEVELS[Math.min(Math.max(LEVELS.indexOf(z) + d, 0), LEVELS.length - 1)]);

  return (
    <>
      <button
        ref={opener}
        type="button"
        onClick={() => {
          setZoom(1);
          setOpen(true);
        }}
        className="mt-3 inline-flex items-center gap-2 border border-line px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink print:hidden"
      >
        <Maximize2 className="size-4" /> View full slab and zoom
      </button>
      {open &&
        createPortal(
          <div role="dialog" aria-modal="true" aria-label={`${name} slab photo`} className="fixed inset-0 z-[100] flex flex-col bg-ink">
            <div className="flex items-center justify-between gap-4 p-4 text-off-white">
              <p className="font-serif text-[22px]">{name}</p>
              <div className="flex items-center gap-2">
                <button type="button" aria-label="Zoom out" className={button} disabled={zoom === LEVELS[0]} onClick={() => step(-1)}><Minus className="size-4" /></button>
                <span className="w-10 text-center text-[13px]" aria-live="polite">{zoom}×</span>
                <button type="button" aria-label="Zoom in" className={button} disabled={zoom === LEVELS.at(-1)} onClick={() => step(1)}><Plus className="size-4" /></button>
                <button ref={close} type="button" aria-label="Close" className={button} onClick={() => setOpen(false)}><X className="size-4" /></button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-4" tabIndex={0}>
              {/* The original file, so zooming shows every pixel. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`${name} porcelain slab`} className="mx-auto max-w-none" style={{ height: `${zoom * 100}%` }} />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
