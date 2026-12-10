<#
.SYNOPSIS
  Fills in your SharePoint site address and list identifiers inside the kit's
  flow packages, so each one can be imported into Power Automate.

.DESCRIPTION
  Works offline on files only. It does not sign in, does not connect to
  Microsoft 365, and changes nothing in your tenant. It reads the zip files in
  -PackagesFolder, replaces the placeholder site address and the five
  placeholder list names, and writes new zip files to -OutFolder. The
  original zip files are never changed.

  You still import each zip yourself in Power Automate (My flows > Import >
  Import Package (Legacy)). Read this script before you run it.

  How to get the list identifiers (no sign-in in this script): see
  flows/README.md, step 2. You end up with lists.json (or lists.xml).

.PARAMETER SiteUrl
  The full address of the SharePoint site that holds the kit's lists, for
  example https://contoso.sharepoint.com/sites/Quality (no trailing slash).

.PARAMETER ListsFile
  The saved list file (lists.json, or lists.xml), from flows/README.md step 2.

.PARAMETER ListIds
  Alternative to -ListsFile: a hashtable of list title to identifier.

.PARAMETER PackagesFolder
  Folder holding the kit's flow zip files. Default: the "flows" folder next
  to this script's parent folder.

.PARAMETER OutFolder
  Folder to write the filled-in zip files to. Created if missing.

.EXAMPLE
  .\Prepare-FlowPackages.ps1 -SiteUrl https://contoso.sharepoint.com/sites/Quality -ListsFile .\lists.json -OutFolder .\ready
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory)][string]$SiteUrl,
  [string]$ListsFile,
  [hashtable]$ListIds,
  [string]$PackagesFolder = (Join-Path (Split-Path $PSScriptRoot -Parent) 'flows'),
  [Parameter(Mandatory)][string]$OutFolder
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$PlaceholderSite = 'https://YOURTENANT.sharepoint.com/sites/YOURSITE'
$Needed = 'Flow_Log','Nonconformance','CorrectiveAction','Inspection','Inspection_Archive'
$GuidPattern = '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'

$SiteUrl = $SiteUrl.TrimEnd('/')
if ($SiteUrl -notmatch '^https://[^/]+\.sharepoint\.com/sites/[^/]+$') {
  throw "SiteUrl should look like https://contoso.sharepoint.com/sites/Quality (got: $SiteUrl)"
}

# --- Work out the identifier of each list -----------------------------------
$ids = @{}
if ($ListIds) { foreach ($k in $ListIds.Keys) { $ids[[string]$k] = [string]$ListIds[$k] } }
elseif ($ListsFile) {
  if (-not (Test-Path $ListsFile)) { throw "ListsFile not found: $ListsFile" }
  $text = [System.IO.File]::ReadAllText((Resolve-Path $ListsFile))
  if ($text.TrimStart().StartsWith('{') -or $text.TrimStart().StartsWith('[')) {
    $j = $text | ConvertFrom-Json
    $rows = if ($j.value) { $j.value } elseif ($j.d.results) { $j.d.results } else { $j }
    foreach ($r in $rows) { $ids[[string]$r.Title] = [string]$r.Id }
  } else {
    $entries = [regex]::Matches($text, '<m:properties>.*?</m:properties>', 'Singleline')
    foreach ($e in $entries) {
      $t = [regex]::Match($e.Value, '<d:Title>(.*?)</d:Title>')
      $i = [regex]::Match($e.Value, '<d:Id[^>]*>(.*?)</d:Id>')
      if ($t.Success -and $i.Success) { $ids[[System.Net.WebUtility]::HtmlDecode($t.Groups[1].Value)] = $i.Groups[1].Value }
    }
  }
} else { throw 'Give -ListsFile or -ListIds.' }

$missing = @($Needed | Where-Object { -not $ids.ContainsKey($_) -or $ids[$_] -notmatch $GuidPattern })
if ($missing.Count) {
  throw ("No valid identifier found for list(s): " + ($missing -join ', ') +
         ". Check the list names match the kit exactly, and that the saved page is from this site.")
}

# --- Rewrite each package ----------------------------------------------------
if (-not (Test-Path $PackagesFolder)) { throw "PackagesFolder not found: $PackagesFolder" }
New-Item -ItemType Directory -Force -Path $OutFolder | Out-Null
$utf8 = New-Object System.Text.UTF8Encoding($false)
$zips = @(Get-ChildItem -Path $PackagesFolder -Filter *.zip | Sort-Object Name)
if (-not $zips.Count) { throw "No .zip files in $PackagesFolder" }

foreach ($zip in $zips) {
  $dest = Join-Path $OutFolder $zip.Name
  Copy-Item $zip.FullName $dest -Force
  $arc = [System.IO.Compression.ZipFile]::Open($dest, 'Update')
  try {
    foreach ($entry in @($arc.Entries | Where-Object { $_.FullName -like '*definition.json' })) {
      $name = $entry.FullName
      $sr = New-Object System.IO.StreamReader($entry.Open(), $utf8)
      $body = $sr.ReadToEnd(); $sr.Close()
      $body = $body.Replace($PlaceholderSite, $SiteUrl)
      # Match each placeholder with its closing quote: "Inspection" is also the start of "Inspection_Archive".
      foreach ($n in $Needed) { $body = $body.Replace('"LIST:' + $n + '"', '"' + $ids[$n] + '"') }
      if ($body -match 'LIST:[A-Za-z_]+' -or $body.Contains('YOURTENANT')) {
        throw "$($zip.Name): a placeholder was left in the package; nothing written for this file."
      }
      $badTable = @([regex]::Matches($body, '"table":\s*"([^"]*)"') | ForEach-Object { $_.Groups[1].Value } |
                    Where-Object { $_ -notmatch $GuidPattern })
      if ($badTable.Count) {
        throw "$($zip.Name): a list value is not an identifier ($($badTable[0])); nothing written for this file."
      }
      $entry.Delete()
      $new = $arc.CreateEntry($name)
      $sw = New-Object System.IO.StreamWriter($new.Open(), $utf8)
      $sw.Write($body); $sw.Close()
    }
  } catch { $arc.Dispose(); Remove-Item $dest -Force -ErrorAction SilentlyContinue; throw }
  $arc.Dispose()
  Write-Host "Ready: $dest"
}
Write-Host ""
Write-Host "Done. $($zips.Count) package(s) written to $OutFolder."
Write-Host "Next: in Power Automate choose My flows > Import > Import Package (Legacy), pick one zip,"
Write-Host "set the flow to 'Create as new', choose your SharePoint connection, then Import."
Write-Host "Imported flows arrive switched off. Nothing was sent to Microsoft by this script."
