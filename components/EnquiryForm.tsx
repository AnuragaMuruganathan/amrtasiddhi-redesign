"use client";

import { useId, useState, type FormEvent } from "react";
import { contact } from "@/lib/site";

const options = [
  "Not sure yet",
  "Ayurvedic consultation (onsite)",
  "Ayurvedic consultation (online)",
  "Detox program (3, 5, 7, 8 or 10 days)",
  "Panchakarma (12, 21 or 28 days)",
  "Rejuvenation (7 or 10 days)",
  "Weight loss (14 or 21 days)",
  "Executive (7 days, single or couple)",
  "Treatments, theta healing, coaching or yoga",
];

const field =
  "min-h-12 w-full rounded-[2px] border border-sage/40 bg-paper px-4 text-[16px] text-ink outline-none transition-colors focus:border-sage-deep focus-visible:outline-none focus:ring-2 focus:ring-gold aria-[invalid=true]:border-[#a3341f]";

type Errors = { name?: string; email?: string };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Req() {
  return (
    <>
      <span aria-hidden="true" className="text-gold-text"> *</span>
      <span className="sr-only"> (required)</span>
    </>
  );
}

/** Builds the enquiry and hands it to WhatsApp or email (no server needed). */
export function EnquiryForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  const build = (form: HTMLFormElement) => {
    const d = new FormData(form);
    const name = String(d.get("name") || "").trim();
    const email = String(d.get("email") || "").trim();
    const next: Errors = {};
    if (!name) next.name = "Please add your name.";
    if (!email) next.email = "Please add your email so we can reply.";
    else if (!EMAIL.test(email)) next.email = "Please check your email, for example name@example.com.";
    setErrors(next);
    const first = next.name ? "name" : next.email ? "email" : null;
    if (first) {
      setStatus(`${Object.keys(next).length === 2 ? "2 fields need" : "1 field needs"} attention.`);
      (form.elements.namedItem(first) as HTMLInputElement)?.focus();
      return null;
    }
    setStatus("");
    return [
      `Hello Amrtasiddhi, I’d like to enquire.`,
      `Name: ${name}`,
      `Email: ${email}`,
      d.get("phone") ? `Phone: ${d.get("phone")}` : "",
      `Interested in: ${d.get("service")}`,
      d.get("dates") ? `Preferred dates: ${d.get("dates")}` : "",
      d.get("message") ? `Message: ${d.get("message")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = build(e.currentTarget);
    if (!text) return;
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    if (via === "email") {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Enquiry")}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`${contact.whatsappHref}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-[15px] font-semibold text-ink" htmlFor={`${id}-name`}>
          <span>Name<Req /></span>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
            onInput={() => errors.name && setErrors((e) => ({ ...e, name: undefined }))}
            className={field}
          />
          {errors.name && (
            <span id={`${id}-name-err`} className="text-[14px] font-semibold text-[#a3341f]">
              {errors.name}
            </span>
          )}
        </label>
        <label className="grid gap-1 text-[15px] font-semibold text-ink" htmlFor={`${id}-email`}>
          <span>Email<Req /></span>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${id}-email-err` : undefined}
            onInput={() => errors.email && setErrors((e) => ({ ...e, email: undefined }))}
            className={field}
          />
          {errors.email && (
            <span id={`${id}-email-err`} className="text-[14px] font-semibold text-[#a3341f]">
              {errors.email}
            </span>
          )}
        </label>
        <label className="grid gap-1 text-[15px] font-semibold text-ink" htmlFor={`${id}-phone`}>
          Phone or WhatsApp
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" spellCheck={false} className={field} />
        </label>
        <label className="grid gap-1 text-[15px] font-semibold text-ink" htmlFor={`${id}-dates`}>
          Preferred dates
          <input id={`${id}-dates`} name="dates" autoComplete="off" placeholder="e.g. early March, 12 days…" className={field} />
        </label>
      </div>
      <label className="grid gap-1 text-[15px] font-semibold text-ink" htmlFor={`${id}-service`}>
        I’m interested in
        <select id={`${id}-service`} name="service" className={field} defaultValue={options[0]}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-[15px] font-semibold text-ink" htmlFor={`${id}-message`}>
        Message
        <textarea id={`${id}-message`} name="message" rows={3} autoComplete="off" className={`${field} min-h-24 py-3`} />
      </label>
      <p aria-live="polite" className="sr-only">
        {status}
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" value="whatsapp" className="btn btn-gold">
          Send via WhatsApp
        </button>
        <button type="submit" value="email" className="btn btn-line text-ink">
          Send by email
        </button>
      </div>
      <p className="text-[14px] text-ink-soft">Your enquiry is non-binding. It opens in WhatsApp or your email app, ready to send.</p>
    </form>
  );
}
