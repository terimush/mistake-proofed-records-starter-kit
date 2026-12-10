# The draft Power App (`QMS_App.msapp`)

A draft Power Apps canvas app that shows the kit's idea in use: **the list enforces, the app guides.** It
has 15 screens: incoming inspection, non-conformances, read-only compliance status, and admin pages (health
check, guide, settings, bug reports).

**This copy is from 6 December 2026.** The author's own build has changed since: it is now named "Quality Records
App", its guide page is "Set-up Guide", it says when a count may be too low, and the owner and approver are typed as
e-mail addresses instead of picked. None of that is in this file. What has since been tested in the author's own build,
and what has not, is listed in `docs/13-app-settings-and-admin.md`; the statements below describe this copy.

## What it is, and is not

- A draft, built by its author in a personal Microsoft 365 tenant with synthetic data only.
- Not reviewed and not tested by anyone but its author. It is not part of kit version 2.0.0.
- Built but not yet tested: adding, completing, adding evidence to and approving corrective actions from the
  non-conformance screen. The Owner and Approver pickers have not been checked by hand.
- No phone layout. Tablet size only.
- Not certification, and no warranty. See `DISCLAIMER.md`.
- The app shows what is missing before a save and shows the list's refusal after one. If someone bypasses
  the app, the list still refuses. Nothing in the app is a control.
- "QMS App" is its working name and appears on its screens.

## Route A, and what it does not give you

The app sits on SharePoint lists, which is Route A in the kit. On Route A, gate conditions are enforced by
list validation on every write path, but there are no column-level permissions, so a field can be altered
after its stage has passed, until the record is closed. Route B is where per-column, per-record, stage-
conditional locking becomes available. See `docs/03-implementation-guide.md`.

## What was removed from this copy

The author's SharePoint site address, site name, list and connection IDs and environment name were replaced
with placeholders. The data sources therefore point nowhere. When you open the file in Power Apps Studio you
will see an error such as "The remote name could not be resolved: your-tenant.sharepoint.com". That is
expected.

## To try it

1. Build the kit's SharePoint lists and flows in your own site. The app expects the lists Inspection,
   Nonconformance, CorrectiveAction and Flow_Log, plus AppSettings, SettingsLog, AdminGuide and BugReports.
2. In Power Apps, choose **Apps**, then **Import app**, then **From file (.msapp)**, and pick
   `QMS_App.msapp`.
3. In Studio, remove each broken data source and add the matching list from your own site. Check the screens
   before you save.
4. Use synthetic data only while you check it.
