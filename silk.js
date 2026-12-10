/* Glass silk motion. Plain JavaScript, no libraries, no network requests, no cookies.
   Everything here is decoration: with motion off (or reduced motion asked for) every page is fully visible and nothing moves. */
(function () {
  "use strict";
  var R = document.documentElement, B = document.body;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  R.setAttribute("data-motion", reduce ? "off" : "on");
  function mo() { return R.getAttribute("data-motion") !== "off"; }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  var hooks = [], ticking = false;
  var prog = document.querySelector(".pbar i");
  function frame() {
    ticking = false;
    var y = window.scrollY, h = Math.max(1, R.scrollHeight - window.innerHeight);
    if (prog) prog.parentNode.style.setProperty("--p", (y / h).toFixed(4));
    for (var i = 0; i < hooks.length; i++) hooks[i](y, h);
  }
  function onscroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener("scroll", onscroll, { passive: true });
  window.addEventListener("resize", onscroll);
  function on(f) { hooks.push(f); }

  /* the refusal demo */
  var tb = document.getElementById("try"), out = document.getElementById("out");
  if (tb && out) tb.addEventListener("click", function () { var h = out.hidden; out.hidden = !h; tb.textContent = h ? "Reset" : "Move to Closed"; });

  /* pages other than the home page: blocks below the first screen ease in */
  var home = B.classList.contains("home");
  if (!home && "IntersectionObserver" in window) {
    var sel = "main > h2, main > h3, main > .card, main > .fig, main > .cols, main > .band, main > .amber, main > .chart, main > table, main > ul.get, main > .dl-box, main > blockquote, main > .show, main > .facts, main > .ways, main > .pa-grid, main > .gc-grid, main > p.notice";
    var els = [].slice.call(document.querySelectorAll(sel));
    var pio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove("pre"); pio.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: .05 });
    els.forEach(function (e) { e.classList.add("rvp"); if (e.getBoundingClientRect().top > window.innerHeight * .92) { e.classList.add("pre"); pio.observe(e); } });
  }
  if (!home) { onscroll(); return; }

  /* ---------- the home page ---------- */
  var chs = [].slice.call(document.querySelectorAll(".silk .ch")), dots = [].slice.call(document.querySelectorAll("#rail a"));
  var vh = window.innerHeight, pos = [], ribs = [], trk = document.getElementById("trk"), trkTop = 0;

  /* positions are measured once, and again only when the page changes size, so scrolling never forces a layout */
  function top(el) { var y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; }
  function measure() {
    vh = window.innerHeight;
    pos = chs.map(function (c) { return { t: top(c), h: c.offsetHeight }; });
    ribs.forEach(function (r) { r.t = top(r.el.parentNode); });
    if (trk) trkTop = top(trk);
  }
  /* how far the middle of the screen is outside a chapter; 0 while you are anywhere inside it, however long it is */
  function away(i, y) { var m = y + vh * .5; return Math.max(0, pos[i].t - m, m - (pos[i].t + pos[i].h)); }
  function offset(i, y) { return pos[i].t - y + Math.min(pos[i].h, vh) * .5 - vh * .5; }

  /* one animation loop. each value eases toward its target at the same speed on any screen refresh rate */
  var items = [], running = false, last = 0;
  function add(t, a, rest, k, eps) { items.push({ t: t, a: a, rest: rest, k: k || .11, eps: eps || .0008, v: null, done: null }); }
  function kick() { if (!running) { running = true; last = 0; requestAnimationFrame(tick); } }
  function tick(now) {
    var dt = last ? Math.min(64, now - last) : 16.7; last = now;
    var y = window.scrollY, mv = false;
    for (var i = 0; i < items.length; i++) {
      var it = items[i], t = mo() ? it.t(y) : it.rest; if (it.v === null) it.v = t;
      var d = t - it.v; if (Math.abs(d) > it.eps) { it.v += d * (1 - Math.pow(1 - it.k, dt / 16.7)); mv = true; } else it.v = t;
      if (it.v !== it.done) { it.done = it.v; it.a(it.v); }
    }
    if (mv) requestAnimationFrame(tick); else running = false;
  }

  /* chapter bar: a highlight slides to the chapter you are reading, and the counter rolls */
  var dock = document.getElementById("dock"), tabs = document.getElementById("tabs"), odc = document.getElementById("odc");
  var links = tabs ? [].slice.call(tabs.querySelectorAll("a")) : [], ind = tabs ? tabs.querySelector(".ind") : null, cur = -2;
  function spy(y) {
    var best = -1, bd = 1e9;
    if (pos.length && y > pos[0].t - vh * .6) for (var i = 0; i < pos.length; i++) { var d = away(i, y); if (d < bd) { bd = d; best = i; } }
    if (dock) dock.classList.toggle("stuck", y > 70);
    if (best === cur) return; cur = best;
    dots.forEach(function (a, i) { a.setAttribute("aria-current", i === best ? "true" : "false"); });
    links.forEach(function (a, i) { a.classList.toggle("on", i === best); if (i === best) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
    if (odc) odc.style.transform = "translateY(" + (-Math.max(0, best) * 1.2) + "em)";
    place();
  }
  function place() {
    if (!ind) return; var a = links[cur];
    if (!a) { ind.style.opacity = "0"; return; }
    ind.style.opacity = "1"; ind.style.width = a.offsetWidth + "px"; ind.style.transform = "translateX(" + a.offsetLeft + "px)";
    if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: a.offsetLeft - (tabs.clientWidth - a.offsetWidth) / 2, behavior: mo() ? "smooth" : "auto" });
  }
  on(spy); on(kick);
  var dt = document.getElementById("dock-theme"), tt = document.getElementById("theme-toggle");
  if (dt && tt) { dt.hidden = false; dt.addEventListener("click", function () { tt.click(); }); }

  /* the opening block lifts and softens as you leave it */
  var im = document.querySelector(".silk .intro-main");
  add(function (y) { return cl(y / (vh * .55), 0, 1); }, function (v) {
    if (!im) return; im.style.transform = "translate3d(0," + (-v * 46).toFixed(1) + "px,0) scale(" + (1 - v * .025).toFixed(4) + ")"; im.style.opacity = (1 - v * .88).toFixed(3);
  }, 0, .12);

  /* each chapter settles in and eases back; the big numerals drift */
  chs.forEach(function (c, i) {
    var num = c.querySelector(".num");
    add(function (y) { return cl(1 - (away(i, y) / vh) * 1.6, 0, 1); },
      function (v) { c.style.opacity = (.4 + .6 * v).toFixed(3); c.style.scale = (.98 + .02 * v).toFixed(4); }, 1, .1);
    if (num) add(function (y) { return cl(offset(i, y) / vh, -1.4, 1.4); }, function (v) { num.style.transform = "translate3d(0," + (v * -60).toFixed(1) + "px,0)"; }, 0, .1);
  });

  /* the big ribbons slide sideways as you scroll */
  [].forEach.call(document.querySelectorAll(".silk .tk"), function (el) {
    var r = { el: el, t: 0 }; ribs.push(r);
    add(function (y) { return cl((r.t - y - vh * .5) / vh, -1.5, 1.5) * -.3 * window.innerWidth - 220; },
      function (v) { el.style.transform = "translate3d(" + v.toFixed(1) + "px,0,0)"; }, -220, .09, .15);
  });

  /* chapters arrive */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -10% 0px", threshold: .03 });
    chs.forEach(function (c) { if (c.getBoundingClientRect().top < window.innerHeight * .9) c.classList.add("in"); io.observe(c); });
    /* counts rise, only for numbers that start below the first screen */
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return; var el = en.target; co.unobserve(el); if (!mo()) return;
        var to = parseInt(el.getAttribute("data-to"), 10), t0 = performance.now(), d = 1300; el.textContent = "0";
        (function s(t) { var p = cl((t - t0) / d, 0, 1), e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(to * e); if (p < 1) requestAnimationFrame(s); else el.textContent = to; })(t0);
      });
    }, { threshold: .7 });
    [].forEach.call(document.querySelectorAll(".stat b"), function (e) { if (e.getBoundingClientRect().top > window.innerHeight) co.observe(e); });
  } else { chs.forEach(function (c) { c.classList.add("in"); }); }

  /* a line draws through the three gates */
  var dr = document.getElementById("draw");
  if (dr && trk) {
    var L = dr.getTotalLength ? dr.getTotalLength() : 1000; dr.style.strokeDasharray = L;
    add(function (y) { return cl((vh * .82 - (trkTop - y)) / (vh * .5), 0, 1); }, function (v) { dr.style.strokeDashoffset = (L * (1 - v)).toFixed(1); }, 1, .09);
  }

  /* a soft light follows the pointer; cards tilt toward it */
  var glow = document.getElementById("glow"), gx = window.innerWidth / 2, gy = window.innerHeight / 3, px = gx, py = gy, grun = false;
  function gloop() { gx += (px - gx) * .08; gy += (py - gy) * .08; glow.style.transform = "translate3d(" + gx.toFixed(1) + "px," + gy.toFixed(1) + "px,0)"; if (Math.abs(px - gx) + Math.abs(py - gy) > .6) requestAnimationFrame(gloop); else grun = false; }
  var tiltOn = null, pe = null, pq = false;
  function flat(o) { o.style.setProperty("--rx", "0deg"); o.style.setProperty("--ry", "0deg"); o.style.setProperty("--lo", 0); }
  function tilt() {
    pq = false; var c = pe.target.closest && pe.target.closest(".silk .tilt");
    if (tiltOn && tiltOn !== c) flat(tiltOn); tiltOn = c; if (!c) return;
    var r = c.getBoundingClientRect(), x = (pe.clientX - r.left) / r.width, y = (pe.clientY - r.top) / r.height;
    c.style.setProperty("--rx", ((.5 - y) * 4).toFixed(2) + "deg"); c.style.setProperty("--ry", ((x - .5) * 5).toFixed(2) + "deg");
    c.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--my", (y * 100).toFixed(1) + "%"); c.style.setProperty("--lo", 1);
  }
  document.addEventListener("pointermove", function (e) {
    if (!mo() || e.pointerType === "touch") return;
    px = e.clientX; py = e.clientY; if (glow && !grun) { grun = true; requestAnimationFrame(gloop); }
    pe = e; if (!pq) { pq = true; requestAnimationFrame(tilt); }
  }, { passive: true });

  /* buttons lean toward the pointer */
  [].forEach.call(document.querySelectorAll(".silk .mag"), function (b) {
    b.addEventListener("pointermove", function (e) { if (!mo() || e.pointerType === "touch") return; var r = b.getBoundingClientRect(), dx = (e.clientX - (r.left + r.width / 2)) / r.width, dy = (e.clientY - (r.top + r.height / 2)) / r.height; b.style.transform = "translate(" + (dx * 7).toFixed(1) + "px," + (dy * 5).toFixed(1) + "px)"; });
    b.addEventListener("pointerleave", function () { b.style.transform = ""; });
  });

  /* links to chapters glide; grabbing the wheel stops the glide */
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  var gliding = 0;
  function stop() { gliding++; R.style.scrollBehavior = ""; }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || !mo()) return;
    var id = a.getAttribute("href").slice(1), el = id && document.getElementById(id); if (!el || id === "main") return;
    e.preventDefault(); if (history.replaceState) history.replaceState(null, "", "#" + id);
    el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true });
    var y0 = window.scrollY, y1 = Math.max(0, top(el) - 72), dur = Math.min(1200, 450 + Math.abs(y1 - y0) * .18), t0 = performance.now(), tok = ++gliding;
    R.style.scrollBehavior = "auto";
    (function s(t) { if (tok !== gliding) return; var p = cl((t - t0) / dur, 0, 1); window.scrollTo(0, y0 + (y1 - y0) * ease(p)); if (p < 1) requestAnimationFrame(s); else R.style.scrollBehavior = ""; })(t0);
  });
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", stop);

  /* the background: three shapes travel to a new arrangement for each chapter, and the wash shifts hue */
  var K = [[[0, 0, 1], [0, 0, 1], [0, 0, 1]], [[38, 6, 1.2], [-30, 22, .85], [24, -10, 1.1]], [[62, 30, .9], [-48, 6, 1.25], [-10, 40, .8]], [[10, 56, 1.3], [-6, -6, .8], [46, 12, 1]],
    [[-28, 34, 1.15], [22, 46, 1.1], [34, -18, .85]], [[44, -8, .85], [-34, 34, 1.2], [0, 26, 1.2]], [[18, 18, 1.4], [-20, -8, .9], [30, 36, .9]], [[0, 0, 1.1], [0, 0, 1.1], [0, 0, 1.1]]];
  var bl = [].slice.call(document.querySelectorAll(".blobs i"));
  var at = K[0].map(function (a) { return a.slice(); }), tg = K[0], brun = false;
  function bloop() {
    var mv = false;
    for (var k = 0; k < 3; k++) for (var m = 0; m < 3; m++) { var d = tg[k][m] - at[k][m]; if (Math.abs(d) > .02) { at[k][m] += d * .045; mv = true; } }
    bl.forEach(function (b, k) { b.style.transform = mo() ? "translate3d(" + at[k][0].toFixed(2) + "vw," + at[k][1].toFixed(2) + "vh,0) scale(" + at[k][2].toFixed(3) + ")" : ""; });
    if (mv) requestAnimationFrame(bloop); else brun = false;
  }
  on(function (y) {
    var mid = y + window.innerHeight * .55, i = 0, t = 0, tops = [0].concat(pos.map(function (p) { return p.t - vh * .2; }));
    for (i = 0; i < tops.length - 1; i++) { if (mid < tops[i + 1]) break; }
    var a = tops[i], b = tops[i + 1] || a + window.innerHeight; t = cl((mid - a) / Math.max(1, b - a), 0, 1); if (i >= tops.length - 1) { i = tops.length - 1; t = 0; }
    var ii = Math.min(i, K.length - 1), j = Math.min(K.length - 1, i + 1), e = t * t * (3 - 2 * t);
    tg = K[ii].map(function (s, k) { return s.map(function (v, m) { return v + (K[j][k][m] - v) * e; }); });
    if (!brun) { brun = true; requestAnimationFrame(bloop); }
  });
  function remeasure() { measure(); place(); kick(); onscroll(); }
  window.addEventListener("resize", remeasure); window.addEventListener("load", remeasure);
  if ("ResizeObserver" in window) new ResizeObserver(remeasure).observe(document.getElementById("main"));
  remeasure();
})();
