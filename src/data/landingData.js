export const SAMPLE_STUDENTS = [
  {
    id: 'DPS-2026-0142',
    name: 'Aarav Sharma',
    hindiName: 'आरव शर्मा',
    classSection: 'Class X - A',
    rollNo: '14',
    bloodGroup: 'B+',
    dob: '12 Aug 2011',
    fatherName: 'Rajesh Sharma',
    phone: '+91 98110 45210',
    photoFile: 'DPS-2026-0142.jpg',
    avatarBg: 'from-blue-500 to-indigo-600',
    initials: 'AS',
  },
  {
    id: 'DPS-2026-0143',
    name: 'Priya Deshmukh',
    hindiName: 'प्रिया देशमुख',
    classSection: 'Class X - A',
    rollNo: '15',
    bloodGroup: 'O+',
    dob: '03 Nov 2011',
    fatherName: 'Sunil Deshmukh',
    phone: '+91 98230 77412',
    photoFile: 'dps-2026-0143.JPG',
    avatarBg: 'from-emerald-500 to-teal-600',
    initials: 'PD',
  },
  {
    id: 'DPS-2026-0144',
    name: 'Mohammed Zaid Khan',
    hindiName: 'मोहम्मद ज़ैद खान',
    classSection: 'Class X - B',
    rollNo: '22',
    bloodGroup: 'A+',
    dob: '19 Jan 2011',
    fatherName: 'Imran Khan',
    phone: '+91 99104 33821',
    photoFile: 'DPS-2026-0144.png',
    avatarBg: 'from-indigo-500 to-violet-600',
    initials: 'MZ',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Load Card Design',
    subtitle: 'Front/Back JPG or PNG + optional Principal Signature',
    badge: '300 DPI Canvas',
    detail: 'Import your CorelDRAW, Photoshop, or Canva templates in seconds. Snap fields to center with pixel precision.',
  },
  {
    step: '02',
    title: 'Upload Excel / CSV',
    subtitle: 'With 1-click Sample Excel & auto column mapping',
    badge: '.xlsx / .csv',
    detail: 'Drop any school or corporate spreadsheet. UTF-8 Hindi, Marathi, and English names load cleanly.',
  },
  {
    step: '03',
    title: 'Select Photos Folder',
    subtitle: 'Instant case-insensitive matching + Missing Photos alert',
    badge: 'Auto Face-Crop',
    detail: 'Matches ROLL_NO.jpg even if uppercase/lowercase differs. Flags missing photos before you print.',
  },
  {
    step: '04',
    title: 'Generate 300 DPI Print PDF',
    subtitle: 'Imposed sheets with crop marks — auto-opens output folder',
    badge: 'Press-Ready PDF',
    detail: 'Exports 12×18, 13×19, A4, A3, or 10-Card PVC Tray sheets at 1,000+ cards in minutes.',
  },
];

export const SHEET_PRESETS = [
  { id: '12x18', label: '12×18"', cols: 5, rows: 5, cardsPerSheet: 25, desc: 'Digital Press Standard' },
  { id: '13x19', label: '13×19"', cols: 5, rows: 6, cardsPerSheet: 30, desc: 'A3+ Production Sheet' },
  { id: 'A4', label: 'A4', cols: 2, rows: 5, cardsPerSheet: 10, desc: 'Office Laser / Inkjet' },
  { id: 'A3', label: 'A3', cols: 4, rows: 5, cardsPerSheet: 20, desc: 'Wide Format Print' },
  { id: 'PVC', label: 'PVC Tray', cols: 2, rows: 5, cardsPerSheet: 10, desc: 'Epson L805 / L8050 Tray' },
];

export const UI_LANGUAGES = {
  en: {
    label: 'English',
    generateBtn: 'Generate 300 DPI PDF',
    matchedText: '1,000 Photos Matched',
    missingText: '0 Missing',
    statusText: 'Ready for Press Output',
  },
  hi_en: {
    label: 'Hinglish',
    generateBtn: '300 DPI PDF Banayein',
    matchedText: '1,000 Photos Match Ho Gayi',
    missingText: '0 Missing',
    statusText: 'Print Ke Liye Ready',
  },
  hi: {
    label: 'हिन्दी',
    generateBtn: '300 DPI PDF बनाएं',
    matchedText: '1,000 फ़ोटो मिलान पूर्ण',
    missingText: '0 अनुपस्थित',
    statusText: 'प्रिंट के लिए तैयार',
  },
};

export const PRICING_PLANS = [
  {
    name: '1 Year License',
    duration: '12 Months',
    price: '₹2,000',
    perMonth: '₹167 / month',
    description: 'Ideal for seasonal school orders and growing photo studios.',
    popular: false,
    cta: 'Get 1-Year License',
    features: [
      'Unlimited ID cards & 300 DPI PDF sheets',
      'All sheet presets (12×18, 13×19, A4, A3, PVC Tray)',
      'Auto Face-Crop + EXIF rotation',
      'Dynamic QR & Code128 Barcodes',
      'Hindi & Windows Fonts + Auto-Fit Text',
      '7-day offline grace period',
      '1 Windows PC hardware-locked activation',
    ],
  },
  {
    name: '2 Years License',
    duration: '24 Months',
    price: '₹5,000',
    perMonth: 'Priority Press Pack',
    description: 'Best for busy digital printing presses handling multiple schools & corporates.',
    popular: true,
    cta: 'Choose 2-Year Pro',
    features: [
      'Everything in 1 Year License',
      'Priority WhatsApp & remote setup support',
      'Free major feature & preset updates for 2 years',
      '2-step safe PC transfer & deactivation',
      '2-side duplex mirroring & vector crop marks',
      'Principal signature white-bg remover',
      'Save & reload unlimited .bulkid projects',
    ],
  },
  {
    name: 'Lifetime License',
    duration: 'One-Time Payment',
    price: '₹10,000',
    perMonth: 'Zero renewals ever',
    description: 'Pay once, own BulkID Pro permanently for your print shop or institution.',
    popular: false,
    cta: 'Buy Lifetime License',
    features: [
      'Permanent offline license — no recurring fees',
      'All future BulkID Pro updates included',
      'Priority WhatsApp onboarding & template help',
      '2-step safe account deactivation for PC upgrades',
      'English / Hinglish / हिन्दी operator UI',
      '100% local processing — zero cloud dependency',
      'Dedicated press workflow optimization',
    ],
  },
];

export const TECH_SPECS = [
  { label: 'Target OS', value: 'Windows 10 / 11 (x64)' },
  { label: 'Installer', value: 'BulkID_Pro_Setup.exe (~95 MB)' },
  { label: 'Processing', value: '100% Local Offline Engine' },
  { label: 'UI & Canvas', value: 'Electron + Konva Stage' },
  { label: 'Image Pipeline', value: 'sharp (EXIF + Auto-Crop)' },
  { label: 'PDF & Print', value: 'pdf-lib (Vector 300 DPI)' },
  { label: 'Data & Codes', value: 'xlsx, qrcode, bwip-js (Code128)' },
  { label: 'Project Format', value: '.bulkid (Portable Save/Load)' },
];

export const FAQS = [
  {
    q: 'Does BulkID Pro support Hindi fonts like Kruti Dev, Mangal, and Nirmala UI?',
    a: 'Yes! BulkID Pro natively reads all Windows-installed fonts including Mangal, Nirmala UI, Kokila, and legacy Kruti Dev (010/016) fonts. Plus, Auto-Fit Text automatically shrinks long student or employee names so nothing ever overflows the card boundary.',
  },
  {
    q: 'Can I use BulkID Pro completely offline without internet?',
    a: '100% yes. All image cropping, QR/barcode generation, Excel parsing, and 300 DPI PDF imposition happen locally on your Windows PC. Once activated, BulkID Pro works completely offline with a built-in 7-day offline grace period between fast license syncs.',
  },
  {
    q: 'How does 2-side duplex printing and PVC Tray imposition work?',
    a: 'In the Print Export panel, toggle Duplex Mode to automatically mirror the back side of every card so front and back align edge-to-edge when flipped on a digital press (12×18, 13×19, A3, A4). For Epson L805/L8050 PVC card printers, simply select the 10-Card PVC Tray preset.',
  },
  {
    q: 'What happens if I format my Windows PC or upgrade to a new shop computer?',
    a: 'BulkID Pro uses hardware-locked licensing with a built-in 2-step safe account deactivation right inside the app. Deactivate your current PC in seconds, install BulkID_Pro_Setup.exe on your new Windows machine, and reactivate immediately.',
  },
  {
    q: 'What is included in the Free Sales Demo?',
    a: 'You can download and test every feature of BulkID Pro—including the Card Studio, Excel import, Auto Face-Crop, QR/Barcodes, and 300 DPI PDF export—for up to 10 cards per batch with a demo watermark before purchasing a license.',
  },
];
