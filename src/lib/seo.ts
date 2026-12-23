import type { Metadata } from "next";
import { SITE_META } from "@/data/foundation";

export function buildPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: { src: string; width?: number; height?: number; alt?: string };
}): Metadata {
  const fullTitle =
    input.path === "/"
      ? "Scavex Foundation | Uplift India Udumalpet Unit"
      : `${input.title} | Scavex Foundation Uplift India`;
  const canonicalUrl = `${SITE_META.url}${input.path === "/" ? "" : input.path}`;
  const ogImg = input.image?.src || "/images/og-logo-card.jpg";

  return {
    title: fullTitle,
    description: input.description,
    authors: [
      { name: SITE_META.name, url: SITE_META.url },
      { name: SITE_META.founder.name, url: SITE_META.founder.url },
    ],
    publisher: SITE_META.name,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    keywords: [
      "Scavex Foundation",
      "Uplift India",
      "Scavex Uplift Foundation",
      "Scavex Uplift India Foundation",
      "Scavex Foundation Udumalpet",
      "Scavex Foundation Tirupur",
      "Scavex Foundation Coimbatore",
      "Scavex Foundation 642126",
      "Uplift India Udumalpet",
      "private community unit Tamil Nadu",
      "local enterprise mentoring Udumalpet",
      "state and central scheme paperwork help",
      "welfare outreach Tamil Nadu",
      "CSR partnerships India",
      ...(input.keywords || []),
    ],
    alternates: {
      canonical: canonicalUrl,
      types: {
        "text/plain": `${SITE_META.url}/llms.txt`,
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_META.name,
      title: fullTitle,
      description: input.description,
      url: canonicalUrl,
      locale: "en_IN",
      images: [
        {
          url: `${SITE_META.url}${ogImg}`,
          width: input.image?.width || 1200,
          height: input.image?.height || 630,
          alt: input.image?.alt || `${SITE_META.name} — ${SITE_META.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: input.description,
      images: [`${SITE_META.url}${ogImg}`],
    },
    other: {
      "geo.region": "IN-TN",
      "geo.placename": "Udumalpet, Tirupur, Coimbatore, Tamil Nadu, India",
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": `${SITE_META.url}/#organization`,
    name: SITE_META.name,
    alternateName: [
      "Scavex Foundation",
      "Uplift India",
      "Scavex Uplift Foundation",
      "Scavex Foundation India",
      "Scavex Uplift",
    ],
    url: SITE_META.url,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_META.url}/images/scavex-logo.png`,
    },
    image: `${SITE_META.url}/images/og-logo-card.jpg`,
    description:
      "Scavex Uplift India Foundation (Uplift India / Scavex Foundation) is a private, non-government community unit in Erippalayam, Udumalpet (642126), serving Tirupur and Coimbatore with local enterprise mentoring, welfare outreach, and state/central scheme paperwork checklists.",
    slogan: SITE_META.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_META.address.street,
      addressLocality: SITE_META.address.locality,
      addressRegion: SITE_META.address.region,
      postalCode: SITE_META.address.postalCode,
      addressCountry: SITE_META.address.country,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    founder: {
      "@type": "Person",
      name: SITE_META.founder.name,
      url: SITE_META.founder.url,
      sameAs: [SITE_META.founder.url],
    },
    sameAs: [
      SITE_META.ecosystemLinks.scavex,
      SITE_META.ecosystemLinks.josiyar,
      SITE_META.ecosystemLinks.founder,
    ],
    areaServed: [
      { "@type": "City", name: "Udumalpet" },
      { "@type": "City", name: "Tirupur" },
      { "@type": "City", name: "Coimbatore" },
      { "@type": "City", name: "Pollachi" },
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
    ],
    ...(SITE_META.verifiedEmail ? { email: SITE_META.verifiedEmail } : {}),
    ...(SITE_META.verifiedPhone ? { telephone: SITE_META.verifiedPhone } : {}),
  };
}
