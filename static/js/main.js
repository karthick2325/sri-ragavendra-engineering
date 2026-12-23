/* Shared UI behaviors: mobile menu drawer, hero slider, safe image fallback */
(function () {
  "use strict";

  // Mobile navigation drawer
  var menuBtn = document.getElementById("mobileMenuToggle");
  var drawer = document.getElementById("mobileNavDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      var isOpen = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      var icon = menuBtn.querySelector("i");
      if (icon) {
        icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
      }
    });
  }

  // Home Hero image slider (activates if >1 image is placed inside static/images/home/)
  var slider = document.getElementById("homeHeroSlider");
  if (slider) {
    var slides = slider.querySelectorAll(".hero-slide-img");
    var dots = slider.querySelectorAll(".hero-dot");
    if (slides.length > 1) {
      var activeIdx = 0;
      var showSlide = function (idx) {
        activeIdx = (idx + slides.length) % slides.length;
        slides.forEach(function (img, i) {
          img.classList.toggle("active", i === activeIdx);
        });
        dots.forEach(function (dot, i) {
          dot.classList.toggle("active", i === activeIdx);
        });
      };
      dots.forEach(function (dot) {
        dot.addEventListener("click", function () {
          showSlide(parseInt(dot.getAttribute("data-slide") || "0", 10));
        });
      });
      setInterval(function () {
        showSlide(activeIdx + 1);
      }, 5000);
    }
  }

  // Prevent broken images from ever displaying broken browser icons
  var placeholderUrl = document.body.getAttribute("data-placeholder-img") || "";
  document.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function onErr() {
      img.removeEventListener("error", onErr);
      var fallback = img.getAttribute("data-fallback") || placeholderUrl;
      if (fallback && img.src !== fallback) {
        img.src = fallback;
      }
    });
  });
})();
