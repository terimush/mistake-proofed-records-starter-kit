# The data model

Three tables. That is the whole thing. Build them in about twenty minutes.

Column types are written generically — *text*, *choice*, *number*, *date/time*, *person*, *lookup*, *yes/no* —
so this maps cleanly onto SharePoint lists, Dataverse tables, or any comparable store.

---

## Table 1 — `Inspection`

The record of a thing being checked. One row per unit, batch, lot or delivery, whichever your process
treats as the unit of inspection.

| Column | Type | Notes |
|---|---|---|
| `Reference` | text | Your identifier — receipt number, batch, serial, work order. Unique — switch **Enforce unique values** on. |
| `Item` | text | What was inspected. |
| `Source` | text | Supplier, work center, or internal origin. |
| `Quantity_Received` | number | **Required.** Formula 1 compares `Quantity_Checked` against it, and what that comparison does against a blank is undefined — so do not leave it possible. |
| `Quantity_Checked` | number | Gate 1 requires this. |
| `Result` | choice | `Accept` · `Reject` · `Use-as-is` · `Rework` |
| `Inspector` | person | Gate 1 requires this. Do **not** make it free text. |
| `Inspected_On` | date/time | **System-set** by flow F4 after the stage change saves. Never user-typed, and never required by a formula — a rule demanding it at `Inspected` would refuse the very save that triggers the stamp. |
| `Dispositioned_On` | date/time | **System-set** by flow F4 when `Stage` first becomes `Dispositioned`. Same rule as `Inspected_On`: stamped after the save, never user-typed, never required by a formula. |
| `Closed_On` | date/time | **System-set** by flow F4 when `Stage` first becomes `Closed`. Also the input to the archive job in [Building it on Microsoft Lists](09-microsoft-lists-build.md) §4 step 9 — a retention cutoff has nothing to measure from without it. Preserved through a re-close: a record that leaves `Closed` and returns keeps the **first** closure date. |
| `Stage` | choice | `Draft` · `Inspected` · `Dispositioned` · `Closed`. **Who sets it depends on the route.** Route B: read-only to users, changed only by a gate. Route A: the *user* sets it and validation refuses any item that is not legal at the stage claimed — see [Building it on Microsoft Lists](09-microsoft-lists-build.md) §4. Clear the default of every other choice column, but leave this one defaulting to `Draft`. |
| `Nonconformance` | lookup → `Nonconformance` | The reverse of `Nonconformance.Inspection`, written by flow F2. **The user links from the non-conformance side, not this one** — F2 triggers on `Nonconformance`, so a link made here fires nothing, `NC_Reference_Text` is never written, and the record silently cannot leave `Inspected`. |
| `Notes` | multi-line text | |

## Table 2 — `Nonconformance`

Raised when an inspection fails. Carries the causal analysis.

| Column | Type | Notes |
|---|---|---|
| `NC_Reference` | text | Unique — switch **Enforce unique values** on. |
| `Inspection` | lookup → `Inspection` | Back-link. |
| `Description` | multi-line text | What was actually observed — not what caused it. |
| `Severity` | choice | `Minor` · `Major` · `Critical` |
| `Cause_Level_1` | text | Why did it happen? |
| `Cause_Level_2` | text | Why did *that* happen? |
| `Cause_Level_3` | text | And why did *that* happen? |
| `Raised_By` | person | System-set — flow F1 copies it from the built-in `Created By` on creation. Nothing else writes it, and flow F1 also resolves it into `Raised_By_Email`. |
| `Raised_On` | date/time | System-set — flow F1 copies it from the built-in `Created` on creation. |
| `Containment` | multi-line text | What you did immediately. |

Three causal levels is a deliberate minimum, not a ceiling. Add `Cause_Level_4` and `_5` if your customers
expect a full five-why. Do not reduce it below three — two levels almost always stops at the symptom.

## Table 3 — `CorrectiveAction`

What you are changing so it does not recur. Separate from the non-conformance because one cause can
generate several actions, and because actions outlive the record that prompted them.

| Column | Type | Notes |
|---|---|---|
| `CA_Reference` | text | Unique — switch **Enforce unique values** on. "Unique" in this model means enforced by the column setting, not a convention people are asked to follow. |
| `Nonconformance` | lookup → `Nonconformance` | **Required.** An action with no parent has no raiser, so flow F2 never writes `Raised_By_Email`, and a comparison against a blank column is satisfied — which defeats the separation-of-duties gate entirely. |
| `Action` | multi-line text | |
| `Owner` | person | Gate 3 requires this. |
| `Due` | date | Gate 3 requires this. |
| `Complete` | yes/no | The owner's own act, and what `Completed_On` hangs off. Defaults to No. |
| `Completed_On` | date/time | System-set by flow F1 when `Complete` becomes Yes. That is the only completion event in this model — nothing else writes this column. |
| `Effectiveness_Check` | multi-line text | What evidence shows it worked. |
| `Approved` | yes/no | The approver's own act, and the thing a rule can be anchored on. Defaults to No. |
| `Approved_By` | person | Gate 3 requires this **and** requires it to differ from `Raised_By` and from `Owner`. |

---

## Relationships

```
Inspection  1 ──── 0..1  Nonconformance  1 ──── 0..*  CorrectiveAction
```

An inspection may have no non-conformance. In the core model a non-conformance belongs to an inspection —
[Non-conformance intake example](../examples/nonconformance-intake.md) relaxes that, so a non-conformance can stand alone or be raised against a
production operation. A non-conformance may carry several corrective actions.

## Who writes what

**Every column has exactly one writer.** Where that is not true, the column appears in the exceptions table
below with the reason it is safe. A column with an undeclared second writer is a defect, whether or not the
two writers currently agree.

This table is the artifact [Validation and test plan](06-validation-and-test-plan.md) T21 asks you to build, and the reason it is
here rather than left to the reader is that the reference build got it wrong. Read the kit **by flow** — "what
does F3 write?" — and a collision is invisible, because each flow's own page is correct. Read it **by column**
and a collision is a duplicate row you cannot miss. It is the same information in the other order, and only
one of the two orders can be checked.

Key it on **list plus column**, never on column name alone. `Raised_By_Email` exists on two lists with
different writers, and a check keyed on the name would report a collision that is not one.

### Route A, the reference build

Writers are named as *job · trigger list*, because a job that triggers on more than one list is that many
separate flows and only one of them may own a given column.

| List | Column | Writer |
|---|---|---|
| `Inspection` | `Reference`, `Item`, `Source`, `Quantity_Received`, `Quantity_Checked`, `Result`, `Inspector`, `Notes` | the user |
| `Inspection` | `Stage` | the user — **see exception 2** |
| `Inspection` | `Inspector_Email` | F1 · `Inspection` |
| `Inspection` | `NC_Reference_Text` | F2 · `Nonconformance` |
| `Inspection` | `Nonconformance` (lookup) | F2 · `Nonconformance` |
| `Inspection` | `Closure_Ready` | **F3 · `Inspection` and nothing else** |
| `Inspection` | `Closure_Recheck_At` | F3 · `Nonconformance` **and** F3 · `CorrectiveAction` — **see exception 1** |
| `Inspection` | `Inspected_On`, `Dispositioned_On`, `Closed_On`, `Stage_Last_Processed` | F4 · `Inspection` |
| `Inspection` | item permissions | F4 · `Inspection` — breaks inheritance on closure, restores it on any other transition |
| `Nonconformance` | `NC_Reference`, `Inspection` (lookup), `Description`, `Severity`, `Cause_Level_1..3`, `Containment` | the user |
| `Nonconformance` | `Raised_By`, `Raised_On`, `Raised_By_Email` | F1 · `Nonconformance`, on creation only |
| `CorrectiveAction` | `CA_Reference`, `Nonconformance` (lookup), `Action`, `Owner`, `Due`, `Complete`, `Effectiveness_Check`, `Approved_By` | the user |
| `CorrectiveAction` | `Approved` | the user — **see exception 3** |
| `CorrectiveAction` | `Completed_On` | F1 · `CorrectiveAction`, once, when `Complete` first becomes Yes |
| `CorrectiveAction` | `Owner_Email`, `Approved_By_Email` | F1 · `CorrectiveAction` |
| `CorrectiveAction` | `Raised_By_Email` | F2 · `CorrectiveAction` |
| `Flow_Log` | every column | every flow — append only, and **no rule reads it**; see exception 1 |
| `Inspection_Archive` | every column | F6 · scheduled |
| `Inspection` | row deletion | F6 · scheduled, after the archive copy succeeds |

### When a second writer is allowed

Three conditions. A second writer that satisfies **none** of them is the defect this section exists to catch.

**1 · Nothing reads the value.** `Closure_Recheck_At` is written by two flows and read by nothing. Its only
job is to modify the row, which makes the row's own flow run. Two writers cannot disagree about a value
nobody consults, so the column is safe by construction and would stay safe with ten writers. `Flow_Log` is the
same shape: many writers, appended to, never read by a rule. **This is why the touch pattern works** — it
converts a contested value into an uncontested signal.

**2 · The second writer can only move the value toward refusal, never toward passage.** `Stage` is set by the
user, and F3 · `Inspection` writes it **back** to `Dispositioned` when a closed record stops qualifying.
`Approved` is set by the user, and F1 · `CorrectiveAction` writes it back to No when its own corrective write
is refused. In both cases the flow can only remove a claim the user made. A second writer that can *grant*
passage — set a gate flag to Yes, advance a stage — is never safe, whatever the circumstances, because the
record can then reach a stage on the say-so of whichever writer ran last.

This is the condition `Closure_Ready` failed. Three flows wrote it and **all three could set it Yes**. Neither
of the other two conditions applied either: the value is read by formula 1 clause 3, and the writers were on
the same column of the same list.

**3 · The names collide but the columns do not.** `Raised_By_Email` on `Nonconformance` and `Raised_By_Email`
on `CorrectiveAction` are two columns. Not an exception at all — a reason to key the table on list plus
column.

### The review gate

**A specification that introduces an undeclared second writer fails review, before anything is built.** That
is the whole return on this table, and it is cheap: the check is reading one column of one table for a
duplicate, and it costs nothing at the point where fixing it also costs nothing.

Apply it to changes, not just to the original design. The reference build's defect arrived in a revision — a
requirement that a rule be re-evaluated from three trigger sources, added to a page that already said the
column had one writer, two paragraphs apart. Both sentences were correct. Only the table shows they cannot
both be.

Then prove it on the build with **T21**, because a table is a claim about the flows and not a reading of them.
`tools/check-column-writers.js` does the reading: it pulls the version history over the REST API and reports,
per column, which writes came from a flow and whether any two flow writes disagreed.

## Two notes that matter more than they look

**Use a person/user column, not text, for anyone who signs anything.** A typed name is not attribution;
a resolved directory identity is. It also lets a gate compare two people, which is how Gate 3 blocks
self-approval.

**Never create a user-editable date for when something happened.** Every date in this model that carries
evidentiary weight — `Inspected_On`, `Raised_On`, `Completed_On` — is set by the platform at the moment the
transition occurs. `Due` is the only date a user types, and it is a plan rather than a record.

**Column types are chosen for the model, not for a platform, and one of them costs you on Microsoft Lists.**
A *multi-line text* column cannot be read by a SharePoint list validation formula at all, which affects
`Description`, `Containment`, `Action`, `Effectiveness_Check` and `Notes`. If a gate in your build has to
test one of those for emptiness, either make it a single line of text, or have a flow write a companion
length column that validation can read. [Building it on Microsoft Lists](09-microsoft-lists-build.md) §1 sets out the three options and
§3 shows which conditions it affects.

**Route A adds three kinds of machinery column** that are not part of the model and should be hidden from
every form: plain-text shadows of the person columns (`Inspector_Email`, `Raised_By_Email`, `Owner_Email`,
`Approved_By_Email`), plain-text or frozen copies of anything a formula needs but cannot reach — a lookup's
key (`NC_Reference_Text`), a parent's value (`Operation_Released_On`), a value that must stop changing
(`Check_Frequency_At_Release`) — and flow-maintained flags or counters standing in for cross-list conditions
(`Closure_Ready`, `InProcess_Check_Count`), plus two columns flows keep purely for their own coordination:
one to recognize its own last write (`Stage_Last_Processed`, which [Validation and test plan](06-validation-and-test-plan.md)
T14 assumes exists) and one that lets a flow ask the column's owner to re-evaluate without writing the
column itself (`Closure_Recheck_At`, a date/time on `Inspection` — see [Building it on Microsoft Lists](09-microsoft-lists-build.md)
§3, *Every, not the — and one writer, not three*).
They exist because validation formulas cannot read person columns, lookups, or another list.
[Building it on Microsoft Lists](09-microsoft-lists-build.md) §2 and §3 explain what each one is for, and its §4 lists the flows that
write them.

**One rule governs all of them, and getting it wrong is the most expensive mistake in this kit.** A machinery
column is written by a flow *after* the item is saved, so it is blank for a moment on every save and
permanently blank on any record whose corrective write the rules themselves refused. Never write a gate whose
condition is satisfied by a machinery column being absent — anchor every rule on a column the user set, and
have it *require* the machinery column rather than excuse it.
[Building it on Microsoft Lists](09-microsoft-lists-build.md) §3 formula 3 works through the failure in full.

---

## Extensions the worked examples add

Three tables are the whole core. Two of the worked examples extend it, and both extensions are optional —
nothing here depends on them.

| Where | What it adds | Why |
|---|---|---|
| [Non-conformance intake example](../examples/nonconformance-intake.md) | `Source`, `Quantity_Affected`, `Cause_Level_4`/`_5`, a five-value `Stage` and four transition timestamps on `Nonconformance`; `Verified_On` on `CorrectiveAction`; `Inspection` becomes optional | So a non-conformance can stand alone rather than hanging off an inspection — most of them do not come from incoming inspection |
| [Production checks example](../examples/production-hard-gate-checklist.md) | Two further tables, `Operation` and `ProductionCheck` | In-process production checks are a different record with a different failure mode, and forcing them into `Inspection` distorts both |

Build the three core tables first and get them working. Add either extension only when you are building the
example that needs it — with one cross-dependency worth knowing before you start.
**[Production checks example](../examples/production-hard-gate-checklist.md) Gate 3 requires `Nonconformance.Stage`**, which is added by
the [Non-conformance intake example](../examples/nonconformance-intake.md) extension rather than by the production one. If you are building the
production example and want that gate, take the five-value `Stage` column and its transition timestamps from
the non-conformance extension as well. Everything else in the production example stands alone.

**A few column names are reused across tables with different meanings.** Nothing breaks, but know it before
you write a query that joins them: `Result` is a disposition on `Inspection` (`Accept` · `Reject` ·
`Use-as-is` · `Rework`) and a pass/fail on `ProductionCheck`; `Source` is a supplier or work center on
`Inspection` and a detection origin on the extended `Nonconformance`; `Verified_On` is the effectiveness
evidence timestamp on `CorrectiveAction` and a stage-transition timestamp on `Operation`. If that ambiguity
would bite in your reporting, rename them in your own build — none of the gates depend on the names.
