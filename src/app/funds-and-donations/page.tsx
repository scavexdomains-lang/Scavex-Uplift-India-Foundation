import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ShieldCheck, FileCheck2, Lock } from "lucide-react";
import { REPRESENTATIVE_IMAGES } from "@/data/foundation";
import { DonationExperience } from "@/components/DonationExperience";
import { HeroEntrance } from "@/components/MotionPrimitives";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Funds and Donations",
  description:
    "Support the charitable objectives of Scavex Uplift India Foundation through secure, server-verified Razorpay voluntary contributions with official PDF donation receipts.",
  path: "/funds-and-donations",
});

export default async function FundsAndDonationsPage({
  searchParams,
}: {
  searchParams: Promise<{ purpose?: string }>;
}) {
  const params = await searchParams;
  const initialPurpose = params?.purpose;

  return (
    <div className="bg-white text-[#252B29]">
      {/* Section 01 — Donation Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 bg-[#123C32] text-white overflow-hidden">
        <Image
          src={REPRESENTATIVE_IMAGES.heroCommunity.src}
          alt={REPRESENTATIVE_IMAGES.heroCommunity.alt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0C2A23]/90 via-[#123C32]/85 to-[#123C32]"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <HeroEntrance delay={0.05}>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#C6A052]">
                Funds &amp; Voluntary Contributions
              </span>
            </HeroEntrance>
            <HeroEntrance delay={0.12}>
              <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[52px] text-white leading-tight">
                Your Contribution Can Support Meaningful Change
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.2}>
              <div className="space-y-4 text-base sm:text-lg text-white/85 leading-relaxed max-w-3xl">
                <p>
                  Support the charitable objectives of Scavex Uplift India Foundation through
                  voluntary contributions.
                </p>
                <p>
                  Your contribution can support the foundation&apos;s wider mission across
                  education, environmental sustainability, agricultural development, women&apos;s
                  welfare, public health awareness, community development, cultural preservation and
                  sports development.
                </p>
              </div>
            </HeroEntrance>
            <HeroEntrance delay={0.28}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#donation-form"
                  className="inline-flex items-center gap-2.5 min-h-[50px] px-7 py-3 rounded-md bg-[#C6A052] text-[#123C32] font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#E9D8AE] transition-colors"
                >
                  <span>MAKE A CONTRIBUTION</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#receipt-lookup"
                  className="inline-flex items-center gap-2 min-h-[50px] px-6 py-3 rounded-md border border-white/30 text-white text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  <span>Retrieve Existing Receipt</span>
                </a>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* Sections 02–06 — Interactive Categories, Amount, Form, Razorpay Checkout, Receipt */}
      <DonationExperience initialPurpose={initialPurpose} />

      {/* Section 08 — Donation Transparency */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
                Donation Transparency
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">
                Responsible Contributions. Clear Records.
              </h2>
              <p className="text-base text-[#252B29]/85 leading-relaxed">
                Scavex Uplift India Foundation aims to conduct its activities on a non-profit and
                charitable basis, applying income towards its stated objectives in accordance with
                applicable laws.
              </p>
              <p className="text-sm text-[#252B29]/75 leading-relaxed">
                Every online transaction undergoes server-side order creation, cryptographic
                signature verification, and webhook reconciliation before a Donation Receipt is
                issued. Verified financial reports and statutory registrations will be published here
                as applicable.
              </p>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-3 gap-4">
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
                    className="p-5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 space-y-2.5"
                  >
                    <Icon className="w-5 h-5 text-[#087D58]" aria-hidden="true" />
                    <h3 className="font-display font-bold text-sm text-[#123C32]">{card.title}</h3>
                    <p className="text-xs text-[#252B29]/75 leading-relaxed">{card.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#123C32]/10 flex flex-wrap gap-6 text-xs text-[#252B29]/75">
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
