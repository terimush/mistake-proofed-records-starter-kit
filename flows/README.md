# Flow packages

Sixteen Power Automate flows (F1a to F11), one zip file each. They hold no
tenant details: the site address and the five list names are placeholders.
`tools/Prepare-FlowPackages.ps1` fills them in for your site. Nothing is
imported until you do it yourself.

**Tried by the author only**, in one tenant, on 9 December 2026: on a new, empty site with lists made by
`tools/setup-lists.js`, all sixteen packages were filled in by the helper, imported as new flows and switched on. One
record was walked from Draft to Closed, with its non-conformance and corrective action, and every flow on that path
did its step; the nightly check and the archive job were run by hand and succeeded, and the archive job moved a
record that had been given an old closing date. The flows were switched off afterwards.

Found on that run and fixed: the helper had put the wrong value in the archive list's place, so the archive job did
not import. If you downloaded the helper before this fix, download it again.

Not tried: another tenant, a person other than the author, importing by hand all sixteen in the screens described
below (a script clicked them), the refusal paths of every gate, or leaving the flows running for days. Environments
with a Dataverse database turn off this import route (Microsoft shows "Create in Dataverse solutions"); use a plain
environment, such as the default one in a Microsoft 365 tenant.

These flows are for Route A (SharePoint lists). On Route A, gate conditions are enforced by list validation on every
write path, but there are no column-level permissions, so a field can be altered after its stage has passed until
closure. Route B is where per-column, per-record, stage-conditional locking becomes available. See
`docs/03-implementation-guide.md`.

## Steps

1. Make the lists. The quickest way is `tools/setup-lists.js` (see `docs/14-list-setup-script.md`); the by-hand
   method is `docs/09-microsoft-lists-build.md`.
2. Run the helper (PowerShell, no sign-in, it only reads and writes files). If you used the setup script, copy the
   command it printed at the end; it already holds your site address and list identifiers:
   ```powershell
   .\tools\Prepare-FlowPackages.ps1 -SiteUrl https://YOURTENANT.sharepoint.com/sites/YOURSITE -OutFolder .\ready -ListIds @{Flow_Log='...'; Nonconformance='...'; CorrectiveAction='...'; Inspection='...'; Inspection_Archive='...'}
   ```
   It stops with a message if a list is missing or a value is not an identifier. The zips in `flows` are not changed.
   If Windows says that running scripts is disabled, or that the file is blocked because it was downloaded, read the
   script, then run these two lines in the same window and try again. The first lasts only while the window is open:
   ```powershell
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
   ```
   ```powershell
   Unblock-File .\tools\Prepare-FlowPackages.ps1
   ```
   If your organization controls this setting, the first line may be refused; ask your IT team.
3. Built your lists by hand? Get the identifiers into a file. While signed in, open your SharePoint site, press F12,
   choose Console, read this line, paste it and press Enter. It saves your list names and identifiers as `lists.json`
   (this download was not run as written), which you pass with `-ListsFile .\lists.json` instead of `-ListIds`:
   ```js
   fetch(location.origin+_spPageContextInfo.webServerRelativeUrl+'/_api/web/lists?$select=Title,Id',{headers:{Accept:'application/json;odata=nometadata'}}).then(r=>r.text()).then(t=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t]));a.download='lists.json';a.click()})
   ```
4. In Power Automate: My flows, Import, Import Package (Legacy). Pick one zip
   from `ready`. Set the flow to **Create as new** (not Update), choose your
   SharePoint connection, then Import. Repeat for each of the sixteen.
5. Imported flows arrive switched off. Open each, check it, then switch it on.
   Do the tests in `docs/06-validation-and-test-plan.md` before relying on
   them.
