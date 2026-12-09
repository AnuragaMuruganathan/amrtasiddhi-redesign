"use client";

import { MotionConfig, motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Site-wide motion settings: with "reduce motion" on, transforms are skipped
 *  and elements land in their final position (no element swap, so the
 *  server-rendered starting styles are always cleared). */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fade + short rise, once, when the block enters. Final layout is reserved. */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article" | "figure";
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease, delay }}
    >
      {children}
    </M>
  );
}

type Part = { text: string; light?: boolean; br?: boolean; lang?: string; notranslate?: boolean };

const word: Variants = {
  hidden: { y: "105%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 0.7, ease, delay: i * 0.05 } }),
};

/** Heading whose words rise out of their own line box (kinetic type).
 *  Page titles (h1) play on load; other headings play when they enter. */
export function Kinetic({
  parts,
  as = "h2",
  className,
}: {
  parts: Part[];
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const Tag = motion[as];
  const trigger =
    as === "h1"
      ? { initial: "hidden", animate: "show" }
      : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.3 } };
  let i = 0;
  return (
    <Tag className={className} {...trigger}>
      {parts.map((p, pi) => (
        <span
          key={pi}
          className={p.light ? "light" : undefined}
          lang={p.lang}
          translate={p.notranslate ? "no" : undefined}
        >
          {p.text.split(" ").map((w, wi, arr) => {
            const idx = i++;
            return (
              <span key={wi}>
                <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span className="inline-block" variants={word} custom={idx}>
                    {w}
                  </motion.span>
                </span>
                {wi < arr.length - 1 ? " " : ""}
              </span>
            );
          })}
          {p.br ? <br /> : pi < parts.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
