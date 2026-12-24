/* ============================================================================
 * Bio-Link Hub Runtime — Config Hydration, Locked-Topbar 180ms EN/AR Fade,
 * Grouped Clinical CTAs & Auto-Hiding Social Dock
 * ============================================================================ */

(function () {
  "use strict";

  var STORAGE_KEY = "pt_selim_bio_lang";
  var FADE_MS = 180;
  var config = window.SITE_CONFIG;
  if (!config) {
    return;
  }

  var ACTION_ICONS = {
    home:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5"/><path d="M10 21v-6h4v6"/></svg>',
    clinic:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M12 8v6"/><path d="M9 11h6"/><path d="M8 21v-3h8v3"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.6Z"/><path d="M9.5 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.5-.1.7l-.5.6c.5.9 1.2 1.6 2.1 2.1l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.5.3-1.4.4-2.4.1-1.9-.6-3.9-2.6-4.5-4.5-.3-1-.2-1.9.1-2.4Z"/></svg>',
    calendar:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M16 2.5v4"/><path d="M8 2.5v4"/><path d="M3 9.5h18"/><path d="M8.5 14h.01"/><path d="M12 14h.01"/><path d="M15.5 14h.01"/></svg>'
  };

  var SOCIAL_ICONS = {
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/></svg>',
    x:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l16 16"/><path d="M20 4 4 20"/></svg>',
    facebook:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v5h4v-5h3l1-4h-4V8a1 1 0 0 1 1-1Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5"/><path d="M8 8v.01"/><path d="M12 16v-5"/><path d="M12 13a2.5 2.5 0 0 1 5 0v3"/></svg>',
    maps:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    website:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a13 13 0 0 1 0 18"/><path d="M12 3a13 13 0 0 0 0 18"/></svg>'
  };

  var CHEVRON_SVG =
    '<svg class="cta-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';

  var currentLang = "";
  var switchTimer = 0;

  function isSafeExternalUrl(raw) {
    if (typeof raw !== "string") {
      return false;
    }
    return /^https?:\/\//i.test(raw.trim());
  }

  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = (params.get("lang") || "").toLowerCase();
      if (qLang === "ar" || qLang === "en") {
        return qLang;
      }
    } catch (_err) {
      // Ignore query parse failures in restricted environments.
    }

    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "ar" || saved === "en") {
        return saved;
      }
    } catch (_err2) {
      // Ignore storage failures.
    }

    return config.defaultLang === "ar" ? "ar" : "en";
  }

  function renderAvatar() {
    var slot = document.getElementById("avatar-slot");
    if (!slot || !config.avatar) {
      return;
    }
    var inner = slot.querySelector(".avatar-inner");
    if (!inner) {
      return;
    }
    var src = typeof config.avatar.src === "string" ? config.avatar.src.trim() : "";
    if (src) {
      var img = document.createElement("img");
      img.src = src;
      img.alt = config.avatar.alt || "PT. Selim Aktan";
      img.width = 108;
      img.height = 108;
      img.decoding = "async";
      img.onerror = function () {
        inner.innerHTML = "";
        var fallback = document.createElement("span");
        fallback.className = "avatar-monogram";
        fallback.textContent = config.avatar.monogram || "SA";
        inner.appendChild(fallback);
      };
      inner.innerHTML = "";
      inner.appendChild(img);
    }
  }

  function buildActionUrl(item, lang) {
    var base = item.url.trim();
    if (/^https?:\/\/wa\.me\/message\//i.test(base)) {
      return base;
    }
    if (item.whatsappText && item.whatsappText[lang]) {
      var sep = base.indexOf("?") === -1 ? "?" : "&";
      return base + sep + "text=" + encodeURIComponent(item.whatsappText[lang]);
    }
    return base;
  }

  function renderActionCards(containerId, items, lang) {
    var container = document.getElementById(containerId);
    if (!container || !Array.isArray(items)) {
      return;
    }
    container.innerHTML = "";

    items.forEach(function (item) {
      if (!isSafeExternalUrl(item.url)) {
        return;
      }
      var copy = item[lang] || item.en;
      if (!copy) {
        return;
      }

      var link = document.createElement("a");
      link.className = "cta-card";
      if (item.variant && item.variant !== "default") {
        link.classList.add("cta-card--" + item.variant);
      }
      link.href = buildActionUrl(item, lang);
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      var iconWrap = document.createElement("span");
      iconWrap.className = "cta-icon";
      iconWrap.innerHTML = ACTION_ICONS[item.icon] || ACTION_ICONS.calendar;

      var body = document.createElement("span");
      body.className = "cta-body";

      var titleRow = document.createElement("span");
      titleRow.className = "cta-title-row";

      var title = document.createElement("span");
      title.className = "cta-title";
      title.textContent = copy.title;
      titleRow.appendChild(title);

      if (copy.badge) {
        var badge = document.createElement("span");
        badge.className = "cta-badge";
        badge.textContent = copy.badge;
        titleRow.appendChild(badge);
      }

      var sub = document.createElement("span");
      sub.className = "cta-sub";
      sub.textContent = copy.subtitle || "";

      body.appendChild(titleRow);
      body.appendChild(sub);

      link.appendChild(iconWrap);
      link.appendChild(body);
      link.insertAdjacentHTML("beforeend", CHEVRON_SVG);
      container.appendChild(link);
    });
  }

  function renderAllBookingBar(lang) {
    var wrap = document.getElementById("all-booking-wrap");
    var item = config.allBookingLink;
    if (!wrap) {
      return;
    }
    wrap.innerHTML = "";
    if (!item || !isSafeExternalUrl(item.url)) {
      return;
    }
    var copy = item[lang] || item.en;
    var bar = document.createElement("a");
    bar.className = "secondary-link-bar";
    bar.href = item.url.trim();
    bar.target = "_blank";
    bar.rel = "noopener noreferrer";
    bar.innerHTML = ACTION_ICONS.calendar;

    var label = document.createElement("span");
    label.textContent = copy.label;
    bar.appendChild(label);
    wrap.appendChild(bar);
  }

  function renderSpecialties(list) {
    var ul = document.getElementById("specialty-chips");
    if (!ul || !Array.isArray(list)) {
      return;
    }
    ul.innerHTML = "";
    list.forEach(function (label) {
      var li = document.createElement("li");
      li.textContent = label;
      ul.appendChild(li);
    });
  }

  function renderSocials(lang) {
    var section = document.getElementById("social-section");
    var dock = document.getElementById("social-dock");
    if (!section || !dock || !Array.isArray(config.socials)) {
      return;
    }

    var active = config.socials.filter(function (s) {
      return isSafeExternalUrl(s.url);
    });

    dock.innerHTML = "";
    if (active.length === 0) {
      section.hidden = true;
      return;
    }

    active.forEach(function (s) {
      var labelText = (s.label && (s.label[lang] || s.label.en)) || s.id;
      var a = document.createElement("a");
      a.className = "social-btn";
      a.href = s.url.trim();
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", labelText);
      a.title = labelText;
      a.innerHTML = SOCIAL_ICONS[s.id] || SOCIAL_ICONS.website;
      dock.appendChild(a);
    });
    section.hidden = false;
  }

  function syncToggleButtons(safeLang) {
    var buttons = document.querySelectorAll(".lang-btn[data-lang]");
    buttons.forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === safeLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function commitLanguageDom(safeLang, updateUrl) {
    var copy = (config.identity && config.identity[safeLang]) || config.identity.en;
    var root = document.documentElement;

    currentLang = safeLang;
    root.lang = safeLang;
    root.dir = safeLang === "ar" ? "rtl" : "ltr";
    document.title = copy.pageTitle;

    var mappings = {
      "status-pill-text": copy.statusPill,
      "credential-tag": copy.credentialTag,
      "profile-name": copy.name,
      "profile-subtitle": copy.subtitle,
      "book-section-heading": copy.bookSectionHeading,
      "contact-section-heading": copy.contactSectionHeading,
      "social-heading": copy.socialHeading,
      "footer-disclaimer": copy.footerDisclaimer,
      "footer-subnote": copy.footerSubnote
    };

    Object.keys(mappings).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.textContent = mappings[id];
      }
    });

    renderSpecialties(copy.specialties);
    renderActionCards("booking-actions-list", config.bookingActions, safeLang);
    renderAllBookingBar(safeLang);
    renderActionCards("contact-actions-list", config.directContactActions, safeLang);
    renderSocials(safeLang);
    syncToggleButtons(safeLang);

    try {
      window.localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (_err) {
      // Ignore storage restrictions.
    }

    if (updateUrl && window.history && window.history.replaceState) {
      try {
        var url = new URL(window.location.href);
        if (safeLang === "ar") {
          url.searchParams.set("lang", "ar");
        } else {
          url.searchParams.delete("lang");
        }
        window.history.replaceState({}, "", url.toString());
      } catch (_err2) {
        // Ignore history restrictions on file:// origins.
      }
    }
  }

  function applyLanguage(lang, updateUrl, animate) {
    var safeLang = lang === "ar" ? "ar" : "en";
    var wrap = document.getElementById("lang-transition-wrap");

    if (safeLang === currentLang) {
      return;
    }

    if (!animate || !wrap || prefersReducedMotion()) {
      commitLanguageDom(safeLang, updateUrl);
      return;
    }

    syncToggleButtons(safeLang);
    if (switchTimer) {
      window.clearTimeout(switchTimer);
    }
    wrap.classList.add("is-switching");
    switchTimer = window.setTimeout(function () {
      commitLanguageDom(safeLang, updateUrl);
      window.requestAnimationFrame(function () {
        wrap.classList.remove("is-switching");
      });
      switchTimer = 0;
    }, FADE_MS);
  }

  function init() {
    renderAvatar();
    applyLanguage(detectInitialLang(), false, false);

    var buttons = document.querySelectorAll(".lang-btn[data-lang]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"), true, true);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
