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
      ? `Scavex — ${SITE_META.name} | ${SITE_META.tagline}`
      : `${input.title} | Scavex — ${SITE_META.name}`;
  const canonicalUrl = `${SITE_META.url}${input.path === "/" ? "" : input.path}`;
  const ogImg = input.image?.src || "/images/og-logo-card.jpg";

  return {
    title: fullTitle,
    description: input.description,
    authors: [{ name: SITE_META.name, url: SITE_META.url }],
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
      "Scavex",
      "Scavex Foundation",
      "Scavex Uplift India Foundation",
      "Scavex Uplift",
      "Scavex India",
      "Scavex NGO",
      "Igniting India Infinitely",
      "Scavex Udumalpet",
      "Scavex Tirupur",
      "Scavex Coimbatore",
      "Scavex Pollachi",
      "Scavex Tamil Nadu",
      "Education and skill development",
      "Environmental awareness",
      "Sustainable agriculture",
      "Women welfare",
      "Community development",
      "Healthcare awareness",
      "Cricket development",
      "Cultural heritage preservation",
      "CSR partnerships India",
      "Charitable foundation India",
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
          width: input.image?.width || 1600,
          height: input.image?.height || 900,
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
      "geo.region": "IN",
      "geo.placename": "India",
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": `${SITE_META.url}/#organization`,
    name: SITE_META.name,
    alternateName: SITE_META.shortName,
    url: SITE_META.url,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_META.url}/images/scavex-logo.png`,
    },
    image: `${SITE_META.url}/images/hero-community.webp`,
    description:
      "Scavex Uplift India Foundation is a charitable, non-profit foundation dedicated to advancing education, social welfare, environmental sustainability, agriculture, healthcare awareness, cultural heritage preservation, and sports development.",
    slogan: SITE_META.tagline,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    knowsAbout: [
      "Education and Skill Development",
      "Environmental Sustainability",
      "Sustainable Agriculture and Rural Development",
      "Women Welfare and Entrepreneurship",
      "Healthcare and Public Wellbeing",
      "Cultural and Spiritual Heritage Preservation",
      "Sports, Yoga, and Cricket Development",
      "Science, Innovation, and Space Awareness",
      "Corporate Social Responsibility (CSR) Partnerships",
      "Civic Responsibility and Humanitarian Relief",
    ],
    ...(SITE_META.verifiedEmail ? { email: SITE_META.verifiedEmail } : {}),
    ...(SITE_META.verifiedPhone ? { telephone: SITE_META.verifiedPhone } : {}),
  };
}
