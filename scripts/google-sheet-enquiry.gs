/**
 * Manoj Sweets: save website enquiries to a Google Sheet.
 *
 * This file is NOT part of the website build. Copy it into the Google
 * Sheet's Apps Script editor (Extensions → Apps Script) and deploy it
 * as a Web app. Step-by-step instructions are in README.md under
 * "Enquiry form delivery → Google Sheets".
 *
 * The website sends a POST with a JSON body:
 *   { name, phone, email, topic, message, website }
 * ("website" is a hidden spam trap: real visitors leave it empty.)
 *
 * The script replies with JSON: { ok: true } or { ok: false, error }.
 */

// Email to notify for every new enquiry. Leave '' to turn emails off.
const NOTIFY_EMAIL = 'manojsweetsbathinda@gmail.com';

// Name of the tab (sheet) inside the spreadsheet that stores enquiries.
const SHEET_NAME = 'Enquiries';

const HEADERS = ['Received at', 'Name', 'Phone', 'Email', 'Enquiry for', 'Message', 'Status'];
const MAX = { name: 100, phone: 20, email: 150, topic: 60, message: 2000 };

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Spam trap: bots fill every field, including the hidden one.
    // Pretend success so the bot learns nothing.
    if (data.website) return reply({ ok: true });

    const clean = {};
    for (const key of Object.keys(MAX)) {
      clean[key] = String(data[key] || '').trim().slice(0, MAX[key]);
    }
    if (!clean.name || !clean.phone || !clean.email || clean.message.length < 10) {
      return reply({ ok: false, error: 'Missing or too short fields' });
    }

    // Lock so two enquiries arriving together don't overwrite each other.
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getSheet();
      sheet.appendRow([
        new Date(),
        safe(clean.name),
        safe(clean.phone),
        safe(clean.email),
        safe(clean.topic),
        safe(clean.message),
        'New',
      ]);
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: clean.email,
        subject: 'New website enquiry: ' + clean.topic + ' (' + clean.name + ')',
        body:
          clean.message +
          '\n\nName: ' + clean.name +
          '\nPhone: ' + clean.phone +
          '\nEmail: ' + clean.email +
          '\n\nAll enquiries: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
      });
    }

    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

// Opening the web app URL in a browser shows this: a quick "is it live?" check.
function doGet() {
  return reply({ ok: true, service: 'Manoj Sweets enquiries' });
}

// Find the Enquiries tab, creating it with a bold header row the first time.
function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Stop "formula injection": text starting with = + - @ would otherwise be
// run as a spreadsheet formula. A leading apostrophe keeps it as plain text.
function safe(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
