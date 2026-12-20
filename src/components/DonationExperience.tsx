"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileSearch,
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

interface LookupResult {
  donationRef: string;
  receiptNumber: string;
  donorName: string;
  amountInr: number;
  purpose: string;
  paidAt: string;
  downloadUrl: string;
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

export function DonationExperience() {
  const searchParams = useSearchParams();
  const initialPurpose = searchParams.get("purpose") || undefined;
  const initialAmountRaw = Number(searchParams.get("amount"));
  const hasValidInitialAmount = Number.isFinite(initialAmountRaw) && initialAmountRaw >= 1;
  const isPresetMatch = SUGGESTED_DONATION_AMOUNTS.includes(
    initialAmountRaw as (typeof SUGGESTED_DONATION_AMOUNTS)[number]
  );

  const defaultPurpose =
    DONATION_CATEGORIES.find((c) => c.title === initialPurpose)?.title ||
    DONATION_CATEGORIES[8].title;

  const [selectedPurpose, setSelectedPurpose] = useState<string>(defaultPurpose);
  const [selectedPreset, setSelectedPreset] = useState<number | "custom">(
    hasValidInitialAmount ? (isPresetMatch ? initialAmountRaw : "custom") : 1000
  );
  const [customAmount, setCustomAmount] = useState<string>(
    hasValidInitialAmount ? String(initialAmountRaw) : "1000"
  );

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

  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "info" | "pending";
    text: string;
  } | null>(null);
  const [successData, setSuccessData] = useState<VerifiedSuccessData | null>(null);

  // Secure Receipt Lookup State
  const [lookupRef, setLookupRef] = useState("");
  const [lookupEmail, setLookupEmail] = useState("");
  const [lookupMobileLast4, setLookupMobileLast4] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState("");
  const [lookupResult, setLookupResult] = useState<LookupResult | null>(null);

  const formSectionRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const activeAmountInr =
    selectedPreset === "custom" ? Number(customAmount) || 0 : selectedPreset;

  useEffect(() => {
    if (successData && successRef.current) {
      successRef.current.focus();
      successRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [successData]);

  const handleSelectCategory = (title: string) => {
    setSelectedPurpose(title);
    formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePresetSelect = (amount: number) => {
    setSelectedPreset(amount);
    setCustomAmount(String(amount));
  };

  const handleCustomAmountChange = (val: string) => {
    const cleaned = val.replace(/[^\d.]/g, "");
    setSelectedPreset("custom");
    setCustomAmount(cleaned);
  };

  const handleProceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!Number.isFinite(activeAmountInr) || activeAmountInr < 1) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid voluntary contribution amount (minimum ₹1).",
      });
      return;
    }

    if (!privacyConsent) {
      setStatusMessage({
        type: "error",
        text: "Please accept the Privacy Policy and voluntary donation terms to proceed.",
      });
      return;
    }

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
                  "Payment is awaiting confirmation from your bank. Use Receipt Lookup once settled.",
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
              text: "Network error while verifying payment. Please use Receipt Lookup below if your account was debited.",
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

  const handleReceiptLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError("");
    setLookupResult(null);
    setLookupLoading(true);
    try {
      const res = await fetch("/api/donations/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reference: lookupRef,
          email: lookupEmail,
          mobileLast4: lookupMobileLast4,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLookupError(data.error || "Unable to locate matching verified receipt.");
      } else {
        setLookupResult(data);
      }
    } catch {
      setLookupError("Network error while looking up receipt.");
    } finally {
      setLookupLoading(false);
    }
  };

  // Dedicated Payment Success Screen (Only after server-side signature + payment verification)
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
                  className="flex-1 inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3.5 rounded-lg bg-[#123C32] text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#087D58] transition-colors shadow-md"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>DOWNLOAD DONATION RECEIPT</span>
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center min-h-[52px] px-6 py-3.5 rounded-lg border border-[#123C32]/25 text-[#123C32] font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#F8F7F2] transition-colors"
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
      {/* SECTION 02 — DONATION CATEGORIES */}
      <section className="py-16 sm:py-20 bg-[#F8F7F2] border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
              Select Purpose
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
                    <div className="relative h-44 bg-[#123C32]">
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
                      className={`w-full min-h-[46px] px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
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

      {/* SECTION 03 & 04 — AMOUNT SELECTION & DONATION FORM */}
      <section
        ref={formSectionRef}
        id="donation-form"
        className="py-16 sm:py-24 bg-white scroll-mt-24"
      >
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Luminous Light Amount Selector + Live Summary */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div className="rounded-3xl bg-gradient-to-br from-white via-[#F8F7F2] to-[#EAF0E9]/85 text-[#252B29] p-7 sm:p-8 space-y-6 shadow-[0_14px_40px_rgba(18,60,50,0.08)] border border-[#C6A052]/45 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"
                />
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58]">
                    Step 01 • Contribution Amount
                  </span>
                  <Lock className="w-4 h-4 text-[#087D58]" aria-hidden="true" />
                </div>

                {/* Prominent Selected Amount Display */}
                <div className="p-5 rounded-2xl bg-white border border-[#123C32]/12 shadow-2xs">
                  <p className="text-xs text-[#087D58] uppercase tracking-wider font-bold">
                    Selected Voluntary Contribution
                  </p>
                  <p className="font-display font-bold text-4xl text-[#123C32] mt-1">
                    ₹{activeAmountInr > 0 ? activeAmountInr.toLocaleString("en-IN") : "0"}
                  </p>
                  <p className="text-xs text-[#252B29]/75 mt-2">
                    Purpose: <strong className="text-[#123C32]">{selectedPurpose}</strong>
                  </p>
                </div>

                {/* Suggested Amounts */}
                <fieldset className="space-y-3">
                  <legend className="text-xs font-semibold text-[#123C32]/85">
                    Suggested Contribution Values (Not Mandatory Minimums)
                  </legend>
                  <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-2.5">
                    {SUGGESTED_DONATION_AMOUNTS.map((amt) => {
                      const active = selectedPreset === amt;
                      return (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => handlePresetSelect(amt)}
                          aria-pressed={active}
                          className={`min-h-[46px] px-3 py-2 rounded-xl text-sm font-bold transition-all ${
                            active
                              ? "bg-[#123C32] text-white shadow ring-2 ring-[#C6A052]/50"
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
                      className={`min-h-[46px] px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                        selectedPreset === "custom"
                          ? "bg-[#123C32] text-white shadow ring-2 ring-[#C6A052]/50"
                          : "bg-white text-[#087D58] border border-[#087D58]/25 hover:bg-[#EAF0E9]"
                      }`}
                    >
                      Custom
                    </button>
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="custom-donation-amount"
                    className="block text-xs font-bold text-[#123C32] mb-1.5"
                  >
                    Enter Any Voluntary Amount (INR)
                  </label>
                  <input
                    id="custom-donation-amount"
                    type="text"
                    inputMode="decimal"
                    value={customAmount}
                    onChange={(e) => handleCustomAmountChange(e.target.value)}
                    placeholder="e.g., 1500"
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-white text-[#123C32] font-bold text-base border border-[#123C32]/20 focus:outline-none focus:ring-2 focus:ring-[#087D58]"
                  />
                </div>

                <div className="pt-3 border-t border-[#123C32]/10 space-y-2 text-xs text-[#252B29]/80">
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#087D58] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Processed via Razorpay with server-side order creation and cryptographic
                      payment verification.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-[#C6A052] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Official electronic Donation Receipt (PDF) issued immediately after verified
                      payment.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Donor Details Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleProceedToPayment}
                className="rounded-2xl bg-[#F8F7F2] border border-[#123C32]/15 p-6 sm:p-10 space-y-6"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58]">
                    Step 02 • Donor Details
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32] mt-1">
                    Voluntary Contribution Form
                  </h2>
                  <p className="text-xs sm:text-sm text-[#252B29]/75 mt-1.5">
                    All contributions are strictly voluntary. Fields marked with * are required for
                    payment processing and accurate donation recordkeeping.
                  </p>
                </div>

                {/* Honeypot */}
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
                          : "bg-slate-50 border-slate-200 text-slate-800"
                    }`}
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                {/* Donor Type Radio (2 choices -> visible radios per accessibility guidance) */}
                <fieldset className="space-y-2">
                  <legend className="text-sm font-semibold text-[#123C32]">
                    Donor Type <span aria-hidden="true">*</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {(["Individual", "Organisation"] as const).map((type) => (
                      <label
                        key={type}
                        className={`flex items-center gap-3 min-h-[48px] px-4 py-2.5 rounded-lg border cursor-pointer transition-colors ${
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

                {/* Donation Purpose Select */}
                <div>
                  <label htmlFor="donation-purpose" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                    Donation Purpose <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="donation-purpose"
                    name="purpose"
                    value={selectedPurpose}
                    onChange={(e) => setSelectedPurpose(e.target.value)}
                    required
                    className="field-control"
                  >
                    {DONATION_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.title}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Personal / Organisation Identification */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label htmlFor="donor-full-name" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                      {donorType === "Organisation" ? "Organisation / Contact Full Name" : "Full Name"}{" "}
                      <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="donor-full-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="field-control"
                      placeholder="Enter full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="donor-mobile" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                      Mobile Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="donor-mobile"
                      name="mobile"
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
                    <label htmlFor="donor-email" className="block text-sm font-semibold text-[#123C32] mb-1.5">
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="field-control"
                      placeholder="name@example.com"
                    />
                  </div>
                </div>

                {/* Location Fields */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="donor-country" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                      Country <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="donor-country"
                      name="country"
                      type="text"
                      required
                      autoComplete="country-name"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="field-control"
                    />
                  </div>

                  <div>
                    <label htmlFor="donor-state" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                      State <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="donor-state"
                      name="state"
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
                    <label htmlFor="donor-city" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                      City <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="donor-city"
                      name="city"
                      type="text"
                      required
                      autoComplete="address-level2"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="field-control"
                      placeholder="e.g., Chennai"
                    />
                  </div>

                  <div>
                    <label htmlFor="donor-postal" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                      Postal Code <span className="text-xs font-normal text-[#252B29]/60">(Optional)</span>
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
                </div>

                {/* Optional Documentation Fields */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="donor-pan" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                      PAN{" "}
                      <span className="text-xs font-normal text-[#252B29]/60">
                        (Only if needed for applicable records)
                      </span>
                    </label>
                    <input
                      id="donor-pan"
                      name="pan"
                      type="text"
                      maxLength={10}
                      pattern="^$|^[A-Za-z]{5}[0-9]{4}[A-Za-z]{1}$"
                      value={pan}
                      onChange={(e) => setPan(e.target.value.toUpperCase())}
                      className="field-control uppercase font-mono"
                      placeholder="ABCDE1234F"
                    />
                  </div>

                  <div>
                    <label htmlFor="donor-address" className="block text-sm font-semibold text-[#123C32] mb-1.5">
                      Address{" "}
                      <span className="text-xs font-normal text-[#252B29]/60">
                        (Optional / where required)
                      </span>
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

                {/* Preferences & Consents */}
                <div className="space-y-3 pt-2 border-t border-[#123C32]/10">
                  <div className="flex items-start gap-3">
                    <input
                      id="donor-anonymous"
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="mt-1 w-5 h-5 accent-[#087D58] shrink-0"
                    />
                    <label htmlFor="donor-anonymous" className="text-sm text-[#252B29]/85 leading-relaxed cursor-pointer">
                      Keep my contribution anonymous in any public acknowledgements (subject to
                      mandatory accounting and legal recordkeeping requirements).
                    </label>
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      id="donor-privacy-consent"
                      type="checkbox"
                      required
                      checked={privacyConsent}
                      onChange={(e) => setPrivacyConsent(e.target.checked)}
                      className="mt-1 w-5 h-5 accent-[#087D58] shrink-0"
                    />
                    <label htmlFor="donor-privacy-consent" className="text-sm text-[#252B29]/90 leading-relaxed cursor-pointer">
                      I confirm that this contribution is strictly voluntary and agree to the{" "}
                      <Link href="/policies#privacy-policy" className="underline font-semibold text-[#123C32]">
                        Privacy Policy
                      </Link>
                      ,{" "}
                      <Link href="/policies#donation-policy" className="underline font-semibold text-[#123C32]">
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
                    <label htmlFor="donor-comms-consent" className="text-sm text-[#252B29]/80 leading-relaxed cursor-pointer">
                      I consent to receive necessary donation receipt confirmations and related
                      organisational updates.
                    </label>
                  </div>
                </div>

                {/* Compliance Notice */}
                <div className="p-4 rounded-xl bg-white border border-[#C6A052]/40 text-xs text-[#252B29]/80 leading-relaxed">
                  <strong>Important Disclosure:</strong> Voluntary contributions support the
                  charitable objectives of Scavex Uplift India Foundation. After successful server-side
                  verification, an official <strong>Donation Receipt</strong> (not a GST tax
                  invoice) is issued. Tax exemptions (80G/12AB) and FCRA eligibility are not claimed
                  unless separately notified with verified statutory approval.
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 min-h-[54px] px-8 py-4 rounded-lg bg-[#123C32] text-white font-bold text-sm tracking-[0.08em] uppercase hover:bg-[#087D58] disabled:opacity-60 transition-colors shadow-md"
                >
                  <HeartHandshake className="w-5 h-5 text-[#C6A052]" aria-hidden="true" />
                  <span>
                    {submitting
                      ? "Initiating Secure Payment..."
                      : `PROCEED TO PAYMENT — ₹${
                          activeAmountInr > 0 ? activeAmountInr.toLocaleString("en-IN") : "0"
                        }`}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* SECURE RECEIPT RETRIEVAL SECTION */}
      <section
        id="receipt-lookup"
        className="py-16 bg-[#EAF0E9] border-t border-[#087D58]/15 scroll-mt-24"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-white p-7 sm:p-10 border border-[#123C32]/15 shadow-sm space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#123C32] text-[#E9D8AE] flex items-center justify-center shrink-0">
                <FileSearch className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display font-bold text-2xl text-[#123C32]">
                  Secure Donation Receipt Retrieval
                </h2>
                <p className="text-sm text-[#252B29]/75 mt-1">
                  Already completed a verified contribution? Retrieve your official PDF Donation
                  Receipt by verifying your reference, email address, and the last 4 digits of your
                  registered mobile number.
                </p>
              </div>
            </div>

            <form onSubmit={handleReceiptLookup} className="grid sm:grid-cols-3 gap-4 items-end">
              <div>
                <label htmlFor="lookup-ref" className="block text-xs font-bold uppercase tracking-wider text-[#123C32] mb-1.5">
                  Donation Ref / Receipt No.
                </label>
                <input
                  id="lookup-ref"
                  type="text"
                  required
                  value={lookupRef}
                  onChange={(e) => setLookupRef(e.target.value)}
                  placeholder="SUIF-DON-... or SUIF-RCT-..."
                  className="field-control font-mono text-sm"
                />
              </div>

              <div>
                <label htmlFor="lookup-email" className="block text-xs font-bold uppercase tracking-wider text-[#123C32] mb-1.5">
                  Registered Email
                </label>
                <input
                  id="lookup-email"
                  type="email"
                  required
                  value={lookupEmail}
                  onChange={(e) => setLookupEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="field-control text-sm"
                />
              </div>

              <div>
                <label htmlFor="lookup-mobile4" className="block text-xs font-bold uppercase tracking-wider text-[#123C32] mb-1.5">
                  Last 4 Mobile Digits
                </label>
                <input
                  id="lookup-mobile4"
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  pattern="\d{4}"
                  required
                  value={lookupMobileLast4}
                  onChange={(e) => setLookupMobileLast4(e.target.value.replace(/\D/g, ""))}
                  placeholder="4321"
                  className="field-control font-mono text-sm"
                />
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  disabled={lookupLoading}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-lg bg-[#123C32] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#087D58] transition-colors"
                >
                  <span>{lookupLoading ? "Verifying..." : "Verify & Retrieve Receipt"}</span>
                </button>
              </div>
            </form>

            {lookupError && (
              <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
                {lookupError}
              </p>
            )}

            {lookupResult && (
              <div className="p-5 rounded-xl bg-[#F8F7F2] border border-[#087D58]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 text-sm">
                  <p className="font-bold text-[#123C32]">
                    Receipt {lookupResult.receiptNumber} Verified
                  </p>
                  <p className="text-[#252B29]/80">
                    ₹{lookupResult.amountInr.toLocaleString("en-IN")} • {lookupResult.purpose}
                  </p>
                </div>
                <a
                  href={lookupResult.downloadUrl}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#087D58] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#123C32] transition-colors shrink-0"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
