import React from "react";
import Link from "next/link";
import { Building2, HeartHandshake, Mail, MessageSquareText, Users } from "lucide-react";
import { SITE_META } from "@/data/foundation";
import { ContactForm } from "@/components/ContactForm";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Connect with Scavex Uplift India Foundation for enquiries relating to charitable objectives, donations, volunteering, charity services, and institutional collaboration.",
  path: "/contact-us",
});

export default function ContactUsPage() {
  return (
    <div className="bg-white text-[#252B29] pt-28 sm:pt-36">
      {/* Section 01 — Contact Introduction */}
      <section className="pb-12 sm:pb-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#087D58]">
              Contact &amp; Enquiries
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#123C32] leading-tight">
              Connect With Scavex Uplift India Foundation
            </h1>
            <p className="text-base sm:text-lg text-[#252B29]/85 leading-relaxed">
              For enquiries relating to the foundation&apos;s charitable objectives, participation
              opportunities, donations, volunteering and institutional collaboration, use the
              contact form to reach the organisation.
            </p>
          </div>
        </div>
      </section>

      {/* Section 02 & 03 — Contact Form + Institutional Enquiries */}
      <section className="pb-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-[#123C32] text-white p-7 sm:p-8 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A052]">
                    Institutional Enquiries
                  </span>
                  <h2 className="font-display font-bold text-2xl text-white mt-1">
                    Dedicated Communication Desks
                  </h2>
                </div>

                <ul className="space-y-4 text-sm">
                  {[
                    {
                      icon: MessageSquareText,
                      title: "Public & General Enquiries",
                      desc: "Questions regarding the foundation's stated charitable objectives and awareness initiatives.",
                    },
                    {
                      icon: Building2,
                      title: "Institutional Collaboration",
                      desc: "Proposals for lawful educational, environmental, cultural, or sports collaboration.",
                    },
                    {
                      icon: Users,
                      title: "Volunteer Participation",
                      desc: "Questions regarding volunteering pathways or application status.",
                    },
                    {
                      icon: HeartHandshake,
                      title: "Donation-Related Enquiries",
                      desc: "Assistance with voluntary contributions, receipt verification, or payment queries.",
                    },
                  ].map((desk) => {
                    const Icon = desk.icon;
                    return (
                      <li key={desk.title} className="flex items-start gap-3.5">
                        <div className="w-9 h-9 rounded-lg bg-white/10 text-[#C6A052] flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white">{desk.title}</h3>
                          <p className="text-xs text-white/75 mt-0.5 leading-relaxed">
                            {desk.desc}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {(SITE_META.verifiedEmail || SITE_META.verifiedPhone || SITE_META.verifiedAddress) && (
                  <div className="pt-5 border-t border-white/15 space-y-2 text-xs text-[#E9D8AE]">
                    <p className="font-bold uppercase tracking-wider text-white">
                      Verified Organisational Details
                    </p>
                    {SITE_META.verifiedEmail && (
                      <p className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{SITE_META.verifiedEmail}</span>
                      </p>
                    )}
                    {SITE_META.verifiedPhone && <p>Phone: {SITE_META.verifiedPhone}</p>}
                    {SITE_META.verifiedAddress && <p>{SITE_META.verifiedAddress}</p>}
                  </div>
                )}
              </div>

              <div className="rounded-2xl bg-[#EAF0E9] border border-[#087D58]/20 p-6 space-y-3">
                <h3 className="font-display font-bold text-base text-[#123C32]">
                  Looking for a Donation Receipt?
                </h3>
                <p className="text-xs sm:text-sm text-[#252B29]/80 leading-relaxed">
                  Verified contributors can retrieve and download their PDF Donation Receipt
                  immediately using our secure Receipt Retrieval portal.
                </p>
                <Link
                  href="/funds-and-donations#receipt-lookup"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32] underline"
                >
                  Go to Secure Receipt Retrieval &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04 — Contact CTA */}
      <section className="py-16 bg-[#123C32] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Let&apos;s Work Together Towards a Better Tomorrow.
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href="/funds-and-donations"
              className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-md bg-[#C6A052] text-[#123C32] font-bold text-xs uppercase tracking-wider hover:bg-[#E9D8AE] transition-colors"
            >
              Support Our Mission
            </Link>
            <Link
              href="/join-with-us"
              className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-md border border-white/30 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-colors"
            >
              Join With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
