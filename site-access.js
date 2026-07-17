/*
 * Let op: dit is een eenvoudige familiepoort voor een statische website.
 * Het wachtwoord staat in de JavaScript-broncode en biedt daarom geen echte beveiliging.
 */
(function () {
  "use strict";

  const ACCESS_KEY = "smiljaAccessGranted";

  function restoreImages() {
    document.querySelectorAll("img[data-src]").forEach(function (image) {
      if (!image.hasAttribute("src")) image.setAttribute("src", image.getAttribute("data-src"));
    });
  }

  function removeImageSources() {
    document.querySelectorAll("img[data-src]").forEach(function (image) {
      image.removeAttribute("src");
    });
  }

  function initializeAccessGate() {
    const gate = document.getElementById("access-gate");
    const content = document.getElementById("site-content");
    const form = document.getElementById("access-form");
    const passwordInput = document.getElementById("family-password");
    const errorMessage = document.getElementById("access-error");
    const logoutButton = document.getElementById("logout");
    if (!gate || !content || !form || !passwordInput || !logoutButton) return;

    function showContent() {
      sessionStorage.setItem(ACCESS_KEY, "true");
      gate.hidden = true;
      content.hidden = false;
      content.setAttribute("aria-hidden", "false");
      restoreImages();
      if (window.location.hash) {
        requestAnimationFrame(function () {
          const target = document.getElementById(window.location.hash.slice(1));
          if (target) target.scrollIntoView();
        });
      }
    }

    function showGate() {
      sessionStorage.removeItem(ACCESS_KEY);
      removeImageSources();
      content.hidden = true;
      content.setAttribute("aria-hidden", "true");
      gate.hidden = false;
      passwordInput.value = "";
      errorMessage.textContent = "";
      passwordInput.focus();
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (typeof SITE_CONFIG !== "undefined" && passwordInput.value === SITE_CONFIG.familyPassword) {
        errorMessage.textContent = "";
        showContent();
      } else {
        errorMessage.textContent = "Dat wachtwoord klopt niet. Probeer het nog eens.";
        passwordInput.select();
      }
    });

    logoutButton.addEventListener("click", showGate);
    if (sessionStorage.getItem(ACCESS_KEY) === "true") showContent();
    else showGate();
  }

  document.addEventListener("DOMContentLoaded", initializeAccessGate);
})();
