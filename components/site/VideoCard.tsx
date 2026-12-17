"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Play, X } from "lucide-react";

type Props = {
  title: string;
  caption: string;
  /** YouTube video id */
  youtube?: string;
  /** direct mp4 url */
  mp4?: string;
  poster?: string;
};

/**
 * Poster tile that opens the video in a popup. Nothing from YouTube loads
 * until the visitor presses play.
 */
export default function VideoCard({ title, caption, youtube, mp4, poster }: Props) {
  const [open, setOpen] = React.useState(false);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const openerRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const opener = openerRef.current;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus();
    };
  }, [open]);

  return (
    <figure>
      <button
        ref={openerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Play video: ${title}`}
        aria-haspopup="dialog"
        className="group relative flex aspect-video w-full flex-col items-center justify-center gap-4 overflow-hidden bg-forest-deep text-off-white"
        style={
          poster
            ? { backgroundImage: `linear-gradient(rgba(20,39,29,.25),rgba(20,39,29,.6)), url(${poster})`, backgroundSize: "cover", backgroundPosition: "center" }
            : undefined
        }
      >
        <span className="flex size-16 items-center justify-center border border-off-white/70 transition-colors group-hover:bg-off-white group-hover:text-forest">
          <Play className="size-6 translate-x-0.5" fill="currentColor" />
        </span>
        <span className="px-6 text-center font-serif text-[26px] leading-tight !text-off-white [text-shadow:0_1px_14px_rgba(0,0,0,.6)]">{title}</span>
      </button>
      <figcaption className="mt-3 text-[13px] leading-[1.6] text-sage">{caption}</figcaption>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8" role="dialog" aria-modal="true" aria-label={title}>
            <button type="button" aria-label="Close video" tabIndex={-1} onClick={() => setOpen(false)} className="absolute inset-0 cursor-default bg-ink/85" />
            <div className="relative w-full max-w-[1100px]">
              <div className="mb-3 flex items-center justify-between gap-4 text-off-white">
                <p className="font-serif text-[22px] leading-tight !text-off-white">{title}</p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close video"
                  className="inline-flex size-10 shrink-0 items-center justify-center border border-off-white/40 hover:bg-off-white hover:text-ink"
                >
                  <X className="size-5" />
                </button>
              </div>
              <div className="relative aspect-video bg-black">
                {youtube ? (
                  <iframe
                    className="absolute inset-0 size-full"
                    src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0`}
                    title={title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <video className="absolute inset-0 size-full" src={mp4} controls autoPlay playsInline />
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </figure>
  );
}
