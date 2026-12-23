/* ==========================================================================
   HBS Hotel — Main Client Script
   Idea 1: Accessible Full-Height Mobile Navigation Panel
   ========================================================================== */

(function () {
  "use strict";

  function initMobileMenu() {
    var toggleBtn = document.getElementById("menu-toggle");
    var panel = document.getElementById("mobile-panel");
    if (!toggleBtn || !panel) return;

    var panelLinks = panel.querySelectorAll("a");
    var desktopMq = window.matchMedia("(min-width: 768px)");

    function setMenuState(isOpen) {
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.setAttribute(
        "aria-label",
        isOpen ? "إغلاق قائمة التنقل" : "فتح قائمة التنقل"
      );
      panel.classList.toggle("is-open", isOpen);
      panel.setAttribute("aria-hidden", String(!isOpen));

      // Lock background scroll while full-height panel is open
      document.body.style.overflow = isOpen ? "hidden" : "";

      if (isOpen && panelLinks.length > 0) {
        panelLinks[0].focus();
      }
    }

    toggleBtn.addEventListener("click", function () {
      var currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setMenuState(!currentlyOpen);
    });

    // Close panel on Escape and return focus to toggle button
    document.addEventListener("keydown", function (event) {
      if (
        event.key === "Escape" &&
        toggleBtn.getAttribute("aria-expanded") === "true"
      ) {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    // Close panel when navigating via any mobile link
    panelLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuState(false);
      });
    });

    // Reset state if viewport grows back to desktop layout
    if (desktopMq.addEventListener) {
      desktopMq.addEventListener("change", function (event) {
        if (event.matches) {
          setMenuState(false);
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
  });
})();
