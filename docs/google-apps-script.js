/**
 * Google Apps Script for Drishti Computer Education Hasimara
 * Automatically records:
 *   1. Tab "Students"   -> Sign-ins, ₹499 Razorpay Enrollments, Certification Details & Results
 *   2. Tab "Student_QA" -> Every student's 15 MCQ Questions & Answers + Correct/Wrong status
 *
 * SETUP:
 * 1. Create a new Google Sheet (e.g. "Drishti Hasimara - Students & MCQ Records").
 * 2. Open Extensions -> Apps Script.
 * 3. Paste this entire file and click Save.
 * 4. Click Deploy -> New deployment -> Select type: "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL and add it to Vercel Environment Variables as:
 *    GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/..../exec
 */

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetName = payload.sheet || "Students";
    var sheet = ss.getSheetByName(sheetName);

    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      if (sheetName === "Students") {
        sheet.appendRow([
          "Timestamp",
          "Event",
          "User Name",
          "Google Email",
          "Course",
          "Payment Status",
          "Payment Ref / Razorpay Link",
          "Full Name",
          "Father's Name",
          "Aadhar No",
          "WhatsApp No",
          "Cert Email",
          "Certificate ID",
          "MCQ Score",
          "Passed",
        ]);
      } else if (sheetName === "Student_QA") {
        sheet.appendRow([
          "Timestamp",
          "Student Name",
          "Google Email",
          "Course",
          "Certificate ID",
          "Question #",
          "Module",
          "Question Text",
          "Student Answer",
          "Correct Answer",
          "Result",
          "Total Score",
        ]);
      }
      sheet.getRange(1, 1, 1, sheet.getLastColumn()).setFontWeight("bold");
    }

    var rows = payload.rows || [];
    for (var i = 0; i < rows.length; i++) {
      sheet.appendRow(rows[i]);
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, appended: rows.length, sheet: sheetName })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
