"use client";

import Link from "next/link";
import { useState } from "react";
import { ENQUIRY_CATEGORIES } from "@/data/foundation";

export default function ContactEnquiryForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [category, setCategory] = useState<string>(ENQUIRY_CATEGORIES[0]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<{ message: string; ref: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          mobile: mobile.trim(),
          organisation: organisation.trim(),
          category,
          subject: subject.trim(),
          message: message.trim(),
          privacyConsent,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit enquiry.");
      } else {
        setSuccess({ message: data.message, ref: data.enquiryRef });
      }
    } catch {
      setError("Network error while sending enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl bg-[#F8F7F2] border-2 border-[#087D58]/35 p-8 sm:p-10 text-center space-y-4"
      >
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
          Enquiry Received
        </h2>
        <p className="text-sm sm:text-base text-[#252B29]/85 max-w-lg mx-auto">{success.message}</p>
        <div className="inline-block px-5 py-3 rounded-xl bg-white border border-[#123C32]/15">
          <p className="text-xs font-bold uppercase text-[#252B29]/60">Enquiry Reference Number</p>
          <p className="font-mono font-bold text-lg text-[#123C32] mt-0.5">{success.ref}</p>
        </div>
        <div>
          <button
            type="button"
            onClick={() => {
              setSubject("");
              setMessage("");
              setSuccess(null);
            }}
            className="mt-2 min-h-[44px] px-5 py-2 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="contact-enquiry-form"
      onSubmit={handleSubmit}
      className="rounded-2xl bg-[#F8F7F2] border border-[#123C32]/15 p-6 sm:p-10 space-y-5"
    >
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58]">
          Direct Institutional Desk
        </span>
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
          Send an Enquiry
        </h2>
      </div>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />
      {error && (
        <div
          role="alert"
          className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm"
        >
          {error}
        </div>
      )}
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            autoComplete="name"
            className="field-control"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            className="field-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="contact-mobile" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Mobile Number *
          </label>
          <input
            id="contact-mobile"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            className="field-control"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="contact-org" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Organisation (Optional)
          </label>
          <input
            id="contact-org"
            type="text"
            autoComplete="organization"
            className="field-control"
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="contact-category" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Enquiry Category *
          </label>
          <select
            id="contact-category"
            required
            className="field-control"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {ENQUIRY_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="contact-subject" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Subject *
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            className="field-control"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Message *
          </label>
          <textarea
            id="contact-message"
            required
            className="field-control"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
      </div>
      <div className="flex items-start gap-3">
        <input
          id="contact-privacy"
          type="checkbox"
          required
          checked={privacyConsent}
          onChange={(e) => setPrivacyConsent(e.target.checked)}
          className="mt-1 w-5 h-5 accent-[#087D58]"
        />
        <label htmlFor="contact-privacy" className="text-sm text-[#252B29]/90 cursor-pointer">
          I consent to{" "}
          <span className="font-brand text-[0.82em] text-[#123C32]">
            SCAVEX UPLIFT INDIA FOUNDATION
          </span>{" "}
          processing this enquiry in accordance with the{" "}
          <Link href="/policies#privacy-policy" className="underline font-semibold text-[#123C32]">
            Privacy Policy
          </Link>
          . *
        </label>
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto min-h-[52px] px-8 py-3.5 rounded-lg bg-[#123C32] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#087D58] shadow-md disabled:opacity-60"
      >
        {submitting ? "SUBMITTING..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
