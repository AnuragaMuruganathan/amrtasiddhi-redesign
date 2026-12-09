"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { mainNav, type NavChild } from "@/lib/site";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 12 12"
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ChildLink({ item, onNavigate, active }: { item: NavChild; onNavigate: () => void; active: boolean }) {
  return (
    <Link
      href={item.href}
      onNavigate={onNavigate}
      aria-current={active ? "page" : undefined}
      className="group flex items-center gap-3 rounded-[2px] p-3 transition-colors hover:bg-ivory aria-[current=page]:bg-ivory"
    >
      <Image
        src={`/images/${item.icon}.svg`}
        alt=""
        width={44}
        height={44}
        className="size-11 shrink-0 transition-transform duration-300 group-hover:scale-105"
      />
      <span className="nudge text-[16px] font-semibold leading-tight text-ink">{item.label}</span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<string>("");
  const panelId = useId();

  const close = () => {
    setOpen(null);
    setMobile(false);
  };

  // Close menus on Escape (focus goes back to the control that opened them)
  // and on outside click.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const inDropdown = document.activeElement?.closest("[data-dropdown]");
      setOpen(null);
      setMobile((m) => {
        if (m) burgerRef.current?.focus();
        return false;
      });
      inDropdown?.querySelector<HTMLButtonElement>("button")?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  // While the mobile sheet is open: lock page scroll, make the page behind
  // it inert (no tabbing into hidden links) and move focus into the sheet.
  useEffect(() => {
    const behind = [document.getElementById("content"), document.getElementById("site-footer")];
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    behind.forEach((el) => el?.toggleAttribute("inert", mobile));
    if (mobile) sheetRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.documentElement.style.overflow = "";
      behind.forEach((el) => el?.removeAttribute("inert"));
    };
  }, [mobile]);

  const isActive = (href: string) => pathname === href;
  const groupActive = (children: readonly NavChild[]) => children.some((c) => pathname === c.href);

  return (
    <header className="relative z-50 h-[var(--header-h)] border-b border-sage-mist bg-paper">
      <div className="wrap flex h-full items-center justify-between gap-6">
        <Link href="/" onNavigate={close} aria-label="Amrtasiddhi home" className="shrink-0">
          <Image
            src="/images/logo.svg"
            alt="Amrtasiddhi"
            width={196}
            height={45}
            priority
            className="h-9 w-auto md:h-[42px]"
          />
        </Link>

        <nav ref={navRef} aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) =>
              "children" in item ? (
                <li
                  key={item.label}
                  data-dropdown
                  className="relative"
                  onMouseEnter={() => setOpen(item.label)}
                  onMouseLeave={() => setOpen(null)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen((o) => (o === item.label ? null : o));
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={open === item.label}
                    aria-controls={`${panelId}-${item.label}`}
                    onPointerDown={(e) => (pointer.current = e.pointerType)}
                    onClick={() => {
                      // A mouse has already opened it on hover: a click keeps it open.
                      if (pointer.current === "mouse") setOpen(item.label);
                      else setOpen((o) => (o === item.label ? null : item.label));
                      pointer.current = "";
                    }}
                    className={`nav-item flex h-[var(--header-h)] items-center gap-1.5 px-3 text-[length:var(--nav-size)] font-medium transition-colors hover:text-sage-deep ${
                      groupActive(item.children) ? "text-sage-deep" : "text-ink"
                    }`}
                  >
                    {item.label}
                    <Chevron open={open === item.label} />
                  </button>
                  <div
                    id={`${panelId}-${item.label}`}
                    hidden={open !== item.label}
                    className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 border border-sage-mist bg-paper p-2 shadow-[0_24px_48px_-24px_rgb(24_23_22/0.35)]"
                  >
                    <div className="grid grid-cols-2 gap-1">
                      {item.children.map((c) => (
                        <ChildLink key={c.href} item={c} onNavigate={close} active={isActive(c.href)} />
                      ))}
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onNavigate={close}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="nav-item flex h-[var(--header-h)] items-center px-3 text-[length:var(--nav-size)] font-medium text-ink transition-colors hover:text-sage-deep aria-[current=page]:text-sage-deep"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/enquire" onNavigate={close} className="btn btn-gold hidden sm:inline-flex">
            Enquire now
          </Link>
          <button
            ref={burgerRef}
            type="button"
            className="grid size-12 place-items-center lg:hidden"
            aria-expanded={mobile}
            aria-controls={mobile ? `${panelId}-mobile` : undefined}
            aria-label={mobile ? "Close menu" : "Open menu"}
            onClick={() => setMobile((m) => !m)}
          >
            <span className="relative block h-4 w-6" aria-hidden="true">
              <span className={`absolute left-0 h-[2px] w-6 bg-ink transition-transform duration-300 ${mobile ? "top-[7px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-[7px] h-[2px] w-6 bg-ink transition-opacity duration-200 ${mobile ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-[2px] w-6 bg-ink transition-transform duration-300 ${mobile ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile sheet: sits directly under the header; removed from the DOM when closed */}
      {mobile && (
        <div
          ref={sheetRef}
          id={`${panelId}-mobile`}
          className="scroll-thin absolute inset-x-0 top-full h-[calc(100svh-var(--header-h))] overflow-y-auto overscroll-contain border-t border-sage-mist bg-paper lg:hidden"
        >
          <nav aria-label="Mobile" className="wrap grid gap-1 py-4">
            {mainNav.map((item) =>
              "children" in item ? (
                <div key={item.label} className="py-2">
                  <p className="px-3 pb-1 text-[20px] font-bold text-ink">{item.label}</p>
                  <div className="grid gap-1 sm:grid-cols-2">
                    {item.children.map((c) => (
                      <ChildLink key={c.href} item={c} onNavigate={close} active={isActive(c.href)} />
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onNavigate={close}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex min-h-12 items-center px-3 text-[20px] font-bold text-ink aria-[current=page]:text-sage-deep"
                >
                  {item.label}
                </Link>
              ),
            )}
            <Link href="/enquire" onNavigate={close} className="btn btn-gold mt-3">
              Enquire now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
