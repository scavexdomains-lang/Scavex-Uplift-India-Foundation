import React from "react";
import { REPRESENTATIVE_GALLERY_ITEMS } from "@/data/foundation";
import { GalleryExperience } from "@/components/GalleryExperience";
import { SectionHeadingBox } from "@/components/MotionPrimitives";
import { Breadcrumbs } from "@/components/NavigationChrome";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Gallery",
  description:
    "Editorial gallery showcasing foundation media archives and representative thematic visuals across education, environment, agriculture, women welfare, healthcare, heritage, and cricket development.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <div className="bg-white text-[#252B29]">
      <section className="pt-32 pb-12 sm:pt-36 light-mesh-hero border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Gallery", href: "/gallery" },
            ]}
          />
          <SectionHeadingBox
            eyebrow="Visual Archive & Focus Areas"
            title="Foundation Gallery"
            description="Explore our thematic visual directory across ten development areas. Authentic foundation photographs and videos are published here as initiatives are conducted and documented."
            headingTag="h1"
            accent="emerald"
          />
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryExperience initialItems={REPRESENTATIVE_GALLERY_ITEMS} />
        </div>
      </section>
    </div>
  );
}
