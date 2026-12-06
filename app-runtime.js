/* A small renderer for the app mockup. Written for this site; it makes no network requests and stores nothing.
   Each app is a template (with {{name}} holes, <sc-if> and <sc-for>) plus a script that defines a class
   Component with renderVals(). This file turns the template into live DOM and re-renders on setState. */
(function () {
  "use strict";
  var HOLE = /\{\{\s*([\w$.]+)\s*\}\}/g, WHOLE = /^\s*\{\{\s*([\w$.]+)\s*\}\}\s*$/;
  var BOOL = { disabled: 1, checked: 1, hidden: 1, readonly: 1, selected: 1, required: 1, multiple: 1 };
  var EVENTS = { onclick: "click", onchange: "change", oninput: "input", onkeydown: "keydown", onfocus: "focusin", onblur: "focusout" };

  function DCLogic() { this.state = {}; this.props = {}; }
  DCLogic.prototype.setState = function (p) {
    this.state = Object.assign({}, this.state, typeof p === "function" ? p(this.state) : p);
    if (this.__render) this.__render();
  };
  window.DCLogic = DCLogic;

  function lookup(scope, path) {
    var parts = path.split("."), v = scope;
    for (var i = 0; i < parts.length; i++) { if (v === null || v === undefined) return undefined; v = v[parts[i]]; }
    return v;
  }
  function subst(str, scope) {
    return str.replace(HOLE, function (_, p) { var v = lookup(scope, p); return v === null || v === undefined ? "" : String(v); });
  }

  function build(node, scope, doc) {
    var t = node.nodeType;
    if (t === 3) return [doc.createTextNode(node.nodeValue.indexOf("{{") >= 0 ? subst(node.nodeValue, scope) : node.nodeValue)];
    if (t !== 1) return [];
    var name = node.localName;
    if (name === "helmet") return [];
    var kids = function (s) { var out = []; for (var c = node.firstChild; c; c = c.nextSibling) out = out.concat(build(c, s, doc)); return out; };
    if (name === "sc-if") {
      var m = WHOLE.exec(node.getAttribute("value") || "");
      return m && lookup(scope, m[1]) ? kids(scope) : [];
    }
    if (name === "sc-for") {
      var lm = WHOLE.exec(node.getAttribute("list") || ""), as = node.getAttribute("as") || "item";
      var list = lm ? lookup(scope, lm[1]) : null, out = [];
      (list || []).forEach(function (it, i) {
        var s = Object.create(scope); s[as] = it; s[as + "Index"] = i;
        for (var c = node.firstChild; c; c = c.nextSibling) out = out.concat(build(c, s, doc));
      });
      return out;
    }
    var el = node.namespaceURI && node.namespaceURI !== "http://www.w3.org/1999/xhtml" ? doc.createElementNS(node.namespaceURI, name) : doc.createElement(name);
    var handlers = null;
    for (var i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i], an = a.name, av = a.value;
      if (an.indexOf("hint-") === 0) continue;
      var wm = WHOLE.exec(av);
      if (EVENTS[an]) { var fn = wm ? lookup(scope, wm[1]) : null; if (typeof fn === "function") { handlers = handlers || {}; handlers[EVENTS[an]] = fn; } continue; }
      if (wm) {
        var v = lookup(scope, wm[1]);
        if (BOOL[an]) { if (v) el.setAttribute(an, ""); continue; }
        if (v === null || v === undefined) v = "";
        el.setAttribute(an, String(v));
      } else if (av.indexOf("{{") >= 0) {
        el.setAttribute(an, subst(av, scope));
      } else {
        el.setAttribute(an, av);
      }
    }
    if (handlers) el.__on = handlers;
    var k = kids(scope);
    for (var j = 0; j < k.length; j++) el.appendChild(k[j]);
    return [el];
  }

  var FORM = { INPUT: 1, TEXTAREA: 1, SELECT: 1 };
  function syncForm(el) {
    if (!FORM[el.tagName]) return;
    var type = (el.getAttribute("type") || "").toLowerCase();
    if (type === "checkbox" || type === "radio") { el.checked = el.hasAttribute("checked"); return; }
    if (el.hasAttribute("value")) { var v = el.getAttribute("value"); if (el.value !== v) el.value = v; }
    else if (el.tagName === "TEXTAREA") { var tv = el.__text || ""; if (el.value !== tv) el.value = tv; }
  }
  function patchAttrs(oldEl, newEl) {
    var i, a;
    for (i = oldEl.attributes.length - 1; i >= 0; i--) { a = oldEl.attributes[i].name; if (!newEl.hasAttribute(a)) oldEl.removeAttribute(a); }
    for (i = 0; i < newEl.attributes.length; i++) { a = newEl.attributes[i]; if (oldEl.getAttribute(a.name) !== a.value) oldEl.setAttribute(a.name, a.value); }
    oldEl.__on = newEl.__on;
  }
  function patchChildren(oldP, newKids) {
    var i = 0;
    for (; i < newKids.length; i++) {
      var o = oldP.childNodes[i], n = newKids[i];
      if (!o) { oldP.appendChild(n); continue; }
      if (o.nodeType === n.nodeType && o.nodeName === n.nodeName) {
        if (o.nodeType === 3) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; }
        else {
          patchAttrs(o, n);
          if (o.tagName === "TEXTAREA") { o.__text = n.textContent; } else {
            var nk = []; while (n.firstChild) nk.push(n.removeChild(n.firstChild));
            patchChildren(o, nk);
          }
          syncForm(o);
        }
      } else { oldP.replaceChild(n, o); }
    }
    while (oldP.childNodes.length > newKids.length) oldP.removeChild(oldP.lastChild);
  }

  window.mountDC = function (opts) {
    var root = opts.root, tpl = opts.template, doc = root.ownerDocument;
    var Component = new Function("DCLogic", opts.code + "\n;return Component;")(DCLogic);
    var comp = new Component();
    var frag = tpl.content ? tpl.content : tpl;
    function render() {
      var vals = comp.renderVals();
      var kids = [];
      for (var c = frag.firstChild; c; c = c.nextSibling) kids = kids.concat(build(c, vals, doc));
      var wrap = doc.createElement("div"); wrap.style.display = "contents";
      kids.forEach(function (k) { wrap.appendChild(k); });
      // textarea values come from their text
      [].forEach.call(wrap.querySelectorAll("textarea"), function (ta) { ta.__text = ta.textContent; });
      var nk = []; while (wrap.firstChild) nk.push(wrap.removeChild(wrap.firstChild));
      patchChildren(root, nk);
      [].forEach.call(root.querySelectorAll("input,textarea,select"), syncForm);
    }
    comp.__render = render;
    Object.keys(EVENTS).forEach(function (k) {
      var type = EVENTS[k];
      root.addEventListener(type, function (e) {
        for (var t = e.target; t && t !== root.parentNode; t = t.parentNode) {
          if (t.__on && t.__on[type]) { t.__on[type](e); }
          if (t === root) break;
        }
      });
    });
    if (comp.componentDidMount) comp.componentDidMount();
    render();
    return comp;
  };
})();
