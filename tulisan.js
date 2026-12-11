/**
 * ============================================================================
 * MODUL HALAMAN TULISAN DAN PEMIKIRAN (Arsip Publikasi + Catatan Pribadi)
 * ============================================================================
 */

(function () {
  "use strict";

  function escapeHtml(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderPublicationsArchive() {
    var data = window.PUBLICATIONS_ARCHIVE;
    if (!data) return;

    var filterBar = document.querySelector("[data-archive-filters]");
    var articlesGrid = document.querySelector("[data-archive-articles]");
    var mediaGrid = document.querySelector("[data-archive-media]");

    if (filterBar && Array.isArray(data.categories)) {
      filterBar.innerHTML = data.categories
        .map(function (cat, idx) {
          var activeClass = idx === 0 ? " is-active" : "";
          return (
            '<button class="filter-btn' +
            activeClass +
            '" type="button" data-archive-filter="' +
            escapeHtml(cat.id) +
            '">' +
            escapeHtml(cat.label) +
            "</button>"
          );
        })
        .join("");
    }

    function drawArticles(activeCategory) {
      if (!articlesGrid || !Array.isArray(data.featuredArticles)) return;
      var filtered = data.featuredArticles.filter(function (item) {
        return activeCategory === "semua" || item.category === activeCategory;
      });

      if (!filtered.length) {
        articlesGrid.innerHTML =
          '<div class="empty-state" style="grid-column: 1 / -1;">' +
          '<p class="empty-state__text">Belum ada artikel pilihan pada kategori ini.</p>' +
          "</div>";
        return;
      }

      articlesGrid.innerHTML = filtered
        .map(function (art) {
          return (
            '<article class="card">' +
            '<div class="card__meta">' +
            '<span class="badge badge--navy">' +
            escapeHtml(art.categoryLabel) +
            "</span>" +
            "<span>" +
            escapeHtml(art.date || "") +
            "</span>" +
            "</div>" +
            '<h3 class="card__title">' +
            escapeHtml(art.title) +
            "</h3>" +
            '<p class="card__excerpt">' +
            escapeHtml(art.summary) +
            "</p>" +
            '<div class="card__footer">' +
            '<span style="font-size: var(--text-xs); font-weight: var(--weight-semibold); color: var(--color-ink-muted);">' +
            escapeHtml(art.media) +
            "</span>" +
            '<a class="link-arrow" href="' +
            escapeHtml(art.url) +
            '" target="_blank" rel="noopener noreferrer">Baca Artikel ↗</a>' +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    if (articlesGrid) {
      drawArticles("semua");
    }

    if (filterBar) {
      filterBar.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-archive-filter]");
        if (!btn) return;

        filterBar.querySelectorAll("[data-archive-filter]").forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
        drawArticles(btn.getAttribute("data-archive-filter"));
      });
    }

    if (mediaGrid && Array.isArray(data.mediaChannels)) {
      mediaGrid.innerHTML = data.mediaChannels
        .map(function (channel) {
          var listHtml = (channel.articles || [])
            .map(function (item) {
              return (
                '<li class="media-card__item">' +
                '<a class="media-card__item-link" href="' +
                escapeHtml(item.url) +
                '" target="_blank" rel="noopener noreferrer">' +
                escapeHtml(item.title) +
                "</a>" +
                '<span class="media-card__item-date">' +
                escapeHtml(item.date || "") +
                "</span>" +
                "</li>"
              );
            })
            .join("");

          return (
            '<article class="media-card">' +
            '<div class="media-card__head">' +
            "<div>" +
            '<h3 class="media-card__title">' +
            escapeHtml(channel.name) +
            "</h3>" +
            '<div class="media-card__role">' +
            escapeHtml(channel.role) +
            "</div>" +
            "</div>" +
            "</div>" +
            '<p class="media-card__desc">' +
            escapeHtml(channel.description) +
            "</p>" +
            '<ul class="media-card__list">' +
            listHtml +
            "</ul>" +
            '<div class="media-card__foot">' +
            '<a class="btn btn--outline btn--sm" href="' +
            escapeHtml(channel.archiveUrl) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(channel.archiveLabel) +
            " ↗</a>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }
  }

  function sortNotesNewestFirst(notes) {
    return (notes || []).slice().sort(function (a, b) {
      var da = a.isoDate || "";
      var db = b.isoDate || "";
      if (da === db) return 0;
      return db > da ? 1 : -1;
    });
  }

  function renderPersonalNotesList() {
    var container = document.querySelector("[data-personal-notes]");
    var filterBar = document.querySelector("[data-notes-filters]");
    if (!container) return;

    var rawNotes = Array.isArray(window.CATATAN_PRIBADI) ? window.CATATAN_PRIBADI : [];
    var notes = sortNotesNewestFirst(rawNotes);

    function drawNotes(activeCategory) {
      if (!notes.length) {
        if (filterBar) filterBar.hidden = true;
        container.innerHTML =
          '<div class="empty-state" style="grid-column: 1 / -1;">' +
          '<span class="empty-state__label">Sedang Disiapkan</span>' +
          '<p class="empty-state__text">Ruang ini sedang disiapkan untuk gagasan-gagasan yang akan datang. Setiap tulisan akan diterbitkan ketika telah siap, tanpa terikat jadwal publikasi.</p>' +
          "</div>";
        return;
      }

      if (filterBar) filterBar.hidden = false;
      var filtered = notes.filter(function (item) {
        return activeCategory === "semua" || item.category === activeCategory;
      });

      if (!filtered.length) {
        container.innerHTML =
          '<div class="empty-state" style="grid-column: 1 / -1;">' +
          '<p class="empty-state__text">Belum ada tulisan pada kategori ini.</p>' +
          "</div>";
        return;
      }

      container.innerHTML = filtered
        .map(function (note) {
          return (
            '<article class="card">' +
            '<div class="card__meta">' +
            '<span class="badge badge--navy">' +
            escapeHtml(note.categoryLabel || note.category) +
            "</span>" +
            "<span>" +
            escapeHtml(note.date || "") +
            "</span>" +
            "</div>" +
            '<h3 class="card__title">' +
            escapeHtml(note.title) +
            "</h3>" +
            '<p class="card__excerpt">' +
            escapeHtml(note.excerpt || "") +
            "</p>" +
            '<div class="card__footer">' +
            '<span style="font-size: var(--text-xs); font-weight: var(--weight-medium); color: var(--color-ink-muted);">' +
            escapeHtml(note.readingTime || "") +
            "</span>" +
            '<a class="link-arrow" href="baca.html?id=' +
            encodeURIComponent(note.id) +
            '">Baca Tulisan →</a>' +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    drawNotes("semua");

    if (filterBar) {
      filterBar.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-notes-filter]");
        if (!btn) return;

        filterBar.querySelectorAll("[data-notes-filter]").forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
        drawNotes(btn.getAttribute("data-notes-filter"));
      });
    }
  }

  function renderPersonalNoteReader() {
    var reader = document.querySelector("[data-personal-reader]");
    if (!reader) return;

    var notes = Array.isArray(window.CATATAN_PRIBADI) ? window.CATATAN_PRIBADI : [];
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id") || (window.location.hash ? decodeURIComponent(window.location.hash.slice(1)) : "");

    var note = notes.find(function (n) {
      return n.id === id;
    });

    if (!note) {
      reader.innerHTML =
        '<div class="article-reader__topbar">' +
        '<a class="article-reader__back" href="tulisan.html#catatan-pribadi">← Kembali ke Daftar Tulisan</a>' +
        "</div>" +
        '<div class="empty-state">' +
        '<span class="empty-state__label">Sedang Disiapkan</span>' +
        '<p class="empty-state__text">Ruang ini sedang disiapkan untuk gagasan-gagasan yang akan datang. Setiap tulisan akan diterbitkan ketika telah siap, tanpa terikat jadwal publikasi.</p>' +
        "</div>";
      return;
    }

    document.title = note.title + " — Achmad Subakti";

    var bodyBlocks = (note.body || [])
      .map(function (block, idx) {
        if (typeof block === "string") {
          if (note.isPoem) {
            return '<div class="article-poem">' + escapeHtml(block) + "</div>";
          }
          var cls = idx === 0 ? ' class="drop-cap"' : "";
          return "<p" + cls + ">" + escapeHtml(block) + "</p>";
        }
        if (block && block.quote) {
          return '<blockquote class="article-reader__quote">' + escapeHtml(block.quote) + "</blockquote>";
        }
        if (block && block.heading) {
          var subParagraphs = (block.paragraphs || [])
            .map(function (p) {
              return "<p>" + escapeHtml(p) + "</p>";
            })
            .join("");
          return "<h2>" + escapeHtml(block.heading) + "</h2>" + subParagraphs;
        }
        return "";
      })
      .join("");

    reader.innerHTML =
      '<div class="article-reader__topbar">' +
      '<a class="article-reader__back" href="tulisan.html#catatan-pribadi">← Kembali ke Catatan Pribadi</a>' +
      '<span class="badge badge--navy">' +
      escapeHtml(note.categoryLabel || note.category) +
      "</span>" +
      "</div>" +
      '<header class="article-reader__header">' +
      '<div class="article-reader__meta">' +
      "<span>Oleh: Achmad Subakti</span>" +
      (note.date ? "<span>·</span><span>" + escapeHtml(note.date) + "</span>" : "") +
      (note.readingTime ? "<span>·</span><span>" + escapeHtml(note.readingTime) + "</span>" : "") +
      "</div>" +
      '<h1 class="article-reader__title">' +
      escapeHtml(note.title) +
      "</h1>" +
      (note.excerpt ? '<p class="article-reader__abstract">' + escapeHtml(note.excerpt) + "</p>" : "") +
      "</header>" +
      '<div class="article-reader__body">' +
      bodyBlocks +
      "</div>";
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderPublicationsArchive();
    renderPersonalNotesList();
    renderPersonalNoteReader();
  });
})();
