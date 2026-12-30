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
        btn.textContent = "Copied";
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

  /* Clips play only while they are on screen, and not for people who prefer less motion.
     A click or the space key stops and starts a clip in a phone. */
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!still && "IntersectionObserver" in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && !e.target.hasAttribute("data-held")) { var p = e.target.play(); if (p && p.catch) p.catch(function () {}); }
        else if (!e.isIntersecting) e.target.pause();
      });
    }, { rootMargin: "200px" });
    document.querySelectorAll("video[data-play]").forEach(function (v) { seen.observe(v); });
  }
  document.querySelectorAll(".phone video").forEach(function (v) {
    var flip = function () {
      if (v.paused) { v.removeAttribute("data-held"); v.play(); }
      else { v.setAttribute("data-held", ""); v.pause(); }
    };
    v.tabIndex = 0;
    v.addEventListener("click", flip);
    v.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } });
  });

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

/* ShadowCore easter egg: five quick taps on the header brand, the hero tesseract
   or the PocketCore mark (or the word "shadow" typed on a keyboard) turn the page
   into ShadowCore. Its card, project tile and footer link are built here and
   removed when the mode closes. Nothing is stored and nothing is fetched. */
(function () {
  "use strict";

  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-shadow-trigger]"));
  var projectsTitle = document.querySelector("[data-tools-title]");
  if (!triggers.length || !projectsTitle) return;

  var TAPS = 5;          // taps in a burst
  var TAP_GAP = 700;     // ms allowed between two taps of the same burst
  var titleDefault = projectsTitle.textContent;
  var titleOpen = "Six more apps, same rule";
  var exitChip = document.querySelector(".shadow-exit");
  var marks = Array.prototype.slice.call(document.querySelectorAll("img.pc-mark[data-shadow-src]"));
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Kept as strings, so a plain load of the page does not mention ShadowCore. */
  var REL = "https://github.com/CoreJBH/shadowcore/releases/download/v1.0.3/shadowcore-v1.0.3-arm64-release.apk";
  var TEASER =
    '<section class="shadow-sec" id="shadowcore" aria-labelledby="shadowcore-title">' +
      '<div class="wrap">' +
        '<article class="shadow-card">' +
          '<div class="shadow-head">' +
            '<img class="shadow-icon" src="assets/img/icon-shadowcore.png" width="88" height="88" alt="">' +
            '<div><h2 class="shadow-title" id="shadowcore-title">ShadowCore</h2>' +
            '<p class="shadow-badge">v1.0.3 · mine / pulse / wallet / node</p></div>' +
          '</div>' +
          '<p class="lead">The private side of CoreJBH: a Monero wallet, a miner and a node console in one app. ' +
            'Your keys stay on the phone, and the wallet finds your coins without telling a server which ones are yours.</p>' +
          '<ul class="facts">' +
            '<li><b>The sender hides in a group.</b><span>CLSAG ring signatures</span></li>' +
            '<li><b>The receiver gets a one-time address.</b><span>stealth addresses</span></li>' +
            '<li><b>The amount is sealed.</b><span>RingCT with Bulletproofs+</span></li>' +
          '</ul>' +
          '<div class="actions">' +
            '<a class="btn btn-primary" href="shadowcore/">Learn more</a>' +
            '<a class="btn btn-ghost" href="' + REL + '" rel="noopener">Download v1.0.3</a>' +
          '</div>' +
        '</article>' +
      '</div>' +
    '</section>';

  var TILE =
    '<article class="card proj" style="--c:#ff6a1a">' +
      '<img src="assets/img/icon-shadowcore.png" width="68" height="68" alt="">' +
      '<div><a class="pname" href="shadowcore/">ShadowCore</a>' +
      '<h3>Keep a payment to yourself.</h3>' +
      '<p class="desc">A Monero wallet, miner and node console. The wallet scans the chain itself and keeps its keys on the phone.</p>' +
      '<span class="tech">CLSAG · RingCT · RandomX</span></div>' +
      '<div class="card-links">' +
        '<a class="btn btn-primary" href="shadowcore/" aria-label="Learn more about ShadowCore">Learn more</a>' +
        '<a class="btn btn-ghost" href="' + REL + '" rel="noopener">v1.0.3</a>' +
      '</div>' +
    '</article>';

  var mount = { teaser: null, tile: null, footLink: null };

  function build() {
    var hero = document.querySelector("main > .hero");
    var grid = document.querySelector("#projects .apps");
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
    mount.footLink.textContent = "ShadowCore";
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

/* Block 1, checked on the visitor's own machine: the 80-byte header is put together
   from its fields and hashed twice with SHA-256, exactly as a node does it. */
(function () {
  "use strict";

  var box = document.querySelector("[data-check]");
  var subtle = window.crypto && window.crypto.subtle;
  if (!box || !subtle) return;

  var FIELDS =
    "01000000" +                                                         // version
    "6fe28c0ab6f1b372c1a6a246ae63f74f931e8365e15a089c68d6190000000000" + // previous block
    "982051fd1e4ba744bbbe680e1fee14677ba1a3c3540bf7b1cdb606e857233e0e" + // Merkle root
    "61bc6649" +                                                         // time
    "ffff001d";                                                          // target, short form
  var TARGET = "00000000ffff" + new Array(53).join("0");
  var NONCE = 2573394689;
  var changed = false;
  var nonceEl = box.querySelector("[data-nonce]");
  var hashEl = box.querySelector("[data-hash]");
  var verdict = box.querySelector("[data-verdict]");
  var button = box.querySelector("[data-flip]");

  function header(nonce) {
    var bytes = new Uint8Array(80);
    for (var i = 0; i < 76; i++) bytes[i] = parseInt(FIELDS.substr(i * 2, 2), 16);
    new DataView(bytes.buffer).setUint32(76, nonce, true);
    return bytes;
  }

  function check() {
    var nonce = NONCE + (changed ? 1 : 0);
    return subtle.digest("SHA-256", header(nonce)).then(function (once) {
      return subtle.digest("SHA-256", once);
    }).then(function (twice) {
      var hash = Array.prototype.map.call(new Uint8Array(twice), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).reverse().join("");
      var real = hash < TARGET;
      var zeros = hash.match(/^0*/)[0];
      var strong = document.createElement("b");
      strong.textContent = zeros;
      hashEl.textContent = hash.slice(zeros.length);
      hashEl.insertBefore(strong, hashEl.firstChild);
      nonceEl.textContent = nonce;
      box.classList.toggle("bad", !real);
      verdict.textContent = real
        ? "Low enough. The work is real."
        : "Too high. Every node would reject this block.";
      button.textContent = changed ? "Put it back" : "Change the counter by one";
      button.hidden = false;
    });
  }

  button.addEventListener("click", function () { changed = !changed; check(); });
  check().catch(function () { button.hidden = true; });
})();
