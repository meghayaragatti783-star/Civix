const express = require("express");
const initSqlJs = require("sql.js");
const ExcelJS = require("exceljs");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = Number(process.env.PORT) || 5500;

// Paths
const frontendDir = path.join(__dirname, "../frontend");
const uploadDir = path.join(__dirname, "uploads");
const dbFilePath = path.join(__dirname, "karnataka_seva_mitra.sqlite");
const excelFilePath = path.join(__dirname, "complaints_readable.xlsx");

// Ensure uploads directory exists for voice recordings
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// CORS Configuration (allows separate Render Static Site + local development)
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.options("*", cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded voice recordings and local frontend files (if present)
app.use("/uploads", express.static(uploadDir));
if (fs.existsSync(frontendDir)) {
    app.use(express.static(frontendDir, { index: false }));
}

// Configure Multer for voice complaint audio (.webm)
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e6);
        cb(null, `complaint-audio-${uniqueSuffix}.webm`);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 } // 10 MB max audio size
});

let db;

function saveDatabase() {
    if (!db) return;
    const data = db.export();
    fs.writeFileSync(dbFilePath, Buffer.from(data));
}

function getAllComplaints() {
    const stmt = db.prepare("SELECT * FROM complaints ORDER BY created_at DESC, id DESC");
    const rows = [];
    while (stmt.step()) {
        rows.push(stmt.getAsObject());
    }
    stmt.free();
    return rows;
}

async function buildExcelWorkbook() {
    const rows = getAllComplaints();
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
        { header: "Voice Recording", key: "voice_status", width: 28 },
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

    rows.forEach((row, index) => {
        const audioPath = row.audio_file_path || "";
        const formattedDate = row.created_at
            ? String(row.created_at).replace("T", " ").replace("Z", "")
            : "-";

        const cleanRow = {
            serial: index + 1,
            reference_id: row.reference_id || "-",
            full_name: row.full_name || "-",
            mobile_number: row.mobile_number || "-",
            category_name: row.category_name || row.category_id || "-",
            status: row.status || "Pending",
            language: (row.language || "en").toUpperCase(),
            voice_status: audioPath ? `Attached (${path.basename(audioPath)})` : "None",
            description: row.description || "-",
            created_at: formattedDate
        };

        const excelRow = worksheet.addRow(cleanRow);
        const descLength = String(cleanRow.description).length;
        const estimatedLines = Math.max(1, Math.ceil(descLength / 42));
        excelRow.height = Math.max(24, estimatedLines * 18 + 6);

        const isEven = index % 2 === 1;
        excelRow.eachCell((cell, colNumber) => {
            cell.font = { size: 10, color: { argb: "FF0F172A" } };
            cell.alignment = {
                vertical: "top",
                horizontal: [1, 2, 6, 7].includes(colNumber) ? "center" : "left",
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

    return workbook;
}

async function syncLocalExcelFile() {
    try {
        const workbook = await buildExcelWorkbook();
        await workbook.xlsx.writeFile(excelFilePath);
    } catch (err) {
        console.warn("⚠️ Could not overwrite local Excel file (may be open):", err.message);
    }
}

async function initDatabase() {
    const SQL = await initSqlJs();
    if (fs.existsSync(dbFilePath)) {
        const fileBuffer = fs.readFileSync(dbFilePath);
        db = new SQL.Database(fileBuffer);
    } else {
        db = new SQL.Database();
    }

    db.run(`
        CREATE TABLE IF NOT EXISTS complaints (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            reference_id TEXT NOT NULL UNIQUE,
            full_name TEXT NOT NULL,
            mobile_number TEXT NOT NULL,
            category_id TEXT NOT NULL,
            category_name TEXT NOT NULL,
            description TEXT NOT NULL,
            audio_file_path TEXT DEFAULT NULL,
            language TEXT DEFAULT 'en',
            status TEXT DEFAULT 'Pending',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    `);

    saveDatabase();
    await syncLocalExcelFile();
    console.log("✅ Connected to SQLite database:", dbFilePath);
}

// Root & Health Routes (Safe whether frontend is co-hosted or deployed separately)
app.get("/", (req, res) => {
    const landingPath = path.join(frontendDir, "landing.html");
    const indexPath = path.join(frontendDir, "index.html");

    if (fs.existsSync(landingPath)) {
        return res.sendFile(landingPath);
    }
    if (fs.existsSync(indexPath)) {
        return res.sendFile(indexPath);
    }
    return res.json({
        success: true,
        service: "Karnataka Seva Mitra Backend API",
        endpoints: {
            health: "/api/health",
            complaints: "/api/complaints",
            excelExport: "/api/export/excel"
        }
    });
});

app.get(["/portal", "/index.html"], async (req, res) => {
    const indexPath = path.join(frontendDir, "index.html");
    if (!fs.existsSync(indexPath)) {
        return res.status(404).json({
            success: false,
            message: "Frontend is hosted separately. Open your Render Static Site URL."
        });
    }
    await syncLocalExcelFile();
    return res.sendFile(indexPath);
});

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        status: "online",
        databaseReady: Boolean(db),
        timestamp: new Date().toISOString()
    });
});

// API 1: Submit a Complaint (Form Data + Optional Voice Recording)
app.post("/api/complaints", upload.single("audioRecording"), async (req, res) => {
    try {
        const {
            fullName,
            mobileNumber,
            categoryId,
            categoryName,
            description,
            language
        } = req.body;

        if (!fullName || !mobileNumber || !categoryId || !description) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all required fields."
            });
        }

        const referenceId = "KSM-" + Math.floor(100000 + Math.random() * 900000);
        const audioFilePath = req.file ? `/uploads/${req.file.filename}` : null;

        db.run(
            `
            INSERT INTO complaints
            (reference_id, full_name, mobile_number, category_id, category_name, description, audio_file_path, language)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `,
            [
                referenceId,
                fullName.trim(),
                mobileNumber.trim(),
                categoryId.trim(),
                (categoryName || categoryId).trim(),
                description.trim(),
                audioFilePath,
                language || "en"
            ]
        );

        saveDatabase();
        await syncLocalExcelFile();

        res.status(201).json({
            success: true,
            message: "Complaint Registered Successfully!",
            referenceId,
            hasAudio: Boolean(audioFilePath),
            audioUrl: audioFilePath
        });
    } catch (error) {
        console.error("Error saving complaint:", error);
        res.status(500).json({
            success: false,
            message: "Database error while saving complaint."
        });
    }
});

// API 2: Fetch All Complaints (Newest First)
app.get("/api/complaints", (req, res) => {
    try {
        const rows = getAllComplaints();
        res.json({ success: true, count: rows.length, complaints: rows });
    } catch (error) {
        console.error("Error fetching complaints:", error);
        res.status(500).json({ success: false, message: "Failed to fetch complaints." });
    }
});

// API 3: Track a Single Complaint by Reference ID
app.get("/api/complaints/:referenceId", (req, res) => {
    try {
        const stmt = db.prepare("SELECT * FROM complaints WHERE reference_id = ?");
        stmt.bind([req.params.referenceId.trim()]);
        let row = null;
        if (stmt.step()) {
            row = stmt.getAsObject();
        }
        stmt.free();

        if (!row) {
            return res.status(404).json({
                success: false,
                message: "No complaint found with that Reference ID."
            });
        }

        res.json({ success: true, complaint: row });
    } catch (error) {
        console.error("Error tracking complaint:", error);
        res.status(500).json({ success: false, message: "Failed to track complaint." });
    }
});

// API 4: Download Live Formatted Excel Report (Works on Any Phone/Laptop)
app.get("/api/export/excel", async (req, res) => {
    try {
        const workbook = await buildExcelWorkbook();
        await syncLocalExcelFile();

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        res.setHeader(
            "Content-Disposition",
            'attachment; filename="karnataka_seva_mitra_complaints.xlsx"'
        );

        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        console.error("Error generating Excel download:", error);
        res.status(500).json({ success: false, message: "Failed to generate Excel report." });
    }
});

initDatabase()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`🚀 Karnataka Seva Mitra running on port ${PORT}`);
            console.log(`🩺 Health Check:   http://localhost:${PORT}/api/health`);
            console.log(`📊 Excel Download: http://localhost:${PORT}/api/export/excel`);
        });
    })
    .catch((err) => {
        console.error("❌ Failed to initialize database:", err);
        process.exit(1);
    });
