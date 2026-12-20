"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAV_ITEMS, SITE_META } from "@/data/foundation";
import { BrandLogo } from "./BrandLogo";
import { ShieldCheck, FileText, ArrowRight } from "lucide-react";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F8F7F2] text-[#252B29] border-t border-[#123C32]/12">
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"
      />
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & Non-Profit Institutional Summary */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block rounded-lg">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm text-[#123C32] font-semibold leading-relaxed">
              {SITE_META.tagline}
            </p>
            <p className="text-sm text-[#252B29]/80 leading-relaxed">
              Scavex Uplift India Foundation is established with a non-profit and charitable
              vision supporting education, community welfare, environmental sustainability,
              agriculture, healthcare awareness, cultural preservation, and sports development.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF0E9] border border-[#087D58]/20 text-xs font-semibold text-[#123C32]">
              <ShieldCheck className="w-4 h-4 text-[#087D58]" aria-hidden="true" />
              <span>Non-Profit Charitable Objectives</span>
            </div>
          </div>

          {/* Seven Public Navigation Pages */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58] mb-4">
              Foundation Pages
            </h2>
            <ul className="space-y-2.5 text-sm">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#252B29]/85 hover:text-[#087D58] font-medium transition-colors inline-flex items-center gap-1.5 py-0.5"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Governance, Legal & Transparency Links */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58] mb-4">
              Governance &amp; Policies
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/policies#privacy-policy"
                  className="text-[#252B29]/85 hover:text-[#087D58] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies#terms-and-conditions"
                  className="text-[#252B29]/85 hover:text-[#087D58] transition-colors"
                >
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/policies#donation-policy"
                  className="text-[#252B29]/85 hover:text-[#087D58] transition-colors"
                >
                  Donation Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies#refund-and-cancellation"
                  className="text-[#252B29]/85 hover:text-[#087D58] transition-colors"
                >
                  Refund &amp; Cancellation Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies#volunteer-disclaimer"
                  className="text-[#252B29]/85 hover:text-[#087D58] transition-colors"
                >
                  Volunteer Participation Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  href="/policies#financial-transparency"
                  className="text-[#252B29]/85 hover:text-[#087D58] transition-colors"
                >
                  Financial Transparency Statement
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Channels & Action */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58] mb-4">
              Connect &amp; Support
            </h2>
            {SITE_META.verifiedEmail && (
              <p className="text-xs text-[#252B29]/80 break-all">
                Email: {SITE_META.verifiedEmail}
              </p>
            )}
            {SITE_META.verifiedPhone && (
              <p className="text-xs text-[#252B29]/80">Phone: {SITE_META.verifiedPhone}</p>
            )}
            {SITE_META.verifiedAddress && (
              <p className="text-xs text-[#252B29]/75 leading-relaxed">
                {SITE_META.verifiedAddress}
              </p>
            )}
            {!SITE_META.verifiedEmail &&
              !SITE_META.verifiedPhone &&
              !SITE_META.verifiedAddress && (
                <p className="text-xs text-[#252B29]/75 leading-relaxed">
                  For official communications, donations, and participation enquiries, please use our
                  verified online portal.
                </p>
              )}
            <div className="pt-2 space-y-2.5">
              <Link
                href="/funds-and-donations"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[#123C32] text-white font-bold text-xs tracking-wider uppercase hover:bg-[#087D58] transition-colors shadow-sm"
              >
                <span>Donate Now</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E9D8AE]" aria-hidden="true" />
              </Link>
              <Link
                href="/funds-and-donations#receipt-lookup"
                className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2 rounded-lg bg-white border border-[#123C32]/20 text-[#123C32] text-xs font-semibold hover:bg-[#EAF0E9] transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[#087D58]" aria-hidden="true" />
                <span>Retrieve Receipt</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Compliance & Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#123C32]/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-[#252B29]/70">
          <p>
            &copy; {currentYear} {SITE_META.name}. All rights reserved. Operated on a non-profit,
            charitable basis.
          </p>
          <p className="max-w-2xl leading-relaxed">
            Voluntary donations are received in accordance with applicable Indian laws. Tax
            exemption claims (such as 80G/12AB) are not implied unless separately verified and
            disclosed.
          </p>
        </div>
      </div>
    </footer>
  );
}
