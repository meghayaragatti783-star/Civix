// 1. Multilingual Translations
const translations = {
    en: {
        siteTitle: "Karnataka Seva Mitra",
        siteSubtitle: "Your Guide to Government Services",
        navHome: "Home",
        navServices: "Services",
        navComplaint: "Complaints",
        languageLabel: "Select Language: ",
        heroTitle: "Welcome to Karnataka Seva Mitra",
        heroText: "Access step-by-step guides, sample documents, and official portals in one place.",
        searchTitle: "Search Government Services",
        searchPlaceholder: "Search services in English, Kannada or Hindi...",
        voiceSearchButton: "🎤 Voice Search",
        stopVoiceButton: "🔇 Stop Voice",
        servicesTitle: "Available Services",
        viewDetails: "View Guide & Sample",
        closeDetails: "✕ Close",
        listenDetails: "🔊 Listen Full Guide",
        stopReadingBtn: "⏹ Stop Audio",
        speakingText: "🔊 Reading service guide aloud...",
        eligibilityLabel: "Eligibility & Overview:",
        stepsLabel: "Step-by-Step Process to Apply:",
        requiredDocs: "Required Documents:",
        timeLabel: "Processing Time:",
        feeLabel: "Govt Fee:",
        portalLabel: "Official Portal / Office:",
        sampleTitle: "Sample Document / Form Preview",
        complaintTitle: "Submit a Complaint",
        nameLabel: "Full Name",
        phoneLabel: "Mobile Number",
        categoryLabel: "Complaint Category",
        selectCategory: "Select Category",
        descriptionLabel: "Complaint Description",
        recordTitle: "Record Your Complaint",
        recordHelp: "You can record your complaint using your microphone.",
        startRecordButton: "🎙 Start Recording",
        stopRecordButton: "⏹ Stop Recording",
        deleteRecordButton: "Delete Recording",
        submitButton: "Submit Complaint",
        submittingText: "Submitting...",
        footerText: "Karnataka Seva Mitra | Community Project",
        footerNote: "An information portal to help citizens understand government services."
    },
    kn: {
        siteTitle: "ಕರ್ನಾಟಕ ಸೇವಾ ಮಿತ್ರ",
        siteSubtitle: "ಸರ್ಕಾರಿ ಸೇವೆಗಳ ನಿಮ್ಮ ಮಾರ್ಗದರ್ಶಿ",
        navHome: "ಮುಖಪುಟ",
        navServices: "ಸೇವೆಗಳು",
        navComplaint: "ದೂರುಗಳು",
        languageLabel: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ: ",
        heroTitle: "ಕರ್ನಾಟಕ ಸೇವಾ ಮಿತ್ರಕ್ಕೆ ಸ್ವಾಗತ",
        heroText: "ಸರ್ಕಾರಿ ಸೇವೆಗಳ ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು ಮಾದರಿ ದಾಖಲೆಗಳನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ಪಡೆಯಿರಿ.",
        searchTitle: "ಸರ್ಕಾರಿ ಸೇವೆಗಳನ್ನು ಹುಡುಕಿ",
        searchPlaceholder: "ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ ಅಥವಾ ಹಿಂದಿಯಲ್ಲಿ ಸೇವೆಗಳನ್ನು ಹುಡುಕಿ...",
        voiceSearchButton: "🎤 ಧ್ವನಿ ಹುಡುಕಾಟ",
        stopVoiceButton: "🔇 ಧ್ವನಿ ನಿಲ್ಲಿಸಿ",
        servicesTitle: "ಲಭ್ಯವಿರುವ ಸೇವೆಗಳು",
        viewDetails: "ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು ಮಾದರಿ ನೋಡಿ",
        closeDetails: "✕ ಮುಚ್ಚಿ",
        listenDetails: "🔊 ಪೂರ್ಣ ಮಾಹಿತಿ ಕೇಳಿ",
        stopReadingBtn: "⏹ ಆಡಿಯೋ ನಿಲ್ಲಿಸಿ",
        speakingText: "🔊 ಸೇವೆಯ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಓದಲಾಗುತ್ತಿದೆ...",
        eligibilityLabel: "ಅರ್ಹತೆ ಮತ್ತು ವಿವರ:",
        stepsLabel: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಹಂತಗಳು:",
        requiredDocs: "ಅಗತ್ಯ ದಾಖಲೆಗಳು:",
        timeLabel: "ಅವಧಿ:",
        feeLabel: "ಸರ್ಕಾರಿ ಶುಲ್ಕ:",
        portalLabel: "ಅಧಿಕೃತ ಪೋರ್ಟಲ್ / ಕಚೇರಿ:",
        sampleTitle: "ಮಾದರಿ ದಾಖಲೆ / ಅರ್ಜಿ ನಮೂನೆ",
        complaintTitle: "ದೂರು ಸಲ್ಲಿಸಿ",
        nameLabel: "ಪೂರ್ಣ ಹೆಸರು",
        phoneLabel: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
        categoryLabel: "ದೂರಿನ ವರ್ಗ",
        selectCategory: "ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        descriptionLabel: "ದೂರಿನ ವಿವರಣೆ",
        recordTitle: "ನಿಮ್ಮ ದೂರನ್ನು ರೆಕಾರ್ಡ್ ಮಾಡಿ",
        recordHelp: "ನಿಮ್ಮ ಮೈಕ್ರೊಫೋನ್ ಬಳಸಿ ದೂರನ್ನು ರೆಕಾರ್ಡ್ ಮಾಡಬಹುದು.",
        startRecordButton: "🎙 ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ",
        stopRecordButton: "⏹ ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಿ",
        deleteRecordButton: "ರೆಕಾರ್ಡಿಂಗ್ ಅಳಿಸಿ",
        submitButton: "ದೂರು ಸಲ್ಲಿಸಿ",
        submittingText: "ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...",
        footerText: "ಕರ್ನಾಟಕ ಸೇವಾ ಮಿತ್ರ | ಸಮುದಾಯ ಯೋಜನೆ",
        footerNote: "ನಾಗರಿಕರಿಗೆ ಸರ್ಕಾರಿ ಸೇವೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುವ ಮಾಹಿತಿ ಪೋರ್ಟಲ್."
    },
    hi: {
        siteTitle: "कर्नाटक सेवा मित्र",
        siteSubtitle: "सरकारी सेवाओं के लिए आपका मार्गदर्शक",
        navHome: "होम",
        navServices: "सेवाएं",
        navComplaint: "शिकायतें",
        languageLabel: "भाषा चुनें: ",
        heroTitle: "कर्नाटक सेवा मित्र में आपका स्वागत है",
        heroText: "एक ही स्थान पर सरकारी सेवाओं की चरण-दर-चरण प्रक्रिया और नमूना दस्तावेज़ देखें।",
        searchTitle: "सरकारी सेवाएं खोजें",
        searchPlaceholder: "अंग्रेजी, कन्नड़ या हिंदी में सेवाएं खोजें...",
        voiceSearchButton: "🎤 वॉयस खोज",
        stopVoiceButton: "🔇 वॉयस रोकें",
        servicesTitle: "उपलब्ध सेवाएं",
        viewDetails: "प्रक्रिया और नमूना देखें",
        closeDetails: "✕ बंद करें",
        listenDetails: "🔊 पूरा विवरण सुनें",
        stopReadingBtn: "⏹ ऑडियो रोकें",
        speakingText: "🔊 सेवा मार्गदर्शिका पढ़ी जा रही है...",
        eligibilityLabel: "पात्रता और विवरण:",
        stepsLabel: "आवेदन करने के चरण:",
        requiredDocs: "आवश्यक दस्तावेज़:",
        timeLabel: "प्रक्रिया समय:",
        feeLabel: "सरकारी शुल्क:",
        portalLabel: "आधिकारिक पोर्टल / कार्यालय:",
        sampleTitle: "नमूना दस्तावेज़ / फॉर्म पूर्वावलोकन",
        complaintTitle: "शिकायत दर्ज करें",
        nameLabel: "पूरा नाम",
        phoneLabel: "मोबाइल नंबर",
        categoryLabel: "शिकायत श्रेणी",
        selectCategory: "श्रेणी चुनें",
        descriptionLabel: "शिकायत का विवरण",
        recordTitle: "अपनी शिकायत रिकॉर्ड करें",
        recordHelp: "आप अपने माइक्रोफ़ोन का उपयोग करके शिकायत रिकॉर्ड कर सकते हैं।",
        startRecordButton: "🎙 रिकॉर्डिंग शुरू करें",
        stopRecordButton: "⏹ रिकॉर्डिंग रोकें",
        deleteRecordButton: "रिकॉर्डिंग हटाएं",
        submitButton: "शिकायत जमा करें",
        submittingText: "जमा किया जा रहा है...",
        footerText: "कर्नाटक सेवा मित्र | सामुदायिक परियोजना",
        footerNote: "नागरिकों को सरकारी सेवाओं को समझने में मदद करने वाला सूचना पोर्टल।"
    }
};

// 2. Sample Document Visual Generator (SVG)
function createSampleDocSVG({ headerBg, badge, title, subtitle, fields, footerNote }) {
    const fieldRows = fields.map((f, idx) => `
        <text x="22" y="${112 + idx * 24}" font-size="10.5" fill="#475569" font-weight="600">${f.label}:</text>
        <text x="145" y="${112 + idx * 24}" font-size="10.5" fill="#0f172a" font-weight="700">${f.value}</text>
        <line x1="22" y1="${118 + idx * 24}" x2="298" y2="${118 + idx * 24}" stroke="#e2e8f0" stroke-width="1"/>
    `).join("");

    return `
    <svg viewBox="0 0 320 245" width="100%" xmlns="http://www.w3.org/2000/svg" style="border-radius:8px; display:block;">
        <rect width="320" height="245" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="0" y="0" width="320" height="58" rx="8" fill="${headerBg}"/>
        <rect x="0" y="45" width="320" height="13" fill="${headerBg}"/>
        <circle cx="34" cy="29" r="16" fill="#fbc02d"/>
        <text x="34" y="34" text-anchor="middle" font-size="14" font-weight="bold" fill="#7f0000">${badge}</text>
        <text x="60" y="25" font-size="11.5" font-weight="bold" fill="#ffffff">${title}</text>
        <text x="60" y="42" font-size="9.5" fill="#fde68a">${subtitle}</text>

        <rect x="14" y="68" width="292" height="132" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
        <text x="22" y="86" font-size="9.5" font-weight="bold" fill="${headerBg}">SAMPLE OFFICIAL FORMAT (SPECIMEN)</text>
        ${fieldRows}

        <rect x="22" y="207" width="26" height="26" rx="3" fill="#1e293b"/>
        <rect x="26" y="211" width="7" height="7" fill="#ffffff"/>
        <rect x="37" y="211" width="7" height="7" fill="#ffffff"/>
        <rect x="26" y="222" width="7" height="7" fill="#ffffff"/>
        <text x="56" y="218" font-size="9" font-weight="bold" fill="#15803d">✔ Digitally Verified Specimen</text>
        <text x="56" y="230" font-size="8.5" fill="#64748b">${footerNote}</text>
    </svg>`;
}

// 3. All Government Services Data
const servicesData = [
    {
        id: "birth-certificate",
        iconBg: "linear-gradient(135deg, #ec4899, #be185d)",
        iconSVG: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/></svg>`,
        time: { en: "7 – 15 Working Days", kn: "7 – 15 ಕೆಲಸದ ದಿನಗಳು", hi: "7 – 15 कार्य दिवस" },
        fee: { en: "Free (within 21 days)", kn: "ಉಚಿತ (21 ದಿನಗಳೊಳಗೆ)", hi: "निःशुल्क (21 दिनों के भीतर)" },
        name: { en: "Birth Certificate", kn: "ಜನನ ಪ್ರಮಾಣ ಪತ್ರ", hi: "जन्म प्रमाण पत्र" },
        summary: {
            en: "Register a newborn's birth and download digitally signed Birth Certificates via e-JanMa.",
            kn: "ನವಜಾತ ಶಿಶುವಿನ ಜನನವನ್ನು ನೋಂದಾಯಿಸಿ ಮತ್ತು ಇ-ಜನ್ಮ ಮೂಲಕ ಡಿಜಿಟಲ್ ಜನನ ಪ್ರಮಾಣ ಪತ್ರ ಪಡೆಯಿರಿ.",
            hi: "नवजात शिशु के जन्म का पंजीकरण करें और ई-जन्मा के माध्यम से जन्म प्रमाण पत्र डाउनलोड करें।"
        },
        eligibility: {
            en: "Mandatory for all births occurring in hospitals or homes in Karnataka. Registration within 21 days is free.",
            kn: "ಕರ್ನಾಟಕದ ಆಸ್ಪತ್ರೆ ಅಥವಾ ಮನೆಯಲ್ಲಿ ಜನಿಸಿದ ಎಲ್ಲಾ ಮಕ್ಕಳಿಗೆ ಕಡ್ಡಾಯ. 21 ದಿನಗಳೊಳಗೆ ನೋಂದಣಿ ಉಚಿತ.",
            hi: "कर्नाटक के अस्पतालों या घरों में होने वाले सभी जन्मों के लिए अनिवार्य। 21 दिनों के भीतर पंजीकरण निःशुल्क है।"
        },
        steps: {
            en: [
                "Hospital births are automatically reported to the e-JanMa portal by the hospital.",
                "Visit e-JanMa (ejanma.karnataka.gov.in) or nearest Karnataka One / Grama One / Municipal Office.",
                "Enter Birth Registration Number, Date of Birth, and Parents' details to verify the record.",
                "If unrecorded (home birth), submit Form-1 with parents' ID proof and local witness verification.",
                "Download the QR-verified digitally signed Birth Certificate."
            ],
            kn: [
                "ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಜನಿಸಿದ ಮಕ್ಕಳ ವಿವರವನ್ನು ಆಸ್ಪತ್ರೆಯವರೇ ಇ-ಜನ್ಮ ಪೋರ್ಟಲ್‌ಗೆ ಕಳುಹಿಸುತ್ತಾರೆ.",
                "e-JanMa ಪೋರ್ಟಲ್ ಅಥವಾ ಹತ್ತಿರದ ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
                "ನೋಂದಣಿ ಸಂಖ್ಯೆ ಮತ್ತು ಜನ್ಮ ದಿನಾಂಕವನ್ನು ನಮೂದಿಸಿ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
                "ಮನೆಯಲ್ಲಿ ಜನನವಾಗಿದ್ದರೆ, ಫಾರ್ಮ್-1 ಮತ್ತು ಪೋಷಕರ ದಾಖಲೆಗಳೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.",
                "QR ಕೋಡ್ ಹೊಂದಿರುವ ಡಿಜಿಟಲ್ ಜನನ ಪ್ರಮಾಣ ಪತ್ರವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ."
            ],
            hi: [
                "अस्पताल में हुए जन्म की सूचना अस्पताल द्वारा स्वयं ई-जन्मा पोर्टल पर दर्ज की जाती है।",
                "e-JanMa पोर्टल या नजदीकी कर्नाटक वन / ग्राम वन केंद्र पर जाएं।",
                "पंजीकरण संख्या और जन्म तिथि दर्ज करके विवरण सत्यापित करें।",
                "घर पर जन्म होने की स्थिति में फॉर्म-1 और माता-पिता के दस्तावेज जमा करें।",
                "QR-सत्यापित डिजिटल जन्म प्रमाण पत्र डाउनलोड करें।"
            ]
        },
        docs: {
            en: ["Hospital Discharge / Birth Summary", "Parents' ID Documents", "Parents' Marriage Certificate", "Address Proof"],
            kn: ["ಆಸ್ಪತ್ರೆಯ ಜನನ ವರದಿ", "ಪೋಷಕರ ಗುರುತಿನ ದಾಖಲೆಗಳು", "ವಿವಾಹ ಪ್ರಮಾಣ ಪತ್ರ", "ವಿಳಾಸದ ಪುರಾವೆ"],
            hi: ["अस्पताल की जन्म रिपोर्ट", "माता-पिता के पहचान दस्तावेज", "विवाह प्रमाण पत्र", "पते का प्रमाण"]
        },
        portal: "e-JanMa Portal (ejanma.karnataka.gov.in)",
        sampleCaption: "Sample Karnataka e-JanMa Digitally Signed Birth Certificate",
        sampleSVG: createSampleDocSVG({
            headerBg: "#be185d",
            badge: "KA",
            title: "GOVERNMENT OF KARNATAKA",
            subtitle: "CERTIFICATE OF BIRTH (e-JanMa)",
            fields: [
                { label: "Reg. No", value: "KA-BLR-2026-004819" },
                { label: "Child Name", value: "AARAV SHARMA" },
                { label: "Date of Birth", value: "14-08-2026 (Male)" },
                { label: "Place of Birth", value: "Vani Vilas Hospital, Bengaluru" }
            ],
            footerNote: "Chief Registrar of Births & Deaths"
        })
    },
    {
        id: "death-certificate",
        iconBg: "linear-gradient(135deg, #475569, #1e293b)",
        iconSVG: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>`,
        time: { en: "7 – 15 Working Days", kn: "7 – 15 ಕೆಲಸದ ದಿನಗಳು", hi: "7 – 15 कार्य दिवस" },
        fee: { en: "Free (within 21 days)", kn: "ಉಚಿತ (21 ದಿನಗಳೊಳಗೆ)", hi: "निःशुल्क (21 दिनों के भीतर)" },
        name: { en: "Death Certificate", kn: "ಮರಣ ಪ್ರಮಾಣ ಪತ್ರ", hi: "मृत्यु प्रमाण पत्र" },
        summary: {
            en: "Register a death and obtain official Death Certificates for legal, insurance, and pension claims.",
            kn: "ಕಾನೂನು, ವಿಮೆ ಮತ್ತು ಪಿಂಚಣಿ ಕ್ಲೈಮ್‌ಗಳಿಗಾಗಿ ಮರಣ ನೋಂದಣಿ ಮಾಡಿ ಅಧಿಕೃತ ಪ್ರಮಾಣ ಪತ್ರ ಪಡೆಯಿರಿ.",
            hi: "कानूनी, बीमा और पेंशन दावों के लिए मृत्यु पंजीकरण करें और आधिकारिक प्रमाण पत्र प्राप्त करें।"
        },
        eligibility: {
            en: "Close family members or hospital authorities must report death within 21 days for free registration.",
            kn: "ಕುಟುಂಬದ ಸದಸ್ಯರು ಅಥವಾ ಆಸ್ಪತ್ರೆಯವರು 21 ದಿನಗಳೊಳಗೆ ಮರಣವನ್ನು ನೋಂದಾಯಿಸಬೇಕು.",
            hi: "परिवार के सदस्यों या अस्पताल अधिकारियों को निःशुल्क पंजीकरण के लिए 21 दिनों के भीतर सूचना देनी होगी।"
        },
        steps: {
            en: [
                "Collect Form-4 (Hospital Death Summary) or Form-4A (Doctor's Medical Certificate for home death).",
                "Obtain the Burial / Cremation Ground receipt.",
                "Submit Form-2 at the local Municipal Corporation / Gram Panchayat / e-JanMa portal within 21 days.",
                "After registrar verification, download the digitally signed Death Certificate online."
            ],
            kn: [
                "ಆಸ್ಪತ್ರೆಯಿಂದ ಫಾರ್ಮ್-4 ಅಥವಾ ವೈದ್ಯರಿಂದ ಫಾರ್ಮ್-4A ಮರಣ ಪ್ರಮಾಣ ಪತ್ರ ಪಡೆಯಿರಿ.",
                "ಸ್ಮಶಾನ / ರುದ್ರಭೂಮಿಯ ರಸೀದಿಯನ್ನು ಸಂಗ್ರಹಿಸಿ.",
                "21 ದಿನಗಳೊಳಗೆ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ / ನಗರಸಭೆ ಅಥವಾ e-JanMa ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.",
                "ಪರಿಶೀಲನೆಯ ನಂತರ ಡಿಜಿಟಲ್ ಮರಣ ಪ್ರಮಾಣ ಪತ್ರವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ."
            ],
            hi: [
                "अस्पताल से फॉर्म-4 या डॉक्टर से फॉर्म-4A मृत्यु प्रमाण पत्र प्राप्त करें।",
                "श्मशान / कब्रिस्तान की रसीद प्राप्त करें।",
                "21 दिनों के भीतर नगर निगम / ग्राम पंचायत या e-JanMa पोर्टल पर आवेदन जमा करें।",
                "सत्यापन के बाद डिजिटल मृत्यु प्रमाण पत्र ऑनलाइन डाउनलोड करें।"
            ]
        },
        docs: {
            en: ["Medical Cause of Death Certificate (Form 4/4A)", "Deceased's ID Proof", "Cremation / Burial Receipt", "Applicant's ID Proof"],
            kn: ["ವೈದ್ಯಕೀಯ ಮರಣ ಪ್ರಮಾಣ ಪತ್ರ (Form 4/4A)", "ಮೃತರ ಗುರುತಿನ ಚೀಟಿ", "ಸ್ಮಶಾನದ ರಸೀದಿ", "ಅರ್ಜಿದಾರರ ಗುರುತಿನ ಚೀಟಿ"],
            hi: ["मृत्यु का चिकित्सा प्रमाण पत्र (फॉर्म 4/4A)", "मृतक का पहचान पत्र", "श्मशान रसीद", "आवेदक का पहचान पत्र"]
        },
        portal: "e-JanMa Portal (ejanma.karnataka.gov.in)",
        sampleCaption: "Sample Karnataka e-JanMa Official Death Certificate",
        sampleSVG: createSampleDocSVG({
            headerBg: "#334155",
            badge: "KA",
            title: "GOVERNMENT OF KARNATAKA",
            subtitle: "CERTIFICATE OF DEATH (e-JanMa)",
            fields: [
                { label: "Reg. No", value: "KA-MYS-2026-001924" },
                { label: "Name", value: "RAMESH RAO" },
                { label: "Date of Death", value: "02-09-2026 (Age: 68)" },
                { label: "Place of Death", value: "K.R. Hospital, Mysuru" }
            ],
            footerNote: "Registrar of Births & Deaths, Karnataka"
        })
    },
    {
        id: "income-caste-certificate",
        iconBg: "linear-gradient(135deg, #f59e0b, #d97706)",
        iconSVG: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
        time: { en: "7 – 21 Working Days", kn: "7 – 21 ಕೆಲಸದ ದಿನಗಳು", hi: "7 – 21 कार्य दिवस" },
        fee: { en: "₹25 – ₹40", kn: "₹25 – ₹40", hi: "₹25 – ₹40" },
        name: { en: "Income & Caste Certificate", kn: "ಆದಾಯ ಮತ್ತು ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರ", hi: "आय और जाति प्रमाण पत्र" },
        summary: {
            en: "Official revenue certificates issued via Nadakacheri (Atalji Janasnehi Kendra) for scholarships & jobs.",
            kn: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಉದ್ಯೋಗಕ್ಕಾಗಿ ನಾಡಕಚೇರಿ ಮೂಲಕ ನೀಡಲಾಗುವ ಅಧಿಕೃತ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣ ಪತ್ರ.",
            hi: "छात्रवृत्ति और नौकरियों के लिए नादकचेरी द्वारा जारी आधिकारिक जाति और आय प्रमाण पत्र।"
        },
        eligibility: {
            en: "Permanent residents of Karnataka requiring proof of annual family income or SC/ST/OBC/EWS category.",
            kn: "ವಾರ್ಷಿಕ ಕುಟುಂಬದ ಆದಾಯ ಅಥವಾ SC/ST/OBC/EWS ಪ್ರಮಾಣ ಪತ್ರ ಅಗತ್ಯವಿರುವ ಕರ್ನಾಟಕ ನಿವಾಸಿಗಳು.",
            hi: "कर्नाटक के स्थायी निवासी जिन्हें वार्षिक पारिवारिक आय या SC/ST/OBC/EWS प्रमाण की आवश्यकता है।"
        },
        steps: {
            en: [
                "Visit Nadakacheri Online (nadakacheri.karnataka.gov.in) or your nearest Atalji Janasnehi Kendra / Grama One.",
                "Log in with your mobile number via OTP and select 'New Request' -> 'Caste & Income Certificate'.",
                "Enter RD Number (if renewing), ID details, Ration Card details, and annual family income.",
                "Upload supporting documents and pay the nominal ₹25–₹40 fee.",
                "Village Accountant (VA) & Revenue Inspector (RI) verify details; Tahsildar issues the certificate."
            ],
            kn: [
                "ನಾಡಕಚೇರಿ ಪೋರ್ಟಲ್ ಅಥವಾ ಹತ್ತಿರದ ಅಟಲ್ ಜೀ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರ / ಗ್ರಾಮ ಒನ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.",
                "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು OTP ಮೂಲಕ ಲಾಗಿನ್ ಆಗಿ 'ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣ ಪತ್ರ' ಆಯ್ಕೆಮಾಡಿ.",
                "ಗುರುತಿನ ವಿವರ, ಪಡಿತರ ಚೀಟಿ ವಿವರ ಮತ್ತು ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯವನ್ನು ನಮೂದಿಸಿ.",
                "ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ₹25–₹40 ಶುಲ್ಕ ಪಾವತಿಸಿ.",
                "ಗ್ರಾಮ ಲೆಕ್ಕಿಗರ (VA) ಪರಿಶೀಲನೆಯ ನಂತರ ತಹಶೀಲ್ದಾರ್ ಪ್ರಮಾಣ ಪತ್ರ ನೀಡುತ್ತಾರೆ."
            ],
            hi: [
                "नादकचेरी पोर्टल या नजदीकी अटल जी जनस्नेही केंद्र / ग्राम वन पर जाएं।",
                "मोबाइल नंबर और OTP से लॉगिन करें और 'जाति और आय प्रमाण पत्र' चुनें।",
                "पहचान विवरण, राशन कार्ड विवरण और वार्षिक पारिवारिक आय दर्ज करें।",
                "दस्तावेज अपलोड करें और ₹25–₹40 शुल्क का भुगतान करें।",
                "ग्राम लेखाकार (VA) सत्यापन के बाद तहसीलदार प्रमाण पत्र जारी करते हैं।"
            ]
        },
        docs: {
            en: ["Identity Proof", "Ration Card", "School Transfer Certificate (TC) / Marks Card", "Parent's Caste Certificate / Salary Slip"],
            kn: ["ಗುರುತಿನ ಪುರಾವೆ", "ಪಡಿತರ ಚೀಟಿ", "ಶಾಲಾ ವರ್ಗಾವಣೆ ಪ್ರಮಾಣ ಪತ್ರ (TC)", "ಪೋಷಕರ ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರ / ವೇತನ ಪತ್ರ"],
            hi: ["पहचान प्रमाण", "राशन कार्ड", "स्कूल स्थानांतरण प्रमाण पत्र (TC)", "माता-पिता का जाति प्रमाण पत्र / वेतन पर्ची"]
        },
        portal: "Nadakacheri Portal (nadakacheri.karnataka.gov.in)",
        sampleCaption: "Sample Nadakacheri RD-Number Caste & Income Certificate",
        sampleSVG: createSampleDocSVG({
            headerBg: "#b45309",
            badge: "RD",
            title: "REVENUE DEPARTMENT, KARNATAKA",
            subtitle: "CASTE & INCOME CERTIFICATE",
            fields: [
                { label: "RD Number", value: "RD0038492019482" },
                { label: "Applicant", value: "PRIYA KUMARI D/O SURESH" },
                { label: "Category", value: "Category - IIA / OBC" },
                { label: "Annual Income", value: "₹ 1,20,000 /- (Valid 5 Yrs)" }
            ],
            footerNote: "Digitally Signed by Tahsildar"
        })
    },
    {
        id: "ration-card",
        iconBg: "linear-gradient(135deg, #16a34a, #15803d)",
        iconSVG: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
        time: { en: "15 – 30 Working Days", kn: "15 – 30 ಕೆಲಸದ ದಿನಗಳು", hi: "15 – 30 कार्य दिवस" },
        fee: { en: "Free / ₹50 (Print)", kn: "ಉಚಿತ / ₹50 (ಕಾರ್ಡ್)", hi: "निःशुल्क / ₹50 (कार्ड)" },
        name: { en: "Ration Card Services", kn: "ಪಡಿತರ ಚೀಟಿ ಸೇವೆಗಳು", hi: "राशन कार्ड सेवाएं" },
        summary: {
            en: "Apply for new BPL/APL ration cards, add/remove family members, or complete e-KYC via Ahara.",
            kn: "ಹೊಸ BPL/APL ಪಡಿತರ ಚೀಟಿ ಅರ್ಜಿ, ಕುಟುಂಬ ಸದಸ್ಯರ ಸೇರ್ಪಡೆ ಮತ್ತು e-KYC ಸೇವೆಗಳು.",
            hi: "नए BPL/APL राशन कार्ड आवेदन, परिवार के सदस्य जोड़ने/हटाने और e-KYC सेवाएं।"
        },
        eligibility: {
            en: "BPL (PHH/AAY) for families with annual income below ₹1.20 Lakh; APL (NPHH) for all other resident families.",
            kn: "ವಾರ್ಷಿಕ ಆದಾಯ ₹1.20 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಇರುವ ಕುಟುಂಬಗಳಿಗೆ BPL; ಇತರ ಕುಟುಂಬಗಳಿಗೆ APL ಕಾರ್ಡ್.",
            hi: "₹1.20 लाख से कम वार्षिक आय वाले परिवारों के लिए BPL; अन्य परिवारों के लिए APL कार्ड।"
        },
        steps: {
            en: [
                "Visit Ahara Karnataka Portal (ahara.kar.nic.in) -> 'e-Services' -> 'New Ration Card / Amendment'.",
                "Authenticate the Head of Household via OTP or Biometric at Grama One / Karnataka One.",
                "Add all family members and upload the Income Certificate.",
                "Complete e-KYC biometric authentication at your Fair Price Shop (Ration Shop).",
                "Download e-Ration Card once approved by the Food Inspector."
            ],
            kn: [
                "ಆಹಾರ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್ (ahara.kar.nic.in) ಅಥವಾ ಗ್ರಾಮ ಒನ್ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
                "ಕುಟುಂಬದ ಮುಖ್ಯಸ್ಥರ OTP ಅಥವಾ ಬಯೋಮೆಟ್ರಿಕ್ ಮೂಲಕ ದೃಢೀಕರಿಸಿ.",
                "ಎಲ್ಲಾ ಸದಸ್ಯರ ವಿವರ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣ ಪತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
                "ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿಯಲ್ಲಿ ಎಲ್ಲಾ ಸದಸ್ಯರ e-KYC ಪೂರ್ಣಗೊಳಿಸಿ.",
                "ಅನುಮೋದನೆಯ ನಂತರ ಇ-ಪಡಿತರ ಚೀಟಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ."
            ],
            hi: [
                "आहार कर्नाटक पोर्टल (ahara.kar.nic.in) या ग्राम वन केंद्र पर जाएं।",
                "परिवार के मुखिया का OTP या बायोमेट्रिक के माध्यम से सत्यापन करें।",
                "सभी सदस्यों का विवरण और आय प्रमाण पत्र अपलोड करें।",
                "राशन की दुकान पर सभी सदस्यों का e-KYC पूरा करें।",
                "अनुमोदन के बाद ई-राशन कार्ड डाउनलोड करें।"
            ]
        },
        docs: {
            en: ["Family Members' ID Documents", "Income Certificate (for BPL)", "Registered Mobile Number", "Gas Connection Details"],
            kn: ["ಕುಟುಂಬದ ಸದಸ್ಯರ ಗುರುತಿನ ದಾಖಲೆಗಳು", "ಆದಾಯ ಪ್ರಮಾಣ ಪತ್ರ (BPL ಗೆ)", "ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ", "ಗ್ಯಾಸ್ ಸಂಪರ್ಕ ವಿವರ"],
            hi: ["परिवार के सदस्यों के पहचान दस्तावेज", "आय प्रमाण पत्र (BPL के लिए)", "पंजीकृत मोबाइल नंबर", "गैस कनेक्शन विवरण"]
        },
        portal: "Ahara Karnataka (ahara.kar.nic.in)",
        sampleCaption: "Sample Karnataka Priority Household (BPL) Ration Card",
        sampleSVG: createSampleDocSVG({
            headerBg: "#15803d",
            badge: "RC",
            title: "FOOD & CIVIL SUPPLIES, KARNATAKA",
            subtitle: "PRIORITY HOUSEHOLD (BPL) RATION CARD",
            fields: [
                { label: "RC Number", value: "291004829104" },
                { label: "Head of Family", value: "SMT. LAKSHMI DEVI" },
                { label: "Card Type", value: "PHH (BPL) - 4 Members" },
                { label: "FPS Shop No", value: "BLR-SOUTH-104 (e-KYC Done)" }
            ],
            footerNote: "Ahara Public Distribution System"
        })
    },
    {
        id: "voter-id",
        iconBg: "linear-gradient(135deg, #2563eb, #1d4ed8)",
        iconSVG: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 12 2 2 4-4"/><path d="M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z"/><path d="M22 19H2"/></svg>`,
        time: { en: "15 – 30 Days", kn: "15 – 30 ದಿನಗಳು", hi: "15 – 30 दिन" },
        fee: { en: "Free", kn: "ಉಚಿತ", hi: "निःशुल्क" },
        name: { en: "Voter ID (EPIC) Services", kn: "ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ (Voter ID)", hi: "मतदाता पहचान पत्र (Voter ID)" },
        summary: {
            en: "New voter registration (Form 6), address/name correction (Form 8), and instant e-EPIC download.",
            kn: "ಹೊಸ ಮತದಾರರ ನೋಂದಣಿ (ಫಾರ್ಮ್ 6), ಹೆಸರು/ವಿಳಾಸ ತಿದ್ದುಪಡಿ (ಫಾರ್ಮ್ 8) ಮತ್ತು e-EPIC ಡೌನ್‌ಲೋಡ್.",
            hi: "नया मतदाता पंजीकरण (फॉर्म 6), नाम/पता सुधार (फॉर्म 8) और ई-EPIC डाउनलोड।"
        },
        eligibility: {
            en: "Indian citizens aged 18 years or older residing in the assembly constituency.",
            kn: "18 ವರ್ಷ ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ವಯಸ್ಸಿನ ಭಾರತೀಯ ನಾಗರಿಕರು.",
            hi: "18 वर्ष या उससे अधिक आयु के भारतीय नागरिक।"
        },
        steps: {
            en: [
                "Visit Voters' Service Portal (voters.eci.gov.in) or open the Voter Helpline Mobile App.",
                "Select 'Form 6' for New Voter Registration or 'Form 8' for Shifting/Correction.",
                "Fill in personal details, assembly constituency, and upload photo, age, and address proofs.",
                "Booth Level Officer (BLO) verifies your address; PVC EPIC card is delivered by post & e-EPIC is available online."
            ],
            kn: [
                "Voters' Service Portal (voters.eci.gov.in) ಅಥವಾ Voter Helpline ಆಪ್ ತೆರೆಯಿರಿ.",
                "ಹೊಸ ನೋಂದಣಿಗೆ 'ಫಾರ್ಮ್ 6' ಅಥವಾ ತಿದ್ದುಪಡಿಗೆ 'ಫಾರ್ಮ್ 8' ಆಯ್ಕೆಮಾಡಿ.",
                "ವೈಯಕ್ತಿಕ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ ಭಾವಚಿತ್ರ, ವಯಸ್ಸು ಮತ್ತು ವಿಳಾಸದ ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
                "BLO ಪರಿಶೀಲನೆಯ ನಂತರ PVC ಕಾರ್ಡ್ ಅಂಚೆ ಮೂಲಕ ಬರುತ್ತದೆ ಮತ್ತು e-EPIC ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಲಭ್ಯವಿರುತ್ತದೆ."
            ],
            hi: [
                "Voters' Service Portal (voters.eci.gov.in) या Voter Helpline ऐप खोलें।",
                "नए पंजीकरण के लिए 'फॉर्म 6' या सुधार के लिए 'फॉर्म 8' चुनें।",
                "व्यक्तिगत विवरण भरें और फोटो, आयु व पते के दस्तावेज अपलोड करें।",
                "BLO सत्यापन के बाद PVC कार्ड डाक द्वारा आता है और ई-EPIC ऑनलाइन डाउनलोड किया जा सकता है।"
            ]
        },
        docs: {
            en: ["Age Proof (Birth Certificate / SSLC Marks Card / Identity Card)", "Address Proof (Utility Bill / Ration Card / Bank Passbook)", "Recent Passport-size Photo"],
            kn: ["ವಯಸ್ಸಿನ ಪುರಾವೆ (ಜನನ ಪ್ರಮಾಣ ಪತ್ರ / SSLC ಅಂಕಪಟ್ಟಿ)", "ವಿಳಾಸದ ಪುರಾವೆ (ವಿದ್ಯುತ್ ಬಿಲ್ / ಪಡಿತರ ಚೀಟಿ)", "ಇತ್ತೀಚಿನ ಪಾಸ್‌ಪೋರ್ಟ್ ಭಾವಚಿತ್ರ"],
            hi: ["आयु प्रमाण (जन्म प्रमाण पत्र / 10वीं की मार्कशीट)", "पता प्रमाण (बिजली बिल / राशन कार्ड)", "हाल का पासपोर्ट आकार का फोटो"]
        },
        portal: "Voters' Service Portal (voters.eci.gov.in)",
        sampleCaption: "Sample Election Commission of India e-EPIC Voter Card",
        sampleSVG: createSampleDocSVG({
            headerBg: "#1d4ed8",
            badge: "ECI",
            title: "ELECTION COMMISSION OF INDIA",
            subtitle: "ELECTOR PHOTO IDENTITY CARD (e-EPIC)",
            fields: [
                { label: "EPIC No", value: "KRN4829104" },
                { label: "Elector Name", value: "KIRAN KUMAR M" },
                { label: "Gender / DOB", value: "Male / 12-05-1998" },
                { label: "Constituency", value: "172 - B.T.M. Layout, Bengaluru" }
            ],
            footerNote: "Electoral Registration Officer"
        })
    },
    {
        id: "aadhaar-assistance",
        iconBg: "linear-gradient(135deg, #dc2626, #991b1b)",
        iconSVG: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 4"/><path d="M5 19.5C5.5 18 6 15 6 12c0-.7.12-1.37.34-2"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M9 6.8a6 6 0 0 1 9 5.2c0 .47 0 1.17-.02 2"/></svg>`,
        time: { en: "5 – 15 Days", kn: "5 – 15 ದಿನಗಳು", hi: "5 – 15 दिन" },
        fee: { en: "₹50 (Demographic) / ₹100 (Biometric)", kn: "₹50 (ವಿಳಾಸ) / ₹100 (ಬಯೋಮೆಟ್ರಿಕ್)", hi: "₹50 (पता) / ₹100 (बायोमेट्रिक)" },
        name: { en: "Aadhaar Assistance", kn: "ಆಧಾರ್ ಸಹಾಯ ಸೇವೆಗಳು", hi: "आधार सहायता सेवाएं" },
        summary: {
            en: "Update address online, link mobile number, update child biometrics, or download e-Aadhaar.",
            kn: "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ವಿಳಾಸ ಬದಲಾವಣೆ, ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಜೋಡಣೆ, ಬಯೋಮೆಟ್ರಿಕ್ ನವೀಕರಣ ಮತ್ತು ಇ-ಆಧಾರ್.",
            hi: "ऑनलाइन पता अपडेट करें, मोबाइल नंबर लिंक करें, बायोमेट्रिक अपडेट करें या ई-आधार डाउनलोड करें।"
        },
        eligibility: {
            en: "All residents of India. Mandatory biometric updates are free at ages 5 and 15.",
            kn: "ಎಲ್ಲಾ ನಿವಾಸಿಗಳಿಗೆ ಲಭ್ಯ. 5 ಮತ್ತು 15 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಕಡ್ಡಾಯ ಬಯೋಮೆಟ್ರಿಕ್ ನವೀಕರಣ ಉಚಿತ.",
            hi: "सभी निवासियों के लिए। 5 और 15 वर्ष की आयु में अनिवार्य बायोमेट्रिक अपडेट निःशुल्क है।"
        },
        steps: {
            en: [
                "For Address Update: Log in at myaadhaar.uidai.gov.in using OTP and upload valid Proof of Address.",
                "For Mobile Number / Photo / Biometrics: Book an appointment at a Karnataka One, Grama One, Bank, or Post Office Aadhaar Seva Kendra.",
                "Provide biometric verification at the center and collect the Update Request Number (URN) slip.",
                "Track status online and download your updated e-Aadhaar PDF."
            ],
            kn: [
                "ವಿಳಾಸ ಬದಲಾವಣೆಗೆ: myaadhaar.uidai.gov.in ನಲ್ಲಿ OTP ಮೂಲಕ ಲಾಗಿನ್ ಆಗಿ ವಿಳಾಸದ ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
                "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ / ಫೋಟೋ / ಬಯೋಮೆಟ್ರಿಕ್‌ಗೆ: ಹತ್ತಿರದ ಕರ್ನಾಟಕ ಒನ್, ಗ್ರಾಮ ಒನ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಆಧಾರ್ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
                "ಕೇಂದ್ರದಲ್ಲಿ ಬಯೋಮೆಟ್ರಿಕ್ ನೀಡಿ URN ರಸೀದಿ ಪಡೆಯಿರಿ.",
                "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ ನವೀಕರಿಸಿದ ಇ-ಆಧಾರ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ."
            ],
            hi: [
                "पता अपडेट के लिए: myaadhaar.uidai.gov.in पर OTP से लॉगिन करें और पते का प्रमाण अपलोड करें।",
                "मोबाइल नंबर / फोटो / बायोमेट्रिक के लिए: नजदीकी कर्नाटक वन, ग्राम वन या बैंक आधार केंद्र पर जाएं।",
                "केंद्र पर बायोमेट्रिक सत्यापन दें और URN रसीद प्राप्त करें।",
                "ऑनलाइन स्थिति ट्रैक करें और अपडेटेड ई-आधार डाउनलोड करें।"
            ]
        },
        docs: {
            en: ["Existing Enrolment / URN Slip", "Proof of Identity (Voter ID / Passport / PAN)", "Proof of Address (Electricity Bill / Ration Card / Bank Statement)"],
            kn: ["ನೋಂದಣಿ / URN ರಸೀದಿ", "ಗುರುತಿನ ಪುರಾವೆ (ಮತದಾರರ ಚೀಟಿ / ಪ್ಯಾನ್ ಕಾರ್ಡ್)", "ವಿಳಾಸದ ಪುರಾವೆ (ವಿದ್ಯುತ್ ಬಿಲ್ / ಪಡಿತರ ಚೀಟಿ)"],
            hi: ["एनरोलमेंट / URN पर्ची", "पहचान का प्रमाण (वोटर आईडी / पैन कार्ड)", "पते का प्रमाण (बिजली बिल / राशन कार्ड)"]
        },
        portal: "myAadhaar UIDAI (myaadhaar.uidai.gov.in)",
        sampleCaption: "Sample UIDAI e-Aadhaar Card Format (Masked Specimen)",
        sampleSVG: createSampleDocSVG({
            headerBg: "#b91c1c",
            badge: "ID",
            title: "UNIQUE IDENTIFICATION AUTHORITY",
            subtitle: "GOVERNMENT OF INDIA - e-Aadhaar",
            fields: [
                { label: "ID Ref", value: "XXXX XXXX XXXX (Masked)" },
                { label: "Name", value: "ANANYA HEGDE" },
                { label: "DOB / Gender", value: "21-03-1995 / Female" },
                { label: "Address", value: "#42, Jayanagar 4th Block, Bengaluru" }
            ],
            footerNote: "UIDAI Digitally Verified Identity"
        })
    },
    {
        id: "pension-services",
        iconBg: "linear-gradient(135deg, #7c3aed, #5b21b6)",
        iconSVG: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
        time: { en: "15 – 30 Working Days", kn: "15 – 30 ಕೆಲಸದ ದಿನಗಳು", hi: "15 – 30 कार्य दिवस" },
        fee: { en: "Free (Direct DBT)", kn: "ಉಚಿತ (ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ)", hi: "निःशुल्क (सीधे बैंक खाते में)" },
        name: { en: "Social Security Pension Services", kn: "ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ ಸೇವೆಗಳು", hi: "सामाजिक सुरक्षा पेंशन सेवाएं" },
        summary: {
            en: "Monthly financial pension under Sandhya Suraksha (Old Age), Widow Pension, and Disability schemes.",
            kn: "ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ (ವೃದ್ಧಾಪ್ಯ), ವಿಧವಾ ವೇತನ ಮತ್ತು ಅಂಗವಿಕಲರ ಮಾಸಿಕ ಪಿಂಚಣಿ ಯೋಜನೆಗಳು.",
            hi: "संध्या सुरक्षा (वृद्धावस्था), विधवा पेंशन और विकलांगता योजनाओं के तहत मासिक पेंशन।"
        },
        eligibility: {
            en: "Senior citizens (60+ years), widows (18+ years), or persons with 40%+ disability belonging to eligible income groups.",
            kn: "60+ ವರ್ಷದ ಹಿರಿಯ ನಾಗರಿಕರು, ವಿಧವೆಯರು ಅಥವಾ 40%+ ಅಂಗವೈಕಲ್ಯ ಹೊಂದಿರುವ ಅರ್ಹ ಫಲಾನುಭವಿಗಳು.",
            hi: "60+ वर्ष के वरिष्ठ नागरिक, विधवाएं (18+ वर्ष), या 40%+ विकलांगता वाले पात्र नागरिक।"
        },
        steps: {
            en: [
                "Ensure your Bank Account is seeded for Direct Benefit Transfer (NPCI DBT enabled).",
                "Apply online via Seva Sindhu (sevasindhu.karnataka.gov.in) or visit Nadakacheri / Grama One.",
                "Select the specific pension scheme (Sandhya Suraksha / Indira Gandhi Old Age / Widow / Disability).",
                "Upload Age Proof, Income Certificate, Bank Passbook, and Death Certificate/UDID Card.",
                "After Revenue Inspector verification, monthly pension is credited directly via DBT."
            ],
            kn: [
                "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರ ವರ್ಗಾವಣೆ (NPCI DBT) ಸಕ್ರಿಯವಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
                "ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್ ಅಥವಾ ಹತ್ತಿರದ ನಾಡಕಚೇರಿ / ಗ್ರಾಮ ಒನ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.",
                "ಸೂಕ್ತ ಪಿಂಚಣಿ ಯೋಜನೆಯನ್ನು (ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ / ವಿಧವಾ / ಅಂಗವಿಕಲ ವೇತನ) ಆಯ್ಕೆಮಾಡಿ.",
                "ವಯಸ್ಸಿನ ಪುರಾವೆ, ಆದಾಯ ಪ್ರಮಾಣ ಪತ್ರ, ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
                "ಪರಿಶೀಲನೆಯ ನಂತರ ಪ್ರತಿ ತಿಂಗಳು ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಹಣ ಜಮೆಯಾಗುತ್ತದೆ."
            ],
            hi: [
                "सुनिश्चित करें कि आपका बैंक खाता DBT (NPCI) के लिए सक्रिय है।",
                "सेवा सिंधु पोर्टल या नजदीकी नादकचेरी / ग्राम वन पर ऑनलाइन आवेदन करें।",
                "संबंधित पेंशन योजना (संध्या सुरक्षा / विधवा / विकलांगता पेंशन) चुनें।",
                "आयु प्रमाण, आय प्रमाण पत्र, बैंक पासबुक और आवश्यक प्रमाण पत्र अपलोड करें।",
                "सत्यापन के बाद मासिक पेंशन सीधे DBT के माध्यम से खाते में जमा की जाती है।"
            ]
        },
        docs: {
            en: ["Identity & Age Proof", "Income Certificate", "DBT-enabled Bank Passbook", "Spouse Death Certificate (Widow) / UDID Card (Disability)"],
            kn: ["ಗುರುತು ಮತ್ತು ವಯಸ್ಸಿನ ಪುರಾವೆ", "ಆದಾಯ ಪ್ರಮಾಣ ಪತ್ರ", "DBT ಸಕ್ರಿಯ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್", "ಪತಿಯ ಮರಣ ಪ್ರಮಾಣ ಪತ್ರ / UDID ಕಾರ್ಡ್"],
            hi: ["पहचान और आयु प्रमाण", "आय प्रमाण पत्र", "DBT सक्रिय बैंक पासबुक", "पति का मृत्यु प्रमाण पत्र / UDID कार्ड"]
        },
        portal: "Nadakacheri / Seva Sindhu (sevasindhu.karnataka.gov.in)",
        sampleCaption: "Sample Directorate of Social Security Pension Sanction Order",
        sampleSVG: createSampleDocSVG({
            headerBg: "#6d28d9",
            badge: "SS",
            title: "SOCIAL SECURITY & PENSIONS, KA",
            subtitle: "PENSION SANCTION ORDER (DBT)",
            fields: [
                { label: "Pension ID", value: "KA-PEN-2026-88412" },
                { label: "Beneficiary", value: "SMT. SAVITRAMMA (Age 65)" },
                { label: "Scheme", value: "Sandhya Suraksha Yojana" },
                { label: "Monthly DBT", value: "₹ 1,200 / Month (DBT Active)" }
            ],
            footerNote: "Sanctioned by Tahsildar / DSSA"
        })
    },
    {
        id: "public-grievance",
        iconBg: "linear-gradient(135deg, #ea580c, #c2410c)",
        iconSVG: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
        time: { en: "7 – 21 Days (SLA Tracked)", kn: "7 – 21 ದಿನಗಳು", hi: "7 – 21 दिन" },
        fee: { en: "Free (Helpline: 1902)", kn: "ಉಚಿತ (ಸಹಾಯವಾಣಿ: 1902)", hi: "निःशुल्क (हेल्पलाइन: 1902)" },
        name: { en: "Public Grievance Redressal", kn: "ಸಾರ್ವಜನಿಕ ಕುಂದುಕೊರತೆ ನಿವಾರಣೆ", hi: "जन शिकायत निवारण" },
        summary: {
            en: "Lodge complaints about delayed services, civic issues, or departments via Janaspandana (1902).",
            kn: "ವಿಳಂಬವಾದ ಸೇವೆಗಳು, ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳು ಅಥವಾ ಇಲಾಖೆಗಳ ವಿರುದ್ಧ ಜನಸ್ಪಂದನ (1902) ಮೂಲಕ ದೂರು ನೀಡಿ.",
            hi: "विलंबित सेवाओं, नागरिक समस्याओं या विभागों के खिलाफ जनस्पंदना (1902) पर शिकायत दर्ज करें।"
        },
        eligibility: {
            en: "Any resident of Karnataka facing delays in government schemes, civic amenities, or public services.",
            kn: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಅಥವಾ ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳಲ್ಲಿ ಸಮಸ್ಯೆ ಎದುರಿಸುತ್ತಿರುವ ಯಾವುದೇ ನಾಗರಿಕರು.",
            hi: "सरकारी योजनाओं या सार्वजनिक सेवाओं में समस्या का सामना कर रहा कर्नाटक का कोई भी नागरिक।"
        },
        steps: {
            en: [
                "Visit Janaspandana iPGRS Portal (ipgrs.karnataka.gov.in) or call toll-free helpline 1902.",
                "Verify your mobile number via OTP and select the concerned Department, District, and Taluk.",
                "Describe the issue clearly and attach supporting photos or pending application numbers.",
                "Note down your Grievance Registration Number to track resolution and submit feedback."
            ],
            kn: [
                "ಜನಸ್ಪಂದನ iPGRS ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಉಚಿತ ಸಹಾಯವಾಣಿ 1902 ಗೆ ಕರೆ ಮಾಡಿ.",
                "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು OTP ನಮೂದಿಸಿ ಸಂಬಂಧಿಸಿದ ಇಲಾಖೆ, ಜಿಲ್ಲೆ ಮತ್ತು ತಾಲೂಕನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
                "ಸಮಸ್ಯೆಯನ್ನು ವಿವರವಾಗಿ ಬರೆದು ಪೂರಕ ದಾಖಲೆ ಅಥವಾ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
                "ದೂರು ನೋಂದಣಿ ಸಂಖ್ಯೆಯನ್ನು ಬಳಸಿ ಪರಿಹಾರದ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ."
            ],
            hi: [
                "जनस्पंदना iPGRS पोर्टल पर जाएं या टोल-फ्री हेल्पलाइन 1902 पर कॉल करें।",
                "मोबाइल नंबर OTP से सत्यापित करें और संबंधित विभाग, जिला और तालुका चुनें।",
                "समस्या का स्पष्ट विवरण लिखें और सहायक फोटो या आवेदन संख्या संलग्न करें।",
                "समाधान की स्थिति ट्रैक करने के लिए शिकायत पंजीकरण संख्या नोट करें।"
            ]
        },
        docs: {
            en: ["Mobile Number", "Pending Application / Sakala Number (if any)", "Supporting Photo / Document (PDF/JPG)"],
            kn: ["ಮೊಬೈಲ್ ಸಂಖ್ಯೆ", "ಬಾಕಿ ಇರುವ ಅರ್ಜಿ / ಸಕಾಲ ಸಂಖ್ಯೆ (ಇದ್ದರೆ)", "ಪೂರಕ ಫೋಟೋ / ದಾಖಲೆ"],
            hi: ["मोबाइल नंबर", "लंबित आवेदन / सकाला संख्या (यदि कोई हो)", "सहायक फोटो / दस्तावेज"]
        },
        portal: "Janaspandana iPGRS (ipgrs.karnataka.gov.in) | Call 1902",
        sampleCaption: "Sample Janaspandana iPGRS Grievance Acknowledgement Receipt",
        sampleSVG: createSampleDocSVG({
            headerBg: "#c2410c",
            badge: "1902",
            title: "JANASPANDANA - iPGRS KARNATAKA",
            subtitle: "PUBLIC GRIEVANCE ACKNOWLEDGEMENT",
            fields: [
                { label: "Grievance ID", value: "IPGRS-2026-094821" },
                { label: "Department", value: "RDPR / Rural Water Supply" },
                { label: "Location", value: "Hassan District, Arkalgud" },
                { label: "Status", value: "Assigned to Nodal Officer (SLA: 15d)" }
            ],
            footerNote: "Integrated Public Grievance Redressal"
        })
    },
    {
        id: "gram-panchayat",
        iconBg: "linear-gradient(135deg, #0d9488, #0f766e)",
        iconSVG: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
        time: { en: "7 – 30 Working Days", kn: "7 – 30 ಕೆಲಸದ ದಿನಗಳು", hi: "7 – 30 कार्य दिवस" },
        fee: { en: "₹25 – ₹100 + Property Tax", kn: "₹25 – ₹100 + ಆಸ್ತಿ ತೆರಿಗೆ", hi: "₹25 – ₹100 + संपत्ति कर" },
        name: { en: "Gram Panchayat Services", kn: "ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಸೇವೆಗಳು", hi: "ग्राम पंचायत सेवाएं" },
        summary: {
            en: "Apply for e-Swathu (Form 9 & 11A), pay property tax, get water connections, and building permits.",
            kn: "ಇ-ಸ್ವತ್ತು (ನಮೂನೆ 9 ಮತ್ತು 11A), ಆಸ್ತಿ ತೆರಿಗೆ ಪಾವತಿ, ನೀರಿನ ಸಂಪರ್ಕ ಮತ್ತು ಕಟ್ಟಡ ಪರವಾನಗಿ.",
            hi: "ई-स्वथु (फॉर्म 9 और 11A), संपत्ति कर भुगतान, पानी कनेक्शन और भवन अनुमति।"
        },
        eligibility: {
            en: "Property owners and residents residing within Gram Panchayat limits in rural Karnataka.",
            kn: "ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ವಾಸಿಸುವ ನಿವಾಸಿಗಳು ಮತ್ತು ಆಸ್ತಿ ಮಾಲೀಕರು.",
            hi: "ग्रामीण कर्नाटक में ग्राम पंचायत सीमा के भीतर रहने वाले संपत्ति मालिक और निवासी।"
        },
        steps: {
            en: [
                "Visit your local Bapuji Seva Kendra (at the Gram Panchayat office) or Panchatantra 2.0 portal.",
                "Select the required service: e-Swathu (Form 9/11A), Property Tax Payment, Water Connection, or Trade License.",
                "Submit Sale Deed / RTC copy, ID proof, GPS-tagged property photo, and latest tax receipt.",
                "Panchayat Development Officer (PDO) conducts spot inspection and approves the digital certificate."
            ],
            kn: [
                "ನಿಮ್ಮ ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯ ಬಾಪೂಜಿ ಸೇವಾ ಕೇಂದ್ರ ಅಥವಾ ಪಂಚತಂತ್ರ 2.0 ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.",
                "ಇ-ಸ್ವತ್ತು (ನಮೂನೆ 9/11A), ಆಸ್ತಿ ತೆರಿಗೆ ಪಾವತಿ ಅಥವಾ ನೀರಿನ ಸಂಪರ್ಕ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
                "ಕ್ರಯ ಪತ್ರ / RTC, ಗುರುತಿನ ಚೀಟಿ, ಆಸ್ತಿಯ GPS ಫೋಟೋ ಮತ್ತು ತೆರಿಗೆ ರಸೀದಿ ಸಲ್ಲಿಸಿ.",
                "PDO ಸ್ಥಳ ಪರಿಶೀಲನೆ ನಡೆಸಿ ಡಿಜಿಟಲ್ ಪ್ರಮಾಣ ಪತ್ರವನ್ನು ಅನುಮೋದಿಸುತ್ತಾರೆ."
            ],
            hi: [
                "अपने स्थानीय बापूजी सेवा केंद्र (ग्राम पंचायत) या पंचतंत्र 2.0 पोर्टल पर जाएं।",
                "ई-स्वथु (फॉर्म 9/11A), संपत्ति कर भुगतान या पानी कनेक्शन सेवा चुनें।",
                "बिक्री विलेख / RTC, पहचान पत्र, संपत्ति की GPS फोटो और कर रसीद जमा करें।",
                "पंचायत विकास अधिकारी (PDO) स्थल निरीक्षण के बाद डिजिटल प्रमाण पत्र जारी करते हैं।"
            ]
        },
        docs: {
            en: ["Registered Sale Deed / RTC", "Identity Proof", "Latest Property Tax Paid Receipt", "Owner & Property Photo"],
            kn: ["ನೋಂದಾಯಿತ ಕ್ರಯ ಪತ್ರ / ಆರ್‌ಟಿಸಿ (RTC)", "ಗುರುತಿನ ಚೀಟಿ", "ಇತ್ತೀಚಿನ ಆಸ್ತಿ ತೆರಿಗೆ ರಸೀದಿ", "ಮಾಲೀಕರು ಮತ್ತು ಆಸ್ತಿಯ ಭಾವಚಿತ್ರ"],
            hi: ["पंजीकृत बिक्री विलेख / आरटीसी", "पहचान पत्र", "नवीनतम संपत्ति कर रसीद", "मालिक और संपत्ति की फोटो"]
        },
        portal: "Panchatantra 2.0 / e-Swathu (eswathu.karnataka.gov.in)",
        sampleCaption: "Sample Gram Panchayat e-Swathu Property Form 9 / 11A",
        sampleSVG: createSampleDocSVG({
            headerBg: "#0f766e",
            badge: "GP",
            title: "RDPR - GRAM PANCHAYAT, KARNATAKA",
            subtitle: "e-SWATHU PROPERTY EXTRACT (FORM-9)",
            fields: [
                { label: "Property ID", value: "150200401900284102" },
                { label: "Owner Name", value: "MANJUNATH GOWDA" },
                { label: "Gram Panchayat", value: "Kanakapura Rural GP" },
                { label: "Tax Status", value: "Paid (2026-27) | Residential" }
            ],
            footerNote: "Digitally Signed by PDO (e-Swathu)"
        })
    },
    {
        id: "bank-form-assistance",
        iconBg: "linear-gradient(135deg, #0284c7, #0369a1)",
        iconSVG: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
        time: { en: "Same Day – 3 Working Days", kn: "ಅದೇ ದಿನ – 3 ಕೆಲಸದ ದಿನಗಳು", hi: "उसी दिन – 3 कार्य दिवस" },
        fee: { en: "Free (Zero-Balance PMJDY)", kn: "ಉಚಿತ (ಶೂನ್ಯ ಬ್ಯಾಲೆನ್ಸ್ ಖಾತೆ)", hi: "निःशुल्क (जीरो-बैलेंस खाता)" },
        name: { en: "Bank Form & DBT Assistance", kn: "ಬ್ಯಾಂಕ್ ಫಾರ್ಮ್ ಮತ್ತು DBT ಸಹಾಯ", hi: "बैंक फॉर्म और DBT सहायता" },
        summary: {
            en: "Help with Jan Dhan account forms, KYC updates, NPCI DBT seeding, and welfare scheme linking.",
            kn: "ಜನ್ ಧನ್ ಖಾತೆ ಫಾರ್ಮ್, KYC ನವೀಕರಣ, NPCI DBT ಲಿಂಕ್ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬ್ಯಾಂಕ್ ಸೇವೆ.",
            hi: "जन धन खाता फॉर्म, KYC अपडेट, NPCI DBT सीडिंग और सरकारी योजनाओं के लिए बैंक सहायता।"
        },
        eligibility: {
            en: "All citizens opening a savings/Jan Dhan account or linking bank accounts for Gruha Lakshmi & pension DBT.",
            kn: "ಉಳಿತಾಯ/ಜನ್ ಧನ್ ಖಾತೆ ತೆರೆಯುವವರು ಅಥವಾ ಗೃಹ ಲಕ್ಷ್ಮಿ/ಪಿಂಚಣಿ DBT ಗಾಗಿ ಬ್ಯಾಂಕ್ ಲಿಂಕ್ ಮಾಡುವವರು.",
            hi: "बचत/जन धन खाता खोलने वाले या गृह लक्ष्मी और पेंशन DBT के लिए बैंक लिंक करने वाले नागरिक।"
        },
        steps: {
            en: [
                "Collect the Account Opening / Re-KYC / NPCI DBT Seeding Consent Form at your bank branch or Grama One.",
                "Fill in your Name, Mobile Number, Account Number, and sign/thumb-impression the DBT consent box.",
                "Attach self-attested copies of your ID proof, PAN Card (or Form 60), and 2 passport photos.",
                "Submit to the Bank Officer / Bank Mitra (BC) and verify active DBT status."
            ],
            kn: [
                "ಬ್ಯಾಂಕ್ ಶಾಖೆ ಅಥವಾ ಗ್ರಾಮ ಒನ್‌ನಲ್ಲಿ ಖಾತೆ ತೆರೆಯುವ / KYC / NPCI DBT ಸೀಡಿಂಗ್ ಫಾರ್ಮ್ ಪಡೆಯಿರಿ.",
                "ಹೆಸರು, ಮೊಬೈಲ್ ಸಂಖ್ಯೆ, ಖಾತೆ ಸಂಖ್ಯೆ ಬರೆದು DBT ಸಮ್ಮತಿ ಪೆಟ್ಟಿಗೆಗೆ ಸಹಿ ಮಾಡಿ.",
                "ಗುರುತಿನ ಚೀಟಿ, ಪ್ಯಾನ್ ಕಾರ್ಡ್ (ಅಥವಾ ಫಾರ್ಮ್ 60) ಮತ್ತು 2 ಫೋಟೋಗಳನ್ನು ಲಗತ್ತಿಸಿ.",
                "ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿಗೆ ಸಲ್ಲಿಸಿ ಮತ್ತು DBT ಸಕ್ರಿಯವಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿ."
            ],
            hi: [
                "बैंक शाखा या ग्राम वन से खाता खोलने / Re-KYC / NPCI DBT सीडिंग फॉर्म प्राप्त करें।",
                "नाम, मोबाइल नंबर, खाता संख्या भरें और DBT सहमति बॉक्स पर हस्ताक्षर करें।",
                "पहचान पत्र, पैन कार्ड (या फॉर्म 60) और 2 पासपोर्ट फोटो संलग्न करें।",
                "बैंक अधिकारी को जमा करें और DBT स्थिति की जांच करें।"
            ]
        },
        docs: {
            en: ["Identity Proof", "PAN Card (or Form 60 if no PAN)", "2 Passport-size Photographs", "Existing Bank Passbook (for KYC / DBT Seeding)"],
            kn: ["ಗುರುತಿನ ಚೀಟಿ", "ಪ್ಯಾನ್ ಕಾರ್ಡ್ (ಪ್ಯಾನ್ ಇಲ್ಲದಿದ್ದರೆ ಫಾರ್ಮ್ 60)", "2 ಪಾಸ್‌ಪೋರ್ಟ್ ಅಳತೆಯ ಭಾವಚಿತ್ರಗಳು", "ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ (KYC / DBT ಲಿಂಕ್‌ಗಾಗಿ)"],
            hi: ["पहचान पत्र", "पैन कार्ड (पैन न होने पर फॉर्म 60)", "2 पासपोर्ट आकार के फोटो", "बैंक पासबुक (KYC / DBT लिंकिंग के लिए)"]
        },
        portal: "Nearest Bank Branch / Bank Mitra / Grama One",
        sampleCaption: "Sample NPCI DBT Seeding & Bank KYC Consent Form",
        sampleSVG: createSampleDocSVG({
            headerBg: "#0369a1",
            badge: "DBT",
            title: "BANK KYC & NPCI DBT SEEDING",
            subtitle: "DIRECT BENEFIT TRANSFER (DBT) FORM",
            fields: [
                { label: "Account No", value: "30948102948 (Savings / PMJDY)" },
                { label: "Account Holder", value: "KAVITHA NAIK" },
                { label: "NPCI Mapper", value: "Active (Linked for Govt DBT)" },
                { label: "KYC Status", value: "Verified via KYC & PAN" }
            ],
            footerNote: "NPCI Payment Bridge Enabled"
        })
    }
];

const API_BASE =
    typeof window.API_BASE === "string"
        ? window.API_BASE
        : (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
            ? ""
            : "https://civix1.onrender.com");

let currentLang = "en";
let recognition = null;
let mediaRecorder = null;
let audioChunks = [];
let recordedAudioUrl = null;
let recordedAudioBlob = null;

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
    populateCategories();
    renderServices(servicesData);
});

// Close modal on Escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeServiceDetails();
    }
});

// 4. Language Switcher
function changeLanguage() {
    currentLang = document.getElementById("languageSelect").value;
    const t = translations[currentLang];

    document.getElementById("siteTitle").textContent = t.siteTitle;
    document.getElementById("siteSubtitle").textContent = t.siteSubtitle;
    document.getElementById("navHome").textContent = t.navHome;
    document.getElementById("navServices").textContent = t.navServices;
    document.getElementById("navComplaint").textContent = t.navComplaint;
    document.getElementById("languageLabel").textContent = t.languageLabel;
    document.getElementById("heroTitle").textContent = t.heroTitle;
    document.getElementById("heroText").textContent = t.heroText;
    document.getElementById("searchTitle").textContent = t.searchTitle;
    document.getElementById("searchInput").placeholder = t.searchPlaceholder;
    document.getElementById("voiceSearchButton").textContent = t.voiceSearchButton;
    document.getElementById("stopVoiceButton").textContent = t.stopVoiceButton;
    document.getElementById("servicesTitle").textContent = t.servicesTitle;
    document.getElementById("complaintTitle").textContent = t.complaintTitle;
    document.getElementById("nameLabel").textContent = t.nameLabel;
    document.getElementById("phoneLabel").textContent = t.phoneLabel;
    document.getElementById("categoryLabel").textContent = t.categoryLabel;
    document.getElementById("descriptionLabel").textContent = t.descriptionLabel;
    document.getElementById("recordTitle").textContent = t.recordTitle;
    document.getElementById("recordHelp").textContent = t.recordHelp;
    document.getElementById("startRecordButton").textContent = t.startRecordButton;
    document.getElementById("stopRecordButton").textContent = t.stopRecordButton;
    document.getElementById("deleteRecordButton").textContent = t.deleteRecordButton;
    document.getElementById("submitButton").textContent = t.submitButton;
    document.getElementById("footerText").textContent = t.footerText;
    document.getElementById("footerNote").textContent = t.footerNote;

    closeServiceDetails();
    populateCategories();
    searchServices();
}

// 5. Populate Complaint Category Dropdown
function populateCategories() {
    const select = document.getElementById("complaintCategory");
    const previousValue = select.value;
    select.innerHTML = `<option value="">${translations[currentLang].selectCategory}</option>`;

    servicesData.forEach(service => {
        const option = document.createElement("option");
        option.value = service.id;
        option.textContent = service.name[currentLang];
        select.appendChild(option);
    });

    select.value = previousValue;
}

// 6. Render 3D Service Cards
function renderServices(list) {
    const serviceList = document.getElementById("serviceList");
    serviceList.innerHTML = "";

    if (list.length === 0) {
        serviceList.innerHTML = "<p>No matching services found.</p>";
        return;
    }

    list.forEach((service, index) => {
        const card = document.createElement("div");
        card.className = "service-card";
        const delay = (index % 4) * 0.35;

        card.innerHTML = `
            <div>
                <div class="icon-3d-banner" style="background: ${service.iconBg}; animation-delay: ${delay}s;">
                    <div class="icon-3d-badge">
                        ${service.iconSVG}
                    </div>
                </div>
                <span class="card-meta-tag">⏱ ${service.time[currentLang]}</span>
                <h3>${service.name[currentLang]}</h3>
                <p>${service.summary[currentLang]}</p>
            </div>
            <button type="button" onclick="showServiceDetails('${service.id}')">
                ${translations[currentLang].viewDetails}
            </button>
        `;
        serviceList.appendChild(card);
    });
}

// 7. Open Interactive Popup Modal with Full Service Guide, Sample & Listen Button
function showServiceDetails(serviceId) {
    const service = servicesData.find(s => s.id === serviceId);
    if (!service) return;

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    const t = translations[currentLang];
    const modal = document.getElementById("serviceModal");
    const detailsBox = document.getElementById("detailsBox");

    const stepsList = service.steps[currentLang].map(step => `<li>${step}</li>`).join("");
    const docsList = service.docs[currentLang].map(doc => `<li>${doc}</li>`).join("");

    detailsBox.innerHTML = `
        <div class="details-header">
            <div style="display:flex; align-items:center; gap:1rem;">
                <div class="icon-3d-badge" style="width:54px; height:54px; background:${service.iconBg}; flex-shrink:0;">
                    ${service.iconSVG}
                </div>
                <div>
                    <h3>${service.name[currentLang]}</h3>
                    <p style="color:#475569; font-size:0.95rem;">${service.summary[currentLang]}</p>
                </div>
            </div>
            <button type="button" class="secondary" onclick="closeServiceDetails()">
                ${t.closeDetails}
            </button>
        </div>

        <div class="audio-toolbar">
            <button type="button" class="success" onclick="speakDetails('${service.id}')">
                ${t.listenDetails}
            </button>
            <button type="button" class="stop" onclick="stopSpeakingDetails()">
                ${t.stopReadingBtn}
            </button>
            <span class="speech-status-badge" id="modalSpeechStatus"></span>
        </div>

        <div class="info-pills">
            <span class="info-pill">⏱ <strong>${t.timeLabel}</strong> ${service.time[currentLang]}</span>
            <span class="info-pill">💰 <strong>${t.feeLabel}</strong> ${service.fee[currentLang]}</span>
            <span class="info-pill">🌐 <strong>${t.portalLabel}</strong> ${service.portal}</span>
        </div>

        <div class="details-grid">
            <div>
                <div class="detail-section">
                    <h4>📌 ${t.eligibilityLabel}</h4>
                    <p>${service.eligibility[currentLang]}</p>
                </div>

                <div class="detail-section">
                    <h4>📝 ${t.stepsLabel}</h4>
                    <ol>${stepsList}</ol>
                </div>

                <div class="detail-section">
                    <h4>📂 ${t.requiredDocs}</h4>
                    <ul>${docsList}</ul>
                </div>
            </div>

            <div class="sample-doc-panel">
                <h4>🖼️ ${t.sampleTitle}</h4>
                <div class="sample-doc-frame">
                    ${service.sampleSVG}
                </div>
                <p class="sample-doc-caption">${service.sampleCaption}</p>
            </div>
        </div>
    `;

    modal.classList.add("active");
    document.body.classList.add("modal-open");
}

function handleBackdropClick(event) {
    if (event.target.id === "serviceModal") {
        closeServiceDetails();
    }
}

function closeServiceDetails() {
    const modal = document.getElementById("serviceModal");
    if (modal) modal.classList.remove("active");
    document.body.classList.remove("modal-open");
    stopSpeakingDetails();
}

// 8. Text-to-Speech Guide Reader inside Modal
function speakDetails(serviceId) {
    const statusEl = document.getElementById("modalSpeechStatus");
    if (!("speechSynthesis" in window)) {
        if (statusEl) statusEl.textContent = "Text-to-speech is not supported in this browser.";
        return;
    }

    window.speechSynthesis.cancel();

    const service = servicesData.find(s => s.id === serviceId);
    if (!service) return;

    const t = translations[currentLang];
    const stepsText = service.steps[currentLang].map((s, i) => `${i + 1}. ${s}`).join(" ");
    const docsText = service.docs[currentLang].join(", ");

    const fullText = `${service.name[currentLang]}. ${service.eligibility[currentLang]} ${t.stepsLabel} ${stepsText} ${t.requiredDocs} ${docsText}. ${t.portalLabel} ${service.portal}.`;

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = currentLang === "kn" ? "kn-IN" : currentLang === "hi" ? "hi-IN" : "en-IN";
    utterance.rate = 0.95;

    utterance.onstart = () => {
        if (statusEl) statusEl.textContent = t.speakingText;
    };

    utterance.onend = () => {
        if (statusEl) statusEl.textContent = "";
    };

    utterance.onerror = () => {
        if (statusEl) statusEl.textContent = "";
    };

    window.speechSynthesis.speak(utterance);
}

function stopSpeakingDetails() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
    const statusEl = document.getElementById("modalSpeechStatus");
    if (statusEl) statusEl.textContent = "";
}

// 9. Search Services Across English, Kannada & Hindi
function searchServices() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();

    const filtered = servicesData.filter(service => {
        const searchableText = [
            service.name.en, service.name.kn, service.name.hi,
            service.summary.en, service.summary.kn, service.summary.hi,
            service.portal
        ].join(" ").toLowerCase();

        return searchableText.includes(query);
    });

    renderServices(filtered);
}

// 10. Voice Search & Stop Voice
function startVoiceSearch() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const statusEl = document.getElementById("voiceStatus");

    if (!SpeechRecognition) {
        statusEl.textContent = "Voice search is not supported in this browser.";
        return;
    }

    recognition = new SpeechRecognition();
    recognition.lang = currentLang === "kn" ? "kn-IN" : currentLang === "hi" ? "hi-IN" : "en-IN";
    recognition.interimResults = false;

    recognition.onstart = () => {
        statusEl.textContent = "Listening... Speak now.";
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        document.getElementById("searchInput").value = transcript;
        statusEl.textContent = `Heard: "${transcript}"`;
        searchServices();
    };

    recognition.onerror = (event) => {
        statusEl.textContent = `Voice error: ${event.error}`;
    };

    recognition.start();
}

function stopVoice() {
    if (recognition) recognition.stop();
    stopSpeakingDetails();
    document.getElementById("voiceStatus").textContent = "Voice stopped.";
}

// 11. Audio Complaint Recording
async function startRecording() {
    const statusEl = document.getElementById("recordingStatus");

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        statusEl.textContent = "Audio recording is not supported in this browser.";
        return;
    }

    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(stream);
        audioChunks = [];

        mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) audioChunks.push(event.data);
        };

        mediaRecorder.onstop = () => {
            recordedAudioBlob = new Blob(audioChunks, { type: "audio/webm" });
            recordedAudioUrl = URL.createObjectURL(recordedAudioBlob);

            const audioPreview = document.getElementById("audioPreview");
            audioPreview.src = recordedAudioUrl;
            audioPreview.style.display = "block";

            document.getElementById("deleteRecordButton").disabled = false;
            statusEl.textContent = "Recording saved. You can preview it below.";
            stream.getTracks().forEach(track => track.stop());
        };

        mediaRecorder.start();
        document.getElementById("startRecordButton").disabled = true;
        document.getElementById("stopRecordButton").disabled = false;
        statusEl.textContent = "Recording in progress...";
    } catch (err) {
        statusEl.textContent = "Microphone access denied or unavailable.";
    }
}

function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
        document.getElementById("startRecordButton").disabled = false;
        document.getElementById("stopRecordButton").disabled = true;
    }
}

function deleteRecording() {
    const audioPreview = document.getElementById("audioPreview");
    if (recordedAudioUrl) {
        URL.revokeObjectURL(recordedAudioUrl);
        recordedAudioUrl = null;
    }
    recordedAudioBlob = null;
    audioPreview.pause();
    audioPreview.removeAttribute("src");
    audioPreview.style.display = "none";

    document.getElementById("deleteRecordButton").disabled = true;
    document.getElementById("recordingStatus").textContent = "Recording deleted.";
}

// 12. Complaint Form Submission (Connected to Render / Node.js Backend)
document.getElementById("complaintForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitBtn = document.getElementById("submitButton");
    const resultDiv = document.getElementById("result");

    const name = document.getElementById("personName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const categorySelect = document.getElementById("complaintCategory");
    const categoryId = categorySelect.value;
    const categoryText = categorySelect.options[categorySelect.selectedIndex].text;
    const description = document.getElementById("complaintDescription").value.trim();

    const formData = new FormData();
    formData.append("fullName", name);
    formData.append("mobileNumber", phone);
    formData.append("categoryId", categoryId);
    formData.append("categoryName", categoryText);
    formData.append("description", description);
    formData.append("language", currentLang);

    if (recordedAudioBlob) {
        formData.append("audioRecording", recordedAudioBlob, "voice-complaint.webm");
    }

    submitBtn.disabled = true;
    submitBtn.textContent = translations[currentLang].submittingText;

    try {
        const response = await fetch(`${API_BASE}/api/complaints`, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Submission failed");
        }

        const audioLinkHtml = data.audioUrl
            ? `<p>Audio File: <a href="${API_BASE}${data.audioUrl}" target="_blank" rel="noopener">Listen Recording</a></p>`
            : "";

        resultDiv.className = "result-success";
        resultDiv.innerHTML = `
            <p><strong>${data.message}</strong></p>
            <p>Reference ID: <strong>${data.referenceId}</strong></p>
            <p>Applicant: ${name} (${phone}) | Category: ${categoryText}</p>
            <p>Voice Attachment: ${data.hasAudio ? "Saved in Database" : "None"}</p>
            ${audioLinkHtml}
        `;

        this.reset();
        deleteRecording();
        document.getElementById("recordingStatus").textContent = "";
    } catch (error) {
        resultDiv.className = "result-error";
        resultDiv.innerHTML = `<p><strong>Error:</strong> ${error.message}</p>`;
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = translations[currentLang].submitButton;
    }
});
