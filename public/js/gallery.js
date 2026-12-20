/**
 * Gallery Masonry Grid, Category Filtering, Dynamic DB Hydration & Native <dialog> Lightbox.
 */
(function () {
  "use strict";

  const grid = document.getElementById("gallery-masonry-grid");
  const emptyState = document.getElementById("gallery-empty-state");
  const filterBtns = Array.from(document.querySelectorAll("[data-gal-cat]"));
  const dialog = document.getElementById("gallery-lightbox");
  const lbTitle = document.getElementById("lightbox-title");
  const lbCat = document.getElementById("lightbox-category");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");

  if (!grid || !dialog) return;

  let currentCategory = "All";
  let visibleCards = [];
  let activeIndex = null;

  function applyFilter(cat) {
    currentCategory = cat;
    filterBtns.forEach(function (btn) {
      const active = btn.getAttribute("data-gal-cat") === cat;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("bg-[#123C32]", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("bg-[#F8F7F2]", !active);
      btn.classList.toggle("text-[#123C32]", !active);
    });

    const allCards = Array.from(grid.querySelectorAll("[data-gal-item]"));
    visibleCards = [];
    allCards.forEach(function (card) {
      const itemCat = card.getAttribute("data-category");
      const show = cat === "All" || itemCat === cat;
      card.hidden = !show;
      if (show) visibleCards.push(card);
    });

    if (emptyState) {
      emptyState.hidden = visibleCards.length > 0;
    }
  }

  function renderLightbox(idx) {
    if (visibleCards.length === 0) return;
    activeIndex = (idx + visibleCards.length) % visibleCards.length;
    const card = visibleCards[activeIndex];
    lbTitle.textContent = card.getAttribute("data-title") || "";
    lbCat.textContent = card.getAttribute("data-category") || "";
    lbImg.src = card.getAttribute("data-src") || "";
    lbImg.alt = card.getAttribute("data-title") || "";
    lbCaption.textContent = card.getAttribute("data-caption") || "";
    lbCounter.textContent = activeIndex + 1 + " / " + visibleCards.length;
  }

  function bindCardTriggers() {
    grid.querySelectorAll("[data-open-lightbox]").forEach(function (btn) {
      if (btn.getAttribute("data-bound")) return;
      btn.setAttribute("data-bound", "1");
      btn.addEventListener("click", function () {
        const card = btn.closest("[data-gal-item]");
        const idx = visibleCards.indexOf(card);
        if (idx >= 0) {
          renderLightbox(idx);
          if (!dialog.open) dialog.showModal();
        }
      });
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-gal-cat") || "All");
    });
  });

  lbClose.addEventListener("click", function () {
    if (dialog.open) dialog.close();
  });
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog && dialog.open) dialog.close();
  });
  lbPrev.addEventListener("click", function () {
    if (activeIndex !== null) renderLightbox(activeIndex - 1);
  });
  lbNext.addEventListener("click", function () {
    if (activeIndex !== null) renderLightbox(activeIndex + 1);
  });
  window.addEventListener("keydown", function (e) {
    if (!dialog.open || activeIndex === null) return;
    if (e.key === "ArrowLeft") renderLightbox(activeIndex - 1);
    if (e.key === "ArrowRight") renderLightbox(activeIndex + 1);
  });

  bindCardTriggers();
  applyFilter("All");

  // Hydrate admin-published gallery items dynamically from /api/gallery
  fetch("/api/gallery")
    .then(function (r) {
      return r.ok ? r.json() : null;
    })
    .then(function (data) {
      if (!data || !data.items || data.items.length === 0) return;
      data.items
        .slice()
        .reverse()
        .forEach(function (item) {
          const fig = document.createElement("figure");
          fig.className =
            "break-inside-avoid rounded-2xl overflow-hidden bg-white border border-[#123C32]/12 shadow-sm hover:shadow-md transition-shadow group";
          fig.setAttribute("data-gal-item", "1");
          fig.setAttribute("data-category", item.category);
          fig.setAttribute("data-title", item.title);
          fig.setAttribute("data-caption", item.caption);
          fig.setAttribute("data-src", item.mediaUrl);

          const mediaHtml =
            item.mediaType === "video"
              ? '<video src="' +
                item.mediaUrl +
                '" controls preload="metadata" class="w-full h-[260px] object-cover"></video>'
              : '<button type="button" data-open-lightbox class="block w-full text-left relative overflow-hidden cursor-zoom-in"><img src="' +
                item.mediaUrl +
                '" alt="' +
                item.title +
                '" loading="lazy" class="w-full h-[260px] object-cover group-hover:scale-[1.03] transition-transform duration-500" /></button>';

          fig.innerHTML =
            '<div class="relative bg-[#123C32]">' +
            mediaHtml +
            '<span class="absolute bottom-3 left-3 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ' +
            (item.isRepresentative
              ? "bg-[#123C32]/85 text-[#E9D8AE]"
              : "bg-[#087D58] text-white") +
            '">' +
            (item.isRepresentative ? "Representative Thematic Visual" : "Foundation Archive") +
            "</span></div>" +
            '<figcaption class="p-5 space-y-1.5">' +
            '<p class="text-[11px] font-bold uppercase tracking-wider text-[#087D58]"></p>' +
            '<h3 class="font-display font-bold text-lg text-[#123C32]"></h3>' +
            '<p class="text-xs sm:text-sm text-[#252B29]/80 leading-relaxed"></p>' +
            "</figcaption>";
          const cap = fig.querySelector("figcaption");
          cap.children[0].textContent = item.category;
          cap.children[1].textContent = item.title;
          cap.children[2].textContent = item.caption;
          grid.prepend(fig);
        });
      bindCardTriggers();
      applyFilter(currentCategory);
    })
    .catch(function () {});
})();
