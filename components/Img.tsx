/* eslint-disable @next/next/no-img-element -- pre-optimised WebP with a
   hand-built srcset; the hosted image optimizer is intentionally unused. */
import { imageSet, type ImageName } from "@/lib/images";

type Props = {
  name: ImageName;
  alt: string;
  /** Width slot, e.g. "(min-width: 1024px) 50vw, 100vw". */
  sizes?: string;
  /** Height of the cropped (object-fit: cover) box on desktop, in vh.
   *  Tall boxes need more source pixels than their width suggests, so
   *  the desktop slot becomes max(width, h·vh × aspect ratio). */
  h?: number;
  /** Same as h, for the box below 1024px (phones/tablets), in vh. */
  hm?: number;
  /** The page's main first-screen image: eager + high fetch priority.
   *  Keep it to one per page: every eager image becomes a preload hint that
   *  link prefetching downloads on the pages that link here. */
  priority?: boolean;
  className?: string;
  /** object-position, e.g. "50% 30%" */
  position?: string;
};

const DESKTOP = "(min-width: 1024px)";

function coverSizes(sizes: string, h: number, hm: number | undefined, aspect: number) {
  const byHeight = (v: number) => `calc(${v}vh * ${aspect.toFixed(3)})`;
  if (sizes.startsWith(DESKTOP)) {
    const [desk, ...rest] = sizes.slice(DESKTOP.length).split(",");
    const mobile = rest.join(",").trim();
    return `${DESKTOP} max(${desk.trim()}, ${byHeight(h)}), ${hm ? `max(${mobile}, ${byHeight(hm)})` : mobile}`;
  }
  return `max(${sizes}, ${byHeight(h)})`;
}

export function Img({ name, alt, sizes = "100vw", h = 50, hm, priority, className, position }: Props) {
  const { src, srcSet, width, height } = imageSet(name);
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? coverSizes(sizes, h, hm, width / height) : undefined}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
