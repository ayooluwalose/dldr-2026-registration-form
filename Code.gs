function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName("Registrations");

    if (!sheet) {
      sheet = ss.insertSheet("Registrations");
      sheet.appendRow([
        "Ref ID",
        "Registration Date",
        "Title",
        "Full Name",
        "Gender",
        "Phone Number",
        "Email",
        "Category",
        "Membership Status",
        "University / Institution",
        "Fellowship Center",
        "Group",
        "Submitted At",
        "WhatsApp Number",
        "House Address"
      ]);
      sheet.getRange(1, 1, 1, 15).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    let summary = ss.getSheetByName("Daily Count");
    if (!summary) {
      summary = ss.insertSheet("Daily Count");
      summary.getRange("A1").setFormula(
        '=QUERY(Registrations!B2:B, "SELECT B, COUNT(B) WHERE B IS NOT NULL GROUP BY B ORDER BY B ASC LABEL B \'Registration Date\', COUNT(B) \'Total Registered\'", 0)'
      );
      summary.getRange(1, 1, 1, 2).setFontWeight("bold");
    }

    const data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.refId || "",
      "'" + (data.regDate || ""),
      data.title || "",
      data.fullName || "",
      data.gender || "",
      "'" + (data.phone || ""),
      data.email || "N/A",
      data.category || "",
      data.membership || "",
      data.university || "",
      data.fellowshipCenter || "",
      data.groupRegion || "",
      new Date(),
      "'" + (data.whatsapp || "N/A"),
      data.houseAddress || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", refId: data.refId }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}