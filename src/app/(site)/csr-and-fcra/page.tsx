import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, GuideBanner, HeadingBox } from "@/components/PageHelpers";
import { buildPageJsonLd, buildPageMetadata, type FaqEntry } from "@/lib/seo";

const CSR_DESC =
  "CSR partnerships & FCRA disclosures for Scavex Foundation (Uplift India), a private community unit serving Udumalpet, Tirupur & Coimbatore.";

const CSR_FAQS: FaqEntry[] = [
  {
    q: "Does Scavex Uplift India Foundation collaborate on CSR initiatives?",
    a: "Yes. The foundation welcomes structured Corporate Social Responsibility (CSR) collaborations aligned with education, sustainability, women welfare, healthcare awareness, and sports development, alongside transparent statutory disclosures.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "CSR & FCRA",
  description: CSR_DESC,
  path: "/csr-and-fcra",
  keywords: [
    "CSR partnerships Udumalpet",
    "CSR Tamil Nadu NGO",
    "FCRA compliance disclosure",
  ],
});

const CSR_PILLARS = [
  {
    num: "01",
    title: "Access to Education",
    desc: "Advancing academic learning, vocational skill readiness, employability workshops, media literacy, and scientific curiosity for underserved learners.",
    href: "/charity-services#education-skill-development",
    accent: "border-l-[#087D58]",
  },
  {
    num: "02",
    title: "Access to Healthcare",
    desc: "Promoting preventive healthcare education, yoga, mental and physical wellbeing, hygiene awareness, and vital community health campaigns.",
    href: "/charity-services#healthcare-public-wellbeing",
    accent: "border-l-[#C6A052]",
  },
  {
    num: "03",
    title: "Economic Opportunities",
    desc: "Supporting self-employment readiness, women's welfare, entrepreneurship awareness programmes (EAP), innovation, and resilient livelihoods.",
    href: "/charity-services#women-welfare-entrepreneurship",
    accent: "border-l-[#123C32]",
  },
  {
    num: "04",
    title: "Healthy Environment",
    desc: "Working towards environmental sustainability, natural resource conservation, ecological balance, climate awareness, and sustainable agriculture.",
    href: "/charity-services#environmental-sustainability",
    accent: "border-l-[#087D58]",
  },
];

const CSR_APPROACHES = [
  {
    code: "PARTNERSHIP 01",
    title: "Strategic Partnerships",
    body: "Collaborating with mission-aligned corporate institutions, educational bodies, and social stakeholders within applicable statutory frameworks to amplify social impact.",
  },
  {
    code: "ENGAGEMENT 02",
    title: "Community Engagement",
    body: "Centering local participation, citizen empowerment, and grassroots awareness so communities become active co-creators in long-term development.",
  },
  {
    code: "INNOVATION 03",
    title: "Innovative Social Initiatives",
    body: "Designing practical, research-informed awareness, livelihood, and training programmes suited to evolving social, rural, and youth needs.",
  },
  {
    code: "IMPACT 04",
    title: "Measurable & Lasting Impact",
    body: "Upholding transparent recordkeeping, clear milestone documentation, and non-profit application of income solely towards stated charitable objectives.",
  },
];

export default function CsrAndFcraPage() {
  const jsonLd = buildPageJsonLd({
    title: "CSR & FCRA",
    description: CSR_DESC,
    path: "/csr-and-fcra",
    pageType: "WebPage",
    faqs: CSR_FAQS,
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
              { label: "CSR & FCRA", href: "/csr-and-fcra" },
            ]}
          />
          <HeadingBox
            eyebrow="Institutional Partnerships & Compliance"
            title="CSR & FCRA Framework"
            description="At Scavex Foundation, we envision an inclusive and sustainable society where every individual has access to education, healthcare, economic opportunities and a healthy environment. Through strategic partnerships, community engagement and innovative social development initiatives, we strive to create measurable and lasting impact."
            tag="h1"
            accent="gold"
          />
          <GuideBanner
            badge="CSR & FCRA Overview"
            steps={[
              "Review our core CSR impact vision across education, healthcare, livelihoods, and environment",
              "Explore our structured partnership & community engagement model",
              "Inspect our statutory FCRA, 80G/12AB, and institutional compliance posture",
            ]}
          />
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <HeadingBox
            eyebrow="Our CSR Vision"
            title="Four Pillars of Inclusive & Sustainable Impact"
            description="Every CSR initiative with Scavex Uplift India Foundation is aligned with long-term community dignity and ecological stewardship."
            accent="emerald"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CSR_PILLARS.map((p) => (
              <Link
                key={p.num}
                href={p.href}
                className={`obj-tile-highlight rounded-3xl bg-white border border-[#123C32]/14 border-l-4 ${p.accent} p-6 sm:p-7 space-y-3 shadow-sm flex flex-col justify-between transition-all`}
              >
                <div className="space-y-3">
                  <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#EAF0E9] text-[#087D58]">
                    CSR PILLAR {p.num}
                  </span>
                  <h2 className="font-display font-bold text-lg text-[#123C32]">{p.title}</h2>
                  <p className="text-sm text-[#252B29]/80 leading-relaxed">{p.desc}</p>
                </div>
                <span className="pt-3 border-t border-[#123C32]/10 text-xs font-bold uppercase tracking-wider text-[#087D58]">
                  View Programmes &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <HeadingBox
            eyebrow="How We Deliver CSR Outcomes"
            title="Partnerships, Community Engagement & Measurable Impact"
            accent="emerald"
          />
          <div className="grid sm:grid-cols-2 gap-6">
            {CSR_APPROACHES.map((a) => (
              <article
                key={a.code}
                className="rounded-3xl bg-[#F8F7F2] border border-[#123C32]/12 p-7 space-y-3 shadow-2xs"
              >
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-white border border-[#C6A052]/40 text-[#8B6821]">
                  {a.code}
                </span>
                <h3 className="font-display font-bold text-xl text-[#123C32]">{a.title}</h3>
                <p className="text-sm text-[#252B29]/85 leading-relaxed">{a.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 light-sage-wash border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <HeadingBox
            eyebrow="FCRA & Regulatory Governance"
            title="Statutory Compliance & Transparency Disclosures"
            description="Clear legal disclosures governing CSR collaborations, domestic voluntary contributions, and Foreign Contribution (Regulation) Act (FCRA) applicability."
            accent="forest"
          />
          <div className="grid lg:grid-cols-3 gap-6">
            <article className="rounded-3xl bg-white border border-[#123C32]/14 p-7 space-y-3 shadow-sm">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
                CSR Collaboration Policy
              </span>
              <h3 className="font-display font-bold text-xl text-[#123C32]">
                Corporate &amp; Institutional Partnerships
              </h3>
              <p className="text-sm text-[#252B29]/85 leading-relaxed">
                Corporate Social Responsibility engagements with{" "}
                <span className="font-brand text-[0.82em] text-[#123C32]">
                  SCAVEX UPLIFT INDIA FOUNDATION
                </span>{" "}
                are subject to applicable Indian company laws, formal partnership documentation,
                CSR-1 / statutory verification where required, and transparent fund-application
                records.
              </p>
            </article>
            <article className="rounded-3xl bg-white border border-[#123C32]/14 p-7 space-y-3 shadow-sm">
              <span className="inline-block px-3 py-1 rounded-full bg-[#FAF6EC] border border-[#C6A052]/40 text-[#8B6821] text-xs font-bold uppercase tracking-wider">
                FCRA Compliance Statement
              </span>
              <h3 className="font-display font-bold text-xl text-[#123C32]">
                Foreign Contribution Regulation Act (FCRA)
              </h3>
              <p className="text-sm text-[#252B29]/85 leading-relaxed">
                In accordance with Indian law, foreign contributions governed by the Foreign
                Contribution (Regulation) Act (FCRA) may only be accepted or processed where valid
                statutory FCRA registration or prior permission is formally held and verified. Until
                formally notified, this portal does not solicit FCRA foreign contributions.
              </p>
            </article>
            <article className="rounded-3xl bg-white border border-[#123C32]/14 p-7 space-y-3 shadow-sm">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
                Receipts &amp; Tax Clarity
              </span>
              <h3 className="font-display font-bold text-xl text-[#123C32]">
                Accurate Financial Documentation
              </h3>
              <p className="text-sm text-[#252B29]/85 leading-relaxed">
                Verified voluntary domestic contributions receive an official electronic{" "}
                <strong>Donation Receipt</strong> (PDF). Tax exemption claims (such as Section 80G
                or 12AB under the Income-tax Act) are not represented or implied unless valid
                statutory approvals are formally verified and published.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#F8F7F2]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="rounded-3xl bg-white border border-[#C6A052]/45 p-8 sm:p-12 text-center space-y-6 shadow-md">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-[0.18em]">
              Partner With Scavex Foundation
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">
              Explore Strategic Social Impact Collaborations
            </h2>
            <p className="text-sm sm:text-base text-[#252B29]/80 max-w-2xl mx-auto leading-relaxed">
              Connect with our institutional desk regarding CSR discussions, compliance documentation
              inquiries, or philanthropic collaboration.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/contact-us"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm uppercase tracking-wider shadow-sm"
              >
                Submit Institutional Enquiry &rarr;
              </Link>
              <Link
                href="/funds-and-donations"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-xl bg-white border-2 border-[#123C32]/20 text-[#123C32] font-bold text-sm uppercase tracking-wider hover:bg-[#EAF0E9]"
              >
                Support Voluntary Fund
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
