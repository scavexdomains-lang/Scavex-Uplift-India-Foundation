import Link from "next/link";
import { MAIN_NAV_ITEMS, SITE_META } from "@/data/foundation";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#F8F7F2] text-[#252B29] border-t border-[#123C32]/12">
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"
      />
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block rounded-lg">
              <span className="inline-flex flex-col items-start px-3 py-1.5 rounded-xl bg-white/95 shadow-sm border border-[#C6A052]/40">
                <img
                  src="/images/scavex-logo.webp"
                  alt="Scavex Uplift India Foundation Official Logo"
                  width={1560}
                  height={463}
                  className="h-8 sm:h-10 w-auto object-contain"
                />
                <span className="font-brand mt-1 text-[8px] sm:text-[9px] tracking-[0.18em] uppercase text-[#123C32]">
                  UPLIFT INDIA FOUNDATION
                </span>
              </span>
            </Link>
            <p className="font-brand text-[10px] tracking-[0.14em] uppercase text-[#123C32]">
              {SITE_META.name}
            </p>
            <p className="font-editorial italic text-lg text-[#087D58] font-semibold leading-snug">
              {SITE_META.tagline}
            </p>
            <p className="text-sm text-[#252B29]/80 leading-relaxed">
              <span className="font-brand text-[0.85em] tracking-[0.08em] text-[#123C32]">
                SCAVEX UPLIFT INDIA FOUNDATION
              </span>{" "}
              (Uplift India / Scavex Foundation) is an independent, private non-profit community
              unit — never a state or government body — supporting local enterprise mentoring,
              welfare outreach, and state/central scheme paperwork checklists across Udumalpet
              (642126), Tirupur, Coimbatore, Pollachi, and Tamil Nadu.
            </p>
            <div className="text-xs text-[#252B29]/80 space-y-1 bg-white/80 rounded-xl p-3 border border-[#123C32]/10">
              <p>
                <strong className="text-[#123C32]">Community Desk:</strong> 1/272 B, Vijaya Nagar,
                Erippalayam, Udumalpet, Tirupur, Tamil Nadu 642126
              </p>
              <p>
                <strong className="text-[#123C32]">Hours:</strong> Monday – Friday, 08:00 AM – 05:00
                PM IST (Closed Weekends)
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF0E9] border border-[#087D58]/20 text-xs font-semibold text-[#123C32]">
              Private Community Unit &bull; Non-Government
            </div>
          </div>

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
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58] mb-4">
              Governance &amp; Ecosystem
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/policies#privacy-policy" className="text-[#252B29]/85 hover:text-[#087D58]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies#terms-and-conditions"
                  className="text-[#252B29]/85 hover:text-[#087D58]"
                >
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link href="/policies#donation-policy" className="text-[#252B29]/85 hover:text-[#087D58]">
                  Donation Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies#refund-and-cancellation"
                  className="text-[#252B29]/85 hover:text-[#087D58]"
                >
                  Refund &amp; Cancellation Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies#volunteer-disclaimer"
                  className="text-[#252B29]/85 hover:text-[#087D58]"
                >
                  Volunteer Participation Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  href="/policies#financial-transparency"
                  className="text-[#252B29]/85 hover:text-[#087D58]"
                >
                  Financial Transparency Statement
                </Link>
              </li>
              <li className="pt-2 border-t border-[#123C32]/10">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#087D58] mb-1">
                  Separate Ecosystem Links
                </span>
              </li>
              <li>
                <a
                  href="https://www.scavex.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#252B29]/85 hover:text-[#087D58]"
                >
                  Scavex (Paid Commercial Units) &nearr;
                </a>
              </li>
              <li>
                <a
                  href="https://www.josiyar.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#252B29]/85 hover:text-[#087D58]"
                >
                  Josiyar.in (Separate Commercial Portal) &nearr;
                </a>
              </li>
              <li>
                <a
                  href="https://www.senthilbalajip.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#252B29]/85 hover:text-[#087D58]"
                >
                  P. Senthilbalaji (Founder Profile) &nearr;
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58] mb-4">
              Connect &amp; Support
            </h2>
            <p className="text-xs text-[#252B29]/75 leading-relaxed">
              For official community desk visits, enterprise mentoring, scheme checklists,
              donations, and volunteering, use our verified portal.
            </p>
            <Link
              href="/funds-and-donations"
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[#123C32] text-white font-bold text-xs tracking-wider uppercase hover:bg-[#087D58] transition-colors shadow-sm"
            >
              Donate Now &rarr;
            </Link>
            <a
              href="/sitemap-index.xml"
              className="inline-block text-[11px] font-semibold text-[#087D58] hover:underline"
            >
              XML Sitemap Index
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#123C32]/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-[#252B29]/75">
          <p>
            &copy; {year} {SITE_META.name}. Private non-profit community unit — not a government
            agency.
          </p>
          <p className="max-w-3xl leading-relaxed">
            <strong>Three-Tier Separation Disclosure:</strong> Uplift India community outreach on
            ScavexFoundation.org operates strictly separate from commercial divisions on{" "}
            <a
              href="https://www.scavex.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-[#087D58]"
            >
              Scavex
            </a>{" "}
            and{" "}
            <a
              href="https://www.josiyar.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-[#087D58]"
            >
              Josiyar.in
            </a>
            . We do not guarantee grant or subsidy approval. Voluntary donations follow applicable
            Indian laws; 80G/12AB exemptions are not implied unless separately verified.
          </p>
        </div>
      </div>
    </footer>
  );
}
