/* ============================================================
   GBCAM SARL — main.js
   Comportements globaux : header, menu mobile, retour en haut,
   fondu d'entrée de page, année du footer.
   ============================================================ */
(function () {
  "use strict";

  // Fondu d'entrée de page
  document.addEventListener("DOMContentLoaded", function () {
    document.body.classList.add("is-loaded");
  });

  // Header : rétraction au scroll
  var header = document.querySelector(".site-header");
  var SCROLL_THRESHOLD = 80;
  function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // Menu mobile (burger)
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".main-nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      burger.classList.toggle("is-open", isOpen);
      burger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    // Fermer le menu au clic sur un lien
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        burger.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
  }

  // Bouton retour en haut
  var backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    window.addEventListener(
      "scroll",
      function () {
        backToTop.classList.toggle("is-visible", window.scrollY > 400);
      },
      { passive: true }
    );
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Année courante dans le footer
  document.querySelectorAll("[data-current-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Parallaxe légère sur les images marquées .parallax-img
  var parallaxEls = document.querySelectorAll(".parallax-img");
  if (parallaxEls.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener(
      "scroll",
      function () {
        parallaxEls.forEach(function (el) {
          var rect = el.getBoundingClientRect();
          var winH = window.innerHeight;
          if (rect.bottom < 0 || rect.top > winH) return;
          var progress = (rect.top - winH / 2) / winH; // -0.5 .. 0.5 approx
          var offset = progress * 40; // max ~ +/-20px, reste subtil
          el.style.transform = "translateY(" + offset.toFixed(1) + "px) scale(1.08)";
        });
      },
      { passive: true }
    );
  }
})();
