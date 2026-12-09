import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Img } from "@/components/Img";
import { Kinetic, Reveal } from "@/components/motion";
import { OptionTabs } from "@/components/OptionTabs";
import { nbsp, programs } from "@/lib/content";

// Every section depends on the slug, so there is no shared shell to prefetch;
// all slugs are still prerendered at build time via generateStaticParams.
export const instant = false;

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = programs.find((x) => x.slug === slug);
  return p ? { title: `${p.name} programs`, description: p.intro } : {};
}

export default async function ProgramPage({ params }: PageProps<"/programs/[slug]">) {
  const { slug } = await params;
  const p = programs.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = programs.filter((x) => x.slug !== p.slug);
  const from = p.options[0];

  return (
    <>
      {/* Hero: photo left, sage panel right */}
      <section id={`${p.slug}-hero`} className="frame-hero lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="media min-h-[46svh]">
          <Img name={p.hero} alt={`${p.name} at Amrtasiddhi`} sizes="(min-width: 1024px) 58vw, 100vw" h={92} hm={48} priority position={p.heroPos} />
        </div>
        <div className="on-dark grid content-center gap-6 bg-sage-deep px-[var(--gutter)] py-10 text-white lg:py-[var(--section-y)] lg:pr-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
          <span className="grid size-16 place-items-center rounded-full bg-paper">
            <Image src={`/images/${p.icon}.svg`} alt="" width={52} height={52} loading="eager" className="size-13" />
          </span>
          <Kinetic as="h1" className="h-display" parts={[{ text: p.title[0], br: true }, { text: p.title[1], light: true }]} />
          <p className="lede">{p.intro}</p>
          <p className="text-[16px] text-white/85">
            {p.range}, from <strong className="font-bold text-white">{nbsp(from.idr)}</strong> (approx. {nbsp(from.usd)})
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/enquire" className="btn btn-gold">
              Enquire now <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <a href={`#${p.slug}-options`} className="btn btn-line text-white">
              Compare durations
            </a>
          </div>
        </div>
      </section>

      {/* Durations + prices */}
      <section id={`${p.slug}-options`} className="frame bg-paper">
        <div className="wrap pad-y grid min-h-0">
          <h2 className="sr-only">{p.name} durations and prices</h2>
          <OptionTabs options={p.options} programName={p.name} image={p.gallery[0]} />
        </div>
      </section>

      {/* What's included: list tile + two photos */}
      <section id={`${p.slug}-included`} className="frame bg-ivory">
        <div className="wrap pad-y grid min-h-0 gap-[var(--tile-gap)] md:grid-cols-2 lg:grid-cols-[minmax(0,6fr)_minmax(0,3fr)_minmax(0,3fr)]">
          <Reveal className="grid content-center gap-5 bg-paper p-6 md:col-span-2 lg:col-span-1 lg:p-10">
            <Kinetic className="h-section text-ink" parts={[{ text: "What’s" }, { text: "included", light: true }]} />
            <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {p.includes.map((item) => (
                <li key={item} className="flex gap-3 text-[16px] leading-snug text-ink">
                  <span aria-hidden="true" className="peak-mask mt-1 size-3.5 shrink-0 bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
            {p.note && <p className="bg-ivory px-4 py-3 text-[15px] text-ink-soft">{p.note}</p>}
          </Reveal>
          <div className="media media-zoom min-h-72">
            <Img name={p.gallery[1]} alt={`${p.name} at the center`} sizes="(min-width: 1024px) 24vw, 100vw" h={90} />
          </div>
          <div className="media media-zoom min-h-72">
            <Img name={p.gallery[2]} alt={`${p.name} details`} sizes="(min-width: 1024px) 24vw, 100vw" h={90} />
          </div>
        </div>
      </section>

      {/* Other programs (shares the last screen with the footer) */}
      <section id={`${p.slug}-more`} className="frame-last bg-paper">
        <div className="wrap pad-y grid min-h-0 grid-rows-[auto_1fr] gap-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Kinetic className="h-section text-ink" parts={[{ text: "Other" }, { text: "programs", light: true }]} />
            <Link href="/faq" className="link-draw text-[16px] font-semibold text-sage-dark">
              Not sure which to choose? Read the FAQ
            </Link>
          </div>
          <div className="grid min-h-0 gap-[var(--tile-gap)] sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/programs/${o.slug}`} className="group grid min-h-56 grid-rows-[1fr_auto] bg-ivory">
                <div className="media media-zoom">
                  <Img name={o.hero} alt="" sizes="(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 100vw" h={42} position={o.heroPos} />
                </div>
                <div className="flex items-center justify-between gap-3 px-5 py-4 transition-colors group-hover:bg-sage-deep group-hover:text-white">
                  <span className="h-card">{o.name}</span>
                  <span className="text-[15px] font-medium opacity-80">{o.range}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
