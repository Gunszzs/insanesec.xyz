(function () {
  var root = document.querySelector(".isec");
  if (!root) return;

  /* Showcase slideshow */
  (function () {
    var track = document.getElementById("rrs-track");
    if (!track) return;
    var slides = track.querySelectorAll(".rr");
    var dots   = document.querySelectorAll(".rrs-dot");
    var total  = slides.length;
    var cur    = 0;
    var timer;

    function go(n) {
      cur = ((n % total) + total) % total;
      track.style.transform = "translateX(-" + (cur * 100) + "%)";
      dots.forEach(function (d, i) {
        d.classList.toggle("active", i === cur);
        d.setAttribute("aria-selected", i === cur ? "true" : "false");
      });
    }

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(function () { go(cur + 1); }, 5000);
    }

    var prev = document.getElementById("rrs-prev");
    var next = document.getElementById("rrs-next");
    if (prev) prev.addEventListener("click", function () { go(cur - 1); resetTimer(); });
    if (next) next.addEventListener("click", function () { go(cur + 1); resetTimer(); });
    dots.forEach(function (d) {
      d.addEventListener("click", function () { go(parseInt(d.dataset.slide, 10)); resetTimer(); });
    });

    /* Swipe support */
    var sx = 0;
    track.addEventListener("pointerdown", function (e) { sx = e.clientX; });
    track.addEventListener("pointerup",   function (e) {
      var dx = e.clientX - sx;
      if (Math.abs(dx) > 40) { go(dx < 0 ? cur + 1 : cur - 1); resetTimer(); }
    });

    resetTimer();
  }());

  /* Product store (tabs + gallery + hero) */
  (function () {
    var grids = {
      rlbot: document.getElementById("grid-rlbot"),
      rlswitchv2: document.getElementById("grid-rlswitchv2"),
      finalsswitchv2: document.getElementById("grid-finalsswitchv2"),
      fortniteswitchv2: document.getElementById("grid-fortniteswitchv2"),
      spoofer: document.getElementById("grid-spoofer"),
      surfsharkvpn: document.getElementById("grid-surfsharkvpn"),
      spotifylifetime: document.getElementById("grid-spotifylifetime"),
      insanesecnet: document.getElementById("grid-insanesecnet"),
      insanesecapi: document.getElementById("grid-insanesecapi"),
      homeholderapi: document.getElementById("grid-homeholderapi")
    };
    var labels = {
      rlbot: "Insanesec RL bot · updating — prices in EUR",
      rlswitchv2: "RL Switch V2 · prices in EUR",
      finalsswitchv2: "Finals Switch V2 · prices in EUR",
      fortniteswitchv2: "Fortnite Switch V2 · prices in EUR",
      spoofer: "Insanesec Spoofer & Cleaner · prices in EUR",
      surfsharkvpn: "VPN · prices in EUR",
      spotifylifetime: "Lifetime Spotify · prices in EUR",
      insanesecnet: "Insanesec Net · prices in EUR",
      insanesecapi: "Insanesec API · prices in EUR",
      homeholderapi: "Homeholder API · prices in EUR"
    };
    var heroCovers = {
      rlswitchv2: "ast-cover--rlswitch",
      finalsswitchv2: "ast-cover--finals",
      fortniteswitchv2: "ast-cover--fortnite",
      rlbot: "ast-cover--rlbot",
      spoofer: "ast-cover--spoofer",
      surfsharkvpn: "ast-cover--vpn",
      spotifylifetime: "ast-cover--spotify",
      insanesecnet: "ast-cover--net",
      insanesecapi: "ast-cover--api",
      homeholderapi: "ast-cover--homeholder"
    };
    var heroMeta = {
      rlswitchv2: { name: "RL Switch V2", status: "UNDETECTED", online: false, tagline: "Weekly, monthly and lifetime keys with instant delivery." },
      finalsswitchv2: { name: "Finals Switch V2", status: "UNDETECTED", online: false, tagline: "Crash Switch for The Finals. Weekly, monthly and lifetime keys." },
      fortniteswitchv2: { name: "Fortnite Switch V2", status: "UNDETECTED", online: false, tagline: "Crash Switch for Fortnite. Weekly, monthly and lifetime keys." },
      rlbot: { name: "Insanesec RL Bot", status: "UPDATING", online: false, updating: true, tagline: "We're pushing a new build. Plans stay listed for reference — checkout is disabled for now." },
      spoofer: { name: "Insanesec Spoofer & Cleaner", status: "UNDETECTED", online: false, tagline: "EAC spoofer for Fortnite, Rust and all Easy Anti-Cheat games — monthly and lifetime keys." },
      surfsharkvpn: { name: "VPN", status: "ONLINE", online: true, tagline: "Choose any server location. On a static IP or after a ban and don't want to manage IP yourself? Run VPN with the spoofer so EAC won't flag you. Lifetime €15." },
      spotifylifetime: { name: "Lifetime Spotify", status: "ONLINE", online: true, tagline: "Spotify Premium for life — ad-free, offline, unlimited skips. €25 one-time." },
      insanesecnet: { name: "Insanesec Net", status: "ONLINE", online: true, tagline: "15 monthly plans across Basic → Ultra tiers." },
      insanesecapi: { name: "Insanesec API", status: "ONLINE", online: true, tagline: "API-based stress testing — same tiers & add-ons as Net." },
      homeholderapi: { name: "Homeholder API", status: "ONLINE", online: true, tagline: "DNS & NTP reflection lists — monthly API plans from €35." }
    };
    var pickPrimary = { rlswitchv2: "rlswitchv2", finalsswitchv2: "finalsswitchv2", fortniteswitchv2: "fortniteswitchv2", rlbot: "rlbot", spoofer: "spoofer", surfsharkvpn: "surfsharkvpn", spotifylifetime: "spotifylifetime", insanesecnet: "insanesecnet", insanesecapi: "insanesecapi", homeholderapi: "homeholderapi" };

    function setStoreHero(product) {
      var visual = document.getElementById("ast-store-hero-visual");
      var statusEl = document.getElementById("ast-store-hero-status");
      var nameEl = document.getElementById("ast-store-hero-name");
      var tagEl = document.getElementById("ast-store-hero-tagline");
      var meta = heroMeta[product] || heroMeta.spoofer;
      var cover = heroCovers[product] || heroCovers.spoofer;
      if (visual) {
        visual.className = "ast-store-hero__visual ast-cover " + cover;
      }
      if (statusEl) {
        statusEl.textContent = meta.status;
        statusEl.classList.toggle("is-online", !!meta.online);
        statusEl.classList.toggle("is-updating", !!meta.updating);
      }
      if (nameEl) nameEl.textContent = meta.name;
      if (tagEl) tagEl.textContent = meta.tagline;
    }

    function selectStoreProduct(product, sourceTab) {
      if (!product || !grids[product]) product = "spoofer";
      document.querySelectorAll(".prod-tab").forEach(function (t) {
        var on = t.dataset.product === product;
        t.classList.toggle("active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
      Object.keys(grids).forEach(function (k) {
        if (grids[k]) grids[k].style.display = k === product ? "" : "none";
      });
      var pickKey = pickPrimary[product] || product;
      document.querySelectorAll(".ast-store-pick").forEach(function (btn) {
        var on = btn.dataset.product === pickKey;
        btn.classList.toggle("active", on);
        btn.setAttribute("aria-selected", on ? "true" : "false");
      });
      var sub = document.getElementById("products-sub");
      if (sub) sub.textContent = labels[product] || labels.spoofer;
      setStoreHero(product);
      if (sourceTab && sourceTab.focus) sourceTab.focus();
    }

    document.querySelectorAll(".prod-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        selectStoreProduct(tab.dataset.product, tab);
      });
    });

    document.querySelectorAll(".ast-store-pick").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.dataset.product;
        var tab = document.querySelector('.prod-tab[data-product="' + id + '"]');
        if (tab) selectStoreProduct(id, tab);
        else selectStoreProduct(id, btn);
      });
    });

    selectStoreProduct("spoofer");
  }());

  /* Tier sub-tabs (Insanesec Net) */
  document.querySelectorAll(".tier-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var tier = tab.dataset.tier;
      document.querySelectorAll(".tier-tab").forEach(function (t) {
        t.classList.toggle("active", t === tab);
      });
      var tiers = ["basic", "vip", "vipplus", "ultimate", "ultra"];
      tiers.forEach(function (t) {
        var el = document.getElementById("tier-" + t);
        if (el) el.style.display = t === tier ? "" : "none";
      });
    });
  });

  /* Tier sub-tabs (Insanesec API) */
  document.querySelectorAll(".tier-tab-api").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var tier = tab.dataset.tierApi;
      document.querySelectorAll(".tier-tab-api").forEach(function (t) {
        t.classList.toggle("active", t === tab);
      });
      var tiers = ["basic", "vip", "vipplus", "ultimate", "ultra"];
      tiers.forEach(function (t) {
        var el = document.getElementById("api-tier-" + t);
        if (el) el.style.display = t === tier ? "" : "none";
      });
    });
  });

  var splash = document.getElementById("isec-splash");
  var sp = document.getElementById("isec-sp");
  var bar = document.getElementById("isec-sbi");
  var sc = document.getElementById("isec-sc");
  var seen = false;
  try { seen = sessionStorage.getItem("isec"); } catch (e) {}
  function done() {
    if (!splash) return;
    splash.classList.add("out");
    setTimeout(function () { splash.remove(); }, 950);
  }
  var astrionLayout = root.classList.contains("isec--astrion");
  if (astrionLayout && splash) splash.remove();

  if (!splash) {
    /* already gone */
  } else if (seen) {
    splash.remove();
  } else if (astrionLayout) {
    splash.remove();
  } else {
    try { sessionStorage.setItem("isec", "1"); } catch (e) {}
    var lines = ["> booting insanesec core", "> verifying license server", "> establishing secure tunnel", "> loading storefront", "> access granted"];
    var li = 0, p = 0;
    var iv = setInterval(function () {
      p = Math.min(100, p + Math.random() * 9 + 2);
      sp.textContent = Math.floor(p) + "%";
      bar.style.width = p + "%";
      var n = Math.min(lines.length, Math.floor(p / 20) + 1);
      while (li < n) sc.innerHTML += lines[li++] + "<br>";
      if (p >= 100) { clearInterval(iv); setTimeout(done, 350); }
    }, 90);
  }

  root.querySelectorAll("[data-toggle]").forEach(function (row) {
    row.addEventListener("click", function () { row.classList.toggle("on"); });
  });

  var cur = document.getElementById("isec-cur");
  var scene = root.querySelector(".scene");
  if (!astrionLayout) {
    window.addEventListener("mousemove", function (e) {
      if (cur) cur.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
      if (scene) scene.style.transform = "translate(" + ((e.clientX / innerWidth - 0.5) * -24) + "px," + ((e.clientY / innerHeight - 0.5) * -14) + "px)";
    });
  }

  var legal = document.getElementById("isec-legal");
  var body = document.getElementById("isec-legal-body");
  function closeLegal() { if (legal) legal.classList.remove("on"); }
  root.querySelectorAll("[data-lg]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var tpl = document.getElementById("isec-lg-" + a.getAttribute("data-lg"));
      if (!tpl || !body || !legal) return;
      body.innerHTML = tpl.innerHTML;
      legal.classList.add("on");
    });
  });
  var closeBtn = document.getElementById("isec-legal-close");
  if (closeBtn) closeBtn.addEventListener("click", closeLegal);
  if (legal) legal.addEventListener("click", function (e) { if (e.target === legal) closeLegal(); });
  window.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLegal(); });

  var top = document.getElementById("isec-top");
  var prog = document.getElementById("isec-progress");
  window.addEventListener("scroll", function () {
    var h = document.documentElement;
    var max = (h.scrollHeight - h.clientHeight) || 1;
    if (prog) prog.style.width = (h.scrollTop / max * 100) + "%";
    if (top) top.classList.toggle("on", h.scrollTop > 700);
  });
  if (top) top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  var canvas = document.getElementById("isec-fx");
  if (!astrionLayout && canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, ps = [];
    function resize() { W = canvas.width = root.clientWidth; H = canvas.height = root.clientHeight; }
    resize();
    window.addEventListener("resize", resize);
    for (var i = 0; i < 70; i++) ps.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + 0.5, v: Math.random() * 0.7 + 0.2, s: Math.random() * 0.6 - 0.3 });
    (function frame() {
      ctx.clearRect(0, 0, W, H);
      ps.forEach(function (q) {
        q.y -= q.v; q.x += q.s;
        if (q.y < -5) { q.y = H + 5; q.x = Math.random() * W; }
        ctx.beginPath();
        ctx.arc(q.x, q.y, q.r, 0, 7);
        ctx.fillStyle = "rgba(255,10,42," + (0.15 + q.r * 0.2) + ")";
        ctx.fill();
      });
      requestAnimationFrame(frame);
    })();
  }

  var counters = root.querySelectorAll(".ast-stat-grid [data-n]");
  counters.forEach(function (el) {
    var n = +el.dataset.n;
    if (!isNaN(n)) el.textContent = n >= 1000 ? Math.round(n / 1000) + "K" : String(Math.round(n));
  });
  if ("IntersectionObserver" in window && !astrionLayout) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target, n = +el.dataset.n, s = 0, step = Math.max(1, n / 60);
        var t = setInterval(function () {
          s += step;
          if (s >= n) { s = n; clearInterval(t); }
          el.textContent = Math.round(s).toLocaleString();
        }, 25);
        so.unobserve(el);
      });
    });
    counters.forEach(function (el) { so.observe(el); });
  }
})();

  // --- Static UI handlers (nav/currency/cart) for GitHub Pages ---
  (function () {
    // Mobile menu
    var mobileBtn = document.getElementById("mobile-menu-btn");
    var mobileMenu = document.getElementById("mobile-menu");
    var iconOpen = document.getElementById("menu-icon-open");
    var iconClose = document.getElementById("menu-icon-close");
    function setMobile(open) {
      if (!mobileMenu) return;
      mobileMenu.style.display = open ? "block" : "none";
      if (mobileBtn) mobileBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (iconOpen) iconOpen.style.display = open ? "none" : "block";
      if (iconClose) iconClose.style.display = open ? "block" : "none";
    }
    if (mobileBtn) mobileBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var isOpen = mobileMenu && mobileMenu.style.display === "block";
      setMobile(!isOpen);
    });
    if (mobileMenu) {
      mobileMenu.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { setMobile(false); });
      });
    }
    document.addEventListener("click", function (e) {
      if (!mobileMenu || mobileMenu.style.display !== "block") return;
      if (mobileBtn && mobileBtn.contains(e.target)) return;
      if (mobileMenu.contains(e.target)) return;
      setMobile(false);
    });

    // Currency switcher
    var currencyBtn = document.getElementById("currency-btn");
    var currencyMenu = document.getElementById("currency-menu");
    var currencySymbol = document.getElementById("currency-symbol");
    var currencyLabel = document.getElementById("mobile-currency-label");
    var caret = document.getElementById("currency-caret");
    var currentCurrency = "EUR";
    var currentSymbol = "€";
    var currentRate = 1;

    function formatPrice(eur, suffix) {
      var v = eur * currentRate;
      var str = Math.abs(v - Math.round(v)) < 0.005 ? String(Math.round(v)) : v.toFixed(2);
      return currentSymbol + str + (suffix || "");
    }
    function applyCurrency() {
      document.querySelectorAll(".price[data-eur]").forEach(function (el) {
        var eur = parseFloat(el.getAttribute("data-eur"));
        var suffix = el.getAttribute("data-suffix") || "";
        if (!isNaN(eur)) el.textContent = formatPrice(eur, suffix);
      });
      document.querySelectorAll(".price-per-day[data-eur][data-days]").forEach(function (el) {
        var eur = parseFloat(el.getAttribute("data-eur"));
        var days = parseFloat(el.getAttribute("data-days"));
        if (!isNaN(eur) && !isNaN(days) && days > 0) el.textContent = formatPrice(eur / days, " / day");
      });
      var sub = document.getElementById("products-sub");
      if (sub) {
        var prefix = sub.textContent.split("·")[0].trim() || "Insanesec Spoofer & Cleaner";
        sub.textContent = prefix + " · prices in " + currentCurrency;
      }
      var compareSub = document.getElementById("compare-sub");
      if (compareSub) compareSub.textContent = "· " + currentCurrency;
      if (currencySymbol) currencySymbol.textContent = currentSymbol;
      if (currencyLabel) currencyLabel.textContent = currentCurrency + " (" + currentSymbol + ")";
      document.querySelectorAll(".currency-option").forEach(function (opt) {
        var sel = opt.getAttribute("data-currency") === currentCurrency;
        opt.classList.toggle("bg-accent-500/10", sel);
        opt.classList.toggle("text-accent-500", sel);
        opt.classList.toggle("font-medium", sel);
        opt.classList.toggle("text-t-primary", !sel);
        var check = opt.querySelector(".currency-check");
        var def = opt.querySelector(".currency-default");
        if (check) check.style.display = (sel && opt.getAttribute("data-currency") !== "EUR") ? "block" : "none";
        if (def) def.style.display = (sel && opt.getAttribute("data-currency") === "EUR") ? "inline" : "none";
      });
      renderCart();
    }
    function openMenu() { if (currencyMenu) { currencyMenu.style.display = "block"; if (currencyBtn) currencyBtn.setAttribute("aria-expanded", "true"); if (caret) caret.style.transform = "rotate(180deg)"; } }
    function closeMenu() { if (currencyMenu) { currencyMenu.style.display = "none"; if (currencyBtn) currencyBtn.setAttribute("aria-expanded", "false"); if (caret) caret.style.transform = ""; } }
    if (currencyBtn) currencyBtn.addEventListener("click", function (e) { e.stopPropagation(); if (currencyMenu && currencyMenu.style.display === "block") closeMenu(); else openMenu(); });
    document.addEventListener("click", function (e) {
      if (currencyMenu && currencyMenu.style.display === "block") {
        var wrap = document.getElementById("currency-desktop");
        if (wrap && !wrap.contains(e.target)) closeMenu();
      }
    });
    document.querySelectorAll(".currency-option").forEach(function (opt) {
      opt.addEventListener("click", function () {
        currentCurrency = opt.getAttribute("data-currency") || "EUR";
        currentSymbol = opt.getAttribute("data-symbol") || "€";
        currentRate = parseFloat(opt.getAttribute("data-rate") || "1");
        applyCurrency();
        closeMenu();
      });
    });

    // Cart (static demo for GitHub Pages)
    var cart = [];
    var cartBtn = document.getElementById("cart-btn");
    var cartDrawer = document.getElementById("cart-drawer");
    var cartOverlay = document.getElementById("cart-overlay");
    var cartClose = document.getElementById("cart-close");
    var cartItems = document.getElementById("cart-items");
    var cartSubtotal = document.getElementById("cart-subtotal");
    var cartTotal = document.getElementById("cart-total");
    var cartCount = document.getElementById("cart-count");
    var cartClear = document.getElementById("cart-clear");

    function openCart() { if (!cartDrawer) return; cartDrawer.style.display = "block"; cartDrawer.setAttribute("aria-hidden", "false"); renderCart(); }
    function closeCart() { if (!cartDrawer) return; cartDrawer.style.display = "none"; cartDrawer.setAttribute("aria-hidden", "true"); }
    function renderCart() {
      if (!cartItems) return;
      cartItems.replaceChildren();
      if (cart.length === 0) {
        var empty = document.createElement("p");
        empty.className = "text-t-muted text-sm";
        empty.id = "cart-empty";
        empty.textContent = "Your cart is empty.";
        cartItems.appendChild(empty);
      } else {
        cart.forEach(function (item, idx) {
          var row = document.createElement("div");
          row.className = "flex items-center justify-between gap-3 border border-theme rounded-input p-3";

          var left = document.createElement("div");
          var nameEl = document.createElement("div");
          nameEl.className = "font-medium text-sm";
          nameEl.textContent = item.name;
          var qtyEl = document.createElement("div");
          qtyEl.className = "text-xs text-t-muted";
          qtyEl.textContent = "Qty: " + String(item.qty);
          left.appendChild(nameEl);
          left.appendChild(qtyEl);

          var right = document.createElement("div");
          right.className = "flex items-center gap-3";
          var priceEl = document.createElement("span");
          priceEl.className = "text-sm font-semibold";
          priceEl.textContent = formatPrice(item.eur * item.qty);
          var removeBtn = document.createElement("button");
          removeBtn.type = "button";
          removeBtn.className = "text-t-muted hover:text-t-primary text-xs underline";
          removeBtn.setAttribute("data-remove", String(idx));
          removeBtn.textContent = "Remove";

          right.appendChild(priceEl);
          right.appendChild(removeBtn);
          row.appendChild(left);
          row.appendChild(right);
          cartItems.appendChild(row);
        });
        cartItems.querySelectorAll("[data-remove]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var i = parseInt(btn.getAttribute("data-remove"), 10);
            if (!isNaN(i)) { cart.splice(i, 1); renderCart(); updateCartCount(); }
          });
        });
      }
      var subtotal = cart.reduce(function (s, it) { return s + it.eur * it.qty; }, 0);
      if (cartSubtotal) cartSubtotal.textContent = formatPrice(subtotal);
      if (cartTotal) cartTotal.textContent = formatPrice(subtotal);
    }
    function updateCartCount() {
      var count = cart.reduce(function (s, it) { return s + it.qty; }, 0);
      if (!cartCount) return;
      cartCount.textContent = count > 9 ? "9+" : String(count);
      cartCount.style.display = count > 0 ? "inline-block" : "none";
    }

    document.querySelectorAll(".add-to-cart").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sec = window.isecSecurity;
        var name = sec && sec.safeCartLabel ? sec.safeCartLabel(btn.getAttribute("data-name")) : (btn.getAttribute("data-name") || "Item");
        var eur = parseFloat(btn.getAttribute("data-eur") || "0");
        if (!isFinite(eur) || eur < 0 || eur > 100000) eur = 0;
        var existing = cart.find(function (it) { return it.name === name; });
        if (existing) existing.qty += 1; else cart.push({ name: name, eur: eur, qty: 1 });
        updateCartCount();
        renderCart();
        openCart();
      });
    });

    if (cartBtn) cartBtn.addEventListener("click", openCart);
    if (cartClose) cartClose.addEventListener("click", closeCart);
    if (cartOverlay) cartOverlay.addEventListener("click", closeCart);
    if (cartClear) cartClear.addEventListener("click", function () { cart = []; updateCartCount(); renderCart(); });

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMenu(); closeCart(); setMobile(false); }
    });

    applyCurrency();
    updateCartCount();

    // Store search (filters product tab labels)
    var searchInput = document.getElementById("store-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        var q = searchInput.value.trim().toLowerCase();
        document.querySelectorAll(".prod-tab").forEach(function (tab) {
          var match = !q || tab.textContent.toLowerCase().indexOf(q) !== -1;
          tab.style.display = match ? "" : "none";
        });
        if (q) {
          var first = Array.prototype.find.call(document.querySelectorAll(".prod-tab"), function (t) { return t.style.display !== "none"; });
          if (first) first.click();
          var store = document.getElementById("store");
          if (store) store.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          document.querySelectorAll(".prod-tab").forEach(function (t) { t.style.display = ""; });
        }
      });
    }

    document.querySelectorAll("[data-goto-product]").forEach(function (card) {
      card.addEventListener("click", function (e) {
        var id = card.getAttribute("data-goto-product");
        var tab = document.querySelector('.prod-tab[data-product="' + id + '"]');
        if (tab) {
          e.preventDefault();
          tab.click();
          var store = document.getElementById("store");
          if (store) store.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    function setupCarousel(trackId, prevId, nextId) {
      var track = document.getElementById(trackId);
      var prev = document.getElementById(prevId);
      var next = document.getElementById(nextId);
      if (!track || !prev || !next) return;
      var index = 0;
      function cardWidth() {
        var card = track.children[0];
        if (!card) return 280;
        var gap = 16;
        return card.getBoundingClientRect().width + gap;
      }
      function visible() {
        var w = cardWidth();
        if (!w) return 1;
        return Math.max(1, Math.floor(track.parentElement.getBoundingClientRect().width / w));
      }
      function maxIndex() {
        return Math.max(0, track.children.length - visible());
      }
      function update() {
        track.style.transform = "translateX(-" + (index * cardWidth()) + "px)";
        prev.disabled = index <= 0;
        next.disabled = index >= maxIndex();
      }
      prev.addEventListener("click", function () { index = Math.max(0, index - 1); update(); });
      next.addEventListener("click", function () { index = Math.min(maxIndex(), index + 1); update(); });
      window.addEventListener("resize", function () { index = Math.min(index, maxIndex()); update(); });
      update();
    }
    setupCarousel("popular-track", "popular-prev", "popular-next");
    setupCarousel("reviews-track", "reviews-prev", "reviews-next");

    var footerCart = document.getElementById("footer-cart");
    if (footerCart) footerCart.addEventListener("click", function (e) {
      e.preventDefault();
      if (cartBtn) cartBtn.click();
    });

    (function initScrollDissolve() {
      var page = document.querySelector(".isec.isec--astrion");
      if (!page) return;
      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var scrollTicking = false;

      function updateHeroDissolve() {
        if (reduceMotion) return;
        var y = window.scrollY || document.documentElement.scrollTop;
        var vh = window.innerHeight || 800;
        var p = Math.min(1, Math.max(0, y / (vh * 0.58)));
        document.documentElement.style.setProperty("--hero-dissolve", p.toFixed(4));
      }

      function onScroll() {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(function () {
          scrollTicking = false;
          updateHeroDissolve();
        });
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      updateHeroDissolve();

      var sectionSelector =
        ".ast-section, .ast-games-band, .ast-store-section, #how, #status, .ast-compare-wrap";
      page.querySelectorAll(sectionSelector).forEach(function (sec) {
        sec.classList.add("ast-dissolve-section");
        Array.prototype.forEach.call(sec.children, function (child) {
          if (child.classList.contains("ast-reveal")) return;
          if (
            child.matches(
              ".ast-eyebrow, .ast-section-head, .ast-store-intro, .ast-carousel-viewport, .ast-store-layout, .ast-video-layout, .ast-reviews-header, .ast-faq-grid, .tbl, .how, .ast-games-band__inner, details, .sub, .h, h2"
            )
          ) {
            child.classList.add("ast-dissolve");
          }
        });
        sec.querySelectorAll(".ast-review-card, .ast-video-thumb, .how > div, .ast-faq-item, .ast-faq-cta").forEach(function (el) {
          if (!el.classList.contains("ast-reveal")) el.classList.add("ast-dissolve");
        });
      });

      page.querySelectorAll(".ast-dissolve-section").forEach(function (sec) {
        var items = sec.querySelectorAll(".ast-dissolve");
        items.forEach(function (el, i) {
          el.style.setProperty("--dissolve-i", String(i));
        });
      });

      page.querySelectorAll(".ast-reveal").forEach(function (el, i) {
        if (!el.style.getPropertyValue("--dissolve-i")) el.style.setProperty("--dissolve-i", String(i));
      });

      function sectionInView(el) {
        var r = el.getBoundingClientRect();
        return r.top < window.innerHeight * 0.9 && r.bottom > window.innerHeight * 0.08;
      }

      function showSection(sec) {
        sec.classList.add("is-visible");
      }

      if (reduceMotion) {
        page.querySelectorAll(".ast-dissolve-section").forEach(showSection);
        return;
      }

      if ("IntersectionObserver" in window) {
        var sectionObs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              showSection(entry.target);
              sectionObs.unobserve(entry.target);
            });
          },
          { threshold: 0.05, rootMargin: "0px 0px -8% 0px" }
        );
        page.querySelectorAll(".ast-dissolve-section").forEach(function (sec) {
          if (sectionInView(sec)) showSection(sec);
          else sectionObs.observe(sec);
        });
      } else {
        page.querySelectorAll(".ast-dissolve-section").forEach(showSection);
      }
    }());

    var revealEls = document.querySelectorAll(".ast-reveal, .isec.isec--astrion .card");
    function markVisible(el) { el.classList.add("is-visible"); }
    function inView(el) {
      var r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.92 && r.bottom > 0;
    }
    if ("IntersectionObserver" in window && revealEls.length) {
      var rev = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          markVisible(entry.target);
          rev.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: "0px 0px 5% 0px" });
      revealEls.forEach(function (el) {
        if (inView(el)) markVisible(el);
        else rev.observe(el);
      });
    } else if (revealEls.length) {
      revealEls.forEach(markVisible);
    }

    (function initYoutube() {
      var modal = document.getElementById("yt-modal");
      var modalIframe = document.getElementById("yt-modal-iframe");
      var titleEl = document.getElementById("yt-modal-title");
      if (!modal || !modalIframe) return;
      var lastFocus = null;

      function relayEmbed(videoId, opts) {
        opts = opts || {};
        var sec = window.isecSecurity;
        var id = sec && sec.sanitizeYoutubeId ? sec.sanitizeYoutubeId(videoId) : videoId;
        if (!id) return "about:blank";
        var q = new URLSearchParams();
        q.set("v", id);
        q.set("autoplay", opts.autoplay === false ? "0" : "1");
        q.set("mute", opts.muted ? "1" : "0");
        q.set("privacy", opts.forModal ? "0" : "1");
        q.set("controls", opts.controls === false ? "0" : "1");
        if (opts.loop) q.set("loop", "1");
        return "assets/youtube-embed.html?" + q.toString();
      }

      function closeModal() {
        modal.hidden = true;
        modal.setAttribute("aria-hidden", "true");
        modalIframe.removeAttribute("src");
        document.body.style.overflow = "";
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      }

      function openModal(videoId, label) {
        var src = relayEmbed(videoId, { muted: false, forModal: true, controls: true });
        if (!videoId || src === "about:blank") return;
        lastFocus = document.activeElement;
        if (titleEl && label) titleEl.textContent = String(label).slice(0, 80);
        modalIframe.src = src;
        modal.hidden = false;
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        var closeBtn = modal.querySelector(".ast-yt-modal__close");
        if (closeBtn) closeBtn.focus();
      }

      document.querySelectorAll(".ast-video-expand[data-youtube]").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          var hero = btn.closest(".ast-video-hero");
          var labelEl = hero && hero.querySelector(".ast-video-label");
          openModal(btn.getAttribute("data-youtube"), labelEl ? labelEl.textContent.trim() : "");
        });
      });

      var heroBgIframe = document.getElementById("ast-hero-bg-video");
      if (heroBgIframe) {
        heroBgIframe.removeAttribute("src");
      }

      var heroAutoplay = document.querySelector(".ast-video-hero[data-youtube-autoplay]");
      var heroIframe = document.getElementById("yt-hero-embed");
      if (heroAutoplay && heroIframe) {
        var heroId = heroAutoplay.getAttribute("data-youtube");
        function startHeroVideo() {
          if (!heroId || heroAutoplay.classList.contains("is-playing")) return;
          heroIframe.src = relayEmbed(heroId, { muted: true, forModal: false, controls: false });
          heroAutoplay.classList.add("is-playing");
        }
        function heroInView() {
          var r = heroAutoplay.getBoundingClientRect();
          return r.top < window.innerHeight * 0.85 && r.bottom > window.innerHeight * 0.15;
        }
        if ("IntersectionObserver" in window) {
          var heroObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              startHeroVideo();
              heroObs.disconnect();
            });
          }, { threshold: 0.25, rootMargin: "0px 0px -5% 0px" });
          if (heroInView()) startHeroVideo();
          else heroObs.observe(heroAutoplay);
        } else {
          startHeroVideo();
        }
      }

      modal.querySelectorAll("[data-yt-close]").forEach(function (el) {
        el.addEventListener("click", closeModal);
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !modal.hidden) closeModal();
      });
    }());

    var onlineEl = document.getElementById("online-count");
    if (onlineEl) {
      function setDiscordOnline(n) {
        if (typeof n === "number" && n >= 0) onlineEl.textContent = String(n);
      }
      var discordCtrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var discordTimer = discordCtrl ? setTimeout(function () { discordCtrl.abort(); }, 8000) : null;
      fetch("https://discord.com/api/v10/invites/insanesec?with_counts=true", {
        method: "GET",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: discordCtrl ? discordCtrl.signal : undefined,
      })
        .then(function (r) {
          if (!r.ok) return null;
          return r.json();
        })
        .then(function (data) {
          if (!data || typeof data.approximate_presence_count !== "number") return;
          setDiscordOnline(data.approximate_presence_count);
        })
        .catch(function () { /* keep em dash when blocked */ })
        .finally(function () {
          if (discordTimer) clearTimeout(discordTimer);
        });
    }
  })();
