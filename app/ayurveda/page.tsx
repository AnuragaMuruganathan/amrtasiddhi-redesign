import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/Img";
import { Kinetic, Reveal } from "@/components/motion";
import { ayurvedaPoints } from "@/lib/content";

export const metadata: Metadata = {
  title: "What is Ayurveda?",
  description: "Ayurveda is one of the oldest medical systems in practice today, based on a holistic understanding of the human being.",
};

export default function AyurvedaPage() {
  return (
    <>
      {/* Hero: full photo column + statement */}
      <section id="ayurveda-hero" className="frame-hero bg-paper lg:grid-cols-2">
        <div className="media min-h-[46svh]">
          <Img name="spices3" alt="Herbs and spices in a stone mortar" sizes="(min-width: 1024px) 50vw, 100vw" h={92} hm={48} priority />
        </div>
        <div className="grid content-center gap-6 px-[var(--gutter)] py-10 lg:py-[var(--section-y)] lg:pr-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
          <Kinetic as="h1" className="h-display text-ink" parts={[{ text: "The science", br: true }, { text: "of a long life", light: true }]} />
          <p className="lede">
            Ayurveda is one of the oldest medical systems in practice today, built on a profound and holistic
            understanding of the human being.
          </p>
          <figure className="bg-ivory p-6">
            <blockquote className="text-[clamp(1.15rem,min(1.6vw,2.8vh),1.4rem)] font-light leading-snug text-ink">
              “The aim of Ayurveda is to ensure a long, happy and healthy life.”
            </blockquote>
          </figure>
          <Link href="/services/consultations" className="btn btn-sage w-fit">
            Book a consultation <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* Principles (shares the last screen with the footer) */}
      <section id="ayurveda-principles" className="frame-last bg-paper">
        <div className="wrap pad-y grid min-h-0 gap-[var(--tile-gap)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div className="grid min-h-0 grid-rows-[auto_1fr] gap-[var(--tile-gap)]">
            <div className="grid gap-2 bg-ivory p-6">
              <Kinetic className="h-section text-ink" parts={[{ text: "Six ideas" }, { text: "we work by", light: true }]} />
              <p className="text-[16px] text-ink-soft">Classical texts, applied to you.</p>
            </div>
            <div className="media min-h-56">
              <Img name="spices2" alt="Grinding fresh herbs for remedies" sizes="(min-width: 1024px) 32vw, 100vw" h={42} />
            </div>
          </div>
          <ul className="grid min-h-0 gap-[var(--tile-gap)] sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
            {ayurvedaPoints.map((p, i) => (
              <Reveal as="li" key={p.title} delay={(i % 3) * 0.06} className="grid content-center gap-2 bg-sage-deep p-6 text-white">
                <span aria-hidden="true" className="peak-mask size-6 bg-gold-light" />
                <h3 className="h-card">{p.title}</h3>
                <p className="text-[15px] leading-relaxed text-white/85">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
