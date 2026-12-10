# Flow packages

Sixteen Power Automate flows (F1a to F11), one zip file each. They hold no
tenant details: the site address and the five list names are placeholders.
`tools/Prepare-FlowPackages.ps1` fills them in for your site. Nothing is
imported until you do it yourself.

**The internal IDs inside these packages were replaced with new ones after the test described below, so the files
as published here have not themselves been imported.**

**Tested by the author only**, on one flow (F1a) in one tenant: a filled-in
package imported as a new flow, switched off, with the author's own lists.
Not tested: the one-line console download as written (the same request was run and worked, but the file download was not), a different site or tenant, importing all sixteen, or running the
imported flows. Environments with a Dataverse database turn off this import
route (Microsoft shows "Create in Dataverse solutions"); use a plain
environment, such as the default one in a Microsoft 365 tenant.

These flows are for Route A (SharePoint lists). On Route A, gate conditions are enforced by list validation on every
write path, but there are no column-level permissions, so a field can be altered after its stage has passed until
closure. Route B is where per-column, per-record, stage-conditional locking becomes available. See
`docs/03-implementation-guide.md`.

## Steps

1. Build the lists first (see `docs/09-microsoft-lists-build.md`). The list
   names must match exactly: Flow_Log, Nonconformance, CorrectiveAction,
   Inspection, Inspection_Archive.
2. Get the list identifiers into a file called `lists.json`. While signed in
   to Microsoft 365, open your SharePoint site, press F12, choose Console,
   paste this one line and press Enter (your browser may ask you to type
   "allow pasting" first; read the line before you paste it). It only reads
   the names and identifiers of your lists and saves them as a file:
   ```js
   fetch(location.origin+_spPageContextInfo.webServerRelativeUrl+'/_api/web/lists?$select=Title,Id',{headers:{Accept:'application/json;odata=nometadata'}}).then(r=>r.text()).then(t=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t]));a.download='lists.json';a.click()})
   ```
   Opening the `_api/web/lists` address directly in the address bar returned
   "unauthorized" when the author tried it; the request above sends the JSON
   header that SharePoint expects. No console? Pass the five identifiers by
   hand instead with `-ListIds @{Flow_Log='...'; Nonconformance='...'; ...}`.
3. Read the script, then run it (PowerShell, no sign-in, files only):
   ```powershell
   .\tools\Prepare-FlowPackages.ps1 -SiteUrl https://YOURTENANT.sharepoint.com/sites/YOURSITE -ListsFile .\lists.json -OutFolder .\ready
   ```
   It stops with a message if a list is missing or a placeholder is left. The
   zips in `flows` are not changed.
4. In Power Automate: My flows, Import, Import Package (Legacy). Pick one zip
   from `ready`. Set the flow to **Create as new** (not Update), choose your
   SharePoint connection, then Import. Repeat for each of the sixteen.
5. Imported flows arrive switched off. Open each, check it, then switch it on.
   Do the tests in `docs/06-validation-and-test-plan.md` before relying on
   them.
