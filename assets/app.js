/* ==========================================================================
   Zuyan Liu — Site Interactions & Publication Rendering
   ========================================================================== */

(function () {
  "use strict";

  // ------------------------------------------------------------------ Theme
  function getPreferredTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch (e) {}
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.setAttribute(
        "title",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  function initThemeToggle() {
    applyTheme(getPreferredTheme());
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // --------------------------------------------------------------- Lightbox
  function initLightbox() {
    var overlay = document.createElement("div");
    overlay.className = "lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML =
      '<div class="lightbox-inner">' +
        '<button type="button" class="lightbox-close" aria-label="Close preview">&times;</button>' +
        '<img alt="" />' +
        '<div class="lightbox-caption"></div>' +
      '</div>';
    document.body.appendChild(overlay);

    var imgEl = overlay.querySelector("img");
    var capEl = overlay.querySelector(".lightbox-caption");
    var closeBtn = overlay.querySelector(".lightbox-close");

    function close() {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function open(src, caption) {
      imgEl.src = src;
      imgEl.alt = caption || "";
      capEl.textContent = caption || "";
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) close();
    });

    document.addEventListener("click", function (e) {
      var media = e.target.closest(".pub-media[data-preview-src]");
      if (!media) return;
      open(media.getAttribute("data-preview-src"), media.getAttribute("data-preview-title"));
    });
  }

  // ------------------------------------------------------- Render Utilities
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderAuthor(raw) {
    var match = raw.match(/^(.+?)([*†‡]+)?$/);
    var baseName = match ? match[1].trim() : raw.trim();
    var marker = match && match[2] ? match[2] : "";
    var markerHtml = marker
      ? marker.indexOf("†") !== -1
        ? "<sup>" + escapeHtml(marker) + "</sup>"
        : escapeHtml(marker)
      : "";

    if (baseName === "Zuyan Liu") {
      return '<span class="me">Zuyan Liu</span>' + markerHtml;
    }

    var link = window.AUTHOR_LINKS && window.AUTHOR_LINKS[baseName];
    if (link) {
      return (
        '<a href="' +
        escapeHtml(link) +
        '" target="_blank" rel="noopener">' +
        escapeHtml(baseName) +
        "</a>" +
        markerHtml
      );
    }
    return escapeHtml(baseName) + markerHtml;
  }

  function renderPubItem(pub) {
    var hasMedia = Boolean(pub.media && pub.media.src);
    var primaryUrl = pub.links && pub.links.length > 0 ? pub.links[0].url : null;

    var mediaHtml = "";
    if (hasMedia) {
      if (pub.media.type === "video") {
        mediaHtml =
          '<div class="pub-media is-video">' +
            '<video autoplay loop muted playsinline preload="metadata">' +
              '<source src="' + escapeHtml(pub.media.src) + '" type="video/mp4">' +
            "</video>" +
          "</div>";
      } else {
        mediaHtml =
          '<div class="pub-media" data-preview-src="' +
          escapeHtml(pub.media.src) +
          '" data-preview-title="' +
          escapeHtml(pub.title) +
          '">' +
            '<img src="' +
            escapeHtml(pub.media.src) +
            '" alt="' +
            escapeHtml(pub.media.alt || pub.title) +
            '" loading="lazy">' +
          "</div>";
      }
    }

    var titleHtml = primaryUrl
      ? '<a href="' + escapeHtml(primaryUrl) + '" target="_blank" rel="noopener">' + escapeHtml(pub.title) + "</a>"
      : escapeHtml(pub.title);

    var authorsHtml = "";
    if (pub.authors && pub.authors.length > 0) {
      authorsHtml = '<div class="pub-authors">' + pub.authors.map(renderAuthor).join(", ") + "</div>";
    } else if (pub.orgLine) {
      authorsHtml = '<div class="pub-authors">' + escapeHtml(pub.orgLine) + "</div>";
    }

    var venueCls = pub.kind === "report" ? "pub-venue is-report" : "pub-venue";
    var venueLabel = pub.kind === "report" ? pub.venueShort + ", " + pub.year : pub.venueShort;
    var venueTitleAttr = pub.venueFull ? ' title="' + escapeHtml(pub.venueFull) + '"' : "";

    var badgesHtml = "";
    if (pub.badges && pub.badges.length > 0) {
      badgesHtml = pub.badges
        .map(function (b) {
          if (b.url) {
            return (
              '<a class="pill-award" href="' +
              escapeHtml(b.url) +
              '" target="_blank" rel="noopener">' +
              escapeHtml(b.label) +
              "</a>"
            );
          }
          return '<span class="pill-award">' + escapeHtml(b.label) + "</span>";
        })
        .join("");
    }

    var linksHtml = "";
    if (pub.links && pub.links.length > 0) {
      linksHtml =
        '<div class="pub-links">' +
        pub.links
          .map(function (l) {
            return (
              '<a href="' +
              escapeHtml(l.url) +
              '" target="_blank" rel="noopener">' +
              escapeHtml(l.label) +
              "</a>"
            );
          })
          .join("") +
        "</div>";
    }

    var summaryHtml = pub.summary ? '<p class="pub-summary">' + escapeHtml(pub.summary) + "</p>" : "";

    return (
      '<article class="pub-item' + (hasMedia ? "" : " no-media") + '" id="pub-' + escapeHtml(pub.id) + '">' +
        mediaHtml +
        '<div class="pub-body">' +
          '<h3 class="pub-title">' + titleHtml + "</h3>" +
          authorsHtml +
          '<div class="pub-meta">' +
            '<span class="' + venueCls + '"' + venueTitleAttr + ">" + escapeHtml(venueLabel) + "</span>" +
            badgesHtml +
            linksHtml +
          "</div>" +
          summaryHtml +
        "</div>" +
      "</article>"
    );
  }

  // ------------------------------------------------------- Home Page Render
  function initHomePage() {
    var reportsContainer = document.getElementById("selected-reports");
    var papersContainer = document.getElementById("selected-papers");
    if (!reportsContainer || !papersContainer || !window.PUBLICATIONS) return;

    var selectedReports = window.PUBLICATIONS.filter(function (p) {
      return p.selected && p.kind === "report";
    });
    var selectedPapers = window.PUBLICATIONS.filter(function (p) {
      return p.selected && p.kind !== "report";
    });

    reportsContainer.innerHTML = selectedReports.map(renderPubItem).join("");
    papersContainer.innerHTML = selectedPapers.map(renderPubItem).join("");
  }

  // -------------------------------------------------- Researches Page Render
  function initResearchesPage() {
    var mount = document.getElementById("researches-mount");
    if (!mount || !window.PUBLICATIONS) return;

    var sections = [];

    window.RESEARCH_THEMES.forEach(function (theme) {
      var items = window.PUBLICATIONS
        .filter(function (p) { return p.theme === theme.id; })
        .slice()
        .sort(function (a, b) {
          var da = a.sortDate || String(a.year);
          var db = b.sortDate || String(b.year);
          return db.localeCompare(da);
        });

      if (items.length === 0) return;

      sections.push(
        '<section class="research-block" id="theme-' + escapeHtml(theme.id) + '">' +
          "<h2>" + escapeHtml(theme.title) + "</h2>" +
          '<div class="pub-list">' +
            items.map(renderPubItem).join("") +
          "</div>" +
        "</section>"
      );
    });

    mount.innerHTML = sections.join("");
  }

  // ------------------------------------------------------------------- Boot
  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initLightbox();
    initHomePage();
    initResearchesPage();
  });
})();
