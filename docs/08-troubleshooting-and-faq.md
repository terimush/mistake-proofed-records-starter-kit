# Troubleshooting and FAQ

Two halves. The failures you will hit while building this, and the questions a skeptical quality manager or
an auditor will ask — answered honestly rather than favorably.

Route A means SharePoint lists + Power Apps + Power Automate; Route B means Dataverse. Read "Choosing your
platform" in [Implementation guide](03-implementation-guide.md) first — several answers turn on which one you are running.

---

## 1 · Troubleshooting

### I can't find Validation settings

**Symptom.** You open List settings on a list you have just built, ready to paste formula 1 from
[Building it on Microsoft Lists](09-microsoft-lists-build.md) §3, and there is no *Validation settings* link. Column validation may be
there; the list-level one is not.

**Cause.** The list was created under **"My lists"** in the Microsoft Lists app. Those are personal lists,
and Validation settings do not exist on them. They exist only on a list that lives on a SharePoint site. The
Lists app makes no distinction on screen, which is why this is the first wall people hit — the first build
of this kit from its own instructions made it a pre-flight check for that reason, and it is now the boxed
warning at the top of [Building it on Microsoft Lists](09-microsoft-lists-build.md).

**Fix.** Move to a site list. Open (or have someone create) a SharePoint **team site**, make sure you are an
owner of it, and create the three lists **from the site**, not from the Lists app's home page. Then build
the columns again, with the settings in [Building it on Microsoft Lists](09-microsoft-lists-build.md) §4 step 3, and paste the formulas.
There is no setting that converts a personal list into a site list, and the flows in §4 will need to be
pointed at the new lists in any case.

**Data you have already entered.** Two honest options. If it is test data, discard it; you were about to
run [Validation and test plan](06-validation-and-test-plan.md) against a fresh list anyway. If it is real data, export the
personal list to Excel, create the site lists, and import — but read the note in [Building it on Microsoft Lists](09-microsoft-lists-build.md) *"Why this
document exists"* first: bulk-import paths are documented to behave differently from ordinary writes, so
records that would fail validation may land anyway. Import them all at `Draft`, which every formula excuses,
and let the users advance each one through the gate; and treat the personal-list period as unvalidated in
your records, because it was. Do not leave the personal list in service alongside the site list while you
decide — two copies of the same records is how the wrong one gets updated.

### The flow triggers itself in a loop

**Symptom.** One record edit produces dozens or hundreds of flow runs, seconds apart. Everything slows down
and the platform eventually starts refusing requests.

**Cause.** The rule that reverts an invalid stage change writes to the record that triggered it. That write
satisfies the trigger, which runs the rule, which writes again — Microsoft's documented infinite trigger loop
anti-pattern, which [Implementation guide](03-implementation-guide.md) warns about. Power Automate flags it when you save the
flow, and the warning is correct.

**Fix.** Turn the flow off and let the queued runs drain, then use both mechanisms. Put a **trigger
condition** on it so it fires only on the transitions you care about — typically when `Stage` has changed and
the modifying identity is not the service account your rules run under. Add a **Terminate** action that stops
the run when the flow detects it is reprocessing its own write. Do it in a sandbox first.

### My flow runs every thirty seconds and every run succeeds

**Symptom.** The run history shows a run every half-minute or so against a record nobody is touching, and
every one of them is green. Nothing errors, the record looks right, and the version number on it is in the
hundreds or thousands. Sooner or later the tenant's trigger quota switches the flow off.

**Cause.** The trigger condition names a column by a key the connector is not using. A column created
through the UI with an underscore in its name has the encoded internal name `Inspector_x005f_Email`; which
form the SharePoint connector's trigger body carries depends on how the column was created and on the
connector, not on what the list settings page shows, and in the kit's tenant it was the plain
`Inspector_Email`. A condition written against the wrong one does not fail — the reference resolves to
null, `coalesce()` turns null into an empty string, and a guard such as "run only when the person column and
its shadow disagree" is then true on every save, including the flow's own write. The kit's own first build
had exactly this: F1a ran itself for two days and pushed one test record to version 2,938 before anyone
looked. Every run succeeded, which is why it hid.

**Fix.** Switch the flow off and let the queue drain. Open the trigger output of any one run and read the
column keys exactly as the body shows them — that is the only place the truth is, not the list settings
page. Rewrite the condition with those keys; the corrected expressions for the four Gate 1 flows are in
[Building it on Microsoft Lists](09-microsoft-lists-build.md) §4, *Trigger conditions and the F2 write*. Then run
[Validation and test plan](06-validation-and-test-plan.md) T17 — one edit, exactly one run, then five minutes of silence — before
you switch the flow back on. Never write a trigger condition against a key you have not read back from a
real run.

### My flow is switched on, the checker is clean, and it never runs

**Symptom.** The flow's Status is On, the flow checker reports no errors, the trigger points at the right
list, and the run history is empty — or has not moved since the last time the flow was edited. You make the
change the flow is supposed to react to and nothing happens. There is no error anywhere, because nothing
ran.

**Cause.** Almost always the trigger condition. This is the quiet twin of the thirty-second loop above: the
same class of wrong guard, resolving the other way. Two causes account for the ones found in the kit's own
build. First, **a column that is null on an item is absent from the trigger payload altogether**, not
present-and-empty — so a guard of the form "run while this shadow column is still blank" asks about a key
that is not in the body in exactly the state it is meant to catch, and never fires. Second, **an expression
that resolves inside an action can still resolve to null in a trigger condition**: one flow's guard tested
`body/Inspection/Id` and never ran, while an action in the same flow resolved that identical path to the
parent's Id on the run that finally happened. Do not reason about which paths "should" work — two flows in
this kit disagree about that in the same tenant, and the reason was never established.

**Fix.** Isolate the guard before you theorize. Remove the trigger condition, save, make the change again,
and see whether the flow runs. If it does, the condition was the fault and the body of the flow is fine.
Now open that run's trigger output and read which keys are actually present. Write the new guard against
keys that are always there — `Modified` and `Created` are, and `@equals(body/Modified, body/Created)` is a
sound "on creation only" guard which is also loop-safe, because the flow's own write changes `Modified`.
Then run [Validation and test plan](06-validation-and-test-plan.md) **T18** to prove it fires and **T17** to prove it does not
loop. Do not leave a flow condition-free while you think about it: with no guard, a flow that writes to its
own list will loop.

**The habit that prevents it.** Treat an empty run history as a defect until proven otherwise. A flow that
has never run has never been tested, whatever its Status says.

### The completion timestamp keeps moving

**Symptom.** `Completed_On` was stamped correctly when the action was marked complete. Later, someone edits
an unrelated field — a note, a description — and the timestamp changes to the time of that edit. The record
now reports a completion time that tracks whoever touched it last.

**Cause.** The stamp expression has an "already stamped?" test, and that test is reading a key that resolves
to null, so it is always true and the flow re-stamps `utcNow()` every run. In the kit's own build the cause
was an action expression still naming the encoded `Completed_x005f_On` while the trigger condition beside it
in the same flow had been corrected to the plain key during an earlier pass. Symptom-led fixes leave
siblings behind.

**Fix.** Search the **whole** flow definition for the encoded form of that column name — trigger conditions
and action expressions both — and correct every hit, not just the one you were looking at. Then run
[Validation and test plan](06-validation-and-test-plan.md) **T19**: stamp it, then edit an unrelated field, and confirm the stamp
does not move. This fault is invisible on the first save, so a test that stops after one edit will pass a
broken flow.

### The reverse lookup on the inspection never fills

**Symptom.** F2a runs and succeeds, `NC_Reference_Text` is written correctly onto the inspection, but the
inspection's `Nonconformance` lookup stays blank — or keeps whatever it already held — however many times
the flow runs.

**Cause.** The `Nonconformance Id` chip on the *Update item* card is wired to the parent's own existing
value, `outputs('Get_parent_inspection')?['body/Nonconformance/Id']`, so the flow writes back what was
already there. That is the wrong source: the value the reverse lookup needs is the non-conformance that
triggered the flow. The kit's own first build was wired this way, and it was found on review rather than in
testing — the flow had not yet been run.

**Fix.** Set `Nonconformance Id` on the Inspection write to `triggerBody()?['ID']` — the non-conformance's
own ID from the trigger, never anything from *Get parent inspection*. Keep the required fields (`Reference`,
`Quantity_Received`) copied back from the parent so the update is a legal item, and check the condition's
second row compares the parent's `Nonconformance/Id` against `triggerBody()?['ID']` as well, or the flow
will never decide the lookup is stale. The full wiring is in [Building it on Microsoft Lists](09-microsoft-lists-build.md) §4.

### Someone set `Stage` directly and the gate never ran

**Symptom.** A record sits in `Closed` with no result, no inspector and no timestamp. Nothing refused it.

**Cause — and read this before you conclude it is the platform.** If you built the formula in
[Building it on Microsoft Lists](09-microsoft-lists-build.md) §3, **most of that record cannot exist** — the missing result and the
missing inspector are both refused by clause 1. The missing *timestamp* is a different matter and is not
refused by anything: `Inspected_On` is stamped by flow F4 after the save, and §4 of that document explains why
no formula can require it. So a blank timestamp on its own means F4 is not running; a blank result or
inspector means the formula is not doing its job. Clause 1 requires the quantity checked,
the result and the inspector at every stage past `Draft`, whichever client submitted the item. So this
symptom means one of three things, in order of likelihood: the validation formula is not on the list at all,
or it was overwritten (a list holds **one** formula, and adding a second replaces the first), or the columns
it names do not match the list's display names exactly, in which case it never evaluated the way you think.
Check those three before anything else.

What *is* the platform: SharePoint's smallest unit of permission is the item, not the column, so there is no
supported way to make `Stage` read-only to someone who can still edit records. Anyone in grid view, an import
or another client can write it. That is why the gate is written as a rule about which *states* are legal
rather than as a lock on the column — the write succeeds and the resulting item is refused.

**Fix.** On **Route B**, enable column security on `Stage` and grant Update through a Column Security Profile
only to the service identity your rules run under. That closes it properly.

On **Route A** you cannot stop the write by permission — but you can make the resulting item illegal, which
is usually enough. Write the gate as a list validation formula stating what must be true of a record *at*
each stage rather than what must happen during a transition, and the server refuses the item whichever client
submitted it, grid included. [Building it on Microsoft Lists](09-microsoft-lists-build.md) §3 has the formula shape. What remains
genuinely open on Route A is altering a field after its stage has passed, so write that one down rather than
explaining it away, and lock the record at closure.

### Timestamps are wrong, or in the wrong time zone

**Symptom.** `Inspected_On` shows a time hours ahead of the inspection, or a record appears to have been
inspected tomorrow.

**Cause.** Almost always this is correct data displayed badly. The platform stores date/time values in UTC
and renders them in the viewer's time zone — reliably so on SharePoint, and on Dataverse depending on the
column's date/time behavior, which is fixed when the column is created and awkward to change afterward.
Where the conversion applies, a record stamped at 14:00 local shows as 18:00 or 19:00 in an
export. That looks wrong and is not.

**Fix.** Set the time zone in your app, view and report layer rather than converting the stored value, and
label exported columns as UTC so nobody re-converts them. Do not respond by adding a user-typed local date. A
system-set UTC value rendered in local time records when something happened; a user-typed local date records
what someone remembered or preferred, which defeats the pattern. [The data model](01-data-model.md) is explicit that
`Due` is the only date a user types, because it is a plan rather than evidence. If a rule really is stamping
a converted value, fix the rule and raise the correction as a new record rather than editing the old ones.

### Two people share a display name, so the self-approval check can be defeated

**Symptom.** Gate 3 passes when approver and raiser are the same human, or refuses when they are two
different people sharing a name.

**Cause.** The comparison reads display name rather than directory identity, and display names are not
unique: two employees called Person A compare equal.

**Fix.** Compare the directory identifier the platform resolves behind the person column, not the text it
renders. If the comparison reads a string a user could type, you have a text column where
[The data model](01-data-model.md) calls for a person column. Fix the column type first, then the comparison.

### The gate refuses with an unhelpful message and people stop trusting it

**Symptom.** "Validation failed." Inspectors start calling the system broken, and records entered per day
quietly fall.

**Cause.** A refusal that does not name what is missing is indistinguishable from a fault, and people work
around a gate they find arbitrary far sooner than one they understand.

**Fix.** Every refusal names the missing evidence in the inspector's vocabulary — *"Cannot mark inspected —
record the quantity checked, the result, and who inspected it"* rather than a rule identifier. The messages
in [Incoming inspection example](../examples/incoming-inspection-checklist.md) are written to be copied. Build the courtesy layer too: gray
out the advance control and show what is still needed, so a refusal is rarely a surprise.

### Records advance but the locked fields are still editable

**Symptom.** A record reaches `Inspected` and the inspector can still change `Result`.

**Cause.** Either build step 4 was not really completed, or you are on Route A, where it cannot be.

**Fix.** On **Route B**, resist the obvious answer. A Column Security Profile cannot do this: it applies to
every row in the table, so revoking Update to lock a passed stage locks the same column on records still in
`Draft`, and it cannot secure a person or lookup column at all. Implement it as a server-side rule that
rejects any update to a gated column when `Stage` is past the gate that required it — conditional, per
record, and it covers the person columns. See [Implementation guide](03-implementation-guide.md) step 4. On **Route A** you
can only drop the fields from the form once the stage advances,
which an editor in grid view goes around. Editable history is the first of the three mistakes in
[The hard-gate pattern](02-hard-gate-pattern.md) §3, and on Route A you carry it knowingly — write that down.

### Everything slows down once volume rises

**Symptom.** Flows queue, runs are delayed by minutes, and lists are slow to open.

**Cause.** Usually a flow retriggering more than it needs to, an unindexed view over a grown list, or tenant
request limits being approached.

**Fix.** Narrow the trigger conditions. Index the columns you filter and sort on, particularly `Stage` and
`Reference`. Return fewer rows per view — an inspector needs today's open receipts, not four years of closed
ones — and archive closed records on a schedule. If limits still bite, you have outgrown the pilot.

### Someone deleted a record instead of closing it

**Symptom.** A reference number people remember has no record behind it, or a sequence has a gap.

**Cause.** Delete permission was left with ordinary users, the default when the list was created.

**Fix.** Try to recover it, but check which route you are on before you assume you can. SharePoint has a
two-stage recycle bin that retains deleted items for a limited period. Dataverse does **not** keep deleted
rows by default — an administrator has to have enabled record retention beforehand, only records deleted
after it was switched on can be restored, the retention window is capped at **30 days**, and several table
types are excluded from it entirely. Confirm which of those is true for your environment now rather than at
the moment you need it. Where recovery is possible, act
immediately. Then remove delete permission from everyone who does not need it, and give people a supported
way to void a record — a `Cancelled` value on `Stage`, with a required reason. People delete records because
there is no legitimate way to say one was raised in error, and a system with no such path gets corrected by
deletion.

⚠ **Adding that value takes three changes, not one, and the formula is the one people miss.** A receipt raised
in error has no quantity checked, no result and no inspector — which is exactly the record clause 1 refuses at
any stage other than `Draft`. So `Cancelled` has to be excused the same way `Draft` is, in **both** of the
first two clauses:

```
IF( OR([Stage]="Draft", [Stage]="Cancelled"), TRUE, ... )
IF( OR([Stage]="Draft", [Stage]="Inspected", [Stage]="Cancelled"), TRUE, ... )
```

Add the value to the choice column (fill-in choices are off, per [Building it on Microsoft Lists](09-microsoft-lists-build.md) §4 step 3,
so it will not appear by itself), require the reason in the app rather than in the formula — one list, one
message — and remember that on Route A the user sets the stage, so "set through a rule" is Route B language.
Without the formula change the only way to cancel an erroneous record is to fabricate a complete inspection
first, which is worse than the deletion you were trying to prevent.

Note the boundary honestly. No records system is beyond alteration by a sufficiently privileged
administrator; someone with tenant-level rights can remove a record and its history on either route. What you
build constrains ordinary users and leaves a trail for everyone else. That is a real control, not an absolute
one, and should never be described as one.

---

## 2 · FAQ

**Can I do this in Excel?**
You can model it. You cannot enforce it. A spreadsheet can lay out the columns and refuse an entry with data
validation, but gives you no rule that runs on the data regardless of who wrote it, and no history ordinary
users cannot edit. Anyone can unprotect a sheet, retype a date, or email a copy that becomes the new master.
If that describes where you are today, run the two checks in [The hard-gate pattern](02-hard-gate-pattern.md) §5 against it
first.

**Is this validated software?**
No. It is a documented pattern in markdown files. Nothing here has been validated for any purpose and no
validation evidence comes with it. If your sector requires computerized-system validation, that obligation
falls on what you build. See [Disclaimer](../DISCLAIMER.md) in the repository root.

**What do I tell an auditor this system does?**
Roughly: *"Inspection and non-conformance records are created while the work is happening, cannot advance
without the evidence each stage requires, and carry system-generated timestamps and resolved user
identities."* Then give the written list from build step 7 of which cheats your build blocks. On **Route A**
two claims are not supported: that the stage column is protected, and that earlier stages lock. Do not make
them.

**Do I need Dataverse?**
Probably not, and the question is narrower than it looks. Route A enforces the gate conditions themselves:
list validation is evaluated by the server on save, so a record cannot reach a stage without the evidence
that stage requires, whichever client wrote it. That is a defensible thing to show an auditor, provided you
describe it accurately and can produce the test results from [Validation and test plan](06-validation-and-test-plan.md).

What Route A cannot do is stop a field being altered *between* stages, because there are no column-level
permissions on that tier. So the question is: does anyone need to prove a record was not changed mid-process,
as opposed to proving it was complete at each stage? If yes, that is a premium license — Dataverse on the
Microsoft stack, or any platform with server-side rules and field-level permissions. If no, there is nothing
to buy.

**How is this different from our ERP's NCR module?**
Often it is not, and that is the useful answer. Check one thing: does the module enforce on the data, or only
hide buttons on a screen? If it genuinely refuses a status change without the required evidence, whatever
client attempted it, use it and ignore this kit. Use this pattern where there is no such module, where it is
priced beyond what you can justify, or where it is a form with a status field.

**Will this make us ISO 9001 certified?**
No. It helps you evidence a subset of clauses — 7.5, 8.4.2, 8.5, 8.6, 8.7 and 10.2, mostly. A certificate
also depends on context, leadership, planning, competence, calibration, internal audit and management review,
none of which this touches; [Compliance mapping](04-compliance-mapping.md) sets out both sides of that boundary. The same
goes for CMMC — this is a quality-records pattern, not a security control set.

**How many gates should we have?**
Few and load-bearing. Three that matter beat eleven that do not. Friction that protects nothing gets routed
around, which costs more than that gate — it teaches people that gates in general are worked around. Add one
only where skipping the step would cause real harm.

**Can we back-date a record we forgot to enter?**
No, and this is the question that most tests whether the point has landed. The value of an enforceable record
is that its chronology is trustworthy. A record entered on Thursday for work done on Monday, stamped Monday,
is a false statement inside an evidence system, and one of them makes every other timestamp arguable.

Instead: create the record now, with today's system timestamp, and state in the notes what happened, when,
and that it was entered late. That is a truthful late record and it is defensible; an overwritten timestamp
is neither. The same holds for corrections — a genuine correction is a new versioned record carrying a
reason, never an edit over the top of the old one.

If you need this often, the finding is not about the software. Retrospective entry is what the distribution
and dwell checks detect, and the failure the pattern exists to prevent.

**A clause in my validation formula never seems to fire, and the formula saved without complaint.**
Check the *values*, not the column names. Validation settings refuse to save a formula naming a column they
cannot resolve, so a mistyped column announces itself immediately. A literal the column cannot hold —
`Stage="Inspected"` where the choice was created as `Inpsected` — is not a resolution error and saves happily.
The clause then evaluates false for ever, and which way the gate breaks depends on where the clause sits: an
exemption that never matches makes the gate *tighter* than you specified, which no test looking for an improper
save will find. Read every literal against the column's configured choices character by character, and run T20
in [Validation and test plan](06-validation-and-test-plan.md). If you have to rename a choice value, check for stored uses first —
existing records keep the old string, so the rename repairs the formula and breaks the data in one stroke.

**A control failed, and the flow's run history shows a green tick.**
That is what a handled failure looks like. If the flow catches its own refused write and logs it — which is what
[Building it on Microsoft Lists](09-microsoft-lists-build.md) asks every flow to do — the run completes successfully, because the failure
was handled. The run history is telling you the truth about the *flow*; it says nothing about the *control*.
Two consequences. Read the log list, not the run history, and give that a named owner and a named day in
[Rollout runbook](05-rollout-runbook.md). And check that your flow does more than log: when a corrective write to a shadow
column is refused, the flow must write the record back out of the approved state in the same update, so the item
becomes legal and visibly un-approves itself. A refusal that is logged and left is a record that still looks
approved, and it will query clean against the shadow columns for ever.

**Two of my flows write the same column and one keeps undoing the other.**
Count the writers before you count the bugs. A flow's trigger binds to one list, so any rule that has to be
re-evaluated when three different lists change becomes three flows — and if each of them writes the answer, the
column is owned by whichever ran last. Nothing fails: both runs report Succeeded, neither write is refused, so
neither is logged, and the only place the fight is visible is the item's version history. This is not a rare
race; it happens on every edit. **One column, one writer.** Give the other flows a timestamp column to touch
instead, and let the single writer recompute from it. [Building it on Microsoft Lists](09-microsoft-lists-build.md) works this through for
`Closure_Ready`, which is where it was found.

**A field in the flow designer will not let me clear or edit what is already in it.**
It is not you. The parameter editors accept insertion and nothing else — Backspace, Delete, Ctrl+A and
Shift+Arrow selection are all ignored, and typing always inserts at the caret. To change a value, remove the
whole parameter and retype it: use the token chip's own **Delete** button inside the field, the per-parameter
**Remove parameter 'X' and its value** button, or, in a condition row, the row's **More commands → Delete**. A
removal only sticks after a real focus *and* blur — click in, type, press Tab. Two more that waste an evening:
renames commit on **Save**, not on blur, so an expression naming an action has to be written against the
post-save name; and a token editor mounts asynchronously, so click, wait about two seconds, then type, or the
keystrokes vanish and the save fails on a required parameter that looks filled in.

**The designer refuses to save a `Select` whose Map is an expression.**
In text mode the Map is validated as JSON, so `@item()?['ID']` — legal for `select` in the underlying
definition, and shown correctly in Code view the whole time — fails at save with "Enter a valid JSON", and the
field cannot be switched back to key/value mode while it holds that value, so the action has to be deleted and
rebuilt. Use key/value mode with a single key. The output is then `[{"id":1}]` rather than `[1]`, which is
fine — `intersection()` compares those objects structurally.

**`Grant access` will not accept a SharePoint group. It says "Enter a valid email".**
It takes e-mail addresses and nothing else. The people picker returns *No results found* for `Visitors`, for
`Members`, and for the full group name; switching the field to dynamic content and typing the name is refused
on save with `Invalid parameter for 'Grant access to an item or a folder'. Error: Enter a valid email.` No
setting changes this. Either name the individual addresses — fine for a small team, and what the reference
build does — or drop the action and issue the grant yourself with **Send an HTTP request to SharePoint**,
POSTing to `…/items(<id>)/roleassignments/addroleassignment(principalid=<group id>,roledefid=1073741826)`
with the group id from `_api/web/sitegroups`. `roledefid` 1073741826 is **Read**; 1073741827 is Contribute,
which is not what a closed record wants.

**A record left `Closed` and now nobody can edit it.**
The lock broke permission inheritance on the item and nothing put it back. Changing the stage changes the
stage; it does not touch permissions. Check `HasUniqueRoleAssignments` on the item — if it is still true, that
is the whole problem. The fix is to restore inheritance rather than to re-grant edit: there is no "reset
permissions" action in the connector, so POST to `…/items(<id>)/resetroleinheritance` with **Send an HTTP
request to SharePoint**, and put that call in the **else** branch of the same condition that locks, so it runs
on every transition that is not into `Closed`. On an item that already inherits it is a harmless no-op.
[Validation and test plan](06-validation-and-test-plan.md) T22 is the test that would have caught this.

**My OData filter has a stray space inside a quoted date and returns nothing.**
Typing `Closed_On lt '@{formatDateTime(…)}'` into a filter field gives you a saved filter reading
`… lt '2026-03-15T06:45:00Z '`. The editor inserts a space after an inserted token, and it lands inside the
literal. The filter is then malformed in a way that reads as "no matching rows" rather than as an error.
Build the whole filter as **one** expression — `@concat('Stage eq ''Closed'' and Closed_On lt ''', formatDateTime(…), '''')`
with doubled single quotes — so the field holds a single token and there is nowhere for a stray character to
go. Check any existing filter field that was built by typing around a token.

**My archive job ran, a record is gone, and there is nothing in the log.**
The delete's run-after is set to `FAILED` only. If the copy into the archive fails, the delete is **skipped**,
not failed, so a `FAILED`-only run-after logs nothing and the run reports Succeeded. Set the run-after on the
logging action to `FAILED` **and** `SKIPPED`, and word the message to say plainly that the archive copy may
exist without the original having been removed — that is the state a half-finished run leaves behind, and it
is what the operator has to check before re-running.

**A Scope shows Succeeded but something inside it failed.**
A Scope reports the status of its **last** action. Put a logging step at the end of a Scope, as every flow in
this kit does, and the Scope succeeds whenever the logging succeeds — which is always. This is by design and
it is why the log list exists, but it means **a Scope is a container, never a status**. Do not build a
run-after on a Scope and expect it to mean "everything inside worked".

**Timestamps I read from the version history are out by my UTC offset.**
The `/items(N)/versions` endpoint returns `Created` **without** a timezone designator and `Modified` **with**
one, in the same object: `"Created": "2026-09-11T02:58:05"` next to `"Modified": "2026-09-11T02:58:05Z"`.
JavaScript's `new Date()` reads an undesignated string as **local** time, so anything built on `Created` is
shifted by the reader's offset — four hours, measured, on a browser at UTC−4. Intervals between two versions
stay correct because both ends shift together, which is what makes this expensive: the arithmetic is right
and only the evidence is wrong, so you go to the run history at the wrong hour, find nothing, and blame the
script. Append `Z` when the string carries no designator. `tools/check-column-writers.js` has the helper.

**A PowerShell script says my file does not contain text I can see in it.**
Windows PowerShell 5.1's `Get-Content -Raw` decodes a file that has no byte-order mark using the system ANSI
code page rather than UTF-8. Every markdown file in this kit is UTF-8 without a BOM, and `.gitattributes`
pins the checkout that way deliberately, so an em dash (`E2 80 94`) arrives in your variable as the three
characters `â€"`. A pattern written against what you can see in the file will not match what PowerShell read.
It is worse than it looks: if you then write that string back out as UTF-8, every non-ASCII character is
**double-encoded**, and the file is quietly corrupted rather than obviously broken. Read the bytes and decode
them yourself — `[System.IO.File]::ReadAllText($path, (New-Object System.Text.UTF8Encoding($false)))` — and,
before trusting any pattern, assert that a character you know is in the file survived the read. PowerShell 7
defaults to UTF-8 and does not have this problem, which is how it stays hidden.

**A script in the browser console does nothing on a list page, and works on Site Contents.**
A modern list page (`/Lists/<name>/AllItems.aspx`) registers a service worker and replaces `window.fetch` with
a wrapper of its own — `/native code/.test(String(window.fetch))` returns **false** there and **true** on
`/_layouts/15/viewlsts.aspx`. Requests issued from the console on that page were observed not completing at
all: no error, no rejection, the promise simply never settles, which reads as "my script is broken" rather
than "I am standing in the wrong place". Use `XMLHttpRequest` rather than `fetch`, and run console work from
**Site Contents**. `tools/check-column-writers.js` does both.

**Who supports this?**
Nobody. No company, no support desk, no service level, no roadmap with dates on it. It is a document set
released by one person in a personal capacity, in evenings, under no obligation to anyone. Issues and pull
requests are welcome and may be answered slowly or not at all. For free help on your obligations, the [front page](../README.md)
points to APEX Accelerators and MEP centers, both publicly funded.

**Can I use this commercially, or inside a product I sell?**
Yes. MIT license — see `LICENSE`. Use it commercially, modify it, ship it inside your own tooling, no
attribution beyond the license text. No warranty; validating what you build is your responsibility.

---

## What this document does not do

It does not cover platform administration, tenant licensing, or errors specific to your configuration. The
failures above are inherent to the pattern; the rest belong to your vendor's documentation.

It cannot tell you whether your build is correct. Only build step 7 in [Implementation guide](03-implementation-guide.md) can,
by attempting each cheat and recording which succeeded.

And it is not advice on your obligations. Nothing here interprets a standard, a contract clause or a
flow-down requirement. Confirm those with your certification body, contracting officer or an APEX counselor
rather than any third-party summary, this one included.
