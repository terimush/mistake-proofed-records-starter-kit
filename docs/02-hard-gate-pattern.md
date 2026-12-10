# The hard-gate pattern

This is the part worth understanding. Everything else in the kit is scaffolding around it.

---

## 1 · What a gate is

A record moves through **stages**. Between each stage sits a **gate**: a condition that must be true before
the record is permitted to move on.

```
Draft ──▶ Inspected ──▶ Dispositioned ──▶ Closed
     gate 1        gate 2            gate 3
```

A gate is written as a plain condition over the record's own fields:

```
Gate 1 (Draft → Inspected):
    Quantity_Checked  is not blank
AND Quantity_Checked  <= Quantity_Received
AND Result            is one of {Accept, Reject, Use-as-is, Rework}
AND Inspector         is not blank

Gate 2 (Inspected → Dispositioned):
    IF Result = Accept          → no further evidence required
    IF Result ≠ Accept          → Nonconformance record exists AND is linked

Gate 3 (Dispositioned → Closed):
    IF a Nonconformance is linked
        → it has at least 3 causal levels recorded
        AND a corrective action with an owner and a due date
        AND a different person in Approved_By than in Raised_By
```

That is the whole idea. The rest of this document is about making the gate real rather than decorative.

## 2 · Where to enforce it — and this is where most implementations fail

There are three places you can enforce a gate, and they are **not** equivalent.

**Weakest — hide or disable the button.** The user can't click "Advance" until the fields are filled. This
is the version most people build, and it is the version that fails an audit, because it is a *suggestion*.
Anyone who can open the underlying table can change the status directly and the gate never runs.

**Better — validate on save.** The form refuses to commit a record whose stage does not satisfy its gate.
Stronger, but still tied to the form. If a second form, an import, a mobile client, or an integration writes
to the same table, the gate is not there.

**Correct — enforce on the data, at the transition.** The rule lives with the record, not with the screen.
Any path that attempts an invalid stage change is rejected, whichever client attempted it. In practice this
means a low-code business rule, a validation rule on the table, or a flow that runs on change and reverts a
transition that fails its gate — and, **where the platform allows it**, it means the status column is not directly
editable by ordinary users
at all; it only changes as a *result* of a gate passing.

Build the weakest version too, but only as courtesy. A user should be told what's missing before they try.
The gate that counts is the one behind it.

**One exception in principle, and it is a permissions exception rather than an app one.** The weakest
version would become strong if the screen were genuinely the *only* way in — if ordinary users held read
access to the store and every write went through the application, running under an identity they do not have.
Then there would be no other path for the rule to be absent from. Note what would actually have changed: not
the gate, which is still a check in a form, but the set of doors. Close one door and reopen another — a
second app, an import, a permission grant made in a hurry — and every gate you built goes back to being a
suggestion, silently.

On the Microsoft stack that arrangement rests on an assumption nobody here has confirmed, so it sits in the
appendix to [Gates in the canvas app](10-canvas-app-gates.md) as something to test rather than something to build. Do not plan
around it until you have proved it on your own tenant.

## 3 · The three mistakes that make a gate decorative

**Editable history.** If a record can be changed after it closes, it is a form and not evidence. Once a stage
passes, lock the fields that stage required. Later stages stay open; earlier ones do not. If a genuine
correction is needed, that is a new versioned record with a reason, not an overwrite.

**Self-approval.** A gate requiring approval that the same person can satisfy is not a control. Compare the
approver against the raiser and reject a match. This one line does more for audit credibility than any
amount of workflow decoration.

**Optional depth.** "Root cause" as a single free-text box gets filled with the symptom restated. If you want
causal analysis, require structured depth: three linked levels, each referencing the one above. It is
mildly annoying to complete, which is the point — the annoyance is the analysis.

## 4 · Two design principles

**Gates should be few and load-bearing.** Every gate is friction, and friction that does not protect
something real gets routed around — people keep a private spreadsheet and enter it all at the end, and you
are back to retrospective records with extra steps. Three gates that matter beat eleven that do not.

**Timestamps must be system-generated.** Never let a user type the date a thing happened. The value of an
enforceable record is that its chronology is trustworthy; a hand-typed date destroys exactly that. Capture
created-on, changed-on and who did it from the platform, and treat them as read-only.

## 5 · How to tell whether your gates are actually working

Two checks, both quick, both worth running on your own system before you trust it.

**The distribution check.** Pull the created-on timestamps for every record and plot them by day. Real
in-process use spreads across the working calendar. If most of your records were created on a handful of
days — or worse, if a hundred appeared in one afternoon — then the work happened somewhere else and the
system is being used as a filing cabinet after the fact. That is the exact failure the pattern exists to
prevent, and it is invisible unless you look.

**The dwell check.** For each record, measure the elapsed time between created and last-modified. Records
that are created and finalized within seconds were not filled in while the work was being done. A healthy
system shows records that stay open for as long as the job takes.

Both checks are a single query and neither is flattering. Run them anyway. A quality system nobody audits is
just a database with opinions.

**The refusal check, which comes before either.** Neither of the checks above tells you the gate works. They
tell you how the system is being used, assuming it does. The only thing that establishes a gate is watching
it refuse a save it ought to refuse — and then reading the message it gave.

Do it deliberately, on a throwaway record: construct the violation the gate exists to stop, try to commit it,
and capture what comes back. On this kit's own reference build, setting the approver of a corrective action
to the same person as its owner and then marking it approved produced this, from the list itself:

> An approved corrective action needs the owner, raiser and approver e-mails all present, and the approver
> must differ from both the raiser and the owner.

The record was not saved. That single observation is worth more than any amount of description, and it is
the artifact to keep: a gate that has never been seen to refuse anything is a claim, not a control.

Construct the violation so that **only one clause can be failing.** The refusal above was over-determined on
first capture — the test record also had an empty raiser e-mail, so three clauses could each have caused it.
Isolating it took a second sitting and a matched pair on one record: with all three shadow columns present and
the approver equal to the owner, the save was refused; changing the approver to a third person and nothing else,
the same save succeeded. One variable, two outcomes. Only then is the refusal attributable to the rule you meant
to test. Budget for the second sitting; the first one proves less than it looks like it proves.

Note what the check does *not* cover: the gate reads shadow columns that a flow maintains, so a flow writing a
wrong value into one of them corrupts the gate's input without the gate ever appearing to fail. That happened
here — see [Building it on Microsoft Lists](09-microsoft-lists-build.md) §7. Prove the flows that feed a gate, not only the gate.

**And note what a passing refusal check still does not establish.** This gate guards the save that sets
`Approved` to Yes, and no other save. On the reference build, an action that had been approved correctly was
then handed a new owner — an ordinary reassignment, no malice, no race — and the platform accepted it, because
validation judges the submitted item merged over the stored values and the owner's shadow column still held the
old address. The flow's attempt to catch the shadow column up was then refused *by this very formula*, because
the corrected value would have made the item illegal. The shadow column is stale for ever, the record shows an
owner who approved her own action, and every query written against the shadow columns reports it as properly
separated. The refusal check passes throughout.

Two things follow, and both are requirements rather than suggestions.

**A flow whose corrective write is refused must un-approve the record in the same update.** Writing `Approved`
back to No makes the item legal, so the write succeeds, and the record visibly drops out of approval and lands on
somebody's list. That is a recovery. A refused correction that leaves the record apparently approved is the
failure.

For two sessions the reference build logged the refusal and stopped, which is not the same thing, and the gap
sat there looking like compliance. **It is now built, and it is three lines of configuration rather than a
redesign.** The corrective write goes in a Scope; a second action runs on that Scope's `FAILED` and sets
`Approved` to No; a third logs both, on `SUCCEEDED` *and* `FAILED`, so a recovery that itself fails is not
silent either.

Measured on the reference build, 11 September 2026, on a corrective action whose owner had just been changed
to its own approver:

| UTC | What happened |
|---|---|
| 05:34:26 | the reassignment saves — the platform accepts it, exactly as described above |
| 05:34:58 | the flow's corrective write is refused by this formula, `400 List data validation failed` |
| 05:34:58 | the un-approval runs on that failure and returns `200` |
| 05:34:59 | the log row is written: `F1c shadow write refused on CA-0005 \| un-approve status 200` |
| 05:35:30 | the record shows `Approved` = No, and the shadow column catches up |

**Sixty-four seconds from an accepted illegal state to a visibly unapproved record.** Compare that with the
same trap one day earlier, before the branch existed: the record was approved by its own owner at 02:07:28
and stayed that way for **one hour and sixteen minutes**, until an unrelated test happened to push a write
through it. Nothing was wrong with the gate in either case. The difference is entirely in what happens on the
failure path.

Check that your flows actually do this. The test is not "does the gate refuse" — it does — but *what the
record looks like one minute after it refused*.

**A run that ends in a handled failure reports success.** The flow above catches its own refusal, so the run
history shows a green tick against the run in which a control failed to hold. Run history is not a control
report. The log the flow writes is, and only if a named person reads it on a named day.
