/**
 * Volunteer Registration Form (/join-with-us) & Contact Enquiry Form (/contact-us).
 */
(function () {
  "use strict";

  // 1. Volunteer Form
  const volForm = document.getElementById("volunteer-application-form");
  if (volForm) {
    const volError = document.getElementById("vol-error-box");
    const volErrorText = document.getElementById("vol-error-text");
    const volSuccess = document.getElementById("vol-success-box");
    const volSuccessMsg = document.getElementById("vol-success-msg");
    const volSuccessRef = document.getElementById("vol-success-ref");
    const volSubmitBtn = document.getElementById("vol-submit-btn");
    const volResetBtn = document.getElementById("vol-reset-btn");

    document.querySelectorAll("[data-select-pathway]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const type = btn.getAttribute("data-select-pathway");
        const radio = volForm.querySelector(
          'input[name="participationType"][value="' + type + '"]'
        );
        if (radio) radio.checked = true;
        document.getElementById("volunteer-form").scrollIntoView({ behavior: "smooth" });
      });
    });

    if (volResetBtn) {
      volResetBtn.addEventListener("click", function () {
        volForm.reset();
        volSuccess.hidden = true;
        volForm.hidden = false;
      });
    }

    volForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      volError.hidden = true;
      volSubmitBtn.disabled = true;
      const ageVal = document.getElementById("vol-age").value.trim();

      try {
        const res = await fetch("/api/volunteers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: document.getElementById("vol-name").value.trim(),
            email: document.getElementById("vol-email").value.trim(),
            mobile: document.getElementById("vol-mobile").value.trim(),
            country: document.getElementById("vol-country").value.trim(),
            state: document.getElementById("vol-state").value.trim(),
            city: document.getElementById("vol-city").value.trim(),
            age: ageVal ? Number(ageVal) : null,
            occupation: document.getElementById("vol-occupation").value.trim(),
            areaOfInterest: document.getElementById("vol-interest").value,
            skillsExperience: document.getElementById("vol-skills").value.trim(),
            participationType:
              (volForm.querySelector('input[name="participationType"]:checked') || {}).value ||
              "Volunteer",
            availability: document.getElementById("vol-availability").value.trim(),
            introduction: document.getElementById("vol-intro").value.trim(),
            privacyConsent: document.getElementById("vol-privacy").checked,
            website: document.getElementById("vol-honeypot").value,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          volErrorText.textContent = data.error || "Unable to submit your application.";
          volError.hidden = false;
        } else {
          volSuccessMsg.textContent = data.message;
          volSuccessRef.textContent = data.applicationRef;
          volForm.hidden = true;
          volSuccess.hidden = false;
        }
      } catch (err) {
        volErrorText.textContent = "Network error while submitting application.";
        volError.hidden = false;
      } finally {
        volSubmitBtn.disabled = false;
      }
    });
  }

  // 2. Contact Form
  const contactForm = document.getElementById("contact-enquiry-form");
  if (contactForm) {
    const conError = document.getElementById("con-error-box");
    const conErrorText = document.getElementById("con-error-text");
    const conSuccess = document.getElementById("con-success-box");
    const conSuccessMsg = document.getElementById("con-success-msg");
    const conSuccessRef = document.getElementById("con-success-ref");
    const conSubmitBtn = document.getElementById("con-submit-btn");
    const conResetBtn = document.getElementById("con-reset-btn");

    if (conResetBtn) {
      conResetBtn.addEventListener("click", function () {
        document.getElementById("contact-subject").value = "";
        document.getElementById("contact-message").value = "";
        conSuccess.hidden = true;
        contactForm.hidden = false;
      });
    }

    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      conError.hidden = true;
      conSubmitBtn.disabled = true;

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: document.getElementById("contact-name").value.trim(),
            email: document.getElementById("contact-email").value.trim(),
            mobile: document.getElementById("contact-mobile").value.trim(),
            organisation: document.getElementById("contact-org").value.trim(),
            category: document.getElementById("contact-category").value,
            subject: document.getElementById("contact-subject").value.trim(),
            message: document.getElementById("contact-message").value.trim(),
            privacyConsent: document.getElementById("contact-privacy").checked,
            website: document.getElementById("con-honeypot").value,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          conErrorText.textContent = data.error || "Unable to submit enquiry.";
          conError.hidden = false;
        } else {
          conSuccessMsg.textContent = data.message;
          conSuccessRef.textContent = data.enquiryRef;
          contactForm.hidden = true;
          conSuccess.hidden = false;
        }
      } catch (err) {
        conErrorText.textContent = "Network error while sending enquiry.";
        conError.hidden = false;
      } finally {
        conSubmitBtn.disabled = false;
      }
    });
  }
})();
