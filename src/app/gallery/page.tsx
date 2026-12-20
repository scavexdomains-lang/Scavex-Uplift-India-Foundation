import React from "react";
import { REPRESENTATIVE_GALLERY_ITEMS } from "@/data/foundation";
import { listGalleryItems } from "@/lib/db";
import { GalleryDisplayItem, GalleryExperience } from "@/components/GalleryExperience";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Gallery",
  description:
    "Editorial gallery showcasing foundation media archives and representative thematic visuals across education, environment, agriculture, women welfare, healthcare, heritage, and cricket development.",
  path: "/gallery",
});

export default async function GalleryPage() {
  let dbItems: Awaited<ReturnType<typeof listGalleryItems>> = [];
  try {
    dbItems = await listGalleryItems(true);
  } catch {
    dbItems = [];
  }

  const publishedDbItems: GalleryDisplayItem[] = dbItems.map((item) => ({
    id: `db-${item.id}`,
    title: item.title,
    category: item.category,
    caption: item.caption,
    mediaUrl: item.mediaUrl,
    mediaType: item.mediaType,
    isRepresentative: item.isRepresentative,
    aspect: "landscape",
  }));

  const combinedItems: GalleryDisplayItem[] = [
    ...publishedDbItems,
    ...REPRESENTATIVE_GALLERY_ITEMS,
  ];

  return (
    <div className="bg-white text-[#252B29] pt-28 sm:pt-36 pb-20">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#087D58]">
            Visual Archive &amp; Focus Areas
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#123C32] leading-tight">
            Foundation Gallery
          </h1>
          <p className="text-base sm:text-lg text-[#252B29]/80 leading-relaxed">
            Explore our thematic visual directory across ten development areas. Authentic foundation
            photographs and videos are published here as initiatives are conducted and documented.
          </p>
        </div>

        <GalleryExperience items={combinedItems} />
      </div>
    </div>
  );
}
