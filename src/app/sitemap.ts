import type { MetadataRoute } from "next";
import { REPRESENTATIVE_IMAGES, SITE_META } from "@/data/foundation";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_META.url.replace(/\/$/, "");
  const now = new Date();

  const img = (src: string) => `${baseUrl}${src}`;

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
      images: [
        img(REPRESENTATIVE_IMAGES.heroCommunity.src),
        img("/images/scavex-logo.png"),
        img(REPRESENTATIVE_IMAGES.educationSkills.src),
        img(REPRESENTATIVE_IMAGES.environmentAgriculture.src),
      ],
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [img(REPRESENTATIVE_IMAGES.aboutVision.src)],
    },
    {
      url: `${baseUrl}/charity-services`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [
        img(REPRESENTATIVE_IMAGES.educationSkills.src),
        img(REPRESENTATIVE_IMAGES.humanitarianSupport.src),
        img(REPRESENTATIVE_IMAGES.environmentAgriculture.src),
        img(REPRESENTATIVE_IMAGES.womenWelfare.src),
        img(REPRESENTATIVE_IMAGES.healthcareWellbeing.src),
        img(REPRESENTATIVE_IMAGES.culturalHeritage.src),
        img(REPRESENTATIVE_IMAGES.cricketDevelopment.src),
        img(REPRESENTATIVE_IMAGES.scienceInnovation.src),
      ],
    },
    {
      url: `${baseUrl}/funds-and-donations`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [img(REPRESENTATIVE_IMAGES.humanitarianSupport.src)],
    },
    {
      url: `${baseUrl}/csr-and-fcra`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [img(REPRESENTATIVE_IMAGES.environmentAgriculture.src)],
    },
    {
      url: `${baseUrl}/join-with-us`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [img(REPRESENTATIVE_IMAGES.womenWelfare.src)],
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
      images: [
        img(REPRESENTATIVE_IMAGES.culturalHeritage.src),
        img(REPRESENTATIVE_IMAGES.cricketDevelopment.src),
        img(REPRESENTATIVE_IMAGES.scienceInnovation.src),
        img(REPRESENTATIVE_IMAGES.healthcareWellbeing.src),
      ],
    },
    {
      url: `${baseUrl}/contact-us`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [img(REPRESENTATIVE_IMAGES.scienceInnovation.src)],
    },
    {
      url: `${baseUrl}/policies`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
      images: [img(REPRESENTATIVE_IMAGES.healthcareWellbeing.src)],
    },
  ];
}
