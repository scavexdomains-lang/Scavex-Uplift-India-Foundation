import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, HeadingBox } from "@/components/PageHelpers";
import { LEGAL_POLICIES } from "@/data/foundation";
import { buildPageJsonLd, buildPageMetadata } from "@/lib/seo";

const POLICIES_DESC =
  "Scavex Foundation policies: non-government status, no-guarantee scheme guidance, commercial separation from Scavex.in & Josiyar.in, privacy & terms.";

export const metadata: Metadata = buildPageMetadata({
  title: "Policies & Disclosures",
  description: POLICIES_DESC,
  path: "/policies",
  keywords: [
    "Scavex Foundation privacy policy",
    "donation and refund policy",
    "non-government disclaimer",
  ],
});

export default function PoliciesPage() {
  const jsonLd = buildPageJsonLd({
    title: "Policies & Disclosures",
    description: POLICIES_DESC,
    path: "/policies",
    pageType: "WebPage",
  });

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pt-28 sm:pt-36 pb-20 bg-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Policies & Disclosures", href: "/policies" },
            ]}
          />
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <HeadingBox
                eyebrow="Governance & Legal Compliance"
                title="Policies & Transparency Disclosures"
                description="Governing terms, privacy protections, voluntary donation rules, and transparency disclosures applicable to Scavex Uplift India Foundation."
                tag="h1"
                accent="emerald"
              />
            </div>
            <div className="lg:col-span-4 rounded-3xl bg-[#F8F7F2] border border-[#C6A052]/40 p-6 space-y-3 shadow-2xs">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
                6 Governing Statements
              </span>
              <p className="font-display font-bold text-lg text-[#123C32]">
                Clear Legal &amp; Financial Standards
              </p>
              <p className="text-xs text-[#252B29]/75 leading-relaxed">
                Select any policy badge below to jump straight to its complete statutory disclosure.
              </p>
            </div>
          </div>

          <nav aria-label="Policy Sections" className="flex flex-wrap gap-2">
            {LEGAL_POLICIES.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="px-4 py-2 rounded-xl bg-[#F8F7F2] border border-[#123C32]/12 text-xs font-semibold text-[#123C32] hover:bg-[#EAF0E9]"
              >
                {p.title}
              </a>
            ))}
          </nav>

          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
            {LEGAL_POLICIES.map((p) => (
              <section
                key={p.id}
                id={p.id}
                className="rounded-3xl bg-[#F8F7F2] border border-[#123C32]/12 p-7 sm:p-9 space-y-4 scroll-mt-28"
              >
                <h2 className="font-display font-bold text-2xl text-[#123C32] border-l-4 border-[#087D58] pl-3">
                  {p.title}
                </h2>
                <div className="space-y-3 text-sm sm:text-base text-[#252B29]/85 leading-relaxed">
                  {p.body.map((b, i) => (
                    <p key={i}>{b}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
