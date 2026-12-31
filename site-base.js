/**
 * GitHub Pages project-site support: user.github.io/REPO/ paths.
 * Custom domain (e.g. insanesec.xyz via CNAME) uses base "/".
 */
(function () {
  "use strict";
  var host = location.hostname || "";
  var path = location.pathname || "/";
  var base = "";

  if (host.endsWith(".github.io")) {
    var parts = path.split("/").filter(Boolean);
    if (parts.length && parts[0].indexOf(".") === -1) {
      base = "/" + parts[0] + "/";
    }
  }

  window.INSANESEC_BASE = base;

  if (base) {
    var tag = document.createElement("base");
    tag.href = base;
    document.head.prepend(tag);
  }
})();