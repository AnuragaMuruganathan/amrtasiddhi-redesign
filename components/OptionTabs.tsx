"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { CheckIcon } from "./icons";
import { Img } from "./Img";
import type { ImageName } from "@/lib/images";
import { nbsp, type ProgramOption } from "@/lib/content";

/** Program page: switch between durations; shows price and who it suits. */
export function OptionTabs({ options, programName, image }: { options: ProgramOption[]; programName: string; image: ImageName }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const o = options[active];

  return (
    <div className="grid min-h-0 grid-rows-[auto_1fr] gap-[var(--tile-gap)]">
      <div role="tablist" aria-label={`${programName} durations`} className="flex flex-wrap gap-[var(--tile-gap)]">
        {options.map((opt, i) => (
          <button
            key={opt.duration}
            id={`${id}-tab-${i}`}
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              const last = options.length - 1;
              const keys: Record<string, number> = {
                ArrowRight: i === last ? 0 : i + 1,
                ArrowDown: i === last ? 0 : i + 1,
                ArrowLeft: i === 0 ? last : i - 1,
                ArrowUp: i === 0 ? last : i - 1,
                Home: 0,
                End: last,
              };
              if (!(e.key in keys)) return;
              e.preventDefault();
              setActive(keys[e.key]);
              document.getElementById(`${id}-tab-${keys[e.key]}`)?.focus();
            }}
            className={`min-h-14 flex-1 px-5 text-[17px] font-bold transition-colors duration-300 ${
              i === active ? "bg-sage-deep text-white" : "bg-ivory text-ink hover:bg-sage-mist"
            }`}
          >
            {opt.duration}
          </button>
        ))}
      </div>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className="grid min-h-0 gap-[var(--tile-gap)] md:grid-cols-2 lg:grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,4fr)]"
      >
        <div key={o.duration} className="grid content-center gap-5 bg-ivory p-6 lg:p-10">
          <p className="h-display text-ink">
            {o.duration.split(",")[0]}
            {o.duration.includes(",") && <span className="light">, {o.duration.split(",")[1].trim()}</span>}
          </p>
          <p className="lede">{o.summary}</p>
          <div className="grid w-fit gap-1 bg-paper px-5 py-4">
            <span className="text-[15px] text-ink-soft">Starting from, incl. tax</span>
            <span className="text-[clamp(1.5rem,min(2.4vw,4.2vh),2.25rem)] font-bold leading-tight tabular-nums text-ink">{nbsp(o.idr)}</span>
            <span className="text-[15px] text-ink-soft">approx. {nbsp(o.usd)}</span>
          </div>
          <Link href="/enquire" className="btn btn-gold w-fit">
            Enquire about this program <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="grid content-center gap-4 bg-sage-deep p-6 text-white lg:p-10">
          <h3 className="h-card text-gold-pale">Recommended for</h3>
          <ul className="grid gap-3">
            {o.goodFor.map((g) => (
              <li key={g} className="flex items-start gap-3 border-b border-white/15 pb-3 text-[clamp(16px,min(1.35vw,2.5vh),19px)] last:border-0">
                <span className="mt-1 text-gold-pale"><CheckIcon /></span>
                {g}
              </li>
            ))}
          </ul>
        </div>
        <div className="media min-h-72 md:col-span-2 lg:col-span-1">
          <Img name={image} alt={`${programName} at Amrtasiddhi`} sizes="(min-width: 1024px) 31vw, 100vw" h={80} />
        </div>
      </div>
    </div>
  );
}
