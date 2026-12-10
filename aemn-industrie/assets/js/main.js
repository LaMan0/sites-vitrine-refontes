/* AEMN Industrie — interactions : menu mobile et visionneuse d'images */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");

  function closeNav() {
    if (!header) return;
    header.classList.remove("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && header && nav) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) closeNav();
    });
  }

  var dialog = document.querySelector("[data-lightbox-dialog]");
  var dialogImage = dialog ? dialog.querySelector("img") : null;
  var dialogCaption = dialog ? dialog.querySelector("figcaption") : null;
  var dialogClose = dialog ? dialog.querySelector(".lightbox-close") : null;

  if (dialog && dialogImage && typeof dialog.showModal === "function") {
    document.querySelectorAll("[data-lightbox]").forEach(function (button) {
      button.addEventListener("click", function () {
        var image = button.querySelector("img");
        if (!image) return;
        dialogImage.src = image.getAttribute("src");
        dialogImage.alt = image.getAttribute("alt") || "";
        if (dialogCaption) {
          dialogCaption.textContent = button.getAttribute("data-caption") || image.getAttribute("alt") || "";
        }
        dialog.showModal();
      });
    });

    if (dialogClose) {
      dialogClose.addEventListener("click", function () {
        dialog.close();
      });
    }

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });

  }
})();
