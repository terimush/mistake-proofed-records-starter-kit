/* A demonstration of one rule (Formula 1, Inspection list), written for this page.
   It is not the kit. No network calls, no storage, no cookies. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var loadedRejected = false;

  var MESSAGE =
    "Something a stage this record has already passed still needs filling in. " +
    "To mark it inspected: the quantity checked (not more than received), the result, and the inspector. " +
    "To disposition a non-Accept result: a linked non-conformance. " +
    "To close it: the linked non-conformance and its corrective action have to be complete " +
    "— the panel in the app says which part is outstanding.";

  function blank(v) { return v === null || v === undefined || String(v).trim() === ""; }

  function read() {
    var qc = $("qc").value, qr = $("qr").value;
    return {
      stage: $("stage").value,
      qr: blank(qr) ? null : Number(qr),
      qc: blank(qc) ? null : Number(qc),
      result: $("result").value,
      insp: $("insp").value,
      nc: $("nc").value,
      cr: $("cr").checked
    };
  }

  /* The three clauses, each "if the record is at or past this stage, X must be true". */
  function check(r) {
    var failed = [];
    // Clause 1: past Draft, quantity checked (not above received), result and inspector are present.
    if (r.stage !== "Draft") {
      var ok1 = r.qc !== null && r.qr !== null && r.qc <= r.qr && !blank(r.result) && !blank(r.insp);
      if (!ok1) {
        var why = [];
        if (r.qc === null) why.push("quantity checked is blank");
        else if (r.qr !== null && r.qc > r.qr) why.push("quantity checked is above quantity received");
        if (blank(r.result)) why.push("result is blank");
        if (blank(r.insp)) why.push("inspector is blank");
        failed.push({ n: 1, text: "Clause 1 (from Inspected on): " + why.join("; ") + "." });
      }
    }
    // Clause 2: at Dispositioned or Closed, a non-Accept result needs a non-conformance reference.
    if (r.stage !== "Draft" && r.stage !== "Inspected" && r.result !== "Accept" && blank(r.nc)) {
      failed.push({ n: 2, text: "Clause 2 (from Dispositioned on): the result is not Accept and the non-conformance reference is blank." });
    }
    // Clause 3: at Closed, a non-Accept result needs the closure flag set.
    if (r.stage === "Closed" && r.result !== "Accept" && !r.cr) {
      failed.push({ n: 3, text: "Clause 3 (Closed): the result is not Accept and the closure flag is not set." });
    }
    return failed;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function show(html) {
    var out = $("out");
    out.innerHTML = html;
    out.focus();
  }

  function save() {
    var r = read();
    var failed = check(r);
    if (failed.length) {
      var items = failed.map(function (f) { return "<li>" + esc(f.text) + "</li>"; }).join("");
      show('<div class="res refused"><strong>Refused. The record was not saved.</strong>' +
        "<p>The list’s message (one message covers every clause):</p>" +
        "<blockquote><p>" + esc(MESSAGE) + "</p></blockquote>" +
        "<p>Added by this demonstration, not by Lists, to show which clause failed:</p><ul>" + items + "</ul></div>");
      return;
    }
    var note = "";
    if (loadedRejected && r.result === "Accept" && r.stage === "Closed") {
      note = "<p>This record began as a rejection. Validation cannot see a field’s previous value, " +
        "so Lists permits this change, and the record closes as an accepted receipt without the closure evidence " +
        "a rejection would need.</p>";
    }
    show('<div class="res saved"><strong>Accepted by the rule. Nothing was actually saved.</strong>' + note + "</div>");
  }

  function setAll(v) {
    $("stage").value = v.stage; $("qr").value = v.qr; $("qc").value = v.qc;
    $("result").value = v.result; $("insp").value = v.insp; $("nc").value = v.nc; $("cr").checked = v.cr;
  }

  function reset() {
    loadedRejected = false;
    setAll({ stage: "Draft", qr: "100", qc: "", result: "", insp: "", nc: "", cr: false });
    $("out").innerHTML = "";
  }

  function preset() {
    loadedRejected = true;
    setAll({ stage: "Dispositioned", qr: "100", qc: "100", result: "Reject", insp: "Person A", nc: "NC-0001", cr: false });
    show('<div class="res"><strong>Loaded.</strong> A rejected record at Dispositioned, with its non-conformance reference. ' +
      "Now change Result to Accept and Stage to Closed, then press Save.</div>");
  }

  if ($("demo")) {
    $("save").addEventListener("click", save);
    $("reset").addEventListener("click", reset);
    $("preset").addEventListener("click", preset);
    $("demo").addEventListener("submit", function (e) { e.preventDefault(); });
  }

  // Exposed only so the written test table can be run against the same logic.
  window.__demoCheck = check;
})();
