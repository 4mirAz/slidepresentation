/* Cinematic deck controller. Plain JavaScript, no dependencies, no network calls. */
(function () {
  "use strict";

  var stage = document.getElementById("stage");
  var all = Array.prototype.slice.call(stage.querySelectorAll(".slide"));
  var main = all.filter(function (s) { return !s.classList.contains("appendix"); });
  var appendix = all.filter(function (s) { return s.classList.contains("appendix"); });
  var counter = document.getElementById("counter");
  var timerBtn = document.getElementById("timer");
  var notesPanel = document.getElementById("notes-panel");
  var notesBody = document.getElementById("notes-body");
  var notesTitle = document.getElementById("notes-title");
  var notesPace = document.getElementById("notes-pace");
  var help = document.getElementById("help");
  var hud = document.querySelector(".hud");
  var notesBtn = document.querySelector('[data-action="notes"]');

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var total = main.length;
  var current = 0;
  var lastMainIndex = 0;
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  // Planned time per slide, and where each slide should end on the clock
  var plan = main.map(function (s) { return Number(s.getAttribute("data-time")) || 60; });
  var planEnd = [];
  plan.reduce(function (acc, t, i) { planEnd[i] = acc + t; return acc + t; }, 0);
  var slotSeconds = (Number(stage.getAttribute("data-minutes")) || 15) * 60;

  /* ---------- Scale the 1920 x 1080 stage to the viewport ---------- */
  // Skrin lebih lebar dari 16:9: pentas dilebarkan supaya latar slaid penuh ke tepi (tiada jalur hitam).
  // Skrin lebih tinggi: kekal 1920 x 1080 supaya susunan tidak meregang.
  function fit() {
    var vw = window.innerWidth, vh = window.innerHeight;
    var wide = vw / vh > 1920 / 1080;
    var w = wide ? Math.ceil(1080 * vw / vh) : 1920;
    stage.style.width = w + "px";
    stage.style.height = "1080px";
    var scale = wide ? vh / 1080 : vw / 1920;
    stage.style.transform = "translate(-50%, -50%) scale(" + scale + ")";
  }
  window.addEventListener("resize", fit);
  fit();

  /* ---------- Footer counters ---------- */
  main.forEach(function (s, i) {
    var c = s.querySelector(".slide-footer .count");
    if (c) c.textContent = pad(i + 1) + " / " + pad(total);
  });
  appendix.forEach(function (s) {
    var c = s.querySelector(".slide-footer .count");
    if (c) c.textContent = s.getAttribute("data-appendix") + " · backup";
  });

  /* ---------- Count-up for numbers marked data-count ---------- */
  function countUp(slide) {
    var nodes = slide.querySelectorAll("[data-count]");
    Array.prototype.forEach.call(nodes, function (el) {
      var target = Number(el.getAttribute("data-count"));
      if (reduceMotion.matches || !isFinite(target)) { el.textContent = String(target); return; }
      var start = null;
      var duration = 520;
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min(1, (ts - start) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      }
      el.textContent = "0";
      requestAnimationFrame(step);
    });
  }

  /* ---------- Show a slide ---------- */
  function show(index, opts) {
    opts = opts || {};
    if (index < 0 || index >= all.length) return;
    var prev = all[current];
    var next = all[index];
    var forward = index >= current;

    all.forEach(function (s) { s.classList.remove("is-active", "is-leaving", "is-entering", "from-right"); s.setAttribute("aria-hidden", "true"); });

    if (prev && prev !== next && !reduceMotion.matches && !opts.instant) {
      prev.classList.add("is-leaving");
      next.classList.add("is-entering");
      if (!forward) next.classList.add("from-right");
      window.setTimeout(function () { prev.classList.remove("is-leaving"); }, 600);
    }
    next.classList.add("is-active");
    next.setAttribute("aria-hidden", "false");
    current = index;

    var isAppendix = next.classList.contains("appendix");
    if (!isAppendix) lastMainIndex = index;
    counter.textContent = isAppendix
      ? next.getAttribute("data-appendix") + " · backup"
      : pad(index + 1) + " / " + pad(total);

    var hash = isAppendix ? "#" + next.getAttribute("data-appendix") : "#" + (index + 1);
    if (location.hash !== hash) history.replaceState(null, "", hash);

    countUp(next);
    renderNotes();
  }

  function go(delta) {
    var target = current + delta;
    if (target < 0 || target >= all.length) return;
    show(target);
  }

  function fromHash() {
    var h = decodeURIComponent(location.hash.replace("#", ""));
    if (/^B\d+$/i.test(h)) {
      var a = appendix.findIndex(function (s) { return s.getAttribute("data-appendix").toUpperCase() === h.toUpperCase(); });
      if (a >= 0) return main.length + a;
    }
    var n = parseInt(h, 10);
    if (n >= 1 && n <= total) return n - 1;
    return 0;
  }

  /* ---------- Timer ---------- */
  var remaining = slotSeconds;
  var running = false;
  var lastTick = 0;
  var tickHandle = null;

  function fmt(sec) {
    var s = Math.max(0, Math.round(Math.abs(sec)));
    return (sec < 0 ? "-" : "") + pad(Math.floor(s / 60)) + ":" + pad(s % 60);
  }
  function renderTimer() {
    if (!timerBtn) return; // pemasa dibuang dari paparan (permintaan pemilik)
    timerBtn.textContent = fmt(remaining) + (running ? "" : " ❚❚");
    timerBtn.classList.toggle("is-amber", remaining <= 120 && remaining > 30);
    timerBtn.classList.toggle("is-red", remaining <= 30);
    timerBtn.setAttribute("aria-label", (running ? "Pause" : "Start") + " timer, " + fmt(remaining) + " left");
    renderPace();
  }
  function tick() {
    var now = Date.now();
    remaining -= (now - lastTick) / 1000;
    lastTick = now;
    renderTimer();
  }
  function toggleTimer() {
    running = !running;
    if (running) { lastTick = Date.now(); tickHandle = window.setInterval(tick, 250); }
    else { window.clearInterval(tickHandle); tick(); }
    renderTimer();
  }
  function resetTimer() {
    running = false; window.clearInterval(tickHandle);
    remaining = slotSeconds; renderTimer();
  }

  /* ---------- Speaker notes ---------- */
  function renderPace() {
    if (!notesPanel.classList.contains("is-open")) return;
    var slide = all[current];
    if (!notesPace) return;
    if (slide.classList.contains("appendix")) { notesPace.textContent = "Backup slide · not in the time plan"; notesPace.classList.remove("is-behind"); return; }
    var elapsed = slotSeconds - remaining;
    var target = plan[current];
    var end = planEnd[current];
    var start = end - target;
    var behind = elapsed > end;
    notesPace.textContent = "Target " + fmt(target) + " for this slide · plan " + fmt(start) + "–" + fmt(end) + " · elapsed " + fmt(elapsed);
    notesPace.classList.toggle("is-behind", behind);
  }
  function renderNotes() {
    var slide = all[current];
    var src = slide.querySelector("aside.speaker-notes");
    notesBody.innerHTML = src ? src.innerHTML : "<p>No notes.</p>";
    var label = slide.classList.contains("appendix") ? slide.getAttribute("data-appendix") : pad(current + 1) + " / " + pad(total);
    notesTitle.textContent = "Speaker notes · " + label;
    renderPace();
  }
  function toggleNotes(force) {
    var open = typeof force === "boolean" ? force : !notesPanel.classList.contains("is-open");
    notesPanel.classList.toggle("is-open", open);
    notesPanel.setAttribute("aria-hidden", open ? "false" : "true");
    notesBtn.setAttribute("aria-pressed", open ? "true" : "false");
    renderNotes();
  }

  /* ---------- Overlays and fullscreen ---------- */
  var helpReturnFocus = null;
  function toggleHelp(force) {
    var open = typeof force === "boolean" ? force : !help.classList.contains("is-open");
    help.classList.toggle("is-open", open);
    if (open) { helpReturnFocus = document.activeElement; help.querySelector(".box").setAttribute("tabindex", "-1"); help.querySelector(".box").focus(); }
    else if (helpReturnFocus) { helpReturnFocus.focus(); }
  }
  function toggleFullscreen() {
    var request = null;
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) request = document.documentElement.requestFullscreen();
    } else if (document.exitFullscreen) {
      request = document.exitFullscreen();
    }
    // The browser may refuse (no user gesture, kiosk mode); that is not an error for the presenter
    if (request && request.catch) request.catch(function () {});
  }
  function toggleAppendix() {
    var inAppendix = all[current].classList.contains("appendix");
    if (inAppendix) show(lastMainIndex);
    else if (appendix.length) show(main.length);
  }

  /* ---------- Input ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    // Bila rajah dibesarkan, hanya Esc yang aktif supaya slaid tidak bertukar
    if (lightbox.classList.contains("is-open")) {
      if (e.key === "Escape") { closeLightbox(); e.preventDefault(); }
      else if (e.key !== "Tab") e.preventDefault();
      return;
    }
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    var key = e.key;
    var handled = true;
    if (help.classList.contains("is-open") && key !== "Escape" && key !== "?") return;
    switch (key) {
      case "ArrowRight": case "PageDown": case " ": go(1); break;
      case "ArrowLeft": case "PageUp": go(-1); break;
      case "Home": show(0); break;
      case "End": show(main.length - 1); break;
      case "s": case "S": toggleNotes(); break;
      case "f": case "F": toggleFullscreen(); break;
      case "b": case "B": toggleAppendix(); break;
      case "?": toggleHelp(); break;
      case "Escape": toggleHelp(false); toggleNotes(false); break;
      default: handled = false;
    }
    if (handled) e.preventDefault();
  });

  document.querySelector(".hud").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-action]");
    if (!btn) return;
    var a = btn.getAttribute("data-action");
    if (a === "prev") go(-1);
    else if (a === "next") go(1);
    else if (a === "notes") toggleNotes();
    else if (a === "timer") toggleTimer();
    else if (a === "fullscreen") toggleFullscreen();
    else if (a === "help") toggleHelp();
  });
  help.addEventListener("click", function (e) { if (e.target === help) toggleHelp(false); });

  // Click on the slide: right two thirds go forward, left third goes back
  stage.addEventListener("click", function (e) {
    if (e.target.closest("a, button")) return;
    var figImg = e.target.closest(".fig .frame img");
    if (figImg) { openLightbox(figImg); return; }
    var x = e.clientX / window.innerWidth;
    go(x < 0.33 ? -1 : 1);
  });

  // Swipe on touch screens
  var touchX = null, touchY = null;
  stage.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    var dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    touchX = touchY = null;
  }, { passive: true });

  window.addEventListener("hashchange", function () { var i = fromHash(); if (i !== current) show(i, { instant: true }); });

  // Fade the controls when idle so they do not distract the audience
  var idleHandle = null;
  function wake() {
    hud.classList.remove("is-idle");
    window.clearTimeout(idleHandle);
    idleHandle = window.setTimeout(function () { hud.classList.add("is-idle"); }, 3500);
  }
  document.addEventListener("mousemove", wake);
  document.addEventListener("touchstart", wake, { passive: true });

  /* ---------- Figure lightbox: klik rajah untuk besarkan ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = lightbox.querySelector("img");
  var lightboxCap = lightbox.querySelector("figcaption");
  var lightboxReturnFocus = null;
  function openLightbox(img) {
    var fig = img.closest("figure");
    var cap = fig ? fig.querySelector("figcaption") : null;
    lightboxImg.src = img.getAttribute("data-full") || img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxCap.textContent = cap ? cap.textContent : "";
    lightboxReturnFocus = document.activeElement;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    lightbox.querySelector(".lightbox-close").focus();
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    if (lightboxReturnFocus && lightboxReturnFocus.focus) lightboxReturnFocus.focus();
  }
  lightbox.addEventListener("click", closeLightbox);
  // Rajah boleh dibuka dengan papan kekunci juga
  Array.prototype.forEach.call(stage.querySelectorAll(".fig .frame img"), function (img) {
    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "Enlarge: " + img.alt);
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); openLightbox(img); }
    });
  });

  /* ---------- Slaid Live System: tab tukar gambar ---------- */
  Array.prototype.forEach.call(stage.querySelectorAll(".live-view"), function (view) {
    var img = view.querySelector(".frame img");
    var cap = view.querySelector("figcaption");
    var tabs = view.querySelectorAll(".live-tab");
    Array.prototype.forEach.call(tabs, function (tab) {
      tab.addEventListener("click", function () {
        Array.prototype.forEach.call(tabs, function (t) { t.classList.remove("is-on"); t.setAttribute("aria-pressed", "false"); });
        tab.classList.add("is-on");
        tab.setAttribute("aria-pressed", "true");
        img.src = tab.getAttribute("data-src");
        img.alt = tab.getAttribute("data-alt");
        img.setAttribute("aria-label", "Enlarge: " + img.alt);
        cap.textContent = tab.getAttribute("data-cap");
      });
    });
  });

  /* ---------- Start ---------- */
  current = fromHash();
  show(current, { instant: true });
  renderTimer();
  hud.classList.add("is-idle");
})();
