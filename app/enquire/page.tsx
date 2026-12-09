import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Img } from "@/components/Img";
import { Kinetic } from "@/components/motion";
import { MailIcon, MapIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Enquire",
  description: "Send a non-binding enquiry to Amrtasiddhi Ayurvedic Center in Ubud, Bali.",
};

export default function EnquirePage() {
  return (
    <>
      {/* Form beside a photo */}
      <section id="enquire-form" className="frame-hero bg-ivory lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="grid min-h-0 content-center gap-5 px-[var(--gutter)] py-8 lg:py-[var(--section-y)] lg:pl-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
          <Kinetic as="h1" className="h-section text-ink" parts={[{ text: "Talk" }, { text: "to us", light: true }]} />
          <EnquiryForm />
        </div>
        <div className="media min-h-[40svh]">
          <Img name="p1011246" alt="A shaded veranda seat with cushions" sizes="(min-width: 1024px) 42vw, 100vw" h={92} hm={42} priority position="50% 60%" />
        </div>
      </section>

      {/* Direct contact (shares the last screen with the footer) */}
      <section id="enquire-contact" className="frame-last bg-paper">
        <h2 className="sr-only">Contact us directly</h2>
        <div className="wrap pad-y grid min-h-0 gap-[var(--tile-gap)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="grid min-h-0 gap-[var(--tile-gap)] sm:grid-cols-3 lg:grid-cols-1 lg:grid-rows-3">
            <a href={contact.whatsappHref} target="_blank" rel="noopener" className="flex items-center gap-4 bg-sage-deep px-6 py-4 text-white transition-colors hover:bg-sage-dark">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10"><WhatsAppIcon /></span>
              <span className="grid">
                <span className="h-card">WhatsApp</span>
                <span className="text-[16px] text-white/85">{contact.whatsapp}</span>
              </span>
            </a>
            <a href={contact.officeHref} className="flex items-center gap-4 bg-ivory px-6 py-4 text-ink transition-colors hover:bg-sage-mist">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-paper text-sage-deep"><PhoneIcon /></span>
              <span className="grid">
                <span className="h-card">Office</span>
                <span className="text-[16px] text-ink-soft">{contact.office}</span>
              </span>
            </a>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-4 bg-ivory px-6 py-4 text-ink transition-colors hover:bg-sage-mist">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-paper text-sage-deep"><MailIcon /></span>
              <span className="grid">
                <span className="h-card">Email</span>
                <span className="text-[16px] text-ink-soft">{contact.email}</span>
              </span>
            </a>
          </div>
          <a href={contact.maps} target="_blank" rel="noopener" className="group grid min-h-64 grid-rows-[1fr_auto] bg-ivory text-ink">
            <span className="media media-zoom">
              <Img name="atmosphere3" alt="Bamboo gate at the entrance" sizes="(min-width: 1024px) 56vw, 100vw" h={52} position="50% 60%" />
            </span>
            <span className="flex items-center gap-2 px-6 py-4 text-[16px] font-semibold transition-colors group-hover:bg-sage-mist">
              <MapIcon /> {contact.place}, open in Google Maps
            </span>
          </a>
        </div>
      </section>
    </>
  );
}
