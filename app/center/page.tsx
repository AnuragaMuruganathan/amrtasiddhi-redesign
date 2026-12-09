import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/Img";
import { Kinetic, Reveal } from "@/components/motion";
import { MapIcon } from "@/components/icons";
import { amenities, rooms } from "@/lib/content";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "The center, rooms and amenities",
  description: "Six room types across 18 rooms in a quiet garden in Nyuh Kuning, Ubud, with pool, yoga hall and restaurant.",
};

export default function CenterPage() {
  return (
    <>
      {/* Hero: text column + 2×2 photo grid */}
      <section id="center-hero" className="frame-hero bg-sage-dark lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div className="on-dark grid content-center gap-6 px-[var(--gutter)] py-10 text-white lg:py-[var(--section-y)] lg:pl-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
          <Kinetic as="h1" className="h-display" parts={[{ text: "A garden", br: true }, { text: "made for healing", light: true }]} />
          <p className="lede">
            Founded in 2007 as Bali’s first Ayurvedic center: 18 rooms for up to 25 guests in a quiet village beside
            the Monkey Forest.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#center-rooms" className="btn btn-gold">
              View rooms <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a href={contact.maps} target="_blank" rel="noopener" className="btn btn-line text-white">
              <MapIcon /> Map
            </a>
          </div>
        </div>
        <div className="grid min-h-[60svh] grid-cols-2 grid-rows-2 gap-[var(--tile-gap)] lg:min-h-0">
          <div className="media row-span-2">
            <Img name="amrtasiddhi-asset-161" alt="Wooden Joglo house among the gardens" sizes="(min-width: 1024px) 33vw, 50vw" h={92} priority position="40% 50%" />
          </div>
          <div className="media">
            <Img name="amrtasiddhi-asset-026" alt="The ozone pool at dusk" sizes="(min-width: 1024px) 33vw, 50vw" h={46} />
          </div>
          <div className="media">
            <Img name="amrtasiddhi-asset-267" alt="The yoga and meditation hall" sizes="(min-width: 1024px) 33vw, 50vw" h={46} />
          </div>
        </div>
      </section>

      {/* Rooms: 3×2 cards */}
      <section id="center-rooms" className="frame bg-paper">
        <div className="wrap pad-y grid min-h-0 grid-rows-[auto_1fr] gap-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Kinetic className="h-section text-ink" parts={[{ text: "Six ways" }, { text: "to stay", light: true }]} />
            <p className="lede max-w-[50ch]">Every room has a terrace or balcony and mosquito nets on windows and doors.</p>
          </div>
          <div className="grid min-h-0 gap-[var(--tile-gap)] sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
            {rooms.map((r, i) => (
              <Reveal key={r.name} delay={(i % 3) * 0.06} className="group grid min-h-64 grid-rows-[1fr_auto] bg-ivory">
                <div className="media media-zoom">
                  <Img name={r.image} alt={r.name} sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw" h={28} position={r.pos} />
                </div>
                <div className="px-5 py-3">
                  <h3 className="text-[17px] font-bold text-ink">{r.name}</h3>
                  <p className="text-[15px] text-ink-soft">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities: list beside a tall photo pair */}
      <section id="center-amenities" className="frame bg-ivory lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="grid min-h-0 content-center gap-6 px-[var(--gutter)] py-[var(--section-y)] lg:pl-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
          <Kinetic className="h-section text-ink" parts={[{ text: "Everything" }, { text: "you need", light: true }]} />
          <ul className="grid gap-[var(--tile-gap)] sm:grid-cols-2">
            {amenities.map((a, i) => (
              <Reveal as="li" key={a.name} delay={(i % 2) * 0.05} className="bg-paper p-5">
                <h3 className="text-[17px] font-bold text-ink">{a.name}</h3>
                <p className="mt-1 text-[15px] leading-snug text-ink-soft">{a.text}</p>
              </Reveal>
            ))}
          </ul>
          <p className="text-[15px] text-ink-soft">Also free: parking, herbal teas and drinking water all day, and laundry on request.</p>
        </div>
        <div className="grid min-h-[60svh] grid-rows-[3fr_2fr] gap-[var(--tile-gap)] lg:min-h-0">
          <div className="media">
            <Img name="mg-7957" alt="A treatment room" sizes="(min-width: 1024px) 42vw, 100vw" h={60} />
          </div>
          <div className="media">
            <Img name="amrtasiddhi-picture-0022" alt="Fresh vegetarian dishes from the kitchen" sizes="(min-width: 1024px) 42vw, 100vw" h={40} />
          </div>
        </div>
      </section>

      {/* Getting here (shares the last screen with the footer) */}
      <section id="center-visit" className="frame-last bg-paper lg:grid-cols-2">
        <div className="media min-h-64">
          <Img name="twinvillaa-5" alt="Quiet terrace of a garden room" sizes="(min-width: 1024px) 50vw, 100vw" h={67} />
        </div>
        <div className="grid min-h-0 content-center gap-5 px-[var(--gutter)] py-[var(--section-y)] lg:pr-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
          <Kinetic className="h-section text-ink" parts={[{ text: "Getting" }, { text: "here", light: true }]} />
          <ul className="grid gap-2 text-[16px] text-ink">
            <li>10 minutes from Ubud centre, in Nyuh Kuning village</li>
            <li>About 75 minutes from Ngurah Rai airport, Denpasar</li>
            <li>Complimentary airport transfers with every program</li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <Link href="/enquire" className="btn btn-gold">
              Enquire now <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <a href={contact.maps} target="_blank" rel="noopener" className="btn btn-line text-ink">
              <MapIcon /> Open in Google Maps
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
