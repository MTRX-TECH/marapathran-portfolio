import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/layout/LenisProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_KEYWORDS, SITE_URL } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Marapathran (Marapathran V) — Founder & Owner of MTRX TECH | Official Portfolio",
    template: "%s | Marapathran — MTRX TECH",
  },
  description:
    "Official portfolio of Marapathran (Marapathran V), Founder, CEO, and owner of MTRX TECH. Systems architect and software engineer building CampusOS, MTRX FLOW, MTRX Bus Tracker, TalentTrack, and CanteenPay.",
  keywords: SITE_KEYWORDS,
  authors: [{ name: "Marapathran", url: SITE_URL }],
  creator: "Marapathran",
  publisher: "MTRX TECH",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "SGLUk0LN_boSNZDrXTlj-pGYLIDu2axkwIwBtmnO3xA",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Marapathran — MTRX TECH Portfolio",
    title: "Marapathran (Marapathran V) — Founder & Owner of MTRX TECH",
    description:
      "Official personal branding portfolio of Marapathran, Founder & CEO of MTRX TECH. Explore CampusOS, MTRX FLOW, MTRX Bus Tracker, TalentTrack, and CanteenPay.",
    images: [
      {
        url: "/images/founder.png",
        width: 1200,
        height: 1200,
        alt: "Marapathran — Founder & CEO of MTRX TECH",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marapathran — Founder & Owner of MTRX TECH | Portfolio",
    description:
      "Official portfolio of Marapathran (Marapathran V), Founder & CEO of MTRX TECH.",
    images: ["/images/founder.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable} antialiased dark`}>
      <body className={`${inter.variable} font-sans antialiased bg-black text-white selection:bg-[var(--color-brand-gold)] selection:text-black`}>
        <JsonLd />
        <CustomCursor />
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
