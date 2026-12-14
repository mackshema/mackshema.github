/*
 * Journey timeline: one entry per moment, in date order.
 * To add a new moment, copy an entry and edit it. Fields:
 *   date   – text shown on the card        year – used by the year rail
 *   cat    – category chip                  pose – character pose for the hologram pod
 *   media  – { photos: [...] } or { scene: 'name' } (see SCENES in journey.js)
 *   logo   – optional logo image            links – optional [{ label, url }]
 *   photos: { src, alt, tall?: show whole image, focus?: crop focus e.g. '70% center' }
 * Grouped card: kind: 'group' + items: [{ date, title, line, photo? | icon?, link? }]
 *   scene: { name, pose? } plays a small animated scene under the text (desktop)
 *   icons: bug | siren | kanban | pin | seats | receipt | grad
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
    scene: { name: 'pipeline', pose: 'thinking', steps: ['Joined · 2023', 'Semester 7 · now', 'Graduate · 2027'], badge: 'B.E. CSE · CYBERSECURITY' },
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
    id: 'hackathons', kind: 'group',
    date: '2024 → Jul 2026', year: 2024, cat: 'Hackathons & Events', pose: 'presenting',
    title: 'The Hackathon Trail',
    org: 'From running a debug contest to national hackathons',
    points: [
      'Four events, four very different problems: debugging, disaster safety, debt collection and civic complaints.',
    ],
    tech: ['Event Lead', 'Rapid MVPs', 'AI', 'Full-Stack'],
    scene: { name: 'idea', pose: 'thinking' },
    items: [
      { date: '2024', title: "TechXplosion'24", line: 'Event coordinator for the code-debugging contest at the college tech fest.', icon: 'bug', logo: 'assets/img/logos/srm-mcet.webp' },
      { date: 'Sep 2024', title: 'Smart India Hackathon 2024', line: 'Team PHOENIX6: a one-tap panic app that sends GPS alerts by SMS and email to family, police and rescue.', icon: 'siren', logo: 'assets/img/logos/sih.webp' },
      { date: 'Jan 2026', title: 'Authenticity Hackathon', line: 'AI-assisted debt-collection platform for the FedEx problem statement, replacing Excel and email follow-ups.', icon: 'kanban' },
      { date: 'Jul 4, 2026', title: 'Civic Connect / JanVaani', line: 'Report civic issues by text, voice or photo in any language; Gemini triages them onto a GIS map.', icon: 'pin', logo: 'assets/img/logos/janvaani.webp' },
    ],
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
    scene: { name: 'cert', pose: 'celebrating', title: 'Cyber Security with Ethical Hacking', sub: 'Rinex × IIT Bhubaneswar E-Cell · ID CS24-RNI0-7112' },
    media: { scene: 'wifi' },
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
    scene: { name: 'console', pose: 'coding', lines: ['$ sqlmap -u /login --batch', '[+] injection blocked, input sanitised', '$ xsstrike -u /search?q=', '[+] payload escaped, XSS fixed', '$ lynis audit system', '[+] hardening index 82 ✓'] },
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
    scene: { name: 'pipeline', pose: 'presenting', steps: ['Client idea', 'AI + software build', 'Shipped & in use'], badge: 'DASHRUDRA · HOW WE WORK' },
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
    id: 'real-software', kind: 'group',
    date: 'Oct 2025 → Sep 2026', year: 2025, cat: 'Software in Real Use', pose: 'thinking',
    title: 'Software People Use',
    org: 'Built for my college and for a paying client',
    points: [
      'Three tools that left my laptop and went to work.',
    ],
    tech: ['React', 'TypeScript', 'FastAPI', 'MySQL', 'Capacitor'],
    scene: { name: 'receipt', pose: 'celebrating' },
    items: [
      { date: 'Oct 2025', title: 'SRM Exam Hall Planner', line: 'Hall allotment, seating, bench layouts and faculty duties. Produced the real hall plan for the 30 Oct 2025 exams.', icon: 'seats', logo: 'assets/img/logos/srm-mcet.webp', link: 'https://github.com/mackshema/SRM_hallplaner' },
      { date: 'Apr – May 2026', title: 'DashRudra Billing System', line: 'Billing and tax-invoice software delivered to a client, as a web app and an Android app.', icon: 'receipt', logo: 'assets/img/logos/dashrudra.svg', link: 'https://github.com/mackshema/client_1_billing_system' },
      { date: 'Sep 2026', title: 'Semester Results ERP', line: 'Results module for SRM MCET: Anna University R2021 and R2025, live SGPA/CGPA.', icon: 'grad', logo: 'assets/img/logos/srm-mcet.webp' },
    ],
  },
  {
    id: 'ai-lab', kind: 'group',
    date: 'Feb → Aug 2026', year: 2026, cat: 'Build Lab · AI & Vision', pose: 'techstack',
    title: 'AI & Vision Build Lab',
    org: 'Side projects, from water tanks to skeletons',
    points: [
      'Edge AI, time-series forecasting and real-time pose tracking.',
    ],
    tech: ['PyTorch', 'ONNX', 'TensorFlow', 'MediaPipe', 'ESP32', 'MQTT'],
    scene: { name: 'air', pose: 'techstack' },
    media: { photos: [{ src: 'assets/img/journey/airguard-loss.webp', alt: 'AirGuard training and validation loss curves' }] },
    items: [
      { date: 'Feb 2026', title: 'Bio Contamination Detector', line: 'An ESP32-CAM inside water tanks spots larvae, frogs and algae: ResNet18 on ONNX with MQTT alerts.', photo: 'assets/img/journey/biocontam-detect-1.webp', link: 'https://github.com/mackshema/pest_detection-in-water' },
      { date: 'Apr 2026', title: 'AirGuard', line: 'A Bi-LSTM with attention forecasts PM2.5 and AQI hours ahead from IoT, satellite and weather data.', photo: 'assets/img/journey/airguard-loss.webp', link: 'https://github.com/mackshema/pollution_prediction' },
      { date: 'Aug 2026', title: 'OsteoVision', line: 'A real-time ~90-bone skeleton drawn over your body from MediaPipe pose, with an X-ray view.', photo: 'assets/img/journey/osteovision-xray.webp', link: 'https://github.com/mackshema/skeleton_project' },
    ],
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
    scene: { name: 'teams', pose: 'presenting', badge: 'DEPLOYTHON 2026', teams: ['Team Alpha', 'Team Nova', 'Team Byte'] },
    media: {
      photos: [
        { src: 'assets/img/journey/deploython-mentoring.webp', alt: 'Mentoring a team during Deploython' },
        { src: 'assets/img/journey/deploython-lab.webp', alt: 'Overseeing teams in the lab', tall: true },
      ],
    },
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
    scene: { name: 'pipeline', pose: 'coding', steps: ['Purchase request', 'Admin approves', 'PO raised'], badge: 'EVERY DAY AT THE MILL' },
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
    scene: { name: 'pipeline', pose: 'cool', steps: ['Springer decision', 'Mill Mate on app stores', 'Graduate · Jun 2027'], badge: 'ROAD AHEAD' },
    media: { scene: 'next' },
  },
];
