import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { LEGAL_POLICIES } from "@/data/foundation";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Policies & Disclosures",
  description:
    "Privacy Policy, Terms and Conditions, Donation Policy, Refund and Cancellation Policy, Volunteer Participation Disclaimer, Financial Transparency Statement, and Contact Policy for Scavex Uplift India Foundation.",
  path: "/policies",
});

export default function PoliciesPage() {
  return (
    <div className="bg-white text-[#252B29] pt-28 sm:pt-36 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-4 pb-6 border-b border-[#123C32]/15">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Governance &amp; Legal Compliance</span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#123C32]">
            Policies &amp; Transparency Disclosures
          </h1>
          <p className="text-base text-[#252B29]/80 leading-relaxed">
            Governing terms, privacy protections, voluntary donation rules, and transparency
            disclosures applicable to Scavex Uplift India Foundation.
          </p>
        </div>

        <nav aria-label="Policy Sections" className="flex flex-wrap gap-2">
          {LEGAL_POLICIES.map((policy) => (
            <a
              key={policy.id}
              href={`#${policy.id}`}
              className="px-3.5 py-2 rounded-lg bg-[#F8F7F2] border border-[#123C32]/12 text-xs font-semibold text-[#123C32] hover:bg-[#EAF0E9]"
            >
              {policy.title}
            </a>
          ))}
        </nav>

        <div className="space-y-8">
          {LEGAL_POLICIES.map((policy) => (
            <section
              key={policy.id}
              id={policy.id}
              className="rounded-2xl bg-[#F8F7F2] border border-[#123C32]/12 p-7 sm:p-9 space-y-4 scroll-mt-28"
            >
              <h2 className="font-display font-bold text-2xl text-[#123C32]">{policy.title}</h2>
              <div className="space-y-3 text-sm sm:text-base text-[#252B29]/85 leading-relaxed">
                {policy.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="pt-4 flex flex-wrap gap-4">
          <Link
            href="/funds-and-donations"
            className="inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58] transition-colors"
          >
            Go to Funds and Donations
          </Link>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-lg border border-[#123C32]/25 text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#F8F7F2] transition-colors"
          >
            Contact Foundation
          </Link>
        </div>
      </div>
    </div>
  );
}
