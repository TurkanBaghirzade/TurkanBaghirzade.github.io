// One gesture-unlocked, synthesized sound engine shared by every game scene.
(() => {
  const preferenceKey = "turkan-fairy-audio-preference-v1";
  let muted = true;
  let preferenceSaved = false;
  let context = null;
  let master = null;
  let ambienceTimer = 0;
  const listeners = new Set();

  try {
    const saved = localStorage.getItem(preferenceKey);
    if (saved === "on" || saved === "off") {
      preferenceSaved = true;
      muted = saved !== "on";
    } else {
      const oldProgress = JSON.parse(localStorage.getItem("turkan-fairy-game-progress-v1") || "null");
      if (oldProgress?.muted === true) preferenceSaved = true;
    }
  } catch (_) { muted = true; }

  const profiles = {
    "marker-hover": [900, "sine", 0.035, 0.07], "marker-click": [720, "sine", 0.07, 0.11],
    footstep: [170, "sine", 0.025, 0.08], "card-open": [620, "sine", 0.07, 0.18],
    "book-open": [520, "triangle", 0.08, 0.24], star: [1040, "sine", 0.08, 0.2],
    diamond: [1180, "sine", 0.1, 0.22], gate: [260, "triangle", 0.08, 0.38],
    door: [390, "triangle", 0.07, 0.26], "skill-unlock": [880, "sine", 0.1, 0.25],
    "obstacle-pass": [790, "sine", 0.06, 0.13], "obstacle-hit": [145, "triangle", 0.1, 0.22],
    "run-win": [988, "sine", 0.1, 0.42], "run-lose": [220, "sine", 0.075, 0.3],
    "fight-start": [660, "triangle", 0.09, 0.28], punch: [235, "triangle", 0.09, 0.12],
    kick: [180, "triangle", 0.1, 0.16], block: [460, "square", 0.045, 0.09],
    power: [840, "sine", 0.08, 0.2], super: [1040, "sine", 0.1, 0.38],
    "getting-hit": [130, "triangle", 0.085, 0.2], "ice-windup": [320, "sine", 0.055, 0.22],
    "ice-attack": [410, "triangle", 0.08, 0.2], "knock-out": [160, "triangle", 0.1, 0.48],
    "fight-win": [988, "sine", 0.09, 0.42], "fight-lose": [190, "sine", 0.07, 0.36],
    // Existing scene and battle cue names are retained as aliases.
    badge: [880, "sine", 0.08, 0.2], dig: [620, "triangle", 0.08, 0.16],
    return: [740, "sine", 0.07, 0.2], victory: [1046, "sine", 0.09, 0.36],
    sparkle: [980, "sine", 0.07, 0.16], "player-attack": [235, "triangle", 0.09, 0.12],
    "light-projectile": [840, "sine", 0.08, 0.19], "queen-windup": [320, "sine", 0.055, 0.22],
    "ice-projectile": [410, "triangle", 0.08, 0.2], "queen-hit": [560, "triangle", 0.09, 0.14],
    "player-hit": [130, "triangle", 0.085, 0.2], dodge: [980, "sine", 0.05, 0.12],
  };

  function notify() { listeners.forEach((listener) => listener(muted)); }
  function save() {
    try { localStorage.setItem(preferenceKey, muted ? "off" : "on"); preferenceSaved = true; }
    catch (_) { /* Audio still works for this session if storage is unavailable. */ }
  }
  function ensureContext() {
    if (context) return context;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    context = new AudioContextClass();
    master = context.createGain();
    master.gain.value = 0.07;
    master.connect(context.destination);
    return context;
  }
  function startAmbience() {
    if (muted || ambienceTimer) return;
    ambienceTimer = window.setInterval(() => {
      if (muted || !context || context.state !== "running") return;
      const notes = [523.25, 659.25, 587.33, 783.99];
      const osc = context.createOscillator();
      const gain = context.createGain();
      const now = context.currentTime;
      osc.type = "sine";
      osc.frequency.value = notes[Math.floor(Math.random() * notes.length)];
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.012, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      osc.connect(gain); gain.connect(master); osc.start(now); osc.stop(now + 0.58);
    }, 1800);
  }
  function unlock(event) {
    try {
      const clickedSoundControl = event?.target?.closest?.(".game-sound-toggle");
      if (!preferenceSaved && !clickedSoundControl) { muted = false; save(); notify(); }
      if (muted) return;
      const audio = ensureContext();
      if (audio?.state === "suspended") audio.resume().catch(() => {});
      startAmbience();
    } catch (_) { /* Audio is an enhancement; gameplay must remain available. */ }
  }
  function playSound(name) {
    if (muted) return;
    try {
      const audio = ensureContext();
      if (!audio) return;
      if (audio.state === "suspended") {
        audio.resume().then(() => playSound(name)).catch(() => {});
        return;
      }
      if (audio.state !== "running") return;
      const [frequency, type, volume, duration] = profiles[name] || [];
      if (!frequency) return;
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const now = audio.currentTime;
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      oscillator.connect(gain); gain.connect(master); oscillator.start(now); oscillator.stop(now + duration + 0.02);
    } catch (_) { /* Never let audio errors interrupt a scene or fight. */ }
  }
  function setMuted(nextMuted) {
    muted = Boolean(nextMuted); save();
    if (muted) {
      if (ambienceTimer) window.clearInterval(ambienceTimer);
      ambienceTimer = 0;
      if (context && master) master.gain.setTargetAtTime(0, context.currentTime, 0.04);
    } else {
      const audio = ensureContext();
      if (audio && master) master.gain.setTargetAtTime(0.07, audio.currentTime, 0.04);
      unlock();
    }
    notify();
  }
  function toggle() { setMuted(!muted); }
  function subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); }

  document.addEventListener("pointerdown", unlock, { capture: true, passive: true });
  document.addEventListener("keydown", unlock, true);
  window.GameSound = { playSound, unlock, toggle, setMuted, subscribe, isMuted: () => muted };
})();
