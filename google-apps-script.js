/**
 * Google Apps Script — Paste this into Apps Script (script.google.com)
 *
 * Setup:
 * 1. Open your Google Sheet
 * 2. Extensions → Apps Script
 * 3. Paste this code and save
 * 4. Deploy → New deployment → Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the deployment URL → paste into .env as GOOGLE_APPS_SCRIPT_URL
 */

var SHEET_NAME = 'ctrl-alt-lp';

var HEADERS = [
  'Timestamp',
  'Form Name',
  'Source',
  'Name',
  'Phone',
  'Challenge',
  'Preferred Time',
  'URL',
  'TeleCRM',
];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetName = data.sheetName || SHEET_NAME;
    var sheet = ss.getSheetByName(sheetName);

    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      sheet.appendRow(data.headers || HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }

    var row = data.row || [
      data.timestamp || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      data.formName || '',
      data.source || '',
      data.name || '',
      data.phone || '',
      data.challenge || '',
      data.preferredTime || '',
      data.pageUrl || data.url || '',
      data.telecrm || '',
    ];

    sheet.appendRow(row);

    return ContentService.createTextOutput(
      JSON.stringify({ success: true, sheet: sheetName })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: 'ok', message: 'ctrl-alt-leads webhook is running' })
  ).setMimeType(ContentService.MimeType.JSON);
}
