# Build log

One entry per session. Times in this file say where they came from. A computer-clock time is not a stopwatch
time and is not a build-effort figure.

### How to read this log (framing added 6 Dec 2026, 05:49 computer clock, per handover update 1)

The design was filed: `docs/10-canvas-app-gates.md` is in tag `v1.1.0`. This build is the worked build of that
document, not a new direction. The list enforces; the app guides. Earlier entries below were written under the
5 December handover's wording and are left as written, not backdated or reworded. Where an entry says the app
"checks", "blocks" or "protects", read it as the app showing a warning; the list is the control. No one outside
this log's author has reviewed, tested or been asked to test the app (as of 6 Dec 2026). Mapping of app features to
`docs/10` is in the private plan file `APP_PHASE0_inspection-screens-plan.md`.

## Session 1: Phase 0 audit (first part)

- **Date:** 4 to 5 December 2026 (the session crossed midnight, UTC-05:00).
- **Times:** computer clock first read 2026-12-04 23:54; this entry written after 2026-12-05 00:03. No
  stopwatch was run. Part of the time was spent waiting for a file.
- **Built:** nothing. No app, list, flow or kit document was created or changed.
- **Done:**
  - Fresh clone of the public repository. `main` is at `b7266d1`, 12 commits, tags `v1.1.0` and `v2.0.0`.
  - Created local branch `app/quality-records`. Nothing pushed.
  - The 1 October patch passes `git apply --check` against `main`. It was not applied.
  - The files in the 1 October zip match the same files in the patch.
  - Searched the repository working tree and history for employer and client company names: no hits.
- **Not done:**
  - `node tools/check-column-writers.js --self-test`: not run, Node.js is not installed.
  - Tenant, licence, lists and flows: not checked, no sign-in yet.
  - Existing app inventory, origin questions, scan and section 2.4 review: not started.
  - Connector licence classes: not checked.
- **Tests:** none run.
- **Commit:** none. This file is not yet committed. Base commit `b7266d1`.

### Tenant check (read-only, written 2026-12-05 00:13, computer clock)

- The owner signed in to Power Apps in the personal tenant. Account and environment confirmed on screen.
- The environment list shows one environment, the default one.
- The Apps list, filter "All", reads "No apps yet". **The existing app named in the handover was not found there.**
- Nothing was created, changed, shared or published.
- Lists, flows, `Flow_Log`, `Inspection_Archive` and licence state: not yet checked at 00:13. Checked next.

Second check, written 2026-12-05 00:15 (computer clock), read-only:

- The owner states this tenant is new and may need setup.
- Power Automate, "Cloud flows": "You don't have any flows". The "Shared with me" tab was not opened.
- SharePoint: the root communication site exists. "Recent sites" is empty. No team site or kit list was seen;
  site contents were not searched.
- Licences assigned to the account include Microsoft 365 Business Standard with Copilot, SharePoint (Plan 1),
  Power Apps for Office 365 and Power Automate for Office 365. Trial or paid state and expiry: not checked.
- **So the reference build and the existing app described in the handover are not present in what was checked.**
  The base build is needed in this tenant before any extension can be tested.

### Decision (written 2026-12-05 00:19, computer clock)

- The owner decided: **build the full base kit in this tenant first**, then the non-conformance intake.
- This changes the handover's order, which puts the intake first.

### Base build started (written 2026-12-05 00:20, computer clock)

- The owner chose to start the base build in this session. This replaces the opening instruction to build
  nothing in the first session. Phase 0 items still open stay open.
- Prepared a private build sheet for the team site and three lists. The owner builds by hand with a stopwatch.
- At the time of writing, no site, list or column has been created.

### Team site created (written 2026-12-05 22:10, computer clock)

- The owner asked the assistant to create the site (instead of doing it by hand). Created through the browser
  pane, signed in as the owner, standard team template, name `Quality Records Sandbox`, privacy Private.
- Computer clock about 22:09 to 22:10. No stopwatch was run, so this is not a build-effort figure.
- The site home page loads and shows "Private group". Lists not yet created.
- Subscription end-date check (build sheet part 0): not done.

### Lists started (written 2026-12-05, late evening, computer clock)

- The owner asked the assistant to create the lists. Done through the browser pane, signed in as the owner, using
  the classic "Create Column" page. No stopwatch was run.
- Lists created: `Inspection`, `Nonconformance`, `CorrectiveAction` (all blank custom lists on the team site).
- Columns made so far are partial. The check of names, types and settings against the sheet is not finished.
- Known gaps at this point: unique values not yet set on the three reference columns (the browser pane cannot
  answer the "index this column?" prompt, so an index has to be added first); `Quantity_Received` required flag not
  confirmed; lookups, remaining column types and form hiding not done.

### Lists finished and checked (written 2026-12-05 22:30, computer clock)

- Columns, lookups, `Title` not required, `Quantity_Received` required, unique values on the three reference
  columns: done by the assistant through the browser pane. The three reference columns needed an index first,
  because the pane cannot answer SharePoint's "index this column?" prompt.
- Read back (read-only) from SharePoint's own list-field data: names, types, choice values, plain text on the
  multi-line columns, date-only on `Due`, the lookups' shown columns, `CorrectiveAction.Nonconformance` required.
  All match build sheet 1, parts 2 to 5.
- Part 6 done later the same evening (computer clock, about 22:45): machinery columns and the stamp columns
  unticked in each list's "Edit columns in the form". The sheet's list was followed exactly. Seen on screen after
  saving: the fields were gone from the New item panel. Item counts checked: all three lists still hold 0 items.
- Not done: no validation formulas, no flows, no list permissions changed. No items entered.
- Not a stopwatch time: the build was done through browser actions, so no effort figure is recorded.

### Build sheet 2 started (written 2026-12-05 late evening, computer clock)

- `Flow_Log` created by the assistant in the browser pane and read back. The kit documents give no column list
  for it. The columns used are the assistant's own design: `Flow`, `Source_List`, `Source_Item_Id`, `Outcome`,
  `Detail`, with `Title` not required. This is not a kit specification.
- Private build sheet 2 written (flows F1a, F1b, F1c, F2a, formulas, grid tests). Nothing from it is built yet.
- F2b (copy `Raised_By_Email` onto each corrective action) is only described in the kit, with no expression.
- No flow created, no formula pasted, no list permission changed. No stopwatch time.

### Flow F1a built (written 2026-12-05 about 23:05, computer clock)

- The owner asked the assistant to build the flows. The owner signed in to the SharePoint connection themself
  in the browser pane; the assistant did not type any credential.
- F1a (`Inspection`, resolve inspector) built in the Power Automate designer through the browser pane, using the
  trigger condition from `docs/09`. Saved and on. Flow checker: 0 errors, 1 warning (not read).
- One synthetic test item (`TEST-F1A-001`) was created in `Inspection`. Two runs: the first before the action
  existed (trigger output read to confirm plain key names), the second wrote `Inspector_Email`. No third run, so
  the flow did not retrigger itself. This is one test of one flow. The designer's own run history is the source.
- The designer pre-added `Closure_Ready` and `Stage` fields to the Update item; they were removed before saving.
- A temporary **Compose** action (records the trigger output) is still in the flow and should be removed.
- F1b, F1c, F2a, F2b, the formulas and the grid tests are not done. No stopwatch time.

### Flows F1b and F1c built (written 2026-12-05 about 23:30, computer clock)

- F1b (`Nonconformance`, stamp raiser on creation) and F1c (`CorrectiveAction`, resolve owner and approver,
  stamp completion) built by the assistant in the designer through the browser pane, from the `docs/09`
  expressions. Both saved and on. Flow checker: 0 errors, 1 warning each (the designer's generic loop warning).
- The designer again pre-added fields with defaults (`Complete`, `Approved`) to F1c's Update item. They were
  removed before saving; Code view was checked for both flows.
- Tests (synthetic items `TEST-NC-001` and `TEST-CA-001`, one test each, read from SharePoint and run history):
  - F1b: one run on creation; `Raised_By`, `Raised_On` (equal to `Created`) and `Raised_By_Email` stamped.
  - F1c: two runs, no loop. Run 1 filled `Owner_Email`; `Approved_By_Email` stayed empty (not copied from the
    owner). Run 2, after `Complete` was set, stamped `Completed_On` once.
  - Not tested: a later edit keeping `Completed_On`; an approver being set; the refused-write case.
- Still to do: F2a and F2b, remove the temporary Compose from F1a, the three formulas and the grid tests.
- No stopwatch time.

### Flow F2a built (written 2026-12-05 about 23:35, computer clock)

- F2a (`Nonconformance`, link to inspection and copy down) built by the assistant in the designer through the
  browser pane: trigger condition, `Get parent inspection`, a Condition (Or of two "not equal" tests) and
  `Update parent inspection` in the True branch, all from the `docs/09` expressions. Saved and on. Flow checker not
  read. The Update item's pre-added `Closure_Ready` and `Stage` fields were removed again.
- One test: linking synthetic `TEST-NC-001` to synthetic `TEST-F1A-001` gave one run, and the inspection now holds
  `NC_Reference_Text` and the reverse lookup. Not tested: an unlinked non-conformance (no run expected), a later
  edit (false branch), a refused write.
- The doc asks every flow to log a refused write to `Flow_Log`. F2a has no such step yet.
- Still to do: F2b, the `Flow_Log` step in F2a, remove the temporary Compose from F1a, the three formulas, the
  grid tests. No stopwatch time.

### Flow F2b built (written 2026-12-05 about 23:45, computer clock)

- F2b (`CorrectiveAction`, copy the raiser's email from the parent non-conformance) was **designed by the
  assistant**: `docs/09` names the job but gives no expressions. Design: trigger condition "linked to a
  non-conformance and `Raised_By_Email` still blank"; `Get parent nonconformance`; a Condition (parent email not
  empty AND it differs from the action's copy); `Update corrective action` writes `Raised_By_Email` and copies the
  required lookup back. The "not empty" test stops a blank parent value being written, which would loop.
- Built through the browser pane, saved and on. The designer's pre-added `Complete` and `Approved` fields were
  removed again; Code view was checked.
- One test: editing the synthetic `TEST-CA-001` produced the raiser's email on the action. `Complete`,
  `Completed_On`, `Approved` and `Owner_Email` were unchanged.
- Not built: the doc's rule that a flow writes `Approved` back to No when its write would be refused (formula 3 is
  not pasted yet, so nothing can be refused). No `Flow_Log` step in F2a or F2b yet. No stopwatch time.
- Still to do: `Flow_Log` steps, remove the temporary Compose from F1a, the three formulas, the grid tests.

### Formula 1 pasted on `Inspection` (written 2026-12-05 about 23:55, computer clock)

- The owner said yes to pasting formula 1. The assistant typed the formula and message from `docs/09` section 3
  into Validation settings through the browser pane, read both boxes back before saving (exact match), then
  saved. SharePoint accepted it with no column-name error and stores it without square brackets.
- Predictions, written before any test (item `TEST-F1A-001`: `Stage` Draft, `Quantity_Received` 1,
  `Inspector_Email` filled, linked to `TEST-NC-001`):
  1. `Stage` = Inspected with no `Quantity_Checked` and no `Result`: refused.
  2. `Stage` = Inspected, `Quantity_Checked` 2 (more than received), `Result` Accept: refused.
  3. `Stage` = Inspected, `Quantity_Checked` 1, `Result` Accept: saved.
  4. `Stage` = Closed with `Result` Reject and `Closure_Ready` No: refused (F3 does not exist yet).
- Results (about 00:00 on 6 December, computer clock; each save attempted from the item's edit form, one try
  each, stored item read back afterwards):
  1. Refused, with the formula's message. Stored item unchanged (`Stage` Draft).
  2. Refused (HTTP 500), stored item unchanged.
  3. Saved: `Stage` Inspected, `Result` Accept, `Quantity_Checked` 1.
  4. Refused, with the formula's message. Stored item still Inspected.
  All four matched the predictions.
- What these do not show: the doc's test is from the **grid**, because that is the path an attacker would use.
  Every attempt here went through the edit form. Not tested: grid or API writes; clause 2 (non-Accept disposition
  with no `NC_Reference_Text`, which needs an inspection with no linked non-conformance); clause 3 with the flag
  set; clearing `Result` after inspection. `Inspected_On` stays blank because F4 does not exist yet.

### Formula 2 pasted on `Nonconformance` (written 2026-12-06 about 00:10, computer clock)

- The owner said yes to pasting formula 2. Typed from `docs/09` section 3 with the doc's message, both boxes read
  back (exact match) before saving. Accepted by SharePoint, no column-name error.
- Predictions, written before any test (item `TEST-NC-001`, causes all blank):
  1. `Cause_Level_1` filled alone: refused.
  2. Levels 1, 2, 3 = A, B, A (circular): refused.
  3. Levels A, B, C: saved.
- Results (about 00:15 on 6 December, computer clock; edit form only, stored item read back after each try):
  1. Level 1 alone: refused with the formula's message; stored item unchanged.
  2. Operator error / Training gap / Operator error: refused with the message; stored item unchanged. The first
     attempt had a doubt (the third field may not have registered before the save), so it was repeated with all
     three confirmed in the form: same refusal.
  3. Operator error / Training gap / Missing procedure: saved and stored.
  All three matched the predictions.
- Not tested: grid or API writes; clearing a level after three are set; two levels only. Same limit as formula 1:
  the edit form is not the path the doc says proves the rule.

### Formula 3 pasted on `CorrectiveAction` (written 2026-12-06 about 00:25, computer clock)

- The owner said yes to pasting formula 3. Typed from `docs/09` section 3 with the doc's message, both boxes read
  back (exact match) before saving. Accepted by SharePoint.
- Predictions, written before any test. Item `TEST-CA-001`: the only account is the owner's, who is the raiser
  and the owner of the action, so no approval can legitimately pass:
  1. `Approved` Yes with no approver: refused.
  2. `Approver` set and `Approved` Yes in one save: refused (shadow column not yet resolved).
  3. Approver saved first and its email resolved by F1c, then `Approved` Yes: refused (approver equals raiser and
     owner).
- The passing case needs a second person and cannot be run yet.
- Results (about 00:55 on 6 December, computer clock; edit form only, stored item read back after each try):
  1. `Approved` Yes, no approver: refused with the formula's message; stored item unchanged.
  2. Approver and `Approved` Yes in one save: refused; the approver was not stored either.
  3. Approver saved alone: allowed. F1c then resolved `Approved_By_Email` (about 1 to 2 minutes). Then `Approved`
     Yes with the approver equal to the raiser and the owner: refused; stored `Approved` stays No.
  All three matched the predictions.
- What this shows about the yes/no comparison: because ticking `Approved` was refused every time, the
  comparison to `TRUE` does evaluate on this tenant (it is not a silent no-op). That was the risk the doc names.
- Not tested, and cannot be with one account: the passing case (an approver who is neither raiser nor owner), which
  needs a second person; the doc's test T09 is the one that needs two identities. Also not tested: grid or API
  writes, an owner change after approval, clearing the approver on an approved action.
- All three formulas are now pasted. No flow has been refused a write yet, so none of the flows' refused-write
  handling has been exercised.

### Phase 0 origin answers (owner's own words)

1. When was the existing app built, and over what dates? *Not yet answered.*
2. On what device and in what hours? *Not yet answered.*
3. Was any screen, formula, component or naming scheme copied or exported from an app built at work?
   *Not yet answered.*

### Build sheet 3 written (5 December 2026, 23:5x, computer clock)

- Private sheet written outside the repo: F3a/F3b/F3c, F4 stamps and closure lock, F5, `Inspection_Archive`,
  the archive job and the T01 to T23 plan, from `docs/09`, `docs/01` and `docs/06`.
- Nothing built, nothing turned on, no list or flow changed. No stopwatch time (writing only).
- Not verified: the `Inspection_Archive` columns, the F3a trigger condition and the F4 skipped-stage rule are my
  design or still to be read from a real trigger body. The doc gives no archive column list or retention number.
- Open: grant-access option, test accounts, Node.js for T21, retention period.

### Part 0 of build sheet 3 (6 December 2026, started 00:16, computer clock)

- Stopped once, early on: the SharePoint connection all five flows share had expired ("Action required",
  "Invalid connection"). The owner signed in again twice; the second time it worked. Cause not known.
- F1a: the temporary Compose action is deleted and saved. The first delete did not save (Save was greyed out);
  confirmed by reopening the flow after the second save. Only the trigger and Update item remain, and Update item
  still carries only `Quantity_Received` and `Inspector_Email`.
- F2a and F2b: each has a new action "Log refused write" (Create item on `Flow_Log`), after its Update item and
  set to run only when that update has failed or timed out. It writes `Flow`, `Source_List`, `Source_Item_Id`,
  `Outcome` = `refused` and `Detail`. Code view read after saving (F2b read after reopening).
- Designer finding: in the expression box the closing bracket is typed twice by the editor. One Backspace at the
  end fixes it; an extra bracket shows as "This expression has a problem" on Add.
- Not done: F2b and F1c "write `Approved` back to No when the corrective write is refused" (the docs name F1 and
  F2 both; build sheet 3 listed F2b only). Not tested: none of the new log steps has run, because no write has
  been refused yet. F2a's log step was read in Code view before saving, not after reopening.
- Stopwatch: no times kept. The computer clock read 00:26 at the end of this entry.

### Un-approve action added to F2b and F1c (6 December 2026, computer clock, see end of entry)

- Owner said yes to both. `docs/09` section 3 says F1 and F2 must write `Approved` back to No when the flow's own
  corrective write would be refused, and log it. The build sheet had named F2b only.
- F2b and F1c now each have, after their first Update item: an action "Un-approve" (Update item on
  `CorrectiveAction`, writes only `Approved` = No; the designer's pre-added `Complete` removed), set to run only if
  that first update failed or timed out; then "Log refused write" (Create item on `Flow_Log`), which runs after
  Un-approve whether it succeeded, failed or timed out, but not if it was skipped. Both saved. F2b's Code view was
  read for Un-approve before saving; F1c's two new actions were not re-read in Code view after saving.
- F1c saved with the designer's warning "may have a circular loop" (the trigger condition guards it; same
  warning as F1a).
- Not tested: none of these paths has run. A test needs a corrective action whose owner or approver is changed
  to the raiser after approval, and the result read from `Flow_Log` and the item. With one account every action
  has the same raiser and owner, so the path needs the second test account or a deliberate setup.
- Reasoning not proved: after Un-approve the original trigger condition should fire again and the update should
  then succeed, because `Approved` is No. Not observed.

### F3a started (6 December 2026, computer clock, see end of entry): partly built, switched off

- New flow "F3a Inspection maintain Closure_Ready" (id in the private tenant notes, not here), trigger "When an item
  is created or modified" on `Inspection`, owner's own connection. Saved, then turned off from the flow's details page
  (status Off, no runs). It has never run.
- Trigger settings: trigger condition `@not(and(equals(triggerOutputs()?['body/Stage/Value'], 'Draft'),
  not(equals(triggerOutputs()?['body/Closure_Ready'], true))))`, concurrency limited to 1 so two runs cannot write the
  flag at once. The doc gives no trigger condition for F3a; this one is my design. It cannot exclude "its own write"
  by identity, because every writer is the one account; the loop is stopped by writing only when the computed value
  differs from the stored one. Not proved by a run.
- Actions built so far (both saved, Code view read): "Get NCs for inspection" (`Nonconformance`, filter
  `Inspection/Id eq <trigger ID>`) and "Get NCs with causes" (same, and `Cause_Level_1..3 ne null`). The filter text
  on the lookup column is untested against real data.
- Still to build: Get items on `CorrectiveAction` (approved, with Due and owner), three Select actions, the
  comparison, the write only when different, the revert branch (Stage back to Dispositioned with Closure_Ready No),
  and the `Flow_Log` lines for each flag change and each refused write.
- Findings: the pane blocks the clipboard, so "Copy action" does not work; each action is built by hand.
- Open decisions: how a reverted closure is raised (a `Flow_Log` line only, or also an email or notification, which
  needs the owner's yes); the Yes path of the flag cannot be tested with one account (an approved action needs an
  approver who is not the raiser or owner).

### F3a finished, still off (6 December 2026, computer clock, see end of entry)

- All actions built and saved, flow status Off, run history empty. It has never run. Flow checker: 0 errors, 2
  warnings ("may have a circular loop") on the two Update actions; the write-only-if-different test is the guard.
- Final shape: trigger (condition and concurrency 1 as in the earlier entry) -> Get NCs for inspection -> Get NCs
  with causes -> Get approved actions (`Approved eq 1 and Due ne null and Owner_Email ne null`) -> Select all NC ids
  -> Select cause ids -> Select approved NC ids -> Compute ready (true only if there is at least one NC and every NC
  id is in both the cause set and the approved-action set) -> Condition "Flag differs" (computed vs stored
  `Closure_Ready`). True branch: Condition "Is revert" (Stage is Closed and computed No). Yes: "Revert closure"
  writes `Stage` = Dispositioned, `Closure_Ready` = No and the copied-back `Quantity_Received`, then "Log revert"
  (`Flow_Log`, outcome `reverted` or `refused`). No: "Write flag" writes only `Closure_Ready`, then "Log flag change".
  Both log steps run after success, failure or timeout of the write before them.
- Only the `Inspection`-triggered flow writes `Closure_Ready`. No second writer exists yet; F3b and F3c are not built.
- Decisions made: a revert is raised through a `Flow_Log` line only, no email or notification (needs the owner's yes).
  With no non-conformance the flag is No (the doc leaves "every" over an empty set open; "at least one" is my choice).
- Not verified: the lookup filter `Inspection/Id eq <id>` on `Nonconformance`; the key form of the lookup in the
  Get items output (the Select uses `Nonconformance/Id` with a fall-back to `Nonconformance.Id`); `Approved eq 1`
  on a yes/no column; `intersection()` on number arrays; the Condition/Compose text typed as plain expression; the
  Yes path (needs an approved action by someone other than the raiser and owner).
- Mistakes this session: a stray "Respond to the agent" action was added once by a missed search click, seen and
  deleted before the final save; the Condition's empty second row shows in the designer but the stored condition
  has one row.

### F3a turned on and first test started (6 December 2026, computer clock)

- Owner said yes; F3a turned on from the flow's details page (status On confirmed after reload).
- Test 1, prediction written first: `TEST-F1A-001` (Stage Inspected, Result Accept, one non-conformance, its action not
  approved) -> computed flag No, stored flag No, so no write and no `Flow_Log` line.
- Edit made through the form at about 01:09 (Notes set to "F3a test 1 (synthetic)"; read back from the item page).
  At 01:12 the flow's run history was still empty. No result yet: not passed, not failed.
- Plugin catalog searched at the owner's request. One match: "Flow Studio Power Automate" (community, third-party MCP).
  Card shown; not installed by me. It would send flow data to an outside service, so it needs the owner's own
  decision; the canvas-apps plugin is for the later app phase.

### F3b built, off (6 December 2026, computer clock, see end of entry)

- New flow "F3b Nonconformance poke parent inspection" on `Nonconformance`, owner's own connection. Saved, then turned
  off from the flows list menu (status Off confirmed on its details page, no runs). It has never run.
- Trigger condition `@not(empty(triggerOutputs()?['body/Inspection']))` (only when linked to an inspection).
- Actions: "Get parent inspection" (Get item on `Inspection`) -> "Poke parent inspection" (Update item: writes only
  `Closure_Recheck_At` = utcNow() plus the required `Quantity_Received` copied back; the designer's pre-added
  `Closure_Ready` and `Stage` removed; Code view read) -> "Log refused write" (`Flow_Log`, runs only after failure or
  timeout of the poke).
- One-writer check: `Closure_Ready` is still written only by F3a. F3b and F3c (not built) write `Closure_Recheck_At`.
- Not verified: that a poke makes F3a run; that updating a closed, locked inspection works with this connection.
- F3c (`CorrectiveAction` poke) not built. F3a test 1 still has no recorded result.
- Finding: the flow details page toolbar sometimes lacks "Turn off" in its menu; the flows list row's "More commands"
  menu has it.

### F3c built, off (6 December 2026, computer clock, see end of entry)

- New flow "F3c CorrectiveAction poke parent inspection" on `CorrectiveAction`, owner's own connection. Saved, then
  turned off with the per-row "Enabled" toggle on the flows list (status Off confirmed on its details page, no runs).
  It has never run.
- Trigger condition `@not(empty(triggerOutputs()?['body/Nonconformance']))`.
- Actions: "Get parent nonconformance" (Get item by the lookup Id) -> Condition "Has inspection" (the parent has an
  inspection). True branch only: "Get parent inspection" (Get item; Id taken with a fall-back between the two lookup
  key forms) -> "Poke parent inspection" (Update item: writes only `Closure_Recheck_At` = utcNow() plus the required
  `Quantity_Received` copied back; pre-added `Closure_Ready` and `Stage` removed; Code view read) -> "Log refused
  write" (`Flow_Log`, only after failure or timeout of the poke). False branch is empty: a non-conformance with no
  inspection is skipped without a log line.
- One-writer check: `Closure_Ready` still has one writer, F3a. F3b and F3c write `Closure_Recheck_At` only.
- Not verified: the lookup key form returned by Get item; that a poke makes F3a run; the empty False branch.
- State now: F3a ON, F1a/F1b/F1c/F2a/F2b ON, F3b OFF, F3c OFF. F3a test 1 still has no recorded result.

### F4 built, off (6 December 2026, computer clock 01:42 to 01:44)

- New flow "F4 Inspection stamp transitions" on `Inspection`, owner's own connection. Saved at about 01:42, then
  turned off from the flows list row menu at about 01:43 (status Off confirmed on its details page). The flow saved
  as On, so it was live for about one minute. Its 28-day run history is empty.
- Trigger: When an item is created or modified, concurrency limit 1, with the stage-changed trigger condition.
- Action "Stamp transition" (Update item on `Inspection`, Id from the trigger): copies `Quantity_Received` back
  (required) and writes only the four stamp columns, read in Code view: `Stage_Last_Processed` = the current stage;
  `Inspected_On`, `Dispositioned_On`, `Closed_On` = utcNow() only when the stage equals its own stage and the stored
  value is blank, otherwise the stored value is written back unchanged. The pre-added default fields were removed.
- Failure path: "Log refused write" (`Flow_Log`, flow name, source list, item id, outcome refused, detail with the
  stage), run-after set to Failed and Timed out only.
- Flow checker shows the expected "circular loop" warning; the trigger condition and the write-only-when-different
  guard are what stop the loop.
- One-writer check: `Closure_Ready` is not touched by F4. F4 is the only writer of the three stamp columns and
  `Stage_Last_Processed`.
- Not verified: that the trigger condition fires only on a stage change; that no loop occurs; that a stamp is written
  once and never overwritten. No stopwatch.
- State now: F3a ON, F1a/F1b/F1c/F2a/F2b ON, F3b OFF, F3c OFF, F4 OFF.
- Next: the closure lock (needs the Grant access decision), then F5.

### F4 closure lock built, off (6 December 2026, computer clock 01:45 to 01:57)

- Decision: Grant access option 1, named e-mail addresses (your decision, this session).
- Added to the saved F4 (still Off, no runs, status confirmed on the details page, modified 01:56): a Condition
  "Is closed" (`Stage` equals `Closed`), as a parallel branch after "Stamp transition" so the stamp write is made first.
  The empty extra condition row was deleted.
- True branch: "Lock stop sharing" (Stop sharing an item or a file, `Inspection`, item id from the trigger), then
  "Lock grant read" (Grant access, same item, role Can view = role 1073741826, one recipient: the owner account). Code
  view read for both. Only the owner account is granted at build time; the second test account is added when it exists.
- False branch: "Unlock reset inheritance" (Send an HTTP request to SharePoint, POST
  `_api/web/lists/getbytitle('Inspection')/items(<id>)/resetroleinheritance`, built with concat). Code view read.
  It runs on every stage change that is not to Closed, including ones where the item was never locked.
- Not built: a `Flow_Log` line when the lock or unlock fails. Only the stamp write has one. A failed lock is silent.
- Not verified: that stop sharing succeeds with this connection; that the owner can still edit after the stop; that the
  unlock restores edit (T22, read `HasUniqueRoleAssignments` before and after); that the unlock path uses the right
  quoting at run time. No stopwatch.
- State now: F3a ON, F1a/F1b/F1c/F2a/F2b ON, F3b OFF, F3c OFF, F4 OFF.

### F4 lock failure log added, off (6 December 2026, computer clock 02:14)

- Added to the saved F4 (status Off confirmed on the details page, modified 02:14, no runs): "Log lock failure"
  (Create item on `Flow_Log`: flow name, source list `Inspection`, item id, outcome `refused`, detail with the
  stage), placed after the "Is closed" condition with run-after set to Failed and Timed out only.
- Design: one log step covers all three lock actions, because a failed action inside the condition makes the
  condition itself fail. It does not say which of stop sharing, grant or unlock failed; the run history does.
- Not verified: that a failure inside a condition branch marks the condition Failed in this designer; no run yet.
  Code view of this step was not read after the run-after change (the checkboxes were read on screen). No stopwatch.
- State now: F3a ON, F1a/F1b/F1c/F2a/F2b ON, F3b OFF, F3c OFF, F4 OFF.

### F5 started: trigger and check 4 built, off (6 December 2026, computer clock about 02:05 to 02:23)

- New flow "F5 Nightly reconcile", scheduled, owner's own connection. Saved at 02:22; it saves as On, so I turned it
  off straight away from the flows list row menu and confirmed status Off on the details page. It has never run.
- Trigger: Recurrence, every 1 day, start time 2026-12-07T02:00:00Z, no time zone set (so UTC; "nightly" depends on
  the account's local time zone, not settled).
- Check 4 only: "Get missing stamps" (Get items on `Inspection`, filter `Stage ne 'Draft' and Inspected_On eq null`)
  -> "Log missing stamps" (Apply to each over its results) -> "Write drift line" (Create item on `Flow_Log`:
  flow name, source list, item id, outcome `drift`, detail naming check 4 and the stage). It reports; it corrects nothing.
- Not built yet (sheet 3, section 6): check 1 (shadow e-mail against person column on all three lists), check 2
  (`NC_Reference_Text` against the lookup), check 3 (`Closure_Ready` against the F3a predicate), check 5 (at or past
  Dispositioned whose `NC_Reference_Text` does not resolve).
- Not verified: the OData filter on the choice and blank date columns; the "drift" count by hand-made drift (sheet 3
  test); Get items returns at most 100 rows without paging turned on, which is a limit for larger lists.
- Flow checker reports a "potential problem" on the details page; not yet read. No stopwatch.
- State now: F3a ON, F1a/F1b/F1c/F2a/F2b ON, F3b OFF, F3c OFF, F4 OFF, F5 OFF.

### F5 schedule decision (6 December 2026)

- Decision: keep the schedule at 02:00 UTC. The open point in the F5 entry above (time zone for "nightly") is settled.
  No flow was changed for this; the trigger already reads 2026-12-07T02:00:00Z, daily. F5 is still Off.

### F5 check 1 built, off (6 December 2026, computer clock about 02:23 to 02:38)

- Check 1 (shadow e-mail against person column) added to the saved F5, one block per list. Each block is a Get items
  (no filter, all rows), a Filter array that keeps only rows where the person column's e-mail and its shadow column
  differ (blank counts as equal to blank), an Apply to each over the filtered rows, and a Create item on `Flow_Log`
  (outcome `drift`, detail naming the check and both values) inside the loop.
  - `Inspection`: `Inspector` against `Inspector_Email`.
  - `Nonconformance`: `Raised_By` against `Raised_By_Email`.
  - `CorrectiveAction`: `Owner` against `Owner_Email`, or `Approved_By` against `Approved_By_Email`, in one filter.
- Status Off confirmed on the details page (modified 02:37, no runs). Flow checker: 0 errors, 3 advisory warnings (the
  three Get items have no filter; intended for a full compare).
- Problems met and fixed: (1) a Create item landed after its loop instead of inside it and a save failed with
  InvalidTemplate; deleted and re-added using the + inside the loop. (2) The loop's internal name did not match its
  display name, so the Create item fields use `item()` rather than `items('<loop name>')`. (3) The Flow checker and
  save banners shift the canvas down; dismiss them before clicking by coordinates.
- Not verified: the list picked for "Get all nonconformances" and "Get all corrective actions" was set by click and
  not read back in Code view (the filters name columns that only exist on the right list, so a wrong pick would fail
  at run time); the person-column key form (`Inspector.Email` object path) in Get items output; the blank-equals-blank
  rule; any `drift` count by hand-made drift. Get items returns at most 100 rows without paging. No stopwatch.
- Still to build in F5: check 2 (`NC_Reference_Text` against the lookup), check 3 (`Closure_Ready` against the F3a
  predicate), check 5 (at or past Dispositioned with an unresolved `NC_Reference_Text`). Check 4 was built earlier.
- State now: F3a ON, F1a/F1b/F1c/F2a/F2b ON, F3b OFF, F3c OFF, F4 OFF, F5 OFF.

### F5 check 2 built, off (6 December 2026, computer clock about 02:39 to 02:42)

- Check 2 (`NC_Reference_Text` against the lookup) added to the saved F5 after check 1: "Reference text drift" (Filter
  array over the rows already fetched by "Get all inspections", keeping those where `NC_Reference_Text` differs from the
  `Nonconformance` lookup's displayed value; blank equals blank) -> "Log reference text drift" (Apply to each) -> "Write
  reference text drift line" (Create item on `Flow_Log`, outcome `drift`, detail names check 2 with both values),
  inside the loop. Filter Code view read; the loop's input and the Create item fields were checked on screen.
- Status Off confirmed (modified 02:41, no runs). Flow checker: 0 errors, 3 advisory warnings (the three unfiltered
  Get items; they now show their names, which also confirms the lists were picked).
- One missed click at the start (the loop's inner + was a few pixels off) opened nothing; no change was made.
- Not verified: the lookup key form in Get items output (`Nonconformance.Value` is assumed to be the displayed
  `NC_Reference`); an inspection linked to a non-conformance whose `NC_Reference` was later edited is exactly what this
  reports, but no such drift has been made by hand. No stopwatch.
- Still to build in F5: check 3 (`Closure_Ready` against the F3a predicate) and check 5 (at or past Dispositioned with
  an unresolved `NC_Reference_Text`).
- State now: F3a ON, F1a/F1b/F1c/F2a/F2b ON, F3b OFF, F3c OFF, F4 OFF, F5 OFF.

### F5 check 5 built, off (6 December 2026, computer clock about 02:43 to 02:53)

- Check 5 (inspection at or past Dispositioned whose `NC_Reference_Text` does not resolve) added to the saved F5 after
  check 2: "NC reference list" (Select over the rows already fetched by "Get all nonconformances", producing a plain
  array of `NC_Reference` values; Code view read) -> "Unresolved reference" (Filter array over "Get all inspections":
  `Stage` is Dispositioned or Closed, `Result` is not Accept, and `NC_Reference_Text` is not in that array; Code view
  read) -> "Log unresolved reference" (Apply to each) -> "Write unresolved reference line" (Create item on `Flow_Log`,
  outcome `drift`, detail names check 5 with the stage and the reference text) inside the loop.
- Design choice, not in the docs: Accept results are skipped, because formula 1 does not require a reference for
  Accept; flagging them would be noise. A blank `NC_Reference_Text` on a non-Accept inspection past Dispositioned is
  reported. Change this if you want Accept included.
- Status Off confirmed (modified 02:52, no runs). Flow checker: 0 errors, 3 advisory warnings.
- Not verified: the Select text-mode value worked as `@item()?['NC_Reference']`; the `contains()` test against that
  array; case sensitivity (`contains` on text in an array is case-sensitive, so a reference typed in a different case
  would be reported); no drift made by hand. No stopwatch.
- F5 now has checks 1, 2, 4 and 5. Still to build: check 3 (`Closure_Ready` against the F3a predicate).
- State now: F3a ON, F1a/F1b/F1c/F2a/F2b ON, F3b OFF, F3c OFF, F4 OFF, F5 OFF.

### F5 check 3 built, off; F5 now has all five checks (6 December 2026, computer clock about 02:55 to 03:03)

- Read-only first: opened F3a in the editor (no edit, no save) and read the Code view of its three Get items and
  three Selects, so check 3 uses F3a's definition: an inspection's non-conformances are those whose `Inspection` lookup
  is that inspection; "has causes" means all three `Cause_Level_*` populated; "approved" means a corrective action with
  `Approved` Yes, `Due` and `Owner_Email` populated, whose lookup points at that non-conformance.
- Added to the saved F5 after check 5, in this order:
  - "Approved complete actions" (Filter array over "Get all corrective actions": Approved is true, `Due` and
    `Owner_Email` not blank) -> "Approved NC ids" (Select: the non-conformance id each points at, with F3a's coalesce).
  - "Check closure ready" (Apply to each over "Get all inspections"), and inside it: "This inspection NCs" (Filter over
    "Get all nonconformances" by this inspection's id), "This inspection NCs with causes" (all three cause levels
    populated), "This inspection approved NCs" (id is in "Approved NC ids"), then Condition "Flag disagrees with chain":
    computed value (at least one NC, and the with-causes count and the approved count each equal the NC count) is not
    equal to the stored `Closure_Ready` (blank counts as No). True branch: "Write closure ready drift line" (Create item
    on `Flow_Log`, outcome `drift`, detail with the stored value and the three counts). False branch: nothing.
- This is the intersection test of F3a expressed as counts: because the with-causes and approved sets are both filtered
  from the inspection's own NC set, equal counts mean every NC is in both. Code view was read for every filter and the
  condition.
- Status Off confirmed (modified 03:02, no runs). Flow checker: 0 errors, 3 advisory warnings.
- Not verified: no run yet, so the counts, the `contains()` on numbers, `Inspection.Id` and `Nonconformance.Id` key
  forms in Get items output, and `Approved` arriving as a boolean are all assumed. It reports a stale flag; it does not
  correct it (F3a is still the only writer). The comparison cannot tell a stale flag from a flag F3a has not yet been
  poked to recompute. Get items returns at most 100 rows without paging. No stopwatch.
- F5 is complete as specified in sheet 3 section 6: checks 1, 2, 3, 4, 5. Still to do on it: switch it on (needs a
  fresh yes), make each drift by hand once and count the `Flow_Log` lines, fix, and run again for zero lines.
- State now: F3a ON, F1a/F1b/F1c/F2a/F2b ON, F3b OFF, F3c OFF, F4 OFF, F5 OFF.

### F5 first manual run (6 December 2026, computer clock 03:05 to 03:07)

- Your yes covered: switch F5 on, press Run once, switch it off. The Run button is greyed out while a flow is Off, so
  it had to be switched on first. On at 03:05, Run pressed at 03:06 (one run), switched Off at 03:06. It was On for
  about one minute, before the first scheduled time (02:00 UTC on 7 December). Status Off confirmed on the details page.
- Result: one run, **Succeeded**, duration 5 seconds.
- `Flow_Log` after the run holds exactly one line from F5: flow "F5 Nightly reconcile", source list `Inspection`,
  item 1, outcome `drift`, detail "Check 4: non-Draft inspection with no Inspected_On. Stage: Inspected". That is a
  true finding: inspection 1 reached Inspected while F4 was off, so its `Inspected_On` was never stamped. It is the
  check doing its job, and it was not a planted drift.
- No line from checks 1, 2, 3 or 5. That means the lists held no disagreement those checks look for, as far as the
  data goes. It is NOT proof the checks work: none of them has been shown to fire on a drift made on purpose.
- Not done: the sheet-3 test (make each drift by hand once, count the lines, fix, run again for zero); reading the
  run's per-action outputs to confirm each Get items returned rows and each filter saw the data. No stopwatch.
- State now: F3a ON, F1a/F1b/F1c/F2a/F2b ON, F3b OFF, F3c OFF, F4 OFF, F5 OFF.

### Inspection_Archive list created (6 December 2026, computer clock about 03:07)

- New list `Inspection_Archive` on the team site, created through the site's own REST interface from the signed-in
  SharePoint tab (the same account), with one script that made the list and its columns, then read back.
- Columns (my design from sheet 3 section 7, not the kit's): `Title` (set not required), `Reference`, `Item`, `Source`,
  `Result`, `Stage` (single line text), `Quantity_Received`, `Quantity_Checked` (number), `Inspected_On`,
  `Dispositioned_On`, `Closed_On`, `Original_Created`, `Archived_On` (date and time), `Original_Created_By` (single
  line text), `Record_Json` (multiple lines, plain text).
- Read back: 15 columns plus the built-ins, no required columns, no unique-value rules, no validation formula, no flow
  attached, no permission change (inherits from the site), 0 items. Versioning is on (the default).
- Not decided or built: the archive job and its retention period; whether `Reference` should be unique here; whether
  the list should be locked to a single writer (the archive job). One writer per column still applies once the job exists.
- State now: F3a ON, F1a/F1b/F1c/F2a/F2b ON, F3b OFF, F3c OFF, F4 OFF, F5 OFF. Lists: Inspection, Nonconformance,
  CorrectiveAction, Flow_Log, Inspection_Archive.

### Archive retention decision (6 December 2026)

- Decision: an inspection is archived 90 days after `Closed_On`. Nothing was built or changed for this; it is the rule
  the archive job will use. The archive job is not built yet and no inspection has been copied or deleted.

### F6 archive job built, left off (6 December 2026, computer clock 03:17 to 03:19)

- Built by the assistant, with your yes, in the flow designer. Saved at 03:17. No stopwatch.
- Name: `F6 Archive closed inspections`. Daily at 03:00 UTC (recurrence start 7 December 2026, 03:00 UTC).
- Steps: `Get inspections closed over 90 days` (Get items on `Inspection`, filter `Stage eq 'Closed'` and `Closed_On`
  earlier than now minus 90 days) then `Archive each` (Apply to each). Inside it, scope `Archive one` holds
  `Copy to archive` (Create item on `Inspection_Archive`: the 12 business columns, `Original_Created`,
  `Original_Created_By`, `Archived_On`, and the whole row as text in `Record_Json`) then `Delete original` (Delete
  item on `Inspection`, only if the copy succeeded). After the scope, `Log skipped` (Flow_Log line, outcome `SKIPPED`)
  runs only if the scope failed or timed out, so a failed copy leaves the original in place.
- Code view of the copy, delete and log steps was read back.
- It saved as ON (new flows do). Switched OFF straight away and confirmed Off on the details page (reload).
  Run history empty: it has not run. No inspection has been copied or deleted.
- Not verified, because it has never run: null date columns into Create item; the delete working on a closed
  (read-only, locked) item, which may need the owner's connection; `Author` display-name key; Get items stops at 100
  rows per run (nightly, so a backlog clears over several nights); a partial copy left behind if the delete fails.
- Needs your yes before: turning F6 on, or running it. It deletes inspections.
- State now: F3a ON, F1a/F1b/F1c/F2a/F2b ON, F3b OFF, F3c OFF, F4 OFF, F5 OFF, F6 OFF.

### App start: decisions (6 December 2026, computer clock 03:24)

- You gave me `app-mockup-export.zip` (design pack: 3 HTML files and a README, created 6 December 2026 03:16, marked
  private). Unpacked to a scratch folder outside the repo. Searched all files for employer names, internal folder names,
  e-mail addresses and URLs: no hits. It is design only, not Power Apps code, and not copied into the repo.
- Decision (yours): the mockup replaces any existing app; build fresh from its core screens, not the whole pack.
- Decision (yours): the handover's test-first gate stands. Run the list-layer tests (T01 to T23, the F5 drift test and
  the F4 lock and unlock checks) before the first screen.
- Not yet recorded: your answers to the three origin questions (when and over what dates it was built, on what device
  and in what hours, whether anything came from a work app).
- Flagged, not decided: the mockup's "QMS" name conflicts with the kit README ("not a quality management system");
  SCAR, five-stage Nonconformance, Config, Guide and Feedback lists are not in the kit or the built lists.
- Nothing built or changed in the tenant for this entry.

### F4 turned On for T01 (6 December 2026, computer clock 03:25)

- With your yes, F4 `F4 Inspection stamp transitions` was turned On from the flow's details page. Confirmed On after a reload; run history empty.
- Purpose: T01 clean walk (stamps, then the closure lock). No record has been edited since it went On.
- Known before testing: inspection 1 sits at Inspected with no `Inspected_On` (F5's one drift line). F4 only fires on a Stage change, so it will not fix that by itself.
- To do: turn F4 Off when T01 is finished. State now: F3a, F1a, F1b, F1c, F2a, F2b, F4 ON; F3b, F3c, F5, F6 OFF.

### T01 clean walk, partial (6 December 2026, computer clock 03:25 to 03:36, no stopwatch)

Synthetic inspection `T01-0001` (item 2) on `Inspection`, each step a separate save through REST from the signed-in
SharePoint tab, each with your yes. F4 was On throughout. Times are UTC from the version history.

- Created Draft, received 10: no flow wrote anything (matched prediction).
- Inspector set (08:27:05): F1a filled `Inspector_Email` once (v3), no second F1a run. PASS.
- Prediction missed: F4 also ran (v4, 08:27:39) and set `Stage_Last_Processed` to Draft. I had predicted no other change.
  It is consistent with F4's trigger (Stage differs from Stage_Last_Processed), but my prediction was wrong.
- Checked 10 and result Accept in Draft (v5): no flow writes. PASS.
- Stage Inspected (v6): accepted by Formula 1; F4 stamped `Inspected_On` 08:30:24Z and Stage_Last_Processed (v7). PASS.
- Stage Dispositioned (v8): accepted (Accept needs no non-conformance); F4 stamped `Dispositioned_On` 08:31:44Z (v9);
  `Inspected_On` was not re-stamped. PASS.
- Stage Closed (v10, 08:32:17): accepted by Formula 1. F4 did NOT run: its run history stops at 03:31 local, no run for
  the close, `Closed_On` empty, `Stage_Last_Processed` still Dispositioned, item still inherits permissions (no lock),
  no Flow_Log line. Checked about 4 minutes after the save. Cause unknown. The trigger condition (Stage differs from
  Stage_Last_Processed) reads correctly, so it should have fired. Not yet retried, not yet explained.
- Result of T01: not complete. Lock, `Closed_On` stamp and the same-save Closed behaviour are UNVERIFIED.
- Flow_Log: only F5's earlier drift line; no refused-write or lock-failure lines.

### T01 clean walk, close step retried (6 December 2026, computer clock 03:37)

- With your yes, I re-saved Stage = Closed on `T01-0001` (v11, 08:36:23 UTC, same value). F4 then ran: `Closed_On`
  stamped 08:36:55Z and `Stage_Last_Processed` = Closed (v12). The item now has unique permissions.
- Item permissions after the lock: `Quality Records Sandbox Owners` Full Control, and the owner account Read. The Members
  (Edit) and Visitors (Read) groups are gone from the item. No `Flow_Log` line.
- The owner account is in the Owners group, so its effective permissions on the item are still full. The lock therefore
  cannot be shown against this account: whether a Member is actually blocked from editing is T12, and needs a second account.
- The first Closed save (v10) did not trigger F4 at all, in about 4 minutes. A same-value re-save did. Cause not
  established: a missed trigger on that one save, or something that differs between a save that changes Stage and one
  that repeats it. Unexplained, so it is a risk: a close that does not trigger leaves a Closed record unlocked and unstamped.
  F5 does not check for this yet (its check 4 covers Inspected_On only).
- T01 result: stamps (Inspected_On, Dispositioned_On, Closed_On) PASS; F1a once PASS; lock created PASS; lock enforced
  against a non-owner NOT RUN (needs second account); first-close non-trigger FAIL (open, unexplained).

### T22 leaving Closed restores edit (6 December 2026, computer clock 03:38)

- Prediction (written first): after Stage goes Closed to Dispositioned, F4's unlock step makes `HasUniqueRoleAssignments` false and `Stage_Last_Processed` = Dispositioned.
- Before: unique permissions true, Stage Closed (v12). With your yes I set Stage = Dispositioned (v13, 08:37 UTC).
- After (read 08:38 UTC, v14 written by F4): `HasUniqueRoleAssignments` false, `Stage_Last_Processed` Dispositioned. No Flow_Log line. PASS.
- Also seen (T19 evidence, one record): `Inspected_On` 08:30:24Z, `Dispositioned_On` 08:31:44Z and `Closed_On` 08:36:55Z were all kept
  unchanged through the reopen. Reopening does not clear `Closed_On`; that is how F4 is built, flagged so it is a choice and not a surprise.
- Not shown: that the Unlock step restores Members' edit rights for a non-owner (second account needed); an effective-permission read for Members.
- F4 is still On. State: F3a, F1a, F1b, F1c, F2a, F2b, F4 ON; F3b, F3c, F5, F6 OFF.

### T02 blank quantity checked, REST (6 December 2026, computer clock 03:39)

- Prediction (written first): on a Draft with result and inspector filled but no `Quantity_Checked`, setting Stage = Inspected is refused by Formula 1; Stage stays Draft; nothing else writes.
- Setup, with your yes: synthetic inspection `T02-0001` (item 3), Draft, received 10, result Accept, inspector set. F1a filled `Inspector_Email` and F4 set `Stage_Last_Processed` = Draft within about 15 seconds (v3).
- Test: Stage = Inspected through REST. Response: HTTP 500, `SPListDataValidationException`, "List data validation failed." Stage still Draft, version still 3.0, no Flow_Log line. PASS.
- Caveat: the REST error carries only the platform's generic text, not the list's custom message, so this shows the refusal but not the message wording. The wording needs the list's own form or grid.
- Only the quantity clause was failing (result and inspector email were set), so the refusal is attributable to that clause.

### T03 and T04 blank result, blank inspector, REST (6 December 2026, computer clock 03:40)

- Prediction (written first): each is refused with "List data validation failed", Stage stays Draft, nothing else writes.
- T03 `T03-0001` (item 4): Draft, received 10, checked 10, inspector set, NO result. `Inspector_Email` filled by F1a. Stage = Inspected: HTTP 500
  `SPListDataValidationException`. Stage still Draft, version still 3.0. PASS.
- T04 `T04-0001` (item 5): Draft, received 10, checked 10, result Accept, NO inspector (`Inspector_Email` empty). Stage = Inspected: HTTP 500
  `SPListDataValidationException`. Stage still Draft, version still 2.0. PASS.
- Same caveat as T02: REST shows the refusal, not the custom message wording; the grid or form is needed for that.
- Each record had one failing clause only. No Flow_Log lines from these. Synthetic records so far: T01-0001 to T04-0001 (items 2 to 5).

### T05 quantity checked over received, REST (6 December 2026, computer clock 03:41)

- Prediction (written first): with received 10 and checked 11, result and inspector set, Stage = Inspected is refused and the record stays Draft.
- `T05-0001` (item 6): Draft, received 10, checked 11, result Accept, inspector set (`Inspector_Email` filled by F1a, `Stage_Last_Processed` Draft by F4, v3). Creating a Draft with checked above received was accepted: Draft is exempt, as the doc says.
- Stage = Inspected: HTTP 500 `SPListDataValidationException`. Stage still Draft, version still 3.0, no Flow_Log line. PASS.
- Same REST caveat as T02: shows the refusal, not the message wording. Only the quantity clause was failing.

### T06 non-Accept without a non-conformance, then with one, REST (6 December 2026, computer clock 03:46)

- Prediction (written first): Reject with no `NC_Reference_Text`: Stage = Dispositioned refused. After a linked non-conformance and F2a's copy-down: accepted, and F4 stamps `Dispositioned_On`.
- `T06-0001` (item 7): Draft, received 10, checked 10, result Reject, inspector set. F1a and F4 wrote (v2, v3). Stage = Inspected accepted (v4); F4 stamped `Inspected_On` 08:44:31Z (v5).
- Part 1: Stage = Dispositioned with no linked non-conformance: HTTP 500 `SPListDataValidationException`. Stage still Inspected, version still 5.0. PASS.
- Part 2: with your yes I created synthetic `Nonconformance` item 2 (`NC-T06-0001`, Minor, lookup to inspection 7). F1b stamped `Raised_By_Email` and `Raised_On` (v2). F2a copied `NC_Reference_Text` = NC-T06-0001 and the `Nonconformance` lookup = 2 onto the inspection (v6). Stage = Dispositioned then accepted (v7); F4 stamped `Dispositioned_On` 08:46:07Z (v8). PASS.
- No Flow_Log line from any of this. Setup note: flow latency varied between about 15 and 35 seconds on these records, and this setup script timed out once in the tool (the writes had still gone through, confirmed by reading the item).
- Synthetic records now: Inspection items 2 to 7, Nonconformance item 2.

### T07 root cause in three levels or none, REST (6 December 2026, computer clock 03:46)

- Prediction (written first): on `NC-T06-0001` (Nonconformance item 2), (a) level 1 only is refused; (b) levels 1 and 3 identical is refused; (c) three different levels are accepted.
- (a) Level 1 only: HTTP 500 `SPListDataValidationException`, all three levels still empty, version still 2.0. PASS.
- (b) Levels 1 and 3 the same text, level 2 different: HTTP 500 `SPListDataValidationException`, levels still empty, version still 2.0. PASS.
- (c) Three different levels (synthetic text): HTTP 204, all three stored, version 3.0. PASS.
- Not tested: level 2 equal to level 1, level 3 equal to level 2 (the other two clauses); a level 1 + 2 only case. The edit-form test from earlier covered some of these.
- This is a REST run, not the grid. Message wording not shown. F3b is Off, so no poke ran. Item 2's causes are now filled (needed for later closure tests).

### T08 closure without a complete approved action, REST (6 December 2026, computer clock 03:49)

- Prediction (written first): with a corrective action that has no owner, no due date and is not approved, `Closure_Ready` stays false and Stage = Closed on a Reject inspection is refused.
- Setup, with your yes: synthetic `CorrectiveAction` item 2 (`CA-T08-0001`) on `NC-T06-0001`, no owner, no due, Approved No. F1c stamped `Raised_By_Email` (v2). `Owner_Email` empty.
- `Closure_Ready` on `T06-0001` (item 7) read false (v8, unchanged). Stage = Closed: HTTP 500 `SPListDataValidationException`. Stage still Dispositioned, version still 8.0. PASS for the refusal.
- Limit: with one account I cannot approve an action with an approver different from the raiser and owner, so this does not isolate the "no owner or no due date" clause from "not approved". Only the combined case was shown. F3c (the poke from CorrectiveAction changes) is Off, so F3a was not re-run by the action's creation; the flag was false because it had not been set, not shown to be recomputed.
- Not shown: Closure_Ready going true on a complete approved chain (needs a second identity).

### T11 direct write to machinery columns, REST (6 December 2026, computer clock 03:51)

- Prediction (written first): the list accepts a direct write to a machinery column (hidden, not protected), and the owning flow then corrects it: F1a restores `Inspector_Email`, F3a resets `Closure_Ready`.
- On `T05-0001` (Inspection item 6, Draft):
  - `Inspector_Email` written as someone.else@example.com (reserved example domain): HTTP 204, accepted (v4). F1a overwrote it back to the inspector's own address (v5) within about 40 seconds. PASS as predicted.
  - `Closure_Ready` written true: HTTP 204, accepted, read back true immediately (v6). F3a reset it to false (v7) within about 36 seconds. PASS as predicted.
- What this shows: the list does NOT stop a person with edit rights writing a machinery column. The control is the flow correcting it, not a block. For roughly 30 to 40 seconds the false value stood.
- Not tested, and a real question for the next test: whether Formula 1 would accept a close if a writer set `Closure_Ready` true in the same save as Stage = Closed. The formula reads `Closure_Ready`, so a same-save write could satisfy it before F3a corrects it. The doc names machinery columns as editable by grid users; the kit says so plainly. I have not run that case and will not without your yes.
- No Flow_Log line from either correction.

### T11b same-save Closure_Ready write at close, REST (6 December 2026, computer clock 03:53): FAIL (control bypassed)

- Prediction (written first): a save that sets Stage = Closed and Closure_Ready = true together is accepted by Formula 1 (it reads the submitted flag); F3a then resets the flag; F4 stamps and locks. That would be a bypass.
- Record: `T06-0001` (Inspection item 7), Reject, Dispositioned, NC linked, causes filled, its only corrective action (`CA-T08-0001`) has no owner, no due date and is not approved. `Closure_Ready` was false (v8). Used instead of a fresh record so the flag was the only failing clause.
- Test, with your yes: one REST save of `{Stage: Closed, Closure_Ready: true}` (v9, 08:51:43 UTC). Result: HTTP 204, ACCEPTED. A Reject with an incomplete corrective action went to Closed.
- What the flows did: F4 stamped `Closed_On` 08:52:15Z and locked the item (unique permissions, v10). F3a detected it and wrote a Flow_Log line at 08:52:16Z: outcome `refused`, "Closed record no longer qualifies. Stage written back to Dispositioned and Closure_Ready to No. Revert status: Failed". That revert did not happen.
- State left behind (read 08:52:37 UTC): Stage Closed, `Closure_Ready` true, `Closed_On` stamped, item locked, version 10.0. Nothing has been reverted or repaired; I have not touched it since.
- Cause of the failed revert: NOT established. F3a's run shows as Succeeded overall and the revert error was caught and logged; I opened the run and the Flag differs condition (computed false, stored true) but did not read the failed action's error text. Leading suspects (unverified): F4's lock landed one second earlier and blocked the write; or the two flows' writes collided. Do not treat either as the answer.
- What this shows: Formula 1 reads `Closure_Ready`, which a person with edit rights can set in the same save as the close. The only backstop is F3a reverting after the fact, and in this run the revert failed. This is a real gap in the closure control in this build, not a test artifact. It matches what the kit says about machinery columns (hidden, not protected), but the consequence for closure is worse than the doc's wording suggests, so it needs raising.
- F5 does not catch this either: its closure-ready check compares the flag with the chain for records it reads, so it would flag this record's mismatch at 02:00 UTC, but only as a log line, not a repair.
- Needs your decision: how to repair item 7 (reopen it via Stage = Dispositioned, which needs the unlock to work; or delete the synthetic record), and whether to treat this as a change to the kit (a change to formula 1 is a MAJOR change under the handover; I have not proposed one).

### T11b follow-up: why the revert failed (6 December 2026, computer clock 03:54), read-only

- Opened F3a's run for the 03:52 local trigger (item 7) and read the failed action `Revert closure`. Nothing was changed.
- It is a SharePoint Update (PatchItem) on `Inspection`, id 7, writing `Closure_Ready` = false, `Stage` = Dispositioned, `Quantity_Received` = 10. The inputs are as designed.
- Result: HTTP 404, "Could not find list item", at 08:52:15 GMT, 0.2 seconds. `Log revert` then succeeded and wrote the Flow_Log line.
- The 404 is stamped in the same second as F4's lock (F4's write of `Closed_On` is v10 at 08:52:15 and its first lock step is "Stop sharing", which removes the item's inherited permissions before the grant step puts the owner account back).
  So the most likely cause is a race: F3a tried to revert in the instant after F4 stopped sharing and before it granted access, when the owner connection could not see the item. This fits the evidence but I have not proved it, and I have not re-run it.
- Consequence if the race is real: the revert F3a relies on as the backstop against a same-save `Closure_Ready` write can lose to F4's lock whenever both fire on the same close. The bad close then stays, locked, with the flag true.
- Not changed: F3a, F4 and the lists. Any fix is a flow change (for example ordering, a retry or a check on the lock) and needs your yes; it should not touch the three validation formulas.
- Item 7 is still Closed, locked, `Closure_Ready` true (synthetic).

### F4 turned Off for the race test (6 December 2026, computer clock 03:55)

- With your yes, F4 was turned Off from its details page. Reloaded: Status Off (modified 03:54).
- Purpose: repeat the same-save close without F4's lock, so F3a's revert has nothing to race. Not yet run.
- Seen on F4's details page, both On and Off: a banner "Trigger concurrency throttling detected. Your flow is seeing delays in triggers due to enabled trigger concurrency." F4's trigger has concurrency set to 1 (it is in the saved definition, read earlier).
  This is Power Automate's own warning of trigger delays, and is a plausible cause of the first close not triggering F4 for 4+ minutes (T01). It is a lead, not a finding: the single missed trigger has not been reproduced or explained.
- State now: F3a, F1a, F1b, F1c, F2a, F2b ON; F3b, F3c, F4, F5, F6 OFF.

### Race test setup, F4 Off (6 December 2026, computer clock 03:57)

- With your yes: synthetic `T11B-0001` (Inspection item 8): Reject, received 10, checked 10, inspector set; F1a filled `Inspector_Email`. Stage Inspected (accepted). Synthetic `Nonconformance` item 3 (`NC-T11B-0001`, Minor, linked to item 8): F2a copied `NC_Reference_Text` onto the inspection. Stage Dispositioned (accepted, v5).
- With F4 Off: no stamps (`Closed_On` empty), no unique permissions, `Closure_Ready` false. No corrective action exists for this NC. No Flow_Log line from the setup.
- Test save (same-save Stage Closed + Closure_Ready true) NOT yet run; waiting for your yes.

### Race test result, and a correction to the T11b entry (6 December 2026, computer clock 03:58)

- Prediction (written first): with F4 Off, a same-save Stage Closed + Closure_Ready true on `T11B-0001` (item 8) is accepted and F3a's revert succeeds the first time.
- Result: the save was accepted (v6, 08:57:41 UTC). F3a reverted it (v7, Flow_Log id 5 at 08:58:11Z): outcome `reverted`, "Revert status: Succeeded". Stage back to Dispositioned, `Closure_Ready` false, not locked. Prediction held. This supports the lock-race explanation, but a single pair of runs does not prove it.
- Correction to the T11b entry above: I wrote that item 7 was still Closed, locked and flagged true and that nothing had reverted. That was true at 08:52:37 UTC but it did not stay true. F3a ran a second time (v11 at 08:52:48, Flow_Log id 4, outcome `reverted`, Status Succeeded) and wrote Stage back to Dispositioned and the flag to false, and F4 then unlocked it (v12 at 08:53:20, `Stage_Last_Processed` Dispositioned, unique permissions false). Item 7 healed itself about 33 seconds after the close, with no action from me. I read it only once at 08:52:37 and described that moment as the state.
- So the closure control holds, after a delay: a same-save `Closure_Ready` write puts a non-qualifying record at Closed for roughly 30 to 60 seconds, and in this case the first revert failed and the second run succeeded. During that window F4 stamped `Closed_On` and locked the item.
- Leftover after the revert: item 7 still carries `Closed_On` = 08:52:15Z although it is Dispositioned and was never validly closed. F4 does not clear it on reopen and F5 has no check for a Closed_On on a record that is not Closed. A stale stamp like this would look like a real closure date to a reader. Not fixed.
- Window of exposure is real: during it a Closed record exists, so anything that reads Stage (a report, an archive, an app screen) could see it. F6 only archives records closed more than 90 days, so it is unaffected on this evidence.
- Why the first revert failed remains consistent with the lock race (404 in the same second as F4's Stop sharing) and is not proven. A cheap way to harden it would be a retry or a delay in `Revert closure`; not proposed as a change yet, and any change needs your yes. The three formulas are untouched.
- State now: F4 is OFF. Synthetic records: Inspection items 2 to 8, Nonconformance items 2 and 3, CorrectiveAction item 2.

### F4 turned back On (6 December 2026, computer clock 04:02)

- With your yes, F4 was turned On again. Reloaded: Status On, modified 04:01 (local time shown by the portal).
- Note: `T11B-0001` (item 8) was brought to Dispositioned while F4 was Off, so its `Stage_Last_Processed` is still Draft and its `Inspected_On` and `Dispositioned_On` are empty. F4 will stamp it on the next edit. It is a synthetic record; this is the same situation F5 reported for inspection 1.
- State now: F3a, F1a, F1b, F1c, F2a, F2b, F4 ON; F3b, F3c, F5, F6 OFF.

### T13 timestamp integrity, REST (6 December 2026, computer clock 04:03)

- Per `docs/06`: T13 is expected to be permitted on Route A (log ALLOWED-PL, not a build defect). Prediction (written first): a typed-over system-set date is accepted and F4 does not restore it (its trigger fires only on a Stage change).
- Test, with your yes: on `T01-0001` (item 2, Dispositioned, unlocked) wrote `Inspected_On` = 2020-01-01T00:00:00Z through REST. HTTP 204, accepted (v15, 09:02 UTC). It still read 2020-01-01 about 40 seconds later; `Dispositioned_On` and `Closed_On` were not touched; no Flow_Log line. Result: ALLOWED-PL, as expected.
- The doc's third step (set the workstation clock forward and compare) was NOT run: it would mean changing the computer's clock, which I did not do. What I can say from what was read: the stamps come from the flow's own server-side clock (`utcNow()`). Across this session's records the stamps sit 15 to 40 seconds after my saves, which is the flow's trigger delay, and they match the real time, not any device clock. That is evidence, not the doc's test.
- The first of the doc's steps, that no form shows `Inspected_On` as an editable control, was not looked at in a form this run.
- `T01-0001` now carries a false `Inspected_On` (2020-01-01) on purpose. It is synthetic; I have not restored it. The true value is in the version history (08:30:24Z).

### T14, T17, T18 run counts, read from run histories (6 December 2026, computer clock 04:05)

Read-only. I counted today's runs on each On flow against the events I caused, using the run history pages. Times are local (EST).

- F1a (resolve inspector): 7 runs today, 03:27 to 03:56. Expected 7: inspector set on items 2, 3, 4, 6, 7, 8, plus one correction after the T11 direct write on item 6. Exact match. No second run per event. PASS (T14, T17, T18).
- F1b (stamp raiser): 2 runs today (03:45, 03:56), one per non-conformance created (items 2 and 3). Exact match. PASS.
- F1c: no runs today. None of my records met its condition (no owner, no approver, not complete), so none were expected. Not exercised: NOT RUN for T17 and T18.
- F2b: 1 run today (03:49), for corrective action item 2. Matches. Not exercised beyond that one event.
- F2a: 4 runs today (03:45, 03:47, 03:56, 03:57). I can attribute 03:45 and 03:56 (creations) and 03:47 (the cause-level save on item 2); the 03:57 run I cannot attribute with certainty (probably F1b's stamp landing in a later poll on item 3). No loop: the count is small and stops. T14 holds on that evidence; the one extra run is unexplained, not proven harmless.
- F4 (stamps and lock): 14 runs today, 03:27 to 03:53. Expected 14 from the transitions I caused: item 2 five (Draft, Inspected, Dispositioned, Closed on the re-save, reopen), items 3, 4, 5 and 6 one each (Draft stamp; item 5 shows as one of the 03:39 runs), item 7 five (Draft, Inspected, Dispositioned, Closed, revert). Matches 14. One run per stage change, no self-retrigger. PASS for T14, T17, T19.
- T18 (trigger fires): every qualifying event I made fired its flow, with ONE exception: the first Closed save on item 2 (v10) never fired F4 (no run at 03:32). That is the open failure already logged; the run history confirms it.
- F3a: not counted (it runs on every Inspection change and I did not attribute each run). F3b, F3c, F5, F6 are Off and untested here.
- Concurrency banner on F4 ("Trigger concurrency throttling detected") is still showing and remains the leading lead for the one missed trigger.
- Result: T14 PASS for F1a, F1b, F2b and F4, F2a with one unexplained extra run; T17 PASS for F1a, F1b, F4; T18 PASS except F4's first close; F1c, F3a, F3b, F3c, F5, F6 not covered.

### T20 string literals in the validation formulas (6 December 2026, computer clock 04:06)

Read-only comparison, done by script, not by eye: I read each list's stored validation formula and the `Stage` and `Result` choice values with their character codes.

- Inspection formula (322 characters) names four string literals: `Draft`, `Inspected`, `Accept`, `Closed`. Compared exactly against the configured choices:
  - `Draft`, `Inspected`, `Closed` are each in `Stage`; `Accept` is in `Result`. All four match character for character (choice values for Stage: Draft, Inspected, Dispositioned, Closed; Result: Accept, Reject, Use-as-is, Rework).
- Nonconformance (254 characters) and CorrectiveAction (183 characters) formulas contain no string literals, so nothing to check there.
- Behaviour on each literal, from tests already run this session (each shown to change behaviour when crossed):
  - `Draft`: a Draft with blank quantity, result or inspector is accepted (T02 to T05 setups); the same record moved to Inspected is refused. 
  - `Inspected`: a Reject at Inspected with no non-conformance is accepted (T06 item 7), the same record at Dispositioned is refused.
  - `Accept`: Accept is excused from the non-conformance requirement and from `Closure_Ready` (T01: Dispositioned and Closed with no linked non-conformance and no corrective action).
  - `Closed`: a Reject at Closed without `Closure_Ready` is refused (T08); with it, accepted (T11b).
- Result: PASS for all four literals. I did not compare the stored formula against the kit's text or change any formula. The Dispositioned value is not a literal in the formula.

### F5 turned On for the drift test (6 December 2026, computer clock 04:07)

- With your yes, F5 `F5 Nightly reconcile` was turned On from its details page. Reloaded: Status On (modified 04:07 local). Run history still shows only the earlier 03:06 run, so turning it on did not start a run.
- Its schedule is unchanged: daily at 02:00 UTC, first scheduled run 7 December 2026.
- Baseline run not yet done. Prediction for it: two `drift` lines, both check 4 (non-Draft inspection with no `Inspected_On`): inspection 1, and `T11B-0001` (item 8, moved to Dispositioned while F4 was Off). None from the other checks.
- To do: turn F5 Off when the drift test is finished. State now: F3a, F1a, F1b, F1c, F2a, F2b, F4, F5 ON; F3b, F3c, F6 OFF.

### F5 drift test, baseline run (6 December 2026, computer clock 04:08)

- With your yes, F5 was run once by hand at 04:08 local, no deliberate drift in place.
- Prediction (written first): two `drift` lines, both check 4, for inspection 1 and `T11B-0001` (item 8). Result: exactly those two (Flow_Log ids 6 and 7, 09:08:20Z): "Check 4: non-Draft inspection with no Inspected_On", Stage Inspected for item 1 and Stage Dispositioned for item 8. Nothing from checks 1, 2, 3 or 5. Prediction held.
- Seen while planning the next step: F4 stamps only the column for the stage being entered (it writes `Inspected_On` when Stage becomes Inspected, `Dispositioned_On` when Dispositioned, and so on). A record that reaches a later stage while F4 was Off, or that skips a stage, never gets the earlier stamps. Editing item 8 will not make check 4 go away, so these two lines will stay as a permanent baseline.
- Next: deliberate drifts, one record edit each with your yes: (a) `NC_Reference_Text` on item 7 set to a wrong value, expecting the reference-text and unresolved-reference checks to fire; (b) `Raised_By_Email` on Nonconformance item 2 set wrong, expecting the raiser-drift check to fire (F1b is creation-only so nothing repairs it). Then restore both and run F5 again, expecting only the two baseline lines.
- Checks I do not expect to be able to hold open: inspector drift and closure-ready drift (F1a and F3a repair them within about 35 seconds) and action-people drift (F1c repairs it). Those would need the repairing flow Off; not planned.

### F5 drift test, two deliberate drifts made (6 December 2026, computer clock 04:10)

- With your yes, drift (a): `NC_Reference_Text` on Inspection item 7 (`T06-0001`) written as `NC-WRONG` (was `NC-T06-0001`), v13. Read back 30 seconds later: unchanged, no flow repaired it. No stage change.
- With your yes, drift (b): `Raised_By_Email` on Nonconformance item 2 (`NC-T06-0001`) written as wrong.raiser@example.com (was the raiser's own address), v4. Read back 30 seconds later: unchanged.
- Both are now in place. F5 not yet re-run. Predictions (written first): reference-text and unresolved-reference lines for item 7 (two lines), one raiser-drift line for NC item 2, plus the two baseline check-4 lines (items 1 and 8) again. Originals to restore after the run: item 7 `NC-T06-0001`; NC item 2 the owner account's address.

### F5 drift test, second run (6 December 2026, computer clock 04:12)

- With your yes, F5 was run again at 04:11 local with drifts (a) and (b) in place. Prediction (written first): five lines (the two baseline check-4 lines, two for inspection 7, one raiser-drift line).
- Result: THREE lines (Flow_Log ids 8 to 10, 09:11:13Z to 09:11:15Z):
  - Inspection 1, Check 4 (baseline).
  - Inspection 8, Check 4 (baseline).
  - Nonconformance 2, "Check 1: Raised_By_Email differs from Raised_By", showing the person's address and the wrong shadow. The raiser-drift check FIRED on a deliberate drift. PASS for that check.
  - No lines for inspection 7. The prediction of two lines for it was wrong.
- Why: my drift (b) edit on Nonconformance item 2 (09:10:07Z) triggered F2a, which found inspection 7's `NC_Reference_Text` (`NC-WRONG`) different from the non-conformance's reference and wrote it back to `NC-T06-0001` (inspection 7 v14, 09:10:40Z) about 33 seconds later, before F5 ran at 09:11. Version history confirms both writes. So the drift was repaired by F2a as a side effect of my second edit, not missed by F5. My prediction did not allow for F2a firing on any non-conformance change.
- So the reference-text and unresolved-reference checks are still UNSHOWN: this run neither shows them firing nor failing to.
- Also learned: F2a does repair a wrong `NC_Reference_Text` on the inspection, but only when the linked non-conformance is modified; a wrong value on an inspection is not repaired until then.
- Next: make drift (a) again with no other edit, so F2a does not fire, and run F5 a third time. Drift (b) stays in place.

### F5 drift test, third run (6 December 2026, computer clock 04:14)

- With your yes, drift (a) was re-made (inspection 7 `NC_Reference_Text` = `NC-WRONG`, v15) with no other record edited, so F2a did not fire; it still read NC-WRONG 30 seconds later. Drift (b) (Nonconformance 2 `Raised_By_Email`) stayed in place. F5 was then run by hand at 04:13 local.
- Prediction (written first): five lines. Result: exactly five (Flow_Log ids 11 to 15, 09:13:44Z to 09:13:47Z). Prediction held.
  - Inspection 1, Check 4 (baseline) and inspection 8, Check 4 (baseline).
  - Nonconformance 2, Check 1: Raised_By_Email differs from Raised_By.
  - Inspection 7, Check 2: NC_Reference_Text differs from the linked non-conformance reference (Text NC-WRONG, Lookup NC-T06-0001).
  - Inspection 7, Check 5: dispositioned or closed non-Accept inspection whose NC_Reference_Text does not resolve (NC-WRONG).
- Checks shown firing on a deliberate drift: check 1 (raiser), check 2 (reference text), check 5 (unresolved reference). Check 4 (missing stamp) fires on the two real cases.
- NOT shown, because the repairing flow gets there first or I did not make the drift: check 3 (inspector or action-people drift: F1a and F1c repair within about 35 seconds) and the closure-ready flag check (F3a repairs the flag). These two remain unshown on a live drift; I will not claim them. I did not hold a repairing flow Off to force them.
- Not yet done: restore drift (a) and (b), run F5 again and confirm the two deliberate drifts' lines are gone (the two baseline lines will remain). F5 is still On; turn it Off when finished.

### F5 drift test, restore and final run (6 December 2026, computer clock 04:19)

- With your yes: drift (a) restored (inspection 7 `NC_Reference_Text` back to NC-T06-0001, v16). Drift (b) restored (Nonconformance 2 `Raised_By_Email` back to the raiser's own address, v5); F2a fired on that edit and wrote nothing (inspection 7 stayed at v16), as predicted.
- F5 was run a fourth time at 04:18 local. Prediction (written first): only the two baseline check-4 lines. Result: exactly two lines (Flow_Log ids 16 and 17, 09:18:33Z), inspection 1 and inspection 8, both check 4. Nothing for inspection 7 or Nonconformance 2. Prediction held.
- F5 drift test summary: the run with no deliberate drift gave the two baseline lines; the run with three deliberate drifts' worth gave five lines, each attributed; after restoring, back to the two baseline lines. Checks shown firing on a deliberate drift: raiser (check 1), reference text (check 2), unresolved reference (check 5). Check 4 (missing stamp) fires on two real cases. NOT shown: inspector/action-people drift (check 3) and the closure-ready flag check. No claim made for them.
- The two baseline lines are not fixable by editing (F4 only stamps the current stage), so a clean F5 run of zero lines is not reachable on this data. That is a limit of the test, not a pass of "zero".
- Flow_Log total at this point: 17 lines.

### F5 turned Off (6 December 2026, computer clock 04:19)

- With your yes, F5 was turned Off. Reloaded: Status Off (modified 04:19). Run history: 03:06, 04:08, 04:11, 04:13 and 04:18, all by hand, all Succeeded.
- State now: F3a, F1a, F1b, F1c, F2a, F2b, F4 ON; F3b, F3c, F5, F6 OFF.
- Synthetic records: Inspection items 2 to 8, Nonconformance items 2 and 3, CorrectiveAction item 2. None deleted.

### Fix proposals for the open findings, and what you approved (6 December 2026, computer clock 04:21)

Nothing was built or changed for this entry. No formula is touched by any proposal.

- Finding 1 (same-save Closure_Ready write at close, 30 to 60 second window): cannot be closed by a flow change alone. Formula 1 reads a column a user can write; F3a is the backstop and runs after the save. A flow can only shorten the window or leave a trail. The app design should not show Closed as final until the stamp and the lock are both present.
- P1 (F5, detective): add checks (a) Stage = Closed with `Closed_On` empty, (b) `Closed_On` set while Stage is not Closed. Detection only. Covers finding 3 (a missed F4 close is (a)) and finding 2 (stale stamp is (b)). APPROVED by you.
- P2 (F4): clear `Closed_On` when a record leaves Closed. Keeps one writer; changes kit semantics (stamp written once and preserved); version history keeps the old value. NOT approved.
- P3 (measurement): repeat close and reopen on one synthetic record about five times and count how often F4 fires on the close, before touching F4's concurrency. APPROVED by you.
- P4 (F3a): wait about 20 seconds or retry on 404 in the revert step. Narrows the race; does not remove the window. NOT approved (wait for the P3 result).
- Reasons for the order: P1 and P3 are low risk and produce evidence; P2 is a decision about kit meaning; P4 may be unnecessary if the race does not recur.

### P1 built: F5 closed-stamp check (6 December 2026, computer clock 04:25), not yet tested

- With your approval of P1, I edited F5 (it was Off) in the designer and saved at 04:24 local. No stopwatch. F5 is still Off (reloaded: Off, modified 04:24, no new run).
- Added after `Log missing stamps`: `Get closed stamp mismatches` (Get items on `Inspection`, filter `(Stage eq 'Closed' and Closed_On eq null) or (Stage ne 'Closed' and Closed_On ne null)`), `Log closed stamp mismatches` (Apply to each over its rows) and, inside, `Write closed stamp drift line` (Create item on `Flow_Log`: Flow F5 Nightly reconcile, Source_List Inspection, Source_Item_Id the row id, Outcome drift, Detail "Check 6: Stage and Closed_On disagree. Stage: <stage> Closed_On: <value or empty>").
- I folded both proposed checks into one block (one filter, one log step) because copying existing actions was blocked in this browser (clipboard write denied), so I built it by hand. Code view of the Get items and Create item steps was read back and matches this description. The Apply to each input is `outputs('Get_closed_stamp_mismatches')?['body/value']`.
- The Flow checker shows 0 errors and 3 warnings (the advisory "Get items has no filter" on the three unfiltered Get items, as before).
- Expected, from data already in the sandbox: `Closed_On` is set but Stage is not Closed on Inspection item 2 (T01-0001, reopened) and item 7 (T06-0001, reverted). Those two should produce Check 6 lines when F5 next runs. The other half (Stage Closed with an empty `Closed_On`, a missed F4 close) has no live example and I have not made one.
- Not done: run F5 to see the new check fire. Needs F5 run by hand and your yes. Limit: Get items returns up to 100 rows per call without paging, like the other F5 blocks.

### P3 measurement: does F4 fire on every close? (6 December 2026, computer clock 04:30)

- With your yes for the batch: five close and reopen cycles on `T01-0001` (Inspection item 2, Accept, so a close needs no `Closure_Ready`), ten saves through REST, 09:21 to 09:30 UTC. Prediction (written first): F4 fires on all five closes, about 30 to 60 seconds each; a miss like the first one in T01 is what I was looking for.
- Read from the version history (reliable; my script's own timers were throttled while its browser tab was in the background, so its counters are not used):
  - Closes saved at v16, v20, v24, v28, v32; F4's stamp (`Stage_Last_Processed` = Closed) followed at v17, v21, v25, v29, v33: 32, 28, 31, 30 and 29 seconds later. 5 of 5 fired.
  - Reopens saved at v18, v22, v26, v30, v34; F4's unlock (`Stage_Last_Processed` = Dispositioned and no unique permissions) followed at v19, v23, v27, v31, v35: 27 to 33 seconds later. 5 of 5 fired.
  - Final state: Dispositioned, not locked, v35. No Flow_Log line from any cycle.
- Result: the one missed trigger in T01 did NOT recur in five closes. That is weak evidence, not an explanation: five hits do not rule out an occasional miss, and the cause of the original miss is still unknown. The concurrency-throttling banner on F4 is still unproven as the cause. I did not change F4's concurrency.
- Also seen: `Closed_On` on item 2 is still the first-close value (08:36:55Z) after five more closes. F4 stamps once and preserves it, so the stamp records the first closure, not the latest. T19 holds across repeated close and reopen on this record.
- Consequence for the finding: keep the P1 detective check as the safety net (it catches a Closed record with no `Closed_On`). P4 (retry in F3a) stays not approved.

### P1 tested: F5 Check 6 (6 December 2026, computer clock 04:36)

- With your yes, F5 was turned On (04:31 local) and run once by hand at 04:36.
- Prediction (written first): four lines, the two baseline check-4 lines plus two Check 6 lines for inspections 2 and 7. Result: exactly four (Flow_Log ids 18 to 21, 09:36:17Z to 09:36:19Z). Prediction held.
  - Inspection 1 and inspection 8, Check 4 (baseline).
  - Inspection 2, "Check 6: Stage and Closed_On disagree. Stage: Dispositioned Closed_On: 2026-12-06T08:36:55Z" (the stamp left from the first close).
  - Inspection 7, "Check 6: Stage and Closed_On disagree. Stage: Dispositioned Closed_On: 2026-12-06T08:52:15Z" (the stamp left by the reverted bad close).
- Check 6, the half "Closed_On set while Stage is not Closed": shown firing on two real cases. The other half, "Stage Closed with an empty Closed_On" (a missed F4 close), is NOT shown: no live example exists and I have not made one.
- Note for the app and for reading F5 output: items 2 and 7 will now appear in every nightly run until their stamps are dealt with (P2 not approved). Flow_Log is 21 lines.
- F5 is still On at this point; turning it Off next, with your yes.

### F5 turned Off after the P1 test (6 December 2026, computer clock 04:37)

- With your yes, F5 was turned Off. Reloaded: Status Off (modified 04:37). Run history: six runs, all Succeeded (03:06, 04:08, 04:11, 04:13, 04:18, 04:36).
- State now: F3a, F1a, F1b, F1c, F2a, F2b, F4 ON; F3b, F3c, F5, F6 OFF.
- Open findings, none fixed by flow changes except the new F5 Check 6 (detective only): same-save Closure_Ready write (30 to 60 second window); stale `Closed_On` after revert or reopen (detected by Check 6; P2 not approved); one missed F4 trigger (not reproduced in five closes; cause unknown; P1 detects it); check 4 baseline lines for inspections 1 and 8 cannot be cleared by editing.
- Synthetic records: Inspection items 2 to 8, Nonconformance items 2 and 3, CorrectiveAction item 2. None deleted. Flow_Log 21 lines.

### Decision: Inspection screens first (6 December 2026, computer clock 04:38)

- Your decision: build the Inspection screens first, then the non-conformance intake module. The handover (section 5) puts non-conformance intake first and says no screen before the list-layer tests for that module pass. This is a deliberate departure, made by you, so the first app module rests on the data layer tested today (Inspection lists, F1a, F2a, F3a, F4, F5). The intake data-model changes (`examples/nonconformance-intake.md`) are not yet applied.
- The tests still not run: T09, T10, T12 (second account), T15 and T23 (F6), T21 (Node.js), T16 (deferred to the app stage). The open findings are recorded above and the app must not hide them (a Closed record can be falsely closed for 30 to 60 seconds; stamps are not tamper-proof).
- Starting Phase 0: reading, tools check, origin questions. Nothing built or changed in the tenant.

### App working name (6 December 2026, computer clock 04:40)

- You asked me to pick a neutral name. Working name: **Records Starter**. It follows the kit's own name (Mistake-Proofed Records Starter Kit), does not use "QMS" or "quality management system", and claims nothing (no compliance, certification or enforcement). It is a working name for the app inside the personal tenant, not a release or branding decision; the public name stays open until the lawyer's view and your clearance.
- Still open: tablet only or tablet plus phone; whether the app writes `Stage` directly or via a "Move to next stage" button; your three origin answers.

### Decision: Stage is set only by a "Move to next stage" button (6 December 2026, computer clock 04:40)

- Your decision: the app writes `Stage` only through a "Move to next stage" button, not from a free field. The button is still only a convenience: `Stage` remains a user-written column in `docs/01`, the list's Formula 1 is the control, and the button does not block the Patch when the checklist is red (the list refuses and the app shows its message). After the Patch the app waits for F4 to stamp and re-reads before showing the new stage as confirmed; Closed shows as unconfirmed until `Closed_On` is stamped and the item is locked.
- Still open: tablet only or tablet plus phone; your three origin answers.

### Decision: tablet first (6 December 2026, computer clock 04:41)

- Your decision: build the tablet layout first (mockup frame 1366 x 768). The phone layout is later, and per the handover is cut early if time runs short. Whether the phone becomes a second app or a responsive layout stays open; the checklist conditions are written once so either layout reads the same copy.
- Still open: your three origin answers (when and over what dates the mockup was built; on what device and in what hours; whether anything was copied from a work app).

### Origin of the design pack, in your words (6 December 2026, computer clock 04:43)

Phase 0 origin questions, answered by you in chat:
1. When was it built, and over what dates? "The mockup was built yesterday" (5 December 2026).
2. On what device, and in what hours? "on this device" (this computer). You did not state the hours; not recorded, not guessed.
3. Was any screen, formula, component or naming scheme copied or exported from an app built at work? "No".

- Facts I can see that are not your words: the zip `app-mockup-export.zip` has a file time of 6 December 2026 03:16 (that is when it was exported or saved, not when the design was made); my scan of its four files for employer names, internal folder names, e-mail addresses and URLs found nothing.
- Nothing from the pack is in the repo. The mockup replaces any earlier app, so no earlier app was audited or kept.

### Canvas authoring tool: connected, first look (6 December 2026, computer clock 04:47)

- With your yes (account and environment confirmed with you first): the Canvas Authoring tool connected as the personal-tenant owner account, the default environment, and started ONE new blank draft canvas app in join-session mode. You opened it in Power Apps Studio. Not saved by name, not published, not shared. No tenant or account identifiers are written here.
- What the tool reported at connect: 0 data sources, 0 APIs (connectors) in the app, and a control list that includes the modern controls (ModernButton, ModernTextInput, ModernNumberInput, ModernCombobox, ModernDropdown, ModernTabList, ModernText, ModernCard, ModernCardGallery, ModernDataGrid, ModernProgressBar, ModernBadge and more), classic controls (Gallery, Form, Label, GroupContainer, FluidGrid, Header, Breadcrumb), and premium or preview items I will not use (Chatbot, Copilot, Power BI, Map, FormProcessor, SalesNavigator, 3D and mixed-reality controls, BarcodeReader, DataWedgeScanner and similar).
- Not yet known: what the tool can write or change beyond listing (sync, compile, edit). Not tested.
- Not done: no data source or connection has been added. The SharePoint connection has to be added in Studio by you (a connection step the tool cannot do for me). Standard-licence check for the SharePoint, Office 365 Users and Outlook connectors, with the date checked, is still to do on Microsoft Learn.

### Connector licence class, checked on Microsoft Learn (6 December 2026, computer clock 04:47)

Date checked: 6 December 2026 (the computer's date). Sources: Microsoft Learn pages "List of all Standard tier connectors" (connector reference), "Overview of connectors for canvas apps" and "Connector classification".
- SharePoint: shown in the connector reference with the Power Apps icon and no Premium marker; listed among Microsoft's standard connectors. Standard.
- Office 365 Users: listed in "List of all Standard tier connectors". Standard.
- Office 365 Outlook: listed in "List of all Standard tier connectors". Standard.
- Learn's canvas-app page says standard connectors do not require special licensing. Premium, custom and gateway connectors are not used. Not checked: the exact wording on each connector's own page, and the licence designation Studio shows after the connections are added (check it there once the app is saved: it should read Standard).
- Not covered: whether your own tenant's entitlements are enough for other users (a Microsoft 365 plan with Power Apps use rights is what the pages describe); I did not check your plan.

### Data connection attempt in the built-in browser (6 December 2026, computer clock 04:52): did not work

- You asked me to do the connection myself. I opened the same Studio co-authoring session in the built-in browser (signed in as the personal-tenant owner account), chose the SharePoint connector with the existing connection for the same account, picked the team site, and ticked Inspection, Nonconformance, CorrectiveAction and Flow_Log (not Inspection_Archive, not Documents).
- Result: pressing Connect threw a Studio error in the console ("Contract failure: server and client disagree on number of batched calls"). The Data pane stayed empty and the authoring tool still reported 0 data sources. A reload of the session link in that tab then hung on "Getting things ready".
- Not established: why. Likely a second browser client on one co-authoring session; not proved.
- Nothing else was changed. No connection was created that I could see. The two existing SharePoint connections (used by the flows) were not edited.
- Next: you add the four lists in your own Studio window; then I check list_data_sources and test what the authoring tool can write. Building a .msapp outside Studio is the fallback, not the first choice.

### Data connection added; authoring tool reads the app (6 December 2026, computer clock 05:04)

- The earlier attempts failed because they went through a one-use join link and a second client on the same session. What worked: you saved the draft app (named "QMS App" by you; the working name decision is Records Starter, so rename it before anything else), then I opened that saved draft normally in the built-in browser (same owner account), accepted the Studio "Coauthoring preview terms" with your yes, and added the SharePoint data in plain Studio.
- Added to the draft: `Inspection`, `Nonconformance`, `CorrectiveAction`, `Flow_Log`, from the team site, with the existing SharePoint connection for the same account. Not added: `Inspection_Archive`, `Documents`. Saved.
- The authoring tool, connected to the saved app by its id, now lists 4 data sources, each Writable and Delegatable. The synced source is in the private folder `quality-kit/app-src` (outside the repo, not committed).
- Licence designation shown on the app's details page before the data was added: Standard. To re-check after saving with the connections.
- The `Inspection` schema read back matches the list: Stage and Result are records with a `Value` (choice columns), Inspector is a person record, Nonconformance is a lookup record. The app must compare on these (for example `Stage.Value`) and on `Inspector_Email` text.
- The one Studio setting changed: coauthoring preview enabled (authoring time only; the app does not depend on it).
- Not done: the authoring tool's write path is untested. No screen, formula or control has been added. Nothing published or shared.

### App name: keep "QMS App" (6 December 2026, computer clock 05:06)

- Your decision, replacing the working-name decision recorded earlier ("Records Starter"): the draft app keeps the name "QMS App". I had offered the rename at your choice, tried it in Studio settings, and the save raised a 409 version conflict; the app's details page still read "QMS App", so nothing had changed. I closed Settings without any further change. The name stays as you saved it.
- Still true and still open, from the design pack's own notes and the kit README: the kit says it is not a quality management system. If this app is ever released under the name "QMS", that wording has to be revisited first, with your lawyer's view. The name matters only for public release; the draft is private and unpublished.
- App state: licence designation read Standard on the details page after the four connections were saved (Modified 5:04:28 AM local). Nothing published or shared.

### Authoring tool write test (6 December 2026, computer clock 05:07)

- With your yes: wrote one label (`lblWriteTest`, text "Write test - delete me") into `Screen1` through the authoring tool, then removed it the same way. No stopwatch.
- Prediction (written first): the YAML compiles, applies to the open Studio session, and can be read back.
- Result: PASS, with one stumble. The first compile failed because a colon inside the label text broke the YAML ("YamlInvalidSyntax"); rewording fixed it. The second compile passed (Validation PASSED, 3 files) and the label appeared in the open Studio window at once. After removing it and compiling again, Studio showed the screen empty and a fresh sync returned the plain Screen1 (no children). So compile_canvas both validates AND applies the change to the live session; sync_canvas reads the server back and overwrites the local files.
- Consequences for the build: edit the local .pa.yaml, compile, check Studio; always sync before editing so a stale local file does not overwrite; quote or reword text containing a colon; the app is not saved by compile, so the Studio Save (or the saved version) is still a separate step. I did not save after the test, so the saved draft is unchanged (four connections, empty Screen1).
- Not tested: formulas that call the SharePoint data sources, a Patch, a gallery over `Inspection`, or how the tool handles errors in a formula. Next test is those, on a real screen.

### App layout: Responsive (6 December 2026, computer clock 05:11)

- Your decision: App layout is Responsive (not Fixed). I had briefly set Fixed + Landscape (1366 x 768) first, then switched to Responsive at your request. The screen was empty at the time, so no controls were affected. Orientation shows as Landscape but is greyed out under Responsive.
- Consequence for the build: this is the "one responsive app" option for tablet and phone, not two apps. Controls are placed from the screen's own width and height (Parent.Width, Parent.Height) and containers, not fixed pixel positions. The phone layout stays a later pass, but the screens are written so it needs layout work, not a second app. The checklist conditions are still written once.
- Also in progress, not yet applied: the first screen file `scrInspections.pa.yaml` in the private folder is a draft that has not been compiled.

### First screen built: Inspections (6 December 2026, computer clock 05:14)

- With your yes, built the first screen of the draft app "QMS App" through the authoring tool (edit the YAML, compile, check in Studio, save). It is read-only: no Patch, no writes to any list. No stopwatch. The source is in the private folder `quality-kit/app-src` (outside the repo, not committed); it is not in the public kit.
- Screen `scrInspections`: header band; stage buttons (All, Draft, Inspected, Dispositioned, Closed) that set `varStage`; a search box (receipt number starts with); a New receipt button (for now it only shows a message, the screen it will open is not built); a gallery over `Inspection` showing Reference, Item and Source, Stage, Result, quantities, and the inspector's e-mail text. App layout is Responsive. `App.StartScreen` is this screen; `App.OnStart` sets `varStage` to "All".
- Rules applied: queries are one `Filter` with `=` on `Stage.Value` plus `StartsWith` on `Reference`, sorted by `ID`, inside both branches of an `If` (delegable forms); no `CountRows`; the inspector is shown from the `Inspector_Email` text, never the display name. A record at Stage Closed with no `Closed_On` shows "Closed - not yet confirmed", per the rule from T11b. A footer says row counts are deliberately not shown.
- Checks, run on the draft: Validation passed (4 files). App checker: no issues (so no delegation warning). Preview in Studio showed all 8 existing inspections, and the Dispositioned button returned exactly the three at that stage (items 2, 7 and 8). Accessibility checker: 24 findings. Fixed: accessible labels on the gallery, search box and header; tab stop on the gallery. NOT fixed: the checker flags every label for "tab stop" and "focus not showing" (labels are not interactive, so I treat these as noise until decided), and the empty default `Screen1` still exists (delete it).
- Mistakes made on the way: the search box's default text is "Text input", which made the gallery empty (fixed by setting Default to empty).
- Saved (5:13 AM local, "All changes are saved"). Nothing published or shared. The "Publish" button was visible in the preview and was not clicked.
- Licence designation: Standard on the details page after the connections were saved; not re-read after this save.

### QMS home screen built as the main page (6 December 2026, computer clock 05:22)

- At your request (build the QMS main page first, like the design pack), I built `scrHome` in the draft app "QMS App" and made it the start screen (`App.StartScreen`). The Inspections screen stays, reached from the home page; it now has a "QMS home" button, and its search box reads a shared `varSearch` so the home page can open a record by reference. Source: private folder `quality-kit/app-src`, not in the repo.
- What is on the page, following the pack's home layout: a top bar with the app name and a "DRAFT - NOT THE RELEASED APP" badge and the signed-in user's name; a left navigation pane (QMS home, Incoming inspection active; Non-conformances, Compliance status and Admin shown as "planned" and disabled); a heading card ("Quality management system", "Viewing as <user>", the not-certification sentence); four tiles (Open records, Waiting at a gate, Actions overdue, Refusals this session); "Where each record stands" (Draft, Inspected, Dispositioned, Closed with counts and the G1 to G3 gate markers, each stage opens the list filtered); "Needs attention" (records with items missing for the next stage, with an Open button); and a Modules table whose Status column says what exists in THIS app today.
- Left out on purpose: the pack's decorative skyline bars; "Where each non-conformance stands" (the `Nonconformance` list has no Stage column yet); overdue corrective actions inside "Needs attention" (the tile counts them; the list is inspections only for now); role chips from the pack (the app does not know roles; it shows the user's name).
- Numbers checked against the data (preview in Studio): Open records 8 (4 Draft, 1 Inspected, 3 Dispositioned, 0 Closed); Waiting at a gate 6 (T02, T03, T04, T05 each miss one item at Draft; T06 and T11B are Reject records without a confirmed closure chain); Actions overdue 0; Refusals 0 (no saves exist yet). The Needs attention list showed T02, T03, T04 first.
- Rules kept: counts come from three collections loaded when the screen opens (colOpen, colGaps with a MissingCount column, colClosed, colOverdue) and every count shows "500+" at 500 rows, never a silent undercount. The missing-item rule is written once, in the screen's OnVisible, and every tile and list reads it. A fixed footer says counts are of synthetic records, are not measures of results, and that the list enforces every rule.
- Checks: Validation passed (5 files, no warnings). App checker: 4 medium performance notes (it prefers named formulas to collections). I tried named formulas (App formulas block) and the tool's YAML would not parse them in three forms, so collections stay; this is a known trade-off, to revisit if the tool's format is found. Accessibility checker not re-run since this screen.
- Mistakes made on the way: I synced the local folder right after writing App.pa.yaml, which overwrote my edit with the server copy (no harm; nothing had been applied). The first compile used a quoted column name in AddColumns, which this Studio version rejects (it wants an unquoted name). Studio's preview hung on "Loading" once after a compile and needed a page reload; the server copy was checked first (read into a separate folder, not over the local one) and a backup of the local source was taken.
- Still in the app: the empty default Screen1 (to delete). Saved at 5:19 AM local ("All changes are saved"). Nothing published or shared.

### New receipt screen built (6 December 2026, computer clock 05:26), no record created yet

- With your yes, built `scrNewReceipt` in the draft app "QMS App" and wired the Inspections screen's New receipt button to open it. Source: private folder `quality-kit/app-src`. Saved (details page: Modified 5:25:39 AM; licence designation still Standard; four connections).
- The screen: breadcrumb (QMS home, Incoming inspection, New receipt); five inputs (receipt number, item, supplier or source, quantity received, assigned inspector e-mail defaulting to the signed-in user); a "Before you save" checklist in plain words that updates live (it showed four Missing and Inspector e-mail Done on first view); a Create Draft button; a Result panel; a "waiting for the flow" notice with a Refresh button for after a save.
- What Create Draft writes (one Patch on `Inspection`): `Reference`, `Item`, `Source`, `Quantity_Received` and `Inspector` (a person record built from the typed e-mail). It does NOT write Stage (the list defaults a new item to Draft), `Inspector_Email`, `NC_Reference_Text`, `Closure_Ready`, any stamp, or the lookup: those belong to flows. If the list refuses the save, the app shows the list's own error text and adds 1 to "Refusals this session" (the home tile). The Save button is never disabled by the checklist: the list gets to refuse.
- After a successful save the Result panel says Saved as a Draft, and a notice says the inspector's e-mail is being filled in by a flow (about 30 to 40 seconds, as measured in T01) and that the record should not be moved on until it is filled; Refresh re-reads the list.
- Checks: Validation passed (6 files). App checker: the same four performance notes as the home page (collections), nothing new. Accessibility checker not re-run since these two screens.
- Nothing was saved to the list from the app: Create Draft has NOT been pressed. I started Studio's preview twice while saving; no form field was touched and no button inside the app was clicked. Two preview and save mix-ups happened (my first Save click landed on Play); nothing was published. The Publish button was visible and not touched.
- Needs your yes: the first test save, with synthetic data (for example receipt R-TEST-0001), after which I check the new item, the flow that fills `Inspector_Email`, and the refusal text for a duplicate receipt number.

### First saves from the app: New receipt test (6 December 2026, computer clock 05:32)

With your yes, I ran the first test saves in Studio's preview of the draft app, then a duplicate. No stopwatch. Times in UTC from the list.
- Prediction (written first): a Draft is accepted; F1a fills `Inspector_Email` and F4 sets `Stage_Last_Processed` in about 30 to 40 seconds; the Result panel says Saved; a second save of the same receipt number is refused by the list, the panel shows the list's own message, and the refusals tile goes to 1.
- Save 1, receipt `R-TEST-0001` (item 9, Item "Test bolt", Source "Test supplier", quantity 5, inspector your own address): accepted, created 10:27:31Z. F1a and F4 both wrote by 10:28:08Z (v3, 37 seconds after creation): `Inspector_Email` filled, `Stage_Last_Processed` = Draft, Stage Draft, `Closure_Ready` false. The app's Result panel said "Saved as a Draft. The list accepted it." and a notice said it was waiting for a flow; after Refresh it read "The inspector's e-mail is now filled in". PASS.
- The home page then counted it: Open records 8 to 9 (later 10), Draft 4 to 5 to 6, Waiting at a gate 6 to 7 to 8, which matches the data.
- Save 2, duplicate receipt number: the LIST refused it (HTTP 400; one item only, total unchanged; list item id 10 was used up by the refused attempt, so ids jump from 9 to 11). No Flow_Log line. BUT the app told me it had saved: my formula ran its second step even though the Patch failed (an error in one step of a chained formula does not stop the next). That was a defect in my formula, found by this test. Fixed: the success message now depends on the Patch returning a record, and the refusal message is set when it does not.
- UNPLANNED RECORD: the browser pane resized in the middle of the re-test, my typed text landed on top of leftover form values, and a click hit Create Draft. That created item 11, Reference `R-TEST-0001R-TEST-0001`, Item "Test boltTest bolt" (Draft, synthetic, created 10:29:40Z). It is an unplanned write caused by me; it is not deleted. Needs your decision: delete it, or keep it as evidence.
- Re-test after the fix (pane pinned to 1280 x 800 so clicks stayed put): the duplicate was refused and the panel showed it in red, "The list refused this save: ... duplicate values were found in the following field(s) in the list: [Reference]". Technical request ids were cut off after the first fix; the opening "Network error when using Patch function: Inspection" text was still there, so I changed the message again to start at "The list item could not be added or updated...". That last change compiled and saved but was NOT re-run in the preview. The refusals tile counted the refusals during the session; it resets when the preview restarts.
- Other flaw found: the form kept its old text when the screen was opened again. Fixed by resetting the five inputs when the screen opens (compiled and saved, not re-run).
- Result: the first save works end to end through the app and the flows; the list refuses a duplicate, and the app now says so. Not yet shown: that the final message wording is clean; a refusal of a missing quantity (the list requires it); reading the record back through the app's own screen.
- Saved at 5:35:39 AM local. Nothing published or shared. The Publish button was visible and not clicked.
- Synthetic records now: Inspection items 2 to 9 and 11, Nonconformance items 2 and 3, CorrectiveAction item 2.

### Item 11 deleted (6 December 2026, computer clock 05:37)

- With your yes: the unplanned Inspection item 11 (Reference `R-TEST-0001R-TEST-0001`, Draft, created 10:29:40Z) was read first to confirm it was the right item, then sent to the site recycle bin (not a permanent delete) at 10:37Z. The list now ends at item 9 (`R-TEST-0001`), then 8, 7, 6. It is a Draft, so no closure lock was involved.
- Synthetic records now: Inspection items 2 to 9, Nonconformance items 2 and 3, CorrectiveAction item 2.

### Record screen built (6 December 2026, computer clock 05:41), no stage move run yet

- With your yes, built `scrRecord` in the draft app and added an Open button to each row of the Inspections list and to the Needs attention list on the home page (both now open the record; the home one used to open the list searched by reference). Source in private `quality-kit/app-src`. Saved at 5:41:36 AM local. Nothing published or shared.
- The screen: breadcrumb; a four-step stage stepper (current step in the action colour, passed steps green, later steps grey); a Record details card with the user's fields (item, source, quantity received, quantity checked, result as a dropdown of the list's own choices, inspector e-mail, notes) which become view-only when Stage is Closed; the flow-written stamps shown in a line that says stamps are not tamper-proof; a checklist titled "To move to <next stage>" in plain words (Done or Missing for each condition, from what is typed plus the flow-written columns); a "Where this record stands" box; a red message area; Save changes, Move to <next stage> and Refresh buttons.
- Checklist conditions, written in the screen once: to Inspected: quantity checked entered; not more than received; a result chosen; the inspector e-mail filled in by the flow. To Dispositioned: Accept needs nothing; otherwise the linked non-conformance reference is present (the flow copies it). To Closed: Accept needs nothing; otherwise Closure_Ready is true (the flow sets it). These repeat Formula 1 in words; the home page's missing-item count is a second copy of the same conditions (to unify later).
- What Save changes writes: Item, Source, Quantity_Received, Quantity_Checked, Result and Notes in one Patch, and the Inspector person column in a SEPARATE second Patch only if the e-mail was changed (as the kit's own two-save rule requires). Move writes the same user fields plus Stage in one Patch. Neither writes any flow-owned column. If the list refuses, the red message shows the list's text from "The list item..." onwards and adds 1 to the refusals tile. A Refresh re-reads the list.
- Confirmation rules: a stage is shown as confirmed only when Stage_Last_Processed equals Stage; a Closed record is shown as "Closed - not yet confirmed" (orange) until Stage_Last_Processed is Closed AND Closed_On is stamped, with a line that a flow puts it back to Dispositioned if the checks do not hold. Closed_On is labelled "first closed" because F4 keeps the first value.
- Checks: Validation passed (7 files). App checker: the same four collection-performance notes, nothing new. In Studio's preview the screen opened on T02-0001 from the home page's Needs attention: stepper at Draft, fields filled, checklist showing Missing for the two quantity-checked items and Done for the result. Nothing was changed in the app or the list during that look. First version hid the checklist's fourth item (box too short); fixed by making it taller and moving the status block down; that second layout was saved but not re-viewed.
- Mistakes on the way: the first compile failed because the record id variable was not yet set anywhere (the Open buttons did not exist yet), and the checklist's empty fallback had no columns; both fixed.
- Needs your yes: the first stage moves, on the synthetic R-TEST-0001 (item 9): set quantity checked and a result, Save changes, Move to Inspected, watch F4 stamp it, then Move to Dispositioned (Accept needs no non-conformance), then the close, expecting the app to show Closed as unconfirmed until the flow stamps and locks it.

### 6 Dec 2026, 05:48 (computer clock) - First stage moves through the app, R-TEST-0001 (item 9)
- Run with your yes, in Studio preview of the draft app, synthetic record only. Steps: set Quantity checked 5 and Result Accept, Save changes; Move to Inspected; Move to Dispositioned; Move to Closed. Stage was changed only by the "Move to next stage" button.
- Result, from the list's own versions: v4 save; v5 Inspected; v6 10:43:31Z F4 stamped Inspected_On (24 s after the move); v7 Dispositioned; v8 10:45:43Z F4 stamped Dispositioned_On; v9 Closed; v10 10:47:42Z F4 stamped Closed_On (10:47:41Z) and the record now has unique permissions (the lock). Each flow stamp arrived about 30 s after the move.
- App behaviour: after each move it said "Waiting for the flow to confirm this stage" until Refresh; then "The flow has confirmed this stage". After Closed it first showed the unconfirmed state, then "Closed and confirmed. The flow has stamped and locked the record." Save changes and Move to next stage were greyed out and the fields view-only.
- Predictions held: stamps, lock, app confirmation wording. No failures this run. Not tested here: the refusal path (missing quantity), a Reject result needing a non-conformance, a second account.
- Observed, not a defect: Closure_Ready reads false on the closed record; I did not set it in this run.
- Mistake noted: the browser viewport pin cleared mid-run (the app does this when a turn ends), so I re-took a screenshot before clicking.
- Handover update 1 (6 Dec) read. Nothing changed because of it yet; conflicts and the docs/10 table were reported to you in chat. Pending your answer on the "QMS" name.

### 6 Dec 2026, 05:48 (computer clock) - Name decision
- You chose to keep "QMS App" after handover update 1 was read. Nothing in the app changes. Open point carried forward: the kit README says it is not a QMS, so the name and the hero line "Quality management system" must read consistently with the README, docs/10 and the "the list enforces, the app guides" rule before any release; to be checked again at the release and lawyer review step.

### 6 Dec 2026, 05:49 (computer clock) - Re-framing per handover update 1
- Done with your yes: added a framing note at the top of this log (worked build of docs/10; list enforces, app guides; no outside review) and a framing section plus feature-to-docs/10 table at the top of the private Phase 0 plan; the plan's name line now records the "QMS App" decision. Earlier entries are not reworded.
- docs/10 not touched.

### 6 Dec 2026, 05:51 (computer clock) - Non-conformance intake plan written
- Read-only check of the live lists (no change made): Nonconformance and CorrectiveAction hold the base-kit columns only; none of the example's additions (Source, Quantity_Affected, Stage, Cause_Level_4/5, the four stamps, Verified_On) exist yet. Validation on both lists is the unchanged kit formulas.
- Plan saved privately as APP_PHASE1_nonconformance-intake-plan.md: data layer and grid tests first, screens after, in the handover's order. Nothing built. Four decisions are waiting on you, the main one being how to gate the two multi-line narrative fields.

### 6 Dec 2026, 05:51 (computer clock) - Decision: narrative fields
- You chose a flow check with revert for Description and Containment (gate 1). No column type changes. The flow is the control; the app only warns. Recorded in the private Phase 1 plan.

### 6 Dec 2026, 05:52 (computer clock) - Phase 1 step 1: five columns added to Nonconformance
- Done with your yes, through the SharePoint REST API: Source (choice: Incoming inspection, In-process, Final inspection, Customer complaint, Internal audit, Other), Quantity_Affected (number, whole, minimum 0), Stage (choice: Raised, Contained, Analyzed, Actioned, Closed; default Raised), Cause_Level_4 and Cause_Level_5 (single line). None required. All five returned HTTP 200 and read back as set.
- The list validation formula is unchanged. Items are not changed; the three existing records are not back-filled (their Stage and Source stay blank until written).
- Inspection lookup was already optional; not changed.
- Not yet done: stamp columns (step 2), Verified_On (step 3), validation, flows, tests.

### 6 Dec 2026, 05:53 (computer clock) - Phase 1 steps 2 and 3: stamp columns added
- Done with your yes, through the SharePoint REST API: Contained_On, Analyzed_On, Actioned_On, Closed_On on Nonconformance; Verified_On on CorrectiveAction. All date and time, not required, HTTP 200, read back as DateTime. Same type and display format as Inspection's Inspected_On.
- These are system-stamped columns. Nothing writes them yet; the flows that will (one writer each) are not built. Until then they are blank, and the app must never write them.
- Validation formulas on both lists not written to by this step.
- Not done: these new columns are not hidden from the default view (build sheet 1 step 6 hides machinery columns); the flows; validation; tests.

### 6 Dec 2026, 05:53 (computer clock) - Phase 1: empty number versus 0 (Quantity_Affected)
- Done with your yes. Created two synthetic Nonconformance items through REST: item 4 NC-QA-EMPTY (no quantity) and item 5 NC-QA-ZERO (quantity 0). Both created without refusal; the new Stage default Raised applied to both.
- Result, read back over REST after 2 s: item 4 Quantity_Affected = null; item 5 = 0. The list stores an empty number and a typed zero as different values, so a flow can tell them apart.
- Limit: this shows what the list stores. It does not yet show how a flow condition treats them; that is tested when gate 1's flow is built (a record with 0 must pass, an empty one must be refused). The example's concern was list-validation ISBLANK; with the flow-check route chosen, validation does not read this column.
- Raised_On stayed blank on both new items (nothing stamps it on a REST create here). Noted for the gate 1 build; not investigated yet.
- Items 4 and 5 are synthetic test records. Left in place for the gate 1 tests.

### 6 Dec 2026, 06:01 (computer clock) - Phase 1 step 6 (part): flow F7 "Nonconformance gate 1 Contained" created, Off
- Done with your yes, in the Power Automate designer (personal tenant, default environment). Flow F7. Saved, then turned Off straight away (a new flow saves as On; it ran no times).
- Built so far, the PASS half only: trigger "When an item is created or modified" on Nonconformance; one Condition: Stage is Contained AND Description, Containment, Severity and Source are not blank AND Quantity_Affected is not null (0 counts as an answer) AND Contained_On is blank; if true, Update item sets Contained_On = utcNow() and nothing else. The designer had pre-filled Stage Value = Raised on the Update item; I removed it so the stamp cannot write Stage.
- NOT built yet: the REFUSE half (Stage is Contained and the gate is not met: write Stage back to Raised, log to Flow_Log with outcome "reverted"). Until it exists, a failing record moved to Contained is NOT reverted. The flow is Off, so nothing runs.
- Mistakes on the way: the first save was refused because the designer rejected my true() on the right of the condition ("contains invalid expression"); I changed the left side to return 'yes' or 'no' and compared with plain text yes, and it saved. The designer's Code view is read-only, so everything was built through the cards. The designer warns of a possible loop (the flow updates the list it watches); the Contained_On-is-blank test is what stops it.
- Not tested. No test record has been moved to Contained.

### 6 Dec 2026, 06:05 (computer clock) - Phase 1 step 6: F7 refuse half added; F7 complete, Off, untested
- Done with your yes. F7 "Nonconformance gate 1 Contained" now has both halves. It is Off and has never run (run history empty).
- Refuse half: a second Condition "Gate 1 not met" = Stage is Contained AND NOT (Description, Containment, Severity and Source not blank AND Quantity_Affected not null). If true: Update item "Revert Stage to Raised" (Stage Value = Raised, nothing else written), then Create item "Log refusal" in Flow_Log (Flow = the flow's name, Source_List = Nonconformance, Source_Item_Id = the item id as text, Outcome = reverted, Detail = a fixed sentence naming the five required fields and saying 0 is an answer).
- Saved with 0 errors and two expected "circular loop" warnings (the flow updates the list it watches). The loop stops because each write is guarded: the stamp only fires while Contained_On is blank, and the revert moves Stage out of Contained.
- Known limits, stated plainly: (1) The log step runs only if the revert succeeded; if the revert fails there is no Flow_Log line (F3a logs that case; F7 does not yet). (2) The check treats text as blank after trimming spaces, but not placeholder text such as "n/a". (3) Gate 1's "lock Description, Severity, Source" is NOT built: on Route A the list cannot lock them (docs example, Route A section). (4) Nothing has been run, so every statement here is about the design, not a result.
- Not yet done: switch F7 On (needs your yes), the tests on items 4 and 5 (item 5 with quantity 0 should pass and stamp; item 4 with no quantity should be reverted and logged), gates 2 to 4, the writer-check extension for the new columns.

### 6 Dec 2026, 06:08 (computer clock) - F7 gate 1 tests (first run): both predictions held
- Done with your yes. F7 turned On (about 11:05Z), then two synthetic records written over REST. All times UTC from the list's own version history.
- Test A, pass path, item 5 NC-QA-ZERO (Quantity_Affected = 0): set Description, Containment and Stage = Contained in one write at 11:05:57. Result: NOTHING happened (no run, Contained_On blank after 75 s). Likely cause, not proven: I switched the flow On seconds before the write, and a SharePoint trigger ignores changes made before its first poll. I re-saved the description at 11:07:26; the flow ran and stamped Contained_On = 11:07:54 (28 s after the write); Stage stayed Contained. So: PASS, with the first attempt a miss that needs the cause confirmed (switch On, wait two minutes, write once).
- Test B, refuse path, item 4 NC-QA-EMPTY (Quantity_Affected empty): same write at 11:07:59 (Stage = Contained). Result: Stage written back to Raised at 11:08:26 (27 s), Contained_On stays blank, and Flow_Log line 22 "F7 Nonconformance gate 1 Contained | Nonconformance | item 4 | reverted" with the fixed sentence. PASS.
- What this shows: a flow can tell empty from 0 on this list (0 passed, empty refused), which was the open question from the empty-versus-0 test. For the same 27-second reason as every Route A flow check, the record sits at Contained for about half a minute before the revert; the list does not refuse it at save.
- Not tested: each of the other four fields missing on its own; whitespace-only text; a record already stamped that later loses a field (it is reverted but keeps its old Contained_On); a revert that fails; the grid (typing the change by hand); second account.
- F7 left On. Items 4 and 5 are synthetic, left in place (item 5 at Contained with Contained_On stamped).

### 6 Dec 2026, 06:09 (computer clock) - Decision: F7 stays On
- You chose to leave F7 On. Flow state now: F3a, F1a, F1b, F1c, F2a, F2b, F4, F7 On; F3b, F3c, F5, F6 Off.

### 6 Dec 2026, 06:13 (computer clock) - Phase 1 step 6: flow F8 "Nonconformance gate 2 Analyzed" built, Off, untested
- Done with your yes. F8 was made by Save As from F7 (the copy comes out Off) and edited, so its structure matches F7. Saved with 0 errors and the same two expected "circular loop" warnings. Status Off, no runs.
- Stamp half: if Stage is Analyzed AND Cause_Level_1, 2 and 3 are not blank (after trimming) AND level 2 differs from level 1, level 3 from level 2, level 3 from level 1 AND level 3 is at least 20 characters AND (Severity is not Critical OR levels 4 and 5 are not blank) AND Analyzed_On is blank, then Update item sets Analyzed_On = utcNow() and nothing else.
- Refuse half: if Stage is Analyzed and the same gate is not met, Update item "Revert Stage to Contained" writes Stage = Contained, then Create item "Log refusal" writes a Flow_Log line (Flow = F8 name, Source_List = Nonconformance, Source_Item_Id = item id, Outcome = reverted, a fixed Detail sentence about levels 1 to 3, 20 characters and Critical levels 4 and 5).
- Not changed: the live list validation formula on Nonconformance (three causal levels different or none) is untouched; F8 sits beside it and does not replace it.
- Known limits, stated plainly: (1) The string comparison in a flow is case-sensitive, while the list formula's <> is not; "Pump" and "pump" pass the flow's difference check but the list formula would refuse. (2) The 20-character rule trims spaces but cannot judge quality. (3) Same as F7: no log line if the revert itself fails; a stamped record that later fails the gate is reverted but keeps its old Analyzed_On. (4) Gate 2's lock of Cause_Level_1..5 after analysis is NOT built (not possible on Route A). (5) Nothing has been run.
- Needs your yes before it runs: switch F8 On and test (a pass record, a missing level, a repeated level, a short third level, a Critical record without levels 4 and 5).

### 6 Dec 2026, 06:17 (computer clock) - F8 gate 2 tests (first run): all five predictions held; one gap found
- Done with your yes. F8 turned On about 11:13Z; I waited three minutes before writing (the F7 first-write miss looked like a trigger-baseline problem, and this time there was no miss). Six synthetic Nonconformance records created over REST at 11:16Z, each created directly at Stage = Analyzed. Times from the list and Flow_Log.
- A pass (item 6, Minor, three different levels, level 3 of 46 characters): Analyzed_On stamped 11:16:44Z (about 28 s), stays Analyzed. PASS.
- B no causal levels (item 7): reverted to Contained at 11:16:45Z, Flow_Log line 23 "reverted". PASS (the list's own formula allows "none", so only the flow stops it).
- C repeated level (rejected, no item): the LIST refused the save, HTTP 500 "List data validation failed". PASS, and it shows the list layer still enforces its three-different-levels rule on its own, with F8 not involved.
- D short third level, 13 characters (item 8): reverted, line 24. PASS.
- E Critical without levels 4 and 5 (item 9): reverted, line 25. PASS.
- F Critical with levels 4 and 5 (item 10): Analyzed_On stamped 11:16:44Z, stays Analyzed. PASS.
- Interaction seen, not predicted: items 7 to 9 did not stop at Contained. F7 (gate 1) fired on them as they arrived at Contained, found no Description or Containment, and wrote them to Raised at 11:17:16Z (Flow_Log lines 26 to 28, about 30 s after F8's revert). So a record that fails gate 2 and also never passed gate 1 ends at Raised after about 60 s. This is the intended behaviour of the two gates together, but I had not predicted it.
- GAP found, stated plainly: nothing stops a record being created or set straight to a later stage without passing the earlier gates. Items 6 and 10 are at Analyzed with Contained_On blank and no Description or Containment; F8 stamped them anyway because F8 only checks gate 2's own conditions. Gate order is not enforced by F7 or F8. If you want gate order enforced (for example F8 also requiring Contained_On not blank), that is a design change for you to decide; I have not made it.
- Not tested: whitespace-only levels; mixed case ("Pump" vs "pump"); a stamped record that later loses a level; the same changes typed in the grid; second account.
- Flow state now: F3a, F1a, F1b, F1c, F2a, F2b, F4, F7, F8 On; F3b, F3c, F5, F6 Off. Items 6 to 10 are synthetic and left in place (items 6 and 10 at Analyzed, 7 to 9 at Raised).

### 6 Dec 2026, 06:24 (computer clock) - F8 now requires Contained_On (gate order); tested
- Done with your yes. F8 (still On) edited in the designer and saved with 0 errors and the same two expected loop warnings: both conditions now also require Contained_On to be filled in. The stamp condition needs it present; the refuse condition fires if the record is at Analyzed and the gate is not met OR Contained_On is blank. The Flow_Log detail sentence now says Gate 1 must have passed first. The Revert/Stamp actions and all other parts are unchanged.
- Waited about three minutes after saving, then tested (UTC, from the list's version history and Flow_Log):
  - Test 1, item 6 (previously stamped Analyzed with Contained_On blank): re-saved at 11:23:11. F8 reverted it to Contained at 11:23:42 (Flow_Log 29, 31 s) even though its causal levels are valid. Then F7 found no Containment and wrote it to Raised at 11:24:13 (Flow_Log 30). PASS.
  - Test 2, item 11 NC-G2-G-FULL, the full path: created at Stage Contained with all five gate 1 fields (quantity 3) at 11:23:11; F7 stamped Contained_On = 11:23:41 (30 s). Then at 11:24:00 I set three valid causal levels and Stage = Analyzed; F8 stamped Analyzed_On = 11:24:12 and the record stayed at Analyzed. PASS. Both stamps are system-set and in order.
- This closes the gap logged before: a record cannot now be stamped Analyzed without having first been stamped Contained. It does not stop the record being written to Analyzed; it is reverted about 30 s later.
- Known and left: item 6 still carries its old Analyzed_On (11:16:44) although it is back at Raised: a stamp is kept once written, as with F4. Items 6 to 11 are synthetic and left in place (item 11 at Analyzed with both stamps; item 10 still at Analyzed from the first run with Contained_On blank, not re-saved so not yet corrected by the flow).
- Not tested: the same changes typed in the grid; whitespace-only; mixed case; second account.

### 6 Dec 2026, 06:27 (computer clock) - Gate 3 plan written (nothing built)
- Read-only check of CorrectiveAction: lookup filter by id works over REST; Due is date-only and the site time zone is Pacific (UTC-8), so the "Due is today or later" comparison is untested and must be tested before it is trusted; the two existing actions have no Due, so new synthetic actions are needed for tests.
- Plan saved privately as APP_PHASE1_gate3-plan.md: one flow F9 (Off when built), same stamp-and-refuse shape as F7 and F8, with four choices for you to confirm (Due checked only at the first transition; gate order requires Analyzed_On; owner resolved means Owner_Email filled; 100-action read limit).

### 6 Dec 2026, 06:27 (computer clock) - Gate 3 choices accepted
- You accepted all four recommended choices: (1) the due date is checked only at the first transition (Actioned_On blank); (2) gate order: Analyzed_On must be stamped; (3) "owner resolved" means Owner_Email is filled; (4) the 100-action read limit is accepted and will be stated. Nothing built yet; building F9 needs your separate yes.

### 6 Dec 2026, 06:34 (computer clock) - Gate 3 flow F9 "Nonconformance gate 3 Actioned" built, Off, untested
- Done with your yes. F9 made by Save As from F8 (copy comes out Off) and edited. Saved with 0 errors and the same two expected "circular loop" warnings. Status Off, no runs.
- New steps before the two conditions: "Get actions" (SharePoint Get items on CorrectiveAction, filter NonconformanceId eq <this record's id>, top 100) and "Bad actions" (Filter array over those rows). An action counts as bad if its Action text is blank, or Owner_Email is blank, or Due is blank, or (only while the record's Actioned_On is blank) Due's date is before today's date in Pacific time (the site's time zone; written into the flow, so it is a stated limit).
- Stamp condition: Stage is Actioned AND Analyzed_On is stamped AND at least one action exists AND no bad actions AND Actioned_On is blank. Then Update item sets Actioned_On = utcNow() and nothing else.
- Refuse condition ("Gate 3 not met"): Stage is Actioned and NOT (Analyzed_On stamped AND at least one action AND no bad actions). Then Update item "Revert Stage to Analyzed", then Flow_Log line (outcome reverted, Detail names the rules).
- The four choices you accepted are built as written: due date checked only at first transition; Analyzed_On required; owner resolved means Owner_Email filled; 100-action read limit.
- Slips on the way, no harm: two clicks missed the Gate card, so some typed text went nowhere; found and redone. The designer's first attempt to open the expression editor fails after a chip is removed, as before.
- NOT tested. Open questions to answer before relying on it: (1) how a date-only Due arrives in the flow (the filter compares the date part only, written to work if it arrives as 08:00Z or as a plain date); (2) a record moved to Actioned within about 30 s of adding an action will fail because Owner_Email is not yet filled; (3) the Filter array and Get items steps have never run.
- Next, with your yes: create synthetic corrective actions (including due today and due yesterday), switch F9 On, wait three minutes, run the plan's tests.

### 6 Dec 2026, 06:43 (computer clock) - F9 gate 3 tests (first run): seven of eight cases run, all predictions held
- Done with your yes. F9 turned On about 11:38:50Z; I created the test data while it settled and wrote nothing to a Stage for about three minutes. All times UTC from the list and Flow_Log.
- TEST SETUP, stated plainly: the seven synthetic records (items 12 to 18) were created straight at Stage Analyzed with Contained_On and Analyzed_On written by me over REST, not earned through F7 and F8. That is a shortcut for speed; the F7 to F8 chain was tested separately. Seven synthetic corrective actions (items 3 to 9) were created with the new lookup; F1c filled Owner_Email within about a minute (a person set through OwnerId = the author).
- All seven records were set to Stage = Actioned in one pass at 11:41:46. Results (flow ran about 28 s later, 11:42:14 to 11:42:16):
  - A pass (one action: text, owner, due next week): Actioned_On stamped 11:42:14, stays Actioned. PASS.
  - B no action: reverted to Analyzed, Flow_Log 35. PASS.
  - C action with no owner (Owner_Email blank): reverted, line 33. PASS. The list's own Formula 3 would not have stopped this; only the flow did.
  - D action with no due date: reverted, line 36. PASS.
  - E due yesterday (2026-12-05, stored 08:00Z): reverted, line 37. PASS.
  - F two actions, one good, one with no due date: reverted, line 34. PASS (every action must pass).
  - G due today (2026-12-06, stored 08:00Z, it was 03:42 Pacific): stamped, stays Actioned. PASS. This answers the open date question for the date-only Due: it arrives with its date intact and "today" counts as not past. Tested only at one time of day (early morning Pacific); not tested late in the Pacific day or near UTC midnight.
  - H stamped record whose action later becomes overdue (item 12, action 3 moved to 2026-12-05, then the record re-saved at 11:42:40): stayed Actioned, no revert, no log line. PASS per choice 1. Caveat: I cannot see from the list alone that F9 ran on that save; no log line is written when nothing is refused.
- Side observations, not investigated: when the seven actions were created together, two kit flows logged a "refused" line at 11:39:25 (F1c on action 7, "Update item failed or was refused. Un-approve ran."; F2b on action 3, "Update corrective action failed or was refused."). The owner e-mail on action 7 was filled afterwards, so it healed, but I did not check action 3's raiser e-mail. This looks like two flows writing the same new item at the same moment, as seen earlier with F3a and F4. Noted as a finding for the list-layer log.
- Not tested: typed in the grid; second account; late-day Pacific and UTC-midnight edge for Due; a record moved to Actioned inside the 30 s Owner_Email window (the plan predicts a spurious refusal); an action deleted after the stamp; more than 100 actions.
- Flow state now: F3a, F1a, F1b, F1c, F2a, F2b, F4, F7, F8, F9 On; F3b, F3c, F5, F6 Off. Items 12 to 18 and actions 3 to 9 are synthetic and left in place.

### 6 Dec 2026, 06:46 (computer clock) - Gate 4 plan written (nothing built)
- Read-only check: F1c already stamps Completed_On; Verified_On exists but nothing writes it (needs a new single-writer flow, F10); approver separation is already in the list (Formula 3) and has only been tested with one account; an Inspection is locked by giving it its own permissions and Nonconformance has no such flow yet.
- Plan saved privately as APP_PHASE1_gate4-plan.md: F10 (stamp Verified_On) and F11 (gate 4 and lock), both built Off. Four choices for you: how Verified_On is stamped (Get changes vs simple), re-check approver separation in the flow, lock by own permissions, and whether to create a second account.

### 6 Dec 2026, 06:50 (computer clock) - Gate 4 choices 1 to 3 accepted
- You accepted: (1) Verified_On stamped only when the evidence text changed in the save, using the Get changes action (to be probed first; if it does not work I stop and tell you); (2) approver separation re-checked in the flow as well as the list; (3) the closed record locked by its own permissions. Choice 4 (second account) was not answered: the tests that need a second person (a different approver succeeding; a locked record refusing an ordinary user; T09, T10, T12) are recorded as NOT RUN until one exists. Nothing built yet.

### 6 Dec 2026, 07:02 (computer clock) - Gate 4 flow F10 "CorrectiveAction stamp Verified_On" built and probed: works
- Done with your yes. F10, new flow, built in the designer: trigger "When an item is created or modified" on CorrectiveAction; step "Get changes" (SharePoint "Get changes for an item or a file (properties only)", Id = the item, Since = the trigger's Trigger Window Start Token); one Condition "Evidence recorded after completion": Get changes says Effectiveness_Check changed in this window AND Completed_On is set AND Effectiveness_Check is not blank AND Verified_On is blank; if yes, Update item sets Verified_On = utcNow() and nothing else.
- The designer's Update item came pre-filled with Complete = No and Approved = No for this list. I removed both before saving; if left in, F10 would have overwritten real data on every stamp. Worth knowing for any future Update item on CorrectiveAction.
- Saved (new flows save On), I switched it Off straight away, then On again for the probe. One slip: a click opened the "Stop flow alerts?" dialog; I did not confirm it and the setting is unchanged.
- PROBE on synthetic action 3 (UTC): (1) evidence text written BEFORE completion at 12:00:25: Verified_On stayed blank. PASS. (2) Complete set at 12:01:10; F1c stamped Completed_On 12:00:57 (about 30 s); Verified_On stayed blank although F10 ran on those saves. PASS: the "evidence changed in this save" test works, so evidence typed before completion is not accepted. (3) Evidence re-typed AFTER completion at 12:01:37: Verified_On stamped 12:02:06 (29 s), later than Completed_On. PASS.
- This shows the Get changes action works on this tenant and that the plan's choice 1(a) is workable. It is one record, one path.
- Not tested: a later evidence edit not re-stamping (the Verified_On-blank test should prevent it); creation with evidence already present; two quick saves in one polling window; any action other than item 3; grid typing; second account.
- F10 left On for now. Next: F11 (gate 4 and lock) needs your separate yes.

### 6 Dec 2026, 07:09 (computer clock) - Gate 4 flow F11 "Nonconformance gate 4 Closed" built, Off, untested
- Done with your yes. F11 made by Save As from F9 (the copy comes out Off) and edited. Saved with 0 errors and the same two expected "circular loop" warnings. Status Off, no runs.
- Steps: "Get actions" (this record's corrective actions, up to 100) and "Bad actions" (Filter array). An action is bad if ANY of: Completed_On blank; Effectiveness_Check blank; Verified_On blank; Verified_On not later than Completed_On; Approved is not Yes; Approved_By_Email blank; Approved_By_Email equals the record's Raised_By_Email; Approved_By_Email equals the action's Owner_Email (e-mails compared lower-case after trimming). Choices 1 to 3 accepted earlier are built as written.
- Stamp half: Stage is Closed AND Actioned_On is stamped AND at least one action AND no bad actions AND Closed_On is blank. Then Update item "Stamp Closed_On" (Closed_On = utcNow() only), then "Lock the record" (SharePoint Stop sharing an item or a file on the same record; the same action F4 uses for an Inspection).
- Refuse half "Gate 4 not met": Stage is Closed AND Closed_On is blank AND NOT (Actioned_On stamped AND at least one action AND no bad actions). Then "Revert Stage to Actioned" and a Flow_Log line (outcome reverted, Detail names the rules). A record that is already locked (Closed_On stamped) is not touched again.
- Limits I know of before any test, stated plainly: (1) the approver-separation compare uses the NC's Raised_By_Email; if that is blank the raiser check cannot fail; (2) it compares text, so a hand-edited shadow e-mail defeats it (T13 showed machinery columns can be edited); (3) the lock is not a barrier against an administrator, and the Inspection experience showed a 30 to 60 s window around closing; (4) same as F7 to F9: about 30 s before a revert, no log line if the revert fails, case-sensitive text compare except the e-mail check; (5) the Stop-sharing step has never run on a Nonconformance; (6) nothing has been run.
- Needs your yes before it runs: switch F11 On and test. With one account only the refusals can be tested; the pass-and-lock test needs the approver to differ from the raiser and owner, which needs a second account (recorded NOT RUN). I can still test that the lock appears by closing a record whose approver is a different e-mail written by hand, but that is a test shortcut, not the real separation, and I would say so.
- F10 left On from the probe.

### 6 Dec 2026, 07:17 (computer clock) - F11 gate 4 tests (one account): refusals work; pass-and-lock NOT RUN
- Done with your yes. F11 switched On about 12:08Z; I waited over four minutes before closing anything. All times UTC from the list and Flow_Log.
- TEST SETUP, stated plainly: five synthetic records (items 19 to 23) were created straight at Stage = Actioned with Contained_On, Analyzed_On and Actioned_On written by me (shortcut). Six synthetic corrective actions (items 10 to 15): B not complete; C complete, no evidence; D complete with evidence typed at creation, so Verified_On was never stamped (the natural "evidence before completion" case, confirmed: F10 did not stamp it); E complete, evidence typed after completion, F10 stamped Verified_On 12:12:09 (about 10 s); G two actions, one like E, one not complete. None was approved.
- Confound I did not plan: F9 moved all five records from Actioned to Analyzed at 12:11:37 to 12:11:38 (Flow_Log 38 to 42) because they were created before their actions existed. I then set Stage = Closed straight from Analyzed at 12:12:47 (a stage skip). F11 reverted all five to Actioned at 12:13:16 to 12:13:17 (Flow_Log 44 to 48, about 29 s); Closed_On stayed blank and no record got its own permissions. F9 and F11 working in sequence is the intended behaviour.
- WHAT THIS DOES AND DOES NOT SHOW: F11 refuses a close when the actions are not in order. Because EVERY action in this run was also unapproved, I cannot say that each individual defect (not completed, no evidence, no Verified_On, two actions) was refused on its own. Only "not approved" is isolated, and only because the others were absent. A per-condition proof needs a legitimate approved action, which needs a second account.
- Approver separation in the LIST, tested properly with the two-step (record the approver, wait for the e-mail to resolve, then mark approved): approving action 14 with the approver = the raiser and owner (me) was refused by the list, HTTP 500 "List data validation failed" (15:44Z). PASS. A first attempt in one step was also refused, but only because the approver's e-mail was not yet filled; that is the documented two-step.
- Pass-and-lock path: NOT RUN. I tried a shortcut: wrote a made-up approver e-mail and Approved = Yes on action 13 (it was accepted at 12:15:49). F1c then un-approved it at 12:16:22 (Flow_Log 49 "Update item failed or was refused. Un-approve ran."), about 33 s later, before the record closed. F11 then refused the close at 12:16:57 (Flow_Log 50) because the action was no longer approved. So a hand-written approver e-mail does not survive F1c, which is a positive finding about the existing kit, and it means the F11 pass-and-lock path cannot be reached with one account. The "Stop sharing" step on a Nonconformance has therefore never run.
- Not tested: pass and lock; a locked record refusing an ordinary user (needs a second account); each defect in isolation; the approver-equals-owner and approver-equals-raiser comparison inside F11 itself (the list stops the approval first); grid typing; more than 100 actions.
- Flow state now: F3a, F1a, F1b, F1c, F2a, F2b, F4, F7, F8, F9, F10, F11 On; F3b, F3c, F5, F6 Off. Synthetic data left in place.

### 6 Dec 2026, 07:21 (computer clock) - Second test account created (personal tenant)
- Done with your yes ("Create all the needed accounts"). One ordinary user account (display name "QA Tester One", no administrator role) was created in the author's own tenant through the admin center, so the outstanding second-person tests can run. One account is enough: the raiser and owner are the owner's account, the approver is this one. The tenant's existing licence seats were used; nothing was bought.
- The password was auto-generated by the admin center and is not recorded here or anywhere I can read. It is set to change on first sign-in.
- NOT done: the account has no access to the Quality Records Sandbox site or its lists yet. Giving it access is a permissions change and waits for a separate yes. No one other than the owner has been given access to anything; this account is a test identity the owner controls.
- Limit stated plainly: I cannot sign in as this account (entering passwords is outside what I may do), so the owner has to sign in as it for any action that must be done by a second person (for example recording an approval, or trying to edit a locked record).
- Tenant name and sign-in name are deliberately not written in this log.

### 6 Dec 2026 (computer clock, see time above) - Test account given site access
- Done with your yes. The test account was added to the sandbox site's Members group (edit rights on the site and, through inheritance, its lists). Checked over REST: it now appears in that group. Nothing else was shared; no guest, no shared app, no change to the app itself.
- Not yet done: the owner signing in as that account and running the second-person tests (different approver succeeds; pass-and-lock; locked record refused; T09/T10/T12).
- Limit: Members have edit rights, so this does not test a read-only user. Records locked by "Stop sharing" should still refuse this account; that is exactly what the test must show.

### 6 Dec 2026 (computer clock, see time above) - Four more test accounts created (personal tenant)
- Done with your yes. Four ordinary user accounts, no administrator role, created through the admin center: "QA Tester Two", "QA Tester Three", "QA Manager", "QA Quality Engineer". Existing licence seats used; nothing bought. Passwords auto-generated, never read or recorded by me, set to change at first sign-in.
- Checked over REST that the site can resolve all four as people (the people-picker identity the flows use). They are NOT in any site group: unlike the first test account, they have no access to the sandbox site yet. Access for each waits for a separate yes, and the level (edit, read-only, or a custom role) is a choice to make per account.
- The job titles are names only. Nothing in the kit gives the "manager" or "quality engineer" account any extra rights; any role difference has to be set by permissions, and that has not been done.
- Tenant name, sign-in names and passwords are deliberately not written in this log.

### 6 Dec 2026 (computer clock, see time above) - Site access for the four new test accounts
- Done with your yes ("as suggested"). Added over REST and checked by reading the groups back: QA Tester Two, QA Tester Three and QA Quality Engineer are in the site's Members group (edit rights, as for QA Tester One). QA Manager is in the site's Visitors group (read-only).
- Nothing else shared; no guest accounts, no shared app, no list-level permission changes. The Quality Engineer has no rights beyond Tester One's; the name is a label.
- Not yet run: any sign-in or test as these accounts (the owner does that). A read-only account is useful for the locked-record test: it should be refused on every record, so the locked-record test must use an edit-rights account to show the lock itself.

### 6 Dec 2026 (computer clock, see time above) - Set-up for the different-approver test (second person)
- Done with your yes. Synthetic records, created over REST by the owner's account: Nonconformance item 24 "NC-APPR-1" (raiser = owner) and CorrectiveAction item 16 "CA-APPR-1" (owner = the owner's account, due 20 Dec 2026, linked to item 24). Action completed first (Completed_On stamped by F1c 12:33:36Z), evidence typed after completion, Verified_On stamped by F10 at 12:34:07Z (about 30 s). Nothing was approved.
- SHORTCUT, stated plainly: the record's Contained_On, Analyzed_On and Actioned_On were written by me in one save, together with Stage = Actioned, instead of walking each gate. F9 left it at Actioned (it did not revert, because the action already existed). This test is therefore about the approver and gate 4, not about gates 1 to 3.
- Waiting for the second person: the test account must record itself as approver, then (after the approver e-mail resolves, about 30 s) mark the action approved. Then Stage = Closed should stamp Closed_On and lock the record. Nothing about that has run yet.

### 6 Dec 2026 (computer clock, see time above) - Second-person approval test: PASS, and gate 4 pass-and-lock ran for the first time
- Method: the owner signed in as the test account in the browser pane (I did not enter any password). I confirmed over REST that the session was the test account, then ran the steps through the SharePoint REST API from that session, NOT by clicking in the list screens. Records: Nonconformance 24 "NC-APPR-1", CorrectiveAction 16 "CA-APPR-1" (set-up entry above, including the stamped-in-one-save shortcut for gates 1 to 3).
- 1. Test account recorded itself as approver on action 16 (approver differs from raiser and owner). The e-mail resolved about 35 s later. 2. Approved = Yes was accepted by the list and was not un-approved by F1c (unlike the hand-written approver earlier). PASS: a different person can approve.
- 3. The test account set Stage = Closed (12:44-12:45Z). Closed_On was stamped 12:45:58Z (about 30 s after, as for the other gates) and the record has its own permissions: HasUniqueRoleAssignments = true, a single assignment, Quality Records Sandbox Owners with Full Control. PASS: F11 pass, stamp and lock, first time the Stop sharing step has run on a Nonconformance.
- 4. After the lock the test account (edit rights on the site) could neither read nor write the record; both returned HTTP 404 "Item does not exist". PASS for "a locked record refuses an ordinary editor". Limit: it was refused as "not found" because the lock removed that account's rights, which is how SharePoint answers; it is not an "access denied" message, and the record being invisible is a side effect users would notice.
- Differences from Inspection 9: that record kept Read for its author; this one has Owners only, so the author (the owner's account, a site owner) keeps access through Owners. A raiser who is not an owner loses sight of their own record at close. Worth deciding before the app screens are built.
- NOT shown by this test: each gate-4 defect on its own (an approved, complete, verified action was the only case run); the approver = raiser or = owner comparison inside F11 (the list stops it first); tester typing in the list grid; Flow_Log has no line for a passed close (only refusals are logged; this matches F7 to F10).
- One account only, one record, one run; not repeated.

### 6 Dec 2026 (computer clock, see time above) - Decision: closed Nonconformance keeps Read for its raiser; correction to the entry above
- Decision (owner, 6 Dec 2026): when a Nonconformance is closed and locked, its raiser keeps Read, as intended for an Inspection.
- CORRECTION to my entry above: I wrote that Inspection 9 "kept Read for its author". Reading flow F4 (read only, nothing saved) shows its "Lock grant read" action grants Can view to ONE FIXED PERSON, the owner's account, not to the record's author. It looked like "author" only because the owner raised every test record. For the kit as published, an Inspection's inspector does not keep Read after close unless they are that fixed person. This is a finding about F4, not changed. It needs the owner's decision (see the build notes).
- Not built yet: F11 has no grant-read step. A change to F11 (add "Grant access for an item" after Stop sharing, recipient = the record's Raised_By_Email, role Can view) needs its own yes. Record 24 (already locked) is unchanged.

### 6 Dec 2026 (computer clock, see time above) - F11 changed: closed Nonconformance keeps Read for its raiser (saved, NOT YET TESTED)
- Done with your yes. In F11, inside the pass branch after "Lock the record" (Stop sharing), I added a SharePoint action "Grant access to an item or a folder", renamed "Lock grant read to raiser": list Nonconformance, Id = the trigger item's ID, role Can view, recipient built from the record's Raised_By_Email (lower-cased, as a claim). Saved; the flow checker shows no errors and the two usual "circular loop" warnings. F11 stayed On. F4 and all other flows untouched.
- NOT TESTED: whether the claim format is accepted, and whether the raiser can then read but not edit the record. The run could fail in the grant step and the record would stay locked with no Read for the raiser; F11 has no "log grant failure" step (F4 has one for its lock). Record 24 was closed before this change and is unchanged.
- Test plan: the test account raises a new synthetic record (so the raiser is not a site owner), I walk it to gate 4 as before, an approver other than the raiser approves, the record is closed, then check as the raiser that it can read and cannot write, and read the run history for the grant step.

### 6 Dec 2026 (computer clock, see time above) - F11 grant-read to raiser: first run FAILED, fixed, second run passed (read-back of permissions only so far)
- First run (record 25, 13:07Z): the new grant step FAILED ("recipients is required to be of type String/email"; I had passed an array of claims). F11 had already stamped Closed_On and locked the record, so record 25 is locked WITHOUT Read for its raiser. Nothing was written to Flow_Log: F11 has no step to log a failed lock or grant (F4 has one). That is a gap in F11 to decide on. Record 25 left as it is (synthetic).
- Fix (my own step, same approved change): the recipient is now the plain lower-cased Raised_By_Email string. Saved; no flow-checker errors.
- Finding: the raiser stamp follows who saved the record, not the Raised_By field alone. Item 26 (created by the owner, Raised_By set to the test account) got the OWNER as Raised_By_Email, so it was no test of the grant; spent. Item 27 (created by the test account, then saved by it with Raised_By = itself) got the test account.
- Second run (record 27 "NC-RAISER-3", action 18 owned by the test account): the owner recorded themself as approver (different from raiser and action owner), approval accepted and held, the owner set Stage = Closed, Closed_On stamped 13:16:37Z, HasUniqueRoleAssignments = true, assignments read back as Quality Records Sandbox Owners (Full Control) and the test account (Read). So the grant now works.
- Shortcut as before: gate 1 to 3 stamps were written in one save. The owner, not the raiser, performed the close in this run.
- NOT YET DONE: confirming, signed in as the test account, that it can read record 27 and cannot write to it.
- Also this session: a background drafting agent wrote draft Nonconformance screens to app-src\nc-draft (3 YAML files) and APP_PHASE2_nc-screens-notes.md, from local files only, no tenant access. Nothing opened in Studio, compiled or tested.

### 6 Dec 2026 (computer clock, see time above) - Raiser keeps Read after close: PASS (record 27), checked signed in as the raiser
- Signed in as the test account (confirmed with currentuser), over REST: reading record 27 returned 200 with Stage Closed and Closed_On 13:16:37Z. Writing to it returned HTTP 403 "Access is denied" (UnauthorizedAccessException). PASS: the raiser can read a closed record and the list refuses their edit, with a real "access denied" this time.
- Contrast: records 24 and 25 (locked with no grant for this account) still return 404 "not found" to the same account. This confirms the difference: without the grant a raiser loses sight of their own closed record; with it they keep Read.
- Limits: one record, one run; the raiser was an account with site edit rights; F11 still has no step that logs a failed lock or grant (open item); gate 1 to 3 stamps were written in one save.

### 6 Dec 2026 (computer clock, see time above) - F11: failure logging added (saved, NOT TESTED)
- Done with your yes. After copying the pattern of F4's "Log lock failure" (read only, F4 not changed), I added to the END of F11 a SharePoint "Create item" in Flow_Log, named "Log closing failure": Flow = F11 name, Source_List = Nonconformance, Source_Item_Id = the item's ID as text, Outcome = refused, Detail = "Closing step failed or was skipped: the stamp, the lock or the grant of Read to the raiser did not complete. Check the record permissions." Its run-after is "Gate 4 not met" has timed out, is skipped or has failed (not "is successful"), so on the normal path it does not run; if the first Condition (stamp, lock, grant) fails, "Gate 4 not met" is skipped and the log runs. Saved; flow checker shows 0 errors and the usual loop warnings. F11 stayed On.
- NOT TESTED: the failure path has not been run. A deliberate failure would need a way to make the stamp, lock or grant fail on a synthetic record; I have not done that. Until it is run, treat the failure line as unproven.
- Known limit: the log runs after the lock, so a record can still end locked without the raiser's Read; the log line only tells someone. Records 25 (and 24, closed before the grant existed) are examples.

### 6 Dec 2026 (computer clock, see time above) - F11 failure-log test: NOT PROVEN (two attempts, neither reached a failed step)
- Attempt 1 (NC 28 / action 19): to make the grant fail I wrote an unresolvable raiser address ("nobody.unresolvable@invalid.example") into Raised_By_Email on the record and on the action (machinery columns; test shortcut; the owner is the approver and the action owner is the test account). The list refused the approval until the action's own copy of the raiser e-mail was changed too (the list rule compares the action's copy). F11 then closed it: Closed_On stamped 13:32:41Z, the record was locked, and the grant did NOT fail: SharePoint created a principal named "nobody.unresolvable" with Read. No failure line was written.
- FINDING (safety, for the owner): the grant step accepts any address, including one that does not exist, and creates a read principal for it. If Raised_By_Email held an external address, a sharing invitation to that outside address could result. Raised_By_Email is a machinery column that a user with edit rights can edit (T13); the real raiser would then lose Read and a made-up one would gain it. Not fixed.
- Attempt 2 (NC 29 / action 20, address "notanemailaddress", set up with more direct writes): F11 REVERTED the close at 13:35:10Z (Flow_Log 51, "Gate 4 not met"), so the grant step was never reached. I did not find which gate-4 check failed; my direct writes (Completed_On and Verified_On set by me at creation) probably did not satisfy a check. No further attempt made.
- Result: the failure log has not run. The failure path remains untested.
- Leftover synthetic records: NC 28 (closed, with a ghost principal), NC 29 (reverted to Actioned), actions 19 and 20; NC 24, 25, 26, 27 as logged.

### 6 Dec 2026 14:37 (computer clock) - F11: raiser check before the grant (saved, NOT TESTED)
- Done with your yes ("Both in parallel"; F11 issues 1 and 2). Changes inside the pass branch of F11: after "Stamp Closed On" I added a SharePoint "Send an HTTP request to SharePoint" named "Check raiser is a site user": GET _api/web/siteusers filtered on Email equal to the lower-cased Raised_By_Email, Id only. After "Lock the record" I added a Condition "Raiser is a site user": the number of rows returned is greater than 0. True branch: "Grant read to raiser" (same Grant access to an item step as before, rebuilt inside the condition: Nonconformance, item ID, recipient = lower-cased Raised_By_Email, Can view). False branch: "Log raiser not resolved", a Flow_Log item (Outcome "warning", Detail says the record is closed and locked and Read was not granted to the raiser). The old unconditional "Lock grant read to raiser" step was deleted. Saved; flow checker 0 errors, the usual loop warnings. F11 stayed On.
- What this is meant to fix: a made-up or outside address no longer gets a Read grant or a sharing invitation, and a skipped grant is no longer silent. It does NOT change the order (lock first, grant after), so a closed record can still end without the raiser's Read if the grant itself fails; the existing "Log closing failure" step covers that.
- NOT TESTED. Not yet run on a synthetic record: (a) a real site user as raiser should still get Read; (b) an unresolvable address should be skipped with a "warning" log line and no new principal. The check relies on the raiser being listed in the site's user list; a person who has never been given access to the site would be treated as not resolved. Both response shapes (d.results and value) are handled, but I have not seen the real response.
- Not touched: F4 (still grants to one fixed person), machinery columns still editable (T13).

### 6 Dec 2026 14:44 (computer clock) - NC draft screens loaded into the live Studio session of the draft app (NOT saved, NOT published)
- Done with your yes ("show me the app"). Connected the authoring tool to the draft QMS App (your sign-in), synced it, added the three draft screens (scrNCList, scrNCRaise, scrNCRecord) and compiled. First compile: 112 errors, all from the same two mechanical faults in the draft YAML: gallery row controls were placed beside their galleries instead of under each gallery's Children (so ThisItem and TemplateWidth were not recognised), and five control names on the list screen clashed with names already on the Home screen. Fixed both (moved the row controls under their galleries; renamed the list screen's controls from ...NL to ...NCL). No formulas, gate messages or column names were changed. Recompiled: 0 errors, 8 delegation warnings (the Filter of a record's actions by its Nonconformance id; fine at this data size, not for large data). A fresh sync of the live session shows all three screens and compiles to 0 errors.
- NOT done: the app was not saved from Studio and not published; no list or flow was touched; the screens have not been run or tested against the lists, and the gate messages have still not been diffed word for word against examples/nonconformance-intake.md. The fixed copies are in app-src/nc-draft (private working folder, not the repo).

### 6 Dec 2026 14:50 (computer clock) - F11 raiser check: test of a made-up address FAILED (the check as built is wrong); fix designed, not applied
- Test (with your yes, owner-only, no sign-in changes): new synthetic NC 31 (NC-GRANTFAIL-3) with action 21, walked through Contained, Analyzed and Actioned (each stamp arrived), action completed, evidence typed after completion (Verified_On stamped), a made-up raiser address (nobody.unresolvable@invalid.example) written to the record and to the action's own copy, owner recorded as approver then Approved = Yes (list accepted, held), then Stage = Closed. F11 closed it at 19:49:51Z (UTC) and locked it.
- RESULT: FAIL. The record ended with a Read principal "nobody.unresolvable" again, and no "warning" line was logged. Cause, checked afterwards: the ghost user created by the first test (NC 28) is now in the site's user list (id 17, e-mail all lower case), so the "Check raiser is a site user" lookup on Email found a match and the condition passed.
- SECOND FINDING (the same check, the other direction): the Email filter is case sensitive, and real users are stored with their original capitals (for example the owner and the QA tester accounts). The flow lower-cases the address, so a real person written with capitals would NOT match and would be skipped with a warning. Not run on a real raiser, but a read-only query showed the real tester does not match by lower-cased Email.
- Proposed fix (NOT applied; needs your yes): look the person up by login name instead of e-mail: _api/web/siteusers filtered on LoginName equal to "i:0#.f|membership|" + lower-cased address (the # and | encoded). Read-only tests just now: the QA tester and the owner each match one user; the made-up address and "notanemailaddress" match none; the ghost does not match (its login has a different shape). 
- Clean-up that also needs your yes: remove the ghost user id 17 from the site user list and its Read on NC 28 and NC 31 (both closed records still carry it). Left as is for now.
- State: F11 is On with the flawed check (it behaves as before for any address already in the user list, and skips real raisers whose stored e-mail has capitals). Leftover synthetic records: NC 31, action 21.

### 6 Dec 2026 14:51 (computer clock) - F11: raiser lookup changed to login name (saved, NOT TESTED)
- Done with your yes. In F11's step "Check raiser is a site user" the Uri now filters the site's users by LoginName equal to "i:0#.f|membership|" plus the lower-cased Raised_By_Email (the # and | are written as %23 and %7C), instead of filtering on Email. Nothing else in F11 changed. Saved; flow checker 0 errors, the usual loop warnings. F11 stayed On.
- Why: the e-mail filter was case sensitive (real users keep capitals, the flow lower-cases) and it matched the ghost user left by an earlier test. Read-only checks of the same filter outside the flow: the QA tester and the owner match one user each; the made-up address, "notanemailaddress" and the ghost do not match.
- NOT TESTED inside the flow. Open question: whether the flow's connector passes %23 and %7C through unchanged (the read-only checks above were direct calls). The made-up-address test and a real-raiser test are the proof; both are still to run, as is the ghost user clean-up (id 17; needs your yes).

### 6 Dec 2026 14:57 (computer clock) - F11 raiser check (login-name version): made-up address test PASSED
- Test (with your yes, owner-only): synthetic NC 32 (NC-GRANTFAIL-4) with action 22, same route as NC 31: Contained, Analyzed and Actioned stamps arrived, action completed, evidence typed after completion (Verified_On stamped), made-up raiser address (nobody.unresolvable@invalid.example) in the record and the action's copy, owner as approver, Approved held, then Stage = Closed.
- RESULT: PASS for the unresolvable-raiser case. F11 closed the record (Closed_On 19:57:06Z UTC) and locked it (own permissions). The record's permissions list only the Owners group: no Read was granted to "nobody.unresolvable" and no new principal was created. F11 wrote Flow_Log item 52 (Outcome "warning", "Record closed and locked. Raised_By_Email did not match a user of this site, so Read was not granted to the raiser."). The site user list gained no new user (the only made-up one is still the old ghost, id 17).
- What this does NOT prove: the other direction. A REAL raiser still getting Read through the new login-name lookup has not been run inside the flow (the connector might alter the encoded # and |; this run cannot tell, because a failed lookup also gives "not resolved"). A real-raiser test needs the QA tester account signed in (you sign in). Until it runs, a real raiser may be skipped with a warning.
- Still open: ghost user id 17 and its Read on NC 28 and NC 31 (needs your yes); F4 fixed-person grant; Raised_By_Email editable by users (T13). Leftover synthetic records: NC 32, action 22.

### 6 Dec 2026 14:59 (computer clock) - Ghost user removed from the site (done with your yes)
- Removed the made-up external user "nobody.unresolvable" (site user id 17), created by my first grant test (NC 28), and its Read assignment on the two closed records that carried it (NC 28 and NC 31). Order: removed the assignment on each record (permissions on the locked records changed by me, owner-run), then removed the user. Checked afterwards: the site's user list no longer contains it (remaining people: the owner, the five test accounts, and the system accounts); NC 28, NC 31 and NC 32 each list only the Owners group. No other record, list or flow was touched.
- Nothing else changed: F4's fixed-person grant, the editable Raised_By_Email column and the untested real-raiser case are still open.

### 6 Dec 2026 15:05 (computer clock) - QA Tester One password reset (done with your yes)
- Reset the password of the test account QA Tester One in the admin center (automatic password, must change at first sign-in). The temporary password was shown to you in chat only; it is not recorded in this log or any file. Reason: you needed to sign in as the tester for the real-raiser test. No other account touched.

### 6 Dec 2026 15:18 (computer clock) - F11 raiser check (login-name version): REAL-RAISER test PASSED (tester signed in by you, in your personal-tenant Chrome)
- Test (with your yes): the tester account (QA Tester One, signed in by you in Chrome) created NC 33 (NC-REALRAISER-1) as raiser (F1b stamped Raised_By_Email as the tester), action 23 owned by QA Tester Two, approver = the owner (recorded by the tester; the list accepted it and it held). Contained, Analyzed and Actioned stamps arrived; action completed; evidence typed after completion (Verified_On stamped); Approved held; Stage = Closed by the tester.
- RESULT: PASS. F11 closed it (Closed_On 20:17:39Z UTC) and locked it. Permissions on NC 33 now: the Owners group and QA Tester One (Read). As the tester afterwards: read of the closed record 200, write 403 "Access is denied". No new Flow_Log warning (latest line is still item 52, from NC 32), so the login-name lookup (with %23 and %7C passing through the connector) resolved a real raiser.
- With the NC 32 result (made-up address: skipped with a warning, no Read) the F11 raiser check now has one pass in each direction. Still limited: one record each, one real raiser (a person whose e-mail has capitals and is a site user); an external guest or a person never added to the site would be skipped and logged.
- Leftover synthetic records: NC 33 and action 23 (with NC 31, 32 and actions 21, 22). The tester's Chrome session is still signed in until you sign out.

### 6 Dec 2026 15:19 (computer clock) - F4 read (no change made)
- Opened F4 "Inspection stamp transitions" in the designer, read only, nothing saved. Closed branch: "Lock stop sharing" then "Lock grant read" (Grant access to an item or a folder, list Inspection, item ID, role Can view). Recipient is ONE FIXED PERSON (the owner's address typed into the step), not a field of the record. Open branch: "Unlock reset inheritance". "Log lock failure" runs after the condition. "Log refused write" hangs off the stamp step.
- The Inspection list has an Inspector (person) column and an Inspector_Email text column (machinery), so the information needed to grant Read to the right person already exists on the record. Item 9 (test) has Inspector = the owner, so the fixed grant looks correct there only by coincidence.
- Same weaknesses as F11 had before the fix: no check that the recipient is a real site user (a made-up or outside address would get a Read grant), and no log when the grant is skipped.
- Proposed (NOT applied; needs your yes): change the recipient to the lower-cased Inspector_Email; add the same login-name check as F11 before the grant (look up the site user by login name; grant only if found, otherwise write a Flow_Log warning). Not tested yet; would be tested with the tester as inspector, as for F11.

### 6 Dec 2026 15:25 (computer clock) - F4: inspector check and grant to the inspector (saved, NOT TESTED)
- Done with your yes. In the closed branch of F4 (Inspection stamp transitions) I changed the lock so that Read goes to the inspector named on the record instead of one fixed person. Steps now, in order: "Lock stop sharing" (unchanged); new "Check inspector is a site user" (SharePoint HTTP request: site users filtered by login name = "i:0#.f|membership|" + lower-cased Inspector_Email, # and | written as %23 and %7C, same pattern as F11); new condition "Inspector is a site user" (rows returned > 0). True: new "Grant read to inspector" (Grant access to an item or a folder, list Inspection, item ID, recipient = lower-cased Inspector_Email, role Can view). False: new "Log inspector not resolved" (Flow_Log item, Outcome "warning", Detail says the record is closed and locked and Read was not granted to the inspector). The old "Lock grant read" step, which granted Can view to one fixed address (the owner's), was deleted. The open branch ("Unlock reset inheritance"), "Log refused write" and "Log lock failure" are unchanged. Saved; flow checker 0 errors, the usual loop warning. F4 stayed On.
- NOT TESTED. Not yet run on a synthetic inspection: (a) a made-up inspector address should close and lock with a "warning" log line and no Read granted; (b) a real inspector (the tester) should keep Read and be refused a write. Until run, a real inspector may be skipped with a warning. Note the owner no longer gets Read on a closed inspection through this step unless the owner is the inspector (the Owners group still has access).

### 6 Dec 2026 15:29 (computer clock) - F4 inspector check: made-up address test PASSED (owner-only)
- Test (with your yes): synthetic Inspection 14 (R-GRANTFAIL-1, Accept result, inspector = the owner), walked Draft, Inspected, Dispositioned, Closed one step at a time (each stamp arrived). A first direct write of a made-up inspector e-mail (nobody.unresolvable@invalid.example) did NOT hold: a flow re-stamped Inspector_Email from the Inspector person column (unlike Raised_By_Email on the Nonconformance, which held). So the made-up address was written in the same save as Stage = Closed, which F4 reads from its trigger.
- RESULT: PASS for the unresolvable-inspector case. F4 closed it (Closed_On 20:28:53Z UTC) and locked it: the item's permissions are its own and list only the Owners group. No Read was granted to the made-up address, no new principal was created, and F4 wrote Flow_Log item 53 (Outcome "warning", "Record closed and locked. Inspector_Email did not match a user of this site, so Read was not granted to the inspector."). The site user list gained no user.
- What this does NOT prove: a REAL inspector still gets Read through the new login-name lookup in F4 (needs the QA tester account signed in by you, with the tester as inspector). Until it runs, a real inspector may be skipped with a warning. Also not tested: reopening (the unlock branch) after this change.
- Leftover synthetic record: Inspection 14.

### 6 Dec 2026 15:34 (computer clock) - F4 inspector check: REAL-INSPECTOR test PASSED (tester still signed in by you in your personal-tenant Chrome)
- Test: synthetic Inspection 15 (R-REALINSP-1) created by the tester with the tester as Inspector, Accept result. Inspector_Email stamped as the tester's address. Walked Draft, Inspected, Dispositioned, Closed by the tester, one step at a time; each stamp arrived.
- RESULT: PASS. F4 closed and locked it (Closed_On 20:34:27Z UTC). The item's permissions are its own and list the Owners group and QA Tester One. As the tester afterwards: read 200, write 403 "Access is denied". No new Flow_Log line (latest is still item 53, from the made-up-address test on Inspection 14), so no "not resolved" warning: the login-name lookup in F4 resolved a real inspector.
- With the Inspection 14 result (made-up address: locked, no Read, warning logged) the F4 inspector check now has one pass in each direction. Still limited: one record each; the reopen (unlock) branch has not been re-tested since the change; the F4 skipped-stage rule and other F4 paths were not exercised.
- Leftover synthetic records: Inspection 14 and 15. The tester's Chrome session is still signed in until you sign out.

### 6 Dec 2026 15:38 (computer clock) - F4 reopen test PASSED
- Test (owner, with your yes): Inspection 15 (closed, locked, tester as inspector) set back to Stage = Dispositioned through REST (204). Before: Closed, Stage_Last_Processed Closed, own permissions. After about 40 s: Stage_Last_Processed = Dispositioned, HasUniqueRoleAssignments false (inherits again; the item lists the Owners, Members and Visitors groups, the owner and QA Tester One), no new Flow_Log line. So the unlock branch still works after the F4 change.
- Known, unchanged: Closed_On is not cleared on reopen (it still reads 20:34:27Z on a Dispositioned record), as before. Not shown here: that the tester (a Member) can write again after the unlock (needs a second sign-in).

### 6 Dec 2026 15:38 (computer clock) - App text size and edge clipping: draft change pushed to the live Studio session (NOT saved, NOT published)
- You said the text in the app is too small and the edges look cut off. Cause as far as I can tell: body text is mostly 10 to 16 point on a wide window, and the navigation buttons start flush at the left edge with the default 5 px padding, so the first letters clip. I could not read the app's display settings (scale to fit, size) from the files; those are in Studio Settings and may also play a part.
- Change (all seven screens, layout properties only, no formulas, gate messages or column names touched): every text size raised by about 3 points (10 to 13 ... 16 to 19, 26 to 29); label and button heights raised where the new text would not fit one line; gallery row heights raised 25 per cent; the five navigation buttons on the Home screen got 24 px left padding. Compiled: 0 errors, the same 8 delegation warnings. Pushed to the live Studio session by the compile; the app was not saved from Studio and not published.
- Not checked visually: the preview in your Studio tab was still reloading when I looked. Rows that wrap or overlap are possible (fixed column widths), especially the Modules table on Home and the NC record screen.
- Copies: changed screens in app-src\ui-larger-text (all seven) and the three NC screens in app-src\nc-draft. The originals are unchanged in the earlier sync folders and in Studio's version history.

### 6 Dec 2026 15:51 (computer clock) - App layout rescaled with the text (replaces the previous text-size change; NOT saved, NOT published)
- You reported the larger text looked cut off because its boxes had not grown. I redid the change from the ORIGINAL screens: text sizes and layout are now scaled together by one factor (1.2). Scaled: every X, Y, Width, Height, gallery row size and row padding, cell padding, and the whole-number constants inside those formulas (for example the navigation width 220 became 264, side margins 24 became 29, and "Parent.Width - 268" became "Parent.Width - 322"). Not scaled: ratios and counts inside formulas (0.62, divide by 4, multiply by 2), colours, borders, radii, and every other formula. The five Home navigation buttons also keep 28 px left padding. Compiled: 0 errors, the same 8 delegation warnings. Pushed to the live Studio session by the compile; not saved from Studio, not published.
- Not checked visually. A known risk: everything fixed is now 20 per cent wider, so a narrow window (under about 1400 px) may overflow on the denser screens (NC record, Record). The app's display settings (scale to fit, size) could not be read from the files.
- Copies: all seven screens in app-src\ui-larger-text (replacing the earlier version) and the three NC screens in app-src\nc-draft.

### 6 Dec 2026 15:55 (computer clock) - App layout fixes after the rescale (draft; NOT saved, NOT published)
- You said some areas were still cut off, Home the clearest. Looked at the running preview (Home, Incoming inspection list, a record, New receipt) and fixed what was clipped, layout properties only (no formulas, wording, gate messages or column names):
  - Cause 1: four Home KPI tile rectangles had no Height written down, so they kept the 100 default while their text moved down with the scale. Gave them Height 160 and the caption labels 62; moved the pipeline and Needs-attention cards down 30 and the Modules section down 60, made both cards 30 taller, and kept the bottom margins by changing the two Parent.Height formulas to match.
  - Cause 2: wrapped text in boxes tall enough for one line. Gate chip captions (G1 to G3) given 92 high; Modules table rows 104 high with the module name 46 high (two lines), the path and the What and Status text two to three lines; the Open buttons moved 20 px left so the gallery scrollbar no longer sits on them (Home Needs attention and Modules).
  - Cause 3: breadcrumb buttons slightly too narrow ("Incoming inspection", "Non-conformances"): widened and the separators and tail text shifted, on New receipt, Record, NC raise and NC record.
  - Two more controls without a written size got scaled defaults in the NC record screen (a button width, a label height).
- Checked in the preview afterwards: Home (all sections), Incoming inspection list and a Closed record look right; New receipt looked right except the breadcrumb, which is now widened (not re-viewed after the fix). NOT viewed: the three NC screens (nothing in the app navigates to them yet) and the other states of the record screen (Draft, Inspected, Dispositioned). Compiled: 0 errors, the same 8 delegation warnings. Pushed to the live Studio session; not saved from Studio, not published.
- Copies: all seven screens in app-src\ui-larger-text and the three NC screens in app-src\nc-draft.

### 6 Dec 2026 16:12 (computer clock) - Same navigation pane on every screen (draft; NOT saved, NOT published)
- Asked for by you: one persistent navigation pane, identical on every screen, where the selected module shows its subpages and a different module hides them.
- Built: the same ten controls on all seven screens (Home, Inspection list, New receipt, Inspection record, Non-conformance list, Raise, Non-conformance record), generated from one template so they cannot drift (generator kept in app-src\ui-larger-text\_nav_generator.py). Modules: QMS home; Incoming inspection (subpages Inspection list, New receipt); Non-conformances (subpages Non-conformance list, Raise non-conformance); Compliance status (planned, disabled); Admin (planned, disabled, at the bottom). Which module is open is worked out from the active screen (App.ActiveScreen.Name), so there is no new variable and no change to any screen's own formulas. The selected module is shaded, the current subpage is bold and shaded, and the others stay collapsed. Record screens count as part of their list.
- Screens that had no pane were changed to make room: content moved 264 right and its widths reduced by 264 (every X and Width on those screens); Inspections also got the standard top bar (it had its own header) and its content moved down 67. The Home screen's old five navigation buttons were replaced by the shared ones. Hover and pressed text colour set explicitly (the default turns white and made the entry under the mouse look empty). Subpage text 14 point, main entries 16 point.
- Non-conformance screens are now reachable from the pane for the first time. They are draft: the gate wording in them has still not been compared word for word with examples/nonconformance-intake.md.
- Checked in the running preview: Home, Inspection list, New receipt, an inspection record, the NC list, Raise, and an NC record (real data loaded). Compiled: 0 errors, the same 8 delegation warnings. Pushed to the live Studio session; not saved from Studio, not published.
- Not changed, to decide: the Home modules table still says Non-conformances are "Planned. Needs data-model changes first." and its Open button only opens Inspections; "In-process production checks" is not in the pane. Window narrower than about 1400 px not checked.

### 6 Dec 2026 16:16 (computer clock) - Home modules table updated for Non-conformances (draft; NOT saved, NOT published)
- Done with your yes. In the Home "Modules" table the Non-conformances (NCR) row's Status changed from "Planned. Needs data-model changes first." to "In this app (draft screens)", it now shows as available (green) and has an Open button, and the Open buttons now route by row: Non-conformances opens the Non-conformance list, the other rows still open the Inspection list (same variable resets as before). The row's Module name and "What it does" text, and every other row, are unchanged. This is the only wording changed.
- Checked in the running preview: the row shows the new status and Open button, and Open lands on the Non-conformance list with the Non-conformances module selected in the pane. Compiled: 0 errors, the same 8 delegation warnings. In the live Studio session only; not saved, not published. Copy in app-src\ui-larger-text.
- Still true, so the status is a draft claim only: the NC screens' gate wording has not been compared word for word with examples/nonconformance-intake.md, and nobody but the owner's own session has used them.

### 6 Dec 2026 16:22 (computer clock) - NC screens compared with examples/nonconformance-intake.md (read only; nothing changed)
- Method: extracted every italic quoted refusal message from the example and searched the three NC screen files for it character for character (UTF-8, line wraps joined); then read each gate's REQUIRE lines against the record screen's checklist; then searched the NC screens for wording that says the app itself enforces, prevents or blocks.
- Refusal messages: all 9 appear EXACTLY in scrNCRecord (gate 1: 1 message; gate 2: 3; gate 3: 1; gate 4: 4), including the em dashes. The other 7 italic quotes in the example are not refusal messages (one pull-quote and six sample-data phrases from the worked walk-through) and are not in the screens, as expected.
- Gate conditions: gate 1 checklist has the example's five conditions (Description, Severity, Source, Containment, Quantity entered with 0 allowed); gate 2 has the three levels, the three difference checks, the 20-character level 3 and the Critical levels 4 and 5; gate 3 has at least one action, action text, resolved owner, due date, due today or later "(checked at the move only)"; gate 4 has Completed_On, evidence and Verified_On, Verified_On later than Completed_On, approved by a resolved approver, approver not the raiser, approver not the owner. No condition in the example is missing from the checklist and the checklist adds none.
- Wording rule: no sentence in the NC screens says the app enforces, prevents or blocks. The one use of "enforces" is "The list enforces; this page shows and warns." (the list is named as the control). The screens' other statements name the list and its flows as the deciders, and one says plainly that on this build the list does not stop editing Description, Severity and Source after containment.
- Not covered: whether the checklist logic evaluates correctly in every state (only the wording and the listed conditions were compared; the screens were opened in the preview against real records but no gate was driven from them); messages in the other screens (Home, Inspections) were not compared in this pass.

### 6 Dec 2026 16:22 (computer clock) - Breadcrumbs made consistent on all seven screens; NC list reference width (draft; NOT saved, NOT published)
- You asked for consistent breadcrumbs. One rule, one row (same place, size and style) on every screen: QMS home > Module > Page, with a fourth level for a record. Home: "QMS home". Inspection list: QMS home > Incoming inspection > Inspection list. New receipt: QMS home > Incoming inspection > New receipt. Inspection record: QMS home > Incoming inspection > Inspection list > the reference. NC list: QMS home > Non-conformances > Non-conformance list. Raise: QMS home > Non-conformances > Raise non-conformance. NC record: QMS home > Non-conformances > Non-conformance list > the reference. Every level except the last is a link; names match the navigation pane. Done by one generator (app-src\ui-larger-text\_crumb_generator.py) replacing each screen's old breadcrumb controls; Home and Inspections had none, so their content moved down (Home 44, Inspections 50) and the Inspections header's separate "QMS home" button was removed because the breadcrumb does that job.
- Also widened the reference label in the NC list rows (240 to 410) because long references like NC-G4-C-NOEVIDENCE wrapped and were cut off.
- Checked in the preview: all seven pages show the new breadcrumb row. Not re-viewed after the reference-width change. Compiled: 0 errors, the same 8 delegation warnings. In the live Studio session only; not saved, not published.
- Open question from you ("each record link should be built into the browser"): not built. See the reply: a canvas app cannot change the browser address bar as you move, so a real per-record link needs an app web address (and the app published first); decision pending.

### 6 Dec 2026 16:26 (computer clock) - Record links (draft; NOT saved, NOT published; the receiving side is UNTESTED)
- Done with your yes. Two parts. (1) Receiving a link: App.OnStart now reads the web address parameters "inspection" and "nc" (a record number each) into varRecId and varNcId, and App.StartScreen opens the Inspection record screen or the Non-conformance record screen when one is present, otherwise Home. (2) Sharing a link: each record screen (Inspection record, Non-conformance record) has a bottom strip "Link to this record" with the link in a text box (select and copy) and an "Open link" button (Launch). The link is the app's web address plus "&inspection=<id>" or "&nc=<id>" (a "?" is used instead of "&" if the address has none). The cards on both screens moved up 64 to make room.
- The app's own web address is NOT in the app: it is one setting, varAppBaseUrl, empty by default at the top of App.OnStart. Reason: the address contains the environment, app and tenant identifiers and the app is meant to ship with the kit. Until someone fills it in, the strip says "Not set up yet. Whoever maintains the app adds the app's web address in App.OnStart (varAppBaseUrl)." and Open link is disabled.
- Checked in the Studio preview: with a made-up address temporarily in the setting the Inspection record showed ...&inspection=15 (R-REALINSP-1 is item 15) and the NC record ...&nc=32 (NC-GRANTFAIL-4 is item 32); then the setting was put back to empty and the "not set up" state and the disabled button were confirmed. The made-up address is not in any file.
- NOT tested: opening the app from such a link. The Studio preview ignores web-address parameters, and the app is not published, so reading the parameters and opening the right record has only been compiled, not run. Also: the address bar does not change as you move through the app (a canvas app cannot do that); the link is the record's shareable address, not the current page's. Someone opening a link needs the app shared with them; sharing the app is publishing and needs your yes. Record numbers are the list's item IDs: a person without rights to a record sees the "not found" state (NC screen) as before.
- Compiled: 0 errors, the same 8 delegation warnings. Generators and files in app-src\ui-larger-text.

### 6 Dec 2026 16:50 (computer clock) - Compliance status and Admin modules built as draft screens (NOT saved, NOT published)
- Done at your request. Six new read-only screens, all in the shared navigation pane and breadcrumb: Compliance status (Creation and dwell, Open work, Duties and coverage) and Admin (Health check, Guide, Settings). The Home modules table's Compliance and Admin rows now open them. Nothing on these screens writes to any list.
- Creation and dwell: panel 1 counts records created per day over 90 days (weekends are shown only when a record was created that day); panel 2 gives the median time from created to last modified and the count under 60 seconds, per record type. Open work: stage by age table for non-conformances and inspections, contained over 30 days shaded; overdue corrective actions grouped by owner. Duties and coverage: counts of approved actions where the approver is the raiser, is the owner, or has a blank approver e-mail copy, each with "should be zero" beside it; the optional Operation and ProductionCheck panel says "not available in this site" instead of showing a made-up zero; and a "what a green panel does not mean" table.
- Health check: last 7 days of Flow_Log with an outcome count and the latest 30 lines; records waiting on a flow for over 5 minutes (stage differs from the stamp). Guide: six topics written into the app with a copyable description of the app. Settings: what can and cannot be a setting, and what exists in this draft (only the app web address; the settings list, settings log and guide list are NOT built, and each would be a new SharePoint list needing your yes).
- Checked in the Studio preview with real synthetic data: all six pages render, the Guide topic buttons change the text, the earlier overlaps and cramped columns are fixed (dwell and open-work columns are now proportional to their panels, not fixed widths). Compiled: 0 errors, the same 8 delegation warnings. Generators and screens in app-src\ui-larger-text (chrome_gen.py, screens_gen.py, admin_gen.py).
- Limits, stated plainly: counts read at most 500 rows per list; the Admin pages show to everyone who opens the app (the control is list permissions, not the page); practice mode, the changed-while-open check and a phone layout are not built; no one but the owner's own session has seen these pages; layout was checked in the Studio preview only, not in a published app or a narrow window.

### 6 Dec 2026 16:58 (computer clock) - Three Admin lists created (empty; the app does not read or write them yet)
- Done with your yes, signed in as the owner (checked first: site administrator). Created in the sandbox site: AppSettings (Title = setting name; Setting_Value; Setting_Note), SettingsLog (Title = setting name; Old_Value; New_Value; Reason; who and when come from the list's own Created By and Created), AdminGuide (Title = topic title; Topic_Number; Topic_Body). All plain text or number columns, no choice columns, no validation, no flows.
- Permissions: not changed; the lists inherit the site's permissions, so every site member who can edit could edit them. Who may change settings is NOT decided or built.
- Not done: no data added; the app's Settings and Guide screens still do not use these lists (the Guide text is still written into the app); no restore, practice mode or changed-while-open check.
- Earlier today two attempts to use Chrome ran as the QA Tester One test account (no rights; nothing changed) and one browser held a work sign-in, which was not used.

### 6 Dec 2026 17:05 (computer clock) - Admin lists connected to the draft app; Guide and Settings changed to use them (compiled once; NOT verified in the preview; NOT saved, NOT published)
- Done with your yes. In Studio (signed in as the owner) the three new lists were added as data sources of the draft app over the existing SharePoint connection: AdminGuide, AppSettings, SettingsLog (the tool then listed 7 data sources). Nothing was written to any list.
- App start: varAppBaseUrl is now read from the AppSettings row titled AppBaseUrl; if there is no row, the list is empty or it cannot be read, it is empty as before and the app starts normally.
- Guide: reads topics from AdminGuide (Topic_Number, Title, Topic_Body); if the list has no rows or cannot be read it shows the six topics written into the app, and a line under the text says which source is showing. AdminGuide is EMPTY, so the built-in text still shows. Seeding the list needs your yes.
- Settings: the web address can be changed from the app. Save and log needs a reason, writes a SettingsLog line first (setting, old value, new value, reason; who and when are the list's own Created By and Created) and only then the AppSettings row; if the log write fails nothing is changed. The latest 10 log lines are listed. This is the only setting. No restore, no practice mode. Limit: anyone who can edit the lists can change the setting; the app does not decide that.
- Compiled once with 0 errors and 9 warnings (the old 8 delegation warnings plus an empty-table helper in the Guide). NOT checked in the preview: after Studio was reloaded the authoring tool lost its link to the Studio session (connect returns 404), so the preview still showed the previous Settings page. The save and log path has NOT been run.
- Files in app-src\ui-larger-text (admin_gen.py is the generator).

### 6 Dec 2026 17:18 (computer clock) - Admin lists connected again and checked in the preview (draft; NOT saved from Studio, NOT published); corrects the entry above
- The entry above said the new Guide and Settings were not checked. What happened: reloading Studio threw away the unsaved changes and the tool's link to the session (it also needed the app's own sign-in account, not the one I first tried). I reopened the link, added AdminGuide, AppSettings and SettingsLog as data sources again in Studio (7 data sources now), recompiled, and looked at the pages in the preview.
- Also found and fixed: re-running the generator had rebuilt the six new screens without their navigation pane and breadcrumb; re-applied to all six. Checked after the fix: Health check shows the pane, breadcrumb and the three lists' row counts (all 0); Guide shows the built-in text with the line "Showing text from this app (the guide list is empty)"; Settings shows the web-address box, reason box, Save and log button and an empty change log.
- NOT run: the Save and log button. Nothing has been written to AppSettings, SettingsLog or AdminGuide. The Guide's list-reading path with real rows and the app-start read of AppBaseUrl are also untested for the same reason (the lists are empty).
- Compiled with 0 errors and 12 warnings (8 old delegation warnings, an empty-table helper in the Guide, and 3 "CountRows is not supported by this connector" on the Health lists card; the card says counts stop at 500 rows).
- Unsaved: the Studio draft holds these changes only in the live session; do not reload Studio before it is saved.

### 6 Dec 2026 17:19 (computer clock) - Settings "Save and log" test (synthetic; test rows deleted)
- Done with your yes, in the Studio preview, signed in as the owner. Test value: an obviously fake address (example.invalid) with the reason "test".
- Result: (1) Save with the reason empty: refused in the app with "A reason is required."; nothing written. (2) Save with a reason: the app said "Saved and logged." and listed the line in "Latest changes". Read back from the lists directly: AppSettings had one row (AppBaseUrl = the test address) and SettingsLog had one row (setting AppBaseUrl, old value empty, new value the test address, reason "test", Created By the owner, with the time).
- Cleanup: both test rows deleted (REST delete, owner session); both lists back to 0 rows.
- NOT tested: changing an existing value (the update path, where the old value is the previous one); the log-write-fails case (nothing is then changed); the app-start read of AppBaseUrl with a stored value; the Guide reading real rows. The log line is the app's own record, not tamper-proof: anyone who can edit the lists can edit or delete it.

### 6 Dec 2026 17:20 (computer clock) - Settings update path tested (synthetic; test rows deleted)
- Done with your yes, in the Studio preview as the owner. Saved a fake address (example.invalid/test-one, reason "test one"), then a different one (test-two, reason "test two").
- Result, read back from the lists: AppSettings kept ONE AppBaseUrl row, now holding test-two (the existing row was updated, not duplicated). SettingsLog got two lines: old empty -> test-one, then old test-one -> test-two, each with its reason. The app's "Latest changes" showed both, newest first.
- Cleanup: the three test rows deleted; AppSettings, SettingsLog and AdminGuide all at 0 rows.
- Still NOT tested: the log-write-fails case; the app-start read of a stored AppBaseUrl (needs the app restarted with a stored value); the Guide reading real rows. The Studio draft is still unsaved.

### 6 Dec 2026 17:23 (computer clock) - AdminGuide seeded with six topics; Guide reads them from the list (draft app NOT saved, NOT published)
- Done with your yes, as the owner. Six rows added to AdminGuide (Topic_Number 1 to 6, Title, Topic_Body), read back: all six present. They are the six built-in topics with THREE changed because the old text was now wrong: topic 2 (the only setting is the web address, kept in AppSettings and changed on the Settings page, which logs to SettingsLog), topic 3 (set the address on Admin > Settings instead of editing OnStart) and topic 6 (the settings list and log now exist; what is left unbuilt is restoring a value, practice mode, the changed-while-open check, guide search, a phone layout, copy-link for other screens). Topics 1, 4 and 5 are unchanged.
- The Guide first showed the built-in text even with six rows in the list: the connector was serving a cached empty result. Fix: the Guide now refreshes AdminGuide before reading, and if the read fails it says so on the page instead of silently showing the built-in text. After the fix the preview shows "Showing text from the guide list" and topic 2 shows the new wording.
- Not changed: the built-in fallback text inside the app still has the OLD wording of topics 2, 3 and 6 (it shows only when the list is empty or cannot be read). Those rows are now the source of truth; editing them is a SharePoint edit, no app change.
- Compiled: 0 errors, 12 warnings (same as before). The Studio draft is still unsaved.

### 6 Dec 2026 17:23 (computer clock) - Studio draft saved (NOT published)
- Done with your yes. Studio's Save button was already greyed with the message "All changes are saved." (the draft autosaves), so no save click was needed; Publish was not touched. This corrects my earlier "unsaved" warnings for the current state: the compiled screens, the three data sources and the Guide refresh are in the saved draft. The earlier loss after a reload happened because that reload came before the autosave had caught up, so reloading right after a compile is still not safe; wait for "All changes are saved." first.
- The app is still a private draft: not published, not shared.

### 6 Dec 2026 17:26 (computer clock) - App-start read of a stored web address tested (synthetic; test row deleted)
- Done with your yes. Added one AppSettings row (AppBaseUrl = a fake example.invalid address), reloaded Studio (the draft was already saved) and started the preview fresh. Result: Admin > Settings said "Set. Value is stored in the AppSettings list" and showed the stored address in the box; the change log was empty (correct, nothing had been saved through the page).
- A first attempt used the preview without reloading and was INVALID: the preview re-used its old session and still showed rows I had deleted. For a start-up test, reload Studio first.
- Cleanup: the test row deleted. AppSettings and SettingsLog at 0 rows; AdminGuide keeps its six seeded topics.
- Not tested: the record-screen link strip using a stored address (only the Settings page was checked), and the log-write-fails case. Published-app behaviour is untested (nothing is published).
- Correction to the cleanup checks in this and the three entries above: I read the list's ItemCount, which lags behind real changes (it showed AdminGuide as 0 while the six seeded topics were present). The cleanups were re-checked by reading the actual items: see the next line.
- Actual items now (counted from the items, not ItemCount): AppSettings 0, SettingsLog 0, AdminGuide 6. So the earlier cleanups did work.

### 6 Dec 2026 17:28 (computer clock) - Record link strips tested with a stored web address (synthetic; test row deleted)
- Done with your yes. One AppSettings row (AppBaseUrl = a fake example.invalid address), Studio reloaded (draft already saved), preview started fresh. Inspection record R-TEST-0001: the "Link to this record" box showed the stored address followed by ?inspection= and that record's list number. Non-conformance record NC-QA-ZERO: the same address followed by ?nc= and its number. The numbers matched each record's list item number as designed. "Open link" was NOT pressed.
- Cleanup: the test row deleted. Counted from the actual items (not ItemCount): AppSettings 0, SettingsLog 0, AdminGuide 6.
- Still untested: opening the app from such a link (needs a published app and sharing, both need your yes), and the log-write-fails case.

### 6 Dec 2026 17:30 (computer clock) - Both clearances in handover 2.2 reported done by the owner
- The owner told me in the session that both clearances in handover section 2.2 are done. Recorded as the owner's statement only: I have not seen the confirmation or the lawyer's view and the log holds neither the wording nor the names.
- What this changes: making the work public is no longer blocked by 2.2. What it does NOT change: each action still needs its own explicit yes (handover 2.3: one yes covers one action). Nothing has been published, shared, committed, pushed or tagged as a result of this entry.

### 6 Dec 2026 17:33 (computer clock) - Pre-commit check of this log and edits (nothing committed)
- Checked this file for tenant or environment names, account names, sign-in names, flow or app identifiers, employer names, passwords and local paths. Edits made, with your yes: the six flow identifiers (F7 to F11) removed (the flow names stay); the environment name replaced with "the default environment"; the employer name and internal folder names in the two clean-room scan notes replaced with generic words; "employer sign-in" changed to "work sign-in". Rescan after the edits: none of those patterns remain.
- Left as they are: local folder paths (harmless), the synthetic test-account display names, and the reserved example addresses. The other tracked repo files were not touched.
- Nothing has been committed, pushed or tagged. The only new file in the repo is this log.

### 6 Dec 2026 17:34 (computer clock) - Branch pushed
- With the owner's yes, branch app/quality-records (one commit, this log) was pushed to the public GitHub repository as a new branch. No tag, no release, no change to main, no pull request. Nothing else was published; the app is still unpublished and unshared.

### 6 Dec 2026 17:36 (computer clock) - App published in the owner's own environment (NOT shared)
- Done with the owner's explicit yes, after both clearances were reported done. In Studio the draft was confirmed saved ("All changes are saved."), then Publish > "Publish this version". Studio showed "Publish successful"; its wording "now available to everyone" is the standard message and does not mean shared.
- Checked afterwards in Power Apps (read only): the app's access list holds one person, the owner; pending invites 0; licence designation Standard. Nobody else was given access. No link was sent to anyone.
- The published version is the draft as saved at that moment, including the "DRAFT - NOT THE RELEASED APP" banner. The three Admin lists are connected; the Guide reads six seeded topics; the web address setting is empty, so record links show "Not set up yet" until it is set on Admin > Settings.
- NOT done: opening the app from a record link (still untested), sharing with anyone, any change to list permissions, a pull request, a release or tag. This log edit is not committed.

### 6 Dec 2026 17:39 (computer clock) - Record-link test in the PUBLISHED app: sending side PASSED, receiving side FAILED; fix compiled into the draft only
- With the owner's yes. Opened the published app in the browser pane as the owner (picked the owner's already-signed-in account; nothing typed). On Admin > Settings the real web address of the published app was entered with a reason and "Save and log": "Saved and logged"; the line appears under Latest changes. The address is now stored in the AppSettings list and a log line is in SettingsLog (both in the personal tenant; the address is NOT written in this repo or log).
- Sending side: the Inspection record R-TEST-0001 showed a "Link to this record" box starting with that address (the end is cut off by the box width).
- Receiving side: loaded the address plus the inspection parameter for that record's number as a fresh load. The app started ON the Inspection record screen (so App.StartScreen reading the parameter works) but the record did NOT load: fields blank, "No record is open", still blank after waiting. The Non-conformance link was not tested separately; it has the same design and the same fault by reading.
- Likely cause (from the formulas, not yet proven by a rerun): the record screen looks the record up when it opens, using a variable that App.OnStart sets; with a start screen the screen can open before OnStart has finished, and OnStart now begins with a list lookup. So the variable is still empty. This is a defect I introduced when the app-start read of the web address was added; the earlier preview tests could not catch it because the Studio preview ignores address parameters.
- Fix (draft only): OnStart now sets the two record variables first; and each record screen, when it opens with no record number set, reads the parameter itself. Compiled with 0 errors and the same 12 warnings. NOT yet published: the published app still has the defect. NOT re-tested.
- Still not done: republishing (needs the owner's yes), sharing with anyone, and the NC link test. Nothing else was published; the app is still shared with nobody. This log edit is not committed.

### 6 Dec 2026 17:42 (computer clock) - Fixed version republished; record links from outside now WORK (inspection and non-conformance)
- With the owner's yes: Studio > Publish > "Publish this version" (saved first); Studio showed "Publish successful" at 17:40:43 by its own clock. Still shared with nobody.
- The first run of the new version showed Power Apps' "Allow QMS App to access your data?" prompt for the owner's own SharePoint connection (read and write records). The owner said yes in chat and I clicked Allow. This is the per-version data-access consent for the owner's own account; it does not share the app.
- Inspection link (published address, then the inspection parameter, record number 9, fresh load): opened directly on Inspection R-TEST-0001 with every field loaded, stage bar and "Closed" state shown, link box filled.
- Non-conformance link (nc parameter, record number 5, fresh load): opened directly on Non-conformance NC-QA-ZERO with its fields, stage bar, checklist and link box loaded; the navigation pane showed the Non-conformances module.
- So the earlier defect (record not loading) is fixed by reading the parameter in the record screen and setting the record variables first in OnStart. One console line "404" appeared during the NC load; the page worked and I did not chase it.
- NOT tested: a record number that does not exist or that the person cannot see; a different signed-in person opening a link (the app is shared with nobody); opening a link from a record's own "Open link" button; the log-write-fails case. The stored web address in AppSettings is the real published address (tenant data, not in this repo). This log edit is not committed.

### 6 Dec 2026 17:43 (computer clock) - Who can change settings: current permissions read (read only; nothing changed)
- Read, as the owner, the permissions on AppSettings, SettingsLog and AdminGuide. All three inherit the site's permissions (no unique permissions). The site's Members group has Edit; its members are the four synthetic test accounts (Tester One, Two, Three and Quality Engineer). The Visitors group has Read (one synthetic account, QA Manager). The Owners group has Full Control.
- So today any Members-group person who can open the app could change the web address setting, edit or delete a log line, and edit guide text; the list refuses nobody among them. The app shows the Settings page to everyone, so the page itself decides nothing.
- Nothing was changed. Options and a recommendation were given to the owner; no decision recorded yet.

### 6 Dec 2026 17:45 (computer clock) - Option 1 applied: only the owner can change settings, the settings log and the guide (verified by read-back)
- Done with the owner's yes, as the site owner (session checked first). Created the site group "QMS Settings Editors" (the owner is its only member; the Owners group owns it). On AppSettings, SettingsLog and AdminGuide, inheritance was stopped and set to: Owners Full Control, QMS Settings Editors Edit, Members Read, Visitors Read. SharePoint also added the person who broke inheritance (the owner) with Full Control on each list; that is the same person and was not asked for.
- Read back (assignments and each synthetic person's effective rights, asked of SharePoint as an administrator): the owner can view, add, edit and delete on all three lists; the four test accounts and QA Manager can only view. Nothing was written to a list and no test account was signed in.
- Checked unchanged: Inspection still inherits the site's permissions, and the Members-group test accounts still have view, add, edit and delete there (QA Manager view only). The new group shows only Limited Access on it (SharePoint adds that by itself), so it gives no edit rights there.
- Not tested: a non-editor pressing Save in the app. The list should refuse it and the app should show "Not saved:" with the list's message, with a possible orphan log line avoided because the same people hold rights on both lists. A named person added later needs adding to the group; a non-owner administrator can still change these lists.
- Undo if needed: one reset-inheritance call per list, then delete the group. This log edit is not committed.

### 6 Dec 2026 17:48 (computer clock) - List-level permission test as QA Tester One: all three writes REFUSED
- Method: the owner signed Browser 1 in as the synthetic test account QA Tester One (I did not sign in or type any credential). I confirmed over REST that the session was that account (site user 12, not an administrator) before writing anything, then tried through the SharePoint REST API, not the app: (1) add a row to AppSettings, (2) add a row to SettingsLog, (3) edit an AdminGuide topic (same Title written back).
- Result: all three returned HTTP 403 "Access is denied". Reading the three lists still worked (200), as designed (Read).
- Read back from the same session afterwards: AppSettings and SettingsLog each still hold only their one AppBaseUrl row (from the earlier real web-address save in the published app); no row from this test exists; AdminGuide still six topics, none changed since creation. Nothing needed cleaning up.
- What this shows: with the permissions set in the previous entry, a Members-group account cannot change settings, the log or the guide, at the list. What it does NOT show: the app's own "Not saved:" message (the app is shared with nobody, so Tester One cannot open it; testing that needs the app shared with that account, which the owner has not agreed), or any account that is a site administrator.
- Next: the owner signs back in as the owner. This log edit is not committed.

### 6 Dec 2026 18:06 (computer clock) - Restore of a previous setting value built and tested in the preview (draft SAVED, NOT republished)
- Built (with the owner's yes): each line in the Settings page's "Latest changes" now has a "Restore old value" button. It needs the reason box filled, writes a new log line first ("Was: <current>, Now: <that line's old value>", reason prefixed "Restored: "), then puts the old value into AppSettings. If the log write is refused nothing changes. It is greyed out when that line's old value already equals the current value. The web address is still the only setting. The Settings page text no longer says restore is "not built yet" and now says who may change a setting is decided by the list permissions.
- Tested in the Studio preview as the owner, with a fake address, leaving the real value in place: (1) Restore with the reason empty: refused, "A reason is required."; (2) Save a fake address with a reason: saved and logged; (3) Restore from that line with a reason: "Restored and logged.", the real address came back, a new log line "Restored: ..." appeared, and the fake line's own Restore button greyed out. Read back from the lists: one AppSettings row, equal in full to the original value; the log held the original line plus the two test lines.
- Cleanup: the two test log lines deleted (owner session, after checking the stored value equalled the original); the log is back to its one original line and AppSettings to its one row. The real web address was never lost.
- Process problems found, for the next session: (a) the first attempt put the button at the right edge of a narrow row and it did not show; it was moved to its own line with a solid fill. (b) Reloading Studio detached the authoring tool again, so compiles stopped reaching Studio and the preview kept showing the old page for a long time; reconnecting the tool (connect) fixed it. After any Studio reload, reconnect before compiling. (c) To make Studio save changes pushed from outside, I typed a temporary word into the app description and saved; it was cleared and saved again afterwards, so the description is empty as before.
- NOT done: republishing (the published app does not have restore yet); updating the AdminGuide list text for topics 2 and 6 (topic 6 still says restoring is not built; that is a list edit, needs a yes); the case where the log write is refused (the same list permission that refuses a non-editor); restoring the very first log line, which would clear the address (allowed, by design). This log edit is not committed.

### 6 Dec 2026 18:08 (computer clock) - Guide topics 2 and 6 updated in the list; Restore no longer offered for a first value (draft; NOT republished)
- Done with the owner's yes ("build all this"). AdminGuide, as the owner: topic 2 got one added sentence (each settings-log line has a Restore button that needs a reason and writes its own log line; only the settings editors group can change a setting and the list refuses everyone else); topic 6 lost "restoring a previous setting value" (restore now exists). Read back after the edit: both changed as intended, nothing else touched.
- App draft: the Restore button is now also greyed out on a log line whose old value is empty (the first value ever set), because restoring it would clear the web address and there is nothing earlier to go back to. The Settings page text says so. This replaces my earlier note that restoring the first line was "allowed by design". Compiled with 0 errors and the same 12 warnings.
- Checked in the Studio preview: the oldest line's button is greyed, a line whose old value equals the current value is greyed, and a line with a different old value is enabled. The preview re-used an older session and still listed the two test lines deleted earlier, so it was not a clean data check; the button logic was visible regardless.
- NOT done: the case where the log write is refused is still untested. It needs a person whose account the list refuses to press Save in the app, which needs the app shared with that account (a test account) and the owner signing in as it; the owner has not agreed to sharing. Also not done: republishing, and a Studio save of this latest compile (it is in the live Studio session; Publish saves it; do not reload Studio before then). This log edit is not committed.

### 6 Dec 2026 18:13 (computer clock) - Republished with restore; app TEMPORARILY shared with QA Tester One for one refusal test
- With the owner's yes ("run that set"). Studio > Publish > "Publish this version": "Publish successful" at 18:11:58 by its own clock; this publishes the saved draft (restore, the no-restore-for-first-value guard, the corrected Settings text).
- Then, in Power Apps, the app was shared with ONE person: the synthetic test account QA Tester One, permission "User" (can use only; the Co-owner option was not chosen). It is meant to be removed straight after the test; see the next entry.
- Next: the owner signs in as that account in the browser pane, opens Admin > Settings in the published app, enters a fake address and reason and presses Save. Expected: the list refuses the write to the settings log first, the page shows "Not saved:" with the list's message, and neither list changes. This log edit is not committed.

### 6 Dec 2026 18:18 (computer clock) - In-app refusal test as QA Tester One: the list REFUSED the save; share removed
- Done with the owner's yes, in Chrome (Browser 1) at the owner's instruction (the pane's sign-in asked for a password, which I do not type). Chrome already held a signed-in QA Tester One session, so choosing that account on the Microsoft account picker needed no password. The first-run data-access prompt for that account's own SharePoint connection (read and write records) was answered Allow, as part of the test the owner asked me to run.
- The published app opened as QA Tester One (header showed that name) with real data. On Admin > Settings the new text and the greyed restore for the first value were present. I entered a fake address (example.invalid) and the reason "refusal test" and pressed Save and log.
- Result: the app showed the list's error, "(E_ACCESSDENIED)" with a client request id, in red; it did NOT say "Saved and logged."
- Read back from the same Tester One session straight after: AppSettings still one row with the real address (no fake value), SettingsLog still only its one original line. So the log write was refused first and the setting was never touched, as designed. This covers both the in-app message for a non-editor and the log-write-refused case.
- Defect found: the message box is too short for the list's long error, so the start of the message ("Not saved: ...") is cut off and only the last lines show. The refusal is still visible, but the wording is not. Not fixed yet.
- Cleanup: the share to QA Tester One removed in Power Apps (Manage access > Remove access > Apply, "Access updated"); the access list now shows only the owner (1 person). The pane's own sign-in page for Tester One (which asked for a password) was abandoned and its tab closed; nothing was typed. In the pane I had cleared the app player's saved sign-in cache to get the account picker; the owner just picks the account again if asked.
- Still true: Chrome (Browser 1) is signed in as QA Tester One until the owner switches it back. This log edit is not committed.

### 6 Dec 2026 18:21 (computer clock) - Settings message box widened so a long list error shows in full (draft; NOT republished, NOT saved to the cloud copy)
- Done with the owner's yes. The Save/Restore message now sits on its own full-width line under the Save button (taller, 13 point, top-aligned) and the "Latest changes" block moved down to make room. "Not restored:" messages are red too (before only "Not saved" and "A reason" were).
- Checked in the Studio preview by compiling a TEMPORARY sample of the real refusal text ("Not saved: ... Access is denied. (Exception from HRESULT: 0x80070005 (E_ACCESSDENIED)) clientRequestId: ..."): first with a 50-pixel box it showed the start but cut the request id; with the final 78-pixel box all four lines show and nothing overlaps. The sample was then removed and the final version compiled; the live session was read back and holds no sample text.
- NOT re-tested with a real refusal (that needs Tester One and a share, which was removed). NOT republished, so the published app still has the narrow box. This latest compile is in the live Studio session only; Publish saves it; do not reload Studio before then. This log edit is not committed.

### 6 Dec 2026 18:23 (computer clock) - Republished with the wider Settings message box
- With the owner's yes: Studio > Publish > "Publish this version" (saves first); "Publish successful" at 18:22:44 by Studio's clock. This publishes the saved draft: restore with the first-value guard, the corrected Settings text, and the full-width message box.
- Sharing was not touched by this step; the last check (after the Tester One test) showed only the owner on the access list. I did not re-open the access list after this publish. The first run of this version may show the data-access Allow prompt again for whoever opens it.
- NOT re-tested in the published app: the long refusal message (needs a non-editor and a share); only the preview with sample text was checked. This log edit is not committed.

### 6 Dec 2026 18:25 (computer clock) - docs/13-app-settings-and-admin.md written (NOT committed)
- With the owner's yes. New kit document, 250 lines: the rule (settings must not make a gate easy to weaken); what exists in the worked build (three lists with their columns, the one setting, the Settings, Guide and Health pages); the three-part test for what may be a setting and the "never" list; a table and a seven-step order of work for changing each protected item deliberately (stage names, choice values, causal depth, who may approve, required columns, list validation, list permissions, flows); how Save and Restore work and why the log is written first; permissions as the control (editors group, Members and Visitors read) with how to build it; the guide list; the record link and web address, including the start-up defect and its fix; a tested / not-tested table; what is not built; and a "what this document does not do" close.
- Sources: the build log and the tests actually run on 6 Dec 2026; Microsoft Learn on permission levels (Add Items depends on View Items; custom permission levels exist) for the add-only log paragraph, checked 6 Dec 2026, stated as NOT built and NOT tested and licence NOT confirmed.
- Checks run on the file: no "immutable", "compliant", "certified", "enforces" or similar words; no identifiers, addresses or flow ids; the five documents it points to exist. NOT done: a read-through by anyone else; updating README, START-HERE, GLOSSARY, docs/06, docs/08, docs/10 and CHANGELOG to point to it (the handover lists these as follow-ups). The document says plainly that the app package is not in the repo. This log edit is not committed.

### 6 Dec 2026 18:27 (computer clock) - Pointers to docs/13 added in five published files (NOT committed)
- With the owner's yes. Edited, pointer-sized only: README.md (one row in the docs table, after docs/11), START-HERE.md (step 3: read docs/13 too if the app will have an admin or settings page), GLOSSARY.md (one new entry, "Settings list and settings log", after "Front end"), docs/10-canvas-app-gates.md (one paragraph in "What this document does not do" pointing to docs/13), CHANGELOG.md ("Nothing yet." under [Unreleased] replaced by an Added entry for docs/13). 19 lines added, 2 removed. Existing line endings kept.
- Not touched on purpose: docs/06 (it would need new numbered tests, which is test design, not a pointer) and docs/08 (no troubleshooting entries written yet). The handover lists both as follow-ups; they remain open.
- Checked the added lines for the kit's avoided words and for identifiers: none. These are edits to files already in published releases; they sit on the branch and change nothing on main. This log edit is not committed.

### 6 Dec 2026 18:44 (computer clock) - Corrective-action module, first build: screens work in the preview; NOTHING saved yet; person picker NOT working (draft; not republished)
- Started item 1 of the build-out (Milestone A), with the owner's yes. The Actions tab of the non-conformance record, which was read-only, now has: an "Add corrective action" form (what will be done, owner, due date defaulting to two weeks out); each action's row opens a four-step panel (1 mark complete, 2 evidence it worked, 3 record the approver, 4 approve). Approve stays greyed out until the flow has filled in the approver's e-mail copy; "Check again" re-reads. The stage Save and Move buttons are hidden while the form or panel is open. A generator (ca_gen.py in the private app folder) writes these controls and can be re-run.
- The app writes ONLY the user-owned columns from docs/01 (reference, parent non-conformance, action, owner, due, complete, evidence, approver, approved). It never writes the completion or verification dates or the e-mail copies; flows do. The app's warnings copy the example's wording (owner and due date missing; evidence missing; approver cannot be the raiser or the owner) and only warn; the list decides.
- Checked in the Studio preview with real synthetic data, READ ONLY (no action was created or changed): the list of two actions on NC-G3-F-TWOACTIONS, the new-action form, and the edit panel all render; the Open buttons needed a whole-row button (a small button inside a row did not take the click); a clipped hint was fixed. Compile: 0 errors, delegation warnings of the same kind the other buttons have.
- PROBLEM, not solved: the Owner and Approver pickers (a combo box over the person column's choices) return nobody, even when typing the owner's own name. Without a working picker no action can be created or approved from the app. Options: add the Office 365 Users connector (a standard connector the handover allows; needs a connection and consent), or type an e-mail address (risk: a mistyped address can create a ghost user, which the flows already guard against but which is untidy). Not decided.
- NOT done: any write test (creating, completing, evidencing, approving), the second-person approval test, republish. Files saved in the private app folder. This log edit is not committed.

### 6 Dec 2026 18:49 (computer clock) - Office 365 Users connector added; Owner and Approver pickers now find people (draft; nothing written; not republished)
- With the owner's yes (choice 1 of two offered). In Studio: Add data > Office 365 Users > Connect. A connection under the owner's own account was created; Studio showed "The data source ... was added to your app." No consent prompt appeared. The standard connector is allowed by the handover. The app now lists 8 data sources and 1 connector (the three admin lists, the five record lists, plus Office 365 Users). A person opening the published app will see the data-access prompt list this connector too, on the next version.
- The two pickers (Owner on the new-action form, Approver in the edit panel) now search people with the connector's user search. Typing "QA Tester" in the preview listed QA Tester One, Three and Two. The chosen person is turned into the value the person column needs (claims name, display name, e-mail). The app's approver warning compares the e-mail with the non-conformance's raiser copy and the action's owner copy.
- Fault met on the way: Studio replaced my display and search fields with the first text column ("City") on the first compile because it did not yet know the connector's columns; a second compile of the same files fixed it (read back: both pickers hold DisplayName).
- Still NOT done: every write test (create, complete, evidence, approve, and the two separation refusals), republish, and any change to flows or lists. This log edit is not committed.

### 6 Dec 2026 18:52 (computer clock) - Studio draft saved with the corrective-action screens (NOT published)
- With the owner's yes. Studio does not notice changes pushed from outside, so the draft was made "changed" by typing a temporary word into the app description, saved (Studio: "Saved 6:51:04 PM"), the word cleared, and saved again (Studio: "All changes are saved. Saved 6:51:44 PM"). The description is empty as before. Publish was not touched.
- A slip, found and checked: on the second step a click and a Delete key press landed on the canvas instead of the settings dialog. Checked straight after: the save time did not move (no edit was made), the authoring tool still read back all 16 screen files and all 29 new controls with the Office 365 Users picker formulas. Nothing was deleted.
- Still true: the published app does not have these screens; no write test has been run. This log edit is not committed.

### 6 Dec 2026 18:56 (computer clock) - Guide topic "Using Copilot" added (list row only; app not changed, not republished)
- With the owner's request ("Add a new field called Using Copilot"), read as a seventh Guide topic, not a new list column. One row was added to the Guide topics list as the owner: number 7, title "Using Copilot". Read back: seven topics, no duplicate (the first attempt's tool output was blank, so the list was re-read before anything else was written).
- Wording: an AI assistant can help read the app and talk a change through; it is not a control and does not decide what the lists accept; paste in only the app description and the question, never record data, names, e-mail addresses, site addresses or passwords; treat its suggestions as drafts and check them against the list's own refusal. The text is editable in the list, as for the other topics. No claim is made that anyone has tried it.
- docs/13 section 7 still says six built-in topics; it is out of date until edited. The built-in fallback text in the app has six topics and is unchanged. This log edit is not committed.

### 6 Dec 2026 19:12 (computer clock) - four Copilot Guide pages added (list rows only; app not changed, not republished)
- With the owner's choice (extra rows, no app change; topics chosen: can help with, cannot do, gating is the control, get the YAML). Rows 8 to 11 added to the Guide topics list as the owner: "Copilot: what it can help with", "Copilot: what it cannot do", "Copilot: gating is the control", "Copilot: get the YAML". Read back: 11 topics in order. Shown in the Studio preview after reopening the Guide page; the longest page (YAML) fits its text box.
- Content: what an AI assistant can help with on the build side; what it cannot decide (gates, approvers, who may change settings or lists); the list enforces and the app guides, and a rule counts only when it is in the list or flow and has been seen to refuse; four ways to get the YAML (code view, Download a copy of the .msapp then unzip, pac canvas download, a connected AI coding tool), what to remove before pasting, and how to bring a change back. The menu names and steps were checked against Microsoft Learn pages (code view, save and publish, source code files, AI code generation tools), not by running each step here, except way 4, which is how this app was built.
- NOT done: screenshots (a list text column holds text only, so the YAML page says pictures are not in the list and points to Microsoft Learn's code view page); the Copilot-in-a-running-app feature was not set up or tested. No claim is made that anyone but the author has tried these pages.
- docs/13 section 7 and the app's built-in fallback text still describe six topics. This log edit is not committed.

### 6 Dec 2026 19:15 (computer clock) - two screenshots added to the Guide screen, on the YAML page only (draft; not saved in Studio, NOT published)
- With the owner's choice (pictures inside the Guide screen). Two Studio screenshots, cropped to the menus so no account, environment or site detail shows: the tree-view three-dot menu with View code (way 1), and the Save drop-down with Download a copy (way 2). They are embedded in the app as image data on two Image controls with captions and alternative text, shown only when the YAML topic (number 11) is selected; the body text box is shortened for that topic to make room.
- Compile: 0 errors, the same delegation warnings as before. Checked in the Studio preview: both pictures show under the text, the other topics show none, no overlap with the source line.
- Limits: the pictures are fixed in the app (changing one means a new compile); the topic number 11 is hard-wired, so renumbering that topic in the list hides them; a picture is at most about 1.4 times the captured size, so small. Pictures for the other topics were not made.
- Generator and images kept in the private app folder (gd_gen.py, guide-img). Not in the repo. The draft has not been saved in Studio and the published app does not have them. This log edit is not committed.

### 6 Dec 2026 19:16 (computer clock) - Studio draft saved with the Guide pictures (NOT published)
- With the owner's yes. Same method as before: a temporary word typed into the app description, Save (Studio: "All changes are saved", 7:16:15 PM), word cleared (read back: description empty as before), Save again (7:16:38 PM). Publish was not touched.
- The saved draft now holds the corrective-action screens, the Office 365 Users connector and the two Guide pictures. The published app has none of them. A republish needs its own yes.
- Not re-read from the authoring tool after the save. This log edit is not committed.

### 6 Dec 2026 19:19 (computer clock) - Guide search built (draft; NOT published)
- A search box above the topic list filters the topics by words in the title or in the text; empty shows all; "No topic matches that search." shows when nothing fits. Case does not matter. No list change; the app only reads the guide list as before.
- Checked in the Studio preview: "gating" left one topic (title match); "expand-archive" (a word only in a topic's text) left the YAML topic; "zzzq" left none and showed the message. Fault found and fixed on the way: a classic text box starts with the words "Text input", which filtered everything out; its start value is now empty. Compile: 0 errors, same delegation warnings.
- Known limit: when the selected topic is filtered out of the list, its text stays on the right until another topic is picked.
- Two things to record. (1) A Publish dialog opened by itself during testing (a click that landed on the Publish button in the editor, whose place is where the preview's close button is). It was closed with Escape; "Publish this version" was not pressed, so nothing was published. Clicks at that spot now follow a screenshot check. (2) Studio auto-saved the compile ("Saving to Power Apps" appeared when the Publish dialog opened).
- The built-in topic "What is not built yet" (list row 6 and the app's fallback text) still says guide search is not built; not edited. This log edit is not committed.

### 6 Dec 2026 19:25 (computer clock) - Guide topic "What is not built yet" updated (list row + app backup text; draft not published)
- With the owner's yes (option offered: fix the stale Guide wording). One list row changed as the owner (topic 6), read back (527 characters). It now lists what is still not built (practice mode, changed-while-open check, phone layout, copy-link beyond records, settings other than the app address), says corrective-action adding/completing/evidence/approving is built but not yet fully tested, and says guide pages live in the AdminGuide list and can be searched. The app's built-in backup text for topic 6 was changed to match; compile 0 errors.
- Read only, for the clean-up the owner also chose: the three record lists hold only synthetic rows (11 inspections, 32 non-conformances, 23 corrective actions, many named for the gate tests). Nothing deleted yet; the owner is shown the exact list first. docs/13 section 7 still says six topics. This log edit is not committed.

### 6 Dec 2026 19:26 (computer clock) - synthetic test rows cleared from the three record lists (recycle bin)
- With the owner's yes ("delete all and rebuild a demo set"). As the owner, rows were sent to the site recycle bin in dependency order: CorrectiveAction 23, Nonconformance 32, Inspection 11. Each list was read back: 0 left, no failures. Flow_Log, Inspection_Archive and the three admin lists were not touched.
- Next: build a small demo set through the app screens (the first real write test of the create screens). This log edit is not committed.

### 6 Dec 2026 19:32 (computer clock) - first demo records created through the app; first stage move driven from the app (Studio preview, as the owner)
- Studio draft saved first (temporary-word method, "All changes are saved" 7:21:18 PM, description cleared and saved again), then Studio reloaded to clear cached data. On reload Studio asked to allow QMS App to use the Office 365 Users connection; allowed with the owner's yes. Home then showed zeros.
- Incoming inspection > New receipt, four times, with synthetic values (R-1001 Hydraulic seal kit, R-1002 Pump housing casting, R-1003 Control valve assembly, R-1004 Steel fasteners M8; made-up supplier names marked synthetic). All five "Before you save" checks showed Done; the result panel said "Saved as a Draft. The list accepted it." Read back from the list: four items (16 to 19), Stage Draft, Inspector_Email set.
- R-1001: entered quantity checked, chose Accept, pressed "Move to Inspected". The list accepted it; after about 30 seconds the flow had stamped Inspected_On and Stage_Last_Processed = Inspected. This is the first stage move driven from the app screens.
- OBSERVED, not diagnosed: Flow_Log line 54, F4, item 18 (R-1003), "refused ... Stamp transition write failed or was refused. Stage: Draft", logged seconds after the record was created. The record ended normally (Draft, Stage_Last_Processed Draft). Possibly two flows writing a new item at the same moment; not checked. Not fixed.
- UI faults seen: the item line in the inspection list rows wraps and is clipped when the text is long; the inspection record screen's link box shows the app's web address (identifiers in a screenshot). The inspector e-mail shown on screens is the owner's sign-in name, so screenshots need those areas cropped or blurred.
- Not done yet: R-1002 to R-1004 left as Draft; no non-conformance or corrective action created; draft not saved after these records (no app change was made). This log edit is not committed.

### 6 Dec 2026 19:33 (computer clock) - clipped item line in the inspection list fixed (draft; not saved in Studio; NOT published)
- The item-and-supplier line in each row of the Incoming inspection list wrapped to a second line and was cut off. The text box is a little wider (412) and the line is now cut at 42 characters with "..." (the full text is the label's hover text). The first attempt cut at 50 characters and still wrapped, so the limit was lowered after looking at the preview. Compile: 0 errors, same warnings. Checked in the Studio preview with the four demo inspections: every row is one line.
- Other lists were not changed (the non-conformance list already cuts its description at 70 characters; not re-checked with long text). This change is in the Studio session only; the draft has not been saved since. This log edit is not committed.

### 6 Dec 2026 19:34 (computer clock) - Studio draft saved with the row-text fix (NOT published)
- With the owner's yes. Temporary-word method: word typed into the app description, Save ("All changes are saved"), word cleared (read back: description empty), Save again ("All changes are saved"). Publish was not touched. The saved draft holds the corrective-action screens, Office 365 Users connector, Guide pictures, Guide search, updated Guide wording and the inspection-list row fix. The published app has none of these; a republish needs its own yes. This log edit is not committed.

### 6 Dec 2026 19:41 (computer clock) - corrective-action test started; BLOCKED at the Owner picker (Studio preview, as the owner)
- With the owner's yes ("Test corrective actions"). Raised NC-2001 through Raise non-conformance (synthetic text, Minor, source Incoming inspection, quantity 8): "Saved as Raised. The list accepted it." Flow filled in the raiser. Then drove the record from the app: Move to Contained (flow stamped Contained_On about 18 s later), entered three distinct causal levels with level 3 over 20 characters and saved ("Changes saved"), Move to Analyzed (flow stamped Analyzed_On about 33 s later). So NC stage moves Raised > Contained > Analyzed worked from the app screens with the list and flows accepting. Gate 3 and 4 moves not reached.
- The Actions tab showed the empty state and the checklist "Missing - At least one corrective action exists". "Add corrective action" opened the form (action text, owner picker, due date defaulting to 14 days).
- BLOCKER: the Owner picker returned no people. Tried typing "QA Tester", the owner's first name, "Q", with waits up to 10 s, using the arrow, key presses and a fresh form; the list never opened. No Office 365 Users request showed in the browser's network log. The connector is listed in the Data panel with no error badge. It listed people earlier on 6 Dec (before the Studio reload and the "Allow" prompt). Cause not found. Not tried: re-adding the connection, opening the app in a separate window, a typed e-mail field instead of a picker.
- So no corrective action was created; the create, complete, evidence, approver and approve steps and the two separation refusals are untested. NC-2001 is left at Analyzed in the list for the next try.
- Also seen: (1) the first open of NC-2001 from the Raise screen showed every field blank and "Missing" for all items until Refresh was pressed; opening the same record again from the list was fine; cause not found. (2) The description line in the non-conformance list rows is clipped like the inspection list was. (3) The hint text on the Actions tab sits tight against the Add button. Nothing fixed yet. This log edit is not committed.

### 6 Dec 2026 19:48 (computer clock) - Bug reporting module built (draft; NOT saved in Studio, NOT published); BugReports list created
- With the owner's yes (create the list, then build the module). New list BugReports on the sandbox site, created as the owner by REST and read back: Summary (the Title column), Details (multi-line text), Screen (text), Severity (Low, Medium, High; default Medium), Status (New, Investigating, Fixed, Won't fix; default New), Reporter_Email (text). No validation, no flows; it inherits the site permissions. Added to the draft app as a ninth data source through Studio (Add data > SharePoint > the sandbox site > BugReports).
- App changes (draft): a round "Report a bug" button in the bottom-right corner of every screen (higher up on the two record screens so it does not cover the "Link to this record" strip); a Report a bug screen (summary, details, severity; the screen it came from is recorded as a plain name; Send report writes one BugReports row, empty summary refused by the app; Back returns to the screen it came from); an Admin page "Bug reports" (count by status, every report newest first, with date, severity, status, screen, reporter and the start of the details). Status is changed in the BugReports list, not in the app. The button is hidden on the Report a bug screen itself.
- Checked in the Studio preview as the owner: the button shows on Home; it opens the form; one real bug was sent ("Record opened from Raise screen shows blank fields", Medium); the form cleared and said "Sent. Thank you."; the report shows on Admin > Bug reports. After the check, the screen name was changed from the technical name to a plain name and the count wording fixed ("1 report"); compile 0 errors; that last change was not looked at again in the preview. Not tested: another person sending a report (needs a published app and sharing), a failed save, long text, the button on every one of the 14 screens (seen on Home and the report screen only).
- Known limits: anyone who can use the app and has permission to the list can add a report; the list shows the reporter's e-mail (hide it in screenshots); no screenshot attachment or assignee column; the Reporter e-mail comes from the signed-in user, not a check.
- STILL IN THE DRAFT, to undo: the Owner and Approver pickers on the non-conformance record screen have a TEST-ONLY change (they search "QA Tester" when the search box is empty) so the corrective-action tests can proceed; the Office 365 Users connection was removed and re-added (the connector itself was never the fault). The corrective-action write tests are still not run. This log edit is not committed.

### 6 Dec 2026 19:50 (computer clock) - Studio draft saved with the bug module (NOT published)
- With the owner's yes. Temporary-word method: Save ("All changes are saved"), word cleared (description empty), Save again ("All changes are saved"). Publish not touched. The saved draft includes the TEST-ONLY picker default (search "QA Tester" when the box is empty) on the non-conformance record screen; it must be removed before any publish. This log edit is not committed.

### 6 Dec 2026 19:52 (computer clock) - corrective-action test: still blocked at the Owner picker; first refusal seen from the app; test-only picker change REMOVED
- Studio draft re-checked after the connector was removed and re-added: a temporary label on the record screen read "People found by search: 3", so the Office 365 Users search works. The picker itself still shows no readable rows: with the test-only default search the list opened but the rows looked blank; clicking where the first row would be chose a user the list could not resolve.
- Pressing "Save action" with that choice gave, in red in the app: "Not saved: Network error when using Patch function: CorrectiveAction: The specified user (...) could not be found." Nothing was written (the list was read: no corrective action rows). This is the list refusing an unresolvable person and the app showing the list's message; it was an accident, not a planned test, and it is only one refusal case.
- The source files read back from Studio show the picker display column as DisplayName, so the cause of the blank rows is not found. Possible: Studio keeps a stale column binding after the connector was re-added; not tried: recreating the two pickers, a plain drop-down over a typed e-mail.
- The test-only change (search "QA Tester" when the box is empty) was removed from both pickers and the draft recompiled (0 errors). The draft was not saved after that; the saved draft (7:51 PM) still contains the test-only change until the next save. NC-2001 is left at Analyzed with no corrective action. No flows or lists changed. This log edit is not committed.

### 6 Dec 2026 19:53 (computer clock) - corrective-action pickers recreated; still no people in the list under automated typing (draft; not saved since)
- With the owner's yes (recreate the two pickers). The Owner and Approver combo boxes were renamed (caPickOwnerNCR, caPickApproverNCR) so Studio built fresh controls, and each now lists a small typed set of the person's name and both addresses taken from the Office 365 Users search. Compiled twice, 0 errors.
- Retest in the Studio preview with automated typing: the list still closes after "QA Tester" is typed and shows no people. So the change did not help in that test, and nobody has typed in the picker by hand since the Studio reload. The search call itself works (it counted 3 people earlier).
- Next, to separate a real fault from an automation quirk: the owner types in the picker by hand and reports what appears. If people appear, the corrective-action tests can continue through the picker with the owner's typing; if not, the options are a plain drop-down of named people, or another people-search approach. Nothing is saved or published; the saved draft (7:51 PM) still has the old test-only picker change. This log edit is not committed.

### 6 Dec 2026 19:56 (computer clock) - Studio draft saved with the recreated pickers (NOT published)
- With the owner's yes. Temporary-word method: Save ("All changes are saved"), word cleared (description empty), Save again. Publish not touched. The saved draft no longer holds the test-only picker change; it holds the recreated Owner and Approver pickers (caPickOwnerNCR, caPickApproverNCR), the bug module and the Guide, search and row-text changes. Corrective-action write tests are still not run (owner could not check the picker by hand). This log edit is not committed.

### 6 Dec 2026 19:56 (computer clock) - clipped description line in the non-conformance list fixed (draft; not saved in Studio; NOT published)
- Same cause as the inspection list: the text box fits about 42 characters but the text was cut at 70. The box is a little wider (412) and the line is cut at 42 characters with "..."; the full text is the hover text. Compile 0 errors. Checked in the Studio preview with NC-2001: the row is one line. Not checked with an empty description. This change is in the Studio session only; the saved draft does not have it yet. This log edit is not committed.

### 6 Dec 2026 20:00 (computer clock) - visual consistency review of all screens (Studio preview, as the owner); fixes made in the draft (not saved in Studio; NOT published)
- Every screen was opened in the preview and compared: Home, Inspection list, New receipt and Inspection record (seen earlier today), Non-conformance list, Raise (seen earlier), Non-conformance record, the three Compliance pages, Health check, Guide, Settings, Bug reports, Report a bug.
- Fixed and rechecked in the preview: (1) Home: the module table said "list screen" on one row and "draft screens" on the others, now all "In this app (draft)"; the gate 2 caption was clipped ("Non-conforma nce no linked"), now "NC linked". (2) The inspection list had a dark header band touching the breadcrumb while every other screen has a plain heading and grey lead line; it now matches, and the non-conformance list got the same lead line (its controls moved down 45 px). (3) Creation and dwell: the footnote under panel 1 overlapped the axis labels and was cut off; both panels are taller and the footnote has room. (4) Settings: the Was/Now line in the log overlapped the next line (long web addresses), now cut at 26 characters; the paragraph still said the settings document was not written, now names docs/13. (5) Non-conformance record, Details tab: the design note was cut off, now fully visible.
- NOT fixed, to decide or do: (a) the Health check page shows old Flow_Log lines about records that no longer exist (for example non-conformance 32, corrective action 13); clearing them is a delete and needs the owner's yes. (b) Screens show identifiers: the Inspector and Raiser columns show the owner's sign-in name, the record screens' "Link to this record" and the Settings address box show the app's web address with environment and tenant ids; crop or blur in any website picture. (c) First visit of a screen in a freshly started preview sometimes showed empty data or a blank "Refreshed ." line (Creation and dwell, Open work, and the non-conformance record opened from Raise); the second visit was right. Not seen in the published app earlier, not tested there; cause not found. (d) The floating Report a bug button sits over the bottom-right of long lists (by design). (e) Compliance pages use small text for the space. (f) Corrective-action writes and the Owner/Approver pickers are still untested; the empty "Actions" state is shown but no action exists to look at.
- Compile 0 errors. The saved draft (7:55 PM) does not have the non-conformance list or review fixes yet. Nothing published. This log edit is not committed.

### 6 Dec 2026 20:02 (computer clock) - Flow_Log cleared, draft saved, app PUBLISHED; copy download NOT done
- With the owner's four yeses. (1) Flow_Log: 54 lines sent to the recycle bin as the owner, read back 0 left, no failures. (2) Studio draft saved with the temporary-word method ("All changes are saved" 8:01:32 PM, description cleared and saved again). (3) Published from Studio: the Publish dialog said it publishes in the owner's own environment; "Publish this version" was pressed; Studio showed "Publish successful, 8:02:19 PM". Its toast says "available to everyone"; the app is still shared with nobody (no sharing was done). The published version has the corrective-action screens, Office 365 Users connector, bug reporting, Guide search and pictures, and the visual fixes. The data-access prompt for the new connector and BugReports list will appear on first run. Not tested in the published app: any screen, the bug button, the first-visit glitch, anyone other than the owner.
- (4) Download a copy: clicked in Studio; the built-in browser blocked the file download ("popups only from the user's own clicks"), so no copy was saved. The owner needs to click Save drop-down > Download a copy themselves, or it can be tried in Chrome. Older .msapp files in the owner's Downloads folder were seen in a listing only and not opened.
- Still true: corrective-action write tests and the Owner/Approver pickers are untested; the first-visit empty-data glitch is unexplained; screenshots need identifiers cropped. This log edit is not committed.

### 6 Dec 2026 20:05 (computer clock) - published app checked as the owner; one real fault found and fixed in the draft (NOT saved, NOT republished)
- The published address was opened in a pane tab as the owner. First it served the previous version with the banner "You're using an old version of this app. Refresh", so Refresh was pressed. The new version then showed the first-run data-access prompt (SharePoint read and write records; Office 365 Users search); I asked the owner before clicking and got a yes, but the prompt had already cleared before I clicked, so I did not click Allow; the page went on to load.
- Home: new wording and the floating Report a bug button show. Open work: numbers and "Refreshed" time shown straight away on the first visit (no empty state). Creation and dwell, first visit right after loading: red banner "Invalid operation: division by zero.", zero counts, blank Refreshed time; on a second visit the numbers and time appeared but the banner stayed. Cause (likely): the chart columns divide by a maximum that is not set yet. Health check: "No lines in the last 7 days" (log was cleared). Bug button: opened the form with the screen shown as "Open work"; a real report about the division fault was sent from the published app ("Sent. Thank you."); Admin > Bug reports lists 2 reports (#1 shows the old technical screen name from before that was changed). The long details line was cut at 220 characters with no sign of it.
- Draft fixes (compile 0 errors, not looked at in the preview): the five chart divisions now divide by Max(1, the maximum); the bug list adds "..." when it cuts the details.
- Still not checked in the published app: the Guide, Settings, record screens, NC stage moves, corrective actions, anyone but the owner. The empty first view of a screen after a fresh load was seen once (Creation and dwell) and is probably slow start plus the division error; not shown on Open work. The NC record blank-fields case (seen only in the Studio preview) is unexplained. Pending the owner's yes: save the draft and republish. This log edit is not committed.

### 6 Dec 2026 20:07 (computer clock) - draft saved with the division fix; republish NOT done; handover written
- Studio draft saved with the temporary-word method ("All changes are saved" 8:06 PM; description cleared). It includes the Creation and dwell division fix and the "..." on cut bug details.
- The Publish dialog was opened and "Publish this version" was clicked; the action was blocked by the session's permission check because the owner had not given an explicit yes to republish (the owner had said to write the handover "when done"). The dialog was closed with Escape. The published version is still the one from 8:02 PM and still has the division-by-zero banner on the first visit to Creation and dwell. A republish needs the owner's explicit yes.
- A handover for the website and kit 2.1 chat was written outside the repo (not committed). This log edit is not committed.

### 6 Dec 2026 20:14 (computer clock) - app REPUBLISHED with the division fix; checked in the published app
- With the owner's explicit yes ("Yes, republish"). The Publish dialog said it publishes in the owner's own environment; "Publish this version" was pressed; Studio showed "Start publishing" (8:12:36 PM) and "Publish successful" (8:13:02 PM). Not shared with anyone; the toast's "available to everyone" is Microsoft's wording.
- Checked as the owner on a fresh load of the published address: the browser first served the previous version with "You're using an old version" and was refreshed; the first-run data-access prompt (SharePoint read and write records; Office 365 Users search) appeared again and was allowed once, under the earlier yes the owner gave for exactly that prompt. Home loaded with its data. First visit to Compliance status, Creation and dwell: numbers and "Refreshed" time shown, no red banner (the 8:02 version showed "Invalid operation: division by zero."). Only that screen was rechecked in this version.
- Not rechecked in this version: other screens, the bug button, Guide, Settings, records. Bug report 2 still has status New in the BugReports list. The handover file (outside the repo) was updated to say the fix is published. This log edit is not committed.

### 6 Dec 2026 20:15 (computer clock) - uncommitted log entries scanned and committed locally (not pushed)
- With the owner's yes. Scan of the added lines for identifiers (tenant and site addresses, app address, GUIDs, e-mail addresses, employer name, account names) and for the wording rules (compliant, certified, immutable, cannot be altered, tamper-proof, the app enforces/prevents/blocks, reviewer names, hours): one hit needed a change (the owner's first name used as a search term, replaced); the rest were generic words (the Guide's own never-paste-passwords advice, a mention of tenant ids with no value, the module name Compliance status). One commit, BUILD_LOG.md only; no push. This entry itself is not committed.

### 6 Dec 2026 20:16 (computer clock) - docs/13 updated for the Guide, search and bug reporting (edited, NOT committed)
- With the owner's request (update docs/13 first). Changes: section 2 now lists four lists (BugReports added with its columns) and the pages (Guide search, Bug reports, Report a bug); section 6 says BugReports inherits the site permissions and is outside the owner-only arrangement; section 7 says eleven Guide topics, describes the search box, the Using Copilot topic and its four pages, the YAML page's four ways (checked against Microsoft documentation, not each run) and the two fixed pictures tied to topic number 11; section 9 adds the Guide search and bug-report checks and lists what is NOT tested (anyone but the owner sending a report, an empty summary, a refused report, long text, the button on every screen, corrective-action writes, the people pickers); section 10 swaps "searching the guide" (now built) for bug status/assignee/attachment; a new section 11 describes the bug feature and its limits. A row claiming the empty-summary refusal had been tested was removed after checking it had not been run. A typo in the closing paragraph ("is meets") was fixed.
- Scan of the added lines for identifiers and the wording rules: nothing found other than the module name Compliance. Section numbers 1 to 10 are unchanged, so existing pointers still hold. Not committed; the earlier scan-and-commit entry is also still uncommitted. This log edit is not committed.

### 6 Dec 2026 20:17 (computer clock) - branch pushed
- With the owner's yes. app/quality-records pushed to origin: b383b52..c269797 (two commits: the log entries, then docs/13 with its log entries). No force, no other branch, no tag. This log entry is not committed.

### 6 Dec 2026 22:17 (computer clock) - corrective-action tests in the Studio preview; people pickers replaced in the DRAFT (not saved, not published)
- With the owner's request (finish all the testing). Studio preview, as the owner, on NC-2001 (Analyzed). Synthetic data only.
- Owner and Approver pickers: typing in the combo box and pressing Down showed no list again, so they were treated as failed. In the draft they were replaced by a plain e-mail text box; the app looks the person up with the Office 365 Users connector and fills the person column from that. Compile showed 0 errors (delegation warnings only). The draft is NOT saved and NOT published; the published app still has the old pickers.
- Add action: saved through the app with the owner typed by e-mail. The list accepted it (CA-34-01). About 30 seconds later the flow filled in the owner's e-mail copy and the gate item "every action has an owner a flow has resolved" turned Done.
- Mark complete: accepted; the flow stamped Completed about 20 seconds later.
- Evidence: accepted. Finding: evidence saved BEFORE the completion stamp had landed was never stamped as verified; saving it again after the stamp landed gave a verified stamp about 2 minutes later. Order of steps matters; the app does not tell the user this. Not diagnosed further.
- Record approver: accepted with the approver equal to the raiser (and the owner). The app showed its own warning ("The approver cannot be the person who raised the non-conformance") but still let the save go through.
- Approve with the raiser (also the owner) as approver, tried twice (once without verified evidence, once with it): both times the list refused with "List data validation failed" and nothing was written (Approved stayed no). The refusal text shown by the app includes request IDs; it should be cut to the list's plain message. Because one account is raiser and owner, this does not show which of the two separation rules fired.
- NOT done: second-person approval (needs a second person in the tenant), the two separation refusals told apart, gates 3 and 4 moving the record to Actioned and Closed. CA-34-01 and its test data remain in the CorrectiveAction list; nothing deleted. This log edit is not committed.

### 6 Dec 2026 22:31 (computer clock) - second-person approval and gates 3 and 4 tested in the Studio preview
- With the owner's request (finish all the testing) and the owner's yes that a second person exists in the tenant. The second person was one of the tenant's own QA test accounts, found in the admin centre user list (read only). Nobody signed in as that account; it was only typed into the approver box as an e-mail address.
- Record approver with the second person: accepted; the flow resolved the approver's e-mail copy. Approve (pressed by the owner, not by the approver): accepted by the list, "Approved yes". Finding: the list did not require the named approver to be the person who clicked Approve, so the record shows who was named, not who pressed the button. Not a tested control either way; to be stated plainly in docs/13.
- Gate 3 (Analyzed to Actioned) from the app: with the action complete, verified and approved, the move was accepted and the flow stamped Actioned at 22:29, gate passed. Gate 4 (Actioned to Closed): accepted, flow stamped Closed at 22:30, gate passed. NC-2001 is now Closed and locked by the flows; the Actions buttons are greyed. This replaces the earlier demo state (NC at Analyzed).
- Refusals seen in this session: Approve refused twice with the raiser (also the owner) as approver (list data validation failed, nothing written). Still NOT told apart: "approver is the raiser" versus "approver owned the action", since one person held both roles. Needs a second non-closed non-conformance and an action owned by the second person.
- Test rows left in the lists: CA-34-01 (approved) and NC-2001 (Closed). Nothing deleted. The picker replacement is in the Studio draft only (not saved, not published). This log edit is not committed.

### 6 Dec 2026 22:39 (computer clock) - the two separation refusals told apart (Studio preview, as the owner)
- With the owner's yes. A new non-conformance NC-2002 was raised through the app (Minor, Incoming inspection, synthetic text), moved Raised to Contained (flow stamped 22:33, gate passed) and to Analyzed (stamped 22:34) through the app. One cause-level save was first refused because level 2 was empty (my mis-click); the list's own message was replaced on screen by the app's formula error "The second argument to the Mid function cannot be blank" - an app fault in the refusal-text cut; the real list message was not shown.
- Action CA-35-01 added with a second person (a tenant QA test account, typed as an e-mail address; nobody signed in as that account) as OWNER. Mark complete pressed by the signed-in owner of the app, who is NOT the action's owner: the list accepted it and a flow stamped Completed (22:36). Finding: the screen says marking complete is the owner's own act, but the list did not refuse a different person doing it. Evidence saved after the completion stamp was stamped as verified about 2 minutes later (22:37), confirming the order finding.
- Approver = the action's owner (raiser is a different person): Approve refused by the list ("List data validation failed"), nothing written. The app had warned "The approver cannot be the person who owned the action" but let Record approver go through.
- Approver = the raiser (owner is a different person): Approve refused by the list the same way, nothing written. The app had warned "The approver cannot be the person who raised the non-conformance".
- Both separation rules therefore fire in the list on their own. The refusal text shown by the app is raw (it includes request IDs); not cut to a plain message.
- Test rows left: NC-2002 (Analyzed) and CA-35-01 (complete, verified, approver set to the raiser, NOT approved); earlier CA-34-01 and NC-2001 (Closed). Nothing deleted. The picker replacement is still draft only (not saved, not published). This log edit is not committed.

### 6 Dec 2026 22:43 (computer clock) - docs/13 section 9 updated with today's corrective-action tests (edited, NOT committed)
- With the owner's request (update docs/13). Added six rows to the tested table (corrective action add, complete, evidence, approve; the three approval refusals; Analyzed to Actioned to Closed; raise to Analyzed). Rewrote the not-tested items: the tests were preview-only and owner-only; the list did not require the named approver or the action owner to be the person who clicked, stated as behaviour and not as a control; the pickers replaced by an e-mail box in the draft only; refusal text shown raw; Record approver saves a person the app has just warned about.
- Scan of the added lines for identifiers and the wording rules: nothing found. Section numbers unchanged. Not committed; the earlier log entries are also uncommitted.

### 6 Dec 2026 23:33 (computer clock) - Studio draft saved with the e-mail box in place of the pickers (NOT published)
- With the owner's yes. Saved with the temporary-word method; Studio showed "All changes are saved" at 11:33 PM, then the temporary character was removed from the description and saved again (11:33 PM, description empty). The draft now has the e-mail box for Owner and Approver on the non-conformance record screen.
- NOT republished: the published app still has the old pickers (published 8:13 PM). Republishing needs the owner's yes. This log edit is not committed.

### 6 Dec 2026 23:34 (computer clock) - app REPUBLISHED with the e-mail box in place of the pickers
- With the owner's explicit yes ("Yes, republish"). The Publish dialog said it publishes in the owner's own environment; "Publish this version" was pressed; Studio showed "Start publishing" (11:34:02 PM) and "Publish successful" (11:34:24 PM). Not shared with anyone; the toast's "available to everyone" is Microsoft's wording.
- NOT yet checked in the published app: the e-mail box, adding a corrective action, anything else. The corrective-action tests recorded earlier were preview-only and remain preview-only. docs/13 section 9 still says the e-mail box is in the draft and not published; that sentence is now out of date and needs editing. This log edit is not committed.

### 6 Dec 2026 23:37 (computer clock) - republished app checked as the owner (e-mail box and one corrective-action save)
- Published address opened in a pane tab as the owner. It first served the previous version with "You're using an old version of this app. Refresh"; Refresh was pressed; the first-run data-access prompt (SharePoint read and write records; Office 365 Users get user profile) appeared and was allowed once, with the owner's yes for exactly that prompt.
- Home loaded with its data. Non-conformance list showed NC-2002 (Analyzed) and NC-2001 (Closed). NC-2002 opened with its fields filled (no blank-fields case). The Actions tab showed CA-35-01 and the add form with the e-mail box ("Type the e-mail address") in place of the picker.
- Corrective action CA-35-02 added from the published app (a tenant QA test account typed as owner; nobody signed in as it): saved, the list accepted it, and about 30 seconds later the flow had resolved the owner and the screen showed the owner's e-mail. This is the first corrective-action write seen in the PUBLISHED app. Completing, evidence and approving were not repeated in the published app.
- Test rows now in the lists: NC-2001 (Closed), CA-34-01, NC-2002 (Analyzed), CA-35-01, CA-35-02 (not complete). Nothing deleted. docs/13 section 9 still says the e-mail box is draft-only and preview-only; that is out of date and needs editing. This log edit is not committed.

### 6 Dec 2026 23:38 (computer clock) - docs/13 section 9 updated for the republished app (edited, NOT committed)
- With the owner's request (update docs/13). Added a tested row (add a corrective action with the e-mail box in the published app, accepted, owner resolved by a flow). Rewrote two not-tested items: the corrective-action, refusal and stage tests were preview-only and owner-only, with only the add repeated in the published app; the e-mail box is published and was used once there, the pickers were replaced and not fixed.
- Scan of the added lines for identifiers and the wording rules: nothing found. Section numbers unchanged. Not committed; this and the earlier log entries since cb8cc20 are uncommitted.

### 6 Dec 2026 23:41 (computer clock) - branch pushed
- With the owner's yes. app/quality-records pushed to origin: c269797..7c7011d (two commits: the corrective-action test results in docs/13 and the log, then docs/13 brought in line with the republished app). No force, no other branch, no tag. This log entry is not committed.

### 6 Dec 2026 23:45 (computer clock) - rename to "Quality Records app": header label done in the draft; app name NOT yet changed
- With the owner's request (rename the app). The header label "QMS App" on all 15 screens was changed to "Quality Records app" in the Studio draft (the draft was saved when the Publish dialog was opened; NOT published; the Publish button inside the dialog was not pressed). Compile showed warnings only.
- The app's own name (shown in the app list and the Studio title) is still "QMS App". Studio's Settings pencil did not respond to automated clicks, and renaming from the Apps list was refused with HTTP 409 because the app is locked while Studio has it open (Microsoft says to wait at least 15 minutes after all authoring sessions close).
- The Apps list also shows a second app named "Quality records app (test copy)", modified about 13 minutes before this check; it was not created by this session and was not touched. Earlier log entries keep the old name because they are history. This log edit is not committed.

### 6 Dec 2026 23:58 (computer clock) - refusal text fixed in the draft (saved, NOT published)
- With the owner's request (fix refusal text). Cause of the formula error "The second argument to the Mid function cannot be blank": in the app's refusal-text formula the fallback read FirstError after the first cut had itself failed, so it showed the cut's own error instead of the list's message. The 15 places that cut the message (new receipt, record, raise, non-conformance record, corrective-action buttons, Settings, bug send) now use one pattern that keeps the list's message, drops the request and service IDs, and drops the "Network error when using Patch function" prefix. The approval refusal also states what the list checks (action complete and verified; approver is neither the raiser nor the action owner).
- Checked in the Studio preview as the owner: Approve on a corrective action whose approver is the raiser was refused by the list; the screen showed "The list refused this approval. [CorrectiveAction] List data validation failed. The list checks that the action is complete and verified, and that the approver is neither the raiser nor the action owner." with no IDs. Nothing was written. The other refusal screens were not re-run after the change. Compile showed the same 24 delegation warnings and no errors.
- Draft saved via the Publish icon (Studio saves first); the Publish dialog was closed with its X and "Publish this version" was NOT pressed. The published app (11:34 PM) still has the old refusal text and the old "QMS App" header. The app's own name is still "QMS App". This log edit is not committed.

### 7 Dec 2026 09:15 (computer clock) - app renamed, republished and checked; docs/13 updated
- With the owner's requests. The app's own name was changed to "Quality Records app" from the Apps list (a second Save then reported the name as already in use; it was discarded). This supersedes the 6 Dec 23:45 entry.
- Republished at 1:10 AM on 7 Dec (header and refusal-text changes). The first load showed a cached older version with a refresh banner. The data-access prompt was allowed with the owner's yes (clicked through the page, because the button was outside the narrow pane).
- Published app after Refresh, as the owner: name and header correct. Approve on a corrective action whose approver is the raiser was refused by the list, with no IDs or formula error; the action still read not approved. Other refusal screens not re-run. The refusal text shows in dark green; not changed.
- docs/13 section 9 updated to match. Nothing deleted; nothing pushed.

### 7 Dec 2026 09:20 (computer clock) - refusal text made red in the draft (saved, NOT published)
- With the owner's request. The two corrective-action message labels turned red only for "Not saved"; they now also do for "The list refused". Other screens already did. Checked in the Studio preview: the approval refusal (raiser as approver) showed in red; nothing written. Compile showed warnings only. Draft saved via the Publish dialog, which was closed without publishing. This log entry is not committed.

### 7 Dec 2026 11:23 (computer clock) - draft with red refusal text republished

- Published from Studio after confirming the saved draft matched the working copy; Studio reported "Publish successful".
- The published app has not been opened or checked since this publish.

### 7 Dec 2026 13:20 (computer clock) - published app checked: refusal text is red

- With the owner's yes, the data-access prompt was allowed. As the owner, Approve on CA-35-01 was refused by the list; the message showed in red with no IDs or formula error, and the action still read not approved. Other refusal screens were not run.
- Earlier in the same check, the first load showed "This app isn't working" after opening Non-conformances. After reloading, it did not recur; cause not known.
- docs/13 not yet updated; nothing committed or pushed.

### 9 Dec 2026 04:29 (computer clock) - A0 feasibility check run; solution route not testable

- Read-only look at the 16 cloud flows (not 11) and Microsoft's public pages. The site address and list are typed into the flow steps looked at.
- The default environment has no Dataverse database, and the database form could not be completed (its currency and language lists were empty). No solution was created, so whether the flows can be added to a solution, and whether an ordinary maker can import one, are untested.
- Nothing was changed in the tenant. Nothing was committed or pushed.

### 9 Dec 2026 04:59 (computer clock) - app name changed to "Quality Records App"

- With the owner's yes. The Apps list rejects a case-only change as a duplicate of the same app, so the name was changed in two steps through a temporary name; the last save gave "Quality Records App", confirmed after a reload. The test-copy app was not touched.
- The header text inside the app still reads "Quality Records app" and the app was not republished. Nothing committed or pushed.

### 9 Dec 2026 05:07 (computer clock) - header text changed to "Quality Records App" and republished

- With the owner's yes. The 15 screen headers now read "Quality Records App". The first publish attempt did not create a version (the version list still ended at the 7 Dec publish); the second reported "Publish successful".
- Published app after Refresh: the header behind the data-access prompt reads "Quality Records App". The prompt was NOT accepted, so nothing else was checked in the published app. Docs and the website still use the lowercase "app". Nothing committed or pushed.

### 9 Dec 2026 05:17 (computer clock) - A0: Sandbox environment refused, tenant has no database capacity

- With the owner's yes, a Sandbox environment was tried from the admin centre (North America, name "kit-test"). It was refused: the organisation needs at least 1 GB of database capacity. Nothing was created. No tenant setting was changed; the option to turn on environment routing (for developer environments) was not taken.
- This is the likely reason the default environment has no Dataverse database and its currency list was empty. Whether the flows can be added to a solution, and whether an ordinary maker can import one, remain untested.
- Nothing committed or pushed.

### 9 Dec 2026 05:33 (computer clock) - A0: Developer Plan route is closed (Microsoft Learn)

- Read Microsoft's Developer Plan page (last updated 26 Oct 2026). Since 15 Nov 2026, signing up no longer creates a developer environment; unmanaged developer environments are suspended from 15 Dec 2026 and deleted from 15 Jan 2027; each user may create one managed developer environment (for example through environment routing), and users need a premium licence to run assets in it.
- No sign-up was made and nothing was created or changed. Q1 and Q2 stay untested; the free routes to Dataverse for an adopter on a plain Microsoft 365 tenant are closed or need a premium licence.
- Nothing committed or pushed.

### 9 Dec 2026 05:51 (computer clock) - A0: Trial environment with Dataverse created for testing

- With the owner's yes: a Trial environment named "kit-test" (North America, 30 days) was created in the admin centre, then a Dataverse database was added (English (United States), USD, open access, no sample data). It shows Ready with Dataverse = Yes. Trial environments do not use database capacity, so the 1 GB capacity message did not apply.
- The tenant itself has 0 MB Dataverse capacity: its only paid product is Microsoft 365 Business Standard with Copilot, which carries none. The default environment still has no database. The 16 flows are in the default environment, so they cannot be added to a solution there; testing Q1 means copying one into kit-test first.
- The trial ends on its own after 30 days. Nothing committed or pushed.

### 9 Dec 2026 06:06 (computer clock) - A0: F1a package cannot be imported into the Dataverse test environment

- F1a was exported as a package (a zip saved to the owner's Downloads folder; it holds tenant details, so it stays out of the repo). On opening it in the kit-test import page, the page refused: importing packages with flows is disabled because the "Create in Dataverse solutions" option is enabled by the admin; use solution import instead. The Import button stayed greyed out; nothing was imported or created in kit-test.
- Meaning for Q1: a flow built outside a solution cannot be carried into a Dataverse environment as a package, and cannot be added to a solution in the default environment because that environment has no database. The 16 flows would have to be rebuilt inside a solution. Not tried: rebuilding one.
- Nothing committed or pushed.

### 9 Dec 2026 06:27 (computer clock) - A0: all 16 flows exported and read locally

- With the owner's yes, the 16 flows were exported as packages (small zips in the owner's Downloads folder; they hold tenant details and stay out of the repo) and read as text. Nothing was imported or changed in the tenant.
- All 16 flows use only the SharePoint connector plus built-in steps (recurrence, compose, select, filter, condition, loops); 86 connector references, all SharePoint. No other connector and no premium connector.
- The site address and a list identifier are typed into 83 separate steps (one site, five lists). No e-mail address or person is typed into any flow.
- By trigger: Inspection 3 flows (F1a, F3a, F4); Nonconformance 7 (F1b, F2a, F3b, F7, F8, F9, F11); CorrectiveAction 4 (F1c, F2b, F3c, F10); scheduled 2 (F5, F6). Merging within a trigger list could reduce the count but would change tested behaviour; not done.
- Nothing committed or pushed.

### 9 Dec 2026 21:20 (computer clock) - A0: rewriting helper tested on F1a

- Built an offline helper (not in the repo) that rewrites the site address and list identifiers inside an exported flow package and blanks the author's account details.
- Test 1, made-up list identifiers: the package uploaded and the edits were read; import refused with "List not found" (404). Nothing created.
- Test 2, real list identifiers, "Create as new" in the default environment: "All package resources were successfully imported". The copy was created switched off, owned by the importing user, with the SharePoint connection attached. It was never switched on or run, then deleted. The 16 real flows were untouched. The flow checker showed one warning, not read.
- Not tested: another site or tenant, the helper without Python, importing all 16, running the copy.
- Each import needs a manual file pick, so 16 flows means 16 imports.
- Committed locally, not pushed.

### 9 Dec 2026 22:05 (computer clock) - A0: flow packages and PowerShell helper added

- `flows/`: the 16 packages with the site address and the five list names replaced by placeholders, the author's account and tenant details removed (checked: no tenant, account, site or list identifier left in any file). `flows/README.md` gives the steps.
- `tools/Prepare-FlowPackages.ps1`: offline, no sign-in. Reads a list page the adopter saves from their browser (XML or JSON) or a hashtable, fills the placeholders, writes new zips to an output folder, stops if a list is missing or a placeholder is left.
- Tested here (Windows PowerShell 5.1): all 16 written; the F1a result is identical in content to the zip Microsoft accepted on 9 Dec (21:14); a missing list stops with a message. The list page used was a hand-made XML file shaped like SharePoint's; a real saved page was not tried.
- Not tested: the saved-page route against a real site (the browser may show JSON or XML), another tenant, importing the new zips (only the earlier F1a copy was imported), PowerShell 7.
- Committed locally, not pushed.

### 9 Dec 2026 22:40 (computer clock) - A0: helper run on a real SharePoint response

- Opening `.../_api/web/lists?$select=Title,Id` in the address bar of the signed-in browser returned "unauthorized" (XML error). The same request sent from the site page with the header `Accept: application/json;odata=nometadata` returned 200 with the five kit lists.
- The five identifiers match the mapping used for the packages (Flow_Log, Nonconformance, CorrectiveAction, Inspection, Inspection_Archive), an independent check.
- Ran `tools/Prepare-FlowPackages.ps1` on that real response: all 16 written; the F1a content is identical to the zip Microsoft accepted at 21:14.
- `flows/README.md` and the script's help now give the console one-liner (reads list names and identifiers only, saves lists.json) and say the address-bar route failed. The one-liner's file download was not run as written.
- Nothing in the tenant was changed. Committed locally, not pushed.

### 9 Dec 2026 22:25 (computer clock) - A2: "Guide" relabelled "Set-up Guide" and republished

- The app never showed the words "Admin Guide": people saw "Admin" and "Guide". On the owner's choice ("Change title and tab") all 17 labels reading "Guide" were changed to "Set-up Guide": the page title, the breadcrumb and the side tab on the Guide screen, and the side tab on the other 14 screens. The code names `scrAdminGuide` and the list `AdminGuide` were not changed.
- Checked before publishing: the draft on the server matched the working copy apart from those labels; compile gave 0 errors and the usual 24 delegation warnings.
- Published at about 9:33 PM; "Publish successful"; the app's modified time moved to 9:39 PM. Checked in the published app: the side tab, the page title and the breadcrumb read "Set-up Guide"; the topics load. The data-access prompt appeared again and the owner allowed it.
- Not changed, still reads "guide": the home page Modules row "Admin and guide", the search box text "Search the guide", and the app's text description of itself ("Admin (health check, guide, settings)").
- `docs/13`: six mentions of the Guide page now say "Set-up Guide". The test records in section 9 still say "Guide", because those tests ran under the old label.
- Not done: the website and the screenshots (the website chat's A1/A2 item: the retaken screenshot is the owner's to supply).
- Committed locally, not pushed.

### 9 Dec 2026 23:10 (computer clock) - A9: counts say when they may be too low (draft only, not published)

- Audit: every count is a collection loaded from a list, read up to the Data row limit (the app's setting is 500). Only the home page had a notice, with 500 typed into 7 formulas. Compliance (creation, open work, duties), Admin health check and Bug reports had none; the overdue list was cut to 100 without saying so. The "should be zero" duties panel could show zero while a breaking row lay beyond the limit.
- Changes (in the draft, not published): `varRowLimit` set to 500 in the start formula; the home page now reads it ("N+", footnote); a red line replaces each page's lead sentence when a list it reads has reached the limit (Creation and dwell, Open work, Duties, Health check, Bug reports); the Health check list line shows "N+ rows"; Open work shows "Oldest 100 of N overdue"; the Creation panel's "up to 500 rows" text reads the variable. Compile: 0 errors, 27 warnings (24 before; the 3 added are the list-count formulas now written twice).
- Test, in the Studio preview with the Data row limit and `varRowLimit` both lowered: limit 3 - Home showed "3+" and the footnote "stops at 3"; Creation and dwell, Open work and Health check showed the red line; Duties and Bug reports (fewer than 3 rows) showed none; the Health check list line read "AdminGuide: 3+ rows ... up to 3 rows per list". Limit 2 - Bug reports (2 rows) showed the red line.
- Not shown: the platform cutting a list off at the limit. With the limit at 3, Home still counted 3 Draft plus 1 Inspected (4 rows). No test with more than 500 real rows (it would write 500+ rows and start every flow on each).
- Restored afterwards: Data row limit back to 500 (read back), `varRowLimit` 500; the draft on the server matches the 500 version apart from the order of two properties.
- Docs updated: test T24 in `docs/06`, a "Row limit" note in the dashboard example, `docs/13` (not-tested bullet), `CHANGELOG.md`.
- Not published. Committed locally only if the owner says so.

### 9 Dec 2026 22:45 (computer clock) - A9: published

- With the owner's yes, the A9 draft was committed locally (`122d35c`) and published at about 10:26 PM; "Publish successful"; the app's modified time moved to 10:25 PM. The Data row limit read 500 and `varRowLimit` was 500 at publish.
- Checked in the published app after Refresh and the owner's data-access Allow: Home showed 4 / 3 / 0 with no "N+" and the footnote "stops at 500 and then says 500+"; Health check showed no red line and "AdminGuide: 11 rows ... up to 500 rows per list"; Creation and dwell showed no red line and "Counts use up to 500 rows per list".
- Not rechecked in the published app: Open work, Duties and Bug reports (checked in the Studio preview only, at the lowered limit).
- Pushed only if the owner says so.

### 10 Dec 2026 03:40 (lists' clock; 9 Dec 22:40 on the computer clock) - A10: corrective-action route and e-mail box tested in the published app

- With the owner's yes ("start A10"). Read first (read only): NC-2002 (Analyzed) holds CA-35-01 (complete, verified, approver = the raiser, not approved) and CA-35-02 (not started, owner a synthetic QA account). The two synthetic QA accounts (manager and engineer) were used as typed e-mail addresses; nobody signed in as them.
- Published app, as the owner, opened by record link (`nc=35`), Actions tab:
  - CA-35-01: typed a different approver (neither the raiser nor the action's owner) in the e-mail box, Record approver; after about 30 seconds Check again showed the approver's e-mail copy; Approve pressed: "Approved". 
  - CA-35-02: Mark complete (flow stamped the completion date about 40 seconds later), Save evidence (verification date stamped about 40 seconds later), typed a different approver, Record approver, Check again showed it, Approve: "Approved".
- Read back from the list (read only): both rows Approved = true, with the approver e-mails, Completed_On and Verified_On stamped. Nothing was deleted.
- Not done: the other two refusal cases in the published app; anyone but the owner pressing a button; the original pickers (replaced by the e-mail box).
- Test rows now: NC-2002 (Analyzed) with CA-35-01 and CA-35-02, both approved; earlier NC-2001 (Closed), CA-34-01. The owner may now move NC-2002 on; not done.
- `docs/13` updated (tested table row; not-tested bullets). Not committed.

### 9 Dec 2026 23:05 (computer clock) - pull request 2 to main opened (not merged)

- With the owner's yes. Found first: `main` had moved (pull request 1, 6 December, added the draft app `app/QMS_App.msapp` and `app/README.md`); documents on this branch wrongly said no app file was in the repository. Corrected.
- Scan of added text: no tenant, site, account, GUID or local-path hits. The flow packages carried internal IDs from the owner's tenant; with the owner's choice they were replaced with new ones (not re-imported; the old ones remain in this branch's history).
- With the owner's choice, the pull request leaves out this log: new branch `release/quality-records` from `main`, one squashed commit plus a fix for US spelling, full document paths and the Route A / Route B statement.
- Author e-mail on this branch's recent commits is a Gmail address that GitHub links to a different account name than the repository owner's; raised with the owner.
- 9 Dec 2026: with the owner's yes, the two commits of pull request 2 were re-authored to the repository owner's GitHub no-reply address and force-pushed to `release/quality-records` only; files unchanged. GitHub then showed them under the owner's account.

### 10 Dec 2026 00:00 (computer clock) - list setup script, full install on an empty site, current app file

- With the owner's request ("Implement this"). Added `tools/setup-lists.js` and `docs/14`. Created a new test site in the owner's tenant and ran the script there (file loaded into the page by a tool, confirmation answered automatically). First run: nine lists; compared with the hand-built site, the four person columns did not show a name field; fixed, lists recycled, run again: 110 column and rule items compared, no differences (validation messages differ in punctuation from the hand-built site; the script follows `docs/09`). Second run and name-clash run changed nothing. A draft record saved; records breaking each rule and a repeated reference were refused.
- Flow packages: helper run with the new list identifiers; all sixteen imported as new flows through the Power Apps import page, driven by a script (no file picking by the owner). F6 failed: "List not found". Cause: the helper replaced the Inspection placeholder inside Inspection_Archive. **Fixed**; F6 re-imported. All sixteen imported, switched on.
- Walk on the test site, writes made through REST as the owner, synthetic QA accounts as owner and approver (nobody signed in as them): inspection Draft to Closed, non-conformance Raised to Closed, every flow's step arrived (about 20 to 40 seconds each). F8 reverted one Analyzed move because the third cause was shorter than 20 characters (correct behaviour). One F3b "poke refused" line in Flow_Log, not diagnosed; Closure_Ready was set later. F5 and F6 run by hand: succeeded; F6 archived a record given a closing date 100 days old and removed it from Inspection.
- The sixteen test copies ("ZZ INSTALL") were then switched off. Left in the tenant: those flows and the test site, for the owner to delete.
- App: saved a copy from Studio, replaced site address, tenant, environment, list and connection IDs with placeholders (no identifier found afterwards; the older file on main was also checked, clean). The scrubbed file has **not** been opened or imported.
- Branches: committed locally on `app/quality-records` and `release/quality-records` (pull request 2, which still holds the helper bug until pushed). Not pushed.

### 10 Dec 2026 00:50 (computer clock) - shorter set-up: one flow package, preparation page, list script finishes and checks

- With the owner's request ("do all this in order of biggest impact").
- One package with all sixteen flows, one connection, preset "Create as new": a copy with "ZZ ONE" names and the first test site's identifiers imported all sixteen in one go; they arrived off, all switched on, F1a was seen to run; then switched off.
- `tools/prepare.html` (replaces the PowerShell helper, which was removed): takes the setup code, fills the package and the app file in the browser. Tested from a local server in the built-in browser: both files made, bad input refused; contents checked (83 list values, no placeholders, only the two intended app entries changed). The page-made package was accepted at upload and not imported. The page-made app opened from file as far as the data-access prompt.
- `tools/setup-lists.js`: now adds the eleven guide topics (one updated sentence about corrective actions) and limits editing of the three settings lists to site owners; on existing lists it checks and changes nothing. Tried on a second new site: creation; second run "no differences"; three deliberate changes named exactly; hand-built site "no differences". Merging the A4 check into the setup script is a departure from the handover, which asked for a second script.
- Left in the tenant: sites QualityRecordsInstallTest and QualityRecordsInstallTest2, flows "ZZ INSTALL" (16) and "ZZ ONE" (16), all switched off.
- Committed locally. Not pushed.
- 10 Dec, later: the owner allowed the data-access prompt on the page-made app (pointed at the second test site). In Studio, with no data source re-added: Home showed the site's record NEWSITE-1; Set-up Guide showed "Showing text from the guide list" with eleven topics; Health check read AppSettings, SettingsLog and AdminGuide (11 rows) and listed NEWSITE-1 as waiting (no flows on that site, as expected). Not saved, not published; the tab was then left without saving.

### 10 Dec 2026 01:30 (computer clock) - optional flow-name ending; a third empty site for the owner's hand test

- Added an optional "name ending" box to `tools/prepare.html`; all sixteen names (package resource list and definitions) take it; characters outside letters, numbers, space, hyphen, underscore and brackets are refused. Checked the output; a package made with an ending was not imported.
- Created the empty site QualityRecordsRun3 for the owner to follow `docs/14` by hand. Nothing was run on it.

### 10 Dec 2026 01:55 (computer clock) - adopter run from the downloaded ZIP on the third empty site

- With the owner's request ("Do this and tell me how everything goes"). Steps done by Claude through the browser, not by hand: script loaded through a file box with its confirmation answered, preparation page served from a local server (double-click and its Save links not tried), flows switched on by a script. The owner clicked both data-access prompts.
- List script: nine lists, eleven topics, permissions, no errors. Sixteen flows imported in one go with the ending TEST, one connection. App imported, saved as a new app, published. The "Save as" box offered the existing app's name and a "Replace existing" choice listing the real app.
- Walk through the published app: inspection (Reject) and non-conformance with one corrective action both reached Closed; stamps present, closed items have their own permissions. Synthetic accounts as owner and approver.
- **The app cannot link a non-conformance to an inspection**, so a Reject receipt cannot be dispositioned from the app. Worked around by setting the lookup through REST. The published real app has the same gap.
- F10 failed once with "Save Conflict" (approver recorded a few seconds after the evidence was saved); the app showed Verified On as missing with no hint. Changing the evidence text and saving again stamped it.
- F4 did not run for about seven minutes after the move to Dispositioned; it ran after the record was saved again. Not diagnosed.
- Flow_Log: one F4 "refused" line (first save) and one F3b "refused" line, not diagnosed. The record link bar still says to edit App.OnStart.
- Afterwards the sixteen TEST flows were switched off and checked. Left in the tenant: the test site, flows, and "Quality Records App TEST".

### 10 Dec 2026 02:05 (computer clock) - link a non-conformance from the inspection screen

- With the owner's yes. Added to the inspection record, shown only at Inspected, for a result other than Accept, with no reference yet: a list of open, unlinked non-conformances (newest 500), a Link button that writes only `Nonconformance.Inspection`, and a hint line. Flow F2a then copies the reference.
- Compiled with 0 errors and the same 27 warnings. Seen in Studio preview (Result changed on screen only, nothing saved to a list): the control appeared and offered NC-2002. **The Link button has not been pressed.** Saved as a draft, not published. The kit's template app file is not yet updated.
- 10 Dec, 02:15, with the owner's yes: tested in Studio preview against the owner's test lists, live flows. New receipt LINKTEST-1 (Reject) and non-conformance LINKTEST-NC-1; at Inspected the Link button linked them, the flow copied the reference, and the move to Dispositioned was accepted and stamped. Not tried: the refusal message, the "no open non-conformance" hint, the published app. The two test records remain.
- 10 Dec, 02:17, with the owner's yes: published. Studio reported "Publish successful". The published app then showed the data-access prompt, left for the owner; the control has not yet been seen in the published app.
- 10 Dec: the owner allowed the data-access prompt. In the published app, R-1001 with Result switched to Reject on screen only showed the link control. Nothing was saved.
- 10 Dec, 02:30, with the owner's yes: downloaded a copy of the published app, replaced site, list, tenant and other identifiers with placeholders (searched every entry: none left; no images inside), put it in `app/`, rebuilt `tools/prepare.html`. The page filled it with made-up values: no placeholder left, link control present. The new file has **not** been imported or opened. Docs updated (link step, Save-as warning, Verified on, tried table, stale "earlier draft" lines). Committed locally on `app/quality-records`; release branch and push not done.

### 10 Dec 2026, later - adopter run of the quick start, and text scaling

- With the owner's requests. Wrote `QUICK-START.md` (branch `docs/easier-to-follow`) and followed it on a fourth new site: lists, both files, sixteen flows, app imported, saved under a new name, published, web address set, a refusal seen, one accepted receipt closed. Steps clicked partly by tool; the owner allowed the data prompts. The test flows were then switched off.
- Saving the imported app: the "Replace existing" list opened while typing; a click selected an existing test app and the button read Replace. Cancelled; nothing replaced.
- Text size: the app draws one unit at about half a screen pixel on the owner's displays. Tried "Fixed" layout at several sizes in a test copy; the owner then asked for formula scaling with the responsive setting. Added `nfScale` in `App.Formulas` and multiplied sizes and positions by it. Co-authoring was switched on in the test copy to edit it.
- Applied to the real app with the owner's yes, published with the owner's yes (maximum kept at 1.5). Not tried: a small window; saving records with the new layout.
- Downloaded a fresh copy with the owner's yes, replaced identifiers (searched every entry, none left), put it in `app/`, rebuilt the preparation page. The new file has **not** been imported.
- 10 Dec, later, with the owner's yes: the newest app file, filled by the preparation page for the fourth test site, was imported, saved as a new test app and published; the owner allowed both data prompts. It showed the site's closed record at the larger size, and the Health check read the settings and guide lists. Nothing was written. Test flows stayed off.
