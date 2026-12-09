import type { Metadata, Viewport } from "next";
import { Raleway } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FooterHeight } from "@/components/FooterHeight";
import { MotionRoot } from "@/components/motion";
import { SlideIn } from "@/components/SlideIn";
import "./globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Amrtasiddhi Ayurvedic Center, Ubud Bali",
    template: "%s | Amrtasiddhi Ayurvedic Center",
  },
  description:
    "The first Ayurvedic center in Bali, since 2007. Authentic Panchakarma, detox, rejuvenation and weight loss programs in Ubud.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={raleway.variable}>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:p-3"
        >
          Skip to content
        </a>
        <MotionRoot>
          <Header />
          <main id="content">{children}</main>
          <Footer />
        </MotionRoot>
        <FooterHeight />
        <SlideIn />
      </body>
    </html>
  );
}
