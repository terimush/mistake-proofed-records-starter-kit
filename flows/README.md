# Flow packages

Sixteen Power Automate flows (F1a to F11), one zip file each. They hold no
tenant details: the site address and the five list names are placeholders.
`tools/Prepare-FlowPackages.ps1` fills them in for your site. Nothing is
imported until you do it yourself.

**Tested by the author only**, on one flow (F1a) in one tenant: a filled-in
package imported as a new flow, switched off, with the author's own lists.
Not tested: a different site or tenant, importing all sixteen, or running the
imported flows. Environments with a Dataverse database turn off this import
route (Microsoft shows "Create in Dataverse solutions"); use a plain
environment, such as the default one in a Microsoft 365 tenant.

## Steps

1. Build the lists first (see `docs/09-microsoft-lists-build.md`). The list
   names must match exactly: Flow_Log, Nonconformance, CorrectiveAction,
   Inspection, Inspection_Archive.
2. While signed in to Microsoft 365, open this address in your browser (put
   in your own site) and save the page as `lists.xml`:
   `https://YOURTENANT.sharepoint.com/sites/YOURSITE/_api/web/lists?$select=Title,Id`
3. Read the script, then run it (PowerShell, no sign-in, files only):
   ```powershell
   .\tools\Prepare-FlowPackages.ps1 -SiteUrl https://YOURTENANT.sharepoint.com/sites/YOURSITE -ListsFile .\lists.xml -OutFolder .\ready
   ```
   It stops with a message if a list is missing or a placeholder is left. The
   zips in `flows` are not changed.
4. In Power Automate: My flows, Import, Import Package (Legacy). Pick one zip
   from `ready`. Set the flow to **Create as new** (not Update), choose your
   SharePoint connection, then Import. Repeat for each of the sixteen.
5. Imported flows arrive switched off. Open each, check it, then switch it on.
   Do the tests in `docs/06-validation-and-test-plan.md` before relying on
   them.
