/* Language switch persistence helper (complements Flask session) */
(function () {
  document.querySelectorAll("[data-lang-choice]").forEach(function (link) {
    link.addEventListener("click", function () {
      try {
        localStorage.setItem("workshop_lang", link.getAttribute("data-lang-choice"));
      } catch (e) {
        // Ignore storage errors
      }
    });
  });
})();
