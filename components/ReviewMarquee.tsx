import { reviews } from "@/lib/content";

type Review = (typeof reviews)[number];

function Card({ r }: { r: Review }) {
  return (
    <figure className="flex h-full w-[min(82vw,460px)] shrink-0 flex-col gap-4 bg-paper p-6 lg:p-7">
      <div className="flex gap-0.5 text-gold" role="img" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} aria-hidden="true" width="18" height="18" viewBox="0 0 20 20">
            <path fill="currentColor" d="m10 1.5 2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" />
          </svg>
        ))}
      </div>
      <blockquote className="text-[clamp(16px,min(1.6vw,2.9vh),22px)] leading-relaxed text-ink">“{r.text}”</blockquote>
      <figcaption className="mt-auto text-[15px] font-semibold text-sage-deep">{r.name}</figcaption>
    </figure>
  );
}

/** Slow drifting row of guest reviews; pauses on hover or focus. */
export function ReviewMarquee({ reverse = false, offset = 0, label = "Guest reviews" }: { reverse?: boolean; offset?: number; label?: string }) {
  const list = [...reviews.slice(offset), ...reviews.slice(0, offset)];
  return (
    <div role="region" className="marquee h-full min-h-0 overflow-hidden motion-reduce:overflow-x-auto" tabIndex={0} aria-label={label}>
      <div className={`marquee-track h-full gap-[var(--tile-gap)] pr-[var(--tile-gap)] ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {list.map((r) => (
          <Card key={r.name} r={r} />
        ))}
        {list.map((r) => (
          <div key={`dup-${r.name}`} aria-hidden="true" className="h-full motion-reduce:hidden">
            <Card r={r} />
          </div>
        ))}
      </div>
    </div>
  );
}
