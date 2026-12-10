# List setup script

`tools/setup-lists.js` creates the kit's SharePoint lists for you, so you do not have to type about a hundred
columns and three validation formulas by hand. The by-hand steps in `docs/09-microsoft-lists-build.md` remain the
documented method and the fallback. Both should give you the same lists.

This is Route A (SharePoint lists). On Route A, gate conditions are enforced by list validation on every write path,
but there are no column-level permissions, so a field can be altered after its stage has passed until closure. Route
B is where per-column, per-record, stage-conditional locking becomes available. See
`docs/03-implementation-guide.md`.

## What it creates

Nine lists: `Inspection`, `Nonconformance`, `CorrectiveAction`, `Flow_Log`, `Inspection_Archive`, `AppSettings`,
`SettingsLog`, `AdminGuide` and `BugReports`, with their columns, version history on, and the three validation
formulas of `docs/09-microsoft-lists-build.md` §3.

## What it does not do

It does not set permissions (see `docs/13-app-settings-and-admin.md` for the three settings lists), build the flows
(see `flows/README.md`) or install the app. It does not delete, rename or change anything that already exists. If one
of these list names is already in the site, it stops.

## Steps

1. Use a SharePoint team site where you are an owner. A new, empty site is safest.
2. Read `tools/setup-lists.js`. It is one file with no outside libraries, and it talks only to the site you paste it
   into.
3. Open the site, press F12 (or Ctrl+Shift+J) and choose **Console**.
4. Paste the whole file and press Enter. Your browser may warn you and ask you to type `allow pasting`. It does that
   because anything pasted there runs with your sign-in. That is why you read the file first. Do not start your
   browser with a setting that turns the warning off.
5. It prints what it will create and asks you to confirm.
6. When it finishes, copy the PowerShell line it prints. That line prepares the flow packages for this site.

If it stops part way, it names what it had made. Those lists are incomplete: use a new site, or delete exactly the
lists it named, and run it again.

## What was tried

Tried by the author only, in one tenant, on 9 December 2026.

| Check | Result |
|---|---|
| New, empty site | Nine lists created |
| Compared with the author's hand-built site (column names, types, required, unique, defaults, choices, lookups, validation formulas, version settings) | No differences, after one fix to the person columns found by this comparison |
| Validation messages | Two differ only in punctuation: the script uses the wording in `docs/09-microsoft-lists-build.md`, the hand-built site has a period where the guide has a dash |
| Second run on the same site | Said all nine lists are already there; changed nothing |
| A site where some of the names exist | Stopped and named them; changed nothing |
| A draft record, then records that break each rule | The draft saved; the records that broke a rule, and a repeated reference, were refused |

**Not tried:** a person without permission to create lists (the script checks first and says so; that path was not
run); another tenant; pasting into the console by hand (the file was run in the page by a tool); the full gate
self-test in `docs/07-gate-self-test.md`.
