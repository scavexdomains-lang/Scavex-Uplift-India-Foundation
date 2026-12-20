"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { ENQUIRY_CATEGORIES } from "@/data/foundation";

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [category, setCategory] = useState<string>(ENQUIRY_CATEGORIES[0]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmation, setConfirmation] = useState<{
    enquiryRef: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          mobile,
          organisation,
          category,
          subject,
          message,
          privacyConsent,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to submit enquiry.");
      } else {
        setConfirmation({
          enquiryRef: data.enquiryRef,
          message: data.message,
        });
      }
    } catch {
      setErrorMsg("Network error while sending enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl bg-[#F8F7F2] border-2 border-[#087D58]/35 p-8 sm:p-10 text-center space-y-4"
      >
        <div className="w-14 h-14 rounded-full bg-[#087D58] text-white flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </div>
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
          Enquiry Received
        </h2>
        <p className="text-sm sm:text-base text-[#252B29]/85 max-w-lg mx-auto">
          {confirmation.message}
        </p>
        <div className="inline-block px-5 py-3 rounded-xl bg-white border border-[#123C32]/15">
          <p className="text-xs font-bold uppercase tracking-wider text-[#252B29]/60">
            Enquiry Reference Number
          </p>
          <p className="font-mono font-bold text-lg text-[#123C32] mt-0.5">
            {confirmation.enquiryRef}
          </p>
        </div>
        <div>
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setSubject("");
              setMessage("");
            }}
            className="mt-2 inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58] transition-colors"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-[#F8F7F2] border border-[#123C32]/15 p-6 sm:p-10 space-y-5"
    >
      <div className="space-y-1">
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
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        autoComplete="off"
      />

      {errorMsg && (
        <div
          role="alert"
          className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="field-control"
            placeholder="Your full name"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="field-control"
            placeholder="name@example.com"
          />
        </div>

        <div>
          <label htmlFor="contact-mobile" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Mobile Number <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-mobile"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="field-control"
            placeholder="+91 98765 43210"
          />
        </div>

        <div>
          <label htmlFor="contact-org" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Organisation <span className="text-xs font-normal text-[#252B29]/60">(Optional)</span>
          </label>
          <input
            id="contact-org"
            type="text"
            autoComplete="organization"
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            className="field-control"
            placeholder="Institution or company name"
          />
        </div>

        <div>
          <label htmlFor="contact-category" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Enquiry Category <span aria-hidden="true">*</span>
          </label>
          <select
            id="contact-category"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="field-control"
          >
            {ENQUIRY_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Subject <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="field-control"
            placeholder="Brief subject of your enquiry"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-sm font-semibold text-[#123C32] mb-1.5">
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="field-control"
            placeholder="Write your enquiry details here"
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
          className="mt-1 w-5 h-5 accent-[#087D58] shrink-0"
        />
        <label htmlFor="contact-privacy" className="text-sm text-[#252B29]/90 leading-relaxed cursor-pointer">
          I consent to{" "}
          <span className="font-brand text-[0.82em] text-[#123C32]">
            SCAVEX UPLIFT INDIA FOUNDATION
          </span>{" "}
          processing this enquiry in accordance with the{" "}
          <Link href="/policies#privacy-policy" className="underline font-semibold text-[#123C32]">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link
            href="/policies#contact-communication"
            className="underline font-semibold text-[#123C32]"
          >
            Communication Policy
          </Link>
          . <span aria-hidden="true">*</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-lg bg-[#123C32] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#087D58] disabled:opacity-60 transition-colors shadow-md"
      >
        <Send className="w-4 h-4 text-[#C6A052]" aria-hidden="true" />
        <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
      </button>
    </form>
  );
}
