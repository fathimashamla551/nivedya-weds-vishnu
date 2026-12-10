/**
 * Nivedya & Vishnu — wishes
 * Every wish from the invitation is added as a row in the "Wishes" tab.
 * To hide a wish from the invitation, change its "Show on page" cell to FALSE.
 */
const SHEET_NAME = 'Wishes';

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['Time', 'Name', 'Wish', 'Show on page']);
    sh.setFrozenRows(1);
    sh.setColumnWidth(3, 420);
  }
  return sh;
}

// Stops text like "=SUM(...)" from being treated as a formula
function clean_(v, max) {
  let s = String(v == null ? '' : v).slice(0, max).trim();
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

// The invitation reads the wishes from here
function doGet() {
  const rows = sheet_().getDataRange().getValues().slice(1)
    .filter(r => String(r[3]).toUpperCase() !== 'FALSE' && (r[1] || r[2]))
    .map(r => ({
      at: new Date(r[0]).getTime(),
      name: String(r[1]).replace(/^'/, ''),
      message: String(r[2]).replace(/^'/, '')
    }))
    .reverse()
    .slice(0, 300);
  return ContentService.createTextOutput(JSON.stringify(rows))
    .setMimeType(ContentService.MimeType.JSON);
}

// The invitation sends each wish here
function doPost(e) {
  let d = {};
  try { d = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) {}
  const name = clean_(d.name, 80);
  if (!name) return ContentService.createTextOutput('{"ok":false}');
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    sheet_().appendRow([new Date(), name, clean_(d.message, 600), true]);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('{"ok":true}')
    .setMimeType(ContentService.MimeType.JSON);
}
