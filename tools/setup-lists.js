/*
  Mistake-Proofed Quality Records - list setup (Route A, SharePoint lists)
  Kit 2.0.0 plus unreleased additions. Script dated 9 December 2026.

  WHAT IT DOES
    Creates nine lists in the SharePoint site you paste it into, with their columns and the three
    validation rules from docs/09-microsoft-lists-build.md section 3.

  WHAT IT DOES NOT DO
    It does not delete, rename or change anything that already exists. If any list with one of these
    names is already there, it stops and changes nothing. It does not set permissions, build flows or
    install the app. It sends nothing anywhere except to the site you paste it into.

  HOW TO RUN IT (read it first)
    Open your SharePoint site, press F12, choose Console, paste this whole file, press Enter.
    Your browser may ask you to type "allow pasting" first. It does that because pasted code runs as
    you. Read the code before you paste it. It shows its plan and asks before it creates anything.
*/
(async () => {
  const VERSION = 'kit 2.0.0 + unreleased, list script 2026-12-09';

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
      if (merge) { options.headers['X-HTTP-Method'] = 'MERGE'; options.headers['IF-MATCH'] = '*'; }
      options.body = JSON.stringify(body);
    }
    const response = await fetch(SITE + '/_api/' + path, options);
    const answer = await response.text();
    if (!response.ok) throw new Error(response.status + ' ' + answer.slice(0, 400));
    return answer ? JSON.parse(answer) : {};
  }
  const byName = name => `web/lists/getbytitle('${name}')`;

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
  if (clash.length === LISTS.length) {
    say('All ' + LISTS.length + ' lists are already here. Nothing was changed.');
    return;
  }
  if (clash.length) {
    say('Stopping: these lists already exist: ' + clash.join(', ') + '. Nothing was changed. Use an empty site, or check those lists by hand against the guide.');
    return;
  }
  const canManageLists = (Number(rights.Low) & 0x800) !== 0;
  if (!canManageLists) {
    say('You do not have permission to create lists on this site. Ask a site owner to run this, or to give you that permission. Nothing was changed.');
    return;
  }

  // ----- Show the plan and ask ---------------------------------------------------------------------
  say(VERSION);
  say('Site: ' + SITE);
  console.table(LISTS.map(l => ({ list: l.name, columns: l.columns.length + (l.lookups || []).length, validationRule: l.rule ? 'yes' : 'no' })));
  if (!window.confirm('Create ' + LISTS.length + ' lists in\n' + SITE + '\n\nNothing existing is changed. Continue?')) {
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
  } catch (e) {
    say('STOPPED while ' + step + ': ' + e.message);
    say('What was made before it stopped: ' + (made.length ? made.join('; ') : 'nothing'));
    say('Nothing else was made. The lists are incomplete: do not use them. Delete the lists named above (or use a new site), fix the cause, and run the script again.');
    return;
  }

  // ----- Report ------------------------------------------------------------------------------------
  const needed = ['Flow_Log', 'Nonconformance', 'CorrectiveAction', 'Inspection', 'Inspection_Archive'];
  say('Done. Created ' + LISTS.length + ' lists for ' + VERSION + '.');
  say('Site address: ' + SITE);
  console.table(needed.map(n => ({ list: n, identifier: ids[n] })));
  say('To prepare the flow packages, run this in PowerShell from the kit folder:');
  console.log('.\\tools\\Prepare-FlowPackages.ps1 -SiteUrl ' + SITE + ' -OutFolder .\\ready -ListIds @{' +
    needed.map(n => n + "='" + ids[n] + "'").join('; ') + '}');
  say('Still to do by hand: permissions (docs/13 for the three settings lists), the flows, and the app.');
})();
