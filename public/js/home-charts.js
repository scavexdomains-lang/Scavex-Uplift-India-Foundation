/**
 * Interactive widgets for Home, About, and Charity Services HTML pages:
 * - 7-Objective Tab Explorer
 * - 7-Pillar SVG Synergy Wheel
 * - 4-Clause Charter Activities Matrix (with View All toggle)
 * - 7-Domain Development Explorer
 * - Switchable Mandate Scope Chart (Bars / Ring / Accessible Table)
 * - Donor Funding Accelerator Widget
 * - Charity Services Real-Time Search
 */
(function () {
  "use strict";

  // 1. Generic Accessible Tab Switchers (7 Objectives, 7 Development Domains)
  document.querySelectorAll("[data-tab-group]").forEach(function (group) {
    const tabs = Array.from(group.querySelectorAll("[data-tab-target]"));
    const panels = Array.from(group.querySelectorAll("[data-tab-panel]"));

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const targetId = tab.getAttribute("data-tab-target");
        tabs.forEach(function (t) {
          const active = t === tab;
          t.setAttribute("aria-selected", active ? "true" : "false");
          t.classList.toggle("is-active-tab", active);
        });
        panels.forEach(function (p) {
          const show = p.getAttribute("data-tab-panel") === targetId;
          p.hidden = !show;
        });
      });
    });
  });

  // 2. 4-Clause Charter Activities Matrix (Clause Tabs + View All Clauses)
  document.querySelectorAll("[data-charter-matrix]").forEach(function (matrix) {
    const clauseBtns = Array.from(matrix.querySelectorAll("[data-clause-btn]"));
    const clausePanels = Array.from(matrix.querySelectorAll("[data-clause-panel]"));
    const viewAllBtn = matrix.querySelector("[data-clause-all]");
    let showAll = false;
    let activeClause = "01";

    function render() {
      clauseBtns.forEach(function (btn) {
        const id = btn.getAttribute("data-clause-btn");
        const active = !showAll && id === activeClause;
        btn.setAttribute("aria-selected", active ? "true" : "false");
        btn.classList.toggle("is-active-clause", active);
      });
      clausePanels.forEach(function (panel) {
        const id = panel.getAttribute("data-clause-panel");
        panel.hidden = !(showAll || id === activeClause);
      });
      if (viewAllBtn) {
        viewAllBtn.setAttribute("aria-pressed", showAll ? "true" : "false");
        viewAllBtn.classList.toggle("is-view-all", showAll);
        const span = viewAllBtn.querySelector("[data-all-label]");
        if (span) span.textContent = showAll ? "Showing All 4 Clauses" : "View All Clauses";
      }
    }

    clauseBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        showAll = false;
        activeClause = btn.getAttribute("data-clause-btn") || "01";
        render();
      });
    });

    if (viewAllBtn) {
      viewAllBtn.addEventListener("click", function () {
        showAll = !showAll;
        render();
      });
    }
    render();
  });

  // 3. Interactive SVG 7-Pillar Synergy Wheel
  document.querySelectorAll("[data-synergy-wheel]").forEach(function (wheel) {
    const nodes = Array.from(wheel.querySelectorAll("[data-pillar-node]"));
    const pills = Array.from(wheel.querySelectorAll("[data-pillar-pill]"));
    const lines = Array.from(wheel.querySelectorAll("[data-pillar-line]"));
    const panels = Array.from(wheel.querySelectorAll("[data-pillar-panel]"));

    function selectPillar(num) {
      nodes.forEach(function (n) {
        const active = n.getAttribute("data-pillar-node") === num;
        const circle = n.querySelector("circle");
        const text = n.querySelector("text");
        if (circle) {
          circle.setAttribute("r", active ? "28" : "23");
          circle.setAttribute("fill", active ? "#123C32" : "#FFFFFF");
          circle.setAttribute("stroke", active ? "#C6A052" : "#087D58");
          circle.setAttribute("stroke-width", active ? "2.8" : "1.6");
        }
        if (text) {
          text.setAttribute("fill", active ? "#E9D8AE" : "#123C32");
        }
      });
      lines.forEach(function (l) {
        const active = l.getAttribute("data-pillar-line") === num;
        l.setAttribute("stroke", active ? "#087D58" : "#123C32");
        l.setAttribute("stroke-opacity", active ? "0.9" : "0.16");
        l.setAttribute("stroke-width", active ? "2.5" : "1.2");
      });
      pills.forEach(function (p) {
        const active = p.getAttribute("data-pillar-pill") === num;
        p.classList.toggle("bg-[#123C32]", active);
        p.classList.toggle("text-[#E9D8AE]", active);
        p.classList.toggle("bg-white", !active);
        p.classList.toggle("text-[#123C32]", !active);
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-pillar-panel") !== num;
      });
    }

    nodes.forEach(function (n) {
      const num = n.getAttribute("data-pillar-node");
      n.addEventListener("click", function () {
        if (num) selectPillar(num);
      });
      n.addEventListener("keydown", function (e) {
        if ((e.key === "Enter" || e.key === " ") && num) {
          e.preventDefault();
          selectPillar(num);
        }
      });
    });

    pills.forEach(function (p) {
      const num = p.getAttribute("data-pillar-pill");
      p.addEventListener("click", function () {
        if (num) selectPillar(num);
      });
    });

    selectPillar("01");
  });

  // 4. Switchable Mandate Scope Chart (Bars / Ring / Table + Detail Inspector)
  document.querySelectorAll("[data-mandate-chart]").forEach(function (chart) {
    const modeBtns = Array.from(chart.querySelectorAll("[data-chart-mode]"));
    const modeViews = Array.from(chart.querySelectorAll("[data-chart-view]"));
    const selectors = Array.from(chart.querySelectorAll("[data-cat-select]"));
    const details = Array.from(chart.querySelectorAll("[data-cat-detail]"));
    const ringCountEl = chart.querySelector("[data-ring-count]");
    const ringCatEl = chart.querySelector("[data-ring-cat]");

    function setMode(mode) {
      modeBtns.forEach(function (b) {
        const active = b.getAttribute("data-chart-mode") === mode;
        b.setAttribute("aria-pressed", active ? "true" : "false");
        b.classList.toggle("bg-[#123C32]", active);
        b.classList.toggle("text-white", active);
      });
      modeViews.forEach(function (v) {
        v.hidden = v.getAttribute("data-chart-view") !== mode;
      });
    }

    function selectCategory(catId) {
      selectors.forEach(function (s) {
        const active = s.getAttribute("data-cat-select") === catId;
        s.classList.toggle("is-selected-cat", active);
      });
      details.forEach(function (d) {
        const show = d.getAttribute("data-cat-detail") === catId;
        d.hidden = !show;
        if (show) {
          if (ringCountEl) ringCountEl.textContent = d.getAttribute("data-count") || "";
          if (ringCatEl) ringCatEl.textContent = "CATEGORY " + (d.getAttribute("data-number") || "");
        }
      });
    }

    modeBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        setMode(b.getAttribute("data-chart-mode") || "bar");
      });
    });

    selectors.forEach(function (s) {
      const catId = s.getAttribute("data-cat-select");
      s.addEventListener("click", function () {
        if (catId) selectCategory(catId);
      });
      s.addEventListener("mouseenter", function () {
        if (catId) selectCategory(catId);
      });
    });

    setMode("bar");
    selectCategory("education-skill-development");
  });

  // 5. Home Donor Funding Accelerator Widget
  const donorBox = document.getElementById("home-donor-showcase");
  if (donorBox) {
    let selectedAmt = 2500;
    const amtBtns = Array.from(donorBox.querySelectorAll("[data-quick-amt]"));
    const purposeSelect = document.getElementById("home-quick-purpose");
    const amtDisplay = donorBox.querySelector("[data-quick-amt-display]");
    const specimenAmt = donorBox.querySelector("[data-specimen-amt]");
    const specimenPurpose = donorBox.querySelector("[data-specimen-purpose]");
    const purposeDesc = donorBox.querySelector("[data-quick-purpose-desc]");
    const proceedLink = document.getElementById("home-quick-proceed");
    const proceedLabel = donorBox.querySelector("[data-quick-proceed-label]");

    function syncShowcase() {
      const formatted = "₹" + selectedAmt.toLocaleString("en-IN");
      if (amtDisplay) amtDisplay.textContent = formatted;
      if (specimenAmt) specimenAmt.textContent = formatted;
      if (proceedLabel) proceedLabel.textContent = "Proceed to Contribute " + formatted;
      amtBtns.forEach(function (b) {
        const val = Number(b.getAttribute("data-quick-amt"));
        const active = val === selectedAmt;
        b.setAttribute("aria-pressed", active ? "true" : "false");
        b.classList.toggle("bg-[#123C32]", active);
        b.classList.toggle("text-white", active);
        b.classList.toggle("bg-[#F8F7F2]", !active);
        b.classList.toggle("text-[#123C32]", !active);
      });
      if (purposeSelect) {
        const opt = purposeSelect.options[purposeSelect.selectedIndex];
        const title = purposeSelect.value;
        const desc = opt ? opt.getAttribute("data-desc") || "" : "";
        if (specimenPurpose) specimenPurpose.textContent = title;
        if (purposeDesc) purposeDesc.textContent = desc;
        if (proceedLink) {
          proceedLink.setAttribute(
            "href",
            "/funds-and-donations?purpose=" +
              encodeURIComponent(title) +
              "&amount=" +
              selectedAmt +
              "#donation-form"
          );
        }
      }
    }

    amtBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        selectedAmt = Number(b.getAttribute("data-quick-amt")) || 2500;
        syncShowcase();
      });
    });
    if (purposeSelect) {
      purposeSelect.addEventListener("change", syncShowcase);
    }
    syncShowcase();
  }

  // 6. Charity Services Real-Time Search
  const searchInput = document.getElementById("charity-directory-search");
  const clearBtn = document.getElementById("charity-search-clear");
  const statusEl = document.getElementById("charity-search-status");
  const resultsBox = document.getElementById("charity-search-results");
  const defaultStatus = statusEl ? statusEl.textContent : "";

  if (searchInput && resultsBox) {
    const rawCats = JSON.parse(resultsBox.getAttribute("data-categories-json") || "[]");

    function runSearch() {
      const q = searchInput.value.trim().toLowerCase();
      if (clearBtn) clearBtn.hidden = !q;
      if (!q) {
        resultsBox.hidden = true;
        resultsBox.innerHTML = "";
        if (statusEl) statusEl.textContent = defaultStatus;
        return;
      }

      const matches = [];
      rawCats.forEach(function (cat) {
        const catHit =
          cat.title.toLowerCase().includes(q) || cat.description.toLowerCase().includes(q);
        const subHits = cat.subcategories.filter(function (s) {
          return s.toLowerCase().includes(q);
        });
        if (catHit || subHits.length > 0) {
          matches.push({
            id: cat.id,
            number: cat.number,
            title: cat.title,
            subs: subHits.length > 0 ? subHits : cat.subcategories.slice(0, 3),
          });
        }
      });

      if (statusEl) {
        statusEl.textContent =
          matches.length + " matching categor" + (matches.length === 1 ? "y" : "ies");
      }

      resultsBox.hidden = false;
      if (matches.length === 0) {
        resultsBox.innerHTML =
          '<p class="text-sm text-[#252B29]/75 py-2">No initiatives matched your search. Try <em>education</em>, <em>yoga</em>, <em>farming</em>, <em>civic</em>, or <em>cricket</em>.</p>';
        return;
      }

      const list = document.createElement("ul");
      list.className = "grid sm:grid-cols-2 lg:grid-cols-3 gap-3";
      matches.forEach(function (m) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = "#" + m.id;
        a.className =
          "block p-3.5 rounded-xl bg-[#F8F7F2] hover:bg-[#EAF0E9] border border-[#123C32]/10 transition-colors";
        const top = document.createElement("div");
        top.className = "font-display font-bold text-sm text-[#123C32]";
        top.textContent = m.number + ". " + m.title + " →";
        const sub = document.createElement("p");
        sub.className = "text-xs text-[#252B29]/75 mt-1 truncate";
        sub.textContent = m.subs.join(" • ");
        a.appendChild(top);
        a.appendChild(sub);
        li.appendChild(a);
        list.appendChild(li);
      });
      resultsBox.innerHTML = "";
      resultsBox.appendChild(list);
    }

    searchInput.addEventListener("input", runSearch);
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        searchInput.value = "";
        runSearch();
        searchInput.focus();
      });
    }
  }
})();
