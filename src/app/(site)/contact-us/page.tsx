import type { Metadata } from "next";
import Link from "next/link";
import ContactEnquiryForm from "@/components/ContactEnquiryForm";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, GuideBanner, HeadingBox } from "@/components/PageHelpers";
import { buildPageJsonLd, buildPageMetadata, type FaqEntry } from "@/lib/seo";

const CONTACT_DESC =
  "Contact Uplift India (Scavex Foundation) in Erippalayam, Udumalpet 642126 (Mon–Fri 08:00–17:00 IST) for mentoring, welfare & scheme checklists.";

const CONTACT_FAQS: FaqEntry[] = [
  {
    q: "How can I contact Scavex Uplift India Foundation?",
    a: "You can submit charitable, volunteer, donation, CSR, or institutional enquiries online through the Contact Us form, or visit our community desk at 1/272 B, Vijaya Nagar, Erippalayam, Udumalpet 642126 during weekday hours (08:00–17:00 IST).",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description: CONTACT_DESC,
  path: "/contact-us",
  keywords: [
    "contact Scavex Foundation Udumalpet",
    "Erippalayam 642126",
    "Uplift India enquiries",
  ],
});

export default function ContactUsPage() {
  const jsonLd = buildPageJsonLd({
    title: "Contact Us",
    description: CONTACT_DESC,
    path: "/contact-us",
    pageType: "ContactPage",
    faqs: CONTACT_FAQS,
  });

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pt-32 pb-12 sm:pt-36 sm:pb-16 light-mesh-hero border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Contact Us", href: "/contact-us" },
            ]}
          />
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8">
              <HeadingBox
                eyebrow="Contact & Enquiries"
                title="Connect With Scavex Uplift India Foundation"
                description="For enquiries relating to the foundation's charitable objectives, participation opportunities, donations, volunteering and institutional collaboration, use the contact form to reach the organisation."
                tag="h1"
                accent="emerald"
              />
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-white border border-[#C6A052]/45 p-6 shadow-md space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
                  Institutional Helpdesk
                </span>
                <p className="font-display font-bold text-lg text-[#123C32]">
                  Structured Enquiry Routing
                </p>
                <p className="text-xs text-[#252B29]/75 leading-relaxed">
                  Every submission is recorded securely with an immediate reference number across 7
                  enquiry categories.
                </p>
                <a
                  href="#contact-enquiry-form"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32]"
                >
                  Go to Enquiry Form &darr;
                </a>
              </div>
            </div>
          </div>

          <GuideBanner
            badge="How Enquiries Work"
            steps={[
              "Select the appropriate Enquiry Category (General, Donation, Volunteer, Institutional, etc.)",
              "Provide your contact details, subject, and message",
              "Submit to generate a unique reference number recorded for review",
            ]}
          />
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <ContactEnquiryForm />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-white via-[#F8F7F2] to-[#EAF0E9]/80 border border-[#C6A052]/45 p-7 sm:p-8 space-y-5 shadow-sm relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"
              />
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-[0.18em]">
                  Institutional Enquiries
                </span>
                <h2 className="font-display font-bold text-2xl text-[#123C32] mt-2 border-l-4 border-[#087D58] pl-3">
                  Dedicated Communication Desks
                </h2>
              </div>
              <ul className="space-y-3 text-sm">
                <li className="p-3.5 rounded-xl bg-white border border-[#123C32]/10">
                  <strong className="text-[#123C32]">Public &amp; General Enquiries:</strong>{" "}
                  <span className="text-xs text-[#252B29]/75 block mt-0.5">
                    Questions regarding stated charitable objectives and awareness initiatives.
                  </span>
                </li>
                <li className="p-3.5 rounded-xl bg-white border border-[#123C32]/10">
                  <strong className="text-[#123C32]">Institutional Collaboration:</strong>{" "}
                  <span className="text-xs text-[#252B29]/75 block mt-0.5">
                    Proposals for lawful educational, environmental, cultural, or sports
                    collaboration.
                  </span>
                </li>
                <li className="p-3.5 rounded-xl bg-white border border-[#123C32]/10">
                  <strong className="text-[#123C32]">Volunteer Participation:</strong>{" "}
                  <span className="text-xs text-[#252B29]/75 block mt-0.5">
                    Questions regarding volunteering pathways or application status.
                  </span>
                </li>
                <li className="p-3.5 rounded-xl bg-white border border-[#123C32]/10">
                  <strong className="text-[#123C32]">Donation-Related Enquiries:</strong>{" "}
                  <span className="text-xs text-[#252B29]/75 block mt-0.5">
                    Assistance with voluntary contributions, receipt verification, or payment queries.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[#EAF0E9] border border-[#087D58]/20 p-6 space-y-2.5">
              <h3 className="font-display font-bold text-base text-[#123C32]">
                Udumalpet Community Desk &amp; Hours
              </h3>
              <p className="text-xs sm:text-sm text-[#252B29]/85 leading-relaxed">
                <strong>Address:</strong> 1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tirupur,
                Tamil Nadu 642126
              </p>
              <p className="text-xs sm:text-sm text-[#252B29]/85 leading-relaxed">
                <strong>Weekday Hours:</strong> Monday – Friday, 08:00 AM – 05:00 PM IST (Closed
                Saturday &amp; Sunday)
              </p>
              <p className="text-xs text-[#252B29]/75 leading-relaxed">
                Private non-government community unit — never a state body. Paid services belong
                separately on{" "}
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
                .
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8F7F2] border border-[#123C32]/12 p-6 space-y-2">
              <h3 className="font-display font-bold text-base text-[#123C32]">
                Donation &amp; Receipt Assistance
              </h3>
              <p className="text-xs sm:text-sm text-[#252B29]/80">
                For questions regarding a past contribution or receipt, please submit a Donation
                Enquiry with your donation reference number.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F8F7F2] border-t border-[#123C32]/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="rounded-3xl bg-white border border-[#C6A052]/40 p-8 sm:p-12 text-center space-y-5 shadow-md">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">
              Let&apos;s Work Together Towards a Better Tomorrow.
            </h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
              <Link
                href="/funds-and-donations"
                className="min-h-[48px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs uppercase flex items-center justify-center"
              >
                Support Our Mission
              </Link>
              <Link
                href="/join-with-us"
                className="min-h-[48px] px-7 py-3 rounded-xl bg-white border-2 border-[#123C32]/20 text-[#123C32] font-bold text-xs uppercase flex items-center justify-center"
              >
                Join With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
