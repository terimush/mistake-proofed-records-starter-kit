# Quick setup: the list script and the preparation page

To just follow the steps, use the [Quick start](../QUICK-START.md). This page holds the details and what was tried.

Two files do the repetitive part of building the kit on Route A. `tools/setup-lists.js` makes the SharePoint lists.
`tools/prepare.html` puts your site address and list identifiers into the flow package and the app file. The by-hand
steps in [Building it on Microsoft Lists](09-microsoft-lists-build.md) remain the documented method and the fallback.

This is Route A (SharePoint lists). On Route A, gate conditions are enforced by list validation on every write path,
but there are no column-level permissions, so a field can be altered after its stage has passed until closure. Route
B is where per-column, per-record, stage-conditional locking becomes available. See
[Implementation guide](03-implementation-guide.md).

## Steps

1. **Use a new SharePoint team site** where you are an owner.
2. **Make the lists.** Read `tools/setup-lists.js`, open your site, press F12 (or Ctrl+Shift+J), choose **Console**,
   paste the whole file and press Enter. Your browser may warn you and ask you to type `allow pasting`, because
   anything pasted there runs with your sign-in. That is why you read the file first. It shows its plan and asks
   before it creates anything. At the end it prints a **setup code**: one line starting `{"site":`. Copy it.
3. **Get your files ready.** Open `tools/prepare.html` from your downloaded copy of the kit (double-click it), paste
   the setup code and press the button. Save the two files it offers. The page works on your computer only. If you
   already have these flows and want to tell the new copies apart, type an ending such as `TEST` in the optional box;
   it is added to the sixteen flow names. It does not rename the app: give the app its own name when you save it.
4. **Import the flows.** In Power Automate: My flows, Import, Import Package (Legacy), choose `AllFlows.zip`. All
   sixteen flows are listed and already set to **Create as new**. Choose your SharePoint connection, then Import.
5. **Switch the flows on.** They arrive switched off. In My flows, switch on each of the sixteen.
6. **Import the app.** In Power Apps: Apps, Import app, From file (.msapp), choose `Quality_Records_App.msapp`.
   Allow its two connections (SharePoint and Office 365 Users) if you are asked, check the screens, save and publish.
   When you save, check the name. Studio may suggest the name of an app you already have and offer **Replace
   existing**; choosing that overwrites the other app. Type a new name unless overwriting is what you mean to do.
7. **Test before you rely on it**, with synthetic records: [Validation and test plan](06-validation-and-test-plan.md).

## A receipt that is not accepted

A receipt with a result other than Accept needs a non-conformance before it can move to Dispositioned. Raise one under
**Non-conformances**, then open the receipt (at Inspected), pick it under **Link a non-conformance to this receipt**
and press **Link**. A flow copies its reference to the receipt; press **Refresh** until the checklist says Done. The
list leaves out non-conformances that are closed or already linked, so link before you close it.

If **Verified on** stays missing after you save the evidence on a corrective action, change the evidence text and save
again. In one run the flow that sets it failed because the record was changed at the same moment.

## What the list script creates

Nine lists: `Inspection`, `Nonconformance`, `CorrectiveAction`, `Flow_Log`, `Inspection_Archive`, `AppSettings`,
`SettingsLog`, `AdminGuide` and `BugReports`, with their columns, version history on, the three validation formulas
of [Building it on Microsoft Lists](09-microsoft-lists-build.md) §3, and the app's eleven guide topics. It also lets only site owners edit
`AppSettings`, `SettingsLog` and `AdminGuide`; members can read them.

It never deletes, renames or changes a list that was there before.

## Checking lists you already have

Paste the same script into a site that already has any of the lists. It creates and changes nothing. It compares what
is there with the kit (columns, types, required and unique settings, defaults, choices, lookups, the three formulas,
version history, and whether the settings lists have their own permissions) and names each difference. If all nine
lists are there it prints the setup code, so the preparation page also works for lists built by hand. It does not
compare the wording of validation messages.

If creation stops part way, the script names what it had made. Use a new site, or delete exactly those lists.

## What was tried

Tried by the author only, in one tenant, on 9 and 10 December 2026.

The app file was replaced twice on 10 December 2026: to add the link control, and then to make text grow with the
window. The rows below that mention an app file made by the page used an earlier file.

| Check | Result |
|---|---|
| New, empty site | Nine lists, eleven guide topics, settings lists limited to owners for editing |
| Compared with the author's hand-built site | No differences in column and rule settings |
| Second run | Reported no differences, changed nothing |
| One formula, one choice list and one "required" setting changed on purpose | Named exactly those three |
| Run against the hand-built site | No differences, changed nothing |
| Records that break each formula, and a repeated reference | Refused |
| Preparation page, with a test site's setup code | Made both files; refused text that is not a setup code |
| The optional name ending | All sixteen names in the package ended with it; unusual characters were refused. A package made with an ending imported all sixteen |
| App file made by the page | Opened from file in Studio after the two connections were allowed. Without re-adding any list it showed the test site's record, the eleven guide topics from `AdminGuide` and the list counts on the Health check. It was not saved or published, and nothing was written through it |
| `AllFlows.zip` | A copy with test names imported all sixteen at once, they switched on, and one flow was seen to run. The file made by the page was accepted at upload and not imported |
| A run from a downloaded copy on another new site | Lists made, both files made, flows imported and switched on, app saved as a new app and published. One inspection and one non-conformance with a corrective action reached Closed. That app file had no link control, so the link was set in the list. Once a stage stamp did not arrive until the record was saved again; the cause is not known |
| The link control, in the author's own app | A rejected receipt was linked to a new non-conformance and accepted at Dispositioned |
| The [Quick start](../QUICK-START.md) steps on another new site, with the app file from before text scaling | Imported, saved as a new app and published; the web address setting saved and a record showed its link; the list refused 6 checked of 5 received; one accepted receipt reached Closed with its stamps |
| Text scaling, in the author's own app | Published and loaded its data; screens looked at on two window sizes |
| Current app file, on a test site that already had the lists and one record | Filled by the page, imported, saved as a new app and published. It showed that site's record, with larger text, and the list counts on the Health check. Nothing was written through it |

**Not tried:** a person without permission to create lists; another tenant; pasting into the console by hand (the file
was run in the page by a tool); saving the files from the page by hand; the full gate self-test in
[Gate self-test](07-gate-self-test.md); following the Quick start by hand; writing records with the current app file; a
rejected receipt with an app file made by the page; what the app shows if the list refuses a link.
