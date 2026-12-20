"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  HeartHandshake,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { DONATION_CATEGORIES, SUGGESTED_DONATION_AMOUNTS } from "@/data/foundation";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (resp: { error?: { description?: string } }) => void) => void;
    };
  }
}

interface VerifiedSuccessData {
  donationRef: string;
  receiptNumber: string;
  razorpayPaymentId: string;
  razorpayOrderId: string;
  amountInr: number;
  purpose: string;
  donorName: string;
  paidAt: string;
  receiptToken: string;
}

function loadRazorpayCheckoutScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function DonationQuerySync({
  onSync,
}: {
  onSync: (purpose?: string, amount?: number) => void;
}) {
  const searchParams = useSearchParams();
  const purpose = searchParams.get("purpose") || undefined;
  const amountRaw = Number(searchParams.get("amount"));
  const amount = Number.isFinite(amountRaw) && amountRaw >= 1 ? amountRaw : undefined;

  useEffect(() => {
    if (purpose || amount) {
      onSync(purpose, amount);
    }
  }, [purpose, amount, onSync]);

  return null;
}

export function DonationExperience() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedPurpose, setSelectedPurpose] = useState<string>(DONATION_CATEGORIES[8].title);
  const [selectedPreset, setSelectedPreset] = useState<number | "custom">(1000);
  const [customAmount, setCustomAmount] = useState<string>("1000");

  const handleQuerySync = React.useCallback((purpose?: string, amount?: number) => {
    if (purpose) {
      const matched = DONATION_CATEGORIES.find((c) => c.title === purpose);
      if (matched) setSelectedPurpose(matched.title);
    }
    if (amount) {
      const isPreset = SUGGESTED_DONATION_AMOUNTS.includes(
        amount as (typeof SUGGESTED_DONATION_AMOUNTS)[number]
      );
      setSelectedPreset(isPreset ? amount : "custom");
      setCustomAmount(String(amount));
    }
  }, []);

  // Donor form state
  const [donorType, setDonorType] = useState<"Individual" | "Organisation">("Individual");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("India");
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [pan, setPan] = useState("");
  const [address, setAddress] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [commsConsent, setCommsConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "info" | "pending";
    text: string;
  } | null>(null);
  const [successData, setSuccessData] = useState<VerifiedSuccessData | null>(null);

  const formSectionRef = useRef<HTMLDivElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const activeAmountInr =
    selectedPreset === "custom" ? Number(customAmount) || 0 : selectedPreset;

  useEffect(() => {
    if (successData && successRef.current) {
      successRef.current.focus();
      successRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [successData]);

  const moveFocusToStepHeading = () => {
    requestAnimationFrame(() => {
      stepHeadingRef.current?.focus({ preventScroll: false });
    });
  };

  const handleSelectCategory = (title: string) => {
    setSelectedPurpose(title);
    setStep(1);
    formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePresetSelect = (amount: number) => {
    setSelectedPreset(amount);
    setCustomAmount(String(amount));
    setStatusMessage(null);
  };

  const handleCustomAmountChange = (val: string) => {
    const cleaned = val.replace(/[^\d.]/g, "");
    setSelectedPreset("custom");
    setCustomAmount(cleaned);
    setStatusMessage(null);
  };

  const clearFieldError = (field: string) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateStep1 = (): boolean => {
    if (!Number.isFinite(activeAmountInr) || activeAmountInr < 1) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid voluntary contribution amount (minimum ₹1).",
      });
      return false;
    }
    setStatusMessage(null);
    return true;
  };

  const validateStep2 = (): boolean => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) errors.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!/^[+\d\s()-]{7,20}$/.test(mobile.trim())) {
      errors.mobile = "Please enter a valid mobile number.";
    }
    if (country.trim().length < 2) errors.country = "Please enter your country.";
    if (stateName.trim().length < 2) errors.stateName = "Please enter your state.";
    if (city.trim().length < 2) errors.city = "Please enter your city.";
    if (pan.trim() && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan.trim().toUpperCase())) {
      errors.pan = "Enter a valid 10-character PAN (e.g., ABCDE1234F).";
    }
    if (!privacyConsent) {
      errors.privacyConsent = "Consent to the Privacy & Donation Policy is required.";
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatusMessage({
        type: "error",
        text: Object.values(errors)[0],
      });
      return false;
    }
    setStatusMessage(null);
    return true;
  };

  const goToStep = (target: 1 | 2 | 3) => {
    if (target === 2 && !validateStep1()) return;
    if (target === 3 && (!validateStep1() || !validateStep2())) return;
    setStep(target);
    moveFocusToStepHeading();
  };

  const handleProceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep1() || !validateStep2()) return;
    setStatusMessage(null);

    setSubmitting(true);
    try {
      const orderRes = await fetch("/api/donations/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amountInr: activeAmountInr,
          purpose: selectedPurpose,
          donorType,
          fullName,
          email,
          mobile,
          country,
          state: stateName,
          city,
          postalCode,
          pan: pan.toUpperCase(),
          address,
          isAnonymous,
          privacyConsent,
          commsConsent,
          website: honeypot,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        setStatusMessage({
          type: "error",
          text: orderData.error || "Unable to create payment order. Please check your details.",
        });
        setSubmitting(false);
        return;
      }

      const sdkLoaded = await loadRazorpayCheckoutScript();
      if (!sdkLoaded || !window.Razorpay) {
        setStatusMessage({
          type: "error",
          text: "Unable to load Razorpay Checkout. Please check your internet connection and disable aggressive script blockers.",
        });
        setSubmitting(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amountPaise,
        currency: orderData.currency,
        name: orderData.organisationName,
        description: orderData.description,
        order_id: orderData.orderId,
        prefill: {
          name: fullName,
          email,
          contact: mobile,
        },
        notes: {
          donation_ref: orderData.donationRef,
          purpose: selectedPurpose,
        },
        theme: {
          color: "#123C32",
        },
        modal: {
          ondismiss: async () => {
            await fetch("/api/donations/mark-status", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: orderData.orderId,
                status: "cancelled",
                reason: "Checkout closed before payment completion",
              }),
            });
            setStatusMessage({
              type: "info",
              text: `Payment checkout was closed. No receipt has been issued. Reference: ${orderData.donationRef}.`,
            });
            setSubmitting(false);
          },
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyRes = await fetch("/api/donations/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const verifyData = await verifyRes.json();

            if (verifyRes.ok && verifyData.verified) {
              setSuccessData(verifyData);
              setStatusMessage(null);
            } else if (verifyRes.status === 202 || verifyData.status === "pending") {
              setStatusMessage({
                type: "pending",
                text:
                  verifyData.message ||
                  "Payment is awaiting confirmation from your bank.",
              });
            } else {
              setStatusMessage({
                type: "error",
                text: verifyData.error || "Payment verification failed.",
              });
            }
          } catch {
            setStatusMessage({
              type: "error",
              text: "Network error while verifying payment.",
            });
          } finally {
            setSubmitting(false);
          }
        },
      });

      rzp.on("payment.failed", async (resp) => {
        const desc = resp?.error?.description || "Payment failed at payment gateway";
        await fetch("/api/donations/mark-status", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: orderData.orderId,
            status: "failed",
            reason: desc,
          }),
        });
        setStatusMessage({
          type: "error",
          text: `Payment could not be completed: ${desc}. Reference: ${orderData.donationRef}`,
        });
        setSubmitting(false);
      });

      rzp.open();
    } catch {
      setStatusMessage({
        type: "error",
        text: "An unexpected error occurred while initiating checkout.",
      });
      setSubmitting(false);
    }
  };

  if (successData) {
    const downloadHref = `/api/donations/receipt?ref=${encodeURIComponent(
      successData.donationRef
    )}&token=${encodeURIComponent(successData.receiptToken)}`;

    return (
      <section
        ref={successRef}
        tabIndex={-1}
        aria-live="polite"
        className="py-16 sm:py-24 bg-[#F8F7F2] outline-none"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-white border-2 border-[#C6A052]/50 shadow-xl overflow-hidden">
            <div className="bg-gradient-to-br from-[#F8F7F2] via-white to-[#EAF0E9] border-b border-[#123C32]/12 p-8 sm:p-10 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#EAF0E9] text-[#087D58] flex items-center justify-center mx-auto border-2 border-[#C6A052]">
                <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
                Payment Verified &amp; Receipt Ready
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">
                Thank You for Supporting Our Mission
              </h2>
              <p className="text-sm sm:text-base text-[#252B29]/80 max-w-xl mx-auto">
                Your contribution has been successfully received. Your donation receipt is ready to
                download.
              </p>
            </div>

            <div className="p-8 sm:p-10 space-y-6">
              <dl className="grid sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#F8F7F2] border border-[#123C32]/10 text-sm">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#252B29]/60">
                    Receipt Number
                  </dt>
                  <dd className="font-mono font-bold text-[#123C32] mt-1">
                    {successData.receiptNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#252B29]/60">
                    Donation Reference
                  </dt>
                  <dd className="font-mono font-semibold text-[#252B29] mt-1">
                    {successData.donationRef}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#252B29]/60">
                    Contribution Amount
                  </dt>
                  <dd className="font-bold text-lg text-[#087D58] mt-0.5">
                    ₹{successData.amountInr.toLocaleString("en-IN")}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#252B29]/60">
                    Designated Purpose
                  </dt>
                  <dd className="font-semibold text-[#123C32] mt-1">{successData.purpose}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#252B29]/60">
                    Razorpay Payment ID
                  </dt>
                  <dd className="font-mono text-xs text-[#252B29] mt-1">
                    {successData.razorpayPaymentId}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#252B29]/60">
                    Razorpay Order ID
                  </dt>
                  <dd className="font-mono text-xs text-[#252B29] mt-1">
                    {successData.razorpayOrderId}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={downloadHref}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3.5 rounded-xl bg-[#123C32] text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#087D58] transition-colors shadow-md"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>DOWNLOAD DONATION RECEIPT</span>
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center min-h-[52px] px-6 py-3.5 rounded-xl border border-[#123C32]/25 text-[#123C32] font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#F8F7F2] transition-colors"
                >
                  RETURN TO HOME
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <Suspense fallback={null}>
        <DonationQuerySync onSync={handleQuerySync} />
      </Suspense>
      {/* SECTION 02 — DONATION CATEGORIES */}
      <section className="py-16 sm:py-20 bg-[#F8F7F2] border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
              Explore Focus Areas
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32] mt-2">
              Areas of Charitable Support
            </h2>
            <p className="text-sm sm:text-base text-[#252B29]/80 mt-3 leading-relaxed">
              Choose an objective area below to populate your donation purpose. Selecting a category
              records your preferred charitable focus; unless a separate restricted-fund arrangement
              is formally executed, voluntary contributions support the foundation&apos;s wider
              charitable mission in accordance with applicable laws.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DONATION_CATEGORIES.map((cat) => {
              const isSelected = selectedPurpose === cat.title;
              return (
                <article
                  key={cat.id}
                  className={`rounded-2xl overflow-hidden bg-white border transition-all flex flex-col justify-between ${
                    isSelected
                      ? "border-[#087D58] ring-2 ring-[#087D58]/25 shadow-md"
                      : "border-[#123C32]/12 hover:border-[#123C32]/30 shadow-sm"
                  }`}
                >
                  <div>
                    <div className="relative h-44 bg-[#EAF0E9]">
                      <Image
                        src={cat.image.src}
                        alt={cat.image.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                      {isSelected && (
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#087D58] text-white text-[11px] font-bold uppercase tracking-wider shadow">
                          Selected
                        </span>
                      )}
                    </div>
                    <div className="p-6 space-y-2">
                      <h3 className="font-display font-bold text-lg text-[#123C32]">{cat.title}</h3>
                      <p className="text-sm text-[#252B29]/80 leading-relaxed">{cat.description}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => handleSelectCategory(cat.title)}
                      className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                        isSelected
                          ? "bg-[#087D58] text-white"
                          : "bg-[#EAF0E9] text-[#123C32] hover:bg-[#123C32] hover:text-white"
                      }`}
                    >
                      {isSelected ? "Selected for Contribution" : "Select Donation"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03–05 — 3-STEP DISTRACTION-FREE DONATION WIZARD */}
      <section
        ref={formSectionRef}
        id="donation-form"
        className="py-16 sm:py-24 bg-white scroll-mt-24"
      >
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress Tracker Bar */}
          <nav aria-label="Donation progress" className="mb-10">
            <ol className="grid grid-cols-3 gap-2 sm:gap-4 max-w-3xl mx-auto">
              {[
                { num: 1, title: "Amount & Purpose" },
                { num: 2, title: "Donor Particulars" },
                { num: 3, title: "Review & Pay" },
              ].map((item) => {
                const isCurrent = step === item.num;
                const isDone = step > item.num;
                return (
                  <li
                    key={item.num}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`rounded-2xl p-3 sm:p-4 border transition-all text-center ${
                      isCurrent
                        ? "bg-[#EAF0E9] border-[#087D58] shadow-xs"
                        : isDone
                          ? "bg-[#F8F7F2] border-[#C6A052]/50"
                          : "bg-[#F8F7F2]/60 border-[#123C32]/10 opacity-75"
                    }`}
                  >
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold mb-1 ${
                        isCurrent
                          ? "bg-[#123C32] text-[#E9D8AE]"
                          : isDone
                            ? "bg-[#087D58] text-white"
                            : "bg-white text-[#123C32] border border-[#123C32]/20"
                      }`}
                    >
                      {isDone ? "✓" : item.num}
                    </span>
                    <p className="font-display font-bold text-xs sm:text-sm text-[#123C32]">
                      {item.title}
                    </p>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Live Summary & Trust Panel */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 order-2 lg:order-1">
              <div className="rounded-3xl bg-gradient-to-br from-white via-[#F8F7F2] to-[#EAF0E9]/85 p-6 sm:p-7 space-y-5 shadow-sm border border-[#C6A052]/45 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"
                />
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#087D58]">
                    Contribution Summary
                  </span>
                  <Lock className="w-4 h-4 text-[#087D58]" aria-hidden="true" />
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#123C32]/12">
                  <p className="text-[11px] text-[#087D58] uppercase tracking-wider font-bold">
                    Voluntary Amount
                  </p>
                  <p className="font-display font-bold text-3xl text-[#123C32] mt-1">
                    ₹{activeAmountInr > 0 ? activeAmountInr.toLocaleString("en-IN") : "0"}
                  </p>
                  <p className="text-xs text-[#252B29]/75 mt-2">
                    Purpose: <strong className="text-[#123C32]">{selectedPurpose}</strong>
                  </p>
                </div>

                <ul className="space-y-2.5 text-xs text-[#252B29]/80">
                  <li className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#087D58] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Server-validated order creation &amp; Razorpay signature check.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-[#C6A052] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Instant PDF Donation Receipt upon verified payment.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Lock className="w-4 h-4 text-[#087D58] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Supports UPI, Cards, NetBanking &amp; approved wallets.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Main 3-Step Form */}
            <div className="lg:col-span-8 order-1 lg:order-2">
              <form
                onSubmit={handleProceedToPayment}
                noValidate
                className="rounded-3xl bg-[#F8F7F2] border border-[#123C32]/15 p-6 sm:p-10 space-y-6"
              >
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

                {statusMessage && (
                  <div
                    role="alert"
                    className={`p-4 rounded-xl border flex items-start gap-3 text-sm ${
                      statusMessage.type === "error"
                        ? "bg-red-50 border-red-200 text-red-900"
                        : statusMessage.type === "pending"
                          ? "bg-amber-50 border-amber-200 text-amber-900"
                          : "bg-white border-[#123C32]/20 text-[#123C32]"
                    }`}
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                {/* STEP 1: AMOUNT & PURPOSE */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58]">
                        Step 1 of 3
                      </span>
                      <h2
                        ref={stepHeadingRef}
                        tabIndex={-1}
                        className="font-display font-bold text-2xl sm:text-3xl text-[#123C32] mt-1 outline-none"
                      >
                        Select Amount &amp; Charitable Purpose
                      </h2>
                    </div>

                    <fieldset className="space-y-3">
                      <legend className="text-sm font-semibold text-[#123C32]">
                        Suggested Contribution Values (Not Mandatory Minimums)
                      </legend>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {SUGGESTED_DONATION_AMOUNTS.map((amt) => {
                          const active = selectedPreset === amt;
                          return (
                            <button
                              key={amt}
                              type="button"
                              onClick={() => handlePresetSelect(amt)}
                              aria-pressed={active}
                              className={`min-h-[50px] px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                                active
                                  ? "bg-[#123C32] text-white shadow-md ring-2 ring-[#C6A052]/50"
                                  : "bg-white text-[#123C32] border border-[#123C32]/15 hover:bg-[#EAF0E9]"
                              }`}
                            >
                              ₹{amt.toLocaleString("en-IN")}
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => setSelectedPreset("custom")}
                          aria-pressed={selectedPreset === "custom"}
                          className={`min-h-[50px] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                            selectedPreset === "custom"
                              ? "bg-[#123C32] text-white shadow-md ring-2 ring-[#C6A052]/50"
                              : "bg-white text-[#087D58] border border-[#087D58]/30 hover:bg-[#EAF0E9]"
                          }`}
                        >
                          Custom Amount
                        </button>
                      </div>
                    </fieldset>

                    <div>
                      <label
                        htmlFor="custom-donation-amount"
                        className="block text-sm font-semibold text-[#123C32] mb-1.5"
                      >
                        Contribution Amount (INR) <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="custom-donation-amount"
                        type="text"
                        inputMode="decimal"
                        enterKeyHint="next"
                        value={customAmount}
                        onChange={(e) => handleCustomAmountChange(e.target.value)}
                        placeholder="Enter any voluntary amount"
                        className="field-control font-bold text-lg text-[#123C32]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="donation-purpose"
                        className="block text-sm font-semibold text-[#123C32] mb-1.5"
                      >
                        Donation Purpose <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="donation-purpose"
                        name="purpose"
                        value={selectedPurpose}
                        onChange={(e) => setSelectedPurpose(e.target.value)}
                        className="field-control"
                      >
                        {DONATION_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.title}>
                            {cat.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => goToStep(2)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:opacity-95 transition-opacity shadow-md"
                      >
                        <span>Continue to Donor Particulars</span>
                        <ArrowRight className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: DONOR PARTICULARS */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58]">
                        Step 2 of 3
                      </span>
                      <h2
                        ref={stepHeadingRef}
                        tabIndex={-1}
                        className="font-display font-bold text-2xl sm:text-3xl text-[#123C32] mt-1 outline-none"
                      >
                        Donor Particulars
                      </h2>
                      <p className="text-xs sm:text-sm text-[#252B29]/75 mt-1">
                        We respect your privacy. Contact details are used strictly for payment
                        verification and your official Donation Receipt.
                      </p>
                    </div>

                    <fieldset className="space-y-2">
                      <legend className="text-sm font-semibold text-[#123C32]">
                        Donor Type <span aria-hidden="true">*</span>
                      </legend>
                      <div className="grid grid-cols-2 gap-3">
                        {(["Individual", "Organisation"] as const).map((type) => (
                          <label
                            key={type}
                            className={`flex items-center gap-3 min-h-[48px] px-4 py-2.5 rounded-xl border cursor-pointer transition-colors ${
                              donorType === type
                                ? "bg-white border-[#087D58] ring-2 ring-[#087D58]/20 font-semibold text-[#123C32]"
                                : "bg-white/70 border-[#cbd3cf] text-[#252B29]"
                            }`}
                          >
                            <input
                              type="radio"
                              name="donorType"
                              value={type}
                              checked={donorType === type}
                              onChange={() => setDonorType(type)}
                              className="accent-[#087D58] w-4 h-4"
                            />
                            <span className="text-sm">{type}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="donor-full-name"
                          className="block text-sm font-semibold text-[#123C32] mb-1.5"
                        >
                          {donorType === "Organisation"
                            ? "Organisation / Contact Full Name"
                            : "Full Name"}{" "}
                          <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="donor-full-name"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          aria-invalid={Boolean(fieldErrors.fullName)}
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            clearFieldError("fullName");
                          }}
                          className="field-control"
                          placeholder="Enter full name"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="donor-mobile"
                          className="block text-sm font-semibold text-[#123C32] mb-1.5"
                        >
                          Mobile Number <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="donor-mobile"
                          name="mobile"
                          type="tel"
                          required
                          autoComplete="tel"
                          inputMode="tel"
                          aria-invalid={Boolean(fieldErrors.mobile)}
                          value={mobile}
                          onChange={(e) => {
                            setMobile(e.target.value);
                            clearFieldError("mobile");
                          }}
                          className="field-control"
                          placeholder="+91 98765 43210"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="donor-email"
                          className="block text-sm font-semibold text-[#123C32] mb-1.5"
                        >
                          Email Address <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="donor-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          autoCapitalize="none"
                          spellCheck={false}
                          aria-invalid={Boolean(fieldErrors.email)}
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            clearFieldError("email");
                          }}
                          className="field-control"
                          placeholder="name@example.com"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="donor-country"
                          className="block text-sm font-semibold text-[#123C32] mb-1.5"
                        >
                          Country <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="donor-country"
                          name="country"
                          type="text"
                          required
                          autoComplete="country-name"
                          value={country}
                          onChange={(e) => {
                            setCountry(e.target.value);
                            clearFieldError("country");
                          }}
                          className="field-control"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="donor-state"
                          className="block text-sm font-semibold text-[#123C32] mb-1.5"
                        >
                          State <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="donor-state"
                          name="state"
                          type="text"
                          required
                          autoComplete="address-level1"
                          value={stateName}
                          onChange={(e) => {
                            setStateName(e.target.value);
                            clearFieldError("stateName");
                          }}
                          className="field-control"
                          placeholder="e.g., Tamil Nadu"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="donor-city"
                          className="block text-sm font-semibold text-[#123C32] mb-1.5"
                        >
                          City <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="donor-city"
                          name="city"
                          type="text"
                          required
                          autoComplete="address-level2"
                          value={city}
                          onChange={(e) => {
                            setCity(e.target.value);
                            clearFieldError("city");
                          }}
                          className="field-control"
                          placeholder="e.g., Chennai"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="donor-postal"
                          className="block text-sm font-semibold text-[#123C32] mb-1.5"
                        >
                          Postal Code{" "}
                          <span className="text-xs font-normal text-[#252B29]/60">(Optional)</span>
                        </label>
                        <input
                          id="donor-postal"
                          name="postalCode"
                          type="text"
                          autoComplete="postal-code"
                          inputMode="numeric"
                          value={postalCode}
                          onChange={(e) => setPostalCode(e.target.value)}
                          className="field-control"
                          placeholder="600001"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="donor-pan"
                          className="block text-sm font-semibold text-[#123C32] mb-1.5"
                        >
                          PAN{" "}
                          <span className="text-xs font-normal text-[#252B29]/60">(Optional)</span>
                        </label>
                        <input
                          id="donor-pan"
                          name="pan"
                          type="text"
                          maxLength={10}
                          value={pan}
                          onChange={(e) => {
                            setPan(e.target.value.toUpperCase());
                            clearFieldError("pan");
                          }}
                          className="field-control uppercase font-mono"
                          placeholder="ABCDE1234F"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="donor-address"
                          className="block text-sm font-semibold text-[#123C32] mb-1.5"
                        >
                          Address{" "}
                          <span className="text-xs font-normal text-[#252B29]/60">(Optional)</span>
                        </label>
                        <input
                          id="donor-address"
                          name="address"
                          type="text"
                          autoComplete="street-address"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          className="field-control"
                          placeholder="Street / Locality"
                        />
                      </div>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-[#123C32]/10">
                      <div className="flex items-start gap-3">
                        <input
                          id="donor-anonymous"
                          type="checkbox"
                          checked={isAnonymous}
                          onChange={(e) => setIsAnonymous(e.target.checked)}
                          className="mt-1 w-5 h-5 accent-[#087D58] shrink-0"
                        />
                        <label
                          htmlFor="donor-anonymous"
                          className="text-sm text-[#252B29]/85 leading-relaxed cursor-pointer"
                        >
                          Keep my contribution anonymous in any public acknowledgements (subject to
                          mandatory accounting and legal recordkeeping).
                        </label>
                      </div>

                      <div className="flex items-start gap-3">
                        <input
                          id="donor-privacy-consent"
                          type="checkbox"
                          required
                          checked={privacyConsent}
                          onChange={(e) => {
                            setPrivacyConsent(e.target.checked);
                            clearFieldError("privacyConsent");
                          }}
                          className="mt-1 w-5 h-5 accent-[#087D58] shrink-0"
                        />
                        <label
                          htmlFor="donor-privacy-consent"
                          className="text-sm text-[#252B29]/90 leading-relaxed cursor-pointer"
                        >
                          I confirm that this contribution is strictly voluntary and agree to the{" "}
                          <Link
                            href="/policies#privacy-policy"
                            className="underline font-semibold text-[#123C32]"
                          >
                            Privacy Policy
                          </Link>
                          ,{" "}
                          <Link
                            href="/policies#donation-policy"
                            className="underline font-semibold text-[#123C32]"
                          >
                            Donation Policy
                          </Link>
                          , and{" "}
                          <Link
                            href="/policies#refund-and-cancellation"
                            className="underline font-semibold text-[#123C32]"
                          >
                            Refund Policy
                          </Link>
                          . <span aria-hidden="true">*</span>
                        </label>
                      </div>

                      <div className="flex items-start gap-3">
                        <input
                          id="donor-comms-consent"
                          type="checkbox"
                          checked={commsConsent}
                          onChange={(e) => setCommsConsent(e.target.checked)}
                          className="mt-1 w-5 h-5 accent-[#087D58] shrink-0"
                        />
                        <label
                          htmlFor="donor-comms-consent"
                          className="text-sm text-[#252B29]/80 leading-relaxed cursor-pointer"
                        >
                          I consent to receive necessary donation receipt confirmations and
                          organisational updates.
                        </label>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => goToStep(1)}
                        className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-xl bg-white border border-[#123C32]/20 text-[#123C32] font-bold text-xs uppercase tracking-wider hover:bg-[#EAF0E9]"
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Back to Amount</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => goToStep(3)}
                        className="flex-1 inline-flex items-center justify-center gap-2.5 min-h-[50px] px-8 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:opacity-95 shadow-md"
                      >
                        <span>Review &amp; Proceed to Payment</span>
                        <ArrowRight className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: REVIEW & RAZORPAY CHECKOUT */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58]">
                        Step 3 of 3
                      </span>
                      <h2
                        ref={stepHeadingRef}
                        tabIndex={-1}
                        className="font-display font-bold text-2xl sm:text-3xl text-[#123C32] mt-1 outline-none"
                      >
                        Review &amp; Complete Contribution
                      </h2>
                    </div>

                    <dl className="grid sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-white border border-[#123C32]/12 text-sm">
                      <div>
                        <dt className="text-xs font-bold uppercase text-[#252B29]/60">
                          Contribution Amount
                        </dt>
                        <dd className="font-display font-bold text-xl text-[#087D58] mt-0.5">
                          ₹{activeAmountInr.toLocaleString("en-IN")} (INR)
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase text-[#252B29]/60">Purpose</dt>
                        <dd className="font-semibold text-[#123C32] mt-0.5">{selectedPurpose}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase text-[#252B29]/60">
                          Donor ({donorType})
                        </dt>
                        <dd className="font-semibold text-[#123C32] mt-0.5">
                          {fullName} {isAnonymous ? "(Anonymous Public Display)" : ""}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase text-[#252B29]/60">Contact</dt>
                        <dd className="text-[#252B29] mt-0.5">
                          {email} • {mobile}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-bold uppercase text-[#252B29]/60">Location</dt>
                        <dd className="text-[#252B29] mt-0.5">
                          {[city, stateName, country, postalCode].filter(Boolean).join(", ")}
                        </dd>
                      </div>
                    </dl>

                    <div className="p-4 rounded-xl bg-white border border-[#C6A052]/40 text-xs text-[#252B29]/80 leading-relaxed">
                      <strong>Important Disclosure:</strong> Voluntary contributions support the
                      charitable objectives of{" "}
                      <span className="font-brand text-[0.85em] text-[#123C32]">
                        SCAVEX UPLIFT INDIA FOUNDATION
                      </span>
                      . After successful
                      server-side verification, an official <strong>Donation Receipt</strong> (not a
                      GST tax invoice) is issued. Tax exemptions (80G/12AB) and FCRA eligibility are
                      not claimed unless separately notified with verified statutory approval.
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        type="button"
                        onClick={() => goToStep(2)}
                        className="inline-flex items-center justify-center gap-2 min-h-[54px] px-6 py-3.5 rounded-xl bg-white border border-[#123C32]/20 text-[#123C32] font-bold text-xs uppercase tracking-wider hover:bg-[#EAF0E9]"
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Edit Details</span>
                      </button>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex-1 inline-flex items-center justify-center gap-2.5 min-h-[54px] px-8 py-4 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm tracking-[0.08em] uppercase hover:opacity-95 disabled:opacity-60 transition-opacity shadow-md"
                      >
                        <HeartHandshake className="w-5 h-5 text-[#E9D8AE]" aria-hidden="true" />
                        <span>
                          {submitting
                            ? "Initiating Secure Payment..."
                            : `PROCEED TO PAYMENT — ₹${activeAmountInr.toLocaleString("en-IN")}`}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
