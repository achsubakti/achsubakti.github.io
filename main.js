/**
 * Main Editorial Interactions & Content Renderer — Achmad Subakti
 * Ringan, bebas dependensi, dan kompatibel dengan file:// maupun static server.
 */

(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  function escapeHtml(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Mengelola drawer navigasi seluler beserta aksesibilitas keyboard.
   */
  function initMobileDrawer() {
    var openBtn = document.querySelector("[data-nav-open]");
    var closeBtn = document.querySelector("[data-nav-close]");
    var drawer = document.getElementById("mobile-drawer");

    if (!openBtn || !closeBtn || !drawer) return;

    function openDrawer() {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      openBtn.focus();
    }

    openBtn.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        document.body.style.overflow = "";
      });
    });
  }

  /**
   * Animasi kemunculan halus saat elemen memasuki viewport.
   */
  function initScrollReveal() {
    var targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * Filter kategori untuk halaman Portofolio.
   */
  function initCategoryFilters() {
    var groups = document.querySelectorAll("[data-filter-group]");
    groups.forEach(function (group) {
      var groupName = group.getAttribute("data-filter-group");
      var container = document.querySelector('[data-filter-container="' + groupName + '"]');
      if (!container) return;

      var buttons = group.querySelectorAll("[data-filter-btn]");

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var category = btn.getAttribute("data-filter-btn");
          var items = container.querySelectorAll("[data-filter-item]");

          buttons.forEach(function (b) {
            b.classList.remove("is-active");
          });
          btn.classList.add("is-active");

          items.forEach(function (item) {
            var itemCat = item.getAttribute("data-filter-item");
            var shouldShow = category === "semua" || itemCat === category;
            item.style.display = shouldShow ? "" : "none";
          });
        });
      });
    });
  }

  /**
   * Memasang foto potret Beranda dari SITE_CONTENT jika `portraitImage` diisi.
   */
  function renderHomeContent(data) {
    if (!data || !data.profile) return;

    var portraitCanvas = document.querySelector("[data-portrait-canvas]");
    if (portraitCanvas && data.profile.portraitImage && !portraitCanvas.querySelector("img")) {
      portraitCanvas.classList.add("has-image");
      portraitCanvas.innerHTML =
        '<img src="' +
        escapeHtml(data.profile.portraitImage) +
        '" alt="' +
        escapeHtml(data.profile.portraitAlt || "Foto profil Achmad Subakti") +
        '">';
    }
  }

  /**
   * Render halaman Pengalaman dari SITE_CONTENT.
   */
  function renderExperienceContent(data) {
    if (!data || !data.experience) return;
    var profEl = document.querySelector('[data-render="exp-professional"]');
    var orgEl = document.querySelector('[data-render="exp-organization"]');

    function renderList(list) {
      return (list || [])
        .map(function (item) {
          return (
            '<article class="timeline__item">' +
            "<div>" +
            '<div class="timeline__period">' +
            escapeHtml(item.period) +
            "</div>" +
            '<div class="timeline__org">' +
            escapeHtml(item.organization) +
            "</div>" +
            "</div>" +
            "<div>" +
            '<h3 class="timeline__role">' +
            escapeHtml(item.role) +
            "</h3>" +
            "<p>" +
            escapeHtml(item.description) +
            "</p>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    if (profEl) profEl.innerHTML = renderList(data.experience.professional);
    if (orgEl) orgEl.innerHTML = renderList(data.experience.organization);
  }

  /**
   * Render halaman Curriculum Vitae dari SITE_CONTENT.
   */
  function renderCvContent(data) {
    var sheet = document.querySelector('[data-render="cv-sheet"]');
    if (!sheet || !data || !data.cv) return;
    var cv = data.cv;

    var setField = function (attr, val) {
      var el = sheet.querySelector('[data-field="' + attr + '"]');
      if (el && val) el.textContent = val;
    };

    setField("cv-subtitle", cv.subtitle);
    setField("cv-email", cv.email);
    setField("cv-location", cv.location);
    setField("cv-profile-link", cv.profileLink);
    setField("cv-summary", cv.summary);
    setField("cv-skills", cv.skills);
    setField("cv-languages", cv.languages);

    var eduContainer = sheet.querySelector('[data-render="cv-education"]');
    if (eduContainer && Array.isArray(cv.education)) {
      eduContainer.innerHTML = cv.education
        .map(function (edu) {
          return (
            '<div class="cv-entry">' +
            '<div class="cv-entry__date">' +
            escapeHtml(edu.period) +
            "</div>" +
            "<div>" +
            "<strong>" +
            escapeHtml(edu.degree) +
            "</strong>" +
            '<div style="color: var(--color-ink-muted); font-size: 0.94rem;">' +
            escapeHtml(edu.institution) +
            "</div>" +
            (edu.note
              ? '<p style="margin-top: 0.35rem; font-size: 0.92rem;">' + escapeHtml(edu.note) + "</p>"
              : "") +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }

    var expContainer = sheet.querySelector('[data-render="cv-experience"]');
    if (expContainer && Array.isArray(cv.experience)) {
      expContainer.innerHTML = cv.experience
        .map(function (exp) {
          return (
            '<div class="cv-entry">' +
            '<div class="cv-entry__date">' +
            escapeHtml(exp.period) +
            "</div>" +
            "<div>" +
            "<strong>" +
            escapeHtml(exp.role) +
            "</strong>" +
            '<div style="color: var(--color-ink-muted); font-size: 0.94rem;">' +
            escapeHtml(exp.institution) +
            "</div>" +
            '<p style="margin-top: 0.35rem; font-size: 0.92rem;">' +
            escapeHtml(exp.description) +
            "</p>" +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }

    var achContainer = sheet.querySelector('[data-render="cv-achievements"]');
    if (achContainer && Array.isArray(cv.achievements)) {
      achContainer.innerHTML = cv.achievements
        .map(function (ach) {
          return (
            '<div class="cv-entry">' +
            '<div class="cv-entry__date">' +
            escapeHtml(ach.period) +
            "</div>" +
            "<div><strong>" +
            escapeHtml(ach.title) +
            "</strong></div>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  /**
   * Render galeri karya Desain Grafis & Media Sosial pada halaman Portofolio.
   */
  function initPortfolioPage(data) {
    var container = document.querySelector('[data-render="portfolio-designs"]');
    if (!container || !data || !Array.isArray(data.portfolio) || !data.portfolio.length) return;

    container.innerHTML = data.portfolio
      .map(function (item) {
        var mediaHtml = item.image
          ? '<img src="' +
            escapeHtml(item.image) +
            '" alt="' +
            escapeHtml(item.imageAlt || item.title) +
            '" loading="lazy">'
          : "";

        var pubLinkHtml = item.publicationUrl
          ? '<a class="portfolio-card__pub" href="' +
            escapeHtml(item.publicationUrl) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(item.publicationLabel || "Lihat Karya") +
            " ↗</a>"
          : '<span style="font-size: var(--text-xs); color: var(--color-ink-muted);">Publikasi Organisasi</span>';

        return (
          '<article class="card">' +
          '<div class="portfolio-media portfolio-media--poster">' +
          mediaHtml +
          "</div>" +
          '<div class="card__meta">' +
          '<span class="badge badge--navy">' +
          escapeHtml(item.categoryLabel) +
          "</span>" +
          "<span>" +
          escapeHtml(item.year) +
          "</span>" +
          "</div>" +
          '<h3 class="card__title">' +
          escapeHtml(item.title) +
          "</h3>" +
          '<p class="card__excerpt">' +
          escapeHtml(item.summary) +
          "</p>" +
          '<div class="card__footer">' +
          '<span style="font-size: var(--text-xs); font-weight: var(--weight-medium); color: var(--color-ink-muted);">' +
          escapeHtml(item.role) +
          "</span>" +
          pubLinkHtml +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  /**
   * Tombol cetak / simpan PDF serta opsi tautan berkas PDF bila tersedia.
   */
  function initCvActions(data) {
    var printBtn = document.querySelector("[data-print-cv]");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    var downloadLink = document.querySelector("[data-download-cv-pdf]");
    if (downloadLink && data && data.cv && data.cv.pdfDownloadUrl) {
      downloadLink.setAttribute("href", data.cv.pdfDownloadUrl);
      downloadLink.setAttribute("download", "");
      downloadLink.hidden = false;
    }
  }

  /**
   * Validasi dan pengiriman pesan via aplikasi email (mailto) pada halaman Kontak.
   */
  function initContactForm(data) {
    var form = document.querySelector("[data-contact-form]");
    var feedback = document.querySelector("[data-form-feedback]");
    if (!form || !feedback) return;

    var targetEmail =
      (data && data.contact && data.contact.email) || "achmadsubakti2411@gmail.com";

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = form.querySelector('[name="name"]').value.trim();
      var email = form.querySelector('[name="email"]').value.trim();
      var subject = form.querySelector('[name="subject"]').value.trim();
      var message = form.querySelector('[name="message"]').value.trim();

      if (!name || !email || !subject || !message) {
        feedback.textContent = "Mohon lengkapi seluruh kolom sebelum mengirim pesan.";
        feedback.classList.add("is-visible");
        return;
      }

      var mailBody =
        "Nama: " + name + "\nEmail Pengirim: " + email + "\n\nPesan:\n" + message;
      var mailtoUrl =
        "mailto:" +
        encodeURIComponent(targetEmail) +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(mailBody);

      feedback.textContent =
        "Terima kasih, " +
        name +
        ". Membuka aplikasi email Anda untuk mengirimkan pesan ke " +
        targetEmail +
        ".";
      feedback.classList.add("is-visible");
      window.location.href = mailtoUrl;
    });
  }

  /**
   * Menjaga tahun hak cipta di footer tetap mutakhir.
   */
  function updateFooterYear() {
    var yearNodes = document.querySelectorAll("[data-current-year]");
    var currentYear = String(new Date().getFullYear());
    yearNodes.forEach(function (node) {
      node.textContent = currentYear;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var data = window.SITE_CONTENT || null;
    initMobileDrawer();
    renderHomeContent(data);
    initPortfolioPage(data);
    renderExperienceContent(data);
    renderCvContent(data);
    initCategoryFilters();
    initCvActions(data);
    initContactForm(data);
    updateFooterYear();
    initScrollReveal();
  });
})();
