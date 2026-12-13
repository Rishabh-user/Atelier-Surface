"use client";

import * as React from "react";

/**
 * Fade-and-rise into view. Visible by default; only hidden once JS has
 * confirmed it can bring the content back (failsafe timer included).
 */
export default function Reveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "section";
  delay?: number;
  id?: string;
}) {
  const ref = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => {
      el.dataset.reveal = "shown";
    };
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver !== "function"
    ) {
      show();
      return;
    }
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
      show();
      return;
    }
    el.dataset.reveal = "hidden";
    const done = () => {
      window.clearTimeout(t);
      io.disconnect();
      show();
    };
    const io = new IntersectionObserver(([e]) => e.isIntersecting && done(), {
      rootMargin: "0px 0px -8% 0px",
    });
    const t = window.setTimeout(done, 4000);
    io.observe(el);
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, []);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      id={id}
      className={className}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
