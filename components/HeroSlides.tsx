"use client";

import { useEffect, useRef, useState } from "react";
import { Img } from "./Img";
import type { ImageName } from "@/lib/images";

type Slide = { name: ImageName; alt: string; pos?: string };

/** Photos that slide in from the right over the previous one (which drifts
 *  left), with a slow zoom. No controls or counters by design; reduced-motion
 *  visitors see the first photo only. All slides rest in place, stacked, so
 *  lazy photos load before their turn; only the change itself moves. */
export function HeroSlides({ slides, sizes, interval = 6000 }: { slides: Slide[]; sizes: string; interval?: number }) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const [still, setStill] = useState(false);
  const [seen, setSeen] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  // Only advance while the hero is on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (still || !seen || slides.length < 2) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((a) => {
        setPrev(a);
        return (a + 1) % slides.length;
      });
    }, interval);
    return () => window.clearInterval(id);
  }, [still, seen, slides.length, interval]);

  // Play the slide: incoming from the right, outgoing drifts left beneath it.
  useEffect(() => {
    if (prev === null) return;
    const ease = "cubic-bezier(0.65, 0, 0.35, 1)";
    layers.current[active]?.animate([{ transform: "translateX(100%)" }, { transform: "translateX(0)" }], { duration: 1200, easing: ease });
    layers.current[prev]?.animate([{ transform: "translateX(0)" }, { transform: "translateX(-30%)" }], { duration: 1200, easing: ease });
  }, [active, prev]);

  return (
    <div ref={root} role="group" aria-label="Photos of the center" className="media absolute inset-0">
      {slides.map((s, i) => (
        <div
          key={s.name}
          ref={(el) => {
            layers.current[i] = el;
          }}
          aria-hidden={i !== active}
          className="absolute inset-0 overflow-hidden"
          style={{ zIndex: i === active ? 2 : i === prev ? 1 : 0 }}
        >
          <div
            className="absolute inset-0 [&>img]:size-full [&>img]:object-cover"
            style={{
              transform: i === active && !still ? "scale(1)" : "scale(1.06)",
              transition: still ? undefined : `transform ${interval + 1400}ms linear`,
            }}
          >
            <Img name={s.name} alt={s.alt} sizes={sizes} h={92} hm={56} priority={i === 0} position={s.pos} />
          </div>
        </div>
      ))}
    </div>
  );
}
