import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "M & J Services | Colchester's Roofing Supply Specialists",
  description:
    "Essex's trusted roofing supply specialists. Tiles, slate, guttering, fascias and expert tile matching. 4.9★ rated. Trade counter at 7 Grange Way, Colchester. Call 01206 864056.",
  keywords: [
    "roofing supplies Colchester",
    "roof tiles Essex",
    "tile matching",
    "guttering",
    "fascias soffits",
    "roofing merchant",
  ],
  openGraph: {
    title: "M & J Services | Colchester's Roofing Supply Specialists",
    description:
      "Essex's trusted roofing supply specialists. Expert tile matching, trade pricing, decades of knowledge.",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
