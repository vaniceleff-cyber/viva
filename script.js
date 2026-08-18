/* ==========================================================================
   VIVA BORDADOS E PRESENTES — script.js
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------ */
  /* CONFIGURAÇÃO — troque pelo número real da loja, com DDI 55 + DDD    */
  /* Exemplo: (16) 99999-9999  ->  "5516999999999"                       */
  /* ------------------------------------------------------------------ */
  const WHATSAPP_NUMBER = "5516999999999"; // TODO: substituir pelo número real
  const WHATSAPP_DEFAULT_MESSAGE =
    "Olá! Vim pelo site e gostaria de saber mais sobre os bordados personalizados da Viva.";

  document.addEventListener("DOMContentLoaded", function () {
    setYear();
    setupHeaderScroll();
    setupMobileMenu();
    setupStitchReveal();
    setupTestimonialCarousel();
    setupGalleryLightbox();
    setupAccordion();
    setupContactForm();
    setupWhatsappFloat();
  });

  /* ------------------------------------------------------------------ */
  /* Ano no rodapé                                                       */
  /* ------------------------------------------------------------------ */
  function setYear() {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------ */
  /* Cabeçalho: sombra ao rolar a página                                 */
  /* ------------------------------------------------------------------ */
  function setupHeaderScroll() {
    const header = document.getElementById("siteHeader");
    if (!header) return;

    const toggleScrolled = () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    };
    toggleScrolled();
    window.addEventListener("scroll", toggleScrolled, { passive: true });
  }

  /* ------------------------------------------------------------------ */
  /* Menu mobile                                                         */
  /* ------------------------------------------------------------------ */
  function setupMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");
    if (!toggle || !nav) return;

    const closeMenu = () => {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
    };

    const openMenu = () => {
      nav.classList.add("open");
      toggle.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Fechar menu");
    };

    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.contains("open");
      isOpen ? closeMenu() : openMenu();
    });

    nav.querySelectorAll(".nav-link, .nav-cta").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Linhas de ponto animadas ao entrar na tela                          */
  /* ------------------------------------------------------------------ */
  function setupStitchReveal() {
    const lines = document.querySelectorAll(".stitch-line");
    if (!lines.length) return;

    if (!("IntersectionObserver" in window)) {
      lines.forEach((l) => l.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    lines.forEach((line) => observer.observe(line));
  }

  /* ------------------------------------------------------------------ */
  /* Carrossel de depoimentos                                            */
  /* ------------------------------------------------------------------ */
  function setupTestimonialCarousel() {
    const track = document.getElementById("testimonialTrack");
    const dotsWrap = document.getElementById("testimonialDots");
    const prevBtn = document.getElementById("testPrev");
    const nextBtn = document.getElementById("testNext");
    if (!track || !dotsWrap) return;

    const slides = Array.from(track.children);
    let current = 0;
    let autoplayId = null;

    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.className = "dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Ver depoimento " + (i + 1));
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.children);

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = "translateX(-" + current * 100 + "%)";
      dots.forEach((d, i) => d.classList.toggle("active", i === current));
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    prevBtn && prevBtn.addEventListener("click", () => { prev(); restartAutoplay(); });
    nextBtn && nextBtn.addEventListener("click", () => { next(); restartAutoplay(); });

    function startAutoplay() {
      autoplayId = setInterval(next, 6000);
    }
    function restartAutoplay() {
      clearInterval(autoplayId);
      startAutoplay();
    }

    const wrap = document.querySelector(".testimonial-wrap");
    if (wrap) {
      wrap.addEventListener("mouseenter", () => clearInterval(autoplayId));
      wrap.addEventListener("mouseleave", startAutoplay);
    }

    goTo(0);
    startAutoplay();
  }

  /* ------------------------------------------------------------------ */
  /* Galeria: lightbox simples                                           */
  /* ------------------------------------------------------------------ */
  function setupGalleryLightbox() {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;

    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.innerHTML =
      '<div class="lightbox-panel">' +
      '  <button class="lightbox-close" aria-label="Fechar">&times;</button>' +
      '  <div class="lightbox-media"></div>' +
      '  <div class="lightbox-body">' +
      "    <h3></h3>" +
      "    <p></p>" +
      "  </div>" +
      "</div>";
    document.body.appendChild(lightbox);

    const media = lightbox.querySelector(".lightbox-media");
    const titleEl = lightbox.querySelector("h3");
    const descEl = lightbox.querySelector("p");
    const closeBtn = lightbox.querySelector(".lightbox-close");

    function openLightbox(item) {
      titleEl.textContent = item.dataset.title || "";
      descEl.textContent = item.dataset.desc || "";
      media.style.setProperty("--tile-a", item.style.getPropertyValue("--tile-a"));
      media.style.setProperty("--tile-b", item.style.getPropertyValue("--tile-b"));
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    }

    grid.querySelectorAll(".gallery-item").forEach((item) => {
      item.addEventListener("click", () => openLightbox(item));
    });

    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  /* ------------------------------------------------------------------ */
  /* FAQ — acordeão acessível                                             */
  /* ------------------------------------------------------------------ */
  function setupAccordion() {
    const items = document.querySelectorAll(".accordion-item");
    if (!items.length) return;

    items.forEach((item) => {
      const trigger = item.querySelector(".accordion-trigger");
      const panel = item.querySelector(".accordion-panel");
      if (!trigger || !panel) return;

      trigger.addEventListener("click", function () {
        const isOpen = item.classList.contains("open");

        items.forEach((other) => {
          other.classList.remove("open");
          other.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
          other.querySelector(".accordion-panel").style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add("open");
          trigger.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Formulário de contato -> abre o WhatsApp com a mensagem preenchida  */
  /* ------------------------------------------------------------------ */
  function setupContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const nome = form.nome.value.trim();
      const whatsapp = form.whatsapp.value.trim();
      const produto = form.produto.value;
      const mensagem = form.mensagem.value.trim();

      if (!nome || !whatsapp || !mensagem) {
        form.reportValidity();
        return;
      }

      const texto =
        "Olá, Viva Bordados! Me chamo " + nome +
        ". Tenho interesse em: " + produto + "." +
        "\n\nDetalhes: " + mensagem +
        "\n\nMeu WhatsApp para retorno: " + whatsapp;

      const url =
        "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(texto);

      window.open(url, "_blank", "noopener");
      form.reset();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Botão flutuante do WhatsApp                                         */
  /* ------------------------------------------------------------------ */
  function setupWhatsappFloat() {
    const btn = document.getElementById("whatsappFloat");
    if (!btn) return;

    const url =
      "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE);
    btn.setAttribute("href", url);
  }
})();
