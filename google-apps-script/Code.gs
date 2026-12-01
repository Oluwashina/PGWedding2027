/**
 * ═══════════════════════════════════════════════════════════════
 *  PG2027 — Google Sheets backend (RSVP + wishes)
 * ═══════════════════════════════════════════════════════════════
 *
 * SETUP (one-time)
 * ────────────────
 * 1. Create a Google Sheet named "PG2027 Wedding" (or any name).
 *
 * 2. Tab "Wishes" — row 1 headers (exact labels):
 *      submittedAt | name | message | approved
 *    Column D "approved": use Data → Data validation → Checkbox (optional).
 *
 * 3. Tab "RSVPs" — row 1 headers:
 *      submittedAt | name | email | phone | attending | guests | events | notes
 *
 * 4. Copy this file into the sheet: Extensions → Apps Script → paste → save.
 *
 * 5. Set SPREADSHEET_ID below — either the ID only (THIS_PART) or the full sheet URL.
 *    https://docs.google.com/spreadsheets/d/THIS_PART/edit
 *
 * 6. Deploy: Deploy → New deployment → Web app
 *      - Execute as: Me
 *      - Who has access: Anyone
 *    Copy the Web app URL (ends in /exec).
 *
 * 7. In your project .env:
 *      VITE_FORM_ENDPOINT=https://script.google.com/macros/s/...../exec
 *
 * MODERATION
 * ──────────
 * New wishes land with approved = FALSE. Tick approved (or type "yes") for rows
 * you want on the website. The site only loads approved rows (newest first).
 *
 * TEST
 * ────
 * Open in browser: YOUR_URL?action=wishes&limit=5
 * You should see: {"wishes":[...]}
 */

const SPREADSHEET_ID = 'PASTE_YOUR_SPREADSHEET_ID_HERE';
const WISHES_SHEET = 'Wishes';
const RSVP_SHEET = 'RSVPs';

function doGet(e) {
  const action = e && e.parameter ? e.parameter.action : '';
  if (action === 'wishes') {
    const limit = Math.min(Number(e.parameter.limit) || 12, 50);
    return json_({ wishes: getApprovedWishes_(limit) });
  }
  return json_({ ok: true, hint: 'Use ?action=wishes&limit=12' });
}

function doPost(e) {
  let body = {};
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'Invalid JSON' }, 400);
  }

  const kind = body.kind;
  if (kind === 'wish') {
    appendWish_(body);
    return json_({ ok: true });
  }
  if (kind === 'rsvp') {
    appendRsvp_(body);
    return json_({ ok: true });
  }
  return json_({ ok: false, error: 'Unknown kind' }, 400);
}

function getApprovedWishes_(limit) {
  const sh = sheet_(WISHES_SHEET);
  const values = sh.getDataRange().getValues();
  const rows = [];
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    if (!isApproved_(row[3])) continue;
    const name = String(row[1] || '').trim();
    const message = String(row[2] || '').trim();
    if (!name || !message) continue;
    rows.push({
      submittedAt: row[0],
      name: name,
      message: message,
    });
  }
  rows.sort(function (a, b) {
    return new Date(b.submittedAt) - new Date(a.submittedAt);
  });
  return rows.slice(0, limit).map(function (r) {
    return { name: r.name, message: r.message };
  });
}

function appendWish_(body) {
  const name = String(body.name || '').trim().slice(0, 80);
  const message = String(body.message || '').trim().slice(0, 400);
  if (!name || !message) throw new Error('Missing name or message');
  const sh = sheet_(WISHES_SHEET);
  sh.appendRow([body.submittedAt || new Date().toISOString(), name, message, false]);
}

function appendRsvp_(body) {
  const sh = sheet_(RSVP_SHEET);
  const events = Array.isArray(body.events) ? body.events.join(', ') : '';
  sh.appendRow([
    body.submittedAt || new Date().toISOString(),
    String(body.name || ''),
    String(body.email || ''),
    String(body.phone || ''),
    String(body.attending || ''),
    body.guests ?? '',
    events,
    String(body.notes || ''),
  ]);
}

function isApproved_(cell) {
  if (cell === true) return true;
  const s = String(cell || '')
    .trim()
    .toLowerCase();
  return s === 'yes' || s === 'true' || s === '1' || s === 'y' || s === 'x' || s === '✓';
}

/** Accepts a raw ID or a full docs.google.com spreadsheets URL. */
function spreadsheetId_() {
  const raw = String(SPREADSHEET_ID || '').trim();
  const match = raw.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match) return match[1];
  if (raw.indexOf('http') === 0) {
    throw new Error('Could not read spreadsheet id from URL — use the ID or a /d/ID/ link.');
  }
  return raw;
}

function sheet_(name) {
  const ss = SpreadsheetApp.openById(spreadsheetId_());
  const sh = ss.getSheetByName(name);
  if (!sh) throw new Error('Missing sheet: ' + name);
  return sh;
}

function json_(obj, code) {
  const out = ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
  // Note: HttpResponse code not settable in all GAS runtimes; client checks body.ok where needed.
  return out;
}