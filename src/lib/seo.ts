import type { Metadata } from "next";
import { CHARITABLE_FOCUS_AREAS, SITE_META } from "@/data/foundation";

export interface FaqEntry {
  q: string;
  a: string;
}

export function buildPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const fullTitle =
    input.path === "/"
      ? "Scavex Foundation | Igniting India"
      : `${input.title} | Scavex Foundation`;
  const canonicalUrl = `${SITE_META.url}${input.path === "/" ? "" : input.path}`;
  const ogImg = `${SITE_META.url}/images/og-logo-card.jpg`;

  if (input.noIndex) {
    return {
      title: fullTitle,
      description: input.description,
      robots: {
        index: false,
        follow: false,
        nocache: true,
      },
    };
  }

  return {
    title: fullTitle,
    description: input.description,
    applicationName: SITE_META.shortName,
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
      "Scavex Foundation India",
      "ScavexFoundation.org",
      "Scavex Foundation Udumalpet",
      "Scavex Foundation Erippalayam",
      "Scavex Foundation 642126",
      "Scavex Foundation Tirupur",
      "Scavex Foundation Coimbatore",
      "Scavex Foundation Pollachi",
      "Scavex Foundation Dharapuram",
      "Scavex Foundation Palani",
      "private community unit Tamil Nadu",
      "local enterprise mentoring Udumalpet",
      "welfare outreach Tamil Nadu",
      "state and central scheme paperwork help",
      "Igniting India Infinitely",
      ...(input.keywords || []),
    ],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-IN": canonicalUrl,
        "x-default": canonicalUrl,
      },
      types: {
        "text/plain": `${SITE_META.url}/llms.txt`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "Scavex Foundation",
      title: fullTitle,
      description: input.description,
      url: canonicalUrl,
      locale: "en_IN",
      images: [
        {
          url: ogImg,
          secureUrl: ogImg,
          type: "image/jpeg",
          width: 1200,
          height: 630,
          alt: `${SITE_META.name} — ${SITE_META.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: input.description,
      images: [
        {
          url: ogImg,
          alt: `${SITE_META.name} — ${SITE_META.tagline}`,
        },
      ],
    },
    other: {
      "geo.region": "IN-TN",
      "geo.placename": "Udumalpet, Tirupur, Coimbatore, Pollachi, Tamil Nadu, India",
      language: "en-IN",
      distribution: "global",
      rating: "general",
    },
  };
}

export function buildPageJsonLd(input: {
  title: string;
  description: string;
  path: string;
  pageType?: "WebPage" | "AboutPage" | "CollectionPage" | "ContactPage";
  faqs?: FaqEntry[];
  includeFocusList?: boolean;
}) {
  const fullTitle =
    input.path === "/"
      ? "Scavex Foundation | Igniting India"
      : `${input.title} | Scavex Foundation`;
  const canonicalUrl = `${SITE_META.url}${input.path === "/" ? "" : input.path}`;
  const ogImg = `${SITE_META.url}/images/og-logo-card.jpg`;

  const orgNode = {
    "@type": "NGO",
    "@id": `${SITE_META.url}/#organization`,
    name: SITE_META.name,
    alternateName: [
      "Scavex Foundation",
      "Uplift India",
      "Scavex Uplift Foundation",
      "Scavex Foundation India",
      "Scavex Uplift",
      "Scavex",
    ],
    url: SITE_META.url,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_META.url}/images/scavex-logo.png`,
      width: 1560,
      height: 463,
    },
    image: ogImg,
    slogan: SITE_META.tagline,
    description:
      "Scavex Uplift India Foundation (Uplift India / Scavex Foundation) is an independent, private non-profit community unit — never a state or government body — based in Erippalayam, Udumalpet (642126), serving Tirupur and Coimbatore with local enterprise mentoring, welfare outreach, and state/central scheme paperwork guidance.",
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
    areaServed: [
      { "@type": "City", name: "Udumalpet" },
      { "@type": "City", name: "Tirupur" },
      { "@type": "City", name: "Coimbatore" },
      { "@type": "City", name: "Pollachi" },
      { "@type": "City", name: "Dharapuram" },
      { "@type": "City", name: "Palani" },
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
    ],
    sameAs: [
      SITE_META.ecosystemLinks.scavex,
      SITE_META.ecosystemLinks.josiyar,
      SITE_META.ecosystemLinks.founder,
      "https://razorpay.me/@scavexupliftindiafoundation",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `${SITE_META.url}/contact-us`,
      availableLanguage: ["English", "Tamil"],
      areaServed: "IN",
    },
    potentialAction: [
      {
        "@type": "DonateAction",
        name: "Donate to Scavex Uplift India Foundation",
        target: `${SITE_META.url}/funds-and-donations`,
      },
      {
        "@type": "JoinAction",
        name: "Volunteer or Partner with Scavex Uplift India Foundation",
        target: `${SITE_META.url}/join-with-us`,
      },
    ],
    knowsAbout: [
      ...CHARITABLE_FOCUS_AREAS.map((f) => f.title),
      "Local Enterprise Mentoring",
      "State and Central Scheme Paperwork Checklists",
      "Corporate Social Responsibility (CSR) Partnerships",
      "Skill Development and Employability",
      "Youth Cricket Development",
    ],
    ...(SITE_META.verifiedEmail ? { email: SITE_META.verifiedEmail } : {}),
    ...(SITE_META.verifiedPhone ? { telephone: SITE_META.verifiedPhone } : {}),
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": `${SITE_META.url}/#website`,
    url: SITE_META.url,
    name: "Scavex Foundation",
    alternateName: [SITE_META.name, "Uplift India"],
    description: SITE_META.supportingPhrase,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_META.url}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_META.url}/charity-services?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const webPageNode = {
    "@type": input.pageType || "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: fullTitle,
    description: input.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_META.url}/#website` },
    about: { "@id": `${SITE_META.url}/#organization` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: ogImg,
      width: 1200,
      height: 630,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["main h1", "main h2", "main p"],
    },
  };

  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_META.url },
    ...(input.path !== "/"
      ? [{ "@type": "ListItem", position: 2, name: input.title, item: canonicalUrl }]
      : []),
  ];

  const breadcrumbNode = {
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl}#breadcrumb`,
    itemListElement: breadcrumbItems,
  };

  const graph: Record<string, unknown>[] = [
    orgNode,
    websiteNode,
    webPageNode,
    breadcrumbNode,
  ];

  if (input.faqs && input.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: input.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    });
  }

  if (input.includeFocusList) {
    graph.push({
      "@type": "ItemList",
      "@id": `${canonicalUrl}#focus-areas`,
      name: "Charitable Focus Areas of Scavex Uplift India Foundation",
      numberOfItems: CHARITABLE_FOCUS_AREAS.length,
      itemListElement: CHARITABLE_FOCUS_AREAS.map((area, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: area.title,
        description: area.note,
        url: `${SITE_META.url}/charity-services`,
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
