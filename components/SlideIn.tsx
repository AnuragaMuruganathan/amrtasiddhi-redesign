"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const STAGGER = 90; // ms between photos that arrive together
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Photos in tiles (.media) below the first screen slide in from their own
 *  side as they enter: left-column tiles from the left, right-column tiles
 *  from the right, wide or centred tiles from below. The frame never moves
 *  (it clips the photo), so nothing overlaps a neighbour. Uses the Web
 *  Animations API, so the server-rendered markup is never modified. Runs once
 *  per photo; skipped with reduced motion. */
export function SlideIn() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vh = window.innerHeight;

    const frames = [...document.querySelectorAll<HTMLElement>("main .media")].filter((el) => {
      if (el.closest("[data-no-slide]") || !el.querySelector(":scope > img")) return false;
      const r = el.getBoundingClientRect();
      // Hidden (inactive routes, closed panels) or already on screen: leave as is.
      return r.width > 0 && r.height > 0 && r.top > vh;
    });

    const io = new IntersectionObserver(
      (entries) => {
        const vw = window.innerWidth;
        const arriving = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            return Math.round(ra.top - rb.top) || ra.left - rb.left;
          });
        arriving.forEach((frame, i) => {
          io.unobserve(frame);
          const img = frame.querySelector<HTMLImageElement>(":scope > img");
          if (!img) return;
          const r = frame.getBoundingClientRect();
          const centre = (r.left + r.right) / 2;
          const from =
            r.width > vw * 0.7 || (centre >= vw * 0.45 && centre <= vw * 0.55)
              ? "translate3d(0, 100%, 0)"
              : centre < vw * 0.45
                ? "translate3d(-100%, 0, 0)"
                : "translate3d(100%, 0, 0)";
          img.animate(
            [
              { transform: `${from} scale(1.12)`, opacity: 0 },
              { opacity: 1, offset: 0.4 },
              { transform: "none", opacity: 1 },
            ],
            { duration: 1200, delay: Math.min(i, 5) * STAGGER, easing: EASE, fill: "backwards" },
          );
        });
      },
      { threshold: 0 },
    );
    frames.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
