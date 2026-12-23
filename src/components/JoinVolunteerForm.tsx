"use client";

import Link from "next/link";
import { useState } from "react";
import {
  VOLUNTEER_INTEREST_AREAS,
  VOLUNTEER_PARTICIPATION_TYPES,
  VOLUNTEER_PATHWAYS,
} from "@/data/foundation";

export default function JoinVolunteerForm() {
  const [participationType, setParticipationType] = useState<string>(
    VOLUNTEER_PARTICIPATION_TYPES[0]
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [country, setCountry] = useState("India");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [age, setAge] = useState("");
  const [occupation, setOccupation] = useState("");
  const [areaOfInterest, setAreaOfInterest] = useState<string>(
    VOLUNTEER_INTEREST_AREAS[0]
  );
  const [availability, setAvailability] = useState("");
  const [skillsExperience, setSkillsExperience] = useState("");
  const [introduction, setIntroduction] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<{ message: string; ref: string } | null>(null);

  const selectPathway = (type: string) => {
    setParticipationType(type);
    document.getElementById("volunteer-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/volunteers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          mobile: mobile.trim(),
          country: country.trim(),
          state: state.trim(),
          city: city.trim(),
          age: age.trim() ? Number(age.trim()) : null,
          occupation: occupation.trim(),
          areaOfInterest,
          skillsExperience: skillsExperience.trim(),
          participationType,
          availability: availability.trim(),
          introduction: introduction.trim(),
          privacyConsent,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit your application.");
      } else {
        setSuccess({ message: data.message, ref: data.applicationRef });
      }
    } catch {
      setError("Network error while submitting application.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setMobile("");
    setState("");
    setCity("");
    setAge("");
    setOccupation("");
    setAvailability("");
    setSkillsExperience("");
    setIntroduction("");
    setPrivacyConsent(false);
    setSuccess(null);
  };

  return (
    <>
      <section className="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {VOLUNTEER_PATHWAYS.map((p) => (
              <article
                key={p.number}
                className="obj-tile-highlight rounded-3xl p-6 sm:p-7 border border-[#123C32]/14 border-l-4 border-l-[#087D58] bg-white flex flex-col justify-between shadow-sm transition-all"
              >
                <div className="space-y-3">
                  <span className="inline-block font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] border border-[#087D58]/20">
                    PATHWAY {p.number}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#123C32]">{p.title}</h3>
                  <p className="text-sm text-[#252B29]/80 leading-relaxed">{p.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => selectPathway(p.participationType)}
                  className="mt-6 w-full min-h-[48px] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#F8F7F2] text-[#123C32] border border-[#123C32]/15 hover:bg-[#123C32] hover:text-white transition-colors"
                >
                  Apply as {p.participationType}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="volunteer-form" className="py-16 sm:py-24 bg-white scroll-mt-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
          {success ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-3xl bg-[#F8F7F2] border-2 border-[#087D58]/35 p-8 sm:p-12 text-center space-y-5"
            >
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
                Application Recorded
              </span>
              <h2 className="font-display font-bold text-3xl text-[#123C32]">
                Thank You for Expressing Your Interest
              </h2>
              <p className="text-base text-[#252B29]/85 max-w-xl mx-auto">{success.message}</p>
              <div className="inline-block px-5 py-3 rounded-xl bg-white border border-[#123C32]/15">
                <p className="text-xs font-bold uppercase text-[#252B29]/60">
                  Application Reference
                </p>
                <p className="font-mono font-bold text-lg text-[#123C32] mt-0.5">{success.ref}</p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={resetForm}
                  className="min-h-[46px] px-6 py-2.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase"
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
              <fieldset className="space-y-2">
                <legend className="text-sm font-semibold text-[#123C32]">
                  Preferred Participation *
                </legend>
                <div className="grid sm:grid-cols-2 gap-3">
                  {VOLUNTEER_PARTICIPATION_TYPES.map((t) => (
                    <label
                      key={t}
                      className="flex items-center gap-3 min-h-[48px] px-4 py-2.5 rounded-lg border bg-white border-[#cbd3cf] cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="participationType"
                        value={t}
                        checked={participationType === t}
                        onChange={() => setParticipationType(t)}
                        className="accent-[#087D58] w-4 h-4"
                      />
                      <span className="text-sm">{t}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label htmlFor="vol-name" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="vol-name"
                    type="text"
                    required
                    autoComplete="name"
                    className="field-control"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="vol-email" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="vol-email"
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
                  <label htmlFor="vol-mobile" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="vol-mobile"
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
                  <label htmlFor="vol-country" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Country *
                  </label>
                  <input
                    id="vol-country"
                    type="text"
                    required
                    autoComplete="country-name"
                    className="field-control"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="vol-state" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    State *
                  </label>
                  <input
                    id="vol-state"
                    type="text"
                    required
                    autoComplete="address-level1"
                    className="field-control"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="vol-city" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    City *
                  </label>
                  <input
                    id="vol-city"
                    type="text"
                    required
                    autoComplete="address-level2"
                    className="field-control"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="vol-age" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Age (Optional)
                  </label>
                  <input
                    id="vol-age"
                    type="text"
                    inputMode="numeric"
                    className="field-control"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="vol-occupation" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Occupation *
                  </label>
                  <input
                    id="vol-occupation"
                    type="text"
                    required
                    autoComplete="organization-title"
                    className="field-control"
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="vol-interest" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Area of Interest *
                  </label>
                  <select
                    id="vol-interest"
                    required
                    className="field-control"
                    value={areaOfInterest}
                    onChange={(e) => setAreaOfInterest(e.target.value)}
                  >
                    {VOLUNTEER_INTEREST_AREAS.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="vol-availability" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Availability *
                  </label>
                  <input
                    id="vol-availability"
                    type="text"
                    required
                    className="field-control"
                    placeholder="e.g., Weekends, 4 hours/week"
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="vol-skills" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Skills and Experience *
                  </label>
                  <textarea
                    id="vol-skills"
                    required
                    className="field-control"
                    value={skillsExperience}
                    onChange={(e) => setSkillsExperience(e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="vol-intro" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Short Introduction *
                  </label>
                  <textarea
                    id="vol-intro"
                    required
                    className="field-control"
                    value={introduction}
                    onChange={(e) => setIntroduction(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex items-start gap-3">
                <input
                  id="vol-privacy"
                  type="checkbox"
                  required
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-[#087D58]"
                />
                <label htmlFor="vol-privacy" className="text-sm text-[#252B29]/90 cursor-pointer">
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
                  . *
                </label>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[54px] px-8 py-4 rounded-lg bg-[#123C32] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#087D58] shadow-md disabled:opacity-60"
              >
                {submitting ? "SUBMITTING..." : "SUBMIT PARTICIPATION APPLICATION"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
