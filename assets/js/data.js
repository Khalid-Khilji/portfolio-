/* ============================================================
   CONTENT DATA — projects and bookshelf.
   Images are picked up automatically by folder, no edits needed:
     assets/images/projects/<id>/cover.png   -> thumbnail on the project card
     assets/images/projects/<id>/1.png, 2.png, 3.png ... -> gallery inside the project popup
   (png, jpg or webp all work)
   Phase 2: fill `repo` and `demo` for each project.
   ============================================================ */

window.CAT_ICONS = {
  web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 4 6 4 9s-1.5 6.5-4 9c-2.5-2.5-4-6-4-9s1.5-6.5 4-9Z"/></svg>',
  iot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="8" y="8" width="8" height="8" rx="1"/><path d="M8 3v3M16 3v3M8 18v3M16 18v3M3 8h3M3 16h3M18 8h3M18 16h3"/></svg>',
  data: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="5" y1="21" x2="5" y2="11"/><line x1="12" y1="21" x2="12" y2="6"/><line x1="19" y1="21" x2="19" y2="14"/></svg>'
};
window.CAT_LABEL = { web: 'Web Development', iot: 'IoT', data: 'Data Analytics' };

window.PROJECTS = [
  {
    id: 'fileflow', category: 'web', name: 'File Flow',
    tagline: 'A secure, real-time file & text-sharing platform for zero-knowledge collaboration.',
    description: 'Private-room based sharing where every room gets its own AES-256-CBC encryption key. Built with a clean UI and full host-side controls, for both casual and tightly controlled sharing sessions.',
    stack: { Frontend: 'HTML, CSS, JavaScript', Backend: 'Python (FastAPI)', Database: 'PostgreSQL (ORM), MongoDB (ORM)', Storage: 'Cloudinary / Google Drive', Security: 'AES-256-CBC encryption', Tools: 'Git, GitHub' },
    features: ['Private rooms, each with a unique AES-256-CBC encryption key', 'Real-time in-room chat with a smooth UI', 'Room customization: change username, remove/block guests, restrict joining, custom room code', 'Auto-delete of files and text when a room closes', 'Shared text downloadable as a file', 'Light/Dark mode'],
    tags: ['FastAPI', 'AES-256', 'PostgreSQL', 'MongoDB', 'JavaScript'],
    metrics: [{ v: 'AES-256', l: 'Per-room encryption' }, { v: 'Auto-delete', l: 'On room close' }],
    repo: 'https://github.com/zaid9866/fileflow',   // Phase 2
    demo: ''    // Phase 2 (live link)
  },
  {
    id: 'noblenews', category: 'web', name: 'The Noble News',
    tagline: 'A multilingual news portal aggregating real-time localized feeds.',
    description: 'Fetches live news via NewsAPI across categories, countries, and three Indian languages, with saving, commenting, and social sharing built in.',
    stack: { Frontend: 'HTML, CSS, JavaScript', API: 'NewsAPI' },
    features: ['News by category, country, and specific date', 'Hindi, English & Marathi language support', 'Save news with date & history', 'Share to WhatsApp, Facebook, Twitter + copy link', 'Like/dislike on comments', 'Night mode, fully responsive'],
    tags: ['HTML/CSS/JS', 'NewsAPI', '3 languages'],
    metrics: [{ v: '3', l: 'Languages' }, { v: 'Live', l: 'NewsAPI feeds' }],
    repo: 'https://github.com/Khalid-Khilji/The-Noble-News', demo: ''
  },
  {
    id: 'digidukaan', category: 'web', name: 'DigiDukaan',
    tagline: 'A multi-tenant e-commerce marketplace for local business onboarding.',
    description: "Lets sellers manage stores, delivery zones, and pricing while buyers browse, wishlist, and check out securely — built for India's local commerce.",
    stack: { Frontend: 'React.js, Tailwind CSS', Backend: 'Node.js, Express.js', Database: 'MongoDB', Cloud: 'Cloudinary' },
    features: ['Seller store registration & delivery-area setup', 'Product management, including resale of second-hand items', 'Buyer-seller messaging', 'Secure payments & commission handling', 'Delivery tracking and seller ratings', 'Wishlist, cart, and order tracking for buyers'],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind'],
    metrics: [{ v: 'Multi-tenant', l: 'Seller stores' }, { v: 'MERN', l: 'Stack' }],
    repo: 'https://github.com/izhar-khan-03/DigiDukaan', demo: ''
  },
  {
    id: 'scrapify', category: 'web', name: 'Scrapify',
    tagline: 'A circular marketplace for certified refurbished furniture and home appliances.',
    description: "Replaces informal scrap dismantling with structured doorstep intake, a 30-point lab certification, AI-assisted valuation and a 3-day home test-drive return guarantee. Sellers get an instant payout; buyers get audited products they can try at home before keeping. Built as a team hackathon project and deployed end to end: frontend on Vercel, API on Render, database on MongoDB Atlas.",
    stack: { Frontend: 'React 19, Vite, Framer Motion, PWA', Backend: 'Node.js, Express (REST API)', Database: 'MongoDB Atlas (Mongoose)', Auth: 'JWT, admin role enforcement', Payments: 'Razorpay (UPI / Card / COD)', AI: 'Commercial valuation engine', Hosting: 'Vercel, Render' },
    features: ['Doorstep sell flow: photo intake from multiple angles, lab diagnostics and payout release', 'AI valuation studio that appraises an item and recommends a commercial decision', '30-point technician audit report shown on every product page', '3-day home test-drive: customers activate a return from their dashboard', 'Admin control tower with telemetry, audit tools and one-click publishing to the live catalogue', 'Installable PWA with app-style mobile navigation'],
    tags: ['React 19', 'Node.js', 'MongoDB', 'Razorpay', 'PWA'],
    featured: true,
    metrics: [{ v: '30-point', l: 'Lab certification' }, { v: '3-day', l: 'Return guarantee' }, { v: '11-stage', l: 'E2E test suite' }],
    repo: 'https://github.com/ABIZER-web/scrapify', demo: 'https://scrapify-refurbished-store.vercel.app', demoLabel: 'Live demo'
  },
  {
    id: 'attendx', category: 'web', name: 'AttendX',
    tagline: 'Classroom facial-recognition attendance with parallel multi-face detection.',
    description: 'Captures a single classroom photo and identifies multiple students at once using SCRFD + ArcFace, marking attendance in roughly 15–20 seconds at ~85% accuracy — instead of processing students one by one.',
    stack: { Frontend: 'React + Vite', Backend: 'FastAPI', ML: 'SCRFD, ArcFace, Cosine Similarity', Database: 'MongoDB Atlas', Cloud: 'ImageKit', Auth: 'JWT' },
    features: ['One-click classroom attendance session', 'Parallel multi-face recognition from a single photo', 'Context-aware timetable detection', 'Manual override & recognition verification', 'Separate Admin, Faculty, and Student modules', 'Subject-wise attendance percentage tracking'],
    tags: ['React', 'FastAPI', 'ArcFace', 'MongoDB', 'JWT'],
    metrics: [{ v: '~85%', l: 'Recognition accuracy' }, { v: '15–20s', l: 'Per class session' }, { v: '3', l: 'User roles' }],
    repo: 'https://github.com/Khalid-Khilji/attendx', demo: ''
  },
  {
    id: 'scamcheck', category: 'web', name: 'ScamCheck',
    tagline: 'AI-based scam & fraud message detection for English, Hindi, Marathi and Hinglish.',
    description: 'Paste an SMS, WhatsApp or email text (or drop in a screenshot) and get a Scam / Suspicious / Safe verdict with a confidence score, the suspicious words and URLs, a scam category and what to do next. Built with Zaid Kotimbire for the ITL701 Data Science Lab: seven models were trained and compared, only the explainable ones could be picked as the final model, and the whole system was designed to store no message text. The selected Linear SVM scores an F1 of 0.926 on unseen English test messages.',
    stack: { Frontend: 'React (Vite), in-browser OCR', Backend: 'Python, Flask API', ML: 'TF-IDF + Naive Bayes / Logistic Regression / Linear SVM / Random Forest; Bagging, AdaBoost, LightGBM compared', Database: 'SQLite', Privacy: 'Anonymised, opt-in feedback; history stays in the browser' },
    features: ['Verdict (Scam / Suspicious / Safe) with confidence; below 60% it says "verify manually"', 'Highlights suspicious and urgent words, extracts URLs, names the scam category and lists steps to take', 'Screenshot upload with OCR running in the browser (English, Hindi, Marathi), image never leaves the device', 'Admin panel: feedback stats, training-data upload, retrain with safe model swap and rollback', 'Model page with overfitting check, learning curve, bagging/boosting comparison and known limits', 'Duplicate-grouped train/test split so near-identical messages never sit on both sides'],
    tags: ['React', 'Flask', 'NLP', 'TF-IDF', 'SQLite'],
    featured: true,
    metrics: [{ v: '7', l: 'Models compared' }, { v: '3 + Hinglish', l: 'Languages' }, { v: '0', l: 'Message texts stored' }],
    repo: 'https://github.com/Khalid-Khilji/ScamCheck', demo: ''
  },
  {
    id: 'srlms', category: 'iot', name: 'SRLMS',
    tagline: 'RFID & QR-powered anti-theft linen tracking for Indian Railways.',
    description: 'Digitizes the full linen lifecycle — from depot tagging to passenger binding to smart exit-gate theft detection — replacing manual paper manifests with real-time tracking and governance.',
    stack: { Hardware: 'Mifare 1K RFID tags, dual-frequency RFID gate sensors', Identification: 'QR-coded sealed kits', Platform: 'Passenger self-service portal, central command dashboard' },
    features: ['10-digit LID burned to RFID tags, bundled into 4-item sealed kits', 'QR-based binding of linen to passenger PNR & berth in seconds', 'Passenger self-service tracking, hygiene info & 1-tap return handover', 'Real-time anti-theft exit-gate alarms on unreturned items', 'Central command dashboard with audit trails, blacklists & recovery penalties'],
    tags: ['RFID', 'QR', 'Dashboard'],
    metrics: [{ v: 'RFID + QR', l: 'Dual identification' }, { v: 'Real-time', l: 'Exit-gate alarms' }],
    repo: 'https://github.com/ABIZER-web/SRLMS', demo: ''
  },
  {
    id: 'coldguard', category: 'iot', name: 'ColdGuard V1',
    tagline: 'Smart cold-chain delivery box with anti-tamper security.',
    description: 'An ESP32-based delivery box that tracks temperature, humidity, and GPS location in transit, with a 2-factor QR + PIN chain-of-custody lock and offline data buffering for dead zones.',
    stack: { Hardware: 'ESP32, DHT22, NEO-6M GPS', Sync: 'Local Express backend + ThingSpeak cloud', Access: 'Reed switch + QR seal + 4-digit PIN' },
    features: ['Real-time temperature & humidity telemetry (DHT22)', 'Live GPS geo-tracking (NEO-6M)', '2-factor QR seal + PIN lock with 3-strike lockout', 'Offline buffer for 60 data points during connectivity loss', 'Dual cloud & local sync for redundant logging', 'Mobile camera scanner for dispatchers, no app install needed'],
    tags: ['ESP32', 'DHT22', 'GPS', 'ThingSpeak'],
    metrics: [{ v: '60', l: 'Readings buffered offline' }, { v: '2-factor', l: 'QR + PIN lock' }, { v: '3-strike', l: 'PIN lockout' }],
    repo: 'https://github.com/ABIZER-web/ColdGuard', demo: ''
  },
  {
    id: 'retail-dashboard', category: 'data', name: 'Retail Sales Analytics Dashboard',
    tagline: 'Sales & customer insights across 9,800+ retail transactions.',
    description: 'An end-to-end sales dashboard — cleaned and structured in Excel, visualized in Power BI, then extended with Python for statistical depth beyond the charts.',
    stack: { Cleaning: 'Excel', Dashboard: 'Power BI, DAX measures', Analysis: 'Python (Pandas, Matplotlib)' },
    features: ['West & East identified as core revenue regions (0.71M / 0.67M)', 'Consumer segment driving 1.15M in sales — more than Corporate & Home Office combined', '46.91% YoY sales growth, with seasonal peaks in Sept & Nov–Dec', 'Standard Class shipping linked to the longest average delivery time', 'Python correlation study: delivery time has ~no effect on order value', 'Top-10 customers identified, contributing 6.8% of total revenue'],
    tags: ['Excel', 'Power BI', 'DAX', 'Python'],
    metrics: [{ v: '9,800+', l: 'Transactions analysed' }, { v: '46.91%', l: 'YoY sales growth' }, { v: '1.15M', l: 'Consumer segment sales' }, { v: '6.8%', l: 'Revenue from top-10 customers' }],
    repo: 'https://github.com/Khalid-Khilji/Retail-Sales-Analytics-Dashboard', demo: ''
  },
  {
    id: 'hr-dashboard', category: 'data', name: 'HR Attrition Analysis Dashboard',
    tagline: 'Uncovering why 1 in 6 employees leave, from 1,470 employee records.',
    description: 'Moves past a single attrition percentage to identify specifically who is leaving and why. The IBM HR Analytics dataset (1,470 employees, 39 columns) was audited in Excel, explored in Power BI with custom DAX measures, and validated statistically in Python. Attrition is not spread evenly: it concentrates in specific roles, in overtime workers, in frequent travellers, and in young, early-tenure employees.',
    stack: { Cleaning: 'Excel', Dashboard: 'Power BI, custom DAX measures', Analysis: 'Python (Pandas, Matplotlib)', Dataset: 'IBM HR Analytics (Kaggle)' },
    features: ['Sales Representatives found leaving at 39.8% — the sharpest single-role signal', 'Overtime tied to a nearly 3x attrition gap (30.5% vs 10.4%)', 'Frequent travellers leave at 3x the rate of non-travellers (24.9% vs 8.0%)', 'Single employees leave at ~2x the rate of married employees (25.5% vs 12.5%)', 'Leavers earn ~30% less and have ~4 fewer years of experience than stayers', 'Python correlation study validating income, tenure & age as protective factors'],
    tags: ['Excel', 'Power BI', 'DAX', 'Python'],
    featured: true,
    metrics: [{ v: '1,470', l: 'Employee records' }, { v: '16.12%', l: 'Overall attrition' }, { v: '39.8%', l: 'Sales Rep attrition' }, { v: '3×', l: 'Overtime attrition gap' }],
    takeaway: 'Recommended actions: review the Sales Representative role specifically, address overtime head-on, re-examine travel expectations, and invest in the first two years through onboarding, mentoring and a visible early-salary path.',
    repo: 'https://github.com/Khalid-Khilji/HR-Attrition-analysis-dashboard',
    demo: '', demoLabel: 'View dashboard'   // Phase 2: dashboard PDF / live link
  }
];

/* Bookshelf (About section). Leave empty to hide it; add your own when ready, e.g.
   { title: 'Book title', author: 'Author', status: 'reading' }   // status: 'reading' | 'finished' */
window.BOOKS = [];
