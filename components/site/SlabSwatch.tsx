import { cn } from "@/lib/utils";

/** Small seeded PRNG so each slab renders identically on server and client. */
function rng(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

type Vein = { d: string; w: number; o: number; c: string };

/**
 * Procedural stand-in for a slab photograph: base field, soft mineral clouds
 * and diagonal veins with branches. Swap for <Image> once Florim's
 * photography arrives.
 */
export default function SlabSwatch({
  id,
  palette,
  solid = false,
  wide = false,
  className,
}: {
  id: string;
  palette: [string, string, string, string];
  solid?: boolean;
  /** 16:9 canvas for full-bleed use (hero). */
  wide?: boolean;
  className?: string;
}) {
  const r = rng(id);
  const [ground, tone, vein, accent] = palette;
  const W = wide ? 1600 : 400;
  const H = wide ? 900 : 560;
  const k = W / 400; // scale factor vs. the tile canvas
  const sk = wide ? k * 0.55 : 1; // stroke / blur scale

  const clouds = Array.from({ length: wide ? 10 : 7 }, () => ({
    cx: r() * W,
    cy: r() * H,
    rx: (60 + r() * 140) * (wide ? 2.2 : 1),
    ry: (40 + r() * 120) * (wide ? 2.2 : 1),
    c: r() > 0.5 ? tone : accent,
    o: 0.22 + r() * 0.4,
  }));

  /** A meandering path along `angle`, wobbled by two sines. */
  const path = (x0: number, y0: number, angle: number, len: number, amp: number) => {
    const f1 = 0.006 + r() * 0.008;
    const f2 = 0.017 + r() * 0.02;
    const p1 = r() * 6.28;
    const p2 = r() * 6.28;
    const drift = (r() - 0.5) * 0.0008;
    let d = "";
    let a = angle;
    let x = x0;
    let y = y0;
    const step = 10 * sk + 6;
    const pts: [number, number][] = [];
    for (let t = 0; t <= len; t += step) {
      a += drift * step;
      const n = amp * (Math.sin(t * f1 + p1) * 0.65 + Math.sin(t * f2 + p2) * 0.35);
      const nx = x + Math.cos(a) * step - Math.sin(a) * (n - (pts.length ? 0 : 0)) * 0.12;
      const ny = y + Math.sin(a) * step + Math.cos(a) * n * 0.12;
      x = nx;
      y = ny;
      pts.push([x, y]);
      d += `${t === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
    }
    return { d, pts };
  };

  const veins: Vein[] = [];
  if (!solid) {
    const dir = r() > 0.5 ? 1 : -1;
    const mains = wide ? 4 : 3;
    for (let i = 0; i < mains; i++) {
      const ang = Math.PI / 2 + dir * (0.25 + r() * 0.55);
      const x0 = ((i + 0.3 + r() * 0.4) / mains) * W;
      const { d, pts } = path(x0, -30, ang, H * 1.7, 90 * sk);
      const w = (1.4 + r() * 2.2) * sk;
      veins.push({ d, w, o: 0.9, c: vein });
      // branches
      const nb = 2 + Math.floor(r() * 3);
      for (let b = 0; b < nb; b++) {
        const [bx, by] = pts[Math.floor(pts.length * (0.15 + r() * 0.6))];
        const off = (r() > 0.5 ? 1 : -1) * (0.3 + r() * 0.6);
        const br = path(bx, by, ang + off, H * (0.25 + r() * 0.5), 60 * sk);
        veins.push({ d: br.d, w: w * (0.3 + r() * 0.3), o: 0.7, c: r() > 0.4 ? vein : accent });
      }
    }
    for (let i = 0; i < (wide ? 9 : 6); i++) {
      const ang = Math.PI / 2 + dir * (0.1 + r() * 0.9);
      const h = path(r() * W, -20, ang, H * 1.5, 70 * sk);
      veins.push({ d: h.d, w: (0.35 + r() * 0.5) * sk, o: 0.35 + r() * 0.3, c: r() > 0.5 ? vein : accent });
    }
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn("block size-full", className)}
    >
      <defs>
        <filter id={`b-${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation={34 * (wide ? 2 : 1)} />
        </filter>
        <filter id={`gl-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={3 * sk} />
        </filter>
        <filter id={`v-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={0.5 * sk} />
        </filter>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={ground} />
          <stop offset="1" stopColor={tone} />
        </linearGradient>
        <linearGradient id={`s-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#g-${id})`} />
      {!solid && (
        <g filter={`url(#b-${id})`}>
          {clouds.map((c, i) => (
            <ellipse key={i} cx={c.cx} cy={c.cy} rx={c.rx} ry={c.ry} fill={c.c} opacity={c.o} />
          ))}
        </g>
      )}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g filter={`url(#gl-${id})`}>
          {veins.map((v, i) => (
            <path key={i} d={v.d} stroke={v.c} strokeWidth={v.w * 4} opacity={v.o * 0.18} />
          ))}
        </g>
        <g filter={`url(#v-${id})`}>
          {veins.map((v, i) => (
            <path key={i} d={v.d} stroke={v.c} strokeWidth={v.w} opacity={v.o} />
          ))}
        </g>
      </g>
      <rect width={W} height={H} fill={`url(#s-${id})`} />
    </svg>
  );
}
