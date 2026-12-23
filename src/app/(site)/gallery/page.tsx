import type { Metadata } from "next";
import GalleryExplorer from "@/components/GalleryExplorer";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, GuideBanner, HeadingBox } from "@/components/PageHelpers";
import { REPRESENTATIVE_IMAGES } from "@/data/foundation";
import { buildPageJsonLd, buildPageMetadata } from "@/lib/seo";

const GALLERY_DESC =
  "Uplift India gallery by Scavex Foundation showcasing Udumalpet, Tirupur & Coimbatore community workshops, youth sports, health & ecology drives.";

export const metadata: Metadata = buildPageMetadata({
  title: "Gallery",
  description: GALLERY_DESC,
  path: "/gallery",
  keywords: [
    "Uplift India gallery",
    "Udumalpet community workshops",
    "Scavex Foundation media",
  ],
});

export default function GalleryPage() {
  const jsonLd = buildPageJsonLd({
    title: "Gallery",
    description: GALLERY_DESC,
    path: "/gallery",
    pageType: "CollectionPage",
  });

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pt-32 pb-12 sm:pt-36 light-mesh-hero border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Gallery", href: "/gallery" },
            ]}
          />
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8">
              <HeadingBox
                eyebrow="Visual Archive & Focus Areas"
                title="Foundation Gallery"
                description="Explore our thematic visual directory across ten development areas. Authentic foundation photographs and videos are published here as initiatives are conducted and documented."
                tag="h1"
                accent="emerald"
              />
            </div>
            <div className="lg:col-span-4">
              <figure className="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#123C32]/12 shadow-lg">
                <div className="relative rounded-2xl overflow-hidden h-[200px] sm:h-[240px]">
                  <img
                    src={REPRESENTATIVE_IMAGES.culturalHeritage.src}
                    alt={REPRESENTATIVE_IMAGES.culturalHeritage.alt}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 pt-2.5 pb-1 text-[11px] text-[#252B29]/70 flex items-center justify-between gap-2">
                  <span>10 Focus Categories</span>
                  <span className="font-bold text-[#087D58]">Masonry + Lightbox</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <GuideBanner
            badge="How to Explore Gallery"
            steps={[
              "Filter visuals by clicking any of the 10 development categories below",
              "Tap any photograph to open the full-screen lightbox viewer",
              "Use Left / Right arrows or Escape to browse cleanly",
            ]}
          />
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8">
          <GalleryExplorer />
        </div>
      </section>
    </>
  );
}
