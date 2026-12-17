"use client";

import * as React from "react";
import { Search } from "lucide-react";

type Props = {
  /** Photo used inside the magnifier lens. Without it the lens is disabled. */
  src?: string;
  className?: string;
  children: React.ReactNode;
};

const LENS = 190; // lens diameter, px
const ZOOM = 2.2;

/**
 * Wraps a product photo with an e-commerce style magnifier: on mouse hover a
 * round lens follows the cursor and shows the slab 2.2x larger. The lens
 * scales/fades in and out. Touch devices skip the lens.
 */
export default function ProductZoom({ src, className = "", children }: Props) {
  const box = React.useRef<HTMLDivElement>(null);
  const lens = React.useRef<HTMLDivElement>(null);
  const img = React.useRef<HTMLImageElement>(null);
  const [active, setActive] = React.useState(false);
  const [size, setSize] = React.useState({ w: 0, h: 0 });

  const move = (e: React.PointerEvent) => {
    if (!src || e.pointerType !== "mouse" || !box.current || !lens.current || !img.current) return;
    const r = box.current.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - r.left, 0), r.width);
    const y = Math.min(Math.max(e.clientY - r.top, 0), r.height);
    if (r.width !== size.w || r.height !== size.h) setSize({ w: r.width, h: r.height });
    lens.current.style.transform = `translate(${x - LENS / 2}px, ${y - LENS / 2}px) scale(${active ? 1 : 0.6})`;
    img.current.style.transform = `translate(${LENS / 2 - x * ZOOM}px, ${LENS / 2 - y * ZOOM}px)`;
    if (!active) setActive(true);
  };

  return (
    <div
      ref={box}
      className={`relative ${src ? "cursor-crosshair" : ""} ${className}`}
      onPointerMove={move}
      onPointerEnter={move}
      onPointerLeave={() => setActive(false)}
    >
      {children}
      {src && (
        <>
          <div
            ref={lens}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-10 overflow-hidden rounded-full border-2 border-off-white bg-sand shadow-[0_18px_50px_rgba(0,0,0,.35)] transition-[opacity,scale] duration-300 ease-out"
            style={{ width: LENS, height: LENS, opacity: active ? 1 : 0, scale: active ? "1" : "0.7" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={img}
              src={src}
              alt=""
              draggable={false}
              className="absolute left-0 top-0 max-w-none object-cover"
              style={{ width: size.w * ZOOM || "100%", height: size.h * ZOOM || "100%" }}
            />
          </div>
          <span
            aria-hidden
            className={`pointer-events-none absolute bottom-4 left-4 z-10 hidden items-center gap-2 bg-ink/70 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-off-white transition-opacity duration-300 [@media(hover:hover)]:inline-flex ${active ? "opacity-0" : "opacity-100"}`}
          >
            <Search className="size-3.5" /> Hover to zoom
          </span>
        </>
      )}
    </div>
  );
}
