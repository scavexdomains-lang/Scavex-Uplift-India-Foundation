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

  // 2. 4-Clause Charter Activities Matrix (Clause Tabs + Step Prev/Next + View All Clauses)
  document.querySelectorAll("[data-charter-matrix]").forEach(function (matrix) {
    const clauseBtns = Array.from(matrix.querySelectorAll("[data-clause-btn]"));
    const clausePanels = Array.from(matrix.querySelectorAll("[data-clause-panel]"));
    const viewAllBtn = matrix.querySelector("[data-clause-all]");
    const statusReadout = matrix.querySelector("[data-clause-status]");
    const clauseOrder = ["01", "02", "03", "04"];
    let showAll = false;
    let activeClause = "01";

    function flashEl(el) {
      el.classList.remove("is-flash-highlight");
      void el.offsetWidth;
      el.classList.add("is-flash-highlight");
    }

    function render(userTriggered) {
      clauseBtns.forEach(function (btn) {
        const id = btn.getAttribute("data-clause-btn");
        const active = !showAll && id === activeClause;
        btn.setAttribute("aria-selected", active ? "true" : "false");
        btn.classList.toggle("is-active-clause", active);
      });
      clausePanels.forEach(function (panel) {
        const id = panel.getAttribute("data-clause-panel");
        const visible = showAll || id === activeClause;
        panel.hidden = !visible;
        if (visible && userTriggered && !showAll && id === activeClause) {
          flashEl(panel);
          if (window.innerWidth < 1024) {
            const rect = panel.getBoundingClientRect();
            if (rect.top > window.innerHeight * 0.7 || rect.top < 75) {
              panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
          }
        }
      });
      if (statusReadout) {
        statusReadout.textContent = showAll
          ? "Showing All 4 Charter Clauses"
          : "Active: Charter Clause " + activeClause + " of 04";
      }
      if (viewAllBtn) {
        viewAllBtn.setAttribute("aria-pressed", showAll ? "true" : "false");
        viewAllBtn.classList.toggle("is-view-all", showAll);
        const span = viewAllBtn.querySelector("[data-all-label]");
        if (span) span.textContent = showAll ? "Show Single Clause View" : "View All 4 Clauses";
      }
    }

    clauseBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        showAll = false;
        activeClause = btn.getAttribute("data-clause-btn") || "01";
        render(true);
      });
    });

    matrix.querySelectorAll("[data-clause-step]").forEach(function (stepBtn) {
      stepBtn.addEventListener("click", function () {
        const dir = stepBtn.getAttribute("data-clause-step");
        const idx = clauseOrder.indexOf(activeClause);
        const nextIdx = dir === "prev" ? (idx + 3) % 4 : (idx + 1) % 4;
        showAll = false;
        activeClause = clauseOrder[nextIdx];
        render(true);
        const topPanel = clausePanels.find(function (p) {
          return p.getAttribute("data-clause-panel") === activeClause;
        });
        if (topPanel) {
          topPanel.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    if (viewAllBtn) {
      viewAllBtn.addEventListener("click", function () {
        showAll = !showAll;
        render(true);
      });
    }
    render(false);
  });

  // 3. Interactive 7-Pillar Synergy Wheel + Sticky Desktop Showcase + Inline Mobile Accordion
  document.querySelectorAll("[data-synergy-wheel]").forEach(function (wheel) {
    const nodes = Array.from(wheel.querySelectorAll("[data-pillar-node]"));
    const pills = Array.from(wheel.querySelectorAll("[data-pillar-pill]"));
    const inlines = Array.from(wheel.querySelectorAll("[data-pillar-inline]"));
    const lines = Array.from(wheel.querySelectorAll("[data-pillar-line]"));
    const panels = Array.from(wheel.querySelectorAll("[data-pillar-panel]"));
    const pillarOrder = ["01", "02", "03", "04", "05", "06", "07"];
    let currentPillar = "01";

    function selectPillar(num, userTriggered) {
      currentPillar = num;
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
        p.setAttribute("aria-expanded", active ? "true" : "false");
        p.classList.toggle("bg-[#123C32]", active);
        p.classList.toggle("text-white", active);
        p.classList.toggle("border-[#C6A052]", active);
        p.classList.toggle("shadow-sm", active);
        p.classList.toggle("bg-white", !active);
        p.classList.toggle("text-[#123C32]", !active);
        const badge = p.querySelector("[data-pillar-active-badge]");
        if (badge) badge.textContent = active ? "Viewing" : "Inspect";
        const arrow = p.querySelector("[data-pillar-chevron]");
        if (arrow) arrow.textContent = active ? "▾" : "▸";
      });
      // Mobile inline accordion drawers: expand right inside clicked heading
      inlines.forEach(function (box) {
        const active = box.getAttribute("data-pillar-inline") === num;
        box.hidden = !active;
        if (active && userTriggered) {
          box.classList.remove("is-flash-highlight");
          void box.offsetWidth;
          box.classList.add("is-flash-highlight");
        }
      });
      // Desktop sticky preview panel: updates right at eye level
      panels.forEach(function (panel) {
        const active = panel.getAttribute("data-pillar-panel") === num;
        panel.hidden = !active;
        if (active && userTriggered) {
          panel.classList.remove("is-flash-highlight");
          void panel.offsetWidth;
          panel.classList.add("is-flash-highlight");
        }
      });
    }

    nodes.forEach(function (n) {
      const num = n.getAttribute("data-pillar-node");
      n.addEventListener("click", function () {
        if (num) {
          selectPillar(num, true);
          if (window.innerWidth < 1024) {
            const targetPill = pills.find(function (p) {
              return p.getAttribute("data-pillar-pill") === num;
            });
            if (targetPill) targetPill.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      });
      n.addEventListener("keydown", function (e) {
        if ((e.key === "Enter" || e.key === " ") && num) {
          e.preventDefault();
          selectPillar(num, true);
        }
      });
    });

    pills.forEach(function (p) {
      const num = p.getAttribute("data-pillar-pill");
      p.addEventListener("click", function () {
        if (num) selectPillar(num, true);
      });
    });

    wheel.querySelectorAll("[data-pillar-step]").forEach(function (stepBtn) {
      stepBtn.addEventListener("click", function () {
        const dir = stepBtn.getAttribute("data-pillar-step");
        const idx = pillarOrder.indexOf(currentPillar);
        const nextIdx = dir === "prev" ? (idx + 6) % 7 : (idx + 1) % 7;
        selectPillar(pillarOrder[nextIdx], true);
      });
    });

    selectPillar("01", false);
  });

  // 4. Switchable Mandate Scope Chart (Bars / Ring / Table + Sticky/Responsive Inspector)
  document.querySelectorAll("[data-mandate-chart]").forEach(function (chart) {
    const modeBtns = Array.from(chart.querySelectorAll("[data-chart-mode]"));
    const modeViews = Array.from(chart.querySelectorAll("[data-chart-view]"));
    const selectors = Array.from(chart.querySelectorAll("[data-cat-select]"));
    const details = Array.from(chart.querySelectorAll("[data-cat-detail]"));
    const inspectorWrap = chart.querySelector("[data-cat-inspector-wrap]");
    const ringCountEl = chart.querySelector("[data-ring-count]");
    const ringCatEl = chart.querySelector("[data-ring-cat]");
    const catIds = details.map(function (d) {
      return d.getAttribute("data-cat-detail");
    });
    let currentCat = catIds[0] || "education-skill-development";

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

    function selectCategory(catId, fromClick) {
      currentCat = catId;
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
          if (fromClick) {
            d.classList.remove("is-flash-highlight");
            void d.offsetWidth;
            d.classList.add("is-flash-highlight");
          }
        }
      });
      if (fromClick && inspectorWrap && window.innerWidth < 1024) {
        inspectorWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }

    modeBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        setMode(b.getAttribute("data-chart-mode") || "bar");
      });
    });

    selectors.forEach(function (s) {
      const catId = s.getAttribute("data-cat-select");
      s.addEventListener("click", function () {
        if (catId) selectCategory(catId, true);
      });
      s.addEventListener("mouseenter", function () {
        if (catId) selectCategory(catId, false);
      });
    });

    chart.querySelectorAll("[data-cat-step]").forEach(function (stepBtn) {
      stepBtn.addEventListener("click", function () {
        const dir = stepBtn.getAttribute("data-cat-step");
        const idx = catIds.indexOf(currentCat);
        const len = catIds.length || 1;
        const nextIdx = dir === "prev" ? (idx - 1 + len) % len : (idx + 1) % len;
        selectCategory(catIds[nextIdx], true);
      });
    });

    setMode("bar");
    selectCategory(currentCat, false);
  });

  // 4b. About Page Expand / Collapse All Pillar Dossiers
  const pillarAccordionRoot = document.getElementById("pillars-accordion-list");
  if (pillarAccordionRoot) {
    const expandAll = document.getElementById("pillars-expand-all");
    const collapseAll = document.getElementById("pillars-collapse-all");
    if (expandAll) {
      expandAll.addEventListener("click", function () {
        pillarAccordionRoot.querySelectorAll("details").forEach(function (d) {
          d.open = true;
        });
      });
    }
    if (collapseAll) {
      collapseAll.addEventListener("click", function () {
        pillarAccordionRoot.querySelectorAll("details").forEach(function (d, i) {
          d.open = i === 0;
        });
      });
    }
  }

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
        sub.className = "text-xs text-[#252B29]/75 mt-1 leading-relaxed";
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

  // 7. Highlighted 87-Objective Directory Filter (Home Page)
  document.querySelectorAll("[data-all87-explorer]").forEach(function (explorer) {
    const filterBtns = Array.from(explorer.querySelectorAll("[data-87-filter]"));
    const cardsWrapGroups = Array.from(explorer.querySelectorAll("[data-87-group]"));
    const searchField = explorer.querySelector("[data-87-search]");
    const countBadge = explorer.querySelector("[data-87-count]");
    const emptyBox = explorer.querySelector("[data-87-empty]");
    let activeCat = "all";

    function apply87Filter() {
      const q = searchField ? searchField.value.trim().toLowerCase() : "";
      let visibleObjectives = 0;

      cardsWrapGroups.forEach(function (group) {
        const groupCat = group.getAttribute("data-87-group");
        const catMatches = activeCat === "all" || activeCat === groupCat;
        const items = Array.from(group.querySelectorAll("[data-87-item]"));
        let groupVisibleCount = 0;

        items.forEach(function (item) {
          const text = (item.getAttribute("data-87-title") || "").toLowerCase();
          const show = catMatches && (!q || text.includes(q));
          item.hidden = !show;
          if (show) {
            groupVisibleCount++;
            visibleObjectives++;
          }
        });

        group.hidden = groupVisibleCount === 0;
      });

      filterBtns.forEach(function (btn) {
        const val = btn.getAttribute("data-87-filter");
        const active = val === activeCat;
        btn.setAttribute("aria-pressed", active ? "true" : "false");
        btn.classList.toggle("is-active-87-filter", active);
      });

      if (countBadge) {
        countBadge.textContent = "Showing " + visibleObjectives + " of 87 Highlighted Objectives";
      }
      if (emptyBox) {
        emptyBox.hidden = visibleObjectives > 0;
      }
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-87-filter") || "all";
        apply87Filter();
      });
    });

    if (searchField) {
      searchField.addEventListener("input", apply87Filter);
    }

    apply87Filter();
  });
})();
