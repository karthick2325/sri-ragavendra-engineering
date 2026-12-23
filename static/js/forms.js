/* Contact & Quotation form enhancements: quantity stepper and service tile picker */
(function () {
  "use strict";
  // Quantity stepper control
  var qtyInput = document.getElementById("q_qty");
  var qtyMinus = document.getElementById("qtyMinus");
  var qtyPlus = document.getElementById("qtyPlus");
  if (qtyInput && qtyMinus && qtyPlus) {
    qtyMinus.addEventListener("click", function () {
      var val = parseInt(qtyInput.value || "1", 10);
      qtyInput.value = Math.max(1, val - 1);
    });
    qtyPlus.addEventListener("click", function () {
      var val = parseInt(qtyInput.value || "1", 10);
      qtyInput.value = Math.min(500, val + 1);
    });
  }
  // Service category tiles -> sync select dropdown
  var serviceSelect = document.getElementById("q_service");
  var tiles = document.querySelectorAll("[data-pick-service]");
  if (serviceSelect && tiles.length) {
    tiles.forEach(function (tile) {
      tile.addEventListener("click", function () {
        var code = tile.getAttribute("data-pick-service");
        serviceSelect.value = code;
        tiles.forEach(function (t) {
          t.classList.toggle("active", t === tile);
        });
        serviceSelect.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      });
    });
    serviceSelect.addEventListener("change", function () {
      tiles.forEach(function (t) {
        t.classList.toggle(
          "active",
          t.getAttribute("data-pick-service") === serviceSelect.value
        );
      });
    });
  }
})();
