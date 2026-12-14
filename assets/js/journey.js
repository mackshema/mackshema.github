/*
 * Journey timeline, animated scenes, hologram pod and tech orbit.
 * Data lives in journey-data.js (window.JOURNEY).
 * Pinned zoom-through runs with GSAP ScrollTrigger on wide screens;
 * small screens and reduced-motion users get a simple stacked list.
 */
(function () {
  'use strict';

  const DATA = window.JOURNEY || [];
  const POSE = (p) => `assets/img/character/mack-${p}.webp`;
  // absolute URL: these are used inside CSS custom properties, which would
  // otherwise resolve relative to the stylesheet (assets/css/) instead of the page
  const TECH = (s) => new URL(`assets/img/tech/${s}.svg`, document.baseURI).href;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');

  /* ------------------------------------------------------------------
   * Animated scenes: hologram illustrations for moments without photos.
   * Each returns inner HTML; the character pose is added automatically.
   * ------------------------------------------------------------------ */
  const BUG = '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="13" rx="6" ry="7.5" fill="#f87171"/><circle cx="12" cy="5.5" r="3" fill="#fca5a5"/><path d="M6 10 2 8M6 14H2M6 18l-4 2M18 10l4-2M18 14h4M18 18l4 2" stroke="#fca5a5" stroke-width="1.6" stroke-linecap="round"/><path d="M12 7v13" stroke="#7f1d1d" stroke-width="1.2"/></svg>';

  const SCENES = {
    campus: () => `
      <div class="sc-sun"></div>
      <svg class="sc-campus" viewBox="0 0 300 170" aria-hidden="true">
        <defs><linearGradient id="bld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient></defs>
        <rect x="40" y="60" width="220" height="100" rx="4" fill="url(#bld)" opacity=".9"/>
        <polygon points="30,62 150,18 270,62" fill="#93c5fd"/>
        ${range(7, (i) => `<rect x="${58 + i * 28}" y="78" width="12" height="70" rx="2" fill="#dbeafe" opacity=".85"/>`)}
        <rect x="132" y="112" width="36" height="48" rx="18" fill="#0b1120"/>
        <line x1="150" y1="18" x2="150" y2="-8" stroke="#e2e8f0" stroke-width="2"/>
        <g class="flag"><rect x="150" y="-8" width="26" height="15" fill="#f97316"/><rect x="150" y="-3" width="26" height="5" fill="#fff"/><rect x="150" y="2" width="26" height="5" fill="#16a34a"/></g>
        <text x="150" y="54" text-anchor="middle" font-family="Syne, sans-serif" font-weight="800" font-size="13" fill="#0b1120">SRM MCET</text>
      </svg>
      ${range(12, (i) => `<span class="sc-confetti" style="--i:${i}"></span>`)}
      <div class="sc-badge">DAY 1 · B.E. CSE (Cyber)</div>`,

    debug: () => `
      <div class="sc-panel sc-window"><div class="bar"><i></i><i></i><i></i></div>
        ${range(7, () => '<div class="sc-line"></div>')}
      </div>
      ${[0, 1, 2].map((i) => `<div class="sc-bug" style="left:${12 + i * 6}%;top:${34 + i * 13}%;animation-delay:${i * 1.5}s">${BUG}</div>`).join('')}
      <div class="sc-badge">TECHXPLOSION'24 · DEBUG CONTEST</div>
      <div class="sc-score">⚡ bugs squashed, contest live</div>`,

    wifi: () => `
      <div class="sc-wifi"><span></span><span></span><span></span></div>
      <div class="sc-lock"><div class="shackle"></div><div class="body"></div></div>
      <div class="sc-panel sc-term"><div>$ nmap -sV target-lab</div><div>$ scanning wireless network…</div><div>[+] weak config found</div><div>[✓] report filed, patched</div></div>
      <div class="sc-badge">ETHICAL HACKING LAB</div>`,

    idea: () => `
      <svg class="sc-bulb" viewBox="0 0 64 80" aria-hidden="true"><path d="M32 4a22 22 0 0 0-13 40c3 2.4 5 6 5 10h16c0-4 2-7.6 5-10A22 22 0 0 0 32 4z" fill="#fde047"/><rect x="23" y="58" width="18" height="6" rx="2" fill="#94a3b8"/><rect x="25" y="66" width="14" height="6" rx="2" fill="#64748b"/><path d="M26 40l6-12 6 12" stroke="#ca8a04" stroke-width="2.5" fill="none"/></svg>
      <div class="sc-phone"><div class="sc-sos">SOS</div></div>
      <div class="sc-pin"></div>
      <div class="sc-msg">📍 GPS sent to rescue team</div>
      <div class="sc-badge">SIH 2024 · TEAM PHOENIX6</div>`,

    shield: () => `
      <svg class="sc-shield" viewBox="0 0 100 120" aria-hidden="true"><defs><linearGradient id="shg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient></defs><path d="M50 4 92 20v34c0 28-18 50-42 62C26 104 8 82 8 54V20z" fill="url(#shg)"/><path d="M30 60l14 14 28-30" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <div class="sc-scan"></div>
      <div class="sc-toast" style="--i:0">✓ XSS payload blocked</div>
      <div class="sc-toast" style="--i:1">✓ SQL injection patched</div>
      <div class="sc-toast" style="--i:2">✓ Linux server hardened</div>
      <div class="sc-badge">HDLC · SECURITY TESTING</div>`,

    founder: () => `
      <div class="sc-emblem"><div class="ring"></div><div class="ring"></div><img src="assets/img/logos/dashrudra.svg" alt=""></div>
      ${[[18, 18], [52, 14], [12, 70], [55, 72]].map(([l, t], i) => `<span class="sc-spark" style="left:${l}%;top:${t}%;animation-delay:${i * 0.5}s"></span>`).join('')}
      <div class="sc-badge" style="left:auto;right:6%">FOUNDER</div>`,

    community: () => `
      <div class="sc-panel sc-counter"><b data-count="7500">0</b><small>INSTAGRAM REACH</small></div>
      <div class="sc-cal-label">30-day cohort · <em>AI</em> / <em>DSA</em></div>
      <div class="sc-panel sc-cal">${range(30, (i) => `<i style="--d:${i}"></i>`)}</div>
      ${range(5, (i) => `<span class="sc-heart" style="--i:${i}">♥</span>`)}
      <div class="sc-badge" style="left:auto;right:6%">@aixcyber.community</div>`,

    paper: () => `
      ${range(4, (i) => `<span class="sc-sheet" style="--i:${i}"></span>`)}
      <span class="sc-sweat"></span>
      <div class="sc-status">✍️ Writing the paper · Springer review ✓</div>`,

    hall: () => `
      <div class="sc-panel sc-hall">${range(30, (i) => `<i style="--d:${i}"></i>`)}</div>
      <div class="sc-hall-label"><span style="--c:#60a5fa">CSE</span><span style="--c:#f472b6">ECE</span><span style="--c:#34d399">MECH</span></div>
      <div class="sc-badge">HALL A-101 · AUTO-ALLOTTED</div>`,

    kanban: () => `
      <div class="sc-panel sc-kanban"><div class="sc-col">Overdue</div><div class="sc-col">Assigned</div><div class="sc-col">Recovered</div></div>
      ${range(3, (i) => `<span class="sc-case" style="--i:${i}"></span>`)}
      <div class="sc-badge">AUTHENTICITY HACKATHON</div>`,

    receipt: () => `
      <div class="sc-panel sc-printer"></div>
      <div class="sc-receipt"><b>TAX INVOICE</b><p><span>Item ×2</span><span>₹ 1,200</span></p><p><span>Item ×1</span><span>₹ 850</span></p><p><span>GST</span><span>₹ 369</span></p><p class="tot"><span>TOTAL</span><span>₹ 2,419</span></p></div>
      <div class="sc-badge" style="left:auto;right:6%;top:auto;bottom:6%">SHIPPED · WEB + ANDROID</div>`,

    terminal: () => `
      <div class="sc-panel sc-console">
        <div style="--i:0">$ zap-baseline.py -t https://my-app</div>
        <div style="--i:1" class="md">[MED] Content-Security-Policy missing</div>
        <div style="--i:2" class="md">[MED] CORS allows any origin</div>
        <div style="--i:3" class="lo">[LOW] HSTS header absent</div>
        <div style="--i:4">$ postman run owasp-api-top10</div>
        <div style="--i:5" class="hi">[HIGH] IDOR on /users/{id}</div>
        <div style="--i:6" class="md">[MED] no rate limit on /login</div>
      </div>
      <div class="sc-badge" style="left:auto;right:6%">VAPT REPORT</div>`,

    orders: () => `
      <div class="sc-panel sc-mobile"><img src="assets/img/logos/millmate.webp" alt="">
        ${['Request #1021', 'Request #1022', 'Request #1023', 'Request #1024'].map((t, i) => `<div class="sc-order"><span>${t}</span><span class="sc-chip" style="--i:${i}"></span></div>`).join('')}
      </div>
      <div class="sc-badge" style="left:auto;right:6%">LIVE AT THE MILL</div>`,

    civic: () => `
      <img class="sc-logo-float" src="assets/img/logos/janvaani.webp" alt="">
      ${[['சாலையில் பள்ளம்', 34, 18], ['सड़क पर गड्ढा', 40, 34], ['Pothole on 4th St.', 30, 50]].map(([t, l, tp], i) => `<div class="sc-bubble" style="--i:${i};left:${l}%;top:${tp}%">${t}</div>`).join('')}
      <div class="sc-panel sc-mapcard">${[['#f87171', 30, 40], ['#fbbf24', 60, 25], ['#4ade80', 45, 65]].map(([c, l, t], i) => `<span class="pin" style="--i:${i};background:${c};left:${l}%;top:${t}%"></span>`).join('')}</div>`,

    leaderboard: () => `
      <div class="sc-panel sc-chart">
        ${[['V2', 0.941], ['V5', 0.946], ['V6', 0.952], ['V7', 0.954], ['V13', 0.959]].map(([v, s], i, a) => `<div class="sc-bar${i === a.length - 1 ? ' best' : ''}" style="--i:${i};--h:${Math.round((s - 0.93) * 2600)}%"><b>${s.toFixed(3)}</b><small>${v}</small></div>`).join('')}
      </div>
      <div class="sc-badge">RANK 300 / 5,000+ · TEAM HARE</div>`,

    erp: () => `
      <div class="sc-panel sc-report">
        ${['Student 01', 'Student 02', 'Student 03', 'Student 04'].map((s, i) => `<p><span>${s}</span><b style="--i:${i}">graded ✓</b></p>`).join('')}
        <p class="gpa"><span>SGPA</span><span>auto-calculated ✓</span></p>
      </div>
      <div class="sc-badge" style="left:auto;right:6%">R2021 · R2025</div>`,

    usb: () => `
      <div class="sc-offline"><span>● OFFLINE</span><span>🔒 ENCRYPTED</span></div>
      <div class="sc-laptop"><div class="screen">
        <div class="sc-chat me" style="--i:0">Hey MACK, plan my day</div>
        <div class="sc-chat ai" style="--i:1">On it! 3 tasks, 1 reminder ✓</div>
        <div class="sc-chat ai" style="--i:2">Running 100% on this pendrive</div>
      </div><div class="base"></div></div>
      <div class="sc-usb"></div>`,

    air: (e) => `
      ${range(6, (i) => `<span class="sc-wind" style="--i:${i}"></span>`)}
      <div class="sc-aqi">AQI forecast · next 6h</div>
      ${e.media && e.media.photos ? `<figure class="sc-panel sc-chartimg"><img src="${e.media.photos[0].src}" alt="${esc(e.media.photos[0].alt)}" loading="lazy"></figure>` : ''}`,

    /* ---- small scenes for the empty space under a card's text (desktop) ---- */
    // steps light up one after another while a glowing dot travels along the track
    pipeline: (e) => `
      <div class="sc-pipe">
        <div class="sc-pipe-track"><i class="sc-pipe-run"></i></div>
        ${e.scene.steps.map((st, k) => `<div class="sc-step" style="--k:${k}"><b>${k + 1}</b><span>${esc(st)}</span></div>`).join('')}
      </div>
      ${e.scene.badge ? `<div class="sc-badge">${esc(e.scene.badge)}</div>` : ''}`,

    // commands type themselves out in a terminal
    console: (e) => `
      <div class="sc-panel sc-term">
        <div class="bar"><i></i><i></i><i></i></div>
        ${e.scene.lines.map((l, i) => `<div class="${/^\[\+\]|✓/.test(l) ? 'ok' : ''}" style="--i:${i}">${esc(l)}</div>`).join('')}
      </div>`,

    // a certificate slides up and gets stamped
    cert: (e) => `
      <div class="sc-cert">
        <small>CERTIFICATE OF COMPLETION</small>
        <b>${esc(e.scene.title)}</b>
        <span>${esc(e.scene.sub)}</span>
        <i class="sc-seal">✓</i>
      </div>`,

    // hackathon teams racing to deploy
    teams: (e) => `
      <div class="sc-panel sc-teams">
        <div class="sc-teams-head"><span>● LIVE</span>${esc(e.scene.badge)}</div>
        ${e.scene.teams.map((t, k) => `<p style="--k:${k}"><span>${esc(t)}</span><i><b></b></i><em>Deployed ✓</em></p>`).join('')}
      </div>`,

    next: () => `
      <div class="sc-big">2027</div>
      <div class="sc-rocket" aria-hidden="true">🚀</div>
      ${[[20, 30], [45, 60], [60, 20], [35, 80]].map(([l, t], i) => `<span class="sc-spark" style="left:${l}%;top:${t}%;animation-delay:${i * 0.4}s"></span>`).join('')}`,
  };

  function sceneHTML(name, entry, pose, extraClass = '') {
    const build = SCENES[name];
    if (!build) return '';
    return `<div class="scene scene--${name} ${extraClass}" aria-hidden="true"><div class="scene-grid"></div>${build(entry)}<img class="scene-char" src="${POSE(pose)}" alt="" loading="lazy"></div>`;
  }

  /* ------------------------------------------------------------------
   * Grouped cards: several smaller builds as a stack of tiles
   * ------------------------------------------------------------------ */
  const ICONS = {
    bug: '<path d="M8 9a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0z"/><path d="M12 9v9M4 11h4M16 11h4M5 17l3-1M19 17l-3-1M9 4.5l1.5 2M15 4.5l-1.5 2"/>',
    siren: '<path d="M7 18v-6a5 5 0 0 1 10 0v6"/><path d="M5 18h14v3H5zM12 3v2M4.5 6.5 6 8M19.5 6.5 18 8M10 13a2 2 0 0 1 2-2"/>',
    kanban: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16M5 8h2M11 8h2M11 11h2M17 8h2M17 11h2M17 14h2"/>',
    pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    seats: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h2M11 8h2M15 8h2M7 12h2M11 12h2M15 12h2M7 16h2M11 16h2M15 16h2"/>',
    receipt: '<path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    grad: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
  };

  function tilesHTML(e) {
    return `<div class="jr-tiles">${e.items.map((it, k) => `
      <div class="jr-tile" style="--t:${k}">
        <div class="jr-tile-thumb${it.logo ? ' is-logo' : ''}">${it.logo
          ? `<img src="${it.logo}" alt="${esc(it.title)} logo" loading="lazy" decoding="async">`
          : it.photo
          ? `<img src="${it.photo}" alt="" loading="lazy" decoding="async">`
          : `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[it.icon] || ICONS.bug}</svg>`}</div>
        <div class="jr-tile-text">
          <span class="jr-tile-date">${esc(it.date)}</span>
          <h4>${esc(it.title)}</h4>
          <p>${esc(it.line)}</p>
          ${it.link ? `<a href="${it.link}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}
        </div>
      </div>`).join('')}</div>`;
  }

  /* ------------------------------------------------------------------ */
  function mediaHTML(e) {
    const m = e.media || {};
    let inner = '';
    if (e.kind === 'group') return `<div class="jr-media">${tilesHTML(e)}</div>`;
    if (m.scene) {
      inner = sceneHTML(m.scene, e, e.pose);
    } else if (m.photos && m.photos.length) {
      inner = `<div class="jr-photos">${m.photos.map((p, i) => `
        <figure class="jr-ph${p.tall ? ' tall' : ''}" data-pos="${Math.min(i, 3)}"${p.focus ? ` style="--focus:${p.focus}"` : ''}>
          <img src="${p.src}" alt="${esc(p.alt)}" loading="lazy" decoding="async">
          <figcaption>${esc(p.alt)}</figcaption>
        </figure>`).join('')}</div>
        ${m.photos.length > 1 ? `<div class="jr-dots">${m.photos.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}`;
      if (m.helper) inner += `<div class="jr-helper">${sceneHTML(m.helper, e, 'coding')}</div>`;
    }
    const logo = e.logo ? `<div class="jr-logo"><img src="${e.logo}" alt="" loading="lazy"></div>` : '';
    return `<div class="jr-media">${inner}${logo}</div>`;
  }

  function cardHTML(e, i) {
    return `
      <article class="jr-card${e.kind === 'group' ? ' is-group' : ''}" data-index="${i}" data-year="${e.year}" data-pose="${e.pose}" id="j-${e.id}">
        ${mediaHTML(e)}
        <div class="jr-body">
          <div class="jr-date">${esc(e.date)}</div>
          <span class="jr-cat">${esc(e.cat)}</span>
          <h3 class="jr-title">${esc(e.title)}</h3>
          <div class="jr-org">${esc(e.org)}</div>
          <ul class="jr-points">${(e.points || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
          ${e.scene ? `<div class="jr-mini"><div class="jr-mini-box">${sceneHTML(e.scene.name, e, e.scene.pose || e.pose)}</div></div>` : ''}
          ${e.tech && e.tech.length ? `<div class="jr-tech">${e.tech.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
          ${e.links && e.links.length ? `<div class="jr-links">${e.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}</div>` : ''}
        </div>
      </article>`;
  }

  /* ------------------------------------------------------------------
   * Photo stacks: rotate the front photo while the card is active
   * ------------------------------------------------------------------ */
  function cyclePhotos(card) {
    const figs = [...card.querySelectorAll('.jr-photos > .jr-ph')];
    if (figs.length < 2) return;
    const dots = [...card.querySelectorAll('.jr-dots i')];
    let front = Number(card.dataset.front || 0);
    front = (front + 1) % figs.length;
    card.dataset.front = front;
    figs.forEach((f, i) => { f.dataset.pos = Math.min((i - front + figs.length) % figs.length, 3); });
    dots.forEach((d, i) => d.classList.toggle('on', i === front));
  }

  let photoTimer = null;
  function setActiveCard(card) {
    clearInterval(photoTimer);
    if (!card) return;
    if (!reduceMotion) photoTimer = setInterval(() => cyclePhotos(card), 3200);
    card.querySelectorAll('[data-count]').forEach(countUp);
  }

  function countUp(el) {
    const target = Number(el.dataset.count);
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min((t - t0) / 1600, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))).toLocaleString('en-IN') + (k === 1 ? '+' : '');
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------
   * Hologram pod
   * ------------------------------------------------------------------ */
  const ORBIT_ICONS = ['python', 'tensorflow', 'pytorch', 'fastapi', 'react', 'docker', 'kubernetes', 'amazonwebservices', 'openai', 'linux', 'nodedotjs'];
  const pod = document.createElement('div');
  pod.className = 'holo-pod';
  pod.setAttribute('aria-hidden', 'true');
  pod.innerHTML = `
    <div class="holo-bubble"></div>
    <div class="holo-orbit"><div class="holo-orbit-spin" style="--n:${ORBIT_ICONS.length}">
      ${ORBIT_ICONS.map((s, k) => `<i style="--k:${k};--icon:url(${TECH(s)})"></i>`).join('')}
    </div></div>
    <div class="holo-beam"></div>
    <div class="holo-base"></div>
    <div class="holo-char-wrap"><img class="holo-char" src="${POSE('presenting')}" alt=""></div>
    <button class="holo-toggle" type="button" title="Shrink / expand" aria-label="Shrink or expand the character">–</button>`;
  document.body.appendChild(pod);
  // small screens: start shrunk so the character never covers the text
  if (window.innerWidth < 860) {
    pod.classList.add('is-mini');
    pod.querySelector('.holo-toggle').textContent = '+';
  }
  ['coding', 'presenting', 'thinking', 'celebrating', 'cool', 'techstack'].forEach((p) => { const i = new Image(); i.src = POSE(p); });

  const podImg = pod.querySelector('.holo-char');
  const bubble = pod.querySelector('.holo-bubble');
  let currentPose = 'presenting';
  let bubbleTimer = null;

  function setPose(pose, text) {
    if (pose && pose !== currentPose) {
      currentPose = pose;
      pod.classList.remove('is-glitch');
      void pod.offsetWidth;
      pod.classList.add('is-glitch');
      setTimeout(() => { podImg.src = POSE(pose); }, 120);
    }
    if (text !== undefined) say(text);
  }

  function say(text) {
    clearTimeout(bubbleTimer);
    if (!text) { bubble.classList.remove('show'); return; }
    bubble.textContent = text;
    bubble.classList.add('show');
    bubbleTimer = setTimeout(() => bubble.classList.remove('show'), 4200);
  }

  pod.querySelector('.holo-toggle').addEventListener('click', () => {
    pod.classList.toggle('is-mini');
    pod.querySelector('.holo-toggle').textContent = pod.classList.contains('is-mini') ? '+' : '–';
  });

  const SECTION_POSES = {
    hero: ['presenting', "Hi, I'm Mack 👋 Scroll down to fly through my journey."],
    about: ['thinking', 'AI + cybersecurity: that is my mix.'],
    research: ['coding', 'This paper took a lot of late nights ☕'],
    skills: ['techstack', 'My toolkit, orbiting in real time.'],
    education: ['thinking', 'Still learning every day.'],
    contact: ['celebrating', "Let's build something together!"],
  };

  const secObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const id = en.target.id;
      if (id === 'journey') return; // journey cards drive the pose themselves
      const cfg = SECTION_POSES[id];
      if (cfg) setPose(cfg[0], cfg[1]);
    });
  }, { threshold: 0.45 });
  Object.keys(SECTION_POSES).forEach((id) => { const el = document.getElementById(id); if (el) secObserver.observe(el); });

  /* ------------------------------------------------------------------
   * Journey build
   * ------------------------------------------------------------------ */
  const section = document.getElementById('journey');
  if (section && DATA.length) {
    const stage = section.querySelector('.jr-stage');
    const cardsWrap = section.querySelector('.jr-cards');
    cardsWrap.innerHTML = DATA.map(cardHTML).join('');
    const cards = [...cardsWrap.querySelectorAll('.jr-card')];

    // stars
    const stars = section.querySelector('.jr-stars');
    // three groups twinkle (three GPU layers) instead of 60 separately animated dots
    stars.innerHTML = range(3, (g) => `<b style="animation-delay:${g}s">${range(20, () => `<i style="left:${Math.random() * 100}%;top:${Math.random() * 100}%"></i>`)}</b>`);

    // year rail
    const years = [...new Set(DATA.map((d) => d.year))];
    const rail = section.querySelector('.jr-rail');
    rail.innerHTML = `<span class="jr-rail-fill"></span>` + years.map((y) => `<button class="jr-year" type="button" data-year="${y}">${y === 2027 ? 'Next' : y}</button>`).join('');
    const yearBtns = [...rail.querySelectorAll('.jr-year')];
    const railFill = rail.querySelector('.jr-rail-fill');
    const counter = section.querySelector('.jr-count');

    let active = -1;
    let nearByStep = false; // pinned mode sets .is-near itself, between transitions
    function activate(i) {
      if (i === active || i < 0 || i >= cards.length) return;
      active = i;
      cards.forEach((c, k) => {
        c.classList.toggle('is-active', k === i);
        if (!nearByStep) c.classList.toggle('is-near', Math.abs(k - i) <= 1);
      });
      const e = DATA[i];
      const yi = years.indexOf(e.year);
      yearBtns.forEach((b, k) => { b.classList.toggle('is-active', k === yi); b.classList.toggle('is-past', k < yi); });
      if (yearBtns[yi]) railFill.style.height = (yearBtns[yi].offsetTop + 8) + 'px';
      counter.innerHTML = `<b>${String(i + 1).padStart(2, '0')}</b>of ${String(cards.length).padStart(2, '0')}`;
      setPose(e.pose, `${e.date} · ${e.title}`);
      setActiveCard(cards[i]);
      document.dispatchEvent(new CustomEvent('journey:card', { detail: { index: i } }));
    }

    const pinned = window.gsap && window.ScrollTrigger && !reduceMotion && window.innerWidth > 860 && window.innerHeight > 560;

    if (pinned) {
      gsap.registerPlugin(ScrollTrigger);
      const tunnel = section.querySelector('.jr-tunnel');
      // light burst behind the cards + a shine that sweeps across each new card
      const flash = document.createElement('div');
      flash.className = 'jr-flash';
      cardsWrap.before(flash);
      cards.forEach((c) => c.insertAdjacentHTML('beforeend', '<i class="jr-glare" aria-hidden="true"></i>'));

      // opacity only: visibility is left to CSS, which keeps the cards next to the current one
      // (.is-near) drawn and ready, so a transition never starts by painting a whole new card
      gsap.set(cards, { opacity: 0, transformPerspective: 1600, zIndex: (k) => cards.length - k });
      gsap.set(cards[0], { opacity: 1 });
      gsap.set(flash, { autoAlpha: 0, xPercent: -50, yPercent: -50 });

      // Swing transition, alternating sides: the 1st card swings away to the left while the
      // next one swings in from the right, the 2nd goes right, and so on, with a flash at the handoff.
      const HOLD = 0.6;
      const tl = gsap.timeline({ defaults: { ease: 'none' } });
      tl.addLabel('c0', 0).to({}, { duration: HOLD });
      cards.forEach((card, i) => {
        if (!i) return;
        const t = tl.duration();
        const side = i % 2 ? -1 : 1; // -1: old card leaves to the left
        tl.to(cards[i - 1], {
          xPercent: 70 * side, rotationY: -42 * side, rotationZ: 4 * side, scale: 0.78, opacity: 0,
          duration: 1, ease: 'power2.in',
        }, t)
          .fromTo(card, { xPercent: -70 * side, rotationY: 42 * side, rotationZ: -4 * side, scale: 0.78, opacity: 0 }, {
            xPercent: 0, rotationY: 0, rotationZ: 0, scale: 1, opacity: 1, duration: 1, ease: 'power3.out', immediateRender: false,
          }, t + 0.3)
          .fromTo(flash, { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power2.out', immediateRender: false }, t + 0.35)
          .to(flash, { autoAlpha: 0, scale: 1.35, duration: 0.55, ease: 'power1.in' }, t + 0.7)
          .fromTo(card.querySelector('.jr-glare'), { xPercent: -180 }, { xPercent: 340, duration: 0.9, ease: 'power2.inOut', immediateRender: false }, t + 0.55);
        tl.addLabel('c' + i).to({}, { duration: HOLD });
      });
      const labelTimes = cards.map((_, i) => tl.labels['c' + i]);
      tl.pause(0);

      /*
       * One card per gesture. The timeline is not tied to the scroll distance any more:
       * each wheel/trackpad flick, swipe or key press inside the Journey plays exactly one
       * full transition on its own clock, and the rest of that gesture (trackpad momentum
       * included) is swallowed until the transition has finished.
       * The page scroll position is kept in step so the scrollbar, the pin and leaving the
       * section all behave normally; a scrollbar drag or a year click still works too.
       */
      const last = cards.length - 1;
      const STEP = 1.15;        // seconds for one card-to-card transition
      const QUIET = 180;        // ms without wheel events that ends a gesture
      let target = 0;           // card the timeline is heading to
      let locked = false;       // a transition started by a gesture is playing: input is ignored
      let engaged = false;      // the visitor is inside the Journey (set on the first handled gesture)
      let gestureFromOutside = false; // the current wheel gesture began above/below the Journey
      let lastWheel = 0;
      let playhead = null;

      const st = ScrollTrigger.create({
        trigger: stage,
        start: 'top top',
        end: () => '+=' + Math.round(cards.length * window.innerHeight * 0.5),
        pin: true,
        snap: { snapTo: 1 / last, inertia: false, duration: { min: 0.2, max: 0.5 }, delay: 0.15, ease: 'power1.inOut' },
        onUpdate: (self) => {
          // scrollbar drags, snap and year clicks: follow the card nearest to the scroll position
          if (!locked) goTo(Math.round(self.progress * last), false, false);
        },
        onLeave: () => { engaged = false; },
        onLeaveBack: () => { engaged = false; },
        // while the stage fills the screen, background effects behind it can rest
        onToggle: (self) => {
          window.__journeyPinned = self.isActive;
          document.dispatchEvent(new CustomEvent('journey:pinned', { detail: { active: self.isActive } }));
        },
      });

      // .is-near cards are rendered (at opacity 0 when off-stage) so they are ready to swing in.
      // The set only grows while a transition plays and is trimmed once it has finished, so the
      // browser never has to draw a new card or decode its photos in the middle of a swing.
      nearByStep = true;
      const setNear = (lo, hi) => cards.forEach((c, k) => c.classList.toggle('is-near', k >= lo && k <= hi));
      const addNear = (lo, hi) => { for (let k = Math.max(0, lo); k <= Math.min(last, hi); k++) cards[k].classList.add('is-near'); };

      const posOf = (i) => st.start + (st.end - st.start) * (i / last);
      const nearest = () => Math.round(gsap.utils.clamp(0, 1, (window.scrollY - st.start) / (st.end - st.start)) * last);

      function syncActive() {
        const time = tl.time();
        // the grid floor glides with the animation (at most one 60px tile; a transform, so no repaint)
        tunnel.style.setProperty('--shift', ((tl.progress() * 6000) % 60).toFixed(1) + 'px');
        let idx = 0;
        for (let k = 0; k < labelTimes.length; k++) if (time >= labelTimes[k] - 0.55) idx = k;
        activate(idx);
      }

      // play the timeline to card j; `scroll` also moves the page to that card's scroll position,
      // `lock` ignores input until the transition has finished
      function goTo(j, scroll, lock) {
        j = gsap.utils.clamp(0, last, j);
        if (scroll) window.scrollTo(0, Math.round(posOf(j)));
        if (j === target && playhead) return;
        if (lock) locked = true;
        const from = target;
        target = j;
        if (playhead) playhead.kill();
        const now = tl.time();
        // start from the still part of the current card, so the whole transition is visible
        if (j > from && now < labelTimes[from] + HOLD) tl.time(labelTimes[from] + HOLD);
        if (j < from && now > labelTimes[from]) tl.time(labelTimes[from]);
        const end = j >= from ? labelTimes[j] : labelTimes[j] + HOLD;
        const steps = Math.abs(j - from);
        addNear(Math.min(from, j), Math.max(from, j));
        playhead = gsap.to(tl, {
          time: end,
          duration: steps <= 1 ? STEP : Math.min(STEP + (steps - 1) * 0.18, 2.4),
          ease: 'sine.inOut',
          onUpdate: syncActive,
          onComplete: () => {
            locked = false;
            syncActive();
            // after the swing, get the neighbours ready for the next one
            setNear(target - 1, target + 1);
          },
        });
      }

      const inRange = () => window.scrollY >= st.start - 2 && window.scrollY <= st.end + 2;

      // returns true when the gesture was used to change card (so the page must not scroll)
      function step(dir, fromOutside) {
        if (!engaged) {
          engaged = true;
          // a flick that started above/below the Journey settles on the card it arrived at
          if (fromOutside) { goTo(nearest(), true, true); return true; }
          target = nearest();
        }
        const next = target + dir;
        if (next < 0 || next > last) return false; // first/last card: let the page scroll on
        goTo(next, true, true);
        return true;
      }

      // A wheel "gesture" is a burst of events with no gap longer than QUIET (a mouse-wheel
      // spin, or a trackpad flick plus its momentum). Only its first event can change card.
      let gestureUsed = false;
      window.addEventListener('wheel', (ev) => {
        if (ev.ctrlKey || Math.abs(ev.deltaY) < Math.abs(ev.deltaX)) return;
        const now = performance.now();
        const newGesture = now - lastWheel >= QUIET;
        lastWheel = now;
        if (newGesture) { gestureUsed = false; gestureFromOutside = !inRange(); }
        if (!inRange()) return;
        if (locked || gestureUsed) { ev.preventDefault(); return; }
        if (Math.abs(ev.deltaY) < 2) return;
        if (step(ev.deltaY > 0 ? 1 : -1, gestureFromOutside)) {
          gestureUsed = true;
          ev.preventDefault();
        }
      }, { passive: false });

      // at the first card going up, or the last card going down, the page may scroll away
      const atEdge = (dy) => !locked && ((dy < 0 && target === 0) || (dy > 0 && target === last));

      // touch swipes (touch laptops and tablets in landscape)
      let touchY = null;
      let touchUsed = false;
      window.addEventListener('touchstart', (ev) => {
        touchY = inRange() ? ev.touches[0].clientY : null;
        touchUsed = false;
      }, { passive: true });
      window.addEventListener('touchmove', (ev) => {
        if (touchY === null || !inRange()) return;
        const dy = touchY - ev.touches[0].clientY;
        if (locked || touchUsed) { if (ev.cancelable) ev.preventDefault(); return; }
        if (Math.abs(dy) < 28) { if (ev.cancelable && !atEdge(dy)) ev.preventDefault(); return; }
        if (step(dy > 0 ? 1 : -1)) {
          touchUsed = true;
          if (ev.cancelable) ev.preventDefault();
        } else {
          touchY = null; // edge: hand the swipe back to the page
        }
      }, { passive: false });

      // keyboard: arrows, Page Up/Down and Space move one card
      window.addEventListener('keydown', (ev) => {
        if (!inRange() || ev.altKey || ev.ctrlKey || ev.metaKey) return;
        if (ev.target.closest && ev.target.closest('input, textarea, select, [contenteditable]')) return;
        if (ev.key === ' ' && ev.target.closest && ev.target.closest('button, a')) return;
        const down = ['ArrowDown', 'PageDown'].includes(ev.key) || (ev.key === ' ' && !ev.shiftKey);
        const up = ['ArrowUp', 'PageUp'].includes(ev.key) || (ev.key === ' ' && ev.shiftKey);
        if (!down && !up) return;
        if (locked) { ev.preventDefault(); return; }
        if (step(down ? 1 : -1, false)) ev.preventDefault();
      });

      yearBtns.forEach((b) => b.addEventListener('click', () => {
        const i = DATA.findIndex((d) => String(d.year) === b.dataset.year);
        engaged = true;
        goTo(i, true, true);
      }));

      // arriving with the page already scrolled into the Journey (reload, back button)
      if (inRange()) { target = nearest(); tl.time(labelTimes[target]); }
      setNear(target - 1, target + 1);
      syncActive();
    } else {
      // stacked fallback
      section.classList.add('jr-static');
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const c = en.target;
          c.classList.add('is-seen');
          activate(Number(c.dataset.index));
        });
      }, { threshold: 0.5 });
      cards.forEach((c) => io.observe(c));
    }
  }

  /* ------------------------------------------------------------------
   * Tech orbit (Skills)
   * ------------------------------------------------------------------ */
  const orbit = document.getElementById('tech-orbit');
  if (orbit) {
    const rings = [
      { r: 120, dur: 26, rev: false, items: ['python', 'tensorflow', 'pytorch', 'openai', 'googlegemini', 'ollama', ['OpenCV'], ['YOLO']] },
      { r: 190, dur: 38, rev: true, items: ['fastapi', 'nodedotjs', 'express', 'react', 'typescript', 'nextdotjs', 'flutter', 'langchain', 'huggingface', 'onnx'] },
      { r: 260, dur: 52, rev: false, items: ['docker', 'kubernetes', 'amazonwebservices', 'postgresql', 'mongodb', 'mysql', 'linux', 'git', 'espressif', 'mqtt', 'vercel', 'tailwindcss', 'scikitlearn'] },
    ];
    const NAMES = { nodedotjs: 'Node.js', nextdotjs: 'Next.js', amazonwebservices: 'AWS', googlegemini: 'Gemini', scikitlearn: 'scikit-learn', huggingface: 'Hugging Face', espressif: 'ESP32', tailwindcss: 'Tailwind', postgresql: 'PostgreSQL', mongodb: 'MongoDB', mysql: 'MySQL', pytorch: 'PyTorch', tensorflow: 'TensorFlow', fastapi: 'FastAPI', typescript: 'TypeScript', openai: 'OpenAI', langchain: 'LangChain', onnx: 'ONNX', mqtt: 'MQTT' };
    const nice = (s) => NAMES[s] || s.charAt(0).toUpperCase() + s.slice(1);
    const scale = window.innerWidth < 860 ? 0.7 : 1;
    orbit.insertAdjacentHTML('beforeend', rings.map((ring) => `
      <div class="to-ring${ring.rev ? ' rev' : ''}" style="width:${ring.r * 2 * scale}px;height:${ring.r * 2 * scale}px;--dur:${ring.dur}s;--n:${ring.items.length};--r:${ring.r * scale}px">
        ${ring.items.map((it, k) => Array.isArray(it)
          ? `<i style="--k:${k}"><span class="txt" data-name="${it[0]}">${it[0]}</span></i>`
          : `<i style="--k:${k};--icon:url(${TECH(it)})"><span data-name="${nice(it)}"></span></i>`).join('')}
      </div>`).join(''));
  }

  /* Pause looping animations while their section is off screen */
  const offObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => en.target.classList.toggle('is-off', !en.isIntersecting));
  }, { rootMargin: '100px' });
  [orbit, section].forEach((el) => el && offObserver.observe(el));
})();
