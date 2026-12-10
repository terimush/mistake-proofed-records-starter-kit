/*
  Mistake-Proofed Quality Records - list setup (Route A, SharePoint lists)
  Kit 2.0.0 plus unreleased additions. Script dated 9 December 2026.

  WHAT IT DOES
    On a site that has none of these lists: creates nine lists with their columns and the three validation
    rules from docs/09-microsoft-lists-build.md section 3, adds the app's guide topics, and lets only site
    owners edit the three settings lists.
    On a site that already has some or all of them: changes nothing. It checks what is there against the kit
    and lists the differences.
    Either way it ends with a "setup code": one line you paste into tools/prepare.html.

  WHAT IT DOES NOT DO
    It never deletes, renames or changes a list that was there before. It does not build flows or install the
    app. It sends nothing anywhere except to the site you paste it into.

  HOW TO RUN IT (read it first)
    Open your SharePoint site, press F12, choose Console, paste this whole file, press Enter.
    Your browser may ask you to type "allow pasting" first. It does that because pasted code runs as
    you. Read the code before you paste it. It shows its plan and asks before it creates anything.
*/
(async () => {
  const VERSION = 'kit 2.0.0 + unreleased, list script 2026-12-10';

  // ----- Column helpers ----------------------------------------------------------------------------
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const field = (type, name, extra = '', inner = '') =>
    `<Field Type="${type}" Name="${name}" StaticName="${name}" DisplayName="${name}" ${extra}>${inner}</Field>`;
  const text = (name, extra = '') => field('Text', name, 'MaxLength="255" ' + extra);
  const unique = name => text(name, 'EnforceUniqueValues="TRUE" Indexed="TRUE"');
  const note = name => field('Note', name, 'NumLines="6" RichText="FALSE"');
  const num = (name, extra = '') => field('Number', name, extra);
  const when = (name, format = 'DateTime') => field('DateTime', name, `Format="${format}" FriendlyDisplayFormat="Disabled"`);
  const person = name => field('User', name, 'List="UserInfo" ShowField="Title" UserSelectionMode="PeopleOnly"');
  const yesNo = name => field('Boolean', name, '', '<Default>0</Default>');
  const choice = (name, values, dflt) => field('Choice', name, 'Format="Dropdown" FillInChoice="FALSE"',
    (dflt ? `<Default>${esc(dflt)}</Default>` : '') +
    '<CHOICES>' + values.map(v => `<CHOICE>${esc(v)}</CHOICE>`).join('') + '</CHOICES>');
  const lookup = (name, target, shows, required) => ({ name, target, shows, required });

  // ----- The three validation rules, as written in docs/09 section 3 -------------------------------
  const RULE_INSPECTION = `=AND(
   IF( [Stage]="Draft", TRUE,
       AND( NOT(ISBLANK([Quantity_Checked])),
            [Quantity_Checked] <= [Quantity_Received],
            NOT(ISBLANK([Result])),
            NOT(ISBLANK([Inspector_Email])) ) ),
   IF( OR([Stage]="Draft", [Stage]="Inspected"), TRUE,
       IF( [Result]="Accept", TRUE,
           NOT(ISBLANK([NC_Reference_Text])) ) ),
   IF( [Stage]<>"Closed", TRUE,
       IF( [Result]="Accept", TRUE,
           [Closure_Ready]=TRUE ) )
)`;
  const RULE_NONCONFORMANCE = `=OR(
   AND( ISBLANK([Cause_Level_1]), ISBLANK([Cause_Level_2]), ISBLANK([Cause_Level_3]) ),
   AND( NOT(ISBLANK([Cause_Level_1])),
        NOT(ISBLANK([Cause_Level_2])),
        NOT(ISBLANK([Cause_Level_3])),
        [Cause_Level_2] <> [Cause_Level_1],
        [Cause_Level_3] <> [Cause_Level_2],
        [Cause_Level_3] <> [Cause_Level_1] ) )`;
  const RULE_ACTION = `=IF( [Approved] <> TRUE, TRUE,
     AND( NOT(ISBLANK([Approved_By_Email])),
          NOT(ISBLANK([Raised_By_Email])),
          NOT(ISBLANK([Owner_Email])),
          [Approved_By_Email] <> [Raised_By_Email],
          [Approved_By_Email] <> [Owner_Email] ) )`;

  // ----- The lists ---------------------------------------------------------------------------------
  // titleRequired: whether the built-in Title column must be filled. titleName: its label, if not "Title".
  const LISTS = [
    { name: 'Inspection', titleRequired: false, columns: [
        unique('Reference'), text('Item'), text('Source'), num('Quantity_Received', 'Required="TRUE"'),
        num('Quantity_Checked'), choice('Result', ['Accept', 'Reject', 'Use-as-is', 'Rework']),
        choice('Stage', ['Draft', 'Inspected', 'Dispositioned', 'Closed'], 'Draft'), person('Inspector'),
        text('Inspector_Email'), text('NC_Reference_Text'), text('Stage_Last_Processed'), when('Inspected_On'),
        when('Dispositioned_On'), when('Closed_On'), when('Closure_Recheck_At'), yesNo('Closure_Ready'), note('Notes') ],
      lookups: [ lookup('Nonconformance', 'Nonconformance', 'NC_Reference', false) ],
      rule: RULE_INSPECTION,
      message: 'Something a stage this record has already passed still needs filling in. To mark it inspected: the quantity checked (not more than received), the result, and the inspector. To disposition a non-Accept result: a linked non-conformance. To close it: the linked non-conformance and its corrective action have to be complete — the panel in the app says which part is outstanding.' },
    { name: 'Nonconformance', titleRequired: false, columns: [
        unique('NC_Reference'), choice('Severity', ['Minor', 'Major', 'Critical']),
        choice('Source', ['Incoming inspection', 'In-process', 'Final inspection', 'Customer complaint', 'Internal audit', 'Other']),
        num('Quantity_Affected', 'Decimals="0" Min="0"'), note('Description'), note('Containment'),
        text('Cause_Level_1'), text('Cause_Level_2'), text('Cause_Level_3'), text('Cause_Level_4'), text('Cause_Level_5'),
        choice('Stage', ['Raised', 'Contained', 'Analyzed', 'Actioned', 'Closed'], 'Raised'), person('Raised_By'),
        text('Raised_By_Email'), when('Raised_On'), when('Contained_On'), when('Analyzed_On'), when('Actioned_On'),
        when('Closed_On') ],
      lookups: [ lookup('Inspection', 'Inspection', 'Reference', false) ],
      rule: RULE_NONCONFORMANCE,
      message: 'Root cause goes in three levels or none — keep asking why, and make each level answer why the one above it happened.' },
    { name: 'CorrectiveAction', titleRequired: false, columns: [
        unique('CA_Reference'), note('Action'), person('Owner'), text('Owner_Email'), person('Approved_By'),
        text('Approved_By_Email'), text('Raised_By_Email'), when('Due', 'DateOnly'), yesNo('Complete'),
        when('Completed_On'), note('Effectiveness_Check'), when('Verified_On'), yesNo('Approved') ],
      lookups: [ lookup('Nonconformance', 'Nonconformance', 'NC_Reference', true) ],
      rule: RULE_ACTION,
      message: 'An approved action needs an approver, and the approver cannot be the person who raised the non-conformance or the person who owns the action. Record the approver, wait for their name to resolve, then mark it approved.' },
    { name: 'Flow_Log', titleRequired: false, columns: [
        text('Flow'), text('Source_List'), text('Source_Item_Id'), text('Outcome'), note('Detail') ] },
    { name: 'Inspection_Archive', titleRequired: false, description: 'Archive of closed inspections. Written only by the archive job.', columns: [
        text('Reference'), text('Item'), text('Source'), text('Result'), text('Stage'), num('Quantity_Received'),
        num('Quantity_Checked'), when('Inspected_On'), when('Dispositioned_On'), when('Closed_On'),
        when('Original_Created'), text('Original_Created_By'), when('Archived_On'), note('Record_Json') ] },
    { name: 'AppSettings', titleRequired: true, description: 'Settings the app reads. Never holds anything a gate depends on.', columns: [
        note('Setting_Value'), note('Setting_Note') ] },
    { name: 'SettingsLog', titleRequired: true, description: 'One line per settings change: old value, new value, who, when, reason.', columns: [
        note('Old_Value'), note('New_Value'), note('Reason') ] },
    { name: 'AdminGuide', titleRequired: true, description: 'Guide topics shown on the app guide page.', columns: [
        num('Topic_Number'), note('Topic_Body') ] },
    { name: 'BugReports', titleRequired: true, titleName: 'Summary', description: 'Bug reports raised from the app.', columns: [
        note('Details'), text('Screen'), choice('Severity', ['Low', 'Medium', 'High'], 'Medium'),
        choice('Status', ['New', 'Investigating', 'Fixed', "Won't fix"], 'New'), text('Reporter_Email') ] }
  ];

  const PROTECTED = ['AppSettings', 'SettingsLog', 'AdminGuide'];

  // ----- The app's guide topics, loaded into AdminGuide: [number, title, text] ------------------------
  const GUIDE = [
    [1, "How this app works", "The list enforces. The app guides. Records live in three SharePoint lists: Inspection, Nonconformance and CorrectiveAction. Flows stamp the system dates (inspected, contained, closed and so on) and lock closed records. This app shows what is missing before you save, shows the list's refusal when you save, and waits for the flow. If you bypass the app, the list still refuses. Nothing in this app is a control."],
    [2, "What is a setting and what needs a developer", "A setting changes how the app reads or looks and cannot weaken a gate: labels, help text, contact details, optional sections. Never a setting: stage names and order; any choice value a validation formula or a flow reads (Stage, Result, Severity and the like); the minimum causal depth; who may approve; which columns a gate requires; anything in list validation, list permissions or a flow. Those change only deliberately, in the list or the flow, by a developer. In this draft the only setting is the app's web address. It is kept in the AppSettings list and changed on the Settings page, which writes a line to the SettingsLog list. Each line in the settings log has a Restore button that puts that line's old value back; it needs a reason and writes its own log line. Only the settings editors group can change a setting; the list refuses everyone else."],
    [3, "Recipe: links to records", "Each record screen shows a link to that record. It stays empty until the app's web address is set: open Admin, then Settings, enter the address and a reason, and choose Save and log. Opening a link needs the app shared with the person, and sharing the app is publishing. Record numbers are the list item numbers."],
    [4, "Recipe: add a choice value", "Do not do this for a choice that a validation formula or a flow reads or compares (Stage, Result, Severity). For a choice that nothing compares against, open the list in SharePoint, open that column's settings, add the value, and reload the app. It is done in the list, not in this app."],
    [5, "Reading a refusal", "When a save is refused the app shows the list's message under the form. The flows also log refusals, reverted stage moves and warnings to Flow_Log, and the Health check page lists the latest ones. A stage move that does not pass its gate is put back by a flow, usually within about 30 seconds; press Refresh."],
    [6, "What is not built yet", "Designed but not built in this draft: practice mode; the changed-while-open check; a phone layout; copy-link for screens other than records; settings other than the app's web address (labels, help text, contact details, optional sections). Tried by the author only: adding, completing, adding evidence to and approving corrective actions from a non-conformance screen. Guide pages are kept in the AdminGuide list and can be searched. The Operation and production-check panels need optional tables that are not built here."],
    [7, "Using Copilot", "Copilot, or any AI assistant, can help you read this app and think through changes, but it is not a control and it does not decide what the lists accept. To start, copy the description at the bottom of this page, paste it into the assistant, then ask your question. Give it that description and your question only: never paste record data, people's names or e-mail addresses, site or tenant addresses, or passwords. Good uses: explaining a screen, drafting a label or help text, talking a change through before you make it. Not for deciding what a gate requires, who may approve, or who may change a setting: those are changed deliberately in the list or the flow (see \"What is a setting and what needs a developer\"). Treat anything it suggests as a draft: check it against the list's own refusal before you rely on it, and write down what you changed."],
    [8, "Copilot: what it can help with", "Copilot, or any AI assistant, is useful on the BUILD side of this app. Given the app's YAML (see 'Copilot: get the YAML'), it can:\n- explain what a screen, a formula or a flow step does, in plain words;\n- draft a label, a help text or a refusal message for you to edit;\n- suggest a Power Fx formula, or find why a formula shows an error;\n- talk a change through before you make it, and list what else the change may touch;\n- draft a test list for a change, for you to run yourself.\nIn this project an AI coding tool connected to Power Apps Studio was used to write the screens' source files. Studio's preview and the lists' own refusals were then used to check them. Microsoft describes that connection on Microsoft Learn, in 'Create and edit canvas apps with AI code generation tools'.\nTreat every suggestion as a draft. Read it, run it in the preview, and test it against the list before you rely on it."],
    [9, "Copilot: what it cannot do", "Copilot cannot be the control for a record. It does not decide, and you should not ask it to decide:\n- what a gate requires, or who may approve;\n- whether a record is correct or complete;\n- who may change a setting or a list.\nIt does not see the rules held in the lists and flows unless you show them to it, and what it says about them can be wrong.\nIts formulas can look right and still fail. While building the corrective-action screens here, one people-picker formula returned nobody, and one save formula had mismatched branch types. Both showed up only when tested in the preview. Microsoft's own notes on app-building copilots say generated layouts, fields and calculations might be incomplete or incorrect, and that makers should test before sharing.\nCopilot inside a running app (the chat that answers questions about list data) is a different feature. It is not set up in this app and has not been tested here.\nNo one other than the author has reviewed or tested this app."],
    [10, "Copilot: gating is the control", "Development help and record integrity are two different jobs.\n- Gating is what protects a record: the rules held in the list (required columns, validation, permissions) and in the flows (date stamps, locks, checks). The list enforces. The app guides: it shows what is missing before you save, and shows the list's refusal when you save.\n- Copilot helps you write, explain or test a rule. A rule only counts once it is in the list or the flow and you have seen it refuse.\nTo check a rule, try to save a bad record straight from the list's own grid, without the app. The list should refuse.\nIf you change gating, follow the deliberate-change order in 'What is a setting and what needs a developer': write down what you change, change it in the list or flow, then test the refusal.\nNever rely on Copilot, or on the app, to say that a record is right. Anyone who can edit the lists can change the rules, so who may edit the lists is a permission decision."],
    [11, "Copilot: get the YAML", "Steps to get the app's YAML so an assistant can read it. Use way 1 for one control, ways 2 to 4 for the whole app.\nWAY 1 - one control. Open the app for editing in Power Apps Studio. Right-click a control or screen in the tree view, choose View code, then Copy code. Paste it into the assistant. Code view is for reading and copying; you cannot edit in it, and the App object cannot be viewed.\nWAY 2 - the whole app. In Studio, open the drop-down next to Save and choose Download a copy. A .msapp file downloads (only an owner or co-owner can). Copy it, then unzip the copy (PowerShell: Expand-Archive). In the Src folder you find App.pa.yaml and one .pa.yaml file for each screen.\nWAY 3 - Power Platform CLI. Use pac canvas download with the -d option to extract the source files. See 'View source code files for canvas apps' on Microsoft Learn.\nWAY 4 - a connected AI coding tool. With the app open in Studio and co-authoring on, the tool pulls the screens into local .pa.yaml files and sends edits back. Studio does not see such pushed changes as edits, so save before you close.\nBEFORE YOU PASTE: paste only the .pa.yaml files, never the .msapp or its Connections folder. Search them for site addresses, e-mail addresses, names and IDs, and remove them. Start with one screen.\nAFTER IT PROPOSES A CHANGE: paste it back with Paste code (Studio's code view), or let the connected tool write it. Then preview it, test the lists' refusals, and note what changed.\nPictures of each step are not in this list. Microsoft Learn's 'Use code view for canvas app controls' shows the menus."]
  ];

  // ----- Talking to this site only -----------------------------------------------------------------
  const info = window._spPageContextInfo;
  const found = location.pathname.match(/^\/(sites|teams)\/[^/]+/);
  const SITE = (info && info.webAbsoluteUrl) || (found ? location.origin + found[0] : null);
  const say = m => console.log('[list setup] ' + m);
  if (!SITE || !/\.sharepoint\.com/.test(location.hostname)) {
    say('This is not a SharePoint site page. Open your site, then paste the script again. Nothing was changed.');
    return;
  }
  const ACCEPT = 'application/json;odata=nometadata';
  let digest = '';
  async function call(path, body, merge) {
    const options = { credentials: 'same-origin', headers: { Accept: ACCEPT } };
    if (body !== undefined) {
      options.method = 'POST';
      options.headers['Content-Type'] = ACCEPT;
      options.headers['X-RequestDigest'] = digest;
      if (merge) { options.headers['X-HTTP-Method'] = merge === 'DELETE' ? 'DELETE' : 'MERGE'; options.headers['IF-MATCH'] = '*'; }
      options.body = JSON.stringify(body);
    }
    const response = await fetch(SITE + '/_api/' + path, options);
    const answer = await response.text();
    if (!response.ok) throw new Error(response.status + ' ' + answer.slice(0, 400));
    return answer ? JSON.parse(answer) : {};
  }
  const byName = name => `web/lists/getbytitle('${name}')`;

  // ----- Read-only check of lists that are already there ---------------------------------------------
  const plain = s => (s || '').replace(/[\[\]\s]/g, '');
  const setupCode = ids => JSON.stringify({ site: SITE, lists: ids });
  async function checkLists() {
    const problems = [], ids = {}, titleOf = {};
    const all = (await call('web/lists?$select=Id,Title&$top=500')).value;
    all.forEach(x => { titleOf[x.Id.toLowerCase()] = x.Title; });
    for (const l of LISTS) {
      const found = all.find(x => x.Title.toLowerCase() === l.name.toLowerCase());
      if (!found) { problems.push(l.name + ': the list is not there'); continue; }
      ids[l.name] = found.Id;
      const info = await call(byName(l.name) + '?$select=ValidationFormula,EnableVersioning,HasUniqueRoleAssignments');
      if (l.rule && plain(info.ValidationFormula) !== plain(l.rule)) {
        problems.push(l.name + ': the validation formula ' + (info.ValidationFormula ? 'differs from the kit' : 'is missing'));
      }
      if (!info.EnableVersioning) problems.push(l.name + ': version history is off');
      if (PROTECTED.includes(l.name) && !info.HasUniqueRoleAssignments) {
        problems.push(l.name + ': has the same permissions as the site, so anyone who can edit the site can edit it');
      }
      const have = {};
      (await call(byName(l.name) + '/fields?$filter=Hidden eq false')).value.forEach(f => { have[f.InternalName] = f; });
      if (have.Title && have.Title.Required !== l.titleRequired) {
        problems.push(l.name + '.Title: should ' + (l.titleRequired ? '' : 'not ') + 'be required');
      }
      for (const xml of l.columns) {
        const want = new DOMParser().parseFromString(xml, 'text/xml').documentElement;
        const name = want.getAttribute('Name'), type = want.getAttribute('Type'), f = have[name], at = l.name + '.' + name + ': ';
        if (!f) { problems.push(at + 'column is missing'); continue; }
        if (f.TypeAsString !== type) { problems.push(at + 'type is ' + f.TypeAsString + ', the kit has ' + type); continue; }
        if (f.Required !== (want.getAttribute('Required') === 'TRUE')) problems.push(at + '"required" is set differently');
        if (Boolean(f.EnforceUniqueValues) !== (want.getAttribute('EnforceUniqueValues') === 'TRUE')) problems.push(at + '"unique values" is set differently');
        const dflt = want.getElementsByTagName('Default')[0];
        if ((dflt ? dflt.textContent : '') !== (f.DefaultValue || '')) problems.push(at + 'default value is "' + (f.DefaultValue || '') + '", the kit has "' + (dflt ? dflt.textContent : '') + '"');
        if (type === 'Choice') {
          const wanted = Array.from(want.getElementsByTagName('CHOICE')).map(c => c.textContent);
          if (wanted.join('|') !== (f.Choices || []).join('|')) problems.push(at + 'choices are ' + (f.Choices || []).join(', '));
          if (f.FillInChoice) problems.push(at + 'allows typed-in values');
        }
        if (type === 'DateTime' && (f.DisplayFormat === 0) !== (want.getAttribute('Format') === 'DateOnly')) problems.push(at + 'date format differs');
      }
      for (const k of l.lookups || []) {
        const f = have[k.name], at = l.name + '.' + k.name + ': ';
        if (!f) { problems.push(at + 'column is missing'); continue; }
        const target = titleOf[(f.LookupList || '').replace(/[{}]/g, '').toLowerCase()];
        if (target !== k.target || f.LookupField !== k.shows) problems.push(at + 'should look up ' + k.target + '.' + k.shows);
        if (f.Required !== k.required) problems.push(at + '"required" is set differently');
      }
    }
    return { problems, ids };
  }

  // ----- Check before doing anything ---------------------------------------------------------------
  let existing, rights;
  try {
    existing = (await call('web/lists?$select=Title&$top=500')).value.map(l => l.Title.toLowerCase());
    rights = await call('web/effectivebasepermissions');
  } catch (e) {
    say('Could not read this site: ' + e.message + '. Check you are signed in. Nothing was changed.');
    return;
  }
  const clash = LISTS.filter(l => existing.includes(l.name.toLowerCase())).map(l => l.name);
  if (clash.length) {
    say('Found ' + clash.length + ' of the ' + LISTS.length + ' lists here, so nothing will be created or changed. Checking them...');
    try {
      const result = await checkLists();
      if (result.problems.length) {
        say(result.problems.length + ' difference(s) from the kit:');
        result.problems.forEach(p => console.log('  - ' + p));
      } else {
        say('No differences: columns, rules and settings-list permissions are as the kit has them.');
      }
      if (Object.keys(result.ids).length === LISTS.length) {
        say('SETUP CODE (copy the whole next line into tools/prepare.html):');
        console.log(setupCode(result.ids));
      }
    } catch (e) {
      say('The check could not finish: ' + e.message + '. Nothing was changed.');
    }
    return;
  }
  const canManageLists = (Number(rights.Low) & 0x800) !== 0;
  const canSetPermissions = (Number(rights.Low) & 0x2000000) !== 0;
  if (!canManageLists) {
    say('You do not have permission to create lists on this site. Ask a site owner to run this, or to give you that permission. Nothing was changed.');
    return;
  }

  // ----- Show the plan and ask ---------------------------------------------------------------------
  say(VERSION);
  say('Site: ' + SITE);
  console.table(LISTS.map(l => ({ list: l.name, columns: l.columns.length + (l.lookups || []).length, validationRule: l.rule ? 'yes' : 'no' })));
  if (!window.confirm('Create ' + LISTS.length + ' lists in\n' + SITE + '\n\nIt also adds the guide topics, and lets only site owners edit ' + PROTECTED.join(', ') + '.\nNothing existing is changed. Continue?')) {
    say('Cancelled. Nothing was changed.');
    return;
  }

  // ----- Create ------------------------------------------------------------------------------------
  const made = [];
  let step = 'getting permission to write';
  const ids = {};
  try {
    digest = (await call('contextinfo', {})).FormDigestValue;

    for (const l of LISTS) {
      step = 'creating the list ' + l.name;
      const created = await call('web/lists', { BaseTemplate: 100, Title: l.name, Description: l.description || '' });
      ids[l.name] = created.Id;
      made.push('list ' + l.name);
      step = 'setting version history on ' + l.name;
      await call(byName(l.name), { EnableVersioning: true, MajorVersionLimit: 50 }, true);
      step = 'setting the Title column on ' + l.name;
      const title = { Required: l.titleRequired };
      if (l.titleName) title.Title = l.titleName;
      await call(byName(l.name) + "/fields/getbyinternalnameortitle('Title')", title, true);
      say('Created ' + l.name);
    }

    const addColumn = async (list, xml, label) => {
      step = 'adding the column ' + label + ' to ' + list;
      // 8 keeps the internal name as written; 16 shows the column in the default view.
      await call(byName(list) + '/fields/createfieldasxml', { parameters: { SchemaXml: xml, Options: 24 } });
      made.push('column ' + list + '.' + label);
    };
    for (const l of LISTS) {
      for (const xml of l.columns) await addColumn(l.name, xml, xml.match(/Name="([^"]+)"/)[1]);
      say('Added columns to ' + l.name);
    }
    for (const l of LISTS) {
      for (const k of l.lookups || []) {
        const xml = field('Lookup', k.name, `List="{${ids[k.target]}}" ShowField="${k.shows}" Required="${k.required ? 'TRUE' : 'FALSE'}"`);
        await addColumn(l.name, xml, k.name);
      }
    }
    for (const l of LISTS.filter(x => x.rule)) {
      step = 'setting the validation rule on ' + l.name;
      await call(byName(l.name), { ValidationFormula: l.rule.replace(/\s*\n\s*/g, ' '), ValidationMessage: l.message }, true);
      made.push('rule ' + l.name);
      say('Set the validation rule on ' + l.name);
    }
    step = 'adding the guide topics';
    for (const [number, title, body] of GUIDE) {
      await call(byName('AdminGuide') + '/items', { Title: title, Topic_Number: number, Topic_Body: body });
    }
    say('Added ' + GUIDE.length + ' guide topics');
    step = 'limiting who can edit the settings lists';
    const members = await call('web/associatedmembergroup?$select=Id').catch(() => null);
    if (canSetPermissions && members && members.Id) {
      const read = (await call('web/roledefinitions/getbytype(2)?$select=Id')).Id;
      for (const name of PROTECTED) {
        await call(byName(name) + '/breakroleinheritance(copyroleassignments=true,clearsubscopes=true)', {});
        await call(byName(name) + '/roleassignments/getbyprincipalid(' + members.Id + ')', {}, 'DELETE');
        await call(byName(name) + '/roleassignments/addroleassignment(principalid=' + members.Id + ',roledefid=' + read + ')', {});
      }
      say('Site members can now only read ' + PROTECTED.join(', ') + '; site owners can edit them');
    } else {
      say('PERMISSIONS NOT SET: set them by hand (docs/13) on ' + PROTECTED.join(', '));
    }
  } catch (e) {
    say('STOPPED while ' + step + ': ' + e.message);
    say('What was made before it stopped: ' + (made.length ? made.join('; ') : 'nothing'));
    say('Nothing else was made. The lists are incomplete: do not use them. Delete the lists named above (or use a new site), fix the cause, and run the script again.');
    return;
  }

  // ----- Report ------------------------------------------------------------------------------------
  say('Done. Created ' + LISTS.length + ' lists for ' + VERSION + '.');
  say('SETUP CODE (copy the whole next line into tools/prepare.html):');
  console.log(setupCode(ids));
  say('Next: open tools/prepare.html to get the flows and the app ready for this site.');
})();
