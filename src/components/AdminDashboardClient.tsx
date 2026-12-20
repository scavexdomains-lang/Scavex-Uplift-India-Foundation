"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Download,
  FileSpreadsheet,
  ImagePlus,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  Wallet,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import {
  DONATION_CATEGORIES,
  ENQUIRY_CATEGORIES,
  GALLERY_CATEGORIES,
} from "@/data/foundation";

interface OverviewData {
  successfulDonationsCount: number;
  totalSuccessfulPaise: number;
  pendingDonationsCount: number;
  volunteerApplicationsCount: number;
  enquiriesCount: number;
  publishedGalleryCount: number;
  recentDonations: DonationRow[];
  auditLogs: AuditRow[];
}

interface DonationRow {
  id: number;
  donationRef: string;
  receiptNumber: string | null;
  razorpayOrderId: string;
  razorpayPaymentId: string | null;
  amountPaise: number;
  purpose: string;
  donorType: string;
  fullName: string;
  email: string;
  mobile: string;
  city: string;
  state: string;
  country: string;
  isAnonymous: boolean;
  status: string;
  failureReason: string | null;
  paidAt: string | null;
  createdAt: string;
}

interface VolunteerRow {
  id: number;
  applicationRef: string;
  fullName: string;
  email: string;
  mobile: string;
  city: string;
  state: string;
  occupation: string;
  areaOfInterest: string;
  participationType: string;
  availability: string;
  skillsExperience: string;
  introduction: string;
  status: string;
  adminNotes: string | null;
  createdAt: string;
}

interface EnquiryRow {
  id: number;
  enquiryRef: string;
  fullName: string;
  email: string;
  mobile: string;
  organisation: string | null;
  category: string;
  subject: string;
  message: string;
  status: string;
  adminNotes: string | null;
  createdAt: string;
}

interface GalleryRow {
  id: number;
  title: string;
  category: string;
  caption: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  isPublished: boolean;
  isRepresentative: boolean;
  createdAt: string;
}

interface AuditRow {
  id: number;
  actor: string;
  action: string;
  entityType: string;
  entityId: string;
  details: string | null;
  createdAt: string;
}

type AdminTab = "overview" | "donations" | "volunteers" | "enquiries" | "gallery";

export function AdminDashboardClient() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [loginEmail, setLoginEmail] = useState("admin@scavexuplift.org");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [overview, setOverview] = useState<OverviewData | null>(null);

  // Donations filters
  const [donations, setDonations] = useState<DonationRow[]>([]);
  const [donTotalPaidPaise, setDonTotalPaidPaise] = useState(0);
  const [donSearch, setDonSearch] = useState("");
  const [donStatus, setDonStatus] = useState("all");
  const [donPurpose, setDonPurpose] = useState("all");
  const [donFromDate, setDonFromDate] = useState("");
  const [donToDate, setDonToDate] = useState("");

  // Volunteers state
  const [volunteers, setVolunteers] = useState<VolunteerRow[]>([]);
  const [volSearch, setVolSearch] = useState("");
  const [volStatus, setVolStatus] = useState("all");

  // Enquiries state
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [enqCategory, setEnqCategory] = useState("all");
  const [enqStatus, setEnqStatus] = useState("all");

  // Gallery state
  const [galleryItems, setGalleryItems] = useState<GalleryRow[]>([]);
  const [galTitle, setGalTitle] = useState("");
  const [galCategory, setGalCategory] = useState<string>(GALLERY_CATEGORIES[0]);
  const [galCaption, setGalCaption] = useState("");
  const [galUrl, setGalUrl] = useState("");
  const [galFile, setGalFile] = useState<File | null>(null);
  const [galPublished, setGalPublished] = useState(true);
  const [galBusy, setGalBusy] = useState(false);
  const [galMessage, setGalMessage] = useState("");

  const loadOverview = useCallback(async () => {
    const res = await fetch("/api/admin/overview");
    if (res.ok) {
      setOverview(await res.json());
    }
  }, []);

  const loadDonations = useCallback(async () => {
    const params = new URLSearchParams();
    if (donSearch) params.set("search", donSearch);
    if (donStatus !== "all") params.set("status", donStatus);
    if (donPurpose !== "all") params.set("purpose", donPurpose);
    if (donFromDate) params.set("fromDate", donFromDate);
    if (donToDate) params.set("toDate", donToDate);
    const res = await fetch(`/api/admin/donations?${params.toString()}`);
    if (res.ok) {
      const data = await res.json();
      setDonations(data.donations);
      setDonTotalPaidPaise(data.totalPaidPaise);
    }
  }, [donSearch, donStatus, donPurpose, donFromDate, donToDate]);

  const loadVolunteers = useCallback(async () => {
    const params = new URLSearchParams();
    if (volSearch) params.set("search", volSearch);
    if (volStatus !== "all") params.set("status", volStatus);
    const res = await fetch(`/api/admin/volunteers?${params.toString()}`);
    if (res.ok) {
      const data = await res.json();
      setVolunteers(data.volunteers);
    }
  }, [volSearch, volStatus]);

  const loadEnquiries = useCallback(async () => {
    const params = new URLSearchParams();
    if (enqCategory !== "all") params.set("category", enqCategory);
    if (enqStatus !== "all") params.set("status", enqStatus);
    const res = await fetch(`/api/admin/enquiries?${params.toString()}`);
    if (res.ok) {
      const data = await res.json();
      setEnquiries(data.enquiries);
    }
  }, [enqCategory, enqStatus]);

  const loadGallery = useCallback(async () => {
    const res = await fetch("/api/admin/gallery");
    if (res.ok) {
      const data = await res.json();
      setGalleryItems(data.items);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/auth");
        if (res.ok) {
          const data = await res.json();
          setAuthenticated(true);
          setAdminEmail(data.user?.email || "");
        }
      } finally {
        setAuthChecked(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    let cancelled = false;
    (async () => {
      if (cancelled) return;
      if (activeTab === "overview") await loadOverview();
      else if (activeTab === "donations") await loadDonations();
      else if (activeTab === "volunteers") await loadVolunteers();
      else if (activeTab === "enquiries") await loadEnquiries();
      else if (activeTab === "gallery") await loadGallery();
    })();
    return () => {
      cancelled = true;
    };
  }, [
    authenticated,
    activeTab,
    loadOverview,
    loadDonations,
    loadVolunteers,
    loadEnquiries,
    loadGallery,
  ]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginBusy(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Invalid credentials.");
      } else {
        setAuthenticated(true);
        setAdminEmail(data.email);
        setLoginPassword("");
      }
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setAdminEmail("");
  };

  const handleVolunteerStatus = async (id: number, status: string, adminNotes?: string) => {
    await fetch("/api/admin/volunteers", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, adminNotes }),
    });
    loadVolunteers();
  };

  const handleEnquiryStatus = async (id: number, status: string, adminNotes?: string) => {
    await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, adminNotes }),
    });
    loadEnquiries();
  };

  const handleGalleryCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setGalBusy(true);
    setGalMessage("");
    try {
      const fd = new FormData();
      fd.append("title", galTitle);
      fd.append("category", galCategory);
      fd.append("caption", galCaption);
      fd.append("isPublished", String(galPublished));
      if (galFile) {
        fd.append("file", galFile);
      } else if (galUrl) {
        fd.append("mediaUrl", galUrl);
      }
      const res = await fetch("/api/admin/gallery", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setGalMessage(data.error || "Upload failed.");
      } else {
        setGalTitle("");
        setGalCaption("");
        setGalUrl("");
        setGalFile(null);
        setGalMessage("Gallery item saved successfully.");
        loadGallery();
      }
    } finally {
      setGalBusy(false);
    }
  };

  const toggleGalleryPublish = async (item: GalleryRow) => {
    await fetch("/api/admin/gallery", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, isPublished: !item.isPublished }),
    });
    loadGallery();
  };

  const removeGalleryItem = async (id: number) => {
    await fetch(`/api/admin/gallery?id=${id}`, { method: "DELETE" });
    loadGallery();
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F7F2] text-[#123C32]">
        <p className="text-sm font-semibold">Checking administrative session...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen light-mesh-hero flex flex-col justify-center items-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 sm:p-10 shadow-xl border border-[#C6A052]/40 space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <BrandLogo variant="dark" />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Internal Administration</span>
            </div>
            <h1 className="font-display font-bold text-2xl text-[#123C32]">
              Authorised Sign In
            </h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {loginError && (
              <p role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {loginError}
              </p>
            )}
            <div>
              <label htmlFor="admin-email" className="block text-xs font-bold uppercase tracking-wider text-[#123C32] mb-1.5">
                Administrator Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="field-control"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-xs font-bold uppercase tracking-wider text-[#123C32] mb-1.5">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="field-control"
              />
            </div>
            <button
              type="submit"
              disabled={loginBusy}
              className="w-full min-h-[48px] rounded-lg bg-[#123C32] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#087D58] transition-colors"
            >
              {loginBusy ? "Verifying..." : "Sign In to Dashboard"}
            </button>
          </form>

          <div className="pt-3 border-t border-[#123C32]/10 text-center">
            <Link href="/" className="text-xs text-[#087D58] hover:underline font-semibold">
              &larr; Return to Public Foundation Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const donationExportParams = new URLSearchParams();
  if (donSearch) donationExportParams.set("search", donSearch);
  if (donStatus !== "all") donationExportParams.set("status", donStatus);
  if (donPurpose !== "all") donationExportParams.set("purpose", donPurpose);
  if (donFromDate) donationExportParams.set("fromDate", donFromDate);
  if (donToDate) donationExportParams.set("toDate", donToDate);

  return (
    <div className="min-h-screen bg-[#F8F7F2] text-[#252B29]">
      {/* Top Admin Bar */}
      <header className="bg-white text-[#123C32] border-b border-[#123C32]/12 shadow-2xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo variant="dark" compact />
            <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-[#EAF0E9] text-[11px] font-bold uppercase tracking-wider text-[#087D58]">
              Admin Portal
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="hidden md:inline text-[#252B29]/75">{adminEmail}</span>
            <Link href="/" className="text-[#087D58] font-semibold hover:underline">
              Public Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8F7F2] border border-[#123C32]/15 hover:bg-[#EAF0E9] text-[#123C32] font-semibold"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Tab Navigation */}
        <nav aria-label="Admin Sections" className="flex flex-wrap gap-2">
          {[
            { id: "overview", label: "Overview & Audit", icon: LayoutDashboard },
            { id: "donations", label: "Donations & Receipts", icon: Wallet },
            { id: "volunteers", label: "Volunteer Applications", icon: Users },
            { id: "enquiries", label: "Contact Enquiries", icon: Mail },
            { id: "gallery", label: "Gallery Media", icon: ImagePlus },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? "bg-[#123C32] text-white shadow"
                    : "bg-white text-[#123C32] border border-[#123C32]/15 hover:bg-[#EAF0E9]"
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h1 className="font-display font-bold text-2xl text-[#123C32]">
                Institutional Database Overview
              </h1>
              <button
                type="button"
                onClick={loadOverview}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#123C32]/15 text-xs font-semibold text-[#123C32] hover:bg-[#EAF0E9]"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Refresh</span>
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="p-5 rounded-xl bg-white border border-[#123C32]/12">
                <p className="text-xs font-bold uppercase tracking-wider text-[#087D58]">
                  Verified Donations Total
                </p>
                <p className="font-display font-bold text-2xl text-[#123C32] mt-1">
                  ₹{((overview?.totalSuccessfulPaise || 0) / 100).toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-[#252B29]/65 mt-1">
                  {overview?.successfulDonationsCount ?? 0} verified paid records
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-[#123C32]/12">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                  Pending / Created Orders
                </p>
                <p className="font-display font-bold text-2xl text-[#123C32] mt-1">
                  {overview?.pendingDonationsCount ?? 0}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-[#123C32]/12">
                <p className="text-xs font-bold uppercase tracking-wider text-[#123C32]/70">
                  Volunteer Applications
                </p>
                <p className="font-display font-bold text-2xl text-[#123C32] mt-1">
                  {overview?.volunteerApplicationsCount ?? 0}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-[#123C32]/12">
                <p className="text-xs font-bold uppercase tracking-wider text-[#123C32]/70">
                  Contact Enquiries
                </p>
                <p className="font-display font-bold text-2xl text-[#123C32] mt-1">
                  {overview?.enquiriesCount ?? 0}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-[#123C32]/12">
                <p className="text-xs font-bold uppercase tracking-wider text-[#123C32]/70">
                  Published Gallery Media
                </p>
                <p className="font-display font-bold text-2xl text-[#123C32] mt-1">
                  {overview?.publishedGalleryCount ?? 0}
                </p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-4">
                <h2 className="font-display font-bold text-lg text-[#123C32]">
                  Recent Donation Transactions
                </h2>
                {overview?.recentDonations.length === 0 ? (
                  <p className="text-sm text-[#252B29]/65">No donation transactions recorded yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="border-b border-[#123C32]/10 text-[#252B29]/60">
                          <th className="py-2 pr-3">Ref</th>
                          <th className="py-2 pr-3">Donor</th>
                          <th className="py-2 pr-3">Amount</th>
                          <th className="py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {overview?.recentDonations.map((d) => (
                          <tr key={d.id} className="border-b border-[#123C32]/5">
                            <td className="py-2.5 pr-3 font-mono">{d.donationRef}</td>
                            <td className="py-2.5 pr-3">{d.fullName}</td>
                            <td className="py-2.5 pr-3 font-semibold">
                              ₹{(d.amountPaise / 100).toLocaleString("en-IN")}
                            </td>
                            <td className="py-2.5 uppercase font-bold">{d.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#087D58]" aria-hidden="true" />
                  <h2 className="font-display font-bold text-lg text-[#123C32]">
                    Financial &amp; Security Audit Log
                  </h2>
                </div>
                {overview?.auditLogs.length === 0 ? (
                  <p className="text-sm text-[#252B29]/65">No audit entries yet.</p>
                ) : (
                  <ul className="space-y-2.5 max-h-80 overflow-y-auto text-xs">
                    {overview?.auditLogs.map((log) => (
                      <li
                        key={log.id}
                        className="p-2.5 rounded-lg bg-[#F8F7F2] border border-[#123C32]/10"
                      >
                        <div className="flex justify-between font-semibold text-[#123C32]">
                          <span>{log.action}</span>
                          <span className="font-mono text-[11px] text-[#252B29]/60">
                            {new Date(log.createdAt).toLocaleString("en-IN")}
                          </span>
                        </div>
                        <p className="text-[#252B29]/75 mt-0.5">
                          Actor: {log.actor} • Target: {log.entityType}/{log.entityId}
                          {log.details ? ` — ${log.details}` : ""}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* DONATIONS TAB */}
        {activeTab === "donations" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-display font-bold text-2xl text-[#123C32]">
                  Donation Records &amp; Receipt Management
                </h1>
                <p className="text-sm text-[#252B29]/75">
                  Filtered Verified Total:{" "}
                  <strong className="text-[#087D58]">
                    ₹{(donTotalPaidPaise / 100).toLocaleString("en-IN")}
                  </strong>
                </p>
              </div>
              <a
                href={`/api/admin/donations/export?${donationExportParams.toString()}`}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#087D58] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#123C32]"
              >
                <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
                <span>Export CSV</span>
              </a>
            </div>

            {/* Filters */}
            <div className="rounded-xl bg-white p-5 border border-[#123C32]/12 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#252B29]/45 absolute left-3 top-3.5" aria-hidden="true" />
                <input
                  type="search"
                  value={donSearch}
                  onChange={(e) => setDonSearch(e.target.value)}
                  placeholder="Donor, receipt, payment ID..."
                  aria-label="Search donations"
                  className="field-control pl-9 text-sm"
                />
              </div>
              <select
                value={donStatus}
                onChange={(e) => setDonStatus(e.target.value)}
                aria-label="Filter by payment status"
                className="field-control text-sm"
              >
                <option value="all">All Statuses</option>
                <option value="paid">Paid (Verified)</option>
                <option value="pending">Pending</option>
                <option value="created">Created (Unpaid)</option>
                <option value="failed">Failed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <select
                value={donPurpose}
                onChange={(e) => setDonPurpose(e.target.value)}
                aria-label="Filter by category"
                className="field-control text-sm"
              >
                <option value="all">All Categories</option>
                {DONATION_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={donFromDate}
                onChange={(e) => setDonFromDate(e.target.value)}
                aria-label="From date"
                className="field-control text-sm"
              />
              <input
                type="date"
                value={donToDate}
                onChange={(e) => setDonToDate(e.target.value)}
                aria-label="To date"
                className="field-control text-sm"
              />
            </div>

            <div className="rounded-xl bg-white border border-[#123C32]/12 overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-[#123C32] text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="p-3.5">Ref &amp; Receipt</th>
                    <th className="p-3.5">Donor</th>
                    <th className="p-3.5">Purpose</th>
                    <th className="p-3.5">Amount</th>
                    <th className="p-3.5">Razorpay IDs</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5">Receipt PDF</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-[#252B29]/65">
                        No matching donation records found.
                      </td>
                    </tr>
                  ) : (
                    donations.map((d) => (
                      <tr key={d.id} className="border-b border-[#123C32]/10 align-top">
                        <td className="p-3.5 font-mono text-xs space-y-1">
                          <div className="font-bold text-[#123C32]">{d.donationRef}</div>
                          {d.receiptNumber && (
                            <div className="text-[#087D58]">{d.receiptNumber}</div>
                          )}
                          <div className="text-[11px] text-[#252B29]/60">
                            {new Date(d.createdAt).toLocaleString("en-IN")}
                          </div>
                        </td>
                        <td className="p-3.5 text-xs space-y-0.5">
                          <div className="font-bold text-[#123C32]">
                            {d.fullName} {d.isAnonymous ? "(Anon Display)" : ""}
                          </div>
                          <div>{d.email}</div>
                          <div>{d.mobile}</div>
                          <div className="text-[#252B29]/65">
                            {d.city}, {d.state}
                          </div>
                        </td>
                        <td className="p-3.5 text-xs max-w-[180px]">{d.purpose}</td>
                        <td className="p-3.5 font-bold text-[#123C32]">
                          ₹{(d.amountPaise / 100).toLocaleString("en-IN")}
                        </td>
                        <td className="p-3.5 font-mono text-[11px] space-y-1">
                          <div>Order: {d.razorpayOrderId}</div>
                          {d.razorpayPaymentId && <div>Pay: {d.razorpayPaymentId}</div>}
                        </td>
                        <td className="p-3.5">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ${
                              d.status === "paid"
                                ? "bg-[#EAF0E9] text-[#087D58]"
                                : d.status === "failed"
                                  ? "bg-red-100 text-red-800"
                                  : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {d.status}
                          </span>
                          {d.failureReason && (
                            <p className="text-[11px] text-red-700 mt-1 max-w-[160px]">
                              {d.failureReason}
                            </p>
                          )}
                        </td>
                        <td className="p-3.5">
                          {d.status === "paid" && d.receiptNumber ? (
                            <a
                              href={`/api/donations/receipt?ref=${encodeURIComponent(d.donationRef)}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#123C32] text-white text-xs font-semibold hover:bg-[#087D58]"
                            >
                              <Download className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>PDF</span>
                            </a>
                          ) : (
                            <span className="text-xs text-[#252B29]/50">Not issued</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VOLUNTEERS TAB */}
        {activeTab === "volunteers" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1 className="font-display font-bold text-2xl text-[#123C32]">
                Volunteer &amp; Participation Applications
              </h1>
              <a
                href="/api/admin/volunteers?format=csv"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#087D58] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#123C32]"
              >
                <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
                <span>Export CSV</span>
              </a>
            </div>

            <div className="rounded-xl bg-white p-4 border border-[#123C32]/12 grid sm:grid-cols-2 gap-3">
              <input
                type="search"
                value={volSearch}
                onChange={(e) => setVolSearch(e.target.value)}
                placeholder="Search name, email, ref, interest..."
                aria-label="Search volunteers"
                className="field-control text-sm"
              />
              <select
                value={volStatus}
                onChange={(e) => setVolStatus(e.target.value)}
                aria-label="Filter volunteer status"
                className="field-control text-sm"
              >
                <option value="all">All Statuses</option>
                <option value="Pending Review">Pending Review</option>
                <option value="Under Review">Under Review</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Archived">Archived</option>
              </select>
            </div>

            <div className="space-y-4">
              {volunteers.length === 0 ? (
                <p className="p-8 rounded-xl bg-white text-center text-sm text-[#252B29]/65">
                  No volunteer applications recorded.
                </p>
              ) : (
                volunteers.map((v) => (
                  <article
                    key={v.id}
                    className="rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="font-mono text-xs font-bold text-[#087D58]">
                          {v.applicationRef}
                        </span>
                        <h2 className="font-display font-bold text-lg text-[#123C32]">
                          {v.fullName} — {v.participationType}
                        </h2>
                        <p className="text-xs text-[#252B29]/70">
                          {v.email} • {v.mobile} • {v.city}, {v.state} • Interest:{" "}
                          <strong>{v.areaOfInterest}</strong>
                        </p>
                      </div>
                      <select
                        value={v.status}
                        onChange={(e) => handleVolunteerStatus(v.id, e.target.value)}
                        aria-label={`Status for ${v.fullName}`}
                        className="field-control sm:w-48 text-xs font-semibold"
                      >
                        <option value="Pending Review">Pending Review</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Archived">Archived</option>
                      </select>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4 text-xs text-[#252B29]/85 bg-[#F8F7F2] p-4 rounded-lg">
                      <div>
                        <p className="font-bold text-[#123C32]">Skills &amp; Occupation</p>
                        <p className="mt-1">
                          {v.occupation} | Availability: {v.availability}
                        </p>
                        <p className="mt-1">{v.skillsExperience}</p>
                      </div>
                      <div>
                        <p className="font-bold text-[#123C32]">Introduction</p>
                        <p className="mt-1">{v.introduction}</p>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {activeTab === "enquiries" && (
          <div className="space-y-6">
            <h1 className="font-display font-bold text-2xl text-[#123C32]">
              Contact &amp; Institutional Enquiries
            </h1>

            <div className="rounded-xl bg-white p-4 border border-[#123C32]/12 grid sm:grid-cols-2 gap-3">
              <select
                value={enqCategory}
                onChange={(e) => setEnqCategory(e.target.value)}
                aria-label="Filter enquiry category"
                className="field-control text-sm"
              >
                <option value="all">All Categories</option>
                {ENQUIRY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={enqStatus}
                onChange={(e) => setEnqStatus(e.target.value)}
                aria-label="Filter enquiry status"
                className="field-control text-sm"
              >
                <option value="all">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Archived">Archived</option>
              </select>
            </div>

            <div className="space-y-4">
              {enquiries.length === 0 ? (
                <p className="p-8 rounded-xl bg-white text-center text-sm text-[#252B29]/65">
                  No contact enquiries recorded.
                </p>
              ) : (
                enquiries.map((e) => (
                  <article
                    key={e.id}
                    className="rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="font-mono text-xs font-bold text-[#087D58]">
                          {e.enquiryRef} • {e.category}
                        </span>
                        <h2 className="font-display font-bold text-lg text-[#123C32]">
                          {e.subject}
                        </h2>
                        <p className="text-xs text-[#252B29]/70">
                          From: {e.fullName} ({e.email}, {e.mobile})
                          {e.organisation ? ` • ${e.organisation}` : ""}
                        </p>
                      </div>
                      <select
                        value={e.status}
                        onChange={(ev) => handleEnquiryStatus(e.id, ev.target.value)}
                        aria-label={`Status for ${e.subject}`}
                        className="field-control sm:w-44 text-xs font-semibold"
                      >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Archived">Archived</option>
                      </select>
                    </div>
                    <p className="text-sm text-[#252B29]/85 bg-[#F8F7F2] p-4 rounded-lg">
                      {e.message}
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        {/* GALLERY TAB */}
        {activeTab === "gallery" && (
          <div className="space-y-8">
            <h1 className="font-display font-bold text-2xl text-[#123C32]">
              Gallery Media Management
            </h1>

            <form
              onSubmit={handleGalleryCreate}
              className="rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-4"
            >
              <h2 className="font-display font-bold text-lg text-[#123C32]">
                Upload Authentic Event Photo or Video
              </h2>
              {galMessage && (
                <p className="text-xs font-semibold text-[#087D58] bg-[#EAF0E9] p-3 rounded-lg">
                  {galMessage}
                </p>
              )}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="gal-title" className="block text-xs font-bold uppercase text-[#123C32] mb-1">
                    Title *
                  </label>
                  <input
                    id="gal-title"
                    type="text"
                    required
                    value={galTitle}
                    onChange={(e) => setGalTitle(e.target.value)}
                    className="field-control text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="gal-cat" className="block text-xs font-bold uppercase text-[#123C32] mb-1">
                    Category *
                  </label>
                  <select
                    id="gal-cat"
                    value={galCategory}
                    onChange={(e) => setGalCategory(e.target.value)}
                    className="field-control text-sm"
                  >
                    {GALLERY_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="gal-caption" className="block text-xs font-bold uppercase text-[#123C32] mb-1">
                    Descriptive Caption *
                  </label>
                  <input
                    id="gal-caption"
                    type="text"
                    required
                    value={galCaption}
                    onChange={(e) => setGalCaption(e.target.value)}
                    className="field-control text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="gal-file" className="block text-xs font-bold uppercase text-[#123C32] mb-1">
                    Upload Image or Video File
                  </label>
                  <input
                    id="gal-file"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm"
                    onChange={(e) => setGalFile(e.target.files?.[0] || null)}
                    className="field-control text-xs py-2.5"
                  />
                </div>
                <div>
                  <label htmlFor="gal-url" className="block text-xs font-bold uppercase text-[#123C32] mb-1">
                    Or Hosted Media URL (for cloud storage)
                  </label>
                  <input
                    id="gal-url"
                    type="url"
                    value={galUrl}
                    onChange={(e) => setGalUrl(e.target.value)}
                    placeholder="https://..."
                    className="field-control text-sm"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input
                  id="gal-pub"
                  type="checkbox"
                  checked={galPublished}
                  onChange={(e) => setGalPublished(e.target.checked)}
                  className="w-4 h-4 accent-[#087D58]"
                />
                <label htmlFor="gal-pub" className="text-sm font-medium text-[#123C32]">
                  Publish immediately to public Gallery
                </label>
              </div>
              <button
                type="submit"
                disabled={galBusy}
                className="min-h-[46px] px-6 py-2.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58]"
              >
                {galBusy ? "Uploading..." : "Save Media Item"}
              </button>
            </form>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {galleryItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-white border border-[#123C32]/12 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="h-44 bg-[#123C32]">
                      {item.mediaType === "video" ? (
                        <video src={item.mediaUrl} controls className="w-full h-full object-cover" />
                      ) : (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={item.mediaUrl}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="p-4 space-y-1">
                      <p className="text-[11px] font-bold uppercase text-[#087D58]">
                        {item.category}
                      </p>
                      <h3 className="font-bold text-sm text-[#123C32]">{item.title}</h3>
                      <p className="text-xs text-[#252B29]/75">{item.caption}</p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleGalleryPublish(item)}
                      className={`px-3 py-1.5 rounded text-xs font-bold ${
                        item.isPublished
                          ? "bg-[#EAF0E9] text-[#087D58]"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.isPublished ? "Published" : "Unpublished"}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeGalleryItem(item.id)}
                      aria-label={`Delete ${item.title}`}
                      className="p-2 rounded text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
