import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, GuideBanner, HeadingBox } from "@/components/PageHelpers";
import { DONATION_CATEGORIES } from "@/data/foundation";
import { buildPageJsonLd, buildPageMetadata, type FaqEntry } from "@/lib/seo";

const DONATE_DESC =
  "Support Scavex Foundation (Uplift India) via verified Razorpay (@scavexupliftindiafoundation). Official donation receipt issued within 24 hours.";

const DONATE_FAQS: FaqEntry[] = [
  {
    q: "How do I receive my donation receipt?",
    a: "Every verified Razorpay contribution receives an official foundation invoice and receipt within 24 hours.",
  },
  {
    q: "Are 80G or 12AB tax exemptions automatically implied?",
    a: "Voluntary donations are received in accordance with applicable Indian laws. Tax exemption claims such as 80G or 12AB are not implied unless separately verified and disclosed.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "Funds and Donations",
  description: DONATE_DESC,
  path: "/funds-and-donations",
  keywords: [
    "donate to Scavex Foundation",
    "Uplift India Razorpay donation",
    "official donation receipt",
  ],
});

const RAZORPAY_ME_URL = "https://razorpay.me/@scavexupliftindiafoundation";

export default function FundsAndDonationsPage() {
  const jsonLd = buildPageJsonLd({
    title: "Funds and Donations",
    description: DONATE_DESC,
    path: "/funds-and-donations",
    pageType: "WebPage",
    faqs: DONATE_FAQS,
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
              { label: "Funds and Donations", href: "/funds-and-donations" },
            ]}
          />
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <HeadingBox
                eyebrow="Funds & Voluntary Contributions"
                title="Your Contribution Can Support Meaningful Change"
                tag="h1"
                accent="gold"
              />
              <div className="rounded-2xl bg-white/95 border border-[#123C32]/12 p-6 space-y-3 text-base sm:text-lg text-[#252B29]/85 leading-relaxed shadow-2xs">
                <p>
                  Support the charitable objectives of{" "}
                  <span className="font-brand text-[0.82em] text-[#123C32]">
                    SCAVEX UPLIFT INDIA FOUNDATION
                  </span>{" "}
                  through voluntary contributions on our official Razorpay portal.
                </p>
                <p>
                  Your contribution supports education, environmental sustainability, agricultural
                  development, women&apos;s welfare, public health awareness, community development,
                  cultural preservation and sports development.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border border-[#C6A052]/50 p-6 sm:p-7 shadow-[0_18px_48px_rgba(18,60,50,0.08)] space-y-5 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#123C32] via-[#C6A052] to-[#087D58]"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
                    Verified Razorpay Portal
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#8B6821]">
                    @scavexupliftindiafoundation
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-[#EAF0E9]/70 border border-[#087D58]/25 text-xs sm:text-sm text-[#123C32] leading-relaxed">
                  <strong className="block font-display text-sm text-[#123C32] mb-1">
                    &#10003; Pay With Confidence
                  </strong>
                  Pay with confidence &mdash; you will receive the official invoice / donation
                  receipt within <strong>24 hours</strong> after your contribution is completed.
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 font-semibold text-[#123C32]">
                    &#10003; Official Razorpay.me
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 font-semibold text-[#123C32]">
                    &#10003; Invoice Within 24h
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 font-semibold text-[#123C32]">
                    &#10003; UPI, Cards &amp; NetBanking
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 font-semibold text-[#123C32]">
                    &#10003; Bank-Grade Encryption
                  </div>
                </div>
                <a
                  href={RAZORPAY_ME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full min-h-[52px] px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] hover:from-[#087D58] hover:to-[#123C32] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md transition-all"
                >
                  Click Here to Donate Us &rarr;
                </a>
              </div>
            </div>
          </div>

          <GuideBanner
            badge="How to Contribute Safely in 3 Simple Steps"
            steps={[
              "Step 1: Click 'Click Here to Donate Us' to open our official Razorpay link (razorpay.me/@scavexupliftindiafoundation)",
              "Step 2: Enter any amount you wish and pay via UPI, Cards, NetBanking, or approved wallets over Razorpay SSL",
              "Step 3: Pay with confidence — receive your official invoice / donation receipt within 24 hours",
            ]}
          />
        </div>
      </section>

      <section id="donation-form" className="py-14 sm:py-20 bg-white border-b border-[#123C32]/10 scroll-mt-24">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-3xl bg-gradient-to-br from-[#F8F7F2] via-white to-[#EAF0E9]/85 border-2 border-[#C6A052]/45 p-7 sm:p-12 shadow-[0_22px_60px_rgba(18,60,50,0.08)] relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#123C32] via-[#C6A052] to-[#087D58]"
            />
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF0E9] border border-[#087D58]/25">
                  <span className="w-2 h-2 rounded-full bg-[#087D58]" />
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#087D58]">
                    Official Razorpay Payment Link
                  </span>
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-4xl text-[#123C32] leading-tight">
                  Support{" "}
                  <span className="font-brand text-[0.78em] block sm:inline mt-1 sm:mt-0">
                    SCAVEX UPLIFT INDIA FOUNDATION
                  </span>{" "}
                  Directly &amp; Securely
                </h2>
                <p className="text-base sm:text-lg text-[#252B29]/85 leading-relaxed">
                  Click the button below to proceed directly to our verified Razorpay payment
                  portal. Every contribution is voluntary, processed through Razorpay&apos;s PCI-DSS
                  certified gateway, and helps advance our charitable objectives across India.
                </p>
                <div className="p-5 rounded-2xl bg-white border border-[#087D58]/30 shadow-xs space-y-2">
                  <p className="text-sm sm:text-base font-bold text-[#123C32] flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#087D58] text-white text-xs"
                    >
                      &#10003;
                    </span>
                    Pay With Confidence &mdash; Official Receipt / Invoice Within 24 Hours
                  </p>
                  <p className="text-xs sm:text-sm text-[#252B29]/80 leading-relaxed">
                    Contribute with complete peace of mind. You will receive an instant payment
                    confirmation from Razorpay upon transaction completion, and our Foundation team
                    will issue your official Donation Receipt / Invoice within{" "}
                    <strong>24 hours</strong>.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
                  <a
                    href={RAZORPAY_ME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 min-h-[58px] px-8 py-4 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] hover:from-[#087D58] hover:to-[#123C32] text-white font-bold text-sm sm:text-base uppercase tracking-wider shadow-lg transition-all"
                  >
                    Click Here to Donate Us &rarr;
                  </a>
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center justify-center min-h-[52px] px-6 py-3.5 rounded-xl bg-white border border-[#123C32]/20 hover:border-[#087D58] text-[#123C32] font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    Need Help? Contact Foundation
                  </Link>
                </div>
                <p className="text-xs font-mono text-[#252B29]/70 break-all">
                  Verified Destination:{" "}
                  <a
                    href={RAZORPAY_ME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-semibold text-[#087D58] hover:text-[#123C32]"
                  >
                    https://razorpay.me/@scavexupliftindiafoundation
                  </a>
                </p>
              </div>
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl bg-white border border-[#123C32]/12 p-5 sm:p-6 space-y-4 shadow-xs">
                  <h3 className="font-display font-bold text-lg text-[#123C32] border-l-3 border-[#C6A052] pl-3">
                    Why Donors Trust Our Portal
                  </h3>
                  <ul className="space-y-3.5 text-xs sm:text-sm text-[#252B29]/85">
                    <li className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#EAF0E9] text-[#087D58] font-bold shrink-0"
                      >
                        &#10003;
                      </span>
                      <span>
                        <strong className="text-[#123C32] block">Verified Merchant Handle</strong>{" "}
                        Always verify the URL shows{" "}
                        <code className="font-mono text-[#087D58] bg-[#F8F7F2] px-1 py-0.5 rounded">
                          razorpay.me/@scavexupliftindiafoundation
                        </code>
                        .
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#EAF0E9] text-[#087D58] font-bold shrink-0"
                      >
                        &#10003;
                      </span>
                      <span>
                        <strong className="text-[#123C32] block">Zero Card Data Stored Here</strong>{" "}
                        Your UPI PIN, card number, and bank login are entered strictly inside
                        Razorpay&apos;s encrypted environment.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#EAF0E9] text-[#087D58] font-bold shrink-0"
                      >
                        &#10003;
                      </span>
                      <span>
                        <strong className="text-[#123C32] block">
                          Official 24-Hour Invoice / Receipt
                        </strong>{" "}
                        Every verified contribution receives a formal Foundation Donation Receipt /
                        Invoice within 24 hours.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#EAF0E9] text-[#087D58] font-bold shrink-0"
                      >
                        &#10003;
                      </span>
                      <span>
                        <strong className="text-[#123C32] block">Dedicated Support Assistance</strong>{" "}
                        Any payment question or receipt request is promptly handled via our{" "}
                        <Link href="/contact-us" className="underline font-semibold text-[#087D58]">
                          Contact Us
                        </Link>{" "}
                        desk.
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="p-4 rounded-2xl bg-[#F8F7F2] border border-[#C6A052]/40 text-xs text-[#252B29]/80 leading-relaxed">
                  <strong>Important Disclosure:</strong> All contributions are voluntary and support
                  the non-profit charitable objectives of{" "}
                  <span className="font-brand text-[0.85em] text-[#123C32]">
                    SCAVEX UPLIFT INDIA FOUNDATION
                  </span>
                  . An official <strong>Donation Receipt / Invoice</strong> (not a GST commercial
                  sales invoice) is issued within 24 hours. Tax exemptions (80G/12AB) and FCRA
                  eligibility are not claimed unless separately notified. Please review our{" "}
                  <Link
                    href="/policies#donation-policy"
                    className="underline font-semibold text-[#123C32]"
                  >
                    Donation Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/policies#refund-and-cancellation"
                    className="underline font-semibold text-[#123C32]"
                  >
                    Refund Policy
                  </Link>
                  .
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="donation-categories-section"
        className="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10 scroll-mt-24"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <HeadingBox
            eyebrow="Areas We Advance"
            title="Charitable Focus Areas Supported"
            description="Explore the nine social-development areas supported by Scavex Uplift India Foundation. Click any area below to donate directly via Razorpay and receive your official invoice / receipt within 24 hours."
            accent="emerald"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {DONATION_CATEGORIES.map((cat, cIdx) => (
              <article
                key={cat.id}
                className="obj-tile-highlight rounded-3xl overflow-hidden bg-white border border-[#123C32]/14 shadow-sm flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="relative h-44 bg-[#EAF0E9]">
                    <img
                      src={cat.image.src}
                      alt={cat.image.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[10px] font-mono font-bold text-[#123C32]">
                      AREA {String(cIdx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-6 space-y-2.5">
                    <h3 className="font-display font-bold text-lg text-[#123C32] border-l-3 border-[#087D58] pl-3">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-[#252B29]/80 leading-relaxed">{cat.description}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <a
                    href={RAZORPAY_ME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#EAF0E9] hover:bg-[#123C32] text-[#123C32] hover:text-white inline-flex items-center justify-center transition-colors"
                  >
                    Click Here to Donate Us &rarr;
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-t border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <HeadingBox
            eyebrow="Donation Transparency"
            title="Responsible Contributions. Clear Records."
            description="Scavex Uplift India Foundation aims to conduct its activities on a non-profit and charitable basis, applying income towards its stated objectives in accordance with applicable laws."
            accent="emerald"
          />
          <div className="grid sm:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-[#F8F7F2] border border-[#123C32]/10 space-y-2">
              <h3 className="font-display font-bold text-base text-[#123C32]">
                Verified Razorpay Gateway
              </h3>
              <p className="text-xs sm:text-sm text-[#252B29]/75">
                All contributions go directly through our official Razorpay page (
                <span className="font-mono">@scavexupliftindiafoundation</span>) with bank-grade
                encryption.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F8F7F2] border border-[#123C32]/10 space-y-2">
              <h3 className="font-display font-bold text-base text-[#123C32]">
                Invoice Within 24 Hours
              </h3>
              <p className="text-xs sm:text-sm text-[#252B29]/75">
                Pay with confidence &mdash; every verified contributor receives an official Donation
                Receipt / Invoice within 24 hours.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F8F7F2] border border-[#123C32]/10 space-y-2">
              <h3 className="font-display font-bold text-base text-[#123C32]">
                Non-Profit Accountability
              </h3>
              <p className="text-xs sm:text-sm text-[#252B29]/75">
                Income is applied strictly towards our charitable objectives in accordance with
                applicable Indian laws.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
