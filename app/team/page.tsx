import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/Img";
import { Kinetic, Reveal } from "@/components/motion";
import { team, teamGroups } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our team",
  description: "Ayurvedic physicians, therapists, teachers and the whole Amrtasiddhi team in Ubud, Bali.",
};

export default function TeamPage() {
  return (
    <>
      {/* Hero: founders */}
      <section id="team-hero" className="frame-hero bg-ivory lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="grid content-center gap-6 px-[var(--gutter)] py-10 lg:py-[var(--section-y)] lg:pl-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
          <Kinetic as="h1" className="h-display text-ink" parts={[{ text: "The people", br: true }, { text: "who care for you", light: true }]} />
          <p className="lede">
            Physicians, therapists, teachers, cooks, drivers and housekeepers, all working together for your physical,
            emotional and spiritual well-being.
          </p>
          <dl className="grid gap-[var(--tile-gap)] sm:grid-cols-2">
            <div className="bg-paper p-5">
              <dt className="text-[17px] font-bold text-ink">Dr. Sujatha Kekada</dt>
              <dd className="text-[15px] text-ink-soft">Head physician and co-founder</dd>
            </div>
            <div className="bg-paper p-5">
              <dt className="text-[17px] font-bold text-ink">Frank J. Paepcke</dt>
              <dd className="text-[15px] text-ink-soft">Managing director and coach</dd>
            </div>
          </dl>
        </div>
        <div className="grid min-h-[56svh] grid-cols-2 gap-[var(--tile-gap)] lg:min-h-0">
          <div className="media">
            <Img name="dr-sujatha-cut-2-scaled" alt="Dr. Sujatha Kekada" sizes="(min-width: 1024px) 29vw, 50vw" h={92} priority position="50% 20%" />
          </div>
          <div className="media">
            <Img name="profile-frank" alt="Frank J. Paepcke" sizes="(min-width: 1024px) 29vw, 50vw" h={92} position="50% 30%" />
          </div>
        </div>
      </section>

      {/* Team grid */}
      <section id="team-people" className="frame bg-paper">
        <div className="wrap pad-y grid min-h-0 grid-rows-[auto_1fr] gap-5">
          <Kinetic className="h-section text-ink" parts={[{ text: "Physicians" }, { text: "and guides", light: true }]} />
          <ul className="grid min-h-0 grid-cols-2 gap-[var(--tile-gap)] sm:grid-cols-3 lg:grid-cols-5 lg:grid-rows-2">
            {team.slice(2).map((m, i) => (
              <Reveal as="li" key={m.name} delay={(i % 5) * 0.04} className="grid min-h-60 grid-rows-[1fr_auto] bg-ivory">
                <div className="media">
                  <Img name={m.image} alt={m.name} sizes="(min-width: 1024px) 19vw, 50vw" position={m.pos ?? "50% 25%"} />
                </div>
                <div className="px-3 py-2.5">
                  <h3 className="text-[15px] font-bold leading-tight text-ink">{m.name}</h3>
                  <p className="text-[14px] leading-snug text-ink-soft">{m.role}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Teams (shares the last screen with the footer) */}
      <section id="team-groups" className="frame-last bg-sage-deep text-white">
        <div className="wrap pad-y grid min-h-0 grid-rows-[auto_1fr] gap-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Kinetic className="h-section" parts={[{ text: "Behind" }, { text: "every stay", light: true }]} />
            <Link href="/enquire" className="btn btn-gold">
              Plan your stay <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="grid min-h-0 grid-cols-2 gap-[var(--tile-gap)] md:grid-cols-3 lg:grid-cols-6">
            {teamGroups.map((g) => (
              <li key={g.name} className="grid min-h-56 grid-rows-[1fr_auto] bg-sage-dark">
                <div className="media">
                  <Img name={g.image} alt={g.name} sizes="(min-width: 1024px) 16vw, 50vw" />
                </div>
                <div className="px-3 py-2.5">
                  <h3 className="text-[15px] font-bold leading-tight">{g.name}</h3>
                  <p className="text-[14px] leading-snug text-white/80">{g.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
