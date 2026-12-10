# Migrating a build from v1.1.0

Read this only if you built something from **v1.1.0** or earlier. If you are starting now, skip it —
[Building it on Microsoft Lists](09-microsoft-lists-build.md) already describes the corrected build and there is nothing to migrate.

[Versioning](../VERSIONING.md) says a MAJOR release is one where "a reader who built to the previous version would now be
running something the kit no longer describes", and that the test is what a change does to an existing build,
not what motivated it. **v2.0.0 meets that test three times**, so this document exists and the version number
went up by one whole digit rather than by a decimal point.

---

## First: is your build affected?

**Five checks.** They take about ten minutes and you can do all five without changing anything.

| # | Check | You are affected if |
|---|---|---|
| 1 | Open your flow list and count how many flows write `Closure_Ready` | **More than one.** In v1.1.0 the answer was three |
| 2 | Open any inspection you have closed, and read the item's **version history** | Two adjacent versions disagree about `Closure_Ready` — one Yes, one No, seconds apart |
| 3 | Look at your `Inspection` column list | There is no `Dispositioned_On` and no `Closed_On` |
| 4 | Take a record you have closed, move it back a stage, then sign in as an ordinary member and try to edit it | You cannot. The lock never came off |
| 5 | Only if you built from [Non-conformance intake example](../examples/nonconformance-intake.md): look at your `Nonconformance` `Stage` choices | One of them reads `Analysed`. Trivial, and change 4 below says you may leave it |

Check 2 is the one that matters, and it is the one nobody runs, because the defect it looks for produces **no
error, no failed run and no log entry**. Both flows report Succeeded. The only trace anywhere is the pair of
versions. That is why [Validation and test plan](06-validation-and-test-plan.md) T21 reads version history rather than run history.

---

## Change 1 — `Closure_Ready` has exactly one writer

**What v1.1.0 told you to build.** Three flows maintaining `Closure_Ready`, triggered on `Nonconformance`, on
`CorrectiveAction` and on `Inspection`, each re-evaluating the flag from its own reading of the data. The
predicate was written over "**the** non-conformance linked to that inspection" — singular — on a data model
that permits many.

**Why it is wrong.** Three flows writing one column from three different readings is a race, and it is a race
that resolves differently depending on which one polls last. On the reference build, approving a corrective
action made one flow set the flag to Yes at 03:40:24 and another set it to No at 03:40:59. And the singular
predicate means a record with three non-conformances is judged on whichever one the query happened to return.

**What to change.**

1. The **`Inspection`-triggered flow is the sole writer.** Leave its write in place.
2. The two child-list flows — the ones triggered on `Nonconformance` and on `CorrectiveAction` — **stop
   writing the flag**. Delete the flag from their update actions, and delete the actions that computed it.
3. Give each of them a single write instead: `Closure_Recheck_At` on the parent inspection, set to `utcNow()`.
   That is a new date/time column (below). Nothing reads it for meaning. Its only job is to modify the parent
   row, which makes the sole writer run.
4. Rewrite the sole writer's predicate over **every** child, not one. [Building it on Microsoft Lists](09-microsoft-lists-build.md) §3,
   *Every, not the — and one writer, not three*, gives the loop-free form: two `Get items` calls on
   `Nonconformance` — all of them for this inspection, and those with a complete cause chain — plus one on
   `CorrectiveAction`, then compare the counts and intersect the id sets.

**What it costs.** One new column, two flows edited down, one predicate rewritten. Perhaps an hour. There is
no data migration: `Closure_Ready` values that are currently correct stay correct, and ones that are wrong are
corrected the first time the sole writer runs against the record.

**How to tell it worked.** Repeat check 2. Approve a corrective action and read the inspection's version
history: you should see one or two `Closure_Recheck_At` touches and **at most one** write of `Closure_Ready`.

---

## Change 2 — three transition timestamps, each written only if blank

**What v1.1.0 told you to build.** `Inspected_On` and no other transition timestamp, with a warning that two
of the three transitions were therefore unstamped.

**What to change.** Add `Dispositioned_On` and `Closed_On` to `Inspection` as date/time columns, hidden from
every form, and extend F4 to write all three.

**Write each one conditionally.** This is the part that is easy to get wrong, because the wrong version looks
identical on the first save:

```
if(and(equals(triggerOutputs()?['body/Stage/Value'],'Closed'),
       empty(coalesce(triggerOutputs()?['body/Closed_On'],''))),
   utcNow(),
   triggerOutputs()?['body/Closed_On'])
```

An unconditional `utcNow()` re-stamps on every subsequent stage change, so the column ends up holding the date
of the most recent transition rather than the one it is named after. A stamp that moves is worse than no
stamp, because it looks like evidence.

**Existing records.** Records closed before you add the columns have no closure date and cannot get one —
there is nothing to recover it from except the item's version history, which may have aged out. Decide
deliberately: either backfill from version history while it still exists, or record in
[Compliance mapping](04-compliance-mapping.md) that records closed before *date* are unstamped. Both are defensible. Silently
holding an empty column is not.

**And note the dependency.** The archive job's retention cutoff is measured from `Closed_On`. Without the
column there is nothing to measure from, which is why the job in step 9 could not be built as written either.

---

## Change 3 — the closure lock must release

**What v1.1.0 told you to build.** A lock on closure, and a revert that "re-grants edit as well as changing
the stage".

**Why it is wrong twice.** First, re-granting edit means rebuilding the list's permission set by hand, one
principal at a time, and it drifts the moment somebody joins the team. Second — and this is the one that bites
— `Grant access` **cannot be handed a SharePoint group at all**. It takes e-mail addresses. The people picker
returns *No results found* for `Visitors`, and typing the name as dynamic content is refused on save with
`Error: Enter a valid email`. So the instruction as written could not be followed even by someone who wanted
to.

**What to change.**

1. In the condition that locks on `Closed`, add to the **False** branch a single **Send an HTTP request to
   SharePoint** action: `POST` to `_api/web/lists(guid'<list id>')/items(<item id>)/resetroleinheritance`.
   It runs on every transition that is not into `Closed`, and on an item that already inherits it is a
   harmless no-op — so you do not have to detect whether the item was locked.
2. In the **True** branch, replace `Grant access` to a group with either the individual addresses that must
   keep read, or an HTTP `addroleassignment` call using the group id from `_api/web/sitegroups` and
   `roledefid=1073741826` (Read).

**Existing records.** Any record that has already left `Closed` is still locked. Find them —
`HasUniqueRoleAssignments` is true and `Stage` is not `Closed` — and POST `resetroleinheritance` once against
each. This is a one-off cleanup, not an ongoing job.

**How to tell it worked.** [Validation and test plan](06-validation-and-test-plan.md) T22.

---

## Change 4 — `Analysed` is now `Analyzed`, in the non-conformance example only

Affects you only if you built from [Non-conformance intake example](../examples/nonconformance-intake.md). The core three-table model is
untouched.

v2.0.0 converts the kit from British to US English. Almost all of that is prose and costs a reader nothing,
but two of the words were not prose:

| v1.1.0 | v2.0.0 | What it is |
|---|---|---|
| `Analysed` | `Analyzed` | A `Stage` choice value on `Nonconformance` in that example |
| `Analysed_On` | `Analyzed_On` | A transition timestamp column in that example |

**What to change.** Add the new choice value, migrate existing rows, then remove the old one — in that order,
because removing a choice value that rows still hold leaves those rows unable to save. Rename the column
through its settings page rather than creating a new one, so the history follows it. Then update every
validation formula and flow expression that names either string.

**Or do nothing.** `Analysed` is a value in a list you own, not an interface anyone else depends on. A build
that keeps the British spelling works exactly as well; it simply reads differently from the documentation.
That is a legitimate choice and it costs nothing.

**What you must not do is change one and not the other.** A formula testing `[Stage]="Analyzed"` against a
column that still offers `Analysed` saves without complaint and can never match — the clause becomes dead,
the gate becomes tighter than specified rather than looser, and nothing reports it.
[Validation and test plan](06-validation-and-test-plan.md) T20 is the test for exactly this, and it exists because the reference
build shipped that fault for four days with a one-letter typo in `Inspected`.

`Cancelled` is **not** renamed. Both spellings are standard US usage, and it is the word Power Automate prints
for a run status. Nothing to do.

---

## Also new, but nothing to migrate

These arrived in v2.0.0 and add capability rather than invalidating anything. Adopt them when convenient.

- **The un-approve branch.** A flow whose corrective write the gate refuses now sets `Approved` back to No in
  the same run, instead of logging the refusal and stopping. [The hard-gate pattern](02-hard-gate-pattern.md) §5 has the
  measurement: sixty-four seconds from an accepted illegal state to a visibly unapproved record, against one
  hour sixteen minutes for the same trap without the branch. If your build does not have it, it is not broken
  — it is slower to notice, and it notices only if somebody reads the log.
- **`Record_Json` on the archive.** Store `@string(item())` alongside the named columns. The archive's column
  list is a guess about what a reader five years from now will need.
- **Run-after on `SKIPPED` as well as `FAILED`** wherever one action is conditional on another.
- **T20 to T23** in [Validation and test plan](06-validation-and-test-plan.md).

---

## If you would rather not migrate

That is a legitimate choice and the kit should say so plainly.

Staying on v1.1.0 means: a `Closure_Ready` flag that can be wrong for as long as it takes the next write to
settle it, two unstamped transitions, and closed-then-reverted records that only site owners can edit. None of
those makes the gates decorative — **the validation formulas are unchanged in v2.0.0 and they still refuse
what they always refused**. What you lose is in the machinery around them, and the loss is bounded and
describable.

If you are cited against a version, cite the one you actually built. [Versioning](../VERSIONING.md) explains why the version
DOI, not the concept DOI, is the one that belongs in that sentence.
