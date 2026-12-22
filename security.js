/**
 * Client-side hardening for Insanesec static storefront.
 */
(function (global) {
  "use strict";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeYoutubeId(id) {
    if (!id || typeof id !== "string") return null;
    var trimmed = id.trim();
    if (!/^[A-Za-z0-9_-]{11}$/.test(trimmed)) return null;
    return trimmed;
  }

  function hardenExternalLinks(root) {
    var scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll('a[target="_blank"]').forEach(function (anchor) {
      var parts = (anchor.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
      if (parts.indexOf("noopener") === -1) parts.push("noopener");
      if (parts.indexOf("noreferrer") === -1) parts.push("noreferrer");
      anchor.setAttribute("rel", parts.join(" "));
    });
  }

  function safeCartLabel(name) {
    var s = String(name || "Item").replace(/[\x00-\x1f\x7f]/g, "");
    return s.slice(0, 120) || "Item";
  }

  function init() {
    hardenExternalLinks(document);
    document.addEventListener(
      "click",
      function (e) {
        var t = e.target && e.target.closest ? e.target.closest("a[href^='javascript:']") : null;
        if (t) e.preventDefault();
      },
      true
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  global.isecSecurity = {
    escapeHtml: escapeHtml,
    sanitizeYoutubeId: sanitizeYoutubeId,
    hardenExternalLinks: hardenExternalLinks,
    safeCartLabel: safeCartLabel,
  };
})(window);