const path = require("path");
const sqlite3 = require("sqlite3").verbose();
const ExcelJS = require("exceljs");

const dbPath = path.join(__dirname, "karnataka_seva_mitra.sqlite");
const outputPath = path.join(__dirname, "complaints_readable.xlsx");

const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
  if (err) {
    console.error("Failed to open SQLite database:", err.message);
    process.exit(1);
  }
});

// Helper to map raw SQLite rows to clean, readable fields regardless of exact column order
function formatComplaintRow(row, index) {
  const voicePath = row.voice_file || row.voice_recording || row.audio_path || "";
  const rawDate = row.created_at || row.submitted_at || "";
  const formattedDate = rawDate ? String(rawDate).replace("T", " ").replace("Z", "") : "-";

  return {
    serial: index + 1,
    reference_id: row.reference_id || row.referenceId || "-",
    full_name: row.full_name || row.name || "-",
    mobile_number: row.mobile_number || row.mobile || "-",
    category_name: row.category_name || row.category || "-",
    status: row.status || "Pending",
    language: (row.language || "en").toUpperCase(),
    voice_status: voicePath ? `Attached (${path.basename(voicePath)})` : "None",
    description: row.description || "-",
    created_at: formattedDate
  };
}

db.all("SELECT * FROM complaints ORDER BY id DESC", [], async (err, rows) => {
  if (err) {
    console.error("Query error:", err.message);
    db.close();
    process.exit(1);
  }

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Complaints Report", {
    views: [{ state: "frozen", ySplit: 1 }]
  });

  worksheet.columns = [
    { header: "S. No.", key: "serial", width: 9 },
    { header: "Reference ID", key: "reference_id", width: 18 },
    { header: "Applicant Name", key: "full_name", width: 22 },
    { header: "Mobile Number", key: "mobile_number", width: 18 },
    { header: "Category", key: "category_name", width: 28 },
    { header: "Status", key: "status", width: 14 },
    { header: "Language", key: "language", width: 12 },
    { header: "Voice Recording", key: "voice_status", width: 26 },
    { header: "Complaint Description", key: "description", width: 48 },
    { header: "Submitted At", key: "created_at", width: 22 }
  ];

  // Style header row
  const headerRow = worksheet.getRow(1);
  headerRow.height = 28;
  headerRow.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
  headerRow.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
  headerRow.eachCell((cell) => {
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF0F172A" }
    };
    cell.border = {
      top: { style: "thin", color: { argb: "FFCBD5E1" } },
      bottom: { style: "thin", color: { argb: "FFCBD5E1" } },
      left: { style: "thin", color: { argb: "FFCBD5E1" } },
      right: { style: "thin", color: { argb: "FFCBD5E1" } }
    };
  });

  // Add formatted data rows
  rows.forEach((rawRow, idx) => {
    const cleanRow = formatComplaintRow(rawRow, idx);
    const excelRow = worksheet.addRow(cleanRow);

    const descLength = String(cleanRow.description).length;
    const estimatedLines = Math.max(1, Math.ceil(descLength / 42));
    excelRow.height = Math.max(24, estimatedLines * 18 + 6);

    const isEven = idx % 2 === 1;
    excelRow.eachCell((cell, colNumber) => {
      cell.font = { size: 10, color: { argb: "FF0F172A" } };
      cell.alignment = {
        vertical: "top",
        horizontal: colNumber === 1 || colNumber === 2 || colNumber === 6 || colNumber === 7 ? "center" : "left",
        wrapText: true
      };
      if (isEven) {
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFF8FAFC" }
        };
      }
      cell.border = {
        top: { style: "thin", color: { argb: "FFE2E8F0" } },
        bottom: { style: "thin", color: { argb: "FFE2E8F0" } },
        left: { style: "thin", color: { argb: "FFE2E8F0" } },
        right: { style: "thin", color: { argb: "FFE2E8F0" } }
      };
    });
  });

  await workbook.xlsx.writeFile(outputPath);
  console.log(`Readable Excel file created with ${rows.length} row(s): ${outputPath}`);

  db.close();
});
