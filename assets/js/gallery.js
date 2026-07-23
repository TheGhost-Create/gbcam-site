/* ============================================================
   GBCAM SARL — gallery.js
   Filtrage par catégorie, onglets Photos/Vidéos, lightbox
   accessible (clavier + clic).
   ============================================================ */
(function () {
  "use strict";

  // ---- Filtrage par catégorie ----
  var filterButtons = document.querySelectorAll(".filter-pill");
  var galleryItems = document.querySelectorAll(".gallery-item[data-category]");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var filter = btn.getAttribute("data-filter");

      galleryItems.forEach(function (item) {
        var match = filter === "tout" || item.getAttribute("data-category") === filter;
        if (match) {
          item.classList.remove("hidden");
          item.style.animation = "fadeSlideIn 0.5s ease";
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  // ---- Onglets Photos / Vidéos ----
  var tabs = document.querySelectorAll(".gallery-tab");
  var panels = document.querySelectorAll("[data-gallery-panel]");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); });
      tab.classList.add("active");
      var target = tab.getAttribute("data-tab-target");
      panels.forEach(function (panel) {
        panel.style.display = panel.getAttribute("data-gallery-panel") === target ? "" : "none";
      });
    });
  });

  // ---- Lightbox ----
  var lightbox = document.querySelector(".lightbox");
  if (!lightbox) return;

  var lightboxImg = lightbox.querySelector("img");
  var lightboxCaption = lightbox.querySelector(".lightbox-caption");
  var closeBtn = lightbox.querySelector(".lightbox-close");
  var prevBtn = lightbox.querySelector(".lightbox-prev");
  var nextBtn = lightbox.querySelector(".lightbox-next");

  var currentItems = [];
  var currentIndex = 0;

  function openLightbox(items, index) {
    currentItems = items;
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function updateLightbox() {
    var item = currentItems[currentIndex];
    if (!item) return;
    var img = item.querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt;
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % currentItems.length;
    updateLightbox();
  }
  function showPrev() {
    currentIndex = (currentIndex - 1 + currentItems.length) % currentItems.length;
    updateLightbox();
  }

  galleryItems.forEach(function (item, i) {
    item.addEventListener("click", function () {
      var visibleItems = Array.prototype.slice.call(galleryItems).filter(function (el) {
        return !el.classList.contains("hidden");
      });
      var idx = visibleItems.indexOf(item);
      openLightbox(visibleItems, idx >= 0 ? idx : 0);
    });
    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");
    item.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        item.click();
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (nextBtn) nextBtn.addEventListener("click", showNext);
  if (prevBtn) prevBtn.addEventListener("click", showPrev);

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
  });
})();
