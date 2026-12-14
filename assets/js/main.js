/* Presentation Hub — deck engine.
   Runs only on pages that contain <main class="deck">. The hub page needs no JS. */
(function () {
  "use strict";

  var deck = document.querySelector(".deck");
  if (!deck) return;

  var stage = deck.querySelector(".stage");
  var slides = Array.prototype.slice.call(stage.querySelectorAll(".slide"));
  var total = slides.length;
  var current = 0;
  var phone = window.matchMedia("(max-width: 760px)");

  var deckName = deck.getAttribute("data-deck-name") || "";
  var shortTitle = deck.getAttribute("data-short-title") || "";
  var backHref = deck.getAttribute("data-back") || "../index.html";

  var ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>'
  };

  /* --- Number every slide and fill its footer --------------------------- */
  slides.forEach(function (s, i) {
    var n = i + 1;
    s.setAttribute("role", "group");
    s.setAttribute("aria-roledescription", "slide");
    s.setAttribute("aria-label", n + " of " + total);
    var no = s.querySelector(".slide-no");
    if (no) no.textContent = (n < 10 ? "0" : "") + n;
    var foot = s.querySelector(".slide-foot");
    if (foot) {
      foot.innerHTML = "";
      var a = document.createElement("span"); a.textContent = shortTitle;
      var b = document.createElement("span"); b.textContent = n + " / " + total;
      foot.appendChild(a); foot.appendChild(b);
    }
  });

  /* --- Build the chrome ------------------------------------------------- */
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html) e.innerHTML = html;
    return e;
  }

  var progress = el("div", "progress", "<span></span>");
  var top = el("header", "deck-bar deck-top");
  var back = el("a", "ctrl", ICON.home + '<span class="lbl">Back to Hub</span>');
  back.href = backHref;
  back.setAttribute("aria-label", "Back to Hub");
  var name = el("span", "deck-name");
  name.textContent = deckName;
  var gridBtn = el("button", "ctrl", ICON.grid + '<span class="lbl">Overview</span>');
  gridBtn.type = "button";
  gridBtn.setAttribute("aria-label", "Show all slides");
  gridBtn.setAttribute("aria-expanded", "false");
  top.appendChild(back); top.appendChild(name); top.appendChild(gridBtn);

  var bottom = el("nav", "deck-bar deck-bottom");
  bottom.setAttribute("aria-label", "Slide navigation");
  var prevBtn = el("button", "ctrl", ICON.back + '<span class="lbl">Previous</span>');
  prevBtn.type = "button"; prevBtn.setAttribute("aria-label", "Previous slide");
  var nextBtn = el("button", "ctrl", '<span class="lbl">Next</span>' + ICON.next);
  nextBtn.type = "button"; nextBtn.setAttribute("aria-label", "Next slide");
  var dots = el("div", "dots");
  var counter = el("span", "counter");
  counter.setAttribute("aria-live", "polite");
  slides.forEach(function (s, i) {
    var d = el("button");
    d.type = "button";
    d.setAttribute("aria-label", "Go to slide " + (i + 1));
    d.addEventListener("click", function () { go(i); });
    dots.appendChild(d);
  });
  var mid = el("div", "nav-group");
  mid.appendChild(dots); mid.appendChild(counter);
  bottom.appendChild(prevBtn); bottom.appendChild(mid); bottom.appendChild(nextBtn);

  var overview = el("div", "overview");
  overview.setAttribute("role", "dialog");
  overview.setAttribute("aria-label", "All slides");
  var ovTitle = el("h2");
  ovTitle.textContent = "All slides — click one to jump (Esc to close)";
  var ovGrid = el("div", "ov-grid");
  overview.appendChild(ovTitle); overview.appendChild(ovGrid);

  document.body.insertBefore(progress, document.body.firstChild);
  document.body.appendChild(top);
  document.body.appendChild(bottom);
  document.body.appendChild(overview);

  /* --- Navigation ------------------------------------------------------- */
  function go(i) {
    i = Math.max(0, Math.min(total - 1, i));
    slides[current].classList.remove("active");
    slides[current].setAttribute("aria-hidden", "true");
    current = i;
    slides[current].classList.add("active");
    slides[current].removeAttribute("aria-hidden");

    progress.firstChild.style.width = ((current + 1) / total) * 100 + "%";
    counter.textContent = (current + 1) + " / " + total;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;
    Array.prototype.forEach.call(dots.children, function (d, k) {
      d.setAttribute("aria-current", k === current ? "true" : "false");
    });
    if (history.replaceState) history.replaceState(null, "", "#" + (current + 1));
    if (phone.matches) deck.querySelector(".viewport").scrollTop = 0;
  }

  prevBtn.addEventListener("click", function () { go(current - 1); });
  nextBtn.addEventListener("click", function () { go(current + 1); });

  /* --- Scale the 1280×720 canvas to the viewport ------------------------ */
  function fit() {
    if (phone.matches) { stage.style.removeProperty("--scale"); return; }
    var vp = deck.querySelector(".viewport");
    var pad = 32;
    var s = Math.min((vp.clientWidth - pad) / 1280, (vp.clientHeight - pad) / 720);
    stage.style.setProperty("--scale", Math.max(s, 0.1));
  }
  window.addEventListener("resize", fit);

  /* --- Overview (thumbnails built on first open) ------------------------ */
  var built = false;
  function buildOverview() {
    slides.forEach(function (s, i) {
      var item = el("button", "ov-item");
      item.type = "button";
      var titleEl = s.querySelector(".slide-title, h1");
      var label = titleEl ? titleEl.textContent.trim() : "Slide " + (i + 1);
      item.setAttribute("aria-label", "Go to slide " + (i + 1) + ": " + label);
      var thumb = el("div", "ov-thumb");
      var inner = el("div", "ov-inner");
      var clone = s.cloneNode(true);
      clone.classList.add("active");
      clone.removeAttribute("aria-hidden");
      clone.setAttribute("aria-hidden", "true");
      inner.appendChild(clone);
      thumb.appendChild(inner);
      var cap = el("span", "ov-cap");
      var num = el("b"); num.textContent = i + 1;
      cap.appendChild(num);
      cap.appendChild(document.createTextNode(label));
      item.appendChild(thumb); item.appendChild(cap);
      item.addEventListener("click", function () { go(i); toggleOverview(false); });
      ovGrid.appendChild(item);
    });
    built = true;
  }
  function sizeThumbs() {
    var t = ovGrid.querySelector(".ov-thumb");
    if (t) ovGrid.style.setProperty("--thumb", t.clientWidth / 1280);
  }
  function toggleOverview(open) {
    if (open && !built) buildOverview();
    overview.classList.toggle("open", open);
    gridBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      sizeThumbs();
      Array.prototype.forEach.call(ovGrid.children, function (c, k) {
        c.setAttribute("aria-current", k === current ? "true" : "false");
      });
      ovGrid.children[current].focus();
    }
  }
  gridBtn.addEventListener("click", function () {
    toggleOverview(!overview.classList.contains("open"));
  });
  window.addEventListener("resize", function () { if (overview.classList.contains("open")) sizeThumbs(); });

  /* --- Keyboard and swipe ---------------------------------------------- */
  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var ovOpen = overview.classList.contains("open");
    if (e.key === "Escape") { if (ovOpen) toggleOverview(false); return; }
    if (ovOpen) return;
    switch (e.key) {
      case "ArrowRight": case "PageDown": case " ": e.preventDefault(); go(current + 1); break;
      case "ArrowLeft": case "PageUp": e.preventDefault(); go(current - 1); break;
      case "Home": e.preventDefault(); go(0); break;
      case "End": e.preventDefault(); go(total - 1); break;
      case "g": case "G": toggleOverview(true); break;
    }
  });

  var x0 = null, y0 = null;
  stage.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current + (dx < 0 ? 1 : -1));
    x0 = y0 = null;
  });

  /* --- Start ------------------------------------------------------------ */
  slides.forEach(function (s) { s.setAttribute("aria-hidden", "true"); });
  var start = parseInt(location.hash.slice(1), 10);
  current = 0;
  go(isNaN(start) ? 0 : start - 1);
  fit();
})();
