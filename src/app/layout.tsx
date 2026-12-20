import type { Metadata, Viewport } from "next";
import {
  Manrope,
  Plus_Jakarta_Sans,
  Cormorant_Garamond,
  Inter,
  Michroma,
} from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollProgressBar } from "@/components/InstitutionalCharts";
import { BackToTopButton } from "@/components/NavigationChrome";
import { SITE_META } from "@/data/foundation";
import { getOrganizationJsonLd } from "@/lib/seo";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const michroma = Michroma({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-michroma",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#123C32",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.url),
  title: {
    default: `${SITE_META.name} | ${SITE_META.tagline}`,
    template: `%s | ${SITE_META.name}`,
  },
  description:
    "Scavex Uplift India Foundation is committed to advancing education, social welfare, environmental sustainability, agricultural development, healthcare awareness, cultural preservation, and sports development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getOrganizationJsonLd();

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${plusJakarta.variable} ${cormorant.variable} ${inter.variable} ${michroma.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#252B29] antialiased selection:bg-[#123C32] selection:text-white">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <ScrollProgressBar />
        <Header />

        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>

        <BackToTopButton />
        <Footer />
      </body>
    </html>
  );
}
