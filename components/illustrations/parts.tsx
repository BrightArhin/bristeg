import type { ReactNode, SVGProps } from "react";

/** Shared palette so every drawing on the site reads as one set. */
export const c = {
  navy: "#0e2233",
  brand: "#0a77b5",
  deep: "#075a8a",
  sky: "#bfe0f2",
  mist: "#e4f1f8",
  white: "#ffffff",
  cream: "#faf7f2",
  pink: "#e5177e",
  blush: "#f7b9d7",
  sun: "#f4b63f",
  sunLight: "#fbe0a6",
  card: "#ead9bc",
  cardDark: "#d8c29c",
  wood: "#d8b380",
  woodDark: "#b98f58",
  leaf: "#3fa58c",
  leafDark: "#2a8672",
};

export function Svg({
  viewBox,
  title,
  children,
  ...rest
}: { viewBox: string; title?: string; children: ReactNode } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox={viewBox} xmlns="http://www.w3.org/2000/svg" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} {...rest}>
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

/** Blood collection tube: glass, liquid and a coloured cap. */
export function Tube({
  x,
  y,
  w = 18,
  h = 86,
  fill = 0.5,
  liquid = c.pink,
  cap = c.navy,
  glass = c.white,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  fill?: number;
  liquid?: string;
  cap?: string;
  glass?: string;
}) {
  const lh = h * fill;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={w / 2} fill={glass} />
      <path
        d={`M${x} ${y + h - lh} h${w} v${lh - w / 2} a${w / 2} ${w / 2} 0 0 1 -${w} 0 z`}
        fill={liquid}
      />
      <rect x={x - 3} y={y - 8} width={w + 6} height={14} rx={4} fill={cap} />
    </g>
  );
}

/** Medical cross centred on (cx, cy). */
export function Cross({ cx, cy, s = 28, t = 10, fill = c.pink }: { cx: number; cy: number; s?: number; t?: number; fill?: string }) {
  return (
    <g fill={fill}>
      <rect x={cx - t / 2} y={cy - s / 2} width={t} height={s} rx={2} />
      <rect x={cx - s / 2} y={cy - t / 2} width={s} height={t} rx={2} />
    </g>
  );
}
