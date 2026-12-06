/* Slideshows and the step-through. Everything is in the page already: with this script off, every slide
   and step is shown one after another. With it on, one is shown at a time, with controls.
   Slideshows advance on a timer, pause when the pointer or keyboard focus is inside them, and have a
   Pause button. If the visitor prefers reduced motion they start paused. No network requests. */
(function () {
  "use strict";
  var reduce = false;
  try { reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function btn(label, aria, cls) { var b = el("button", cls || "ctl", label); b.type = "button"; if (aria) b.setAttribute("aria-label", aria); return b; }
  var PLAY = "M8 5v14l11-7z", PAUSE = "M6 5h4v14H6z M14 5h4v14h-4z";
  function icon(d) { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + d + '"></path></svg>'; }

  function carousel(root) {
    var items = [].slice.call(root.querySelectorAll(":scope > .slide-item"));
    if (items.length < 2) return;
    var mini = root.classList.contains("mini");
    var cur = 0, paused = reduce, hover = false, timer = null;
    var bar = el("div", "show-bar");
    var dots = el("div", "dots"); dots.setAttribute("role", "group"); dots.setAttribute("aria-label", "Choose a slide");
    var dotBtns = items.map(function (it, i) {
      var b = btn(it.getAttribute("data-label") || ("Slide " + (i + 1)), "Show: " + (it.getAttribute("data-label") || (i + 1)), "dot");
      b.addEventListener("click", function () { go(i); });
      dots.appendChild(b); return b;
    });
    var side = el("span", "ctls"), count = el("span", "count");
    var prev = btn("‹", "Previous slide"), next = btn("›", "Next slide");
    var pp = btn("", "Pause slideshow"); pp.innerHTML = icon(PAUSE);
    prev.addEventListener("click", function () { go((cur + items.length - 1) % items.length); });
    next.addEventListener("click", function () { go((cur + 1) % items.length); });
    pp.addEventListener("click", function () { paused = !paused; paint(); });
    side.appendChild(count); side.appendChild(prev); side.appendChild(pp); side.appendChild(next);
    bar.appendChild(dots); bar.appendChild(side);
    root.insertBefore(bar, root.firstChild);
    var live = el("div", "live"); live.setAttribute("aria-live", "off"); live.setAttribute("aria-atomic", "true");
    items.forEach(function (it) { live.appendChild(it); });
    root.appendChild(live);
    root.classList.add("js");
    function paint() {
      items.forEach(function (it, i) { it.hidden = i !== cur; it.classList.toggle("on", i === cur); });
      dotBtns.forEach(function (b, i) { b.setAttribute("aria-current", i === cur ? "true" : "false"); });
      count.textContent = (cur + 1) + " of " + items.length;
      pp.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
      pp.innerHTML = icon(paused ? PLAY : PAUSE);
      live.setAttribute("aria-live", (paused || hover) ? "polite" : "off");
    }
    function go(i) { cur = i; paint(); }
    root.addEventListener("mouseenter", function () { hover = true; paint(); });
    root.addEventListener("mouseleave", function () { hover = false; paint(); });
    root.addEventListener("focusin", function () { hover = true; paint(); });
    root.addEventListener("focusout", function () { hover = false; paint(); });
    var every = parseInt(root.getAttribute("data-interval"), 10) || 6500;
    timer = setInterval(function () { if (!paused && !hover) go((cur + 1) % items.length); }, every);
    paint();
  }

  function stepper(root) {
    var items = [].slice.call(root.querySelectorAll(":scope > .step-item"));
    if (items.length < 2) return;
    var cur = 0;
    var tabs = el("div", "steps-tabs");
    var tb = items.map(function (it, i) {
      var b = el("button", "stab"); b.type = "button";
      b.setAttribute("aria-label", "Step " + (i + 1) + ": " + it.getAttribute("data-label"));
      b.innerHTML = '<span class="sbar"></span><span class="slab"></span>';
      b.lastChild.textContent = it.getAttribute("data-label");
      b.addEventListener("click", function () { go(i); });
      tabs.appendChild(b); return b;
    });
    var nav = el("div", "steps-nav");
    var back = btn("← Back", "", "ctl wide"), nextB = btn("", "", "ctl wide primary");
    var prog = el("div", "prog"), fill = el("div", "pfill"); prog.appendChild(fill);
    back.addEventListener("click", function () { go(Math.max(0, cur - 1)); });
    nextB.addEventListener("click", function () { go(cur === items.length - 1 ? 0 : cur + 1); });
    nav.appendChild(back); nav.appendChild(prog); nav.appendChild(nextB);
    root.insertBefore(tabs, root.firstChild); root.appendChild(nav);
    root.classList.add("js");
    function paint() {
      items.forEach(function (it, i) { it.hidden = i !== cur; it.classList.toggle("on", i === cur); });
      tb.forEach(function (b, i) {
        b.setAttribute("aria-current", i === cur ? "step" : "false");
        b.classList.toggle("reached", i <= cur);
      });
      back.disabled = cur === 0;
      nextB.textContent = (cur === items.length - 1 ? "Start over" : "Next step") + " →";
      fill.style.width = ((cur + 1) / items.length * 100) + "%";
    }
    function go(i) { cur = i; paint(); }
    paint();
  }


  function compare(root) {
    var items = [].slice.call(root.querySelectorAll(":scope > .cmp-item"));
    if (items.length < 2) return;
    var wrap = el("div", "cmp-switch"), grp = el("div"); grp.setAttribute("role", "group"); grp.setAttribute("aria-label", "Choose a view");
    var bs = items.map(function (it, i) {
      var b = btn(it.getAttribute("data-label"), "", ""); b.className = "";
      b.addEventListener("click", function () { go(i); });
      grp.appendChild(b); return b;
    });
    wrap.appendChild(grp); root.insertBefore(wrap, root.firstChild); root.classList.add("js");
    function go(k) { items.forEach(function (it, i) { it.hidden = i !== k; }); bs.forEach(function (b, i) { b.setAttribute("aria-pressed", i === k ? "true" : "false"); }); }
    go(0);
  }

  document.addEventListener("DOMContentLoaded", function () {
    [].slice.call(document.querySelectorAll("[data-carousel]")).forEach(carousel);
    [].slice.call(document.querySelectorAll("[data-stepper]")).forEach(stepper);
    [].slice.call(document.querySelectorAll("[data-compare]")).forEach(compare);
  });
})();

/* Home animation: a made-up record moves along the stage bar, each gate checks it, and Gate 3 refuses the save.
   The final frame is shown at once for visitors who prefer reduced motion. Pause and Replay are provided. No network requests. */
(function () {
  "use strict";
  var NAMES = ["Draft", "Inspected", "Dispositioned", "Closed"];
  var CH = [["Quantity checked", "Result recorded", "Named inspector"], ["Non-conformance linked to the non-Accept result"], ["Three causal levels recorded", "Action has an owner", "Approver differs from raiser and owner"]];
  var GN = ["Quantity, result and inspector present", "A non-Accept result has a linked non-conformance", "Three causal levels, an action with an owner, a different approver"];
  function frames() {
    var f = [{ stage: 0, gate: -1, gp: 0, n: 0, res: null, say: "Made-up record RC-2041 is a Draft.", ms: 1500 }];
    for (var g = 0; g < 3; g++) {
      var c = CH[g];
      f.push({ stage: g, gate: g, gp: g, n: 0, res: null, say: "Gate " + (g + 1) + " checks the record.", ms: 900 });
      for (var k = 1; k <= c.length; k++) f.push({ stage: g, gate: g, gp: g, n: k, res: null, bad: g === 2 && k === 3, say: "Gate " + (g + 1) + ": " + c[k - 1] + (g === 2 && k === 3 ? " - not met." : " - present."), ms: 900 });
      if (g < 2) {
        f.push({ stage: g, gate: g, gp: g + 1, n: c.length, res: "pass", say: "Gate " + (g + 1) + " passed.", ms: 900 });
        f.push({ stage: g + 1, gate: -1, gp: g + 1, n: 0, res: null, say: "RC-2041 moves to " + NAMES[g + 1] + ".", ms: 1100 });
      } else f.push({ stage: 2, gate: 2, gp: 2, n: 3, res: "fail", bad: true, say: "Save refused at Gate 3. The record stays Dispositioned.", ms: 6000 });
    }
    return f;
  }
  function init(root) {
    var FR = frames(), idx = 0, timer = null, paused = false, reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
    var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return root.querySelectorAll(s); };
    var pp = $(".ua-pp"), rp = $(".ua-rp");
    function render(fr) {
      $(".ua-say").textContent = fr.say;
      $(".ua-refuse").classList.toggle("on", fr.res === "fail");
      var ns = $$(".ua-node"), i;
      for (i = 0; i < 4; i++) { ns[i].className = "ua-node" + (i < fr.stage ? " done" : (i === fr.stage ? " cur" : "")); ns[i].textContent = i < fr.stage ? "\u2713" : String(i + 1); }
      for (var g = 0; g < 3; g++) $(".ua-sb[data-b='" + g + "']").className = "ua-sb" + (g < fr.gp ? " open" : "") + (g === fr.gate && fr.res === "fail" ? " fail" : "");
      var pos = fr.stage / 3 * 100;
      if (fr.gate >= 0) { pos = (fr.gate * 2 + 1) / 6 * 100; if (fr.res === "pass") pos = (fr.gate * 2 + 2) / 6 * 100; if (fr.res === "fail") pos -= 4; if (fr.res === null && fr.n === 0) pos = fr.stage / 3 * 100; }
      $(".ua-tok").style.left = pos + "%"; $(".ua-tok").className = "ua-tok" + (fr.res === "fail" ? " bump" : "");
      $(".ua-sf").style.width = pos + "%";
      var g2 = fr.gate >= 0 ? fr.gate : Math.min(fr.stage, 2), cp = $(".ua-cp");
      cp.className = "ua-cp" + (fr.res === "pass" ? " pass" : fr.res === "fail" ? " fail" : "");
      $(".ua-ct").textContent = "Gate " + (g2 + 1) + (fr.gate < 0 ? " (next)" : "") + ": " + NAMES[g2] + " to " + NAMES[g2 + 1];
      $(".ua-cr").textContent = GN[g2];
      var h = "";
      for (var k = 0; k < CH[g2].length; k++) {
        var shown = fr.gate >= 0 && k < fr.n, bad = shown && fr.bad && k === fr.n - 1 && g2 === 2;
        h += '<li class="' + (shown ? "on " + (bad ? "no" : "ok") : "") + '"><span class="ua-mk">' + (shown ? (bad ? "\u2715" : "\u2713") : "") + "</span>" + CH[g2][k] + "</li>";
      }
      $(".ua-cl").innerHTML = h;
    }
    function show(i) { idx = i; render(FR[i]); }
    function step() {
      clearTimeout(timer); if (paused) return;
      timer = setTimeout(function () { if (paused) return; if (idx < FR.length - 1) { show(idx + 1); step(); } else if (!reduce) { show(0); step(); } }, FR[idx].ms);
    }
    function setP(p) { paused = p; pp.textContent = p ? "Play" : "Pause"; pp.setAttribute("aria-label", p ? "Play animation" : "Pause animation"); if (!p) step(); else clearTimeout(timer); }
    pp.addEventListener("click", function () { setP(!paused); });
    rp.addEventListener("click", function () { paused = false; pp.textContent = "Pause"; pp.setAttribute("aria-label", "Pause animation"); show(0); step(); });
    if (reduce) { paused = true; pp.textContent = "Play"; pp.setAttribute("aria-label", "Play animation"); show(FR.length - 1); } else { show(0); step(); }
  }
  document.addEventListener("DOMContentLoaded", function () { [].slice.call(document.querySelectorAll("[data-pipe]")).forEach(init); });
})();
