
/* Designs Page
   - In-page category switching
   - Show All Designs
   - Back to Categories
   - Browser Back / Forward support
   - Design modal preview
   - Featured designs carousel
*/

(function () {
  "use strict";

  var root = document.getElementById("designsPageRoot");

  if (!root) return;

  var categoriesView = document.getElementById("designCategoriesView");
  var galleryView = document.getElementById("designGalleryView");

  var panels = document.querySelectorAll("[data-category-panel]");

  // -----------------------------------------
  // CATEGORY SWITCHING
  // -----------------------------------------

  function openCategory(slug, pushHistory) {

    if (!categoriesView || !galleryView) return;

    var found = false;

    panels.forEach(function (panel) {

      var panelCategory = panel.getAttribute("data-category-panel");

      // Show every category when slug is "all"
      var match = slug === "all" || panelCategory === slug;

      panel.style.display = match ? "block" : "none";

      if (match) {
        found = true;
      }

    });

    // Invalid category or no matching category
    if (!found) {
      showCategories(pushHistory);
      return;
    }

    // Hide category selection
    categoriesView.style.display = "none";

    // Show gallery
    galleryView.style.display = "block";

    // Scroll to Designs section
    root.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    // Update browser URL
    if (pushHistory && window.history && window.history.pushState) {

      var url = new URL(window.location.href);

      url.searchParams.set("category", slug);

      window.history.pushState(
        { category: slug },
        "",
        url.toString()
      );

    }

  }

  // -----------------------------------------
  // BACK TO CATEGORIES
  // -----------------------------------------

  function showCategories(pushHistory) {

    if (!categoriesView || !galleryView) return;

    galleryView.style.display = "none";

    categoriesView.style.display = "block";

    root.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    if (pushHistory && window.history && window.history.pushState) {

      var url = new URL(window.location.href);

      url.searchParams.delete("category");

      window.history.pushState(
        { category: "" },
        "",
        url.toString()
      );

    }

  }

  // -----------------------------------------
  // CATEGORY BUTTON EVENTS
  // -----------------------------------------

  document.querySelectorAll("[data-open-category]").forEach(function (btn) {

    btn.addEventListener("click", function () {

      var slug = btn.getAttribute("data-open-category");

      if (!slug) return;

      openCategory(slug, true);

    });

  });

  // -----------------------------------------
  // BACK BUTTON EVENTS
  // -----------------------------------------

  document.querySelectorAll("[data-back-to-categories]").forEach(function (btn) {

    btn.addEventListener("click", function () {

      showCategories(true);

    });

  });

  // -----------------------------------------
  // BROWSER BACK / FORWARD SUPPORT
  // -----------------------------------------

  window.addEventListener("popstate", function () {

    var params = new URLSearchParams(window.location.search);

    var category = params.get("category") || "";

    if (category) {

      openCategory(category, false);

    } else {

      showCategories(false);

    }

  });

  // -----------------------------------------
  // INITIAL CATEGORY FROM URL
  // -----------------------------------------

  var initialCategory = root.getAttribute("data-initial-category");

  if (initialCategory) {

    openCategory(initialCategory, false);

  }

  // -----------------------------------------
  // FEATURED DESIGNS CAROUSEL
  // -----------------------------------------

  var track = document.getElementById("featuredCarouselTrack");

  var prevBtn = document.getElementById("carouselPrev");

  var nextBtn = document.getElementById("carouselNext");

  if (track && prevBtn && nextBtn) {

    prevBtn.addEventListener("click", function () {

      track.scrollBy({
        left: -280,
        behavior: "smooth"
      });

    });

    nextBtn.addEventListener("click", function () {

      track.scrollBy({
        left: 280,
        behavior: "smooth"
      });

    });

  }

  // -----------------------------------------
  // DESIGN LIGHTBOX MODAL
  // -----------------------------------------

  var modal = document.getElementById("designModal");

  var closeBtn = document.getElementById("closeDesignModal");

  var modalImg = document.getElementById("designModalImg");

  var modalId = document.getElementById("designModalId");

  var modalTitle = document.getElementById("designModalTitle");

  var modalCat = document.getElementById("designModalCat");

  var modalQuoteBtn = document.getElementById("designModalQuoteBtn");

  var modalWaBtn = document.getElementById("designModalWaBtn");

  // -----------------------------------------
  // CLOSE MODAL
  // -----------------------------------------

  function closeModal() {

    if (!modal) return;

    modal.classList.remove("open");

  }

  // -----------------------------------------
  // OPEN DESIGN PREVIEW
  // -----------------------------------------

  document.querySelectorAll("[data-view-design]").forEach(function (btn) {

    btn.addEventListener("click", function () {

      if (!modal) return;

      var imageUrl = btn.getAttribute("data-img") || "";

      var designTitle = btn.getAttribute("data-title") || "Design";

      var designId = btn.getAttribute("data-id") || "";

      var designCategory = btn.getAttribute("data-category") || "";

      var quoteUrl = btn.getAttribute("data-quote-url") || "/quotation";

      var whatsappUrl = btn.getAttribute("data-wa-url") || "";

      if (modalImg) {

        modalImg.src = imageUrl;

        modalImg.alt = designTitle;

      }

      if (modalId) {

        modalId.textContent = "ID: " + designId;

      }

      if (modalTitle) {

        modalTitle.textContent = designTitle;

      }

      if (modalCat) {

        modalCat.textContent = designCategory;

      }

      if (modalQuoteBtn) {

        modalQuoteBtn.href = quoteUrl;

      }

      if (modalWaBtn) {

        if (whatsappUrl) {

          modalWaBtn.href = whatsappUrl;

          modalWaBtn.style.display = "inline-flex";

        } else {

          modalWaBtn.style.display = "none";

        }

      }

      modal.classList.add("open");

    });

  });

  // -----------------------------------------
  // MODAL CLOSE BUTTON
  // -----------------------------------------

  if (closeBtn) {

    closeBtn.addEventListener("click", closeModal);

  }

  // -----------------------------------------
  // CLOSE MODAL WHEN CLICKING OUTSIDE
  // -----------------------------------------

  if (modal) {

    modal.addEventListener("click", function (event) {

      if (event.target === modal) {

        closeModal();

      }

    });

  }

  // -----------------------------------------
  // CLOSE MODAL WITH ESCAPE KEY
  // -----------------------------------------

  document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

      closeModal();

    }

  });

})();
