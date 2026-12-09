import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Img } from "@/components/Img";
import { Kinetic, Reveal } from "@/components/motion";
import { WhatsAppIcon } from "@/components/icons";
import { nbsp, services } from "@/lib/content";
import { contact } from "@/lib/site";

// Every section depends on the slug, so there is no shared shell to prefetch;
// all slugs are still prerendered at build time via generateStaticParams.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.name, description: s.intro } : {};
}

function Price({ value }: { value: string }) {
  const [amount, time] = value.split(" · ");
  return (
    <span className="grid shrink-0 text-right">
      <span className="text-[16px] font-bold tabular-nums text-ink">{nbsp(amount)}</span>
      {time && <span className="text-[14px] text-ink-soft">{nbsp(time)}</span>}
    </span>
  );
}

function FeaturePrice({ value }: { value: string }) {
  const [amount, time] = value.split(" · ");
  return (
    <p className="grid w-fit gap-0.5 bg-paper px-5 py-4">
      <span className="text-[clamp(1.4rem,min(2.2vw,4vh),2rem)] font-bold leading-tight tabular-nums text-ink">{nbsp(amount)}</span>
      <span className="text-[15px] text-ink-soft">{time ? `${nbsp(time)} session, ` : ""}plus tax and service</span>
    </p>
  );
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);
  const many = s.items.length > 4;
  const few = s.items.length <= 2;

  return (
    <>
      {/* Hero: text on ivory, two-photo collage */}
      <section id={`${s.slug}-hero`} className="frame-hero bg-ivory lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="grid content-center gap-6 px-[var(--gutter)] py-10 lg:py-[var(--section-y)] lg:pl-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
          <Image src={`/images/${s.icon}.svg`} alt="" width={72} height={72} loading="eager" className="size-18" />
          <Kinetic as="h1" className="h-display text-ink" parts={[{ text: s.title[0], br: true }, { text: s.title[1], light: true }]} />
          <p className="lede">{s.intro}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/enquire" className="btn btn-gold">
              Book a session <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <a href={contact.whatsappHref} target="_blank" rel="noopener" className="btn btn-line text-ink">
              <WhatsAppIcon /> Ask on WhatsApp
            </a>
          </div>
        </div>
        <div className="grid min-h-[52svh] grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-[var(--tile-gap)] lg:min-h-0">
          <div className="media">
            <Img name={s.images[0]} alt={s.name} sizes="(min-width: 1024px) 35vw, 60vw" h={92} hm={54} priority position={s.positions?.[0]} />
          </div>
          <div className="media">
            <Img name={s.images[1]} alt="" sizes="(min-width: 1024px) 24vw, 40vw" h={92} hm={54} position={s.positions?.[1]} />
          </div>
        </div>
      </section>

      {/* Offer: price list + good-to-know panel */}
      <section id={`${s.slug}-offer`} className="frame bg-paper">
        <div className="wrap pad-y grid min-h-0 gap-[var(--tile-gap)] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          <div className="grid min-h-0 grid-rows-[auto_1fr] gap-[var(--tile-gap)]">
            <div className="bg-ivory px-6 py-5 lg:px-8">
              <Kinetic className="h-section text-ink" parts={[{ text: many ? "Choose your" : "What we" }, { text: many ? "treatment" : "offer", light: true }]} />
            </div>
            {few ? (
              <ul className="grid min-h-0 gap-[var(--tile-gap)] auto-rows-fr">
                {s.items.map((item) => (
                  <Reveal as="li" key={item.name} className="grid content-center gap-4 bg-ivory p-6 lg:p-10">
                    <h3 className="h-section text-ink">{item.name}</h3>
                    {item.text && <p className="lede">{item.text}</p>}
                    {item.price && <FeaturePrice value={item.price} />}
                    <Link href="/enquire" className="btn btn-gold w-fit">
                      Book a session <span className="arrow" aria-hidden="true">→</span>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            ) : (
              <ul className={`grid min-h-0 auto-rows-fr gap-[var(--tile-gap)] ${many ? "sm:grid-cols-2 sm:[&>li:last-child:nth-child(odd)]:col-span-2" : ""}`}>
                {s.items.map((item, i) => (
                  <Reveal as="li" key={item.name} delay={(i % 2) * 0.05} className="flex items-center justify-between gap-4 bg-ivory px-6 py-4">
                    <span className="grid gap-0.5">
                      <span className={item.text ? "text-[17px] font-bold text-ink" : "h-card text-ink"}>{item.name}</span>
                      {item.text && <span className="text-[15px] leading-snug text-ink-soft">{item.text}</span>}
                    </span>
                    {item.price && <Price value={item.price} />}
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
          <div className="grid min-h-0 grid-rows-[1fr_auto] gap-[var(--tile-gap)]">
            <div className="media min-h-64">
              <Img name={s.side} alt="" sizes="(min-width: 1024px) 30vw, 100vw" h={62} />
            </div>
            <div className="on-dark grid gap-3 bg-sage-deep p-6 text-white">
              <h3 className="h-card text-gold-pale">Good to know</h3>
              <ul className="grid gap-2">
                {s.facts.map((f) => (
                  <li key={f} className="flex gap-3 text-[15px] leading-snug text-white/90">
                    <span aria-hidden="true" className="peak-mask mt-1 size-3 shrink-0 bg-gold-light" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Other services (shares the last screen with the footer) */}
      <section id={`${s.slug}-more`} className="frame-last bg-ivory">
        <div className="wrap pad-y grid min-h-0 grid-rows-[auto_1fr] gap-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Kinetic className="h-section text-ink" parts={[{ text: "More" }, { text: "services", light: true }]} />
            <Link href="/programs/panchakarma" className="link-draw text-[16px] font-semibold text-sage-dark">
              Or combine them in a program
            </Link>
          </div>
          <div className="grid min-h-0 gap-[var(--tile-gap)] sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="group grid min-h-56 grid-rows-[1fr_auto] bg-paper">
                <div className="media media-zoom">
                  <Img name={o.images[0]} alt="" sizes="(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 100vw" h={42} position={o.positions?.[0]} />
                </div>
                <div className="flex items-center gap-3 px-4 py-3 transition-colors group-hover:bg-sage-deep group-hover:text-white">
                  <Image src={`/images/${o.icon}.svg`} alt="" width={40} height={40} className="size-10 rounded-full bg-white" />
                  <span className="h-card">{o.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
