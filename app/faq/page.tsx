import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/Img";
import { Kinetic, Reveal } from "@/components/motion";
import { WhatsAppIcon } from "@/components/icons";
import { faqs } from "@/lib/content";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Booking, minimum stays, payments, cancellations and travel to Amrtasiddhi in Ubud, Bali.",
};

const steps = [
  { title: "Send an enquiry", text: "Tell us your program, room and dates. It’s non-binding." },
  { title: "Receive an offer", text: "Our reservations team prepares a personal offer." },
  { title: "Confirm", text: "Pay the deposit within 48 hours to secure your place." },
  { title: "Arrive", text: "We pick you up at the airport; the balance is due at check-in." },
];

export default function FaqPage() {
  return (
    <>
      {/* Questions: intro + accordion */}
      <section id="faq-questions" className="frame-hero bg-ivory lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div className="grid min-h-0 grid-rows-[auto_1fr] gap-[var(--tile-gap)]">
          <div className="grid content-center gap-5 px-[var(--gutter)] py-8 lg:pl-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
            <Kinetic as="h1" className="h-display text-ink" parts={[{ text: "Questions," }, { text: "answered", light: true }]} />
            <p className="lede">Can&apos;t find yours? We reply quickly on WhatsApp.</p>
            <a href={contact.whatsappHref} target="_blank" rel="noopener" className="btn btn-sage w-fit">
              <WhatsAppIcon /> Ask us
            </a>
          </div>
          <div className="media hidden min-h-0 lg:block">
            <Img name="dscf7333" alt="Standard room terrace" sizes="(min-width: 1024px) 33vw, 100vw" h={55} />
          </div>
        </div>
        <div className="scroll-thin grid min-h-0 content-start gap-[var(--tile-gap)] overflow-y-auto px-[var(--gutter)] py-[var(--section-y)] lg:pr-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
          {faqs.map((f, i) => (
            <details key={f.q} className="group bg-paper" open={i === 0}>
              <summary className="flex min-h-14 items-center justify-between gap-4 px-5 py-3 text-[17px] font-bold text-ink transition-colors hover:text-sage-deep">
                {f.q}
                <span aria-hidden="true" className="plus grid size-8 shrink-0 place-items-center rounded-full bg-ivory text-[20px] font-light leading-none">
                  +
                </span>
              </summary>
              <p className="px-5 pb-4 text-[16px] leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* How booking works (shares the last screen with the footer) */}
      <section id="faq-booking" className="frame-last bg-paper">
        <div className="wrap pad-y grid min-h-0 grid-rows-[auto_1fr] gap-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Kinetic className="h-section text-ink" parts={[{ text: "How booking" }, { text: "works", light: true }]} />
            <Link href="/enquire" className="btn btn-gold">
              Start your enquiry <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid min-h-0 gap-[var(--tile-gap)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div className="media min-h-56">
              <Img name="twindeluxea-5-a" alt="Deluxe bungalow bedroom" sizes="(min-width: 1024px) 32vw, 100vw" h={52} />
            </div>
            <ol className="grid min-h-0 gap-[var(--tile-gap)] sm:grid-cols-2 sm:grid-rows-2">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.06} className="grid content-center gap-2 bg-ivory p-6">
                  <span aria-hidden="true" className="peak-mask size-6 bg-gold" />
                  <h3 className="h-card text-ink">{s.title}</h3>
                  <p className="text-[16px] leading-relaxed text-ink-soft">{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
