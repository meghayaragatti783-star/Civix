const path = require("path");
const { DatabaseSync } = require("node:sqlite");
const ExcelJS = require("exceljs");

const dbPath = path.join(__dirname, "karnataka_seva_mitra.sqlite");
const outputPath = path.join(__dirname, "complaints_readable.xlsx");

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

async function run() {
  const db = new DatabaseSync(dbPath, { readOnly: true });
  try {
    const rows = db.prepare("SELECT * FROM complaints ORDER BY id DESC").all();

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
  } finally {
    db.close();
  }
}

run().catch((err) => {
  console.error("Export failed:", err);
  process.exit(1);
});
