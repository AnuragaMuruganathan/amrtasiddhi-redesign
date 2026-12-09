import Link from "next/link";
import { Img } from "@/components/Img";

export default function NotFound() {
  return (
    <section id="not-found" className="frame-last bg-ivory lg:grid-cols-2">
      <div className="grid content-center gap-5 px-[var(--gutter)] py-[var(--section-y)] lg:pl-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
        <h1 className="h-display text-ink">
          Page <span className="light">not found</span>
        </h1>
        <p className="lede">The page you were looking for has moved. Let&apos;s get you back on the path.</p>
        <Link href="/" className="btn btn-sage w-fit">
          Back to home <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="media min-h-64">
        <Img name="atmosphere3" alt="" sizes="(min-width: 1024px) 50vw, 100vw" h={67} />
      </div>
    </section>
  );
}
