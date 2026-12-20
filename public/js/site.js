/**
 * Core navigation, mobile drawer (<dialog>), breadcrumbs back/share,
 * scroll progress bar, back-to-top button, and IntersectionObserver reveals.
 */
(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Scroll progress bar & header shadow & back-to-top visibility
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) {
      if (y > 24) {
        header.classList.add("bg-white/95", "shadow-[0_8px_30px_rgba(18,60,50,0.07)]");
        header.classList.remove("bg-white/80");
      } else {
        header.classList.add("bg-white/80");
        header.classList.remove("bg-white/95", "shadow-[0_8px_30px_rgba(18,60,50,0.07)]");
      }
    }
    if (progressBar && !reducedMotion) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
      progressBar.style.transform = "scaleX(" + pct + ")";
    }
    if (backToTopBtn) {
      if (y > 420) {
        backToTopBtn.classList.remove("opacity-0", "translate-y-4", "pointer-events-none");
        backToTopBtn.classList.add("opacity-100", "translate-y-0");
        backToTopBtn.setAttribute("aria-hidden", "false");
        backToTopBtn.setAttribute("tabindex", "0");
      } else {
        backToTopBtn.classList.add("opacity-0", "translate-y-4", "pointer-events-none");
        backToTopBtn.classList.remove("opacity-100", "translate-y-0");
        backToTopBtn.setAttribute("aria-hidden", "true");
        backToTopBtn.setAttribute("tabindex", "-1");
      }
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
      const main = document.getElementById("main-content");
      if (main) main.focus({ preventScroll: true });
    });
  }

  // 2. Mobile <dialog> Navigation Drawer
  const drawer = document.getElementById("mobile-nav-drawer");
  const openBtn = document.getElementById("drawer-open-btn");
  const closeBtn = document.getElementById("drawer-close-btn");

  if (drawer && openBtn && closeBtn) {
    openBtn.addEventListener("click", function () {
      if (!drawer.open) {
        drawer.showModal();
        openBtn.setAttribute("aria-expanded", "true");
      }
    });
    closeBtn.addEventListener("click", function () {
      if (drawer.open) {
        drawer.close();
        openBtn.setAttribute("aria-expanded", "false");
      }
    });
    drawer.addEventListener("close", function () {
      openBtn.setAttribute("aria-expanded", "false");
    });
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer && drawer.open) {
        drawer.close();
      }
    });
  }

  // 3. Breadcrumb Intelligent Back Button & Share Button
  const backBtn = document.getElementById("breadcrumb-back-btn");
  if (backBtn) {
    backBtn.addEventListener("click", function () {
      const fallback = backBtn.getAttribute("data-fallback") || "/";
      try {
        const ref = document.referrer;
        const sameOrigin = ref && new URL(ref).origin === window.location.origin;
        if (sameOrigin && window.history.length > 1) {
          window.history.back();
          return;
        }
      } catch (e) {}
      window.location.href = fallback;
    });
  }

  const shareBtn = document.getElementById("breadcrumb-share-btn");
  if (shareBtn) {
    shareBtn.addEventListener("click", async function () {
      const label = shareBtn.querySelector("[data-share-label]");
      try {
        if (navigator.share) {
          await navigator.share({ title: document.title, url: window.location.href });
        } else if (navigator.clipboard) {
          await navigator.clipboard.writeText(window.location.href);
          if (label) {
            label.textContent = "Link Copied";
            setTimeout(function () {
              label.textContent = "Share";
            }, 2500);
          }
        }
      } catch (e) {}
    });
  }

  // 4. Subtle Scroll Reveal Animations via IntersectionObserver (with mobile visibility guarantee)
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length > 0) {
    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-revealed");
      });
    } else {
      function revealInView() {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        revealEls.forEach(function (el) {
          if (el.classList.contains("is-revealed")) return;
          const rect = el.getBoundingClientRect();
          if (rect.top <= vh + 140) {
            el.classList.add("is-revealed");
          }
        });
      }
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "140px 0px 140px 0px" }
      );
      revealEls.forEach(function (el) {
        obs.observe(el);
      });
      revealInView();
      window.addEventListener("scroll", revealInView, { passive: true });
      setTimeout(function () {
        revealEls.forEach(function (el) {
          el.classList.add("is-revealed");
        });
      }, 900);
    }
  }
})();
