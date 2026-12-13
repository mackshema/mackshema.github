/*
 * Journey soundtrack: an original piece in the style of South Indian (Tamil /
 * Malayalam) inspirational film music, synthesised live with the Web Audio API.
 * No audio files and no borrowed melodies.
 *
 *   tanpura drone + string swells  -> always
 *   bass + thavil "dhom"           -> from card 4 (Rinex)
 *   full thavil/chenda + nadaswaram-style lead (Mohanam scale) -> from card 8 (SentinelWatch)
 *   brass hits, octave lead, chenda rolls -> from card 12 (MACK CS)
 *
 * It plays only while the Journey is on screen, fades out when you leave, and
 * a chime marks every card. The music button turns it off for good.
 */
(() => {
  'use strict';

  const AC = window.AudioContext || window.webkitAudioContext;
  const journey = document.getElementById('journey');
  if (!AC || !journey) return;

  const KEY = 'mack-music';
  const VOLUME = 0.34;
  const BPM = 100;
  const STEP = 60 / BPM / 4; // one 16th note
  const BAR = STEP * 16;
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  // D major progression I - vi - IV - V: D, Bm, G, A
  const CHORDS = [
    { bass: 38, pad: [50, 57, 62, 66], stab: [62, 66, 69] },
    { bass: 35, pad: [47, 54, 59, 62], stab: [59, 62, 66] },
    { bass: 43, pad: [43, 55, 59, 62], stab: [59, 62, 67] },
    { bass: 45, pad: [45, 52, 57, 61], stab: [57, 61, 64] },
  ];
  // tanpura: Pa, Sa', Sa', Sa (one pluck per beat)
  const TANPURA = [45, 50, 50, 38];
  // Mohanam (S R G P D) in D: D E F# A B
  const MOHANAM = [62, 64, 66, 69, 71, 74, 76, 78, 81];
  // two 4-bar phrases, [step, midi, length in steps]
  const PHRASES = [
    [
      [[0, 69, 3], [3, 66, 1], [4, 69, 2], [6, 71, 2], [8, 74, 4], [12, 71, 2], [14, 69, 2]],
      [[0, 66, 4], [4, 64, 2], [6, 66, 2], [8, 69, 8]],
      [[0, 71, 3], [3, 69, 1], [4, 71, 2], [6, 74, 2], [8, 76, 4], [12, 74, 2], [14, 71, 2]],
      [[0, 69, 6], [6, 71, 2], [8, 76, 4], [12, 78, 2], [14, 76, 2]],
    ],
    [
      [[0, 74, 2], [2, 76, 2], [4, 78, 4], [8, 76, 2], [10, 74, 2], [12, 71, 4]],
      [[0, 74, 4], [4, 71, 2], [6, 69, 2], [8, 71, 8]],
      [[0, 71, 2], [2, 74, 2], [4, 76, 4], [8, 74, 2], [10, 76, 2], [12, 78, 4]],
      [[0, 81, 6], [6, 78, 2], [8, 76, 4], [12, 74, 4]],
    ],
  ];
  // thavil / chenda patterns over 16 steps
  const DHOM = [0, 6, 8, 14];
  const DHOM_SOFT = [0, 8];
  const TA = [4, 10, 12];
  const KI = [2, 3, 7, 9, 11, 13, 15];
  const BASS = [[0, 6], [6, 2], [8, 4], [12, 4]];
  const STABS = [0, 3, 10];

  let ctx, master, reverb, echo, padBus, noise;
  let timer = null;
  let step = 0;
  let nextTime = 0;
  let level = 0;       // wanted intensity, from the active card
  let barLevel = 0;    // intensity locked at the start of each bar
  let lastLead = 0;
  let inView = false;
  let running = false;
  let enabled = true;
  try { enabled = localStorage.getItem(KEY) !== 'off'; } catch (e) { /* private mode */ }

  /* ---------- audio graph ---------- */
  function build() {
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 4;
    master.connect(comp).connect(ctx.destination);

    // reverb: a decaying noise burst stands in for a hall
    reverb = ctx.createConvolver();
    const len = Math.floor(ctx.sampleRate * 2.8);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    reverb.buffer = ir;
    const revOut = ctx.createGain();
    revOut.gain.value = 0.45;
    reverb.connect(revOut).connect(master);

    // dotted-eighth echo
    echo = ctx.createDelay(1);
    echo.delayTime.value = STEP * 3;
    const fb = ctx.createGain();
    fb.gain.value = 0.3;
    const dark = ctx.createBiquadFilter();
    dark.type = 'lowpass';
    dark.frequency.value = 2500;
    echo.connect(dark).connect(fb).connect(echo);
    const echoOut = ctx.createGain();
    echoOut.gain.value = 0.35;
    dark.connect(echoOut);
    echoOut.connect(master);
    echoOut.connect(reverb);

    // strings bus
    padBus = ctx.createBiquadFilter();
    padBus.type = 'lowpass';
    padBus.frequency.value = 1500;
    const padOut = ctx.createGain();
    padOut.gain.value = 0.6;
    padBus.connect(padOut);
    padOut.connect(master);
    padOut.connect(reverb);

    // one second of white noise, reused by every drum hit
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const n = noise.getChannelData(0);
    for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
  }

  const env = (t, peak, attack, decay) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    return g;
  };

  const osc = (type, freq, t, stop, dest, detune = 0) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.detune.value = detune;
    o.connect(dest);
    o.start(t);
    o.stop(stop);
    return o;
  };

  /* ---------- instruments ---------- */
  function tanpura(m, t) {
    const g = env(t, 0.06, 0.01, 2.6);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 1900;
    f.connect(g);
    g.connect(master);
    g.connect(reverb);
    osc('sawtooth', mtof(m), t, t + 2.7, f, -4);
    osc('sawtooth', mtof(m), t, t + 2.7, f, 5);
  }

  function strings(notes, t, len) {
    notes.forEach((m) => {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.042, t + 0.9);
      g.gain.setValueAtTime(0.042, t + len);
      g.gain.linearRampToValueAtTime(0, t + len + 0.9);
      g.connect(padBus);
      osc('sawtooth', mtof(m), t, t + len + 1, g, -7);
      osc('sawtooth', mtof(m), t, t + len + 1, g, 7);
    });
  }

  function bass(m, t, len) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.17, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.06, t + len * 0.8);
    g.gain.linearRampToValueAtTime(0, t + len);
    g.connect(master);
    osc('triangle', mtof(m), t, t + len + 0.05, g);
  }

  function dhom(t, peak = 0.55) {
    const g = env(t, peak, 0.004, 0.38);
    g.connect(master);
    const o = osc('sine', 150, t, t + 0.45, g);
    o.frequency.exponentialRampToValueAtTime(52, t + 0.14);
  }

  function hit(t, freq, q, peak, decay, toReverb) {
    const s = ctx.createBufferSource();
    s.buffer = noise;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = freq;
    f.Q.value = q;
    const g = env(t, peak, 0.002, decay);
    s.connect(f).connect(g);
    g.connect(master);
    if (toReverb) g.connect(reverb);
    s.start(t, Math.random() * 0.5);
    s.stop(t + decay + 0.05);
  }

  const ta = (t) => {
    hit(t, 1700, 1.1, 0.32, 0.09, true);
    const g = env(t, 0.12, 0.002, 0.07);
    g.connect(master);
    osc('sine', 330, t, t + 0.1, g);
  };
  const ki = (t, peak = 0.1) => hit(t, 4200, 1.8, peak, 0.04, false);

  // nadaswaram-like lead: bright reed tone that slides into each note (gamaka) and sings with vibrato
  function lead(m, t, dur, peak = 0.085) {
    const f = mtof(m);
    const from = lastLead && Math.abs(lastLead - m) <= 5 ? mtof(lastLead) : mtof(m - 2);
    lastLead = m;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.03);
    g.gain.setValueAtTime(peak, t + Math.max(0.05, dur - 0.05));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
    const bp = ctx.createBiquadFilter();
    bp.type = 'peaking';
    bp.frequency.value = 1500;
    bp.gain.value = 8;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 3600;
    bp.connect(lp).connect(g);
    g.connect(master);
    g.connect(echo);
    g.connect(reverb);
    const vib = ctx.createOscillator();
    vib.frequency.value = 5.5;
    const depth = ctx.createGain();
    depth.gain.setValueAtTime(0, t);
    depth.gain.linearRampToValueAtTime(f * 0.012, t + Math.min(0.35, dur));
    vib.connect(depth);
    vib.start(t);
    vib.stop(t + dur + 0.1);
    [['sawtooth', 0], ['square', 6]].forEach(([type, det]) => {
      const o = osc(type, from, t, t + dur + 0.1, bp, det);
      o.frequency.exponentialRampToValueAtTime(f, t + 0.07);
      depth.connect(o.frequency);
    });
  }

  function brass(notes, t) {
    notes.forEach((m) => {
      const g = env(t, 0.05, 0.015, 0.32);
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(3200, t);
      f.frequency.exponentialRampToValueAtTime(700, t + 0.25);
      f.connect(g);
      g.connect(master);
      g.connect(reverb);
      osc('sawtooth', mtof(m), t, t + 0.4, f, -5);
      osc('sawtooth', mtof(m), t, t + 0.4, f, 5);
    });
  }

  function bell(m, t, peak = 0.07) {
    const g = env(t, peak, 0.01, 2.2);
    g.connect(master);
    g.connect(echo);
    g.connect(reverb);
    osc('sine', mtof(m), t, t + 2.3, g);
    const g2 = env(t, peak * 0.3, 0.01, 1.2);
    g2.connect(g);
    osc('sine', mtof(m) * 2.76, t, t + 1.3, g2); // bell-like overtone
  }

  /* ---------- sequencer ---------- */
  function scheduleStep(s, t) {
    const pos = s % 16;
    const bar = Math.floor(s / 16);
    const chord = CHORDS[bar % 4];
    if (pos === 0) barLevel = level; // layers only change on a downbeat

    if (pos % 4 === 0) tanpura(TANPURA[pos / 4], t);
    if (pos === 0) strings(chord.pad, t, BAR);

    if (barLevel >= 1) {
      BASS.forEach(([p, len]) => { if (p === pos) bass(chord.bass, t, len * STEP); });
      if ((barLevel >= 2 ? DHOM : DHOM_SOFT).includes(pos)) dhom(t, barLevel >= 2 ? 0.55 : 0.4);
    }
    if (barLevel >= 2) {
      if (TA.includes(pos)) ta(t);
      if (KI.includes(pos)) ki(t, 0.06 + Math.random() * 0.05);
      const phrase = PHRASES[Math.floor(bar / 4) % 2][bar % 4];
      phrase.forEach(([p, m, len]) => {
        if (p !== pos) return;
        lead(m, t, len * STEP);
        if (barLevel >= 3) lead(m + 12, t, len * STEP, 0.03);
      });
    }
    if (barLevel >= 3) {
      if (STABS.includes(pos)) brass(chord.stab, t);
      // chenda roll into every fourth bar
      if (bar % 4 === 3 && pos >= 12) { ki(t, 0.12); ki(t + STEP / 2, 0.1); }
    }
  }

  function tick() {
    while (nextTime < ctx.currentTime + 0.25) {
      scheduleStep(step, nextTime);
      step++;
      nextTime += STEP;
    }
  }

  /* ---------- play / pause ---------- */
  function start() {
    if (running || !enabled || !inView) return;
    if (!ctx) {
      // browsers only allow sound after the visitor has clicked or pressed a key
      const active = navigator.userActivation ? navigator.userActivation.hasBeenActive : false;
      if (!active) { waitForTap(); return; }
      build();
    }
    ctx.resume();
    running = true;
    hidePrompt();
    lastLead = 0;
    step = 0; // always start on a fresh bar
    nextTime = ctx.currentTime + 0.12;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(VOLUME, now + 2);
    tick();
    timer = setInterval(tick, 60);
    render();
  }

  function stop() {
    if (!running) return;
    running = false;
    clearInterval(timer);
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0, now + 1.5);
    setTimeout(() => { if (!running) ctx.suspend(); }, 1700);
    render();
  }

  /* ---------- button + tap prompt ---------- */
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'music-btn';
  btn.innerHTML = '<span class="music-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="music-tip"></span>';
  document.body.appendChild(btn);
  const tip = btn.querySelector('.music-tip');

  function render() {
    btn.classList.toggle('is-shown', inView);
    btn.classList.toggle('is-on', running);
    btn.setAttribute('aria-pressed', String(running));
    btn.setAttribute('aria-label', running ? 'Mute the journey soundtrack' : 'Play the journey soundtrack');
    if (!btn.classList.contains('hint')) tip.textContent = running ? 'Mute soundtrack' : 'Play soundtrack';
  }

  let waiting = false;
  function onFirstTap(e) {
    if (e.target.closest && e.target.closest('.music-btn')) return; // the button handles itself
    stopWaiting();
    start();
  }
  function waitForTap() {
    if (waiting) return;
    waiting = true;
    tip.textContent = 'Tap anywhere for the soundtrack';
    btn.classList.add('hint');
    window.addEventListener('pointerdown', onFirstTap, true);
    window.addEventListener('keydown', onFirstTap, true);
  }
  function stopWaiting() {
    waiting = false;
    window.removeEventListener('pointerdown', onFirstTap, true);
    window.removeEventListener('keydown', onFirstTap, true);
  }
  function hidePrompt() {
    btn.classList.remove('hint');
    stopWaiting();
  }

  btn.addEventListener('click', () => {
    hidePrompt();
    if (running) {
      enabled = false;
      stop();
    } else {
      enabled = true;
      if (!ctx) build();
      start();
    }
    try { localStorage.setItem(KEY, enabled ? 'on' : 'off'); } catch (e) { /* private mode */ }
    render();
  });

  /* ---------- only while the Journey is on screen ---------- */
  new IntersectionObserver(([en]) => {
    inView = en.isIntersecting;
    if (inView) start();
    else { hidePrompt(); stop(); }
    render();
  }, { rootMargin: '-25% 0px -25% 0px' }).observe(journey);

  document.addEventListener('visibilitychange', () => {
    if (!ctx || !running) return;
    if (document.hidden) ctx.suspend(); else ctx.resume();
  });

  // the story drives the music: more instruments as the years go by, and a chime per card
  document.addEventListener('journey:card', (e) => {
    const i = e.detail.index;
    level = i >= 11 ? 3 : i >= 7 ? 2 : i >= 3 ? 1 : 0; // Rinex, SentinelWatch, MACK CS
    if (running) bell(MOHANAM[i % MOHANAM.length] + 12, ctx.currentTime + 0.02);
  });

  render();
})();
