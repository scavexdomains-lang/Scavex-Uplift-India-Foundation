/**
 * 3-Step Donation Wizard + Razorpay Checkout + Server Verification + Official PDF Receipt Download.
 */
(function () {
  "use strict";

  const root = document.getElementById("donation-wizard-root");
  if (!root) return;

  let currentStep = 1;
  let selectedPreset = 1000;
  let customAmount = "1000";
  let selectedPurpose = "General Foundation Support";

  const stepEls = {
    1: document.getElementById("don-step-1"),
    2: document.getElementById("don-step-2"),
    3: document.getElementById("don-step-3"),
  };
  const stepIndicators = Array.from(document.querySelectorAll("[data-step-badge]"));
  const alertBox = document.getElementById("don-alert");
  const alertText = document.getElementById("don-alert-text");

  const purposeSelect = document.getElementById("donation-purpose");
  const customAmountInput = document.getElementById("custom-donation-amount");
  const presetBtns = Array.from(document.querySelectorAll("[data-don-preset]"));
  const customBtn = document.getElementById("don-custom-btn");
  const summaryAmtEl = document.getElementById("don-summary-amt");
  const summaryPurposeEl = document.getElementById("don-summary-purpose");
  const payBtnAmtEl = document.getElementById("don-pay-btn-amt");
  const formEl = document.getElementById("donation-wizard-form");
  const paySubmitBtn = document.getElementById("don-submit-btn");
  const successSection = document.getElementById("don-success-section");

  function getActiveAmount() {
    if (selectedPreset === "custom") {
      return Number(customAmount) || 0;
    }
    return Number(selectedPreset) || 0;
  }

  function showAlert(type, text) {
    if (!alertBox || !alertText) return;
    alertBox.hidden = false;
    alertText.textContent = text;
    alertBox.className =
      "p-4 rounded-xl border flex items-start gap-3 text-sm " +
      (type === "error"
        ? "bg-red-50 border-red-200 text-red-900"
        : type === "pending"
          ? "bg-amber-50 border-amber-200 text-amber-900"
          : "bg-white border-[#123C32]/20 text-[#123C32]");
  }

  function clearAlert() {
    if (alertBox) alertBox.hidden = true;
  }

  function syncSummary() {
    const amt = getActiveAmount();
    const formatted = "₹" + (amt > 0 ? amt.toLocaleString("en-IN") : "0");
    if (summaryAmtEl) summaryAmtEl.textContent = formatted;
    if (summaryPurposeEl) summaryPurposeEl.textContent = selectedPurpose;
    if (payBtnAmtEl) payBtnAmtEl.textContent = formatted;

    presetBtns.forEach(function (btn) {
      const val = Number(btn.getAttribute("data-don-preset"));
      const active = selectedPreset === val;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("bg-[#123C32]", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("bg-white", !active);
      btn.classList.toggle("text-[#123C32]", !active);
    });
    if (customBtn) {
      const active = selectedPreset === "custom";
      customBtn.setAttribute("aria-pressed", active ? "true" : "false");
      customBtn.classList.toggle("bg-[#123C32]", active);
      customBtn.classList.toggle("text-white", active);
      customBtn.classList.toggle("bg-white", !active);
      customBtn.classList.toggle("text-[#087D58]", !active);
    }

    document.querySelectorAll("[data-cat-card]").forEach(function (card) {
      const title = card.getAttribute("data-cat-card");
      const btn = card.querySelector("[data-cat-btn]");
      const badge = card.querySelector("[data-cat-selected-badge]");
      const isSel = title === selectedPurpose;
      card.classList.toggle("border-[#087D58]", isSel);
      card.classList.toggle("ring-2", isSel);
      card.classList.toggle("ring-[#087D58]/25", isSel);
      if (badge) badge.hidden = !isSel;
      if (btn) {
        btn.textContent = isSel ? "Selected for Contribution" : "Select Donation";
        btn.classList.toggle("bg-[#087D58]", isSel);
        btn.classList.toggle("text-white", isSel);
        btn.classList.toggle("bg-[#EAF0E9]", !isSel);
        btn.classList.toggle("text-[#123C32]", !isSel);
      }
    });
  }

  function setStep(stepNum, skipFocus) {
    currentStep = stepNum;
    [1, 2, 3].forEach(function (n) {
      if (stepEls[n]) stepEls[n].hidden = n !== stepNum;
    });
    stepIndicators.forEach(function (ind) {
      const num = Number(ind.getAttribute("data-step-badge"));
      const isCurrent = num === stepNum;
      const isDone = num < stepNum;
      ind.setAttribute("aria-current", isCurrent ? "step" : "false");
      ind.className =
        "rounded-2xl px-2 py-2.5 sm:p-4 border transition-all text-center " +
        (isCurrent
          ? "bg-[#EAF0E9] border-[#087D58] shadow-xs"
          : isDone
            ? "bg-[#F8F7F2] border-[#C6A052]/50"
            : "bg-[#F8F7F2]/60 border-[#123C32]/10 opacity-75");
      const dot = ind.querySelector("[data-step-num]");
      if (dot) {
        dot.textContent = isDone ? "✓" : String(num);
        dot.className =
          "inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full text-[11px] sm:text-xs font-bold mb-1 " +
          (isCurrent
            ? "bg-[#123C32] text-[#E9D8AE]"
            : isDone
              ? "bg-[#087D58] text-white"
              : "bg-white text-[#123C32] border border-[#123C32]/20");
      }
    });

    if (stepNum === 3) {
      const donorType = (formEl.querySelector('input[name="donorType"]:checked') || {}).value || "Individual";
      const fullName = document.getElementById("donor-full-name").value.trim();
      const email = document.getElementById("donor-email").value.trim();
      const mobile = document.getElementById("donor-mobile").value.trim();
      const country = document.getElementById("donor-country").value.trim();
      const stateName = document.getElementById("donor-state").value.trim();
      const city = document.getElementById("donor-city").value.trim();
      const postal = document.getElementById("donor-postal").value.trim();
      const isAnon = document.getElementById("donor-anonymous").checked;

      document.getElementById("rev-amount").textContent =
        "₹" + getActiveAmount().toLocaleString("en-IN") + " (INR)";
      document.getElementById("rev-purpose").textContent = selectedPurpose;
      document.getElementById("rev-donor-label").textContent = "Donor (" + donorType + ")";
      document.getElementById("rev-donor").textContent =
        fullName + (isAnon ? " (Anonymous Public Display)" : "");
      document.getElementById("rev-contact").textContent = email + " • " + mobile;
      document.getElementById("rev-location").textContent = [city, stateName, country, postal]
        .filter(Boolean)
        .join(", ");
    }

    const activeHeading = stepEls[stepNum] && stepEls[stepNum].querySelector("h2");
    if (activeHeading && !skipFocus) activeHeading.focus({ preventScroll: false });
  }

  function validateStep1() {
    const amt = getActiveAmount();
    if (!Number.isFinite(amt) || amt < 1) {
      showAlert("error", "Please enter a valid voluntary contribution amount (minimum ₹1).");
      return false;
    }
    clearAlert();
    return true;
  }

  function validateStep2() {
    const fullName = document.getElementById("donor-full-name").value.trim();
    const mobile = document.getElementById("donor-mobile").value.trim();
    const email = document.getElementById("donor-email").value.trim();
    const country = document.getElementById("donor-country").value.trim();
    const stateName = document.getElementById("donor-state").value.trim();
    const city = document.getElementById("donor-city").value.trim();
    const pan = document.getElementById("donor-pan").value.trim().toUpperCase();
    const consent = document.getElementById("donor-privacy-consent").checked;

    if (fullName.length < 2) {
      showAlert("error", "Please enter your full name.");
      return false;
    }
    if (!/^[+\d\s()-]{7,20}$/.test(mobile)) {
      showAlert("error", "Please enter a valid mobile number.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showAlert("error", "Please enter a valid email address.");
      return false;
    }
    if (country.length < 2 || stateName.length < 2 || city.length < 2) {
      showAlert("error", "Please enter your country, state, and city.");
      return false;
    }
    if (pan && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan)) {
      showAlert("error", "Enter a valid 10-character PAN (e.g., ABCDE1234F).");
      return false;
    }
    if (!consent) {
      showAlert("error", "Please accept the Privacy Policy and voluntary donation terms.");
      return false;
    }
    clearAlert();
    return true;
  }

  // Hydrate initial ?purpose= and ?amount= from query string
  const params = new URLSearchParams(window.location.search);
  const qPurpose = params.get("purpose");
  const qAmt = Number(params.get("amount"));
  if (qPurpose && purposeSelect) {
    const match = Array.from(purposeSelect.options).find(function (o) {
      return o.value === qPurpose;
    });
    if (match) {
      selectedPurpose = match.value;
      purposeSelect.value = match.value;
    }
  }
  if (Number.isFinite(qAmt) && qAmt >= 1) {
    const isPreset = presetBtns.some(function (b) {
      return Number(b.getAttribute("data-don-preset")) === qAmt;
    });
    selectedPreset = isPreset ? qAmt : "custom";
    customAmount = String(qAmt);
    if (customAmountInput) customAmountInput.value = customAmount;
  }

  presetBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectedPreset = Number(btn.getAttribute("data-don-preset")) || 1000;
      customAmount = String(selectedPreset);
      if (customAmountInput) customAmountInput.value = customAmount;
      clearAlert();
      syncSummary();
    });
  });

  if (customBtn) {
    customBtn.addEventListener("click", function () {
      selectedPreset = "custom";
      syncSummary();
      if (customAmountInput) customAmountInput.focus();
    });
  }

  if (customAmountInput) {
    customAmountInput.addEventListener("input", function () {
      customAmount = customAmountInput.value.replace(/[^\d.]/g, "");
      customAmountInput.value = customAmount;
      selectedPreset = "custom";
      clearAlert();
      syncSummary();
    });
  }

  if (purposeSelect) {
    purposeSelect.addEventListener("change", function () {
      selectedPurpose = purposeSelect.value;
      syncSummary();
    });
  }

  document.querySelectorAll("[data-cat-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const card = btn.closest("[data-cat-card]");
      const title = card && card.getAttribute("data-cat-card");
      if (title) {
        selectedPurpose = title;
        if (purposeSelect) purposeSelect.value = title;
        syncSummary();
        setStep(1, true);
        showAlert("info", "Donation purpose set to \"" + title + "\". Choose your amount below and continue to Step 2.");
        const formWrap = document.getElementById("donation-form");
        if (formWrap) {
          formWrap.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  document.getElementById("don-to-step-2").addEventListener("click", function () {
    if (validateStep1()) setStep(2);
  });
  document.getElementById("don-back-to-1").addEventListener("click", function () {
    clearAlert();
    setStep(1);
  });
  document.getElementById("don-to-step-3").addEventListener("click", function () {
    if (validateStep1() && validateStep2()) setStep(3);
  });
  document.getElementById("don-back-to-2").addEventListener("click", function () {
    clearAlert();
    setStep(2);
  });

  function loadRazorpaySdk() {
    return new Promise(function (resolve) {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const s = document.createElement("script");
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.async = true;
      s.onload = function () {
        resolve(true);
      };
      s.onerror = function () {
        resolve(false);
      };
      document.body.appendChild(s);
    });
  }

  function showSuccess(data) {
    const categoriesSection = document.getElementById("donation-categories-section");
    const wizardSection = document.getElementById("donation-form");
    if (categoriesSection) categoriesSection.hidden = true;
    if (wizardSection) wizardSection.hidden = true;
    if (!successSection) return;

    document.getElementById("suc-receipt-no").textContent = data.receiptNumber;
    document.getElementById("suc-don-ref").textContent = data.donationRef;
    document.getElementById("suc-amount").textContent =
      "₹" + Number(data.amountInr).toLocaleString("en-IN");
    document.getElementById("suc-purpose").textContent = data.purpose;
    document.getElementById("suc-pay-id").textContent = data.razorpayPaymentId;
    document.getElementById("suc-order-id").textContent = data.razorpayOrderId;
    document.getElementById("suc-download-link").setAttribute(
      "href",
      "/api/donations/receipt?ref=" +
        encodeURIComponent(data.donationRef) +
        "&token=" +
        encodeURIComponent(data.receiptToken)
    );
    successSection.hidden = false;
    successSection.focus();
    successSection.scrollIntoView({ behavior: "smooth" });
  }

  formEl.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (!validateStep1() || !validateStep2()) return;
    clearAlert();
    paySubmitBtn.disabled = true;
    paySubmitBtn.querySelector("[data-pay-text]").textContent = "Initiating Secure Payment...";

    const payload = {
      amountInr: getActiveAmount(),
      purpose: selectedPurpose,
      donorType: (formEl.querySelector('input[name="donorType"]:checked') || {}).value || "Individual",
      fullName: document.getElementById("donor-full-name").value.trim(),
      email: document.getElementById("donor-email").value.trim(),
      mobile: document.getElementById("donor-mobile").value.trim(),
      country: document.getElementById("donor-country").value.trim(),
      state: document.getElementById("donor-state").value.trim(),
      city: document.getElementById("donor-city").value.trim(),
      postalCode: document.getElementById("donor-postal").value.trim(),
      pan: document.getElementById("donor-pan").value.trim().toUpperCase(),
      address: document.getElementById("donor-address").value.trim(),
      isAnonymous: document.getElementById("donor-anonymous").checked,
      privacyConsent: document.getElementById("donor-privacy-consent").checked,
      commsConsent: document.getElementById("donor-comms-consent").checked,
      website: document.getElementById("don-honeypot").value,
    };

    try {
      const orderRes = await fetch("/api/donations/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        showAlert("error", orderData.error || "Unable to create payment order.");
        paySubmitBtn.disabled = false;
        syncSummary();
        return;
      }

      const sdkOk = await loadRazorpaySdk();
      if (!sdkOk || !window.Razorpay) {
        showAlert("error", "Unable to load Razorpay Checkout. Check your network connection.");
        paySubmitBtn.disabled = false;
        syncSummary();
        return;
      }

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amountPaise,
        currency: orderData.currency,
        name: orderData.organisationName,
        description: orderData.description,
        order_id: orderData.orderId,
        prefill: { name: payload.fullName, email: payload.email, contact: payload.mobile },
        notes: { donation_ref: orderData.donationRef, purpose: selectedPurpose },
        theme: { color: "#123C32" },
        modal: {
          ondismiss: async function () {
            await fetch("/api/donations/mark-status", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: orderData.orderId,
                status: "cancelled",
                reason: "Checkout closed before payment completion",
              }),
            });
            showAlert(
              "info",
              "Payment checkout was closed. No receipt has been issued. Reference: " +
                orderData.donationRef
            );
            paySubmitBtn.disabled = false;
            syncSummary();
          },
        },
        handler: async function (response) {
          try {
            const verifyRes = await fetch("/api/donations/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const verifyData = await verifyRes.json();
            if (verifyRes.ok && verifyData.verified) {
              showSuccess(verifyData);
            } else if (verifyRes.status === 202 || verifyData.status === "pending") {
              showAlert("pending", verifyData.message || "Payment is pending bank confirmation.");
            } else {
              showAlert("error", verifyData.error || "Payment verification failed.");
            }
          } catch (err) {
            showAlert("error", "Network error while verifying payment.");
          } finally {
            paySubmitBtn.disabled = false;
            syncSummary();
          }
        },
      });

      rzp.on("payment.failed", async function (resp) {
        const desc = (resp && resp.error && resp.error.description) || "Payment failed";
        await fetch("/api/donations/mark-status", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: orderData.orderId,
            status: "failed",
            reason: desc,
          }),
        });
        showAlert(
          "error",
          "Payment could not be completed: " + desc + ". Reference: " + orderData.donationRef
        );
        paySubmitBtn.disabled = false;
        syncSummary();
      });

      rzp.open();
    } catch (err) {
      showAlert("error", "An unexpected error occurred while initiating checkout.");
      paySubmitBtn.disabled = false;
      syncSummary();
    }
  });

  syncSummary();
  setStep(1);
})();
