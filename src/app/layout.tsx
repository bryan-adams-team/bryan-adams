import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import "./contact.css";
import "./admin.css";
import "./donate.css";
import "./reviews.css";
import "./home.css";
import "./membership.css";
import "./payment.css";
import "./bg.css";
import "./gifts.css";
import "./polish.css";
import "./design.css";
import "./logo.css"
import "./nav.css";
import NavbarShell from "@/components/layout/NavbarShell";
import Footer from "@/components/layout/Footer";
import PageBackgroundShell from "@/components/ui/PageBackgroundShell";
import "./community.css";
import "./copy.css";
import "./tickets.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bryan Adams Fan Experience",
    template: "%s | Bryan Adams Fan Experience",
  },
  description:
    "An independent fan space celebrating the music, shows and community around Bryan Adams. Not the official website.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${dmSans.variable} ${cormorant.variable}`}
    >
      <body>
        <PageBackgroundShell />
        <NavbarShell />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}