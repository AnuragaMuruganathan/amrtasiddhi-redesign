"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Img } from "./Img";
import { nbsp, type Program } from "@/lib/content";

/** Home: pick a program on the left, see it on the right. */
export function ProgramSwitcher({ programs }: { programs: Program[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const p = programs[active];
  const from = p.options[0];
  // Hover previews a program after a short pause, so sweeping the pointer
  // across the list towards the panel does not flick through programs.
  const hover = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(hover.current), []);
  const go = (n: number) => {
    setActive(n);
    document.getElementById(`${id}-tab-${n}`)?.focus();
  };

  return (
    <div className="grid min-h-0 gap-[var(--tile-gap)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div role="tablist" aria-label="Programs" aria-orientation="vertical" className="grid content-stretch gap-[var(--tile-gap)]">
        {programs.map((item, i) => {
          const on = i === active;
          return (
            <button
              key={item.slug}
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={on}
              aria-controls={`${id}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onMouseEnter={() => {
                clearTimeout(hover.current);
                hover.current = setTimeout(() => setActive(i), 140);
              }}
              onMouseLeave={() => clearTimeout(hover.current)}
              onKeyDown={(e) => {
                const last = programs.length - 1;
                const keys: Record<string, number> = {
                  ArrowDown: i === last ? 0 : i + 1,
                  ArrowRight: i === last ? 0 : i + 1,
                  ArrowUp: i === 0 ? last : i - 1,
                  ArrowLeft: i === 0 ? last : i - 1,
                  Home: 0,
                  End: last,
                };
                if (e.key in keys) {
                  e.preventDefault();
                  go(keys[e.key]);
                }
              }}
              className={`group flex min-h-14 items-center gap-4 px-4 text-left transition-colors duration-300 ${
                on ? "bg-paper text-ink" : "bg-white/8 text-white hover:bg-white/10"
              }`}
            >
              <span className={`grid size-12 shrink-0 place-items-center rounded-full transition-colors duration-300 ${on ? "bg-ivory" : "bg-white"}`}>
                <Image src={`/images/${item.icon}.svg`} alt="" width={40} height={40} className="size-10 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
              </span>
              <span className="h-card">{item.name}</span>
              <span className={`ml-auto text-[15px] font-medium ${on ? "text-gold-text" : "text-white"}`}>
                {item.range}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className="grid min-h-0 bg-paper md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
      >
        <div className="media min-h-64">
          {programs.map((item, i) => (
            <div
              key={item.slug}
              className="absolute inset-0 transition-opacity duration-500 [&>img]:size-full [&>img]:object-cover"
              style={{ opacity: i === active ? 1 : 0 }}
              aria-hidden={i !== active}
            >
              <Img name={item.hero} alt={`${item.name} at Amrtasiddhi`} sizes="(min-width: 1024px) 34vw, 100vw" h={72} position={item.heroPos} />
            </div>
          ))}
        </div>
        <div className="grid content-center gap-4 p-6 lg:p-8">
          <h3 className="h-section text-ink">
            {p.title[0]} <span className="light">{p.title[1]}</span>
          </h3>
          <p className="lede text-ink-soft">{p.intro}</p>
          <p className="text-[16px] text-ink-soft">
            From <strong className="font-bold text-ink">{nbsp(from.idr)}</strong>
            <span className="block text-[14px]">approx. {nbsp(from.usd)}, incl. tax</span>
          </p>
          <Link href={`/programs/${p.slug}`} className="btn btn-sage w-fit">
            Explore {p.name.toLowerCase()} <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
