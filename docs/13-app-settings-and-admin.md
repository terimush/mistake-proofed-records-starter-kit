# App settings and admin

What the canvas app lets an administrator change without opening Studio, what it will never let anyone change from a
settings page, and how to change each protected thing on purpose.

This document describes the worked build of the quality-records app (the one [Gates in the canvas app](10-canvas-app-gates.md) points to).
That build was made and tested in the author's own Microsoft 365 tenant, with invented records, by one person. A
copy of the app saved on 10 December 2026, with placeholders for the site and IDs, is in `app/` (see [About the app](../app/README.md));
[Quick setup](14-list-setup-script.md) says how to fill it in and what was tried. The steps below tell you what the lists, the
permissions and the pages must look like.

This build is on Route A (SharePoint lists). On Route A, gate conditions are enforced by list validation on every
write path, but there are no column-level permissions, so a field can be altered after its stage has passed until
closure. Route B is where per-column, per-record, stage-conditional locking becomes available. See
[Implementation guide](03-implementation-guide.md).

---

## 1 · The rule this page is written around

**Settings make the app easy to change. They must not make a gate easy to weaken.**

The list is the control; the app guides. That is the stance of [The hard-gate pattern](02-hard-gate-pattern.md) and
[Gates in the canvas app](10-canvas-app-gates.md), and a settings page is the easiest place to break it by accident: a "setting" that
decides what a gate requires is a gate that anyone with the admin page can loosen.

So the build has two kinds of change, kept apart on purpose:

| | A setting | A change to a control |
|---|---|---|
| Example | A label, a help text, a contact address, the app's own web address | A stage name, a required column, who may approve, a validation formula, a flow, a list permission |
| Where it lives | A row in the settings list | The list's validation, the list's permissions, or a flow |
| Who can change it | The settings editors group, from the app | Someone who can edit the list or the flow, deliberately, in SharePoint or Power Automate |
| What a wrong value can do | Make the app read or look worse | Let a bad record through, or block a good one |

If a value would change what a gate lets through, it is not a setting. It does not get a field on the Settings page,
however convenient that would be.

## 2 · What exists in the worked build

Four lists: one page that writes to two of them, one page that reads the third, and a bug-report list with its own
screen and page (section 11).

| List | Columns beyond `Title` | What it holds |
|---|---|---|
| `AppSettings` | `Setting_Value` (multiple lines of plain text), `Setting_Note` (multiple lines of plain text) | One row per setting; `Title` is the setting's name |
| `SettingsLog` | `Old_Value`, `New_Value`, `Reason` (all multiple lines of plain text) | One row per change; who and when come from the list's own *Created By* and *Created* |
| `AdminGuide` | `Topic_Number` (number), `Topic_Body` (multiple lines of plain text) | The guide topics shown on the Set-up Guide page; `Title` is the topic's title |
| `BugReports` | `Details` (multiple lines of plain text), `Screen` (text), `Severity` (choice: Low, Medium, High), `Status` (choice: New, Investigating, Fixed, Won't fix), `Reporter_Email` (text) | One row per bug reported from the app; `Title` is the short summary (shown as "Summary" in the list) |

No validation formulas and no flows are attached to these four lists. The two choice columns on `BugReports` are read
only by the app's own bug pages; nothing that decides a gate reads any of these lists.

**There is exactly one setting in this build:** `AppBaseUrl`, the web address of the published app. It is used only to
build the "Link to this record" text on the record screens. A wrong value breaks those links; it cannot change what any
gate does. That is why it is allowed to be a setting.

The pages (all under the *Admin* module in the navigation pane):

- **Settings.** Shows the one setting, a reason box, a **Save and log** button, and the ten latest log lines. Each log
  line has a **Restore old value** button.
- **Set-up Guide.** Reads the topics from `AdminGuide`, with a search box over topic titles and text. If the list is empty or
  cannot be read, it shows a copy of the topics built into the app and says on the page which source it is showing.
- **Health check.** Reads `Flow_Log` for the last seven days, lists records that have waited more than five minutes on a
  flow, and shows how many rows each of the three settings-and-guide lists holds (it does not count `BugReports`).
- **Bug reports.** Lists every report in `BugReports`, newest first (section 11). The *Report a bug* screen and the
  floating button that opens it from every screen belong to the same feature.

## 3 · What can be a setting, and what never can

A value may be a setting only if **all** of these hold:

1. No validation formula, flow condition or permission reads it.
2. A wrong value makes the app read or look worse. It cannot let a bad record save, or stop a good one.
3. A missing or unreadable value has a safe default, so the app starts and works without it.

**Never a setting:**

- stage names and their order;
- any choice value that a validation formula or a flow condition reads (`Stage`, `Result`, `Severity` and the like);
- the minimum causal depth;
- who may approve;
- which columns a gate requires;
- anything in list validation, list permissions or a flow.

The Settings page says this in plain words, and points here. Section 4 explains how to change each of them
deliberately.

## 4 · How to change a protected item deliberately

Everything in the "never a setting" list is changed in SharePoint or Power Automate, by a person who can edit the list or
the flow, and treated as a change to the control, not a tweak.

| What you want to change | Where it lives | What else must change with it |
|---|---|---|
| Stage names or order | The `Stage` choice column, every validation formula and flow condition that names a stage, the app's stage bar | All of them together. This changes the stage sequence, which [Versioning](../VERSIONING.md) treats as a MAJOR change |
| A choice value that a formula or flow reads (`Stage`, `Result`, `Severity`, ...) | The column's choice list **and** each formula or flow that compares against it | Rename or add in the column alone and the formulas stop matching. Search the formulas and flows for the value first |
| A choice value nothing reads | The column's choice list | Nothing, except the app's own dropdown, which reads the column. This is safe to do in the list settings, and is the one "add a value" recipe the app's guide gives |
| The minimum causal depth | The validation formula or the flow check that tests it | The app's plain-words checklist for that gate (a copy of the rule, never the only copy) |
| Who may approve | The approval validation on the list where the approval is recorded, the flow re-check of approver separation, and the permissions that decide who can edit the approval columns | The app's warning text. Test with two people: the rule means little when one account is raiser, owner and approver |
| Which columns a gate requires | The validation formula for that stage and the flow check for that stage move | The app's "what is missing" list |
| Anything in list validation | The column or list validation formula | The app's copy of the rule, and the tests in [Validation and test plan](06-validation-and-test-plan.md) and [Gate self-test](07-gate-self-test.md) |
| A list permission | The list's permissions page (or the group that holds the permission) | Re-run the permission tests; see section 6 |
| A flow | The flow in Power Automate | Re-run the tests for the gate it implements; the flows write with their owner's connection, so check who owns it |

**The order of work for any of these:**

1. Write down what you are changing and why, in your own build log, before you start.
2. Do it first in a copy of the site, not in the one people are using.
3. Change the lowest layer first ([Gates in the canvas app](10-canvas-app-gates.md) §2): permissions, then list validation, then flows. Only
   then update the app's warning copy so it still matches.
4. Re-run the tests that cover that gate ([Validation and test plan](06-validation-and-test-plan.md), [Gate self-test](07-gate-self-test.md)), including
   an attempt from the list's own grid, which does not go through the app.
5. Keep the result: what you tested, on what date, with whose account, and what you did not test.
6. If you change what a gate requires, decide whether your own build now differs from this kit's description, and say so.
7. Only then make it live.

None of these steps is a button on the Settings page, and none should become one.

## 5 · How a change to the setting works

**Save and log.** The administrator types the new value and a reason, and presses the button.

- No reason: nothing happens, and the page says a reason is required.
- With a reason: the app writes a line to `SettingsLog` first (setting name, old value, new value, reason), then writes the
  value to `AppSettings`. If the log write is refused, the setting is not touched.
- The log line carries *Created By* and *Created* from SharePoint, so the app does not write who or when itself.

**Restore old value.** Each log line has a button that puts that line's old value back.

- It needs a reason, and writes its own log line first ("Restored: ..." and the reason), then the setting.
- It is grayed out on a line whose old value already equals the current value.
- It is grayed out on the first value ever set, because there is nothing earlier to go back to (and restoring "empty"
  would only blank the setting).

**When something is missing or unreadable.** The app must keep working.

- No `AppBaseUrl` row, an empty list, or a list that cannot be read: the setting reads as empty, the record screens say
  "Not set up yet" where the link would be, and everything else works as before.
- `AdminGuide` empty or unreadable: the Set-up Guide page shows the built-in copy and says so.
- A refused write: the page shows the list's error in red, with "Not saved:" in front of it.

**Why the order is log first.** If the setting were written first and the log second, a failed log write would leave a
change with no record of it. Log first means a failure leaves a log line for a change that did not happen, which is the
safer mistake. Give the people who may change the setting rights on both lists, so the two writes succeed or fail
together.

## 6 · Who may change it: permissions, not the page

**The Settings page decides nothing.** It is visible to everyone who can open the app, and any role check inside the app
is a convenience ([Gates in the canvas app](10-canvas-app-gates.md), the layers table). The control is SharePoint permission on each of the
three lists.

The arrangement used in the worked build:

| Who | `AppSettings`, `SettingsLog`, `AdminGuide` |
|---|---|
| Site Owners | Full Control (so site owners are never locked out) |
| A "settings editors" group, with one named person in it | Edit |
| Site Members | Read |
| Site Visitors | Read |

To make it:

1. Create a SharePoint group for the settings editors and put the person or people in it.
2. On each of the three lists, stop inheriting permissions from the site, and set the four assignments above (do not copy
   the site's assignments across, or Members keep Edit).
3. Read the permissions back, and ask SharePoint for each test person's effective rights rather than trusting the screen.

`BugReports` is deliberately not in that table. It inherits the site's permissions, so anyone who can use the app and
add to the list can report a bug, and the people who can edit it are the site's normal editors (section 11).

Two things to know:

- **Stopping inheritance adds you.** SharePoint also gives the person who broke inheritance Full Control on that list.
  That is expected; remove it if you do not want it.
- **An administrator can still change anything.** Site owners and site collection administrators can edit these lists, so
  the log shows what happened through the app; it does not prove that nobody changed a row by another route.

**An add-only settings log.** A design goal for this build was an add-only log, if the platform allowed it on the
standard license. This build does **not** do that. What Microsoft's documentation says (checked 6 December 2026): a
permission level is a set of individual permissions, administrators can create custom permission levels, and *Add Items*
depends on *View Items*. That points to a custom level that can view and add, with *Edit Items* and *Delete Items* left
out, assigned on the log list only. I did not build or test it, and I did not confirm whether any license restriction
applies, so check both before relying on it. Even then it would not stop a site owner.

## 7 · The guide list

The Set-up Guide page reads `AdminGuide` each time it opens (it refreshes the list first, because the connector can otherwise show
a cached empty result), orders the topics by `Topic_Number`, and shows the one the person selects. A search box above the
topic list filters the topics by words in the title or the text, ignoring capitals; it only filters what was read, and
writes nothing.

- To change a guide topic, edit its row in the list. The people who can do that are the settings editors group.
- If you add a topic, give it the next `Topic_Number`.
- Keep the topics honest. The build has eleven topics. Six came first: how the app works; what is a setting and what
  needs a developer; a recipe for links to records; a recipe for adding a choice value (only for a choice nothing
  reads); how to read a refusal; what is not built yet. Five were added: **Using Copilot**, and four pages under it
  (what an AI assistant can help with; what it cannot do; why the gating, not the assistant, is the control; and how to
  get the app's YAML so an assistant can read it). When the app gains a feature, the "not built yet" topic is out of
  date until you edit it.
- **Using an assistant, in the Set-up Guide's own words, in short:** an assistant can help read the app and talk a change
  through, but it is not a control and does not decide what the lists accept. Give it only the app description and your
  question: never record data, people's names or e-mail addresses, site or tenant addresses, or passwords. Treat what it
  suggests as a draft, check it against the list's own refusal, and write down what you changed.
- **The YAML page** lists four ways to get the app's source: copy one control with *View code*; *Download a copy* of the
  app file and unzip it; the Power Platform command line; or a connected AI coding tool. The steps were checked against
  Microsoft's documentation, not each run here, except the last, which is how this app was built. Two small pictures of
  the menus are stored inside the app and shown on that page only; they are fixed in the app, and the page shows them
  only while that topic has the number 11. Renumber the topic and the pictures disappear.
- The Set-up Guide page also holds a text box with a plain-text description of the app's lists, flows and screens, which an
  administrator can copy and give to an assistant or a developer. It is text written into the app. It holds no data and no
  tenant details, and it needs updating by hand when the app changes.

## 8 · The record link and the web address setting

Each record screen shows a "Link to this record" built from `AppBaseUrl`, a question mark or ampersand, and the record's
list number (`inspection=<id>` or `nc=<id>`). The app reads those parameters when it starts, opens the matching record
screen, and loads the record.

- Set `AppBaseUrl` on the Settings page, once the app is published, to the app's own web address. The address contains
  your environment and tenant identifiers, which is why it is a setting and not part of the app: nothing identifying
  ships in the package.
- A person who opens a link still needs the app shared with them, and sees only what SharePoint lets them see. Sharing a
  canvas app is a step of its own.
- A canvas app cannot change the browser's address bar as someone moves around it. The link is the record's address, not
  the current page's.
- **A defect worth knowing about:** the first version read the record number in the app's start-up and the record screen
  opened before start-up had finished, so the record did not load. The fix is that the record screen reads the parameter
  itself if no record number has been set. If you build your own, test a link from a cold start in the published app; the
  Studio preview ignores address parameters.

## 9 · What was tested, and what was not

Tested in the author's own tenant, on 6 and 7 December 2026, with invented records and a small set of synthetic test accounts,
by one person. This is evidence about this build. It is not a statement that the build meets any standard.

| Check | Result |
|---|---|
| Save with an empty reason | Refused by the page |
| Save with a reason | Log line and setting both written; read back from the lists |
| Second save | The setting row was updated, not duplicated; the log line showed the earlier value as "old" |
| Restore with an empty reason | Refused by the page |
| Restore from a log line | Old value came back; a new "Restored" line was written; the restored line's own button grayed out |
| App start with a stored web address | The Settings page and both record screens showed it |
| Guide read from the list, with a refresh | Showed "Showing text from the guide list"; topic buttons changed the text |
| Record link, published app, cold start (inspection and non-conformance) | Opened the right record, signed in as the owner |
| Direct write to each admin list as an ordinary Members-group test account | Refused (HTTP 403) on all three lists; reading still worked |
| The same account pressing Save in the published app | The list refused the log line; the page showed the error in red; neither list changed |
| Guide search, in the Studio preview | A word in a title left that topic; a word found only inside a topic's text left that topic; a word found nowhere left none and showed "No topic matches that search." |
| Bug report sent from the Studio preview and from the published app, as the owner | One row written to `BugReports`; the form cleared and said it was sent; the report showed on the Bug reports page with the screen it came from |
| Corrective action added, completed, given evidence and approved, in the Studio preview, signed in as the owner, with a second synthetic test account named as approver (nobody signed in as that account) | The list accepted each write. Flows filled in the owner and approver e-mail copies and stamped completion and verification, about 20 to 120 seconds later. Evidence saved before the completion stamp had landed was not stamped as verified; saved again afterwards, it was |
| Approve with the raiser named as approver (the same person was also the owner) | Refused by the list ("List data validation failed"); nothing was written |
| Approve with the action's owner named as approver, a different person having raised the non-conformance | Refused by the list; nothing was written |
| Approve with the raiser named as approver, a different person owning the action | Refused by the list; nothing was written |
| Move a non-conformance from Analyzed to Actioned, then Closed, once its action was complete, verified and approved | The list accepted both moves; flows stamped each and the gate passed; the record then showed no further stage |
| Add a corrective action with the e-mail box, in the published app, as the owner | The list accepted it; about 30 seconds later a flow resolved the owner and the screen showed the owner's e-mail |
| Approve with the raiser named as approver, in the published app, as the owner, after the refusal text was changed (7 December) | Refused by the list; the screen showed the list's "List data validation failed" message and a sentence on what the list checks, with no request identifiers; the action still read as not approved. The text showed in red (the corrective-action message labels were changed to show a refusal in red; checked in the published app the same day) |
| In the published app, as the owner, on two existing corrective actions (10 December 2026, 3:30 to 3:35 AM by the lists' clock): on one that was already complete and verified, the e-mail box was used to name a different person as approver, then Approve was pressed. On the other, Mark complete, Save evidence, the e-mail box for a different approver, then Approve. In both, a different person was named from the raiser and from the action's owner, and nobody signed in as the approver | Every step was accepted by the list. Flows stamped the completion and verification dates (about 30 and 40 seconds after) and resolved the approver's e-mail copy. Both rows then read Approved = yes with the named approver, read back from the list |
| Raise a non-conformance and move it Raised, Contained, Analyzed through the app | Accepted by the list each time; flows stamped each stage. A save with an empty cause level 2 was refused by the list |

**Not tested, and not claimed:**

- Anyone other than the owner sending a bug report; an empty summary (the screen is built to refuse it; not run); a
  report that the list refuses; very long text in a report.
- The floating button on every one of the screens (seen on the Home, record and report screens, and in the published
  app on a few more).
- The corrective-action, refusal and stage tests above were first run in the Studio preview, as the owner only. In the
  published app, the full route on a corrective action (add with the e-mail box, complete, evidence, name an approver
  with the e-mail box, approve) has now been done, as the owner only, and one approval refusal (raiser named as
  approver) was repeated; the other two refusal cases were not repeated there.
  Nobody other than the owner pressed any button. In particular the list did not require the named approver to be the
  person who pressed Approve, and it did not require the action's owner to be the person who pressed Mark complete, even
  though the screen calls completing the owner's own act. So the record shows who was named, not who clicked. That is
  how this build behaves; it is not described here as a control.
- The people pickers for owner and approver. A drop-down search box showed no names when used in the preview, so the
  build now uses a box for the person's e-mail address, looked up through the Office 365 Users connection. That box
  is in the published app and has been used there to name an owner (once) and an approver (twice, on 10 December).
  The pickers were not fixed, only replaced, and the original picker was not run again.
- What the app shows when the list refuses a save. Earlier, one screen showed a formula error from the app's own text
  cutting and others showed request identifiers. The text was changed in 15 places; only the approval refusal has been
  run since. The list's own custom message does not reach the app, which shows "List data validation failed". The
  red color was seen on the approval refusal only; the other refusal screens were not run since the color change.
- The app lets "Record approver" save a person it has just warned about (the raiser, or the action's owner); only the
  list's refusal at Approve stopped the approval.
- A record opened straight after raising it showed its fields correctly in the last run; an earlier blank-fields case
  was not explained.
- Opening a link when the record number does not exist, or the person cannot see that record.
- Any person other than the owner and the synthetic test accounts.
- A site administrator who is not the owner.
- The add-only log (section 6).
- Phone layout; windows narrower than a laptop.
- Behavior with more than a few hundred rows. Every page that counts reads up to the Data row limit (500) from each
  list and now says so: a red line at the top of the page when a list it reads has reached the limit, "500+" on the
  home page, and "500+ rows" on the Health check's list line. This was tried only by lowering the limit to 3 and then
  2 in the editor with the rows already in the lists (the notices appeared where a list had that many rows and not
  where it had fewer). It was not tried with more than 500 rows. In that preview a list returned four rows with the
  limit at 3, so the platform's own cut-off was not seen; the notice is triggered by the row count reaching the limit,
  which is the cautious reading. The limit is written in one place (`varRowLimit`, set when the app starts) and must
  equal the Data row limit setting. The overdue list on Open work shows only the oldest 100 and now says "Oldest 100
  of N overdue".
- A real long refusal message in the published app after the last layout change. The wider message box was checked in the
  Studio preview with sample text only.

## 10 · What is not built yet

- Practice mode (Off, Practice, Live).
- The changed-while-open check (refusing a save when someone else changed the record after you opened it).
- Changing a bug's status, assigning it or attaching a picture to it from the app (status is changed in the list).
- A phone layout.
- Copy-link for screens other than the record screens.
- An add-only settings log.
- Optional tables for in-process checks, so the Compliance pages show "not available in this site" for those panels
  rather than inventing a zero.

## 11 · Bug reports

A person using the app can report a problem from any screen. This is a convenience for the build's author and testers,
not a control: nothing a bug report says changes a record, a gate or a setting.

- **The button.** A round *Report a bug* button sits in the bottom-right corner of every screen except the report screen
  itself (on the two record screens it sits a little higher, so it does not cover the "Link to this record" strip). It
  opens the *Report a bug* screen and remembers which screen it was pressed on.
- **The screen.** A short summary (required), details, and how bad it is (Low, Medium, High; Medium by default). The
  screen it came from is recorded in plain words, for example "Open work". **Send report** writes one row to
  `BugReports` with `Status` set to New and the signed-in person's e-mail copied into `Reporter_Email`; **Back** returns to
  the screen it came from. A refused or failed save shows "Not sent:" and the reason in red, and keeps what was typed.
- **The list.** Admin, then *Bug reports*, shows the count by status and every report, newest first, with the date,
  severity, status, screen, reporter and the start of the details. To change a status, open the `BugReports` list in
  SharePoint. The app does not change it.
- **What it does not do.** It has no assignee, no attachment and no notification. `Reporter_Email` is copied from the
  signed-in person, not checked. Anyone who can edit the list can change or delete a report, so it is not an audit
  record.
- **Seeing it work.** The first reports in the build's own list were real defects found while building: a record opened
  from the Raise screen showing blank fields until Refresh, and an error banner on the first visit to a Compliance page
  that was fixed and republished the same day.

## What this document does not do

It does not describe how to install the current build: see [Quick setup](14-list-setup-script.md) for that. It does not say the app
meets, or has been assessed against, any standard. It does not say anyone other than the author has reviewed or used the
build. It does not tell you to make any gate easier to change, and it does not add a field to the Settings page for
anything in section 3's "never" list.
