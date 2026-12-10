# The Power App (`Quality_Records_App.msapp`)

A draft Power Apps canvas app that shows the kit's idea in use: **the list enforces, the app guides.** It
covers incoming inspection, non-conformances, read-only compliance status, and admin pages (health check,
set-up guide, settings, bug reports). This copy was saved from the author's build on 9 December 2026.

## What it is, and is not

- A draft, built by its author in a personal Microsoft 365 tenant with synthetic data only. It is not part of
  kit version 2.0.0.
- Not reviewed and not tested by anyone but its author. What was and was not tried is listed in
  `docs/13-app-settings-and-admin.md`.
- **This file as published has not been opened or imported.** It is the author's build with the site address and
  the IDs replaced by placeholders.
- No phone layout. Tablet size only.
- Counts read at most the app's data row limit (500) from a list, and say so when they reach it.
- The list does not require the person who presses Approve to be the named approver.
- Not certification, and no warranty. See `DISCLAIMER.md`.
- Nothing in the app is a control. If someone bypasses it, the list still refuses.

## Route A, and what it does not give you

The app sits on SharePoint lists, which is Route A in the kit. On Route A, gate conditions are enforced by
list validation on every write path, but there are no column-level permissions, so a field can be altered
after its stage has passed, until the record is closed. Route B is where per-column, per-record, stage-
conditional locking becomes available. See `docs/03-implementation-guide.md`.

## What was removed from this copy

The author's SharePoint site address, site name, list, connection and environment IDs were replaced with
placeholders. The data sources therefore point nowhere. When you open the file in Power Apps Studio you will see
an error naming `your-tenant.sharepoint.com`. That is expected.

## To try it

1. Make the lists (`docs/14-list-setup-script.md`) and the flows (`flows/README.md`) in your own site.
2. In Power Apps, choose **Apps**, then **Import app**, then **From file (.msapp)**, and pick
   `Quality_Records_App.msapp`.
3. In Studio, remove each broken data source and add the matching list from your own site: Inspection,
   Nonconformance, CorrectiveAction, Flow_Log, AppSettings, SettingsLog, AdminGuide and BugReports. Add the
   Office 365 Users connection. Check the screens before you save.
4. Use synthetic data only while you check it.
