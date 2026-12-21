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

  /* Product tabs */
  document.querySelectorAll(".prod-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var product = tab.dataset.product;
      document.querySelectorAll(".prod-tab").forEach(function (t) {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      var grids = { robrunext: document.getElementById("grid-robrunext"), robrunint: document.getElementById("grid-robrunint"), rlbot: document.getElementById("grid-rlbot"), rlswitchv2: document.getElementById("grid-rlswitchv2"), spoofer: document.getElementById("grid-spoofer"), insanesecnet: document.getElementById("grid-insanesecnet"), insanesecapi: document.getElementById("grid-insanesecapi") };
      Object.keys(grids).forEach(function (k) {
        if (grids[k]) grids[k].style.display = k === product ? "" : "none";
      });
      var labels = { robrunext: "// ROBRUN EXTERNAL ACCESS · PRICES IN EUR", robrunint: "// ROBRUN INTERNAL ACCESS · PRICES IN EUR", rlbot: "// INSANESEC RL BOT ACCESS · PRICES IN EUR", rlswitchv2: "// RL SWITCH V2 ACCESS · PRICES IN EUR", spoofer: "// TEMP SPOOFER & CLEANER · PRICES IN EUR", insanesecnet: "// INSANESEC NET ACCESS · PRICES IN EUR", insanesecapi: "// INSANESEC API ACCESS · PRICES IN EUR" };
      var sub = document.getElementById("products-sub");
      if (sub) sub.textContent = labels[product] || labels.robrunext;
      var bundleNotice = document.getElementById("robrun-bundle-notice");
      if (bundleNotice) bundleNotice.style.display = (product === "robrunext" || product === "robrunint") ? "" : "none";
    });
  });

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
  if (!splash) {
    /* already gone */
  } else if (seen) {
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
  window.addEventListener("mousemove", function (e) {
    if (cur) cur.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
    if (scene) scene.style.transform = "translate(" + ((e.clientX / innerWidth - 0.5) * -24) + "px," + ((e.clientY / innerHeight - 0.5) * -14) + "px)";
  });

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
  if (canvas && canvas.getContext) {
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

  var counters = root.querySelectorAll("[data-n]");
  if ("IntersectionObserver" in window) {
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
      if (sub) sub.textContent = "// ROBRUN EXTERNAL ACCESS · PRICES IN " + currentCurrency;
      var compareSub = document.getElementById("compare-sub");
      if (compareSub) compareSub.textContent = "// PRICES IN " + currentCurrency;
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
      cartItems.innerHTML = "";
      if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-t-muted text-sm" id="cart-empty">Your cart is empty.</p>';
      } else {
        cart.forEach(function (item, idx) {
          var row = document.createElement("div");
          row.className = "flex items-center justify-between gap-3 border border-theme rounded-input p-3";
          row.innerHTML = '<div><div class="font-medium text-sm"></div><div class="text-xs text-t-muted">Qty: ' + item.qty + '</div></div>'
            + '<div class="flex items-center gap-3"><span class="text-sm font-semibold">' + formatPrice(item.eur * item.qty) + '</span>'
            + '<button type="button" class="text-t-muted hover:text-t-primary text-xs underline" data-remove="' + idx + '">Remove</button></div>';
          row.querySelector(".font-medium").textContent = item.name;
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
        var name = btn.getAttribute("data-name") || "Item";
        var eur = parseFloat(btn.getAttribute("data-eur") || "0");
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
  })();
