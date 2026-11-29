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

/* ShadowCore easter egg — five quick taps on the PocketCore tesseract, or the
   word "shadow" typed on a keyboard, turn the page into ShadowCore. The mode
   is one class on <body>: nothing is stored, nothing is fetched, and a reload
   leaves the site exactly as it was. */
(function () {
  "use strict";

  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-shadow-trigger]"));
  if (!triggers.length) return;

  var TAPS = 5;          // taps in a burst
  var TAP_GAP = 700;     // ms allowed between two taps of the same burst
  var section = document.getElementById("shadowcore");
  var exitChip = document.querySelector(".shadow-exit");
  var marks = Array.prototype.slice.call(document.querySelectorAll("img.pc-mark[data-shadow-src]"));
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  /* taps */
  var count = 0;
  var lastTap = 0;
  triggers.forEach(function (el) {
    el.addEventListener("click", function (ev) {
      ev.preventDefault();
      var now = Date.now();
      count = now - lastTap <= TAP_GAP ? count + 1 : 1;
      lastTap = now;
      el.classList.remove("tap");
      void el.offsetWidth;
      el.classList.add("tap");
      window.setTimeout(function () { el.classList.remove("tap"); }, 320);
      if (count >= TAPS) { count = 0; toggle(); }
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
