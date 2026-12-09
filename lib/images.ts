import manifest from "./image-manifest.json";

type Entry = { w: number; h: number; lg?: number; md?: number };
const m = manifest as Record<string, Entry>;

export type ImageName = keyof typeof manifest;

/** Resolve a pre-optimised image into src / srcSet / intrinsic size. */
export function imageSet(name: ImageName) {
  const e = m[name];
  if (!e) throw new Error(`Unknown image: ${name}`);
  const lgW = e.lg ?? e.w;
  const lgH = Math.round((e.h * lgW) / e.w);
  const src = `/images/${name}-lg.webp`;
  const srcSet = e.md
    ? `/images/${name}-md.webp ${e.md}w, ${src} ${lgW}w`
    : undefined;
  return { src, srcSet, width: lgW, height: lgH };
}
