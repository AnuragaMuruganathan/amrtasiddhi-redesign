import Image from "next/image";
import Link from "next/link";
import { contact, programsNav, servicesNav } from "@/lib/site";

const about = [
  { label: "Center", href: "/center" },
  { label: "Team", href: "/team" },
  { label: "Ayurveda", href: "/ayurveda" },
  { label: "FAQ", href: "/faq" },
  { label: "Enquire", href: "/enquire" },
];

function Col({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="mb-2 text-[16px] font-bold text-gold-light">{title}</p>
      <ul className="grid gap-0.5 leading-snug">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="link-draw nudge inline-block text-[length:var(--nav-size)] text-white/85 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer id="site-footer" className="bg-sage-dark text-white">
      <div className="wrap grid gap-8 py-7 md:grid-cols-[1.3fr_1fr_1fr_0.8fr] md:gap-6 lg:py-6">
        <div className="grid content-start gap-3">
          <Link href="/" aria-label="Amrtasiddhi home" className="w-fit">
            <Image src="/images/logo-light.svg" alt="Amrtasiddhi" width={196} height={45} className="h-10 w-auto" />
          </Link>
          <address className="grid gap-0.5 text-[16px] not-italic leading-snug text-white/85">
            <span>{contact.place}</span>
            <a href={`mailto:${contact.email}`} className="link-draw w-fit hover:text-white">
              {contact.email}
            </a>
            <a href={contact.officeHref} className="link-draw w-fit hover:text-white">
              Office {contact.office}
            </a>
            <a href={contact.whatsappHref} target="_blank" rel="noopener" className="link-draw w-fit hover:text-white">
              WhatsApp {contact.whatsapp}
            </a>
          </address>
        </div>
        <Col title="Programs" links={programsNav} />
        <Col title="Services" links={servicesNav} />
        <Col title="About" links={about} />
      </div>
      <div className="border-t border-white/15">
        <p className="wrap py-2.5 text-[14px] text-white/75">© 2026 <span translate="no">AmrtaSiddhi Pte. Ltd.</span> Established 2007 in Ubud, Bali.</p>
      </div>
    </footer>
  );
}
