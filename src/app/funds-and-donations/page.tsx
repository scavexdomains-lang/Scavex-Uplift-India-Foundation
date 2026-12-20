import React, { Suspense } from "react";
import Link from "next/link";
import { ArrowDown, ShieldCheck, FileCheck2, Lock } from "lucide-react";
import { DonationExperience } from "@/components/DonationExperience";
import { HeroEntrance, SectionHeadingBox } from "@/components/MotionPrimitives";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Funds and Donations",
  description:
    "Support the charitable objectives of Scavex Uplift India Foundation through secure, server-verified Razorpay voluntary contributions with official PDF donation receipts.",
  path: "/funds-and-donations",
});

export default function FundsAndDonationsPage() {
  return (
    <div className="bg-white text-[#252B29]">
      {/* Section 01 — Luminous Light Donation Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 light-mesh-hero border-b border-[#123C32]/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 light-institutional-grid opacity-70 pointer-events-none"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <SectionHeadingBox
            eyebrow="Funds & Voluntary Contributions"
            title="Your Contribution Can Support Meaningful Change"
            headingTag="h1"
            accent="gold"
          />

          <HeroEntrance delay={0.14}>
            <div className="max-w-3xl space-y-4 text-base sm:text-lg text-[#252B29]/85 leading-relaxed">
              <p>
                Support the charitable objectives of Scavex Uplift India Foundation through
                voluntary contributions.
              </p>
              <p>
                Your contribution can support the foundation&apos;s wider mission across education,
                environmental sustainability, agricultural development, women&apos;s welfare, public
                health awareness, community development, cultural preservation and sports development.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#donation-form"
                  className="inline-flex items-center gap-2.5 min-h-[50px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:opacity-95 transition-opacity shadow-md"
                >
                  <span>MAKE A CONTRIBUTION</span>
                  <ArrowDown className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                </a>
                <a
                  href="#receipt-lookup"
                  className="inline-flex items-center gap-2 min-h-[50px] px-6 py-3 rounded-xl bg-white border border-[#123C32]/20 text-[#123C32] text-xs sm:text-sm font-semibold hover:bg-[#EAF0E9] transition-colors"
                >
                  <span>Retrieve Existing Receipt</span>
                </a>
              </div>
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* Sections 02–06 — Interactive Categories, Amount, Form, Razorpay Checkout, Receipt */}
      <Suspense
        fallback={
          <div className="py-20 text-center text-sm text-[#252B29]/70">
            Loading contribution interface...
          </div>
        }
      >
        <DonationExperience />
      </Suspense>

      {/* Section 08 — Donation Transparency */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeadingBox
            eyebrow="Donation Transparency"
            title="Responsible Contributions. Clear Records."
            description="Scavex Uplift India Foundation aims to conduct its activities on a non-profit and charitable basis, applying income towards its stated objectives in accordance with applicable laws."
            accent="emerald"
          />

          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                icon: Lock,
                title: "Server-Verified Orders",
                text: "Amounts are validated on the server before Razorpay order creation.",
              },
              {
                icon: ShieldCheck,
                title: "Signature & Webhook Checks",
                text: "Receipts are generated strictly after verified payment capture.",
              },
              {
                icon: FileCheck2,
                title: "Official Donation Receipt",
                text: "Downloadable PDF Donation Receipt (not a GST commercial invoice).",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="p-6 rounded-2xl bg-[#F8F7F2] border border-[#123C32]/10 space-y-2.5"
                >
                  <Icon className="w-5 h-5 text-[#087D58]" aria-hidden="true" />
                  <h3 className="font-display font-bold text-base text-[#123C32]">{card.title}</h3>
                  <p className="text-xs sm:text-sm text-[#252B29]/75 leading-relaxed">{card.text}</p>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#123C32]/10 flex flex-wrap gap-6 text-xs text-[#252B29]/75">
            <Link href="/policies#donation-policy" className="underline hover:text-[#123C32]">
              Read Donation Policy
            </Link>
            <Link href="/policies#refund-and-cancellation" className="underline hover:text-[#123C32]">
              Read Refund &amp; Cancellation Policy
            </Link>
            <Link href="/policies#financial-transparency" className="underline hover:text-[#123C32]">
              Read Financial Transparency Statement
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
