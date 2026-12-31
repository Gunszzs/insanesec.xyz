from pathlib import Path

root = Path(__file__).resolve().parent
html_path = root / "index.html"
html = html_path.read_text(encoding="utf-8")

# counts
html = html.replace(
    "6 live · 1 updating — see live status →",
    "7 live · 1 updating — see live status →",
    1,
)
html = html.replace('<strong data-n="7">7</strong>', '<strong data-n="8">8</strong>', 1)

# store pick (after spoofer)
pick = """                <button type="button" class="ast-store-pick" data-product="surfsharkvpn" aria-selected="false">
                  <span class="ast-store-pick__art ast-cover ast-cover--vpn"></span>
                  <span class="ast-store-pick__label">Surfshark VPN</span>
                </button>
"""
html = html.replace(
    """                <button type="button" class="ast-store-pick" data-product="rlswitchv2" aria-selected="false">""",
    pick
    + """                <button type="button" class="ast-store-pick" data-product="rlswitchv2" aria-selected="false">""",
    1,
)

# prod tab
tab = """              <button class="prod-tab" role="tab" aria-selected="false" aria-controls="grid-surfsharkvpn" data-product="surfsharkvpn" type="button">Surfshark VPN</button>
"""
html = html.replace(
    """              <button class="prod-tab" role="tab" aria-selected="false" aria-controls="grid-insanesecnet" data-product="insanesecnet" type="button">Insanesec Net</button>""",
    tab
    + """              <button class="prod-tab" role="tab" aria-selected="false" aria-controls="grid-insanesecnet" data-product="insanesecnet" type="button">Insanesec Net</button>""",
    1,
)

panel = """            <div id="grid-surfsharkvpn" role="tabpanel" class="ast-product-panel" style="display:none;">
              <div class="ast-product-desc">
                <h4 class="ast-product-desc__title">Surfshark VPN</h4>
                <p class="ast-product-desc__lead">Change to whatever location you like — if you&apos;re banned from a game (for example Robrun) and do not want to change your IP manually, or you&apos;re on a static connection, use the spoofer together with VPN: turn on Surfshark to change IP so nothing gets flagged on EAC.</p>
                <p class="ast-product-desc__warning"><strong>Important:</strong> After download we send you a code to activate. If any account details are changed you will lose access — you have been warned.</p>
              </div>
              <div class="grid">
              <article class="card card--featured">
                <span class="card-ribbon">Lifetime</span>
                <svg class="sil" viewBox="-20 -16 140 270" aria-hidden="true"><use href="#isec-man"/></svg>
                <div class="tp"><span>SURFSHARK VPN</span><span class="st st--online">ONLINE</span></div>
                <h3>Lifetime Access</h3>
                <ul>
                  <li>Full location switching</li>
                  <li>Pairs with Insanesec Spoofer &amp; Cleaner</li>
                  <li>Activation code sent after purchase</li>
                  <li>One-time payment</li>
                  <li>Discord support</li>
                </ul>
                <div class="bt">
                  <div><b class="price" data-eur="15">€15</b><br><small>/ LIFETIME</small></div>
                  <button type="button" class="btn add-to-cart" data-name="Surfshark VPN - Lifetime" data-eur="15">Add to cart</button>
                </div>
              </article>
              </div>
            </div>
"""
html = html.replace(
    """            <div id="grid-spoofer" role="tabpanel" class="ast-product-panel">""",
    panel + """            <div id="grid-spoofer" role="tabpanel" class="ast-product-panel">""",
    1,
)

# popular carousel (after spoofer card)
card = """                <a class="ast-product-card ast-reveal" href="#store" data-goto-product="surfsharkvpn">
                  <span class="ast-product-card__price">lifetime <b>€15</b></span>
                  <span class="ast-product-card__wm">INSANESEC.XYZ</span>
                  <div class="ast-product-card__visual ast-cover ast-cover--vpn"></div>
                  <h3>SURFSHARK VPN</h3>
                </a>
"""
html = html.replace(
    """                <a class="ast-product-card ast-reveal" href="#store" data-goto-product="insanesecnet">""",
    card + """                <a class="ast-product-card ast-reveal" href="#store" data-goto-product="insanesecnet">""",
    1,
)

# status table
html = html.replace(
    """              <tr><td>Insanesec Spoofer &amp; Cleaner</td><td class="st">UNDETECTED</td><td>Live</td></tr>""",
    """              <tr><td>Insanesec Spoofer &amp; Cleaner</td><td class="st">UNDETECTED</td><td>Live</td></tr>
              <tr><td>Surfshark VPN</td><td class="st">ONLINE</td><td>Live</td></tr>""",
    1,
)

# footer
html = html.replace(
    """                <a href="#store" data-goto-product="spoofer">Insanesec Spoofer &amp; Cleaner</a>""",
    """                <a href="#store" data-goto-product="spoofer">Insanesec Spoofer &amp; Cleaner</a>
                <a href="#store" data-goto-product="surfsharkvpn">Surfshark VPN</a>""",
    1,
)

html_path.write_text(html, encoding="utf-8")
print("patched index.html")

js_path = root / "script.js"
js = js_path.read_text(encoding="utf-8")
js = js.replace(
    """      spoofer: document.getElementById("grid-spoofer"),
      insanesecnet: document.getElementById("grid-insanesecnet"),""",
    """      spoofer: document.getElementById("grid-spoofer"),
      surfsharkvpn: document.getElementById("grid-surfsharkvpn"),
      insanesecnet: document.getElementById("grid-insanesecnet"),""",
    1,
)
js = js.replace(
    'spoofer: "Insanesec Spoofer & Cleaner · prices in EUR",',
    'spoofer: "Insanesec Spoofer & Cleaner · prices in EUR",\n      surfsharkvpn: "Surfshark VPN · prices in EUR",',
    1,
)
js = js.replace(
    """      spoofer: "ast-cover--spoofer",
      insanesecnet: "ast-cover--net",""",
    """      spoofer: "ast-cover--spoofer",
      surfsharkvpn: "ast-cover--vpn",
      insanesecnet: "ast-cover--net",""",
    1,
)
js = js.replace(
    'spoofer: { name: "Insanesec Spoofer & Cleaner", status: "UNDETECTED", online: false, tagline: "EAC spoofer for Fortnite, Rust and all Easy Anti-Cheat games — monthly and lifetime keys." },',
    'spoofer: { name: "Insanesec Spoofer & Cleaner", status: "UNDETECTED", online: false, tagline: "EAC spoofer for Fortnite, Rust and all Easy Anti-Cheat games — monthly and lifetime keys." },\n      surfsharkvpn: { name: "Surfshark VPN", status: "ONLINE", online: true, tagline: "Switch regions on demand — pair with the spoofer to refresh IP on static connections. Lifetime €15." },',
    1,
)
js = js.replace(
    'spoofer: "spoofer", insanesecnet: "insanesecnet",',
    'spoofer: "spoofer", surfsharkvpn: "surfsharkvpn", insanesecnet: "insanesecnet",',
    1,
)
js_path.write_text(js, encoding="utf-8")
print("patched script.js")

css_path = root / "polish.css"
css = css_path.read_text(encoding="utf-8")
block = """
.ast-cover--vpn {
  background-image:
    linear-gradient(180deg, transparent 15%, rgba(0, 0, 0, 0.72) 70%),
    url("assets/covers/vpn.svg") !important;
  background-position: center 35%, center !important;
}

.ast-product-desc__warning {
  margin: 0;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid rgba(255, 193, 7, 0.35);
  background: rgba(255, 193, 7, 0.08);
  font-size: 14px;
  line-height: 1.55;
  color: #e8e0c8;
}

.ast-product-desc__warning strong {
  color: #ffc107;
}

.isec.isec--astrion .ast-store-panels .card .st--online {
  color: #3dd68c !important;
}

"""
css = css.replace(".ast-cover--api {", block + ".ast-cover--api {", 1)
css_path.write_text(css, encoding="utf-8")
print("patched polish.css")
print("done")