/**
 * Lumixus Outreach Tracker — keeps the tracker sheet up to date.
 *
 *   - Every hour, imports the daily lead batch files (CSV) that Claude drops into
 *     the "Inbox (daily lead batches)" Drive folder, skipping duplicates, then
 *     moves each file to "Imported".
 *   - When you type a date in "Sent date", it sets Status to "Sent" and fills in
 *     Follow-up 1 (+3 days) and Follow-up 2 (+7 days).
 *   - Every morning at 8am it emails you the follow-ups due that day.
 *
 * Setup: open the Lumixus Outreach Tracker sheet -> Extensions -> Apps Script,
 * paste this file, Save, then run setup() once and approve the permissions.
 */

const INBOX_FOLDER_ID = '1UCOCni9CqbeneQ53c110jqcv0iEM0jhr';    // Inbox (daily lead batches)
const IMPORTED_FOLDER_ID = '1nYepVcg5jEj4gMgk4NUPSG2iHL4P_tVK'; // Imported
const NOTIFY_EMAIL = 'lumixusstudio@gmail.com';
const TAB_NAME = 'Pipeline';

const STATUSES = [
  'Draft ready', 'Sent', 'Follow-up 1 sent', 'Follow-up 2 sent', 'Replied',
  'Call booked', 'Proposal sent', 'Won', 'Lost', 'Not interested', 'Do not contact'
];
const COLOURS = {
  'Draft ready': '#fef3c7', 'Sent': '#dbeafe', 'Follow-up 1 sent': '#e0e7ff', 'Follow-up 2 sent': '#ede9fe',
  'Replied': '#fde68a', 'Call booked': '#c7d2fe', 'Proposal sent': '#ddd6fe', 'Won': '#bbf7d0',
  'Lost': '#e5e7eb', 'Not interested': '#e5e7eb', 'Do not contact': '#fecaca'
};

// ── One-time setup ───────────────────────────────────────────────────────────
function setup() {
  const sheet = getSheet_();
  sheet.setName(TAB_NAME);
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(3);
  const lastCol = sheet.getLastColumn();
  sheet.getRange(1, 1, 1, lastCol).setFontWeight('bold').setBackground('#0f0e1a').setFontColor('#ffffff');
  sheet.getRange(2, col_('Pain points (verified)'), sheet.getMaxRows() - 1, 1).setWrap(true);
  sheet.setColumnWidth(col_('Pain points (verified)'), 380);
  sheet.setColumnWidth(col_('Notes'), 320);

  const statusRange = sheet.getRange(2, col_('Status'), sheet.getMaxRows() - 1, 1);
  statusRange.setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build()
  );
  sheet.setConditionalFormatRules(Object.keys(COLOURS).map(function (s) {
    return SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(s)
      .setBackground(COLOURS[s]).setRanges([statusRange]).build();
  }));
  ['Sent date', 'Follow-up 1 due', 'Follow-up 2 due'].forEach(function (h) {
    sheet.getRange(2, col_(h), sheet.getMaxRows() - 1, 1).setNumberFormat('yyyy-mm-dd');
  });

  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('importBatches').timeBased().everyHours(1).create();
  ScriptApp.newTrigger('followUpDigest').timeBased().everyDays(1).atHour(8).create();
  ScriptApp.newTrigger('onSentDate').forSpreadsheet(SpreadsheetApp.getActive()).onEdit().create();

  const n = importBatches();
  console.log('Setup complete. Imported ' + n + ' new leads.');
}

// ── Import daily batches from Drive ──────────────────────────────────────────
function importBatches() {
  const sheet = getSheet_();
  const header = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const idCol = header.indexOf('Lead ID');
  const emailCol = header.indexOf('Email');
  const seen = {};
  sheet.getDataRange().getValues().slice(1).forEach(function (r) {
    if (r[idCol]) seen['id:' + r[idCol]] = true;
    if (r[emailCol]) seen['em:' + String(r[emailCol]).toLowerCase()] = true;
  });

  const inbox = DriveApp.getFolderById(INBOX_FOLDER_ID);
  const imported = DriveApp.getFolderById(IMPORTED_FOLDER_ID);
  const files = inbox.getFiles();
  let added = 0;

  while (files.hasNext()) {
    const file = files.next();
    if (!/\.csv$/i.test(file.getName()) && file.getMimeType() !== 'text/csv') continue;
    const rows = Utilities.parseCsv(file.getBlob().getDataAsString('UTF-8'));
    if (!rows.length) { file.moveTo(imported); continue; }

    // Map batch columns onto the sheet's columns by header name.
    const batchHeader = rows[0];
    const toAdd = [];
    rows.slice(1).forEach(function (r) {
      const get = function (name) { const i = batchHeader.indexOf(name); return i >= 0 ? r[i] : ''; };
      const id = get('Lead ID');
      const email = String(get('Email')).toLowerCase();
      if (!id || seen['id:' + id] || (email && seen['em:' + email])) return;
      seen['id:' + id] = true;
      if (email) seen['em:' + email] = true;
      toAdd.push(header.map(function (h) { return safeCell_(get(h)); }));
    });
    if (toAdd.length) {
      sheet.getRange(sheet.getLastRow() + 1, 1, toAdd.length, header.length).setValues(toAdd);
      added += toAdd.length;
    }
    file.moveTo(imported);
  }
  return added;
}

// ── Typing a Sent date fills in the follow-up schedule ───────────────────────
function onSentDate(e) {
  if (!e || !e.range) return;
  const sheet = e.range.getSheet();
  if (sheet.getName() !== TAB_NAME || e.range.getRow() < 2) return;
  if (e.range.getColumn() !== col_('Sent date')) return;

  const raw = e.range.getValue();
  const sent = raw instanceof Date ? raw : new Date(raw);
  if (isNaN(sent)) return;
  const row = e.range.getRow();
  const addDays = function (d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

  const status = sheet.getRange(row, col_('Status'));
  if (!status.getValue() || status.getValue() === 'Draft ready') status.setValue('Sent');
  sheet.getRange(row, col_('Follow-up 1 due')).setValue(addDays(sent, 3));
  sheet.getRange(row, col_('Follow-up 2 due')).setValue(addDays(sent, 7));
  sheet.getRange(row, col_('Next action')).setValue('Wait for reply; follow up on the due date');
}

// ── Morning email: follow-ups due today or overdue ───────────────────────────
function followUpDigest() {
  const sheet = getSheet_();
  const values = sheet.getDataRange().getValues();
  const header = values[0];
  const c = function (n) { return header.indexOf(n); };
  const today = new Date(); today.setHours(23, 59, 59, 999);
  const open = ['Sent', 'Follow-up 1 sent'];

  const due = values.slice(1).filter(function (r) {
    if (open.indexOf(r[c('Status')]) < 0) return false;
    const next = r[c('Status')] === 'Sent' ? r[c('Follow-up 1 due')] : r[c('Follow-up 2 due')];
    return next instanceof Date && next <= today;
  });
  const drafts = values.slice(1).filter(function (r) { return r[c('Status')] === 'Draft ready'; });
  if (!due.length && !drafts.length) return;

  const lines = due.map(function (r) {
    return '• ' + r[c('Company')] + ' (' + r[c('Email')] + ') — ' +
      (r[c('Status')] === 'Sent' ? 'follow-up 1' : 'follow-up 2') + ' due';
  });
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: 'Outreach today: ' + due.length + ' follow-up' + (due.length === 1 ? '' : 's') +
      ', ' + drafts.length + ' draft' + (drafts.length === 1 ? '' : 's') + ' waiting',
    body: (due.length ? 'Follow-ups due:\n' + lines.join('\n') + '\n\n' : '') +
      (drafts.length ? drafts.length + ' new draft(s) are ready to review and send in Gmail.\n\n' : '') +
      'Open the tracker: ' + SpreadsheetApp.getActive().getUrl()
  });
}

// ── Helpers ──────────────────────────────────────────────────────────────────
function getSheet_() {
  const ss = SpreadsheetApp.getActive();
  return ss.getSheetByName(TAB_NAME) || ss.getSheets()[0];
}

function col_(name) {
  const header = getSheet_().getRange(1, 1, 1, getSheet_().getLastColumn()).getValues()[0];
  const i = header.indexOf(name);
  if (i < 0) throw new Error('Column not found: ' + name);
  return i + 1;
}

function safeCell_(v) {
  return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v;
}
