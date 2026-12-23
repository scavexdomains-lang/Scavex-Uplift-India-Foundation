import type { Metadata } from "next";
import JoinVolunteerForm from "@/components/JoinVolunteerForm";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, GuideBanner, HeadingBox } from "@/components/PageHelpers";
import { REPRESENTATIVE_IMAGES } from "@/data/foundation";
import { buildPageJsonLd, buildPageMetadata, type FaqEntry } from "@/lib/seo";

const JOIN_DESC =
  "Volunteer or join Uplift India by Scavex Foundation in Udumalpet, Tirupur & Coimbatore for enterprise mentoring, welfare drives & scheme guidance.";

const JOIN_FAQS: FaqEntry[] = [
  {
    q: "Who can join or volunteer with Scavex Uplift India Foundation?",
    a: "Students, educators, healthcare and sustainability advocates, sports coaches, and institutional partners across Udumalpet, Tirupur, Coimbatore, Tamil Nadu, and India can apply online via the Join With Us form.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "Join With Us",
  description: JOIN_DESC,
  path: "/join-with-us",
  keywords: [
    "volunteer Udumalpet",
    "join Uplift India",
    "Scavex Foundation volunteering",
    "Coimbatore NGO volunteer",
  ],
});

export default function JoinWithUsPage() {
  const jsonLd = buildPageJsonLd({
    title: "Join With Us",
    description: JOIN_DESC,
    path: "/join-with-us",
    pageType: "WebPage",
    faqs: JOIN_FAQS,
  });

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 light-mesh-hero border-b border-[#123C32]/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 light-institutional-grid opacity-70 pointer-events-none"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Join With Us", href: "/join-with-us" },
            ]}
          />
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <HeadingBox
                eyebrow="Participation & Volunteering"
                title="Be Part of Something Meaningful"
                tag="h1"
                accent="emerald"
              />
              <div className="rounded-2xl bg-white/95 border border-[#123C32]/12 p-6 space-y-4 text-base sm:text-lg text-[#252B29]/85 leading-relaxed shadow-2xs">
                <p>
                  Participate in the vision of{" "}
                  <span className="font-brand text-[0.82em] text-[#123C32]">
                    SCAVEX UPLIFT INDIA FOUNDATION
                  </span>{" "}
                  and contribute towards education, civic awareness, environmental sustainability,
                  community development, agriculture, cultural preservation and sports development.
                </p>
                <div>
                  <a
                    href="#volunteer-form"
                    className="inline-flex items-center gap-2.5 min-h-[50px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md"
                  >
                    BECOME A VOLUNTEER &darr;
                  </a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#123C32]/12 shadow-lg">
                <div className="relative rounded-2xl overflow-hidden h-[240px] sm:h-[300px]">
                  <img
                    src={REPRESENTATIVE_IMAGES.cricketDevelopment.src}
                    alt={REPRESENTATIVE_IMAGES.cricketDevelopment.alt}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 pt-2.5 pb-1 text-[11px] text-[#252B29]/70 flex items-center justify-between gap-2">
                  <span>{REPRESENTATIVE_IMAGES.cricketDevelopment.caption}</span>
                  <span className="font-bold text-[#087D58] shrink-0">6 Pathways</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <GuideBanner
            badge="How to Apply in 3 Steps"
            steps={[
              "Pick one of the six pathways below to pre-select your role",
              "Complete your profile, area of interest, and availability in the form",
              "Submit to receive a unique application reference number for review",
            ]}
          />
        </div>
      </section>

      <JoinVolunteerForm />
    </>
  );
}
