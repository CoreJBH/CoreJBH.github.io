/* CoreJBH site — local, dependency-free behaviour. */
(function () {
  "use strict";

  /* copy-to-clipboard for the release hash */
  document.querySelectorAll(".copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var el = document.getElementById(btn.getAttribute("data-copy"));
      if (!el) return;
      var text = (el.textContent || "").trim();
      var done = function () {
        var old = btn.textContent;
        btn.textContent = "copied";
        window.setTimeout(function () { btn.textContent = old; }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { legacy(text, done); });
      } else {
        legacy(text, done);
      }
    });
  });

  /* Install as a real app. Android Chrome and Samsung Internet only build a
     WebAPK — a proper app icon instead of a white-framed shortcut — when the
     page has a service worker that handles fetch. sw.js caches nothing, so this
     only enables the install; every visit still comes straight from the network. */
  if ("serviceWorker" in navigator) {
    var register = function () {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(function () {
        /* No https, or a browser that blocks it: the site works either way. */
      });
    };
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register);
  }

  function legacy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { /* nothing to do */ }
    document.body.removeChild(ta);
  }
})();

/* ShadowCore easter egg — five quick taps on the header brand, the hero
   tesseract or the flagship mark (or the word "shadow" typed on a keyboard)
   turn the page into ShadowCore. The card, its project tile and its footer
   link do not exist in the page: they are built here, inside the mode, and
   taken away again when it closes. Nothing is stored and nothing is fetched,
   so a reload leaves the home page as seven tools with no sign of the eighth. */
(function () {
  "use strict";

  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-shadow-trigger]"));
  var projectsTitle = document.querySelector("[data-tools-title]");
  if (!triggers.length || !projectsTitle) return;

  var TAPS = 5;          // taps in a burst
  var TAP_GAP = 700;     // ms allowed between two taps of the same burst
  var titleDefault = projectsTitle.textContent;
  var titleOpen = "Eight tools, one rule";
  var exitChip = document.querySelector(".shadow-exit");
  var marks = Array.prototype.slice.call(document.querySelectorAll("img.pc-mark[data-shadow-src]"));
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* The sixth tool, written out only when it is called for. Kept as strings so
     that a plain load of the page carries no word, link or alt text about it. */
  var TEASER =
    '<section class="shadow-sec" id="shadowcore" aria-labelledby="shadowcore-title">' +
      '<div class="wrap">' +
        '<article class="shadow-card">' +
          '<div class="shadow-head">' +
            '<img class="shadow-icon" src="assets/img/icon-shadowcore.png?v=2026-11-29a" width="96" height="96" alt="ShadowCore app icon: a black tesseract with a glowing Monero orange core" decoding="async">' +
            '<div class="shadow-intro">' +
              '<h2 class="shadow-title" id="shadowcore-title">ShadowCore</h2>' +
              '<p class="shadow-badge">V1.0.2 · MINE / PULSE / WALLET / NODE</p>' +
            '</div>' +
          '</div>' +
          '<p class="shadow-lead">The dark twin of PocketCore. Monero CPU solo/P2Pool mining (RandomX), live network ' +
            'pulse, a local wallet whose keys stay on the device, and remote monerod control — zero Google Play, ' +
            'zero telemetry, GitHub &amp; Obtainium only.</p>' +
          '<div class="shadow-cols">' +
            '<div>' +
              '<h3>What it ships</h3>' +
              '<ul class="checks shadow-list">' +
                '<li><b>MINE</b> — the XMRig 6.27.0 RandomX engine in the APK, on the phone&rsquo;s own cores: solo against a monerod you run, or P2Pool.</li>' +
                '<li><b>PULSE</b> — the Monero network as your node sees it: height, difficulty, hash rate, mempool.</li>' +
                '<li><b>WALLET</b> — a monero_c wallet with a 25-word seed, subaddresses and a fee quoted before you send; keys never leave the phone.</li>' +
                '<li><b>NODE</b> — drive a monerod that already runs: sync, peers, block and transaction lookup, Tor.</li>' +
                '<li><b>POOL TLS</b> — the pool&rsquo;s certificate is pinned by its DER SHA-256 and checked inside the engine before login.</li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h3>The links between them</h3>' +
              '<ul class="checks shadow-list">' +
                '<li><b>NODE &rarr; WALLET</b> — the wallet syncs through NODE&rsquo;s daemon, TLS setting and Orbot proxy.</li>' +
                '<li><b>WALLET &rarr; MINE</b> — the pool pays the wallet&rsquo;s primary address while the link is AUTO.</li>' +
                '<li><b>Each link can be cut</b> — a typed payout address or a wallet-only node overrides it, and the screen says so.</li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="actions" style="margin-top:26px">' +
            '<a class="btn btn-primary" href="shadowcore/">Open the ShadowCore page</a>' +
            '<a class="btn btn-ghost" href="https://github.com/CoreJBH/shadowcore/releases/download/v1.0.2/shadowcore-v1.0.2-arm64-release.apk" rel="noopener">Download APK · v1.0.2</a>' +
          '</div>' +
          '<p class="shadow-foot">Mining, the chain, the wallet and the node, with the pool&rsquo;s certificate pinned ' +
            'before the first share. Source on GitHub, updates through Obtainium.</p>' +
        '</article>' +
      '</div>' +
    '</section>';

  var TILE =
    '<article class="card proj reveal">' +
      '<div class="top">' +
        '<img src="assets/img/icon-shadowcore.png?v=2026-11-29a" width="42" height="42" alt="" decoding="async">' +
        '<a class="pname" href="shadowcore/">ShadowCore</a>' +
      '</div>' +
      '<p class="desc">The dark twin of PocketCore. A Monero workbench: XMRig RandomX mining on the phone, the chain&rsquo;s live pulse, a local wallet whose keys stay on the device, and a remote monerod console over Tor.</p>' +
      '<span class="meta">XMRig · monero_c · Kotlin · arm64</span>' +
      '<div class="card-links">' +
        '<span class="ver">v1.0.2</span>' +
        '<a href="shadowcore/">The page</a>' +
        '<a href="https://github.com/CoreJBH/shadowcore/releases/download/v1.0.2/shadowcore-v1.0.2-arm64-release.apk" rel="noopener">APK <span aria-hidden="true">&#8599;</span></a>' +
      '</div>' +
    '</article>';

  var mount = { teaser: null, tile: null, footLink: null };

  function build() {
    var hero = document.querySelector("main > .hero");
    var grid = document.querySelector("#projects .grid");
    var footLinks = document.querySelector(".foot-links");
    if (!hero || !grid || !footLinks) return;

    var holder = document.createElement("div");
    holder.innerHTML = TEASER;
    mount.teaser = holder.firstChild;
    hero.parentNode.insertBefore(mount.teaser, hero.nextSibling);

    holder = document.createElement("div");
    holder.innerHTML = TILE;
    mount.tile = holder.firstChild;
    grid.appendChild(mount.tile);

    mount.footLink = document.createElement("a");
    mount.footLink.href = "shadowcore/";
    mount.footLink.innerHTML = '<span class="nm">ShadowCore</span>';
    footLinks.insertBefore(mount.footLink, footLinks.children[1] || null);

    projectsTitle.textContent = titleOpen;
  }

  function unbuild() {
    [mount.teaser, mount.tile, mount.footLink].forEach(function (el) {
      if (el && el.parentNode) el.parentNode.removeChild(el);
    });
    mount.teaser = mount.tile = mount.footLink = null;
    projectsTitle.textContent = titleDefault;
  }

  /* the black tesseract is fetched now, so the swap has nothing to wait for */
  marks.forEach(function (img) {
    img.dataset.normalSrc = img.getAttribute("src");
    var pre = new Image();
    pre.src = img.getAttribute("data-shadow-src");
  });

  function setMarks(on) {
    marks.forEach(function (img) {
      var src = on ? img.getAttribute("data-shadow-src") : img.dataset.normalSrc;
      if (!src || img.getAttribute("src") === src) return;
      window.clearTimeout(img._morphTimer);
      img.classList.add("morphing");
      img._morphTimer = window.setTimeout(function () {
        img.setAttribute("src", src);
        img.classList.remove("morphing");
      }, reduced ? 0 : 140);
    });
  }

  function flash() {
    if (reduced) return;
    document.body.classList.add("shadow-flash-on");
    window.setTimeout(function () { document.body.classList.remove("shadow-flash-on"); }, 760);
  }

  function reveal() {
    var section = mount.teaser;
    if (!section) return;
    var box = section.getBoundingClientRect();
    /* On a phone the card sits a whole screen below the mark, so the reveal brings
       it up. On a wide screen the hero stays put and the card peeks at the fold. */
    var threshold = window.innerHeight * (window.innerWidth < 760 ? 0.45 : 0.95);
    if (box.top <= threshold && box.bottom > 0) return;
    var target = Math.max(0, box.top + window.scrollY - 88);
    window.setTimeout(function () {
      window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
    }, reduced ? 0 : 220);
  }

  function isOn() { return document.body.classList.contains("shadow-mode"); }

  function setMode(on) {
    if (on === isOn()) return;
    if (on) build(); else unbuild();
    document.body.classList.toggle("shadow-mode", on);
    triggers.forEach(function (t) {
      if (t.tagName === "BUTTON") t.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.setAttribute("content", on ? "#07090D" : "#030B27");
    setMarks(on);
    if (exitChip) exitChip.setAttribute("aria-hidden", on ? "false" : "true");
    if (on) { flash(); reveal(); }
  }

  function toggle() { setMode(!isOn()); }

  /* taps — a burst is counted across all of the marks, so a thumb that drifts
     from the header to the hero keeps its place, and a pause starts over. */
  var count = 0;
  var lastTap = 0;

  function bump(el) {
    var now = Date.now();
    count = now - lastTap <= TAP_GAP ? count + 1 : 1;
    lastTap = now;
    el.classList.remove("tap");
    void el.offsetWidth;
    el.classList.add("tap");
    window.setTimeout(function () { el.classList.remove("tap"); }, 320);
    if (count < TAPS) return false;
    count = 0;
    lastTap = 0;
    toggle();
    return true;
  }

  triggers.forEach(function (el) {
    var isLink = el.tagName === "A";
    el.addEventListener("click", function (ev) {
      /* a middle click, a modified click or a keyboard/AT activation on the
         brand keeps the browser's own behaviour: the link still works */
      if (ev.button != null && ev.button !== 0) return;
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      if (isLink && ev.detail === 0) return;
      ev.preventDefault();
      var fired = bump(el);
      /* the brand is the way home: a tap that is not the egg scrolls up */
      if (isLink && !fired && window.scrollY > 0) {
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }
    });
  });

  /* the keyboard bonus */
  var typed = "";
  document.addEventListener("keydown", function (ev) {
    if (ev.metaKey || ev.ctrlKey || ev.altKey || ev.key.length !== 1) return;
    var t = ev.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    typed = (typed + ev.key.toLowerCase()).slice(-8);
    if (typed.slice(-6) === "shadow") { typed = ""; toggle(); }
  });

  if (exitChip) exitChip.addEventListener("click", function () { setMode(false); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && isOn()) setMode(false);
  });
})();
