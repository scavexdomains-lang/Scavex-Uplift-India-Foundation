import type { Metadata } from "next";
import { SITE_META } from "@/data/foundation";

export function buildPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const fullTitle =
    input.path === "/"
      ? `${SITE_META.name} | ${SITE_META.tagline}`
      : `${input.title} | ${SITE_META.name}`;
  const canonicalUrl = `${SITE_META.url}${input.path === "/" ? "" : input.path}`;

  return {
    title: fullTitle,
    description: input.description,
    keywords: [
      "Scavex Uplift India Foundation",
      "Education and skill development",
      "Environmental awareness",
      "Sustainable agriculture",
      "Women welfare",
      "Community development",
      "Healthcare awareness",
      "Cricket development",
      "Cultural heritage preservation",
      "Charitable foundation India",
      ...(input.keywords || []),
    ],
    alternates: {
      canonical: canonicalUrl,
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
          url: `${SITE_META.url}/images/hero-community.webp`,
          width: 1600,
          height: 900,
          alt: `${SITE_META.name} — ${SITE_META.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: input.description,
      images: [`${SITE_META.url}/images/hero-community.webp`],
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: SITE_META.name,
    url: SITE_META.url,
    description:
      "Scavex Uplift India Foundation is a charitable, non-profit foundation dedicated to advancing education, social welfare, environmental sustainability, agriculture, healthcare awareness, cultural heritage preservation, and sports development.",
    slogan: SITE_META.tagline,
    areaServed: "IN",
    ...(SITE_META.verifiedEmail ? { email: SITE_META.verifiedEmail } : {}),
    ...(SITE_META.verifiedPhone ? { telephone: SITE_META.verifiedPhone } : {}),
  };
}
