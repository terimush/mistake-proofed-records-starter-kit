# Changelog

All notable changes to this kit are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versioning follows
[Semantic Versioning](https://semver.org/spec/v2.0.0.html) as interpreted for a documentation kit in
`VERSIONING.md`.

---

## [Unreleased]

### Changed

- **Easier to find your way in.** The front page and "Start here" open with two routes: try the ready-made
  version, or understand the pattern first. Names of other documents are now links with plain titles, and the
  contributing guide asks for that. No instruction or claim in them changed.
- **`QUICK-START.md`**: one page of steps for the ready-made version, each with how to tell it worked.

### Added

- **Larger text on large windows.** The worked canvas app drew small text on wide screens. Font sizes, positions and
  control sizes are now multiplied by one named formula, `nfScale`, which is 1 on smaller windows and at most 1.5.
  The app stays responsive. Tried by the author only, on the author's own screens; not on a small window.
- **Linking a non-conformance from the inspection screen.** The worked canvas app had no way to do this, so a receipt
  with a result other than Accept could not move to Dispositioned from the app. At Inspected, the record now offers
  the open, unlinked non-conformances (newest rows up to the Data row limit) and a **Link** button; it writes only the
  `Inspection` lookup on the non-conformance. Tried by the author only; see `docs/14-list-setup-script.md`.
- **A draft Power App**, `app/Quality_Records_App.msapp`, with `app/README.md`, saved from the author's build on
  10 December 2026. It replaces the `QMS_App.msapp` draft of 6 December. Built by its author in a personal tenant with
  synthetic data; not reviewed or tested by anyone but its author. The site address and IDs are placeholders, which
  `tools/prepare.html` fills in. It is not part of version 2.0.0.
- **`docs/13-app-settings-and-admin.md`** — what a canvas app's admin pages may let an administrator change without
  Studio and what never belongs on a settings page, how to change each protected item (stage names, choice values,
  causal depth, who may approve, required columns, validation, permissions, flows) deliberately, how a settings change
  and its restore are logged, and why who may change a setting is a SharePoint permission on the settings lists and not
  a page. It describes one worked build made and tested by one person in one tenant, with a tested / not-tested table. The
  app file under `app/` is a copy of that build.
- **A shorter set-up.** `flows/AllFlows.zip` holds all sixteen flows in one package, preset to "Create as new".
  `tools/prepare.html` puts your site address and list identifiers into that package and into the app file, on your
  own computer; it replaces the PowerShell helper.
- **`tools/setup-lists.js`** and `docs/14-list-setup-script.md`: a script, pasted into the browser console of your
  own site, that creates the nine lists with their columns, the three validation formulas, the guide topics and the
  settings-list permissions. On lists that already exist it only checks them. New test **T25**. Tried by the author
  only; see `docs/14-list-setup-script.md`.

### Changed

- **Counts in the worked canvas app now say when they may be too low.** Every page that counts reads at most the
  Data row limit from a list and gave no sign when it stopped. The row limit is now written in one place; the home
  page shows "N+" at the limit; Creation and dwell, Open work, Duties, Health check and Bug reports show a red line
  when a list they read has reached it; the overdue list says "Oldest 100 of N". New test **T24** in
  `docs/06-validation-and-test-plan.md`, and a "Row limit" note in `examples/compliance-status-dashboard.md`. Tried
  only with the limit lowered to 3 and 2 in the editor, not with more than 500 real rows. The app file under `app/`
  includes this.

---

## [2.0.0] — 2026-09-12

Eleven flows built and measured against records, and the measurements found three things the kit had
specified wrongly rather than three things built wrongly. See **Migration** at the end of this section
before upgrading a live build.

### Fixed

- **Three files would have been regressed to an earlier, less accurate state, and the release script's hash
  gate stopped it.** `README.md`, `START-HERE.md` and `docs/09-microsoft-lists-build.md` were edited directly
  in the repository on 9 September 2026 to record the 8 September test session. That edit never reached the
  working copy these releases are built from, so this release was carrying:

  | | What the repository says | What this release was about to overwrite it with |
  |---|---|---|
  | `README.md`, `START-HERE.md` | "Four defects were found... all four flows now pass their checks" | "two defects were found and corrected" |
  | `docs/09` F1a cost row | "Corrected 7 September and **5 of 5 on retest, 8 September**" | "Passed 4 of 5 checks" |
  | `docs/09` F2a cost row | "Corrected and **4 of 4 on retest, 8 September**" | "1 of 4 checks... **the flow has still never run**" |

  The last one contradicted this very changelog, which has recorded since v1.1.0 that *"the claim that F2a's
  corrected wiring was untested is removed; F2a has now been tested end to end."* All three passages are
  merged from the repository and then brought current: the kit now says the flows were run in **three**
  sessions, that the third found the specification rather than a flow at fault, and that all **eleven** flows
  pass.

  The cause is worth more than the fix. The release script's list of expected file contents had been built
  from a local zip, on the assumption that the repository held the same content for every file the release
  does not deliberately change. That assumption was never tested, and it was false for three files. The list
  is now **measured from the repository itself**, and the script says so, because a check derived from the
  thing it is meant to be checking is not a check.

- **`.zenodo.json`'s `notes` field carried an instruction to the maintainer into a published deposit.** It
  read, in full: *"Documentation and worked examples only; no executable code. Sample data is fabricated
  throughout. Before publishing, replace the placeholder ORCID with a real iD or remove the orcid field
  entirely."* That last sentence is a note to self. It was written when the ORCID was a placeholder, the
  ORCID became real, and the sentence stayed — in the one text in this repository that is published verbatim
  on a permanent landing page and cannot be corrected afterwards.

  The first half was wrong too, from the moment this release added `tools/check-column-writers.js`: the kit is
  no longer "no executable code". `notes` now describes what actually ships, and `RELEASE-CHECKLIST.md` §2
  gains a bullet saying to read that field out loud before **every** deposit rather than only the first.
- **`DISCLAIMER.md` said the kit contains no executable code, and it now ships a script.** Corrected rather
  than softened: the script is named, what it does is stated (reads a list's version history, issues only
  `GET`s, writes nothing, becomes no part of what you build), and the absence of warranty is restated over it.
  The deposit type stays `publication` / `technicalnote` — a technical note containing a diagnostic script is
  still a technical note, and `software` on a permanent landing page would misdescribe eleven documents as a
  program — but `RELEASE-CHECKLIST.md` §2 now says to re-examine that decision whenever a file with an
  extension other than `.md` is added, because the old justification was "no executable code" and that
  justification is what silently expired.
- **Five relative paths in backticks named a directory prefix rather than a file** — `` `docs/02` ``,
  `` `docs/06` ``, `` `docs/09` `` — which reads fine and fails the release checklist's rule that every
  backticked path resolves. Expanded.

- **`Closure_Ready` was specified as "written by one flow and by nothing else" and built as three writers that
  disagree.** `docs/09-microsoft-lists-build.md` required the flag to be re-evaluated from three trigger
  sources, and defined it over "**the** non-conformance linked to that inspection" — singular, on a model that
  permits many. Built as written, that is three flows writing one column from three different readings. On 11
  September 2026, in the reference tenant, approving a corrective action made one flow set the flag Yes at
  03:40:24 and another set it No at 03:40:59, on the same inspection. Both runs reported Succeeded, neither
  write was refused, nothing was logged, and the only trace was the item's version history. The section now
  says **every** non-conformance, names the `Inspection`-triggered flow as the sole writer, gives the other two
  a `Closure_Recheck_At` touch column instead of a verdict, and shows the loop-free way to quantify the
  predicate over all children. A matching entry is added to `docs/08-troubleshooting-and-faq.md`.
- **The F3 row in the §4 flow table said all three flows write the flag.** Corrected to name the single writer.

- **The flow count was wrong: F3 is three flows, not two, and the total is ten, not nine.**
  `docs/09-microsoft-lists-build.md` §4 required F3 to trigger on `Inspection` as well as on the two child
  lists — otherwise an inspection with no non-conformance is never visited — and then counted F3 as two flows
  two paragraphs later. Corrected, with a note that the third F3 flow is the one that closes the hole the
  warning describes and is therefore the last to cut, not the first.
- **The F4 row promised transition timestamps the column list does not create.** §2 creates `Inspected_On` and
  no other; there is no `Dispositioned_On` and no `Closed_On`. The row now says so, and a warning added to §4
  asks you to either add the columns or record in `docs/04-compliance-mapping.md` that two of the three
  transitions are unstamped.
- **`docs/02-hard-gate-pattern.md` §5 claimed a recovery the reference build does not have.** The section said
  a flow whose corrective write is refused must un-approve the record in the same update. On the reference
  build the flow logs the refusal and stops, which leaves a record that still looks approved. §5 now states the
  requirement as a requirement, says plainly that the reference build did not meet it, and adds the residual
  gap reproduced end to end on 9 September 2026 — a correctly approved action given a new owner, a save the
  platform accepted, a corrective write the gate itself refused, and a record that is self-approved while every
  shadow-column query reports it as properly separated.
- **The over-determined refusal capture in `docs/02-hard-gate-pattern.md` §5 is replaced with an isolated one.** The 8 September
  capture could not attribute the refusal to a single clause. §5 now describes the matched pair that does:
  one record, all three shadow columns present, approver equal to owner — refused; approver changed to a third
  person and nothing else — saved.
- **The closure lock had no release, and `docs/09-microsoft-lists-build.md` §3 told you to build the wrong
  repair.** The page said a reverted closure must "re-grant edit as well as change the stage". That rebuilds
  the list's permission set by hand, one principal at a time, and it drifts the moment anyone joins the team.
  It is now **restore inheritance** — a `resetroleinheritance` POST in the **else** branch of the same
  condition that locks, which is a harmless no-op on an item that already inherits and therefore needs no
  detection step. Measured on the reference build, 11 September 2026: `HasUniqueRoleAssignments` false → true
  on closure at 05:53:14, and true → false by 06:28 once the record left `Closed`, with all three transition
  stamps preserved through the cycle. `docs/06-validation-and-test-plan.md` T22 is the test, and it is the one
  nobody writes, because the failure only appears on the *second* stage change of a record that has been
  closed once.
- **`Grant access` cannot be handed a SharePoint group, and step 8 told you to hand it one.** The action takes
  e-mail addresses and nothing else: its people picker returns *No results found* for `Visitors` and for the
  full group name, and typing the name as dynamic content is refused on save with `Invalid parameter for
  'Grant access to an item or a folder'. Error: Enter a valid email.` The instruction as written could not be
  followed. §3 and step 8 now give the two routes that work — name the individual addresses, or issue the
  grant with an `addroleassignment` HTTP call — and `docs/08-troubleshooting-and-faq.md` carries the error
  text so the next person finds it by searching for what they actually saw.
- **The archive job's retention cutoff had nothing to measure from.** Step 9 filters on `Closed_On`, which §2
  did not create. The two changes are the same change, and neither document said so.

### Added

- **T21 — no two flows write the same column.** A paper check against the flow list, then a live check that
  reads the item's *version history* rather than its current value. It is the only test in the suite that
  cannot be satisfied by reading run histories or the log list, because the failure it looks for produces
  neither an error nor a log entry. `docs/06-validation-and-test-plan.md`.
- **Three entries in `docs/08-troubleshooting-and-faq.md` on the flow designer's editing model**, written after
  six flows were built through it: parameter fields accept insertion only, so a value is changed by removing
  the whole parameter and retyping it; renames commit on Save rather than on blur; a token editor mounts
  asynchronously and swallows anything typed in the first second or two; and the designer refuses to save a
  `Select` whose Map is a bare expression, even though the definition it shows in Code view is valid.

- **`docs/06-validation-and-test-plan.md` T20 — every string literal in a formula names a value the column can
  hold.** Added after the reference build's `Stage` column was found offering `Inpsected` while formula 1
  tested for `Inspected`, so that clause could never match. Validation refuses a formula naming a column it
  cannot resolve; a *value* the column cannot hold is not a resolution error and saves silently. The direction
  of the failure is why nothing found it — the gate became tighter than specified, not looser — and what it
  actually broke was T01, the clean walk, which had been unrunnable for four days without anyone noticing it
  had not been run. One row per literal, not per formula.
- **`docs/09-microsoft-lists-build.md` §7 — *What the second test session taught*.** The string-literal trap
  above; the fact that a run ending in a handled failure reports success, so run history is not a control
  report; and a note that the Power Automate designer accepts no parameter value from automation and the
  legacy import route is blocked, so these flows are built by hand or not at all.
- **`docs/08-troubleshooting-and-faq.md` — two entries.** *A clause in my validation formula never seems to
  fire, and the formula saved without complaint*; *A control failed, and the flow's run history shows a green
  tick*.
- **`docs/01-data-model.md` §*Who writes what*** — every column, keyed on **list plus column**, against its
  one writer; the three conditions under which a second writer is permissible; and a review gate. This is the
  artifact `docs/06-validation-and-test-plan.md` T21 has always told the reader to build and the kit never
  supplied. It exists because reading the kit **by flow** — the order every other page uses — makes a
  collision between two individually-correct flow specifications invisible, and reading it **by column** makes
  the same collision a duplicate row. Same information, one checkable order.

  The three conditions are the general result the reference build's defect paid for. A second writer is safe
  if **nothing reads the value** (the touch pattern, and why it works), or if it **can only move the value
  toward refusal, never toward passage** (`Approved` → No, `Stage` back out of `Closed`). `Closure_Ready`
  satisfied neither: formula 1 clause 3 reads it, and all three writers could set it Yes.

  Two exceptions the table surfaces that the prose never stated plainly: **`Stage` has two writers** — the
  user, and F3 on a revert — and **`Approved` has two**, the user and F1c's new un-approve branch. Both are
  now declared, with the reason each is safe, rather than being true and undocumented.
- **`tools/check-column-writers.js`** — T21's paper step, mechanized. Reads a list's version history over the
  REST API and reports per column which writes came from a flow and which from a person, using the `AppEditor`
  field that SharePoint stamps on every version, then flags any two flow writes that disagreed inside five
  minutes. No install, no module, GETs only; paste it into a browser console.

  It carries its own regression test — `node tools/check-column-writers.js --self-test` — replaying a fixture
  of twelve real versions from the reference build, including the pair 35 seconds apart that started all of
  this. **17 checks**, several of which pin behavior that looks like a bug and is not: the oldest retained
  version opens no finding, because nothing precedes it to diff against; a column designed to hold the latest
  value is reported **separately** rather than counted; and findings are ranked with consecutive-version pairs
  first, because a pair with other writes in between is as often one flow correctly changing its answer.

  **It was then run against the live reference build, and that found two defects in it the fixture could not.**
  First, every timestamp it printed was out by the reader's UTC offset: the versions endpoint returns `Created`
  without a timezone designator and `Modified` with one, in the same object, and `new Date()` reads the
  undesignated form as local time. The intervals stayed correct, so detection worked and only the evidence was
  wrong — the worse failure. Second, latest-value columns produced 12 of 18 raw findings, which is what forced
  the separate section and the ranking. Scored against a history that was already known, the run turned 51
  versions across 8 columns into 6 pairs, of which 3 were the real defect, and **both pairs it ranked first
  were the defect.**
- **`docs/11-migrating-from-1.1.md`** — the migration notes this release requires. Five ten-minute checks that
  tell a reader whether their build is affected, then the three required changes and one optional rename, with
  what each costs, what to do about records that already exist, and the option of not migrating at all with an
  honest account of what staying costs. `VERSIONING.md` promises migration notes with a MAJOR release; this is
  that promise kept.
- **`docs/06-validation-and-test-plan.md` T22 — a record that leaves `Closed` becomes editable again**, and
  **T23 — the archive keeps what the working list would have lost.** T22 exists because T12 proves the lock
  applies and nothing proved it comes off. T23 exists because archiving is a create-plus-delete and both
  halves lose something: the copy is stamped with the service account and today's date, and the archive list
  has only the columns its designer thought to give it.
- **`docs/09-microsoft-lists-build.md` §7 — *What the third test session taught*.** The specification defect
  that produced three writers; the one-writer-and-the-rest-poke correction with its three measurements; the
  closing of the residual gap; the `runAfter` rules, including that a Scope whose last action succeeds reports
  Succeeded whatever happened inside it; and the OData filter that must be built as one expression rather than
  as text with a token in it.
- **`Record_Json` on the archive list** — `@string(item())`, the whole source row, stored beside the named
  columns. The archive's column list is a guess about what a reader five years from now will need, and the
  JSON is the hedge against that guess being wrong. The reference build's single archived record carries
  seven fields the archive list has no column for.
- **A seventh entry in `docs/08-troubleshooting-and-faq.md`: a PowerShell script that cannot find text you can
  see in the file.** Windows PowerShell 5.1 decodes a BOM-less file with the system ANSI code page, so a
  UTF-8 em dash arrives as three characters and a pattern matching one of them fails. Writing that string back
  out as UTF-8 double-encodes every non-ASCII character in the file. Found when the release script refused to
  recognize a changelog heading that was plainly there.
- **A sixth entry in `docs/08-troubleshooting-and-faq.md`: a console script that does nothing on a list page
  and works on Site Contents.** A modern list page registers a service worker and replaces `window.fetch`;
  requests issued there were observed never settling — no error, no rejection. Measured, with the test that
  distinguishes the two pages.
- **Five entries in `docs/08-troubleshooting-and-faq.md`**: `Grant access` refusing a group; a record that
  left `Closed` and cannot be edited; the stray space inside a quoted OData date; an archive job that deleted
  a record and logged nothing; and a Scope reporting Succeeded around a failed action.

### Changed

- **The residual gap `docs/02-hard-gate-pattern.md` §5 describes is closed, and §5 now says so with
  measurements on both sides.** Until this release a flow whose corrective write the gate refused logged the
  refusal and stopped, leaving a record that still looked approved — the kit stated the un-approval as a
  requirement and admitted the reference build did not meet it. It is now built, as one action on the failure
  branch. Measured 11 September 2026: an owner changed to equal the approver at 05:34:26, the corrective write
  refused at 05:34:58, the un-approval returning `200` in the same run, and `Approved` = No by 05:35:30 —
  **sixty-four seconds**. Against the same trap one day earlier without the branch: **one hour sixteen
  minutes**, ended only by an unrelated write. The gate was identical in both cases. The difference is
  entirely in what happens on the failure path.
- **T18's finding is narrowed, and the weaker version is the true one.** The earlier text implied trigger
  conditions are unreliable in general. Re-tested 11 September 2026 with a record created and then modified:
  the creation produced exactly one run and the shadow column was written 32 seconds later; the modification
  produced **no run** across two polling intervals. So `@equals(body/Modified, body/Created)` — the
  **positive** form — works. It was the **negated** form, a guard waiting for a column to be empty, that never
  fired. The rule is now stated as: *a trigger condition that asks whether something is absent is unreliable,
  because absence is how a null column arrives.*
- **The flow count is eleven, not ten.** The archive job in step 9 is a flow like any other and has now been
  built, so it is counted. The cost note in §4 says budget for eleven, of which four were in the timed build.
- **`docs/01-data-model.md` gains `Dispositioned_On`, `Closed_On` and `Closure_Recheck_At`**, and the
  machinery-column note now distinguishes a column a flow keeps to recognize its own write
  (`Stage_Last_Processed`) from one that lets a flow ask another flow to re-evaluate without writing the
  column itself (`Closure_Recheck_At`).
- **The kit is now written in US English.** It was British English throughout. 156 substitutions across 30
  files, 33 distinct words — `licence` → `license`, `organisation` → `organization`, `behaviour` →
  `behavior`, `artefact` → `artifact`, `centre` → `center`, `analyse` → `analyze`, `recognise` →
  `recognize`, `defence` → `defense`, and the rest of that family. `CONTRIBUTING.md` and the pull-request
  template carried the old rule as an explicit requirement; both now state the new one, with its exceptions.

  **Two words are deliberately left alone**, and both would otherwise have been quiet mistakes. `Cancelled`
  keeps its double L: it is a `Stage` choice value in `docs/08-troubleshooting-and-faq.md`, both spellings are
  standard US usage, and `Cancelled` is the word Power Automate itself prints for a run status the kit quotes.
  The file `LICENSE` keeps its conventional name.

  **One word was a data-model change and is handled as one.** `Analysed` is a `Stage` choice value in
  `examples/nonconformance-intake.md`, and `Analysed_On` is a column. Both are renamed, in the prose, the
  diagram, the column table, the gate headings and the sample CSV together — because a literal in a formula
  that no longer matches a value the column can hold is exactly the defect `docs/06-validation-and-test-plan.md`
  T20 exists to catch, and a half-done spelling pass is the most likely way to create one. See the migration
  notes.

### Migration

**This is a MAJOR release under the kit's own rule**, and the rule is worth quoting because applying it here
cost a whole digit: *"A correction to something that was wrong in a way people built on is a MAJOR release,
not a PATCH, even though the intent was only to fix an error. The test is what it does to an existing build,
not what motivated the change."* (`VERSIONING.md`.) Three of the changes above meet that test — a reader who
built to v1.1.0 has three flows racing on one column, two unstamped transitions, and closed-then-reverted
records nobody can edit.

**The validation formulas are unchanged.** All three are byte-for-byte what v1.1.0 published, and they still
refuse exactly what they always refused. Everything that moved is in the machinery around them.

`docs/11-migrating-from-1.1.md` is the migration path: five checks that take about ten minutes and tell you
whether you are affected, then the three required changes and one optional rename, with what each costs. Check 2 is the one that matters and the
one nobody runs, because the defect it looks for produces no error, no failed run and no log entry — the only
trace is a pair of adjacent versions in the item's history.

---

## [1.1.0] — 2026-09-09

First release. Everything below the 1.0.0 import line was done between 20 August and 9 September 2026 and is tagged together as 1.1.0; the "Fixed" entries dated 8 September correct material that existed only in the unreleased draft.

### Added

- **`docs/06-validation-and-test-plan.md` gains T18 and T19.** T18 proves a trigger condition actually fires
  — the opposite failure to T17's loop, and the one that leaves a flow On, clean and silent. T19 proves a
  stamp is written once and then preserved, a fault invisible on the first save. Both carry rows in the
  results record.
- **`docs/09-microsoft-lists-build.md` §7 gains *What the first test session taught*:** that a null column is
  absent from the trigger payload rather than present-and-empty; that silent non-firing is a failure mode
  which looks like success; that a flow made by *Save as* inherits the original's field mappings, which is
  both why F1b took 3.9 minutes against F1a's 34.7 and how the mapping defect propagated; and that lists
  must be matched by GUID, not by name.
- **`docs/02-hard-gate-pattern.md` §5 gains the refusal check**, with the list's own refusal message captured
  from the reference build — the first time the separation-of-duties gate has been observed refusing a save
  — together with the caution that the observed refusal was over-determined, and that a gate reading shadow
  columns can be corrupted by the flows that maintain them.
- **`docs/08-troubleshooting-and-faq.md` gains two entries:** *My flow is switched on, the checker is clean,
  and it never runs*, and *The completion timestamp keeps moving*.

- **`GLOSSARY.md`** — every term the kit uses and does not stop to explain, grouped by when you meet it and
  written for someone who runs a quality system rather than someone who builds software. A cold first reader
  could not define *canvas app*, *delegation*, *shadow column*, *the grid*, *on the server* or *tenant* after
  thirty minutes with the kit, and every one of them is load-bearing.
- **`examples/sample-standalone-corrective-actions.csv`** — the corrective actions belonging to the
  standalone non-conformance example, with the `Verified_On` column that example adds. They were previously
  mixed into the core file, where their parents do not exist.

### Changed

- **Renamed.** The kit is now *Mistake-Proofed Quality Records* (repository `mistake-proofed-records-starter-kit`). "Hard gate" remains the name of the pattern inside the documents; only the title people meet first has changed.

- **The kit has been built from its own instructions**, by hand and with a stopwatch, in a personal
  Microsoft 365 tenant, following `WI-M365-01`; that tenant is no longer accessible and the system in the
  screenshots was rebuilt by the same process in a second one. `START-HERE.md` now says so, in one paragraph,
  and `docs/09-microsoft-lists-build.md` §7 records what the build taught.
- **The time estimate was replaced with a measured figure.** "An evening, or a weekend" in
  `docs/03-implementation-guide.md` and `START-HERE.md` becomes about two working days: 8.78 hours actual
  against a 4.36-hour plan for three lists, three formulas and four flows (stopwatch-timed, self-reported,
  one build). `docs/09-microsoft-lists-build.md` §4 carries the per-part table; figures not recorded were
  left as bracketed placeholders rather than guessed.
- **The placeholder build figures are filled in.** The four flow rows of the cost table in
  `docs/09-microsoft-lists-build.md` §4 now carry the figures from a second, instrumented build of the flows
  alone on 5 September 2026 (F1a 34.7 min, F1b 12.0 min build and test, F1c 7.7 min, F2a 21.8 min; 79.2 min
  with the failure-log list), stated as not summing with the 8.78 h of the first build. The lists-and-columns
  row says "not separately timed", with the 316 minutes the first build leaves for lists, columns and flows
  together; the unbuilt flows are said to be unbuilt. `docs/05-rollout-runbook.md` and
  `training/practitioner-talk.md` lose the last two "an evening" estimates.
- **A review of the running flows on 7 September 2026 found two defects, both corrected.** Every trigger
  condition in F1a, F1b and F1c, and the condition inside F2a, addressed the shadow columns by the encoded
  internal name (`body/Inspector_x005f_Email`) where the connector's trigger body used the plain key; the
  reference resolved to null, the self-trigger guard was true on every save, and F1a ran itself every thirty
  seconds for two days. F2a's reverse-lookup write was also wired to the parent's existing value rather than
  the trigger's `ID`, so it could never set the lookup; its condition carried an empty row and the flow had
  never been renamed. All conditions are rewritten with plain keys and the F2a wiring is corrected; the exact
  expressions are now in `docs/09-microsoft-lists-build.md` §4, *Trigger conditions and the F2 write*, with
  the read-back rule, and `docs/03-implementation-guide.md`'s loop warning carries the rule in two sentences.
  F2a was still untested at that point; it was tested end to end on 8 September, in the test session
  recorded in the Fixed block below.
- **`docs/06-validation-and-test-plan.md` gains T17, the loop test** — one edit, exactly one run, five
  minutes of silence, and a version number that did not climb — which each F-flow must pass before it is
  left on.
  `docs/08-troubleshooting-and-faq.md` gains *"My flow runs every thirty seconds and every run succeeds"*
  and *"The reverse lookup on the inspection never fills"*.
- **Formulas are budgeted as design work, not data entry.** The three validation formulas took 211 minutes
  against 31 allowed — about 40 % of the build. `docs/03-implementation-guide.md` says so once;
  `docs/09-microsoft-lists-build.md` §4 says why.
- **"My lists" versus site lists is now the first warning in the build.** Validation settings do not exist
  on personal lists in the Microsoft Lists app. A boxed warning opens `docs/09-microsoft-lists-build.md`,
  `START-HERE.md` gives it one sentence, and `docs/08-troubleshooting-and-faq.md` gains *"I can't find
  Validation settings"*, including what to do with data already entered.
- **The build order in `docs/09-microsoft-lists-build.md` §4 is annotated with the sequence that actually
  worked** — `WI-M365-01` Parts A to F mapped onto the ten steps, including the formulas-with-each-list
  order the work instruction used, why it is safe, and the prediction-before-test and stopwatch practices
  the step table had not asked for.

### Fixed

- **Three of the four published Gate 1 trigger conditions were wrong and are corrected.** The four P1 flows
  were exercised against records for the first time on 8 September 2026, and the session found that two of
  them never fired at all while a third looped. `docs/09-microsoft-lists-build.md` §4 now carries the tested
  expressions: F1b becomes `@equals(body/Modified, body/Created)` (fire on creation only, loop-safe by
  construction) in place of a guard that waited for a shadow column to be empty; F2a becomes
  `@not(empty(body/Inspection))` in place of `body/Inspection/Id`. F1a and F1c's conditions were already
  correct and are unchanged.
- **F1c wrote the owner's e-mail into the approver's shadow column.** The flow was built as a copy of F1a
  and inherited `Owner/Email` as the source for both `Owner_Email` and `Approved_By_Email`, so it put a
  wrong value into one of the three columns formula 3 adjudicates — and, because that column could then
  never agree with an empty `Approved_By`, it also looped. `docs/09-microsoft-lists-build.md` §4 now
  publishes F1c's full Update item mapping with the correct source.
- **An encoded column name survived the 7 September correction pass.** F1c's `Completed_On` expression still
  named `Completed_x005f_On`, so the "already stamped?" test was always true and the flow re-stamped the
  completion time on every run. Corrected, and the rule added: apply an encoding fix across the whole
  definition, then re-test.
- The claim that F2a's corrected wiring was untested is removed; F2a has now been tested end to end.

- **Formula 1's closure clause was satisfied by a machinery column being absent** — the exact shape
  `docs/01-data-model.md` calls the most expensive mistake in the kit. Re-anchored on `Result`, which the user
  sets. A dispositioned rejection could previously be closed in one grid save by clearing
  `NC_Reference_Text`.
- **Formula 2 did not enforce what its prose claimed.** It compared each causal level only against the one
  above it, so *"Operator error / Training gap / Operator error"* saved cleanly. All three pairs are now
  compared.
- **Formula 3 excused blank shadow columns**, because a comparison against an empty column is unequal. Both
  operands of both comparisons are now required to be present, and the `Nonconformance` lookup on
  `CorrectiveAction` is a required column so the raiser's address can always be copied down.
- **Flow F3 tested the wrong column.** Its specification said a corrective action "carries an `Approved_By`,
  which the list has already refused if it matched the raiser" — false, because formula 3 short-circuits
  while `Approved` is No, which is its default. A self-approval could reach closure with no refusal anywhere
  in the chain. F3 now tests `Approved`.
- **The yes/no comparison was written two ways** — `=TRUE` in formula 1, `<>"Yes"` in formula 3. Unified on
  the bare boolean, with an instruction to confirm it on your own tenant before trusting either.
- **"Blocks the reverse attack" was an overclaim.** Clearing `Result` is refused; *changing* it is not, and
  the record then closes as an accepted receipt. `docs/03-implementation-guide.md` step 7 always said so;
  `docs/09-microsoft-lists-build.md` now agrees, and the ceiling table names the consequence.
- **Nothing in the Lists build advanced a record**, while three other documents described a transition
  mechanism that does not exist on that route. Resolved in favor of what the build actually does: on Route A
  the user sets `Stage` and validation refuses illegal states. `docs/01-data-model.md`,
  `docs/03-implementation-guide.md` and `docs/09-microsoft-lists-build.md` now say the same thing, and
  `Stage` stays on the form.
- **The thirty-minute path was unrunnable by the reader it describes.** It required a created-date column and
  two SQL queries. It now branches on whether you have such a system, tells the reader who does not that they
  already have their answer, gives a spreadsheet method for the reader who does, and ends in one decision and
  one action.
- **`docs/08-troubleshooting-and-faq.md`** described a closed-with-nothing-filled-in record as "the platform,
  not a bug". Formula 1 refuses exactly that record; the symptom now points at the three build faults that
  actually cause it.
- **Three different answers to "what do I build first"** across `README.md`, `START-HERE.md` and
  `docs/03-implementation-guide.md`. One answer now, with the reasoning: incoming inspection first because it
  is the easiest to learn on, the non-conformance intake second because that is where the value is.
- **`docs/06-validation-and-test-plan.md`** — T06's second half expected a refusal no formula can make on
  Route A; T07's precondition described a record formula 2 refuses outright; several tests expected per-field
  messages on a route that has one message per list; T01 could not pass before flow F3 existed. All corrected
  per route.
- **The flow inventory read as five flows.** A SharePoint trigger binds to one list, so it is nine, plus the
  archive job. Every flow's write is itself subject to validation and can be refused silently, so every flow
  now carries the logging instruction only F3 had.
- **The closure lock had two unstated failure modes** — it needs a *site* owner connection, not a list owner,
  or the flow locks itself out of the records it must revert; and a reverted closure left a record nobody
  could edit, because nothing re-granted the permissions closure removed.
- **The archive job destroyed the evidence it exists to preserve.** Archiving is a create-plus-delete, so the
  copy carries the service account and today's date. The original `Created` and `Created By` must be carried
  into columns of your own first.
- **Column settings the formulas depend on were never stated** — choice defaults cleared, fill-in choices off
  on `Stage`, `Enforce unique values` on the three reference columns, `Quantity_Received` required. Each was
  a hole in a formula rather than a preference.
- **Four columns marked "system-set" had no writer named**, and the direction of the
  `Inspection`↔`Nonconformance` link was unstated — linking from the wrong side leaves a record that silently
  cannot advance. `Complete` was added to `CorrectiveAction` so `Completed_On` has an event to hang off.
- **Sample data** — `examples/sample-corrective-actions.csv` carried an extension column and three rows whose
  parents live in another example's file; `examples/sample-data.csv` set `Closure_Ready` true on accepted
  receipts that flow F3 would set false.

## [1.0.0] — 2026-08-20

Repository import. Not tagged and not released; first release is 1.1.0. Kept as the baseline the 1.1 changes are measured against.

### Added

- **`README.md`** — the problem, the idea, what is in the kit, and the boundaries, including where Microsoft
  Lists enforcement genuinely stops.
- **`START-HERE.md`** — three ways into the kit depending on whether you have 15 minutes, 30 minutes or half
  a day, plus the currency notes on ISO 9001 and CMMC status.
- **`docs/01-data-model.md`** — the three tables (`Inspection`, `Nonconformance`, `CorrectiveAction`), their
  columns with generic types, the relationships between them, and the two notes on person columns and
  system-set dates.
- **`docs/02-hard-gate-pattern.md`** — the pattern itself: what a gate is, the three places you can enforce
  one and why two of them fail an audit, the three mistakes that make a gate decorative, two design
  principles, and the distribution and dwell checks.
- **`docs/03-implementation-guide.md`** — the platform choice and its consequences, the infinite trigger loop
  warning, eight build steps, the single symptom that means you have outgrown Microsoft Lists, guidance on
  adapting the stages, and an honest time estimate.
- **`docs/04-compliance-mapping.md`** — a mapping to ISO 9001:2015 clauses and a deliberately narrow and
  conservative treatment of CMMC and NIST SP 800-171, each with an explicit statement of what is not covered.
- **`docs/05-rollout-runbook.md`** — getting from a built pilot to how the shop actually works: choosing the
  first process and team, the phases, the parallel run and its time limit, what to do when a gate gets routed
  around, and how to stop without losing the records.
- **`docs/06-validation-and-test-plan.md`** — a test suite for finding out whether what you built does what
  you think it does, the results record it produces, and the description of your build you can honestly give
  an auditor.
- **`docs/07-gate-self-test.md`** — a printable thirty-minute checklist for deciding whether the gates in a
  system you already run are real, usable on a build that did not come from this kit.
- **`docs/08-troubleshooting-and-faq.md`** — the failures people hit while building this, written as symptom,
  cause and fix, and the questions a skeptical quality manager or auditor actually asks.
- **`docs/09-microsoft-lists-build.md`** — the complete build on Microsoft Lists: the four enforcement
  mechanisms and their relative strength, the shadow-column technique that person, lookup and
  multiple-lines-of-text columns require, a table of which condition belongs on which list, the three
  validation formulas that follow from it — one per list, because a list holds one formula — the
  flow-maintained flag that carries a cross-list condition, the closure lock and its permission-scope
  ceiling, a ten-step build order, and the ceiling stated in one table.
- **`docs/10-canvas-app-gates.md`** — the app layer: why a canvas gate is advisory, a four-layer table of
  which gate belongs where, what the app genuinely adds that the list cannot (per-gate refusal messages,
  refusal before submission, capture at the moment of the work), the SharePoint delegation limit that makes a
  counting gate silently wrong past 500 rows, and a ranked ladder of workarounds — explicitly separated from
  the popular techniques that remove the warning while leaving the wrong answer in place. An appendix sets
  out the read-only-list arrangement that would make an app gate enforceable, clearly marked as untested and
  outside the build.
- **`examples/incoming-inspection-checklist.md`** — a complete worked example with all three gates written as
  explicit conditions, refusal messages, and a failing record walked through every stage.
- **`examples/nonconformance-intake.md`** — a non-conformance record that stands alone rather than hanging off
  an inspection, with five stages, causal-depth conditions that defeat the usual ways of faking depth, and two
  separate approver separations.
- **`examples/production-hard-gate-checklist.md`** — in-process production checks, the two optional tables
  they need, coverage arithmetic against a locked check frequency, and the condition that makes retrospective
  entry visibly impossible.
- **`examples/compliance-status-dashboard.md`** — six read-only panels, the two integrity panels placed first,
  and an explicit statement of what a green dashboard does not mean.
- **`examples/sample-data.csv`**, **`examples/sample-nonconformances.csv`**,
  **`examples/sample-corrective-actions.csv`**, **`examples/sample-standalone-nonconformances.csv`**,
  **`examples/sample-operations.csv`**, **`examples/sample-production-checks.csv`** — fabricated records for
  every table, including records deliberately left mid-stage so the gates can be seen refusing.
- **`DISCLAIMER.md`** — no warranty, no compliance claim, and the specific position on what a Route A build
  can and cannot be described as.
- **`CONTRIBUTING.md`** — what is useful to send back, the standard a worked example must meet, style rules,
  and the license position on contributions.
- **`VERSIONING.md`** — what MAJOR, MINOR and PATCH mean for a documentation kit, how releases are archived
  and cited, and which properties of the pattern are stable commitments.
- **`training/workshop-outline.md`** — a half-day hands-on workshop outline with a timed plan, the live
  demonstration sequence, and facilitator notes.
- **`training/practitioner-talk.md`** — speaker notes for a 45-minute practitioner talk with 15 minutes of
  questions, including the questions you will be asked and the honest answers.
- **`training/one-page-handout.md`** — a single printable page covering hard gates, the three mistakes, the
  self-test questions and the two analytical checks.
- **`.github/ISSUE_TEMPLATE/`** — templates for problem reports, worked-example proposals, and shop-floor
  objections.
- **`.github/pull_request_template.md`** — the contribution checklist.
- **`RELEASE-CHECKLIST.md`** — the maintainer's pre-flight, including every placeholder token and the two
  steps that are irreversible once a DOI is minted.
- **`CITATION.cff`**, **`.zenodo.json`**, **`LICENSE`** — citation metadata, archive metadata, and the MIT
  license.

### Notes

- **Versioning starts here.** Earlier draft numbering was used while the material was being written and was
  never published. No release before 1.0.0 exists publicly, and any reference to an earlier number is to an
  internal draft rather than to a released version. The public history begins with this entry.
- **All sample data is fabricated.** No real company, supplier, customer, product or person appears anywhere
  in the kit.
- **Standards references are dated.** ISO 9001 clause references are to the 2015 edition. CMMC and NIST
  SP 800-171 material reflects the position stated in `START-HERE.md`. Check both against current sources
  before relying on them.
- **This release documents a pattern, not software.** There is no executable code to install, and nothing
  here is validated for your use. See `DISCLAIMER.md`.
- **Microsoft Lists is the starting platform, and the guidance on it changed late in drafting.** Earlier
  drafts described Lists gates as advisory on the grounds that the platform has no column-level permissions.
  That understated it: list validation formulas are evaluated by the server on save, so a correctly written
  gate condition holds whichever client wrote the record. The documents were corrected before release, and
  `docs/09-microsoft-lists-build.md` states both what Lists enforces and where it genuinely stops.
- **An adversarial review before first publication changed several things, and they are worth knowing about
  if you read a pre-release copy.** A SharePoint list holds one validation formula and one message, so the
  gates for a list are now given as a single formula rather than one per gate. A formula sees one row of one
  list, so each condition is now placed on the list that owns its columns — causal depth on `Nonconformance`,
  the approver comparison on `CorrectiveAction` — and cross-list conditions are carried by a flow-maintained
  flag the formula reads. Validation formulas use display names, not internal names, and cannot read
  multiple-lines-of-text columns at all. The shadow email columns are written after the save, so a stage
  change needs two saves or an app. The in-process check counter counts in-process checks only. The
  read-only-list arrangement moved from the body of `docs/10-canvas-app-gates.md` to an appendix, because the
  assumption underneath it is unconfirmed and the body of the kit should not depend on it. Sample data and
  metadata were corrected to match.

[Unreleased]: https://github.com/terimush/mistake-proofed-records-starter-kit/compare/v2.0.0...HEAD
[2.0.0]: https://github.com/terimush/mistake-proofed-records-starter-kit/compare/v1.1.0...v2.0.0
[1.1.0]: https://github.com/terimush/mistake-proofed-records-starter-kit/compare/5481729f1949a05d89e8af28d09a6adc7f0f929d...v1.1.0
[1.0.0]: https://github.com/terimush/mistake-proofed-records-starter-kit/commit/5481729f1949a05d89e8af28d09a6adc7f0f929d
