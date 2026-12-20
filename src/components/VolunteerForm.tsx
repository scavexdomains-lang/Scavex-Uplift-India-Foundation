"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Users } from "lucide-react";
import {
  VOLUNTEER_INTEREST_AREAS,
  VOLUNTEER_PARTICIPATION_TYPES,
  VOLUNTEER_PATHWAYS,
} from "@/data/foundation";

export function VolunteerForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [country, setCountry] = useState("India");
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");
  const [age, setAge] = useState("");
  const [occupation, setOccupation] = useState("");
  const [areaOfInterest, setAreaOfInterest] = useState<string>(VOLUNTEER_INTEREST_AREAS[0]);
  const [skillsExperience, setSkillsExperience] = useState("");
  const [participationType, setParticipationType] = useState<string>(
    VOLUNTEER_PARTICIPATION_TYPES[0]
  );
  const [availability, setAvailability] = useState("");
  const [introduction, setIntroduction] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmation, setConfirmation] = useState<{
    applicationRef: string;
    message: string;
  } | null>(null);

  const formRef = useRef<HTMLDivElement>(null);

  const selectPathway = (type: string) => {
    setParticipationType(type);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/volunteers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          mobile,
          country,
          state: stateName,
          city,
          age: age ? Number(age) : null,
          occupation,
          areaOfInterest,
          skillsExperience,
          participationType,
          availability,
          introduction,
          privacyConsent,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to submit your application.");
      } else {
        setConfirmation({
          applicationRef: data.applicationRef,
          message: data.message,
        });
      }
    } catch {
      setErrorMsg("Network error while submitting application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Section 02 — Ways to Join (6 Distinct Categories) */}
      <section className="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
              Participation Pathways
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32] mt-2">
              Six Ways to Participate
            </h2>
            <p className="text-base text-[#252B29]/80 mt-3 leading-relaxed">
              Select a participation pathway below to pre-select your preferred role in the
              application form.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VOLUNTEER_PATHWAYS.map((pathway, idx) => (
              <article
                key={pathway.number}
                className={`rounded-2xl p-7 border flex flex-col justify-between transition-all ${
                  idx % 3 === 1
                    ? "bg-[#123C32] text-white border-[#C6A052]/35"
                    : "bg-white text-[#252B29] border-[#123C32]/12 shadow-sm"
                }`}
              >
                <div className="space-y-3">
                  <span
                    className={`inline-block font-mono text-xs font-bold px-2.5 py-1 rounded ${
                      idx % 3 === 1
                        ? "bg-[#C6A052] text-[#123C32]"
                        : "bg-[#EAF0E9] text-[#087D58]"
                    }`}
                  >
                    {pathway.number}
                  </span>
                  <h3
                    className={`font-display font-bold text-xl ${
                      idx % 3 === 1 ? "text-white" : "text-[#123C32]"
                    }`}
                  >
                    {pathway.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      idx % 3 === 1 ? "text-white/85" : "text-[#252B29]/80"
                    }`}
                  >
                    {pathway.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => selectPathway(pathway.participationType)}
                  className={`mt-6 w-full min-h-[46px] px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                    idx % 3 === 1
                      ? "bg-white/15 text-[#E9D8AE] hover:bg-[#C6A052] hover:text-[#123C32]"
                      : "bg-[#F8F7F2] text-[#123C32] border border-[#123C32]/15 hover:bg-[#123C32] hover:text-white"
                  }`}
                >
                  Apply as {pathway.participationType}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 03 — Volunteer Registration Form */}
      <section ref={formRef} id="volunteer-form" className="py-16 sm:py-24 bg-white scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {confirmation ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-3xl bg-[#F8F7F2] border-2 border-[#087D58]/35 p-8 sm:p-12 text-center space-y-5"
            >
              <div className="w-16 h-16 rounded-full bg-[#087D58] text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
                Application Recorded
              </span>
              <h2 className="font-display font-bold text-3xl text-[#123C32]">
                Thank You for Expressing Your Interest
              </h2>
              <p className="text-base text-[#252B29]/85 max-w-xl mx-auto leading-relaxed">
                {confirmation.message}
              </p>
              <div className="inline-block px-5 py-3 rounded-xl bg-white border border-[#123C32]/15">
                <p className="text-xs uppercase tracking-wider text-[#252B29]/60 font-bold">
                  Application Reference
                </p>
                <p className="font-mono font-bold text-lg text-[#123C32] mt-0.5">
                  {confirmation.applicationRef}
                </p>
              </div>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58] transition-colors"
                >
                  Submit Another Application
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-[#F8F7F2] border border-[#123C32]/15 p-6 sm:p-10 lg:p-12 space-y-6"
            >
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
                  Participation Application
                </span>
                <h2 className="font-display font-bold text-3xl text-[#123C32]">
                  Volunteer &amp; Supporter Registration Form
                </h2>
                <p className="text-sm text-[#252B29]/75 leading-relaxed">
                  Submitting this form registers your interest for administrative review. Applicants
                  are not automatically represented as approved volunteers or office bearers.
                </p>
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

              {/* Participation Type (4 options -> visible radios per accessibility decision matrix) */}
              <fieldset className="space-y-2">
                <legend className="text-sm font-semibold text-[#123C32]">
                  Preferred Participation <span aria-hidden="true">*</span>
                </legend>
                <div className="grid sm:grid-cols-2 gap-3">
                  {VOLUNTEER_PARTICIPATION_TYPES.map((type) => (
                    <label
                      key={type}
                      className={`flex items-center gap-3 min-h-[48px] px-4 py-2.5 rounded-lg border cursor-pointer transition-colors ${
                        participationType === type
                          ? "bg-white border-[#087D58] ring-2 ring-[#087D58]/20 font-semibold text-[#123C32]"
                          : "bg-white/70 border-[#cbd3cf] text-[#252B29]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="participationType"
                        value={type}
                        checked={participationType === type}
                        onChange={() => setParticipationType(type)}
                        className="accent-[#087D58] w-4 h-4"
                      />
                      <span className="text-sm">{type}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label htmlFor="vol-name" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="vol-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="field-control"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="vol-email" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="vol-email"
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
                  <label htmlFor="vol-mobile" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Mobile Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="vol-mobile"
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
                  <label htmlFor="vol-country" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Country <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="vol-country"
                    type="text"
                    required
                    autoComplete="country-name"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="field-control"
                  />
                </div>

                <div>
                  <label htmlFor="vol-state" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    State <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="vol-state"
                    type="text"
                    required
                    autoComplete="address-level1"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="field-control"
                    placeholder="e.g., Tamil Nadu"
                  />
                </div>

                <div>
                  <label htmlFor="vol-city" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    City <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="vol-city"
                    type="text"
                    required
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="field-control"
                    placeholder="e.g., Coimbatore"
                  />
                </div>

                <div>
                  <label htmlFor="vol-age" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Age <span className="text-xs font-normal text-[#252B29]/60">(Optional)</span>
                  </label>
                  <input
                    id="vol-age"
                    type="text"
                    inputMode="numeric"
                    pattern="^$|^(1[6-9]|[2-9][0-9]|100)$"
                    value={age}
                    onChange={(e) => setAge(e.target.value.replace(/\D/g, ""))}
                    className="field-control"
                    placeholder="e.g., 28"
                  />
                </div>

                <div>
                  <label htmlFor="vol-occupation" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Occupation <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="vol-occupation"
                    type="text"
                    required
                    autoComplete="organization-title"
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    className="field-control"
                    placeholder="e.g., Educator, Engineer, Student"
                  />
                </div>

                <div>
                  <label htmlFor="vol-interest" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Area of Interest <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="vol-interest"
                    required
                    value={areaOfInterest}
                    onChange={(e) => setAreaOfInterest(e.target.value)}
                    className="field-control"
                  >
                    {VOLUNTEER_INTEREST_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="vol-availability" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Availability <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="vol-availability"
                    type="text"
                    required
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    className="field-control"
                    placeholder="e.g., Weekends, 4 hours/week, Event-based"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="vol-skills" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Skills and Experience <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="vol-skills"
                    required
                    value={skillsExperience}
                    onChange={(e) => setSkillsExperience(e.target.value)}
                    className="field-control"
                    placeholder="Describe relevant teaching, coordination, environmental, sports, or community skills"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="vol-intro" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Short Introduction <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="vol-intro"
                    required
                    value={introduction}
                    onChange={(e) => setIntroduction(e.target.value)}
                    className="field-control"
                    placeholder="Share why you wish to participate in the foundation's charitable objectives"
                  />
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <input
                  id="vol-privacy"
                  type="checkbox"
                  required
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-[#087D58] shrink-0"
                />
                <label htmlFor="vol-privacy" className="text-sm text-[#252B29]/90 leading-relaxed cursor-pointer">
                  I agree to the{" "}
                  <Link href="/policies#privacy-policy" className="underline font-semibold text-[#123C32]">
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/policies#volunteer-disclaimer"
                    className="underline font-semibold text-[#123C32]"
                  >
                    Volunteer Participation Disclaimer
                  </Link>
                  . <span aria-hidden="true">*</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2.5 min-h-[54px] px-8 py-4 rounded-lg bg-[#123C32] text-white font-bold text-sm tracking-[0.08em] uppercase hover:bg-[#087D58] disabled:opacity-60 transition-colors shadow-md"
              >
                <Users className="w-5 h-5 text-[#C6A052]" aria-hidden="true" />
                <span>
                  {submitting ? "Submitting Application..." : "SUBMIT PARTICIPATION APPLICATION"}
                </span>
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
