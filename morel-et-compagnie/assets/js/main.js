/* Entreprise Morel et Compagnie — interactions du site */
(function () {
  "use strict";

  var doc = document;
  var body = doc.body;
  var header = doc.querySelector(".header-main");
  var navToggle = doc.querySelector(".nav-toggle");
  var mainNav = doc.getElementById("site-nav");

  /* Menu mobile ---------------------------------------------------------- */
  function closeNav() {
    body.classList.remove("nav-open");
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
    }
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      var label = navToggle.querySelector(".visually-hidden");
      if (label) {
        label.textContent = open ? "Fermer le menu" : "Ouvrir le menu";
      }
    });

    mainNav.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (link) {
        closeNav();
      }
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && body.classList.contains("nav-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) {
        closeNav();
      }
    });

    doc.addEventListener("click", function (event) {
      if (
        body.classList.contains("nav-open") &&
        !event.target.closest(".header-main")
      ) {
        closeNav();
      }
    });
  }

  /* Fermeture des sous-menus au clic extérieur --------------------------- */
  var dropdowns = Array.prototype.slice.call(
    doc.querySelectorAll(".mainnav details")
  );

  doc.addEventListener("click", function (event) {
    dropdowns.forEach(function (details) {
      if (!details.contains(event.target)) {
        details.removeAttribute("open");
      }
    });
  });

  dropdowns.forEach(function (details) {
    details.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        details.removeAttribute("open");
        var summary = details.querySelector("summary");
        if (summary) {
          summary.focus();
        }
      }
    });
  });

  /* Ombre de l'en-tête au défilement ------------------------------------- */
  var ticking = false;

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-stuck", window.scrollY > 8);
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateHeader();

  /* Apparition douce ------------------------------------------------------ */
  var revealItems = Array.prototype.slice.call(
    doc.querySelectorAll("[data-reveal]")
  );

  if (revealItems.length) {
    var revealAll = function () {
      revealItems.forEach(function (item) {
        item.classList.add("is-visible");
      });
    };

    if ("IntersectionObserver" in window) {
      try {
        doc.documentElement.classList.add("reveal-ready");
        var observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
        );

        revealItems.forEach(function (item) {
          observer.observe(item);
        });
      } catch (error) {
        revealAll();
      }
    } else {
      revealAll();
    }
  }

  /* Filtres de la page chantiers ----------------------------------------- */
  var filterButtons = Array.prototype.slice.call(
    doc.querySelectorAll(".filter-btn")
  );
  var chantiers = Array.prototype.slice.call(doc.querySelectorAll(".chantier"));
  var filterStatus = doc.getElementById("filter-status");

  if (filterButtons.length && chantiers.length) {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var filter = button.getAttribute("data-filter");

        filterButtons.forEach(function (item) {
          item.setAttribute(
            "aria-pressed",
            item === button ? "true" : "false"
          );
        });

        chantiers.forEach(function (section) {
          var categories = (section.getAttribute("data-categories") || "").split(
            " "
          );
          var show = filter === "all" || categories.indexOf(filter) !== -1;
          section.hidden = !show;
        });

        if (filterStatus) {
          var shown = chantiers.filter(function (section) {
            return !section.hidden;
          }).length;
          filterStatus.textContent =
            shown + (shown > 1 ? " chantiers affichés" : " chantier affiché");
        }
      });
    });
  }

  /* Visionneuse photo ----------------------------------------------------- */
  var dialog = doc.getElementById("lightbox");

  if (dialog && typeof dialog.showModal === "function") {
    var dialogImage = dialog.querySelector(".lightbox__img");
    var dialogCaption = dialog.querySelector(".lightbox__caption");
    var closeButton = dialog.querySelector(".lightbox__close");
    var prevButton = dialog.querySelector(".lightbox__nav--prev");
    var nextButton = dialog.querySelector(".lightbox__nav--next");
    var galleryLinks = [];
    var currentIndex = 0;
    var lastTrigger = null;

    function render(index) {
      if (!galleryLinks.length) return;
      currentIndex = (index + galleryLinks.length) % galleryLinks.length;
      var link = galleryLinks[currentIndex];
      var image = link.querySelector("img");
      var chantier = link.closest(".chantier");
      var title = chantier ? chantier.querySelector("h2") : null;
      dialogImage.src = link.getAttribute("href");
      dialogImage.alt = image ? image.getAttribute("alt") || "" : "";
      dialogCaption.textContent =
        (title ? title.textContent + " — " : "") +
        "photo " +
        (currentIndex + 1) +
        " sur " +
        galleryLinks.length;
    }

    function openGallery(link) {
      var gallery = link.closest(".gallery");
      if (!gallery) return;
      galleryLinks = Array.prototype.slice.call(
        gallery.querySelectorAll("[data-lightbox]")
      );
      currentIndex = galleryLinks.indexOf(link);
      lastTrigger = link;
      render(currentIndex);
      dialog.showModal();
    }

    doc.addEventListener("click", function (event) {
      var link = event.target.closest("[data-lightbox]");
      if (!link) return;
      event.preventDefault();
      openGallery(link);
    });

    closeButton.addEventListener("click", function () {
      dialog.close();
    });

    prevButton.addEventListener("click", function () {
      render(currentIndex - 1);
    });

    nextButton.addEventListener("click", function () {
      render(currentIndex + 1);
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        render(currentIndex - 1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        render(currentIndex + 1);
      }
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener("close", function () {
      dialogImage.removeAttribute("src");
      if (lastTrigger) {
        lastTrigger.focus();
      }
    });
  }
})();
