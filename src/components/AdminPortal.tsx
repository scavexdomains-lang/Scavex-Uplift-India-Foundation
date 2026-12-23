"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  DONATION_CATEGORIES,
  ENQUIRY_CATEGORIES,
  GALLERY_CATEGORIES,
} from "@/data/foundation";

interface OverviewData {
  totalSuccessfulPaise?: number;
  successfulDonationsCount?: number;
  pendingDonationsCount?: number;
  volunteerApplicationsCount?: number;
  enquiriesCount?: number;
  publishedGalleryCount?: number;
  recentDonations?: Array<{
    donationRef: string;
    fullName: string;
    amountPaise: number;
    status: string;
  }>;
  auditLogs?: Array<{
    action: string;
    createdAt: string;
    actor: string;
    entityType: string;
    entityId: string;
    details?: string;
  }>;
}

interface DonationRow {
  donationRef: string;
  receiptNumber?: string;
  fullName: string;
  isAnonymous?: boolean;
  email: string;
  mobile: string;
  purpose: string;
  amountPaise: number;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  status: string;
}

interface VolunteerRow {
  id: string;
  applicationRef: string;
  fullName: string;
  participationType: string;
  email: string;
  mobile: string;
  city: string;
  state: string;
  areaOfInterest: string;
  occupation: string;
  availability: string;
  skillsExperience: string;
  introduction: string;
  status: string;
}

interface EnquiryRow {
  id: string;
  enquiryRef: string;
  category: string;
  subject: string;
  fullName: string;
  email: string;
  mobile: string;
  message: string;
  status: string;
}

interface AdminGalleryRow {
  id: string;
  category: string;
  title: string;
  caption: string;
  isPublished: boolean;
}

export default function AdminPortal() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [adminEmail, setAdminEmail] = useState("");
  const [loginEmail, setLoginEmail] = useState("admin@scavexuplift.org");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [tab, setTab] = useState<
    "overview" | "donations" | "volunteers" | "enquiries" | "gallery"
  >("overview");

  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [donations, setDonations] = useState<DonationRow[]>([]);
  const [donTotalPaise, setDonTotalPaise] = useState(0);
  const [donFilters, setDonFilters] = useState({
    search: "",
    status: "all",
    purpose: "all",
    fromDate: "",
    toDate: "",
  });

  const [volunteers, setVolunteers] = useState<VolunteerRow[]>([]);
  const [volFilters, setVolFilters] = useState({ search: "", status: "all" });

  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [enqFilters, setEnqFilters] = useState({ category: "all", status: "all" });

  const [galleryItems, setGalleryItems] = useState<AdminGalleryRow[]>([]);
  const [galTitle, setGalTitle] = useState("");
  const [galCat, setGalCat] = useState<string>(GALLERY_CATEGORIES[0]);
  const [galCaption, setGalCaption] = useState("");
  const [galUrl, setGalUrl] = useState("");
  const [galFile, setGalFile] = useState<File | null>(null);
  const [galPub, setGalPub] = useState(true);
  const [galMsg, setGalMsg] = useState("");

  const loadOverview = useCallback(async () => {
    const res = await fetch("/api/admin/overview");
    if (res.ok) setOverview(await res.json());
  }, []);

  const loadDonations = useCallback(async () => {
    const params = new URLSearchParams();
    if (donFilters.search.trim()) params.set("search", donFilters.search.trim());
    if (donFilters.status !== "all") params.set("status", donFilters.status);
    if (donFilters.purpose !== "all") params.set("purpose", donFilters.purpose);
    if (donFilters.fromDate) params.set("fromDate", donFilters.fromDate);
    if (donFilters.toDate) params.set("toDate", donFilters.toDate);
    const res = await fetch(`/api/admin/donations?${params.toString()}`);
    if (res.ok) {
      const data = await res.json();
      setDonations(data.donations || []);
      setDonTotalPaise(data.totalPaidPaise || 0);
    }
  }, [donFilters]);

  const loadVolunteers = useCallback(async () => {
    const params = new URLSearchParams();
    if (volFilters.search.trim()) params.set("search", volFilters.search.trim());
    if (volFilters.status !== "all") params.set("status", volFilters.status);
    const res = await fetch(`/api/admin/volunteers?${params.toString()}`);
    if (res.ok) {
      const data = await res.json();
      setVolunteers(data.volunteers || []);
    }
  }, [volFilters]);

  const loadEnquiries = useCallback(async () => {
    const params = new URLSearchParams();
    if (enqFilters.category !== "all") params.set("category", enqFilters.category);
    if (enqFilters.status !== "all") params.set("status", enqFilters.status);
    const res = await fetch(`/api/admin/enquiries?${params.toString()}`);
    if (res.ok) {
      const data = await res.json();
      setEnquiries(data.enquiries || []);
    }
  }, [enqFilters]);

  const loadGallery = useCallback(async () => {
    const res = await fetch("/api/admin/gallery");
    if (res.ok) {
      const data = await res.json();
      setGalleryItems(data.items || []);
    }
  }, []);

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.authenticated) {
          setAuthenticated(true);
          setAdminEmail(data.user?.email || "");
        } else {
          setAuthenticated(false);
        }
      })
      .catch(() => setAuthenticated(false));
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    let active = true;
    const run = async () => {
      if (!active) return;
      if (tab === "overview") await loadOverview();
      if (tab === "donations") await loadDonations();
      if (tab === "volunteers") await loadVolunteers();
      if (tab === "enquiries") await loadEnquiries();
      if (tab === "gallery") await loadGallery();
    };
    void run();
    return () => {
      active = false;
    };
  }, [authenticated, tab, loadOverview, loadDonations, loadVolunteers, loadEnquiries, loadGallery]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginErr("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: loginEmail.trim(), password: loginPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setLoginErr(data.error || "Invalid credentials.");
    } else {
      setLoginPassword("");
      setAdminEmail(data.email || loginEmail);
      setAuthenticated(true);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("title", galTitle.trim());
    fd.append("category", galCat);
    fd.append("caption", galCaption.trim());
    fd.append("isPublished", String(galPub));
    if (galFile) fd.append("file", galFile);
    else if (galUrl.trim()) fd.append("mediaUrl", galUrl.trim());
    const res = await fetch("/api/admin/gallery", { method: "POST", body: fd });
    setGalMsg(res.ok ? "Gallery item saved successfully." : "Unable to save gallery item.");
    if (res.ok) {
      setGalTitle("");
      setGalCaption("");
      setGalUrl("");
      setGalFile(null);
      loadGallery();
    }
  };

  if (authenticated === null) {
    return (
      <div className="min-h-screen light-mesh-hero flex items-center justify-center px-4">
        <p className="text-sm font-semibold text-[#123C32]">Checking administrative session...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen light-mesh-hero flex flex-col justify-center items-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 sm:p-10 shadow-xl border border-[#C6A052]/40 space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <img
              src="/images/scavex-logo.webp"
              alt="Scavex Logo"
              width={1560}
              height={463}
              className="h-10 w-auto object-contain"
            />
            <span className="font-brand text-[9px] text-[#123C32]">UPLIFT INDIA FOUNDATION</span>
            <span className="px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase">
              Internal Administration
            </span>
            <h1 className="font-display font-bold text-2xl text-[#123C32]">Authorised Sign In</h1>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            {loginErr && (
              <p
                role="alert"
                className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
              >
                {loginErr}
              </p>
            )}
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-bold uppercase text-[#123C32] mb-1.5"
              >
                Administrator Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                className="field-control"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase text-[#123C32] mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                className="field-control"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full min-h-[48px] rounded-lg bg-[#123C32] text-white font-bold text-xs uppercase hover:bg-[#087D58]"
            >
              Sign In to Dashboard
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

  const donExportQuery = new URLSearchParams();
  if (donFilters.search.trim()) donExportQuery.set("search", donFilters.search.trim());
  if (donFilters.status !== "all") donExportQuery.set("status", donFilters.status);
  if (donFilters.purpose !== "all") donExportQuery.set("purpose", donFilters.purpose);
  if (donFilters.fromDate) donExportQuery.set("fromDate", donFilters.fromDate);
  if (donFilters.toDate) donExportQuery.set("toDate", donFilters.toDate);

  return (
    <div className="min-h-screen bg-[#F8F7F2] text-[#252B29]">
      <header className="bg-white text-[#123C32] border-b border-[#123C32]/12 shadow-2xs">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img src="/images/scavex-logo.webp" alt="Scavex Logo" className="h-8 w-auto" />
            <span className="px-2.5 py-1 rounded-full bg-[#EAF0E9] text-[11px] font-bold uppercase text-[#087D58]">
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
              className="px-3 py-1.5 rounded-lg bg-[#F8F7F2] border border-[#123C32]/15 font-semibold"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 py-8 space-y-8">
        <nav aria-label="Admin sections" className="flex flex-wrap gap-2">
          {(["overview", "donations", "volunteers", "enquiries", "gallery"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-bold uppercase border border-[#123C32]/12 ${
                tab === t ? "bg-[#123C32] text-white" : "bg-white text-[#123C32]"
              }`}
            >
              {t}
            </button>
          ))}
        </nav>

        {tab === "overview" && (
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
              <div className="rounded-xl bg-white p-5 border border-[#123C32]/12">
                <p className="text-xs font-bold uppercase text-[#087D58]">Verified Donations</p>
                <p className="font-display font-bold text-3xl text-[#123C32] mt-2">
                  &#8377;{((overview?.totalSuccessfulPaise || 0) / 100).toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-[#252B29]/65 mt-1">
                  {overview?.successfulDonationsCount || 0} verified paid records
                </p>
              </div>
              <div className="rounded-xl bg-white p-5 border border-[#123C32]/12">
                <p className="text-xs font-bold uppercase text-[#8B6821]">Pending Payments</p>
                <p className="font-display font-bold text-3xl text-[#123C32] mt-2">
                  {overview?.pendingDonationsCount || 0}
                </p>
              </div>
              <div className="rounded-xl bg-white p-5 border border-[#123C32]/12">
                <p className="text-xs font-bold uppercase text-[#087D58]">Volunteers</p>
                <p className="font-display font-bold text-3xl text-[#123C32] mt-2">
                  {overview?.volunteerApplicationsCount || 0}
                </p>
              </div>
              <div className="rounded-xl bg-white p-5 border border-[#123C32]/12">
                <p className="text-xs font-bold uppercase text-[#087D58]">Enquiries</p>
                <p className="font-display font-bold text-3xl text-[#123C32] mt-2">
                  {overview?.enquiriesCount || 0}
                </p>
              </div>
              <div className="rounded-xl bg-white p-5 border border-[#123C32]/12">
                <p className="text-xs font-bold uppercase text-[#087D58]">Published Media</p>
                <p className="font-display font-bold text-3xl text-[#123C32] mt-2">
                  {overview?.publishedGalleryCount || 0}
                </p>
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-4">
                <h2 className="font-display font-bold text-lg text-[#123C32]">
                  Recent Transactions
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <tbody>
                      {!overview?.recentDonations?.length ? (
                        <tr>
                          <td colSpan={4} className="py-4 text-[#252B29]/65">
                            No donation transactions recorded yet.
                          </td>
                        </tr>
                      ) : (
                        overview.recentDonations.map((row) => (
                          <tr key={row.donationRef} className="border-b border-[#123C32]/10">
                            <td className="py-2 pr-3 font-mono">{row.donationRef}</td>
                            <td className="py-2 pr-3">{row.fullName}</td>
                            <td className="py-2 pr-3 font-semibold">
                              &#8377;{(row.amountPaise / 100).toLocaleString("en-IN")}
                            </td>
                            <td className="py-2 uppercase font-bold">{row.status}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-4">
                <h2 className="font-display font-bold text-lg text-[#123C32]">Audit Log</h2>
                <ul className="space-y-2.5 max-h-80 overflow-y-auto text-xs">
                  {!overview?.auditLogs?.length ? (
                    <li className="text-sm text-[#252B29]/65">No audit entries yet.</li>
                  ) : (
                    overview.auditLogs.map((log, i) => (
                      <li key={i} className="p-2.5 rounded-lg bg-[#F8F7F2] border border-[#123C32]/10">
                        <div className="flex justify-between font-semibold text-[#123C32]">
                          <span>{log.action}</span>
                          <span className="font-mono text-[11px] text-[#252B29]/60">
                            {new Date(log.createdAt).toLocaleString("en-IN")}
                          </span>
                        </div>
                        <p className="text-[#252B29]/75 mt-0.5">
                          Actor: {log.actor} &bull; Target: {log.entityType}/{log.entityId}
                          {log.details ? ` — ${log.details}` : ""}
                        </p>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
          </div>
        )}

        {tab === "donations" && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between gap-4">
              <div>
                <h2 className="font-display font-bold text-2xl text-[#123C32]">Donation Records</h2>
                <p className="text-sm">
                  Filtered Verified Total:{" "}
                  <strong className="text-[#087D58]">
                    &#8377;{(donTotalPaise / 100).toLocaleString("en-IN")}
                  </strong>
                </p>
              </div>
              <a
                href={`/api/admin/donations/export?${donExportQuery.toString()}`}
                className="px-4 py-2 rounded-lg bg-[#087D58] text-white text-xs font-bold uppercase"
              >
                Export CSV
              </a>
            </div>
            <div className="rounded-xl bg-white p-4 border border-[#123C32]/12 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <input
                type="search"
                placeholder="Search donor, receipt, ID..."
                className="field-control text-sm"
                value={donFilters.search}
                onChange={(e) => setDonFilters({ ...donFilters, search: e.target.value })}
              />
              <select
                className="field-control text-sm"
                value={donFilters.status}
                onChange={(e) => setDonFilters({ ...donFilters, status: e.target.value })}
              >
                <option value="all">All Statuses</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="created">Created</option>
                <option value="failed">Failed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <select
                className="field-control text-sm"
                value={donFilters.purpose}
                onChange={(e) => setDonFilters({ ...donFilters, purpose: e.target.value })}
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
                className="field-control text-sm"
                value={donFilters.fromDate}
                onChange={(e) => setDonFilters({ ...donFilters, fromDate: e.target.value })}
              />
              <input
                type="date"
                className="field-control text-sm"
                value={donFilters.toDate}
                onChange={(e) => setDonFilters({ ...donFilters, toDate: e.target.value })}
              />
            </div>
            <div className="rounded-xl bg-white border border-[#123C32]/12 overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#123C32] text-white uppercase">
                  <tr>
                    <th className="p-3.5">Ref</th>
                    <th className="p-3.5">Donor</th>
                    <th className="p-3.5">Purpose</th>
                    <th className="p-3.5">Amount</th>
                    <th className="p-3.5">Razorpay IDs</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5">PDF</th>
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
                      <tr key={d.donationRef} className="border-b border-[#123C32]/10 align-top">
                        <td className="p-3.5 font-mono text-xs space-y-1">
                          <div className="font-bold text-[#123C32]">{d.donationRef}</div>
                          <div className="text-[#087D58]">{d.receiptNumber || ""}</div>
                        </td>
                        <td className="p-3.5 text-xs space-y-0.5">
                          <div className="font-bold text-[#123C32]">
                            {d.fullName}
                            {d.isAnonymous ? " (Anon)" : ""}
                          </div>
                          <div>{d.email}</div>
                          <div>{d.mobile}</div>
                        </td>
                        <td className="p-3.5 text-xs">{d.purpose}</td>
                        <td className="p-3.5 font-bold text-[#123C32]">
                          &#8377;{(d.amountPaise / 100).toLocaleString("en-IN")}
                        </td>
                        <td className="p-3.5 font-mono text-[11px]">
                          Order: {d.razorpayOrderId}
                          {d.razorpayPaymentId ? ` | Pay: ${d.razorpayPaymentId}` : ""}
                        </td>
                        <td className="p-3.5 uppercase font-bold text-xs">{d.status}</td>
                        <td className="p-3.5">
                          {d.status === "paid" && d.receiptNumber ? (
                            <a
                              href={`/api/donations/receipt?ref=${encodeURIComponent(d.donationRef)}`}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#123C32] text-white text-xs font-semibold hover:bg-[#087D58]"
                            >
                              PDF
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

        {tab === "volunteers" && (
          <div className="space-y-6">
            <div className="flex justify-between">
              <h2 className="font-display font-bold text-2xl text-[#123C32]">
                Volunteer Applications
              </h2>
              <a
                href="/api/admin/volunteers?format=csv"
                className="px-4 py-2 rounded-lg bg-[#087D58] text-white text-xs font-bold uppercase"
              >
                Export CSV
              </a>
            </div>
            <div className="rounded-xl bg-white p-4 border border-[#123C32]/12 grid sm:grid-cols-2 gap-3">
              <input
                type="search"
                placeholder="Search applicants..."
                className="field-control text-sm"
                value={volFilters.search}
                onChange={(e) => setVolFilters({ ...volFilters, search: e.target.value })}
              />
              <select
                className="field-control text-sm"
                value={volFilters.status}
                onChange={(e) => setVolFilters({ ...volFilters, status: e.target.value })}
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
                    className="rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="font-mono text-xs font-bold text-[#087D58]">
                          {v.applicationRef}
                        </span>
                        <h3 className="font-display font-bold text-lg text-[#123C32]">
                          {v.fullName} — {v.participationType}
                        </h3>
                        <p className="text-xs text-[#252B29]/70">
                          {v.email} &bull; {v.mobile} &bull; {v.city}, {v.state} &bull;{" "}
                          {v.areaOfInterest}
                        </p>
                      </div>
                      <select
                        className="field-control sm:w-48 text-xs font-semibold"
                        value={v.status}
                        onChange={async (e) => {
                          await fetch("/api/admin/volunteers", {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ id: v.id, status: e.target.value }),
                          });
                          loadVolunteers();
                        }}
                      >
                        <option value="Pending Review">Pending Review</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Archived">Archived</option>
                      </select>
                    </div>
                    <p className="text-xs text-[#252B29]/85 bg-[#F8F7F2] p-4 rounded-lg">
                      {v.occupation} ({v.availability}): {v.skillsExperience} — {v.introduction}
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        {tab === "enquiries" && (
          <div className="space-y-6">
            <h2 className="font-display font-bold text-2xl text-[#123C32]">Contact Enquiries</h2>
            <div className="rounded-xl bg-white p-4 border border-[#123C32]/12 grid sm:grid-cols-2 gap-3">
              <select
                className="field-control text-sm"
                value={enqFilters.category}
                onChange={(e) => setEnqFilters({ ...enqFilters, category: e.target.value })}
              >
                <option value="all">All Categories</option>
                {ENQUIRY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                className="field-control text-sm"
                value={enqFilters.status}
                onChange={(e) => setEnqFilters({ ...enqFilters, status: e.target.value })}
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
                          {e.enquiryRef} &bull; {e.category}
                        </span>
                        <h3 className="font-display font-bold text-lg text-[#123C32]">
                          {e.subject}
                        </h3>
                        <p className="text-xs text-[#252B29]/70">
                          From: {e.fullName} ({e.email}, {e.mobile})
                        </p>
                      </div>
                      <select
                        className="field-control sm:w-44 text-xs font-semibold"
                        value={e.status}
                        onChange={async (ev) => {
                          await fetch("/api/admin/enquiries", {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ id: e.id, status: ev.target.value }),
                          });
                          loadEnquiries();
                        }}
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

        {tab === "gallery" && (
          <div className="space-y-8">
            <h2 className="font-display font-bold text-2xl text-[#123C32]">
              Gallery Media Management
            </h2>
            <form
              onSubmit={handleSaveGallery}
              className="rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-4"
            >
              {galMsg && (
                <p className="text-xs font-semibold text-[#087D58] bg-[#EAF0E9] p-3 rounded-lg">
                  {galMsg}
                </p>
              )}
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Title *"
                  className="field-control text-sm"
                  value={galTitle}
                  onChange={(e) => setGalTitle(e.target.value)}
                />
                <select
                  className="field-control text-sm"
                  value={galCat}
                  onChange={(e) => setGalCat(e.target.value)}
                >
                  {GALLERY_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Descriptive Caption *"
                  className="sm:col-span-2 field-control text-sm"
                  value={galCaption}
                  onChange={(e) => setGalCaption(e.target.value)}
                />
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm"
                  className="field-control text-xs py-2.5"
                  onChange={(e) => setGalFile(e.target.files?.[0] || null)}
                />
                <input
                  type="url"
                  placeholder="Or Hosted Media URL"
                  className="field-control text-sm"
                  value={galUrl}
                  onChange={(e) => setGalUrl(e.target.value)}
                />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={galPub}
                  onChange={(e) => setGalPub(e.target.checked)}
                  className="w-4 h-4 accent-[#087D58]"
                />
                <span>Publish immediately</span>
              </label>
              <button
                type="submit"
                className="min-h-[46px] px-6 py-2.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase"
              >
                Save Media Item
              </button>
            </form>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {galleryItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-white border border-[#123C32]/12 overflow-hidden p-4 space-y-2"
                >
                  <p className="text-[11px] font-bold uppercase text-[#087D58]">{item.category}</p>
                  <h3 className="font-bold text-sm text-[#123C32]">{item.title}</h3>
                  <p className="text-xs text-[#252B29]/75">{item.caption}</p>
                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch("/api/admin/gallery", {
                          method: "PATCH",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ id: item.id, isPublished: !item.isPublished }),
                        });
                        loadGallery();
                      }}
                      className={`px-3 py-1 rounded text-xs font-bold ${
                        item.isPublished
                          ? "bg-[#EAF0E9] text-[#087D58]"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.isPublished ? "Published" : "Unpublished"}
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(`/api/admin/gallery?id=${item.id}`, { method: "DELETE" });
                        loadGallery();
                      }}
                      className="px-3 py-1 rounded text-xs font-bold text-red-700 hover:bg-red-50"
                    >
                      Delete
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
