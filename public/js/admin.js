/**
 * Internal Administrative Portal (/admin) — JWT Session, Overview, Donations, Volunteers, Enquiries, Gallery.
 */
(function () {
  "use strict";

  const authGate = document.getElementById("admin-login-screen");
  const dashboard = document.getElementById("admin-dashboard-screen");
  const loginForm = document.getElementById("admin-login-form");
  const loginErr = document.getElementById("admin-login-error");
  const adminEmailEl = document.getElementById("admin-user-email");
  const logoutBtn = document.getElementById("admin-logout-btn");

  const tabBtns = Array.from(document.querySelectorAll("[data-admin-tab]"));
  const tabPanels = Array.from(document.querySelectorAll("[data-admin-panel]"));

  function showDashboard(email) {
    authGate.hidden = true;
    dashboard.hidden = false;
    if (adminEmailEl) adminEmailEl.textContent = email || "";
    loadOverview();
  }

  function showLogin() {
    dashboard.hidden = true;
    authGate.hidden = false;
  }

  function switchTab(tabId) {
    tabBtns.forEach(function (b) {
      const active = b.getAttribute("data-admin-tab") === tabId;
      b.classList.toggle("bg-[#123C32]", active);
      b.classList.toggle("text-white", active);
      b.classList.toggle("bg-white", !active);
      b.classList.toggle("text-[#123C32]", !active);
    });
    tabPanels.forEach(function (p) {
      p.hidden = p.getAttribute("data-admin-panel") !== tabId;
    });
    if (tabId === "overview") loadOverview();
    if (tabId === "donations") loadDonations();
    if (tabId === "volunteers") loadVolunteers();
    if (tabId === "enquiries") loadEnquiries();
    if (tabId === "gallery") loadGallery();
  }

  async function loadOverview() {
    const res = await fetch("/api/admin/overview");
    if (!res.ok) return;
    const d = await res.json();
    document.getElementById("ov-total-inr").textContent =
      "₹" + ((d.totalSuccessfulPaise || 0) / 100).toLocaleString("en-IN");
    document.getElementById("ov-paid-count").textContent =
      (d.successfulDonationsCount || 0) + " verified paid records";
    document.getElementById("ov-pending").textContent = String(d.pendingDonationsCount || 0);
    document.getElementById("ov-volunteers").textContent = String(
      d.volunteerApplicationsCount || 0
    );
    document.getElementById("ov-enquiries").textContent = String(d.enquiriesCount || 0);
    document.getElementById("ov-gallery").textContent = String(d.publishedGalleryCount || 0);

    const recentBody = document.getElementById("ov-recent-donations");
    recentBody.innerHTML = "";
    if (!d.recentDonations || d.recentDonations.length === 0) {
      recentBody.innerHTML =
        '<tr><td colspan="4" class="py-4 text-[#252B29]/65">No donation transactions recorded yet.</td></tr>';
    } else {
      d.recentDonations.forEach(function (row) {
        const tr = document.createElement("tr");
        tr.className = "border-b border-[#123C32]/10";
        tr.innerHTML =
          '<td class="py-2 pr-3 font-mono"></td><td class="py-2 pr-3"></td><td class="py-2 pr-3 font-semibold"></td><td class="py-2 uppercase font-bold"></td>';
        tr.children[0].textContent = row.donationRef;
        tr.children[1].textContent = row.fullName;
        tr.children[2].textContent = "₹" + (row.amountPaise / 100).toLocaleString("en-IN");
        tr.children[3].textContent = row.status;
        recentBody.appendChild(tr);
      });
    }

    const auditList = document.getElementById("ov-audit-logs");
    auditList.innerHTML = "";
    if (!d.auditLogs || d.auditLogs.length === 0) {
      auditList.innerHTML = '<li class="text-sm text-[#252B29]/65">No audit entries yet.</li>';
    } else {
      d.auditLogs.forEach(function (log) {
        const li = document.createElement("li");
        li.className = "p-2.5 rounded-lg bg-[#F8F7F2] border border-[#123C32]/10";
        li.innerHTML =
          '<div class="flex justify-between font-semibold text-[#123C32]"><span></span><span class="font-mono text-[11px] text-[#252B29]/60"></span></div><p class="text-[#252B29]/75 mt-0.5"></p>';
        li.querySelector("span:first-child").textContent = log.action;
        li.querySelector("span:last-child").textContent = new Date(log.createdAt).toLocaleString(
          "en-IN"
        );
        li.querySelector("p").textContent =
          "Actor: " +
          log.actor +
          " • Target: " +
          log.entityType +
          "/" +
          log.entityId +
          (log.details ? " — " + log.details : "");
        auditList.appendChild(li);
      });
    }
  }

  async function loadDonations() {
    const params = new URLSearchParams();
    const s = document.getElementById("don-filter-search").value.trim();
    const st = document.getElementById("don-filter-status").value;
    const pu = document.getElementById("don-filter-purpose").value;
    const fd = document.getElementById("don-filter-from").value;
    const td = document.getElementById("don-filter-to").value;
    if (s) params.set("search", s);
    if (st !== "all") params.set("status", st);
    if (pu !== "all") params.set("purpose", pu);
    if (fd) params.set("fromDate", fd);
    if (td) params.set("toDate", td);

    document
      .getElementById("don-export-csv")
      .setAttribute("href", "/api/admin/donations/export?" + params.toString());

    const res = await fetch("/api/admin/donations?" + params.toString());
    if (!res.ok) return;
    const data = await res.json();
    document.getElementById("don-filtered-total").textContent =
      "₹" + ((data.totalPaidPaise || 0) / 100).toLocaleString("en-IN");

    const tbody = document.getElementById("don-table-body");
    tbody.innerHTML = "";
    if (!data.donations || data.donations.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="7" class="p-8 text-center text-[#252B29]/65">No matching donation records found.</td></tr>';
      return;
    }

    data.donations.forEach(function (d) {
      const tr = document.createElement("tr");
      tr.className = "border-b border-[#123C32]/10 align-top";
      const pdfCell =
        d.status === "paid" && d.receiptNumber
          ? '<a href="/api/donations/receipt?ref=' +
            encodeURIComponent(d.donationRef) +
            '" class="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#123C32] text-white text-xs font-semibold hover:bg-[#087D58]">PDF</a>'
          : '<span class="text-xs text-[#252B29]/50">Not issued</span>';
      tr.innerHTML =
        '<td class="p-3.5 font-mono text-xs space-y-1"><div class="font-bold text-[#123C32]"></div><div class="text-[#087D58]"></div></td>' +
        '<td class="p-3.5 text-xs space-y-0.5"><div class="font-bold text-[#123C32]"></div><div></div><div></div></td>' +
        '<td class="p-3.5 text-xs"></td>' +
        '<td class="p-3.5 font-bold text-[#123C32]"></td>' +
        '<td class="p-3.5 font-mono text-[11px]"></td>' +
        '<td class="p-3.5 uppercase font-bold text-xs"></td>' +
        '<td class="p-3.5">' +
        pdfCell +
        "</td>";
      tr.children[0].children[0].textContent = d.donationRef;
      tr.children[0].children[1].textContent = d.receiptNumber || "";
      tr.children[1].children[0].textContent = d.fullName + (d.isAnonymous ? " (Anon)" : "");
      tr.children[1].children[1].textContent = d.email;
      tr.children[1].children[2].textContent = d.mobile;
      tr.children[2].textContent = d.purpose;
      tr.children[3].textContent = "₹" + (d.amountPaise / 100).toLocaleString("en-IN");
      tr.children[4].textContent =
        "Order: " + d.razorpayOrderId + (d.razorpayPaymentId ? " | Pay: " + d.razorpayPaymentId : "");
      tr.children[5].textContent = d.status;
      tbody.appendChild(tr);
    });
  }

  async function loadVolunteers() {
    const params = new URLSearchParams();
    const s = document.getElementById("vol-filter-search").value.trim();
    const st = document.getElementById("vol-filter-status").value;
    if (s) params.set("search", s);
    if (st !== "all") params.set("status", st);
    const res = await fetch("/api/admin/volunteers?" + params.toString());
    if (!res.ok) return;
    const data = await res.json();
    const container = document.getElementById("vol-list");
    container.innerHTML = "";
    if (!data.volunteers || data.volunteers.length === 0) {
      container.innerHTML =
        '<p class="p-8 rounded-xl bg-white text-center text-sm text-[#252B29]/65">No volunteer applications recorded.</p>';
      return;
    }
    data.volunteers.forEach(function (v) {
      const card = document.createElement("article");
      card.className = "rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-3";
      card.innerHTML =
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div><span class="font-mono text-xs font-bold text-[#087D58]"></span><h2 class="font-display font-bold text-lg text-[#123C32]"></h2><p class="text-xs text-[#252B29]/70"></p></div><select class="field-control sm:w-48 text-xs font-semibold"><option value="Pending Review">Pending Review</option><option value="Under Review">Under Review</option><option value="Shortlisted">Shortlisted</option><option value="Archived">Archived</option></select></div><p class="text-xs text-[#252B29]/85 bg-[#F8F7F2] p-4 rounded-lg"></p>';
      card.querySelector("span").textContent = v.applicationRef;
      card.querySelector("h2").textContent = v.fullName + " — " + v.participationType;
      card.querySelector("p").textContent =
        v.email + " • " + v.mobile + " • " + v.city + ", " + v.state + " • " + v.areaOfInterest;
      card.querySelector("article > p").textContent =
        v.occupation + " (" + v.availability + "): " + v.skillsExperience + " — " + v.introduction;
      const sel = card.querySelector("select");
      sel.value = v.status;
      sel.addEventListener("change", async function () {
        await fetch("/api/admin/volunteers", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: v.id, status: sel.value }),
        });
      });
      container.appendChild(card);
    });
  }

  async function loadEnquiries() {
    const params = new URLSearchParams();
    const cat = document.getElementById("enq-filter-cat").value;
    const st = document.getElementById("enq-filter-status").value;
    if (cat !== "all") params.set("category", cat);
    if (st !== "all") params.set("status", st);
    const res = await fetch("/api/admin/enquiries?" + params.toString());
    if (!res.ok) return;
    const data = await res.json();
    const container = document.getElementById("enq-list");
    container.innerHTML = "";
    if (!data.enquiries || data.enquiries.length === 0) {
      container.innerHTML =
        '<p class="p-8 rounded-xl bg-white text-center text-sm text-[#252B29]/65">No contact enquiries recorded.</p>';
      return;
    }
    data.enquiries.forEach(function (e) {
      const card = document.createElement("article");
      card.className = "rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-3";
      card.innerHTML =
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div><span class="font-mono text-xs font-bold text-[#087D58]"></span><h2 class="font-display font-bold text-lg text-[#123C32]"></h2><p class="text-xs text-[#252B29]/70"></p></div><select class="field-control sm:w-44 text-xs font-semibold"><option value="Open">Open</option><option value="In Progress">In Progress</option><option value="Resolved">Resolved</option><option value="Archived">Archived</option></select></div><p class="text-sm text-[#252B29]/85 bg-[#F8F7F2] p-4 rounded-lg"></p>';
      card.querySelector("span").textContent = e.enquiryRef + " • " + e.category;
      card.querySelector("h2").textContent = e.subject;
      card.querySelector("p").textContent = "From: " + e.fullName + " (" + e.email + ", " + e.mobile + ")";
      card.querySelector("article > p").textContent = e.message;
      const sel = card.querySelector("select");
      sel.value = e.status;
      sel.addEventListener("change", async function () {
        await fetch("/api/admin/enquiries", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: e.id, status: sel.value }),
        });
      });
      container.appendChild(card);
    });
  }

  async function loadGallery() {
    const res = await fetch("/api/admin/gallery");
    if (!res.ok) return;
    const data = await res.json();
    const grid = document.getElementById("adm-gal-grid");
    grid.innerHTML = "";
    (data.items || []).forEach(function (item) {
      const div = document.createElement("div");
      div.className = "rounded-xl bg-white border border-[#123C32]/12 overflow-hidden p-4 space-y-2";
      div.innerHTML =
        '<p class="text-[11px] font-bold uppercase text-[#087D58]"></p><h3 class="font-bold text-sm text-[#123C32]"></h3><p class="text-xs text-[#252B29]/75"></p><div class="flex justify-between pt-2"><button type="button" data-toggle class="px-3 py-1 rounded text-xs font-bold"></button><button type="button" data-del class="px-3 py-1 rounded text-xs font-bold text-red-700 hover:bg-red-50">Delete</button></div>';
      div.children[0].textContent = item.category;
      div.children[1].textContent = item.title;
      div.children[2].textContent = item.caption;
      const toggle = div.querySelector("[data-toggle]");
      toggle.textContent = item.isPublished ? "Published" : "Unpublished";
      toggle.className += item.isPublished
        ? " bg-[#EAF0E9] text-[#087D58]"
        : " bg-amber-100 text-amber-800";
      toggle.addEventListener("click", async function () {
        await fetch("/api/admin/gallery", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: item.id, isPublished: !item.isPublished }),
        });
        loadGallery();
      });
      div.querySelector("[data-del]").addEventListener("click", async function () {
        await fetch("/api/admin/gallery?id=" + item.id, { method: "DELETE" });
        loadGallery();
      });
      grid.appendChild(div);
    });
  }

  tabBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      switchTab(b.getAttribute("data-admin-tab"));
    });
  });

  ["don-filter-search", "don-filter-status", "don-filter-purpose", "don-filter-from", "don-filter-to"].forEach(
    function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", loadDonations);
    }
  );
  ["vol-filter-search", "vol-filter-status"].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", loadVolunteers);
  });
  ["enq-filter-cat", "enq-filter-status"].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", loadEnquiries);
  });

  const galForm = document.getElementById("adm-gal-form");
  if (galForm) {
    galForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const fd = new FormData();
      fd.append("title", document.getElementById("gal-title").value.trim());
      fd.append("category", document.getElementById("gal-cat").value);
      fd.append("caption", document.getElementById("gal-caption").value.trim());
      fd.append("isPublished", String(document.getElementById("gal-pub").checked));
      const f = document.getElementById("gal-file").files[0];
      const u = document.getElementById("gal-url").value.trim();
      if (f) fd.append("file", f);
      else if (u) fd.append("mediaUrl", u);
      const res = await fetch("/api/admin/gallery", { method: "POST", body: fd });
      const msg = document.getElementById("gal-status-msg");
      msg.hidden = false;
      msg.textContent = res.ok ? "Gallery item saved successfully." : "Unable to save gallery item.";
      if (res.ok) {
        galForm.reset();
        loadGallery();
      }
    });
  }

  loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    loginErr.hidden = true;
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: document.getElementById("admin-email").value.trim(),
        password: document.getElementById("admin-password").value,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      loginErr.textContent = data.error || "Invalid credentials.";
      loginErr.hidden = false;
    } else {
      document.getElementById("admin-password").value = "";
      showDashboard(data.email);
    }
  });

  logoutBtn.addEventListener("click", async function () {
    await fetch("/api/admin/auth", { method: "DELETE" });
    showLogin();
  });

  fetch("/api/admin/auth")
    .then(function (r) {
      return r.ok ? r.json() : null;
    })
    .then(function (data) {
      if (data && data.authenticated) showDashboard(data.user && data.user.email);
      else showLogin();
    })
    .catch(showLogin);
})();
