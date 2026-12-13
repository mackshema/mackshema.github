/*
 * Journey timeline: one entry per moment, in date order.
 * To add a new moment, copy an entry and edit it. Fields:
 *   date   – text shown on the card        year – used by the year rail
 *   cat    – category chip                  pose – character pose for the hologram pod
 *   media  – { photos: [...] } or { scene: 'name' } (see SCENES in journey.js)
 *   logo   – optional logo image            links – optional [{ label, url }]
 *   photos: { src, alt, tall?: show whole image, focus?: crop focus e.g. '70% center' }
 * Poses: coding | presenting | thinking | celebrating | cool | techstack
 */
window.JOURNEY = [
  {
    id: 'day-one',
    date: '2023', year: 2023, cat: 'Education', pose: 'presenting',
    title: 'Day 1 at SRM MCET',
    org: 'SRM Madurai College for Engineering and Technology',
    points: [
      'Started B.E. Computer Science with a Cybersecurity specialization.',
      'Current CGPA 7.39 · graduating June 2027.',
    ],
    tech: [],
    media: { scene: 'campus' },
  },
  {
    id: 'genesis',
    date: 'Jan – Mar 2024', year: 2024, cat: 'First AI Build', pose: 'coding',
    title: 'Genesis: First Computer-Vision Models',
    org: 'Self-driven exploration',
    points: [
      'Built real-time object, age and gender detection on a USB camera with YOLOv8 and OpenCV DNN.',
      'Trained my first voice + image pipeline, adding speech input with Tamil translation.',
      'This experiment grew into SentinelWatch and my research paper.',
    ],
    tech: ['Python', 'YOLOv8', 'OpenCV', 'CNN'],
    media: {
      photos: [
        { src: 'assets/img/journey/genesis-age-gender.webp', alt: 'Live object, age and gender detection on a webcam feed' },
        { src: 'assets/img/journey/genesis-voice-tamil.webp', alt: 'Object detection with voice input and Tamil translation' },
      ],
    },
    links: [{ label: 'GitHub', url: 'https://github.com/mackshema/Real-Time-People-and-Age-Detection-System-' }],
  },
  {
    id: 'techxplosion',
    date: '2024', year: 2024, cat: 'Event Lead', pose: 'coding',
    title: "TechXplosion'24",
    org: 'Event Coordinator · SRM MCET',
    points: [
      'Coordinated the code-debugging competition at the college tech fest.',
      'Set the bug-hunt rounds and kept the contest running end to end.',
    ],
    tech: ['Event Management', 'Debugging'],
    media: { scene: 'debug' },
  },
  {
    id: 'rinex',
    date: 'Jul – Sep 2024', year: 2024, cat: 'Internship', pose: 'coding',
    title: 'Cybersecurity Intern',
    org: 'Rinex Technology × Hipla, IIT Bhubaneswar E-Cell',
    points: [
      'Cyber Security with Ethical Hacking programme.',
      'Network penetration testing, Wi-Fi ethical hacking and vulnerability exploitation.',
      'Certificate ID: CS24-RNI0-7112.',
    ],
    tech: ['Pentesting', 'Wi-Fi Security', 'Kali Linux'],
    media: { scene: 'wifi' },
  },
  {
    id: 'sih-2024',
    date: 'Sep 2024', year: 2024, cat: 'Hackathon', pose: 'thinking',
    title: 'Smart India Hackathon 2024',
    org: 'Team PHOENIX6 · Disaster Management theme',
    points: [
      'Pitched a personal-safety app: one panic button sends SMS and email alerts with exact GPS to family, police and rescue teams.',
      'Planned AI that maps risk zones from past disaster data, plus an AI bot for survival guidance.',
    ],
    tech: ['Mobile App', 'GPS', 'Twilio', 'AI'],
    media: { scene: 'idea' },
  },
  {
    id: 'hdlc',
    date: 'Jun – Jul 2025', year: 2025, cat: 'Internship', pose: 'coding',
    title: 'Cybersecurity Intern',
    org: 'HDLC Technologies',
    points: [
      'Network security assessments and ethical hacking.',
      'XSS and SQL-injection testing on web applications.',
      'Hardened Linux systems.',
    ],
    tech: ['Network Security', 'XSS', 'SQLi', 'Linux'],
    media: { scene: 'shield' },
  },
  {
    id: 'dashrudra',
    date: 'Jul 2025', year: 2025, cat: 'Founder', pose: 'cool',
    title: 'Founded DashRudra Consultancy',
    org: 'AI & software solutions studio',
    points: [
      'Started a studio that builds AI and automation software for schools, colleges and businesses.',
      'Products so far: a client billing system and Mill Mate, an industrial procurement app (both further down this timeline).',
    ],
    tech: ['Consulting', 'AI Solutions', 'Full-Stack'],
    media: { scene: 'founder' },
    links: [{ label: 'Website', url: 'https://dashrudra-website-neon.vercel.app' }],
  },
  {
    id: 'aixcyber',
    date: 'Jul 2025', year: 2025, cat: 'Founder', pose: 'presenting',
    title: 'AI × Cyber Security Community',
    org: 'Student-led community · Madurai chapter',
    points: [
      'Peer-learning community for AI and cybersecurity: sessions, doubt clearing and hackathon teams.',
      '7,500+ Instagram reach, 1,200+ views per video. Members from our department, other departments, and colleges such as Sethu Institute of Technology and Shri Eshwar College.',
      'Designed a 30-day AI Engineering + DSA cohort: transformers, RAG, agents, MCP and LangGraph on alternate days with arrays to dynamic programming, ending with "Build an AI Agent".',
    ],
    tech: ['Community', 'Teaching', 'AI', 'DSA'],
    media: { scene: 'community' },
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/aixcyber.community/' },
      { label: 'Website code', url: 'https://github.com/mackshema/Community_website' },
    ],
  },
  {
    id: 'sentinelwatch',
    date: '2025 → Jan 2026', year: 2025, cat: 'Research + Product', pose: 'coding',
    title: 'SentinelWatch & Springer Research Paper',
    org: 'Springer Nature Computer Science · reviews completed, final decision pending',
    points: [
      'Paper: "Explainable Deep Spatiotemporal Learning Framework for Real-Time Loitering-Based Street Crime Detection in Low-Light and Dense Urban Environments".',
      'SentinelWatch: AI surveillance platform that detects weapons, fire and violence on live CCTV feeds.',
      'Real-time dashboard and instant Telegram alerts with snapshots.',
    ],
    tech: ['YOLO', 'PyTorch', 'OpenCV', 'Node.js', 'Socket.IO', 'MongoDB', 'React'],
    media: {
      photos: [
        { src: 'assets/img/journey/sentinel-dashboard.webp', alt: 'SentinelWatch command dashboard with a live gun detection' },
        { src: 'assets/img/journey/sentinel-bot-gun.webp', alt: 'Telegram alert: critical gun detected', tall: true },
        { src: 'assets/img/journey/sentinel-alerts.webp', alt: 'SentinelWatch alerts list' },
        { src: 'assets/img/journey/sentinel-bot-fire.webp', alt: 'Telegram alert: critical fire detected', tall: true },
      ],
      helper: 'paper',
    },
    links: [{ label: 'GitHub', url: 'https://github.com/mackshema/sentinel-watch' }],
  },
  {
    id: 'hall-planner',
    date: 'Oct 2025', year: 2025, cat: 'Project · In Use', pose: 'thinking',
    title: 'SRM Exam Hall Planner',
    org: 'Used for real exam seating at SRM MCET',
    points: [
      'Automates exam hall allotment, seating plans, bench layouts and faculty duty allocation.',
      'Generated the consolidated hall plan for the 30 Oct 2025 exams.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind'],
    media: { scene: 'hall' },
    links: [{ label: 'GitHub', url: 'https://github.com/mackshema/SRM_hallplaner' }],
  },
  {
    id: 'authenticity',
    date: 'Jan 2026', year: 2026, cat: 'Hackathon', pose: 'presenting',
    title: 'Authenticity Hackathon',
    org: 'Debt-collection management platform (FedEx problem statement)',
    points: [
      'Built an AI-assisted MVP that replaces Excel and email follow-ups for overdue accounts.',
      'Automatic case assignment, collector performance tracking and analytics.',
    ],
    tech: ['Full-Stack', 'AI', 'Analytics'],
    media: { scene: 'kanban' },
  },
  {
    id: 'biocontam',
    date: 'Feb 2026', year: 2026, cat: 'Edge AI', pose: 'techstack',
    title: 'Bio Contamination Detector',
    org: 'AI inside the water tank',
    points: [
      'ESP32-CAM watches the inside of water tanks for larvae, frogs, insects and algae.',
      'ResNet18 classifier exported to ONNX, plus a classical-CV turbidity index.',
      'FastAPI edge gateway with temporal confirmation and MQTT alerts.',
    ],
    tech: ['ESP32-CAM', 'PyTorch', 'ONNX', 'FastAPI', 'MQTT'],
    media: {
      photos: [
        { src: 'assets/img/journey/biocontam-detect-1.webp', alt: 'Water Tank AI flagging contamination' },
        { src: 'assets/img/journey/biocontam-detect-2.webp', alt: 'Water Tank AI detecting a stem borer' },
        { src: 'assets/img/journey/biocontam-frog.webp', alt: 'Frog detection while training the model' },
      ],
    },
    links: [{ label: 'GitHub', url: 'https://github.com/mackshema/pest_detection-in-water' }],
  },
  {
    id: 'deploython',
    date: 'Mar 2026', year: 2026, cat: 'Event Lead', pose: 'presenting',
    title: 'Deploython Hackathon',
    org: 'Event Coordinator · AI × Cyber Security Community',
    points: [
      'Organised and ran the hackathon under our community.',
      'Mentored teams in the lab while they built and deployed.',
    ],
    tech: ['Hackathon', 'Mentoring'],
    media: {
      photos: [
        { src: 'assets/img/journey/deploython-mentoring.webp', alt: 'Mentoring a team during Deploython' },
        { src: 'assets/img/journey/deploython-lab.webp', alt: 'Overseeing teams in the lab', tall: true },
      ],
    },
  },
  {
    id: 'airguard',
    date: 'Apr 2026', year: 2026, cat: 'Deep Learning', pose: 'thinking',
    title: 'AirGuard: Pollution Prediction',
    org: 'Forecast pollution before it arrives',
    points: [
      'Fuses IoT sensors (MQTT), Sentinel-5P satellite data, ERA5 wind history and live Open-Meteo weather.',
      'Bi-LSTM with attention forecasts PM2.5 and AQI spread hours ahead.',
    ],
    tech: ['TensorFlow', 'Bi-LSTM', 'IoT', 'Pandas'],
    media: {
      photos: [{ src: 'assets/img/journey/airguard-loss.webp', alt: 'AirGuard training and validation loss curves' }],
      scene: 'air',
    },
    links: [{ label: 'GitHub', url: 'https://github.com/mackshema/pollution_prediction' }],
  },
  {
    id: 'billing',
    date: 'Apr – May 2026', year: 2026, cat: 'DashRudra Product', pose: 'celebrating',
    title: 'DashRudra Billing System',
    org: 'Delivered to a client',
    points: [
      'Billing and tax-invoice software for a real business, shipped as a web app and an Android app.',
    ],
    tech: ['React', 'Capacitor', 'Android', 'PWA'],
    logo: 'assets/img/logos/dashrudra.webp',
    media: { scene: 'receipt' },
    links: [{ label: 'GitHub', url: 'https://github.com/mackshema/client_1_billing_system' }],
  },
  {
    id: 'mack-cs',
    date: 'May 2026', year: 2026, cat: 'Security Research', pose: 'cool',
    title: 'Independent Security Research',
    org: 'MACK_CS_01 – 03',
    points: [
      'Web VAPT with OWASP ZAP, Nmap and SSL Labs: found CSP, CORS and HSTS gaps.',
      'Phishing analysis: headers, WHOIS and URL reputation, graded by severity.',
      'API security against the OWASP API Top 10: IDOR/BOLA and weak rate limits.',
    ],
    tech: ['OWASP ZAP', 'Nmap', 'Postman', 'OWASP Top 10'],
    media: { scene: 'terminal' },
    links: [
      { label: 'CS_01', url: 'https://github.com/mackshema/MACK_CS_01' },
      { label: 'CS_02', url: 'https://github.com/mackshema/MACK_CS_02' },
      { label: 'CS_03', url: 'https://github.com/mackshema/MACK_CS_03' },
    ],
  },
  {
    id: 'millmate',
    date: 'Jun 2026 → now', year: 2026, cat: 'DashRudra Product', pose: 'celebrating',
    title: 'Mill Mate: Industrial Procurement App',
    org: 'In daily use at Alagiri Duplex',
    points: [
      'Alagiri Duplex is a paper mill in Thoothukudi, Tamil Nadu, and Mill Mate runs its day-to-day purchasing.',
      'Web plus Android and iOS apps, backend live on AWS.',
    ],
    tech: ['React', 'Express', 'SQLite', 'Capacitor', 'AWS'],
    media: { scene: 'orders' },
  },
  {
    id: 'velai-express',
    date: 'Jun 15 – Sep 15, 2026', year: 2026, cat: 'Internship', pose: 'coding',
    title: 'AI Developer Intern → Velai Express',
    org: 'DCI (Dot Com Infoway)',
    points: [
      'Built Velai Express, an AI HR recruitment platform.',
      'Resume parsing and semantic candidate matching with OpenAI and FAISS.',
      'Aria HR copilot chat, interview scheduling with real meeting links, LinkedIn automation and a job-matcher AI.',
    ],
    tech: ['FastAPI', 'OpenAI', 'FAISS', 'PostgreSQL', 'Celery', 'Docker', 'AWS S3'],
    logo: 'assets/img/logos/dci.webp',
    media: {
      photos: [
        { src: 'assets/img/journey/dci-coding-2.webp', alt: 'Building Velai Express at the DCI office', focus: '72% center' },
        { src: 'assets/img/journey/dci-coding-1.webp', alt: 'Working on the HR management dashboard', tall: true },
      ],
    },
  },
  {
    id: 'janvaani',
    date: 'Jul 4, 2026', year: 2026, cat: 'Hackathon Build', pose: 'presenting',
    title: 'Civic Connect / JanVaani',
    org: 'AI-powered multilingual civic complaint platform',
    points: [
      'Citizens report issues by text, voice or photo, in their own language.',
      'Gemini handles transcription, translation, severity and classification.',
      'GIS complaint map and an officials\' dashboard, shipped as a PWA.',
    ],
    tech: ['React', 'TypeScript', 'Gemini', 'Leaflet', 'PWA'],
    media: { scene: 'civic' },
  },
  {
    id: 'niral',
    date: 'Aug 6, 2026', year: 2026, cat: 'State Hackathon', pose: 'presenting',
    title: 'Niral Thiruvizha 2026: Shuddhikaar',
    org: 'TNSDC, Govt. of Tamil Nadu × Anna University',
    points: [
      'IoT smart public-toilet sanitation system with three ESP32 modules: seat-film dispenser, automatic floor sanitising and jet flush.',
      'Live Wi-Fi dashboards, PIR occupancy sensing, panic button and accessibility features.',
      'Presented to the jury at Anna University Regional Campus, Madurai.',
    ],
    tech: ['ESP32', 'IoT', 'Sensors', 'Dashboard'],
    media: {
      photos: [
        { src: 'assets/img/journey/niral-presenting.webp', alt: 'Presenting Shuddhikaar at Anna University Regional Campus, Madurai' },
        { src: 'assets/img/journey/shuddhikaar-build-2.webp', alt: 'Soldering the Shuddhikaar hardware' },
        { src: 'assets/img/journey/shuddhikaar-build-1.webp', alt: 'Wiring the ESP32 modules' },
      ],
    },
    links: [
      { label: 'Dashboard', url: 'https://github.com/mackshema/niral_project_dashboard' },
      { label: 'Website', url: 'https://github.com/mackshema/Shuddhikaar_web' },
    ],
  },
  {
    id: 'osteovision',
    date: 'Aug 2026', year: 2026, cat: 'Computer Vision', pose: 'techstack',
    title: 'OsteoVision',
    org: 'Real-time anatomical skeleton overlay',
    points: [
      'MediaPipe pose landmarks drive a ~90-bone anatomical skeleton, smoothed with a One-Euro filter.',
      'X-ray view, bone labels in English and Latin, freeze-and-inspect mode. An educational AR tool, not a medical device.',
    ],
    tech: ['MediaPipe', 'OpenCV', 'Python', 'Cairo'],
    media: { photos: [{ src: 'assets/img/journey/osteovision-xray.webp', alt: 'OsteoVision X-ray mode skeleton overlay' }] },
    links: [{ label: 'GitHub', url: 'https://github.com/mackshema/skeleton_project' }],
  },
  {
    id: 'amazon-ml',
    date: 'Sep 2026', year: 2026, cat: 'National Challenge', pose: 'celebrating',
    title: 'Amazon ML Challenge 2026',
    org: 'Team Hare · with Dhanuja KSE (team lead)',
    points: [
      'Ranked 300 out of 5,000+ participants.',
      'Business entity resolution: matching the same business across messy multi-source records.',
      'Multi-key inverted-index blocking with a learned re-ranker (95.4% pair recall at 50 candidates).',
      'Two-stage LightGBM with competitor, word-alignment and house-number-typo features.',
      'Leaderboard F0.5 rose from 0.941 to 0.959 (validation 0.971).',
    ],
    tech: ['LightGBM', 'XGBoost', 'TF-IDF', 'Python'],
    media: { scene: 'leaderboard' },
  },
  {
    id: 'erp',
    date: 'Sep 2026', year: 2026, cat: 'College Software', pose: 'thinking',
    title: 'SRM MCET Semester Results ERP',
    org: 'Results module for the college',
    points: [
      'Supports Anna University R2021 and R2025 curricula.',
      'Faculty-scoped grading with live SGPA/CGPA calculation.',
    ],
    tech: ['FastAPI', 'SQLAlchemy', 'MySQL'],
    media: { scene: 'erp' },
  },
  {
    id: 'sarvagyan',
    date: 'Oct – Nov 2026', year: 2026, cat: 'AI Challenge', pose: 'presenting',
    title: 'Sarvagyan: Speak. Understand. Connect.',
    org: 'Gnani AI Internship Challenge · with Dhanuja',
    points: [
      'Real-time translated phone calls for India: each person speaks their own language and hears the other in theirs, with live subtitles.',
      'Gnani speech-to-text → translation → Gnani text-to-speech, in an Android app.',
      'Launched in Nov 2026 with a launch video and poster.',
    ],
    tech: ['Speech AI', 'Android', 'Translation'],
    media: { photos: [{ src: 'assets/img/journey/sarvagyan-poster.webp', alt: 'Sarvagyan launch poster with Siva Sanjay and Dhanuja', tall: true }] },
  },
  {
    id: 'mack-core',
    date: 'Nov 2026 → now', year: 2026, cat: 'My Own AI', pose: 'techstack',
    title: 'MACK CORE: Offline AI on a Pendrive',
    org: 'My personal AI that fits in a pocket',
    points: [
      'Plug the 64 GB stick into a computer, double-click once, and a local LLM (Qwen 4B via Ollama) runs fully offline.',
      'Encrypted vault (Argon2id + AES-GCM), permission levels, and voice unlock by spoken phrase and voiceprint.',
      'Offline voice calls, a task planner, and phone access over Wi-Fi with PIN approval.',
    ],
    tech: ['Ollama', 'Node.js', 'Whisper', 'Encryption', 'Offline AI'],
    media: { scene: 'usb' },
  },
  {
    id: 'next',
    date: 'Next', year: 2027, cat: 'Up Next', pose: 'celebrating',
    title: 'What’s Next',
    org: 'The journey continues',
    points: [
      'Springer final decision expected within 1–2 months.',
      'Mill Mate on the app stores · MACK CORE v2.',
      'Graduating June 2027, open to AI / ML and security roles.',
    ],
    tech: [],
    media: { scene: 'next' },
  },
];
