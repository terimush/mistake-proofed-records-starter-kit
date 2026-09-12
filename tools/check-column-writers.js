/* ===========================================================================
   check-column-writers.js — the mechanized half of T21.

   Reads a SharePoint list's version history and reports, per column, which
   writes came from a flow and which came from a person, then flags any two
   FLOW writes that disagreed about the same column within a short window.

   That disagreement is the one failure in this kit that produces no error, no
   failed run and no log entry. Both flows report Succeeded. The only record of
   it anywhere is the version history, which is why this reads that and not the
   run histories.

   ---------------------------------------------------------------------------
   RUN IT IN A BROWSER

     1. Sign in to your SharePoint site.
     2. Open a CLASSIC page — Site Contents (`/_layouts/15/viewlsts.aspx`) is
        the reliable one. See "Run it from Site Contents" below; a modern list
        page is not a safe place to run this from.
     3. Open the developer console (F12 -> Console).
     4. Set LIST below, paste the whole file, press Enter.

   No install, no module, no credential typed anywhere. It uses the session you
   are already signed in with, and it only ever issues GETs.

   RUN ITS OWN TEST

     node tools/check-column-writers.js --self-test

   That replays a fixture taken from the reference build's real version history
   — the run in which two flows set `Closure_Ready` to opposite values 35
   seconds apart — and asserts the detector finds it. If you change the
   detection logic, run this first.

   ---------------------------------------------------------------------------
   WHAT IT CANNOT DO. Read this before trusting a clean result.

   * It is a TRIAGE tool, not a verdict. Run against the reference build on
     12 September 2026 it read 51 versions across 8 columns, raised 18 pairs,
     routed 12 of them into the latest-value section, and counted 6. Of those 6,
     three were the real defect and three were one flow correctly reversing its
     own verdict after a child record changed. **Both pairs it ranked first were
     the defect**, and every false positive fell below them — but the third true
     positive did too, so the rule is "read the consecutive ones first", not
     "read only the consecutive ones". Six pairs is a minute of work. Fifty-one
     versions is not.
   * It cannot say WHICH flow wrote a version. SharePoint records the writing
     application as "Microsoft Power Platform" for every flow alike. This finds
     the collision and the timestamp; you identify the two flows from their run
     histories at that moment.
   * It only sees RETAINED versions. A list keeping 50 versions has forgotten
     everything older, and a busy column can bury a collision inside a day.
   * Timestamps are printed in UTC. The versions endpoint returns `Created`
     without a timezone designator, so this parses it as UTC explicitly rather
     than letting the browser read it as local time — see `parseWhen`.
   * The OLDEST retained version is a baseline, not a change. Nothing precedes
     it to diff against, so a collision whose first half has aged out is not
     reported. Raise the list's version limit before you rely on this.
   * It only sees collisions that ACTUALLY HAPPENED, on the rows sampled. A
     second writer that has not yet disagreed is invisible here and visible in
     the ownership table in `docs/01-data-model.md`. Run both. The table is the
     claim; this is the reading.
   * A column changed once by a flow and once by a person is normal and is not
     reported — see exception 2 in that table.

   RUN IT FROM SITE CONTENTS, NOT FROM THE LIST'S OWN PAGE.
   A modern list page (`/Lists/<name>/AllItems.aspx`) runs a service worker and
   replaces `window.fetch` with its own wrapper — measured on the reference
   tenant, where `/native code/.test(String(window.fetch))` is false there and
   true on Site Contents. Requests issued from the console on that page did not
   complete. This script therefore uses XMLHttpRequest, which is not wrapped,
   but the page is still the wrong place to stand. Use Site Contents.

   MIT license, same as the rest of the kit. No warranty.
   =========================================================================== */

// ---------------------------------------------------------------------------
// CONFIGURE
// ---------------------------------------------------------------------------
var CONFIG = {
  // The list GUID, or its title. Prefer the GUID: `docs/09-microsoft-lists-build.md`
  // §7 records a session lost to a decoy list with a similar name, and
  // getbytitle() will happily return whichever one holds that title.
  LIST: 'Inspection',

  MAX_ITEMS: 25,      // rows to sample, newest-modified first
  WINDOW_SEC: 300,    // two flow writes this close, with different values, is a finding

  // Columns DESIGNED to hold the most recent value, where a flow writing twice
  // with different values is the point rather than a collision. Findings on
  // these are reported separately instead of alongside the real ones.
  //
  // Every entry here is a claim, and the ownership table in
  // `docs/01-data-model.md` is where it has to be justified. Adding a column to
  // this list to quiet the report, without a matching row in that table, is how
  // you turn this check off while appearing to run it.
  LATEST_VALUE_COLUMNS: ['Stage_Last_Processed', 'Closure_Recheck_At'],

  // Optional. Fill in from the ownership table in `docs/01-data-model.md` and
  // the report also flags columns whose observed writer contradicts the
  // declared one.  'user' | 'flow' | 'both'.  Anything absent is not checked.
  EXPECTED: {
    // Closure_Ready:      'flow',
    // Closure_Recheck_At: 'flow',
    // Quantity_Checked:   'user',
    // Stage:              'both',
  }
};

// ---------------------------------------------------------------------------
// THE DETECTOR — a pure function, so the self-test can exercise it without a
// network or a browser. Everything below it is transport and formatting.
// ---------------------------------------------------------------------------
var FLOW_APP = 'Microsoft Power Platform';

var IGNORE = ['Modified', 'Created', 'Editor', 'Author', 'Modified_By', 'Created_By', 'VersionId',
  'VersionLabel', 'IsCurrentVersion', 'owshiddenversion', 'OData__UIVersion', 'OData__UIVersionString',
  'OData__IsCurrentVersion', 'GUID', 'ComplianceAssetId', 'ContentTypeId', 'FileSystemObjectType',
  'Attachments', 'AttachmentFiles', 'ID', 'Id', 'AppEditor', 'AppAuthor', 'ServerRedirectedEmbedUri',
  'ServerRedirectedEmbedUrl', 'ContentType'];

function decodeName(s) { return s.replace(/_x005f_/g, '_').replace(/_x0020_/g, ' '); }

/**
 * Parse a SharePoint timestamp as UTC.
 *
 * Not defensive programming for its own sake. The versions endpoint returns
 * `Created` WITHOUT a timezone designator and `Modified` WITH one, in the same
 * object:
 *
 *     "Created":  "2026-09-11T02:58:05"      <- no Z
 *     "Modified": "2026-09-11T02:58:05Z"
 *
 * `new Date()` reads an undesignated string as LOCAL time, so every timestamp
 * this tool printed came out shifted by the viewer's UTC offset — four hours on
 * the reference tenant. The gaps between versions stayed correct, because both
 * ends shifted together, so detection worked and only the evidence was wrong.
 * That is the worse failure: you open the run history at the wrong hour, find
 * nothing, and conclude the tool is broken.
 *
 * Found by running this against the live tenant. It is invisible in a fixture,
 * because a fixture is written with the Z already on it.
 */
function parseWhen(s) {
  if (!s) return null;
  var hasZone = /[Zz]$|[+-]\d{2}:?\d{2}$/.test(s);
  return new Date(hasZone ? s : s + 'Z');
}

function scalar(v) {
  if (v === null || v === undefined) return '';
  if (typeof v !== 'object') return String(v);
  if ('Value' in v) return String(v.Value);            // choice
  if ('Email' in v) return String(v.Email);            // person
  if ('LookupValue' in v) return String(v.LookupValue);// lookup
  if ('Id' in v) return 'id:' + v.Id;
  return JSON.stringify(v);
}

/**
 * @param versions  the raw array from  .../items(N)/versions
 * @param windowSec two flow writes this far apart or closer, disagreeing, is a finding
 * @returns { stats, findings, oldest, newest }
 */
function analyze(versions, windowSec) {
  var stats = {}, findings = [], oldest = null, newest = null;
  var rows = versions.slice().sort(function (a, b) {
    return parseFloat(a.VersionLabel) - parseFloat(b.VersionLabel);
  });
  var lastFlow = {}, prev = null;

  rows.forEach(function (v, idx) {
    var cur = {};
    Object.keys(v).forEach(function (k) {
      var n = decodeName(k);
      if (IGNORE.indexOf(n) >= 0 || n.indexOf('odata') === 0 || n.charAt(0) === '@') return;
      cur[n] = scalar(v[k]);
    });

    var when = parseWhen(v.Created || v.Modified);
    if (!oldest || when < oldest) oldest = when;
    if (!newest || when > newest) newest = when;

    // The discriminator. SharePoint stamps the writing application on the
    // version, so a flow's write and a person's write are told apart without
    // instrumenting anything.
    var byFlow = scalar(v.AppEditor) === FLOW_APP;

    if (prev) {
      var cols = {};
      Object.keys(prev).forEach(function (c) { cols[c] = 1; });
      Object.keys(cur).forEach(function (c) { cols[c] = 1; });

      Object.keys(cols).forEach(function (col) {
        var before = prev[col] || '', after = cur[col] || '';
        if (before === after) return;

        stats[col] = stats[col] || { flow: 0, user: 0 };
        stats[col][byFlow ? 'flow' : 'user']++;

        if (!byFlow) return;                  // a person's write never opens a finding
        var last = lastFlow[col];
        if (last && last.value !== after && (when - last.when) / 1000 <= windowSec) {
          findings.push({
            column: col,
            gapSec: Math.round((when - last.when) / 1000),
            // Adjacent means nothing at all happened to the row between the two
            // writes. That is the sharpest signature of two flows disagreeing.
            // A gap with other versions in it is more often ONE flow correctly
            // re-evaluating because something changed underneath it - see the
            // ranking note in the report.
            adjacent: (idx - last.idx) === 1,
            first:  { version: last.version, at: last.when.toISOString(), value: last.value || '(blank)' },
            second: { version: v.VersionLabel, at: when.toISOString(), value: after || '(blank)' }
          });
        }
        lastFlow[col] = { value: after, when: when, version: v.VersionLabel, idx: idx };
      });
    }
    prev = cur;
  });

  return { stats: stats, findings: findings, oldest: oldest, newest: newest };
}

// ---------------------------------------------------------------------------
// REPORT
// ---------------------------------------------------------------------------
function render(info, itemCount, versionsRead, findings, oldest, newest, opts) {
  var stats = opts.stats, expected = opts.expected || {}, latest = opts.latestValueColumns || [];
  var real  = findings.filter(function (f) { return latest.indexOf(f.column) < 0; });
  var churn = findings.filter(function (f) { return latest.indexOf(f.column) >= 0; });
  // Strongest first: adjacent pairs, then by how close together they were.
  real.sort(function (a, b) {
    if (a.adjacent !== b.adjacent) return a.adjacent ? -1 : 1;
    return a.gapSec - b.gapSec;
  });
  var L = [];
  L.push('T21 - column writers, read from version history');
  L.push(new Array(73).join('='));
  L.push('list            ' + info.Title);
  L.push('versioning      ' + (info.EnableVersioning ? 'on' : 'OFF - this check cannot work') +
         ', keeps ' + info.MajorVersionLimit);
  L.push('sampled         ' + itemCount + ' item(s), ' + versionsRead + ' versions');
  L.push('window covered  ' + (oldest ? oldest.toISOString() : '-') +
         '  to  ' + (newest ? newest.toISOString() : '-'));
  L.push('');
  L.push('COLUMN                          FLOW WRITES   USER WRITES   OBSERVED WRITER');
  L.push(new Array(73).join('-'));

  Object.keys(stats).sort().forEach(function (col) {
    var s = stats[col];
    var obs = (s.flow && s.user) ? 'both' : s.flow ? 'flow' : 'user';
    var note = (expected[col] && expected[col] !== obs) ? '   <-- declared ' + expected[col] : '';
    while (col.length < 30) col += ' ';
    L.push(col + String(s.flow).padStart(11) + String(s.user).padStart(14) + '   ' + obs + note);
  });
  L.push('');

  function lines(fs) {
    fs.forEach(function (f) {
      L.push('  item ' + f.item + ' - ' + f.column + '   (' + f.gapSec + ' s apart' +
             (f.adjacent ? ', CONSECUTIVE VERSIONS' : ', other writes in between') + ')');
      L.push('      v' + f.first.version  + '  ' + f.first.at  + '  ->  ' + f.first.value);
      L.push('      v' + f.second.version + '  ' + f.second.at + '  ->  ' + f.second.value);
      L.push('');
    });
  }

  if (!real.length) {
    L.push('NO DISAGREEMENT FOUND in the versions retained for the rows sampled.');
    L.push('That is not the same as "one writer per column". Check the ownership table in');
    L.push('docs/01-data-model.md as well, and read the caveats at the top of this file.');
  } else {
    L.push(real.length + ' DISAGREEMENT(S) - two flow writes, one column, different values:');
    L.push('');
    lines(real);
    L.push('Strongest first. A pair marked CONSECUTIVE VERSIONS had nothing else happen to');
    L.push('the row in between, which is the signature of two flows disagreeing. A pair with');
    L.push('other writes in between is as often ONE flow correctly changing its answer');
    L.push('because something changed underneath it - a child record relinked, a chain');
    L.push('completed. Read what those intervening versions did before calling it a defect.');
    L.push('');
    L.push('Where it is real: both runs will show Succeeded and the log list will be empty.');
    L.push('Identify the two flows from their run histories at those timestamps, then give');
    L.push('the column one writer and the others a touch column - docs/09 §3.');
  }

  if (churn.length) {
    L.push('');
    L.push(new Array(73).join('-'));
    L.push(churn.length + ' on latest-value column(s), reported separately and NOT counted above:');
    L.push('');
    lines(churn);
    L.push('These columns are configured as LATEST_VALUE_COLUMNS, which says a flow writing');
    L.push('them twice with different values is the design. This tool cannot tell that apart');
    L.push('from two flows disagreeing - SharePoint stamps every flow as the same application.');
    L.push('So the list is a claim you are making, and the ownership table is where you back');
    L.push('it. Read these anyway: one of them being wrong looks exactly like this.');
  }
  return L.join('\n');
}

// ---------------------------------------------------------------------------
// BROWSER
// ---------------------------------------------------------------------------
function runInBrowser() {
  var SITE = location.origin +
    location.pathname.split('/_layouts')[0].split('/Lists')[0].replace(/\/$/, '');

  // XMLHttpRequest, not fetch: a modern list page replaces window.fetch with a
  // wrapper of its own. See the note at the top of this file.
  function get(u) {
    return new Promise(function (resolve, reject) {
      var x = new XMLHttpRequest();
      x.open('GET', SITE + u, true);
      x.setRequestHeader('Accept', 'application/json;odata=nometadata');
      x.timeout = 30000;
      x.onreadystatechange = function () {
        if (x.readyState !== 4) return;
        if (x.status !== 200) return reject(new Error(x.status + ' on ' + u + ' - ' +
          String(x.responseText || '').slice(0, 200)));
        try { resolve(JSON.parse(x.responseText)); } catch (e) { reject(e); }
      };
      x.onerror = function () { reject(new Error('network error on ' + u)); };
      x.ontimeout = function () {
        reject(new Error('timed out on ' + u + ' - are you on a modern list page? Use Site Contents.'));
      };
      x.send();
    });
  }

  var listPath = /^[0-9a-f-]{36}$/i.test(CONFIG.LIST)
    ? "/_api/web/lists(guid'" + CONFIG.LIST + "')"
    : "/_api/web/lists/getbytitle('" + CONFIG.LIST + "')";

  return get(listPath + '?$select=Title,ItemCount,EnableVersioning,MajorVersionLimit').then(function (info) {
    return get(listPath + '/items?$select=Id&$top=' + CONFIG.MAX_ITEMS).then(function (r) {
      var items = r.value, all = { stats: {}, findings: [], oldest: null, newest: null }, read = 0;

      return items.reduce(function (chain, it) {
        return chain.then(function () {
          return get(listPath + '/items(' + it.Id + ')/versions').then(function (vr) {
            read += vr.value.length;
            var a = analyze(vr.value, CONFIG.WINDOW_SEC);
            Object.keys(a.stats).forEach(function (c) {
              all.stats[c] = all.stats[c] || { flow: 0, user: 0 };
              all.stats[c].flow += a.stats[c].flow;
              all.stats[c].user += a.stats[c].user;
            });
            a.findings.forEach(function (f) { f.item = it.Id; all.findings.push(f); });
            if (a.oldest && (!all.oldest || a.oldest < all.oldest)) all.oldest = a.oldest;
            if (a.newest && (!all.newest || a.newest > all.newest)) all.newest = a.newest;
          }).catch(function (e) { console.warn('item ' + it.Id + ': ' + e.message); });
        });
      }, Promise.resolve()).then(function () {
        var report = render(info, items.length, read, all.findings, all.oldest, all.newest,
                            { stats: all.stats,
                              expected: CONFIG.EXPECTED,
                              latestValueColumns: CONFIG.LATEST_VALUE_COLUMNS });
        console.log(report);
        window.T21 = { report: report, stats: all.stats, findings: all.findings };
        return all.findings.length + ' finding(s). Full text in window.T21.report';
      });
    });
  }).catch(function (e) { console.error(e); window.T21ERR = String(e); throw e; });
}

// ---------------------------------------------------------------------------
// SELF-TEST
//
// The fixture is not invented. Every version label, timestamp and value below
// is from inspection item 1 of the reference build on 11 September 2026, the
// day three flows were found writing one column. `AppEditor` is reproduced as
// recorded: versions 2963 to 2969 were written by flows, 2961, 2962 and 2970
// by a person.
// ---------------------------------------------------------------------------
var FIXTURE = [
  { VersionLabel: '2959.0', Created: '2026-09-09T03:52:50Z', AppEditor: '',       Stage: 'Inspected',    Closure_Ready: 'false', Stage_Last_Processed: 'Inspected' },
  { VersionLabel: '2960.0', Created: '2026-09-11T02:58:05Z', AppEditor: FLOW_APP, Stage: 'Inspected',    Closure_Ready: 'true',  Stage_Last_Processed: 'Inspected' },
  { VersionLabel: '2961.0', Created: '2026-09-11T02:59:48Z', AppEditor: '',       Stage: 'Dispositioned', Closure_Ready: 'true',  Stage_Last_Processed: 'Inspected' },
  { VersionLabel: '2962.0', Created: '2026-09-11T02:59:51Z', AppEditor: '',       Stage: 'Closed',       Closure_Ready: 'true',  Stage_Last_Processed: 'Inspected' },
  { VersionLabel: '2963.0', Created: '2026-09-11T03:00:20Z', AppEditor: FLOW_APP, Stage: 'Closed',       Closure_Ready: 'true',  Stage_Last_Processed: 'Closed' },
  { VersionLabel: '2964.0', Created: '2026-09-11T03:00:36Z', AppEditor: FLOW_APP, Stage: 'Dispositioned', Closure_Ready: 'false', Stage_Last_Processed: 'Closed' },
  { VersionLabel: '2965.0', Created: '2026-09-11T03:00:51Z', AppEditor: FLOW_APP, Stage: 'Dispositioned', Closure_Ready: 'false', Stage_Last_Processed: 'Dispositioned' },
  { VersionLabel: '2966.0', Created: '2026-09-11T03:25:05Z', AppEditor: FLOW_APP, Stage: 'Dispositioned', Closure_Ready: 'true',  Stage_Last_Processed: 'Dispositioned' },
  { VersionLabel: '2967.0', Created: '2026-09-11T03:27:18Z', AppEditor: FLOW_APP, Stage: 'Dispositioned', Closure_Ready: 'false', Stage_Last_Processed: 'Dispositioned' },
  { VersionLabel: '2968.0', Created: '2026-09-11T03:40:24Z', AppEditor: FLOW_APP, Stage: 'Dispositioned', Closure_Ready: 'true',  Stage_Last_Processed: 'Dispositioned' },
  { VersionLabel: '2969.0', Created: '2026-09-11T03:40:59Z', AppEditor: FLOW_APP, Stage: 'Dispositioned', Closure_Ready: 'false', Stage_Last_Processed: 'Dispositioned' },
  { VersionLabel: '2970.0', Created: '2026-09-11T04:14:06Z', AppEditor: '',       Stage: 'Dispositioned', Closure_Ready: 'true',  Stage_Last_Processed: 'Dispositioned' }
];

function selfTest() {
  var fail = 0;
  function check(name, got, want) {
    var ok = JSON.stringify(got) === JSON.stringify(want);
    if (!ok) fail++;
    console.log((ok ? 'PASS  ' : 'FAIL  ') + name +
      (ok ? '' : '\n        got  ' + JSON.stringify(got) + '\n        want ' + JSON.stringify(want)));
  }

  var r = analyze(FIXTURE, 300);
  var c = r.findings.filter(function (f) { return f.column === 'Closure_Ready'; });

  check('three disagreements on Closure_Ready', c.length, 3);
  check('the 151 s pair is flagged as non-consecutive',
        c.filter(function (f) { return f.gapSec === 151; })[0].adjacent, false);
  check('the 35 s pair is flagged as consecutive',
        c.filter(function (f) { return f.gapSec === 35; })[0].adjacent, true);
  check('the canonical pair is 35 s apart',
        c.map(function (f) { return f.gapSec; }).indexOf(35) >= 0, true);
  check('it names the right two versions',
        c.filter(function (f) { return f.gapSec === 35; })
         .map(function (f) { return [f.first.version, f.first.value, f.second.version, f.second.value]; })[0],
        ['2968.0', 'true', '2969.0', 'false']);
  check('a person setting the same column is not a finding',
        r.findings.filter(function (f) { return f.second.version === '2970.0'; }).length, 0);
  check('but the person\'s write is still counted', r.stats.Closure_Ready.user, 1);
  check('and the flow writes are counted', r.stats.Closure_Ready.flow, 6);
  check('Stage is seen as written by both', 
        (r.stats.Stage.flow > 0) && (r.stats.Stage.user > 0), true);
  check('a 133 s gap is inside the window, a 786 s gap is not',
        c.map(function (f) { return f.gapSec; }).sort(function (a, b) { return a - b; }), [35, 133, 151]);

  // The oldest retained version is a baseline, not a change: there is nothing
  // before it to diff against. 2959 is the baseline here, so nothing it holds
  // can open a finding — correct, rather than a miss to fix. It is the method's
  // sharpest limitation and it is why the version limit matters: had the window
  // started one version later, the 151 s pair below would have been invisible.
  // Pinned so nobody "fixes" it into a false positive.
  check('the oldest retained version opens no finding',
        c.filter(function (f) { return f.first.version === '2959.0'; }).length, 0);

  // The versions endpoint omits the Z on Created. Parsing that as local time
  // shifts every reported timestamp by the viewer's UTC offset while leaving the
  // gaps correct, so the detection still works and only the evidence is wrong.
  var undesignated = FIXTURE.map(function (v) {
    var c = {}; Object.keys(v).forEach(function (k) { c[k] = v[k]; });
    c.Created = c.Created.replace('Z', '');
    return c;
  });
  var u = analyze(undesignated, 300).findings.filter(function (f) { return f.column === 'Closure_Ready'; });
  check('a Created with no Z is still read as UTC',
        u.filter(function (f) { return f.gapSec === 35; })[0].second.at, '2026-09-11T03:40:59.000Z');
  check('and the findings are otherwise identical', u.length, c.length);

  var narrow = analyze(FIXTURE, 60).findings.filter(function (f) { return f.column === 'Closure_Ready'; });
  check('a 60 s window keeps only the 35 s pair', narrow.length, 1);

  // Stage_Last_Processed is F4's own loop guard: it holds the latest stage and
  // is rewritten after every transition, so one flow writing it twice with
  // different values 31 s apart is correct behavior and not a collision. The
  // detector cannot see the difference, so the report separates them and this
  // pins that it does.
  r.findings.forEach(function (f) { f.item = 1; });
  var withSplit = render({ Title: 'x', EnableVersioning: true, MajorVersionLimit: 50 },
    1, FIXTURE.length, r.findings, r.oldest, r.newest,
    { stats: r.stats, expected: {}, latestValueColumns: ['Stage_Last_Processed'] });
  check('a latest-value column is not counted as a disagreement',
        /3 DISAGREEMENT\(S\)/.test(withSplit), true);
  check('the consecutive pair is ranked first',
        withSplit.split('DISAGREEMENT(S)')[1].indexOf('CONSECUTIVE VERSIONS') <
        withSplit.split('DISAGREEMENT(S)')[1].indexOf('other writes in between'), true);
  check('but it is still shown, not hidden',
        /Stage_Last_Processed/.test(withSplit.split('reported separately')[1] || ''), true);

  console.log('');
  console.log(fail ? fail + ' CHECK(S) FAILED' : 'all checks passed');
  return fail;
}

// ---------------------------------------------------------------------------
// ENTRY POINT
// ---------------------------------------------------------------------------
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { analyze: analyze, render: render, selfTest: selfTest, FIXTURE: FIXTURE };
  if (process.argv.indexOf('--self-test') >= 0) process.exit(selfTest() ? 1 : 0);
} else if (typeof window !== 'undefined') {
  runInBrowser();
}
