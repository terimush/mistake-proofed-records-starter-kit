# The Power App (`Quality_Records_App.msapp`)

A draft Power Apps canvas app that shows the kit's idea in use: **the list enforces, the app guides.** It
covers incoming inspection, non-conformances, read-only compliance status, and admin pages (health check,
set-up guide, settings, bug reports). This copy was saved from the author's build on 10 December 2026.

**Do not import this file as it is.** It has placeholders for the site address and list identifiers. Fill them in
with `tools/prepare.html` first; the steps are in [Quick setup](../docs/14-list-setup-script.md). Editing an app file outside Power
Apps Studio is not something Microsoft supports, so a later change by Microsoft could stop this working. If it does,
open the filled file, remove each broken data source and add the matching list by hand.

## What it is, and is not

- A draft, built by its author in a personal Microsoft 365 tenant with synthetic data only. It is not part of
  kit version 2.0.0.
- Not reviewed and not tested by anyone but its author. What was and was not tried is listed in
  [App settings and admin](../docs/13-app-settings-and-admin.md).
- No phone layout. Tablet size only.
- The app stays responsive, and its text and layout grow with the window, up to 1.5 times. One named formula,
  `nfScale` in `App.Formulas`, does it.
- Counts read at most the app's data row limit (500) from a list, and say so when they reach it.
- The list does not require the person who presses Approve to be the named approver.
- Not certification, and no warranty. See [Disclaimer](../DISCLAIMER.md).
- Nothing in the app is a control. If someone bypasses it, the list still refuses.

## Route A, and what it does not give you

The app sits on SharePoint lists, which is Route A in the kit. On Route A, gate conditions are enforced by
list validation on every write path, but there are no column-level permissions, so a field can be altered
after its stage has passed, until the record is closed. Route B is where per-column, per-record, stage-
conditional locking becomes available. See [Implementation guide](../docs/03-implementation-guide.md).
