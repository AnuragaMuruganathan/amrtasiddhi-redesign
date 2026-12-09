import Image from "next/image";
import Link from "next/link";
import { HeroSlides } from "@/components/HeroSlides";
import { Img } from "@/components/Img";
import { Kinetic, Reveal } from "@/components/motion";
import { ProgramSwitcher } from "@/components/ProgramSwitcher";
import { ReviewMarquee } from "@/components/ReviewMarquee";
import { BedIcon, BowlIcon, MapIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { amenities, programs } from "@/lib/content";
import { contact, servicesNav } from "@/lib/site";

const promises = [
  { title: "Ayurvedic consultations", text: "A full diagnosis of your constitution and imbalances, with clear guidance on diet and lifestyle." },
  { title: "On-site accommodation", text: "Choose the room that suits you and stay inside the center for your whole program." },
  { title: "Meals tailored to you", text: "Organic food cooked fresh under our physicians' guidance, aligned with your imbalances." },
  { title: "Our promise", text: "Didn’t deliver? Tell us and we’ll make it right. If we can’t, we’ll refund you." },
];

export default function Home() {
  return (
    <>
      {/* 1 · Hero: split, kinetic heading beside sliding photos */}
      <section id="home-hero" className="frame-hero grid-rows-[auto_1fr] bg-ivory lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-1">
        <div className="relative order-2 grid content-center gap-6 px-[var(--gutter)] py-10 lg:order-1 lg:py-[var(--section-y)] lg:pl-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
          <Kinetic
            as="h1"
            className="h-display text-ink"
            parts={[{ text: "Experience authentic", br: true }, { text: "Ayurvedic medicine", light: true }]}
          />
          <p className="lede">
            Bali’s first Ayurvedic center, since 2007. Inspiring, knowledgeable and supportive people in a quiet
            village beside Ubud.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/enquire" className="btn btn-gold">
              Enquire now <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/programs/panchakarma" className="btn btn-line text-ink">
              Explore programs
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 border-t border-sage/30 pt-5 text-[16px] font-semibold text-sage-dark">
            <li className="flex items-center gap-2"><PinIcon /> Ubud, Bali</li>
            <li className="flex items-center gap-2"><BedIcon /> 18 rooms</li>
            <li className="flex items-center gap-2"><BowlIcon /> Ayurvedic meals</li>
          </ul>
        </div>
        <div className="relative order-1 h-[52svh] min-h-0 lg:order-2 lg:h-auto">
          <HeroSlides
            sizes="(min-width: 1024px) 58vw, 100vw"
            slides={[
              { name: "rooms-joglo-scaled", alt: "Wooden Joglo bungalow in the gardens at Amrtasiddhi", pos: "50% 55%" },
              { name: "amrtasiddhi-asset-058", alt: "Shirodhara treatment with warm oil", pos: "60% 50%" },
              { name: "amrtasiddhi-asset-026", alt: "The ozone pool and gardens at dusk", pos: "50% 60%" },
            ]}
          />
        </div>
      </section>

      {/* 2 · Welcome: bento of story, physician and garden */}
      <section id="home-welcome" className="frame bg-paper">
        <div className="wrap pad-y grid min-h-0 gap-[var(--tile-gap)] md:grid-cols-12 md:grid-rows-2">
          <Reveal className="grid content-center gap-5 bg-ivory p-6 md:col-span-12 md:row-span-2 lg:col-span-5 lg:p-10">
            <Kinetic className="h-section text-ink" parts={[{ text: "Selamat datang,", lang: "id" }, { text: "welcome to", light: true }, { text: "Amrtasiddhi", light: true, notranslate: true }]} />
            <p className="lede">
              Since 2007 we have been a small, professional center that is 100% dedicated to Ayurveda, your health and
              your overall well-being.
            </p>
            <ul className="grid gap-2 text-[16px] font-semibold text-sage-dark">
              <li className="flex gap-3"><span aria-hidden="true" className="peak-mask mt-1.5 size-3.5 shrink-0 bg-gold" />We improve your health</li>
              <li className="flex gap-3"><span aria-hidden="true" className="peak-mask mt-1.5 size-3.5 shrink-0 bg-gold" />We teach you how to stay healthy</li>
              <li className="flex gap-3"><span aria-hidden="true" className="peak-mask mt-1.5 size-3.5 shrink-0 bg-gold" />We make each program a unique experience</li>
            </ul>
            <Link href="/team" className="btn btn-sage w-fit">
              Meet the team <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </Reveal>
          <div className="media min-h-80 md:col-span-6 md:row-span-2 lg:col-span-4">
            <Img name="dr-sujatha-cut-2-scaled" alt="Dr. Sujatha Kekada, head physician" sizes="(min-width: 1024px) 30vw, 100vw" h={90} position="50% 18%" />
          </div>
          <figure className="grid content-center gap-4 bg-sage-deep p-6 text-white md:col-span-6 lg:col-span-3">
            <blockquote className="text-[17px] leading-relaxed">
              “Our entire team works together to support you on your journey toward physical, emotional and spiritual
              well-being.”
            </blockquote>
            <figcaption className="text-[15px] font-semibold text-gold-pale">Dr. Sujatha Kekada, head physician</figcaption>
          </figure>
          <div className="media min-h-56 md:col-span-6 lg:col-span-3">
            <Img name="amrtasiddhi-asset-024" alt="Deluxe bungalows in the gardens" sizes="(min-width: 1024px) 24vw, 100vw" />
          </div>
        </div>
      </section>

      {/* 3 · Programs: switcher on sage */}
      <section id="home-programs" className="frame on-dark bg-sage-deep text-white">
        <div className="wrap pad-y grid min-h-0 grid-rows-[auto_1fr] gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Kinetic className="h-section" parts={[{ text: "Programs for" }, { text: "lasting results", light: true }]} />
            <p className="lede max-w-[46ch]">
              Every program starts with a consultation and is tailored to your constitution and goals.
            </p>
          </div>
          <ProgramSwitcher programs={programs} />
        </div>
      </section>

      {/* 4 · Always there for you: photo split + promise grid + services */}
      <section id="home-care" className="frame bg-ivory lg:grid-cols-2">
        <div className="media min-h-72">
          <Img name="amrtasiddhi-picture-0092" alt="A physician taking a pulse diagnosis" sizes="(min-width: 1024px) 50vw, 100vw" h={100} position="45% 50%" />
        </div>
        <div className="grid min-h-0 content-center gap-5 px-[var(--gutter)] py-[var(--section-y)] lg:pr-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
          <Kinetic className="h-section text-ink" parts={[{ text: "Always there" }, { text: "for you", light: true }]} />
          <p className="lede">
            From consultations and treatments to coaching and private yoga, our team helps you become the best version
            of yourself.
          </p>
          <div className="grid gap-[var(--tile-gap)] sm:grid-cols-2">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06} className="bg-paper p-5">
                <h3 className="text-[17px] font-bold text-ink">{p.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{p.text}</p>
              </Reveal>
            ))}
          </div>
          <ul className="flex flex-wrap gap-[var(--tile-gap)]">
            {servicesNav.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="flex min-h-11 items-center gap-2 bg-paper py-1 pl-1.5 pr-4 text-[15px] font-semibold text-sage-dark transition-colors hover:bg-sage-deep hover:text-white"
                >
                  <Image src={`/images/${s.icon}.svg`} alt="" width={32} height={32} className="size-8 rounded-full bg-white" />
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 · Rooms: photo mosaic with one text tile */}
      <section id="home-rooms" className="frame bg-paper">
        <div className="wrap pad-y grid min-h-0 gap-[var(--tile-gap)] sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          <Reveal className="grid content-center gap-4 bg-sage-mist p-6 lg:p-8">
            <Kinetic className="h-section text-ink" parts={[{ text: "Rooms" }, { text: "& bungalows", light: true }]} />
            <p className="text-[16px] leading-relaxed text-ink-soft">
              Standard and superior rooms, a traditional wooden Joglo, and deluxe rooms and bungalows set in the gardens.
            </p>
            <Link href="/center" className="btn btn-sage w-fit">
              See the center <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </Reveal>
          <div className="media media-zoom min-h-72 sm:col-span-2 lg:row-span-2">
            <Img name="twindeluxe-outside" alt="Twin deluxe bungalow in the garden" sizes="(min-width: 1024px) 46vw, 100vw" h={90} />
          </div>
          <div className="media media-zoom min-h-56">
            <Img name="joglo" alt="Inside the wooden Joglo bungalow" sizes="(min-width: 1024px) 23vw, (min-width: 640px) 50vw, 100vw" position="30% 50%" />
          </div>
          <div className="media media-zoom min-h-56">
            <Img name="deluxeroom-balcony2-edited" alt="Deluxe room balcony" sizes="(min-width: 1024px) 23vw, (min-width: 640px) 50vw, 100vw" />
          </div>
          <div className="media media-zoom min-h-56">
            <Img name="room5-2" alt="Superior room with canopy bed" sizes="(min-width: 1024px) 23vw, (min-width: 640px) 50vw, 100vw" />
          </div>
        </div>
      </section>

      {/* 6 · Amenities: captioned photo grid on sage */}
      <section id="home-amenities" className="frame on-dark bg-sage-deep text-white">
        <div className="wrap pad-y grid min-h-0 gap-[var(--tile-gap)] md:grid-cols-3 md:grid-rows-2">
          <div className="grid content-center gap-4 bg-paper p-6 text-ink md:col-start-3 md:row-start-2 lg:p-8">
            <Kinetic className="h-section" parts={[{ text: "Your place" }, { text: "to heal", light: true }]} />
            <p className="text-[16px] leading-relaxed text-ink-soft">
              Restaurant, pool, yoga hall, treatment rooms and a forum room, with free WiFi in the lobby.
            </p>
            <Link href="/center" className="btn btn-sage w-fit">
              Explore the center <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          {amenities.slice(0, 5).map((a, i) => (
            <Reveal key={a.name} delay={(i % 3) * 0.06} className="grid min-h-64 grid-rows-[1fr_auto] bg-sage-dark">
              <div className="media media-zoom">
                <Img name={a.image!} alt={a.name} sizes="(min-width: 768px) 32vw, 100vw" h={32} />
              </div>
              <div className="px-5 py-3">
                <h3 className="text-[17px] font-bold">{a.name}</h3>
                <p className="text-[15px] text-white/80">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7 · Reviews: rating + drifting quotes */}
      <section id="home-reviews" className="frame bg-ivory">
        <div className="pad-y grid min-h-0 grid-rows-[auto_minmax(0,1fr)_minmax(0,1fr)] gap-[var(--tile-gap)]">
          <div className="wrap flex flex-wrap items-end justify-between gap-4 pb-5">
            <Kinetic className="h-section text-ink" parts={[{ text: "Loved by" }, { text: "our guests", light: true }]} />
            <a
              href={contact.googleReviews}
              target="_blank"
              rel="noopener"
              className="group flex items-center gap-4 bg-paper px-5 py-3 transition-colors hover:bg-sage-mist"
            >
              <span className="text-[40px] font-bold leading-none text-ink">4.8</span>
              <span className="text-[15px] leading-snug text-ink-soft">
                Google rating
                <span className="block font-semibold text-sage-dark">505 reviews</span>
              </span>
            </a>
          </div>
          <ReviewMarquee />
          <ReviewMarquee reverse offset={3} label="More guest reviews" />
        </div>
      </section>

      {/* 8 · Location + enquiry (shares the last screen with the footer) */}
      <section id="home-visit" className="frame-last bg-paper lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div className="grid min-h-0 content-center gap-5 px-[var(--gutter)] py-[var(--section-y)] lg:pl-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
          <Kinetic className="h-section text-ink" parts={[{ text: "Restore your" }, { text: "inner balance", light: true }]} />
          <p className="lede">
            We are 10 minutes from Ubud centre in Nyuh Kuning, a quiet village just south of the Monkey Forest.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/enquire" className="btn btn-gold">
              Enquire now <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <a href={contact.whatsappHref} target="_blank" rel="noopener" className="btn btn-line text-ink">
              <WhatsAppIcon /> WhatsApp
            </a>
            <a href={contact.maps} target="_blank" rel="noopener" className="btn btn-line text-ink">
              <MapIcon /> Directions
            </a>
          </div>
        </div>
        <div className="media min-h-64">
          <Img name="atmosphere3" alt="Bamboo gate and garden path at the entrance" sizes="(min-width: 1024px) 46vw, 100vw" h={67} position="50% 55%" />
        </div>
      </section>
    </>
  );
}
