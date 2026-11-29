import * as THREE from "./vendor/three.module.js";

/* ==========================================================================
   POETIC SKY GALLERY & STORY CONTENT
   ========================================================================== */
const SKY_GALLERY_ITEMS = [
  {
    src: "./assets/photos/photo9.jpg",
    title: "The Way You Look At Me",
    poem:
      "Before you, I carried quiet storms I never knew how to put down. Then you looked at me like I was worth every gentle thing in this world — and suddenly, the past lost its weight."
  },
  {
    src: "./assets/photos/photo1.jpg",
    title: "Holding Onto Peace",
    poem:
      "If you weren't here beside me on steps like these, I would never have known how calm happiness can feel. You turned survival into living."
  },
  {
    src: "./assets/photos/photo2.jpg",
    title: "Carried in Laughter",
    poem:
      "After every heavy chapter behind me, your laugh became my favorite sound. Every moment with you feels like life finally apologizing for every hard day before."
  },
  {
    src: "./assets/photos/photo3.jpg",
    title: "Tradition & Grace",
    poem:
      "Standing next to you makes me proud of the man I'm becoming. You are the grace in my days, the warmth in my home, and the reason my heart smiles first."
  },
  {
    src: "./assets/photos/photo4.jpg",
    title: "Hearts Under Open Skies",
    poem:
      "If you had never walked into my life, I don't think I would ever have known this kind of light. Even ordinary afternoons shine when your hand reaches for mine."
  },
  {
    src: "./assets/photos/photo5.jpg",
    title: "Roses & Quiet Promises",
    poem:
      "Every flower I hand you is just a small thank-you for healing parts of me you didn't even break. You are the gentle miracle after all my past."
  },
  {
    src: "./assets/photos/photo6.jpg",
    title: "Guilty of Stealing My Heart",
    poem:
      "From college corridors and silly snapshots to forever — you made even the simplest campus days memories I want to keep for a lifetime."
  },
  {
    src: "./assets/photos/photo7.jpg",
    title: "Midnight Trains & Silly Faces",
    poem:
      "Whether it's a long train platform at night or a quiet road home, anywhere is home as long as you're pulling funny faces beside me."
  },
  {
    src: "./assets/photos/photo8.jpg",
    title: "Under a Thousand Fairy Lights",
    poem:
      "All those lights around us couldn't outshine the way you make my life glow. Without you, I would never have been this happy, Andriea."
  }
];

const POETIC_FINALE_NOTE = `My dearest Andriea,

If I look back at everything I walked through in my past — the quiet doubts, the heavy days, the nights I wondered if joy was ever meant to stay — it all fades the moment I look at you.

You are not just someone I love; you are the reason my heart learned how to be genuinely happy again. If you were not here beside me, I know I would never have felt this peace, this warmth, or this light.

Every road from morning sunlight to midnight stars feels sacred when I share it with you. Look up at the sky above us — every photograph floating there is a piece of the life you saved and made beautiful.

Happy Birthday, my love. I love you beyond words, today and for every lifetime to come.

Forever yours ♥`;

const QUESTS = [
  {
    id: "alarm",
    stageIdx: 0,
    time: "7:30 AM",
    clue: "Step 1: Something beside the bed is ringing to wake our morning — tap it to silence it!",
    inCar: false
  },
  {
    id: "mirror",
    stageIdx: 0,
    time: "7:35 AM",
    clue: "Step 2: Now tap the yellow note on the mirror before stepping outside!",
    inCar: false
  },
  {
    id: "car_horn",
    stageIdx: 1,
    time: "8:45 AM",
    clue: "Step 3: Your silver hatchback is at the gate! Tap the car to honk so Andriea steps out.",
    inCar: false
  },
  {
    id: "coffee",
    stageIdx: 2,
    time: "10:15 AM",
    clue: "Step 4: Karunya & Campus CCD! Tap the steaming coffee cups on our table.",
    inCar: true
  },
  {
    id: "reddoor",
    stageIdx: 3,
    time: "12:45 PM",
    clue: "Step 5: Race Course Road! Tap the bold Red Door to swing it open.",
    inCar: true
  },
  {
    id: "polaroid",
    stageIdx: 3,
    time: "12:50 PM",
    clue: "Step 6: Peek inside the open doorway and tap the glowing Polaroid!",
    inCar: true
  },
  {
    id: "cupcake",
    stageIdx: 4,
    time: "3:15 PM",
    clue: "Step 7: At Anko Cafe, tap the flickering birthday cupcake candle to make your wish!",
    inCar: true
  },
  {
    id: "bike_rev",
    stageIdx: 5,
    time: "5:45 PM",
    clue: "Step 8: Golden hour! Tap the Royal Enfield Classic 350 to rev into twilight.",
    inCar: false
  },
  {
    id: "theater",
    stageIdx: 6,
    time: "7:45 PM",
    clue: "Step 9: Front-center seats! Tap the big cinema screen to light up our memories.",
    inCar: false
  },
  {
    id: "gift",
    stageIdx: 7,
    time: "9:15 PM",
    clue: "Step 10: Beneath the fairy lights sits a wrapped gift box — open it to unlock the sky!",
    inCar: false
  },
  {
    id: "finale",
    stageIdx: 8,
    time: "11:00 PM",
    clue: "Look up at the stars — tap any floating photo in the sky!",
    inCar: false
  }
];

/* ==========================================================================
   EXACT CAMERA FRAMING + EXACT VEHICLE PARKING FOR ALL 9 STAGES
   ========================================================================== */
const STAGE_VIEWS = [
  // 0: Bedroom
  { cam: [0.2, 2.25, 4.3], look: [0.2, 1.45, -2.5], skyT: 0.0, car: null, bike: null },
  // 1: Indian House Gate + Pickup
  { cam: [-4.2, 2.4, -39.2], look: [1.5, 1.25, -45.8], skyT: 0.14, car: [0, 0, -46.0, Math.PI], bike: null },
  // 2: Karunya Arch & Campus CCD
  { cam: [-0.2, 2.4, -88.2], look: [-1.0, 1.45, -96.5], skyT: 0.27, car: [2.7, 0, -95.2, Math.PI], bike: null },
  // 3: Red Door Cafe (Race Course)
  { cam: [-0.2, 2.15, -139.2], look: [1.4, 1.55, -147.2], skyT: 0.41, car: [-2.6, 0, -145.6, Math.PI], bike: null },
  // 4: Anko Cafe
  { cam: [-0.9, 2.15, -190.0], look: [-1.8, 1.25, -196.2], skyT: 0.52, car: [2.9, 0, -195.5, Math.PI], bike: null },
  // 5: Sunset Royal Enfield Highway
  { cam: [-3.9, 2.05, -240.8], look: [0, 1.15, -247.5], skyT: 0.64, car: null, bike: [0, 0, -246.0, Math.PI] },
  // 6: Private Cinema Hall
  { cam: [0, 2.35, -291.6], look: [0, 2.3, -301.8], skyT: 0.78, car: null, bike: null },
  // 7: Fairy-Lit Rooftop Dinner
  { cam: [0, 2.35, -340.6], look: [0, 1.35, -346.2], skyT: 0.88, car: null, bike: null },
  // 8: Midnight Doorstep + Sky Photo Gallery
  { cam: [0, 2.4, -384.2], look: [0, 4.9, -400.0], skyT: 1.0, car: null, bike: [-2.8, 0, -396.2, Math.PI * 0.72] }
];

/* ==========================================================================
   AUDIO ENGINE: UPLOADED SONG + CAR FM TAMIL ROMANTIC SWITCH + SFX
   ========================================================================== */
class StoryAudioEngine {
  constructor() {
    this.ctx = null;
    this.userMuted = false;
    this.isPlaying = false;
    this.tamilFmActive = false;
    this.tamilTimer = null;
    this.noteIdx = 0;
    this.bgmAudio = document.getElementById("bgm-audio");
    if (this.bgmAudio) {
      this.bgmAudio.volume = 0.45;
    }
  }

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  // Starts the user's uploaded song immediately on first touch / step out
  startUploadedSongOnInteract() {
    if (this.userMuted || this.isPlaying) return;
    this.ensureCtx();
    this.isPlaying = true;
    this.playActiveSource();
  }

  setMuted(muted) {
    this.userMuted = muted;
    if (muted) {
      this.isPlaying = false;
      this.bgmAudio?.pause();
      clearInterval(this.tamilTimer);
      this.tamilTimer = null;
      this.updateUi();
    } else {
      this.isPlaying = true;
      this.playActiveSource();
    }
  }

  toggleTamilFm() {
    this.tamilFmActive = !this.tamilFmActive;
    const pill = document.getElementById("car-radio-pill");
    const lbl = document.getElementById("car-radio-label");
    if (pill) pill.classList.toggle("tamil-active", this.tamilFmActive);
    if (lbl) lbl.textContent = this.tamilFmActive ? "Tamil Car FM ♪ (Tap for Song)" : "Play Tamil Car FM";
    if (!this.userMuted) {
      this.isPlaying = true;
      this.playActiveSource();
    }
  }

  setInCarVisible(inCar) {
    const pill = document.getElementById("car-radio-pill");
    if (pill) pill.hidden = !inCar;
    if (!inCar && this.tamilFmActive) {
      // Smoothly return to the uploaded romantic song outside the car!
      this.tamilFmActive = false;
      pill?.classList.remove("tamil-active");
      const lbl = document.getElementById("car-radio-label");
      if (lbl) lbl.textContent = "Play Tamil Car FM";
      if (this.isPlaying && !this.userMuted) this.playActiveSource();
    }
  }

  playActiveSource() {
    clearInterval(this.tamilTimer);
    this.tamilTimer = null;
    if (this.tamilFmActive) {
      this.bgmAudio?.pause();
      this.startTamilSynthLoop();
    } else if (this.bgmAudio) {
      this.bgmAudio.play().catch(() => {});
    }
    this.updateUi();
  }

  updateUi() {
    const btn = document.getElementById("bgm-toggle");
    const label = document.getElementById("bgm-label");
    if (btn) {
      btn.classList.toggle("playing", this.isPlaying);
      btn.setAttribute("aria-pressed", String(this.isPlaying));
    }
    if (label) {
      label.textContent = this.isPlaying ? (this.tamilFmActive ? "Tamil FM" : "Music On") : "Music Off";
    }
  }

  tone(freq, dur = 0.35, type = "sine", vol = 0.06, delay = 0, vibrato = false) {
    if (this.userMuted) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    if (vibrato) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 5.2;
      lfoGain.gain.value = 3.0;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start(now);
      lfo.stop(now + dur + 0.04);
    }

    gain.gain.setValueAtTime(0.0005, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.05);
  }

  startTamilSynthLoop() {
    // Expressive South Indian Mohanam raga flute + guitar pluck
    const melody = [523.25, 440.0, 392.0, 440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 440.0, 392.0, 329.63, 293.66, 329.63, 392.0, 440.0];
    const bass = [130.81, 130.81, 196.0, 196.0, 146.83, 146.83, 164.81, 196.0];
    this.noteIdx = 0;
    const tick = () => {
      if (!this.isPlaying || !this.tamilFmActive || this.userMuted) return;
      const m = melody[this.noteIdx % melody.length];
      const b = bass[this.noteIdx % bass.length];
      this.tone(m, 0.72, "sine", 0.05, 0, true);
      this.tone(b * 2, 0.44, "triangle", 0.028, 0.03, false);
      if (this.noteIdx % 2 === 0) this.tone(b, 0.85, "sine", 0.03, 0, false);
      this.noteIdx++;
    };
    tick();
    this.tamilTimer = setInterval(tick, 540);
  }

  playChime() {
    this.startUploadedSongOnInteract();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.34, "sine", 0.055, i * 0.06));
  }

  playHorn() {
    this.startUploadedSongOnInteract();
    [0, 0.16].forEach((d) => {
      this.tone(392, 0.11, "triangle", 0.09, d);
      this.tone(493.88, 0.11, "sine", 0.07, d);
    });
  }

  playDoor() {
    this.startUploadedSongOnInteract();
    this.tone(440, 0.22, "sine", 0.06, 0);
    this.tone(554.37, 0.28, "sine", 0.06, 0.09);
  }

  playEnfieldThump() {
    this.startUploadedSongOnInteract();
    const ctx = this.ensureCtx();
    if (!ctx || this.userMuted) return;
    [0, 0.11, 0.22, 0.32, 0.41, 0.49].forEach((offset, idx) => {
      const now = ctx.currentTime + offset;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(46 + idx * 7, now);
      osc.frequency.exponentialRampToValueAtTime(32, now + 0.09);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 210;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      osc.connect(lp);
      lp.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    });
  }

  playCandleBlow() {
    this.startUploadedSongOnInteract();
    const ctx = this.ensureCtx();
    if (ctx && !this.userMuted) {
      const len = Math.floor(ctx.sampleRate * 0.3);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 950;
      const g = ctx.createGain();
      g.gain.value = 0.09;
      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start();
    }
    this.playChime();
  }
}

const audio = new StoryAudioEngine();

/* ==========================================================================
   3D BUILDERS (REALISTIC HUMANS, CAR, ROYAL ENFIELD, INDIAN TREES & PROPS)
   ========================================================================== */
function makeMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.6,
    metalness: opts.metalness ?? 0.06,
    ...opts
  });
}

function makeTextTexture(text, bg, fg, w = 512, h = 128, fontSize = 46) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = fg;
  ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, w / 2, h / 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFaceTexture({ isGirl = false, hasBeard = false }) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = isGirl ? "#d89c78" : "#c68964";
  ctx.fillRect(0, 0, 256, 256);

  // Cheeks
  const g = ctx.createRadialGradient(84, 152, 4, 84, 152, 26);
  g.addColorStop(0, "rgba(218, 108, 108, 0.35)");
  g.addColorStop(1, "rgba(218, 108, 108, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(50, 120, 70, 70);
  ctx.save();
  ctx.translate(88, 0);
  ctx.fillRect(50, 120, 70, 70);
  ctx.restore();

  // Eyebrows & Eyes
  ctx.strokeStyle = "#1d1414";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(76, 104);
  ctx.quadraticCurveTo(94, 96, 112, 104);
  ctx.moveTo(144, 104);
  ctx.quadraticCurveTo(162, 96, 180, 104);
  ctx.stroke();

  [94, 162].forEach((ex) => {
    ctx.fillStyle = "#fff9f5";
    ctx.beginPath();
    ctx.ellipse(ex, 122, 12, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#221614";
    ctx.beginPath();
    ctx.arc(ex, 122, 5.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(ex - 2, 120, 1.8, 0, Math.PI * 2);
    ctx.fill();
  });

  if (hasBeard) {
    ctx.fillStyle = "rgba(32, 22, 22, 0.85)";
    ctx.beginPath();
    ctx.moveTo(104, 160);
    ctx.quadraticCurveTo(128, 152, 152, 160);
    ctx.quadraticCurveTo(128, 165, 104, 160);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(128, 192, 16, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = isGirl ? "#9f3a3f" : "#7c3b36";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(106, 168);
  ctx.quadraticCurveTo(128, 184, 150, 168);
  ctx.stroke();
  if (isGirl) {
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.moveTo(112, 170);
    ctx.quadraticCurveTo(128, 180, 144, 170);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFloralDressTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#e7b9b5";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 65; i++) {
    ctx.fillStyle = i % 2 === 0 ? "#9e5c64" : "#fff3ef";
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.arc((i * 47) % 256, (i * 83) % 256, 7 + (i % 5), 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRealisticPerson({ isGirl = false, eveningOutfit = false, helmetColor = null }) {
  const root = new THREE.Group();
  const skinCol = isGirl ? 0xd89c78 : 0xc68964;
  const skinMat = makeMat(skinCol, { roughness: 0.58 });
  const topColor = isGirl
    ? eveningOutfit ? 0x6b1d3d : 0xe7b9b5
    : eveningOutfit ? 0x611e33 : 0x453129;
  const topMat =
    isGirl && !eveningOutfit
      ? new THREE.MeshStandardMaterial({ map: makeFloralDressTexture(), roughness: 0.72 })
      : makeMat(topColor, { roughness: 0.68 });
  const pantMat = makeMat(isGirl ? skinCol : 0x9aa0a6, { roughness: 0.78 });

  const thighGeo = new THREE.CapsuleGeometry(0.085, 0.36, 6, 10);
  const legL = new THREE.Group();
  legL.position.set(-0.11, 0.88, 0);
  const thighL = new THREE.Mesh(thighGeo, pantMat);
  thighL.position.y = -0.22;
  const calfL = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.36, 6, 10), pantMat);
  calfL.position.y = -0.62;
  const shoeL = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.09, 0.26),
    makeMat(isGirl ? 0x2b2323 : 0x4b3629, { roughness: 0.5 })
  );
  shoeL.position.set(0, -0.84, 0.05);
  legL.add(thighL, calfL, shoeL);
  const legR = legL.clone();
  legR.position.x = 0.11;
  root.add(legL, legR);

  if (isGirl) {
    const bodice = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.42, 14), topMat);
    bodice.position.y = 1.18;
    const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 16), topMat);
    skirt.position.y = 0.72;
    skirt.castShadow = true;
    root.add(bodice, skirt);
  } else {
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.17, 0.54, 14), topMat);
    chest.position.y = 1.18;
    chest.scale.set(1.12, 1, 0.72);
    chest.castShadow = true;
    const hips = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.16, 0.2, 12), pantMat);
    hips.position.y = 0.88;
    hips.scale.set(1.08, 1, 0.72);
    root.add(chest, hips);
  }

  const armL = new THREE.Group();
  armL.position.set(isGirl ? -0.2 : -0.26, 1.38, 0);
  const sleeveL = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.24, 6, 8), topMat);
  sleeveL.position.y = -0.15;
  const forearmL = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.24, 6, 8), skinMat);
  forearmL.position.y = -0.4;
  const handL = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), skinMat);
  handL.position.y = -0.56;
  armL.add(sleeveL, forearmL, handL);
  const armR = armL.clone();
  armR.position.x = isGirl ? 0.2 : 0.26;
  root.add(armL, armR);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.072, 0.16, 10), skinMat);
  neck.position.y = 1.48;
  const headGroup = new THREE.Group();
  headGroup.position.y = 1.66;
  const faceMat = new THREE.MeshStandardMaterial({
    map: makeFaceTexture({ isGirl, hasBeard: !isGirl }),
    roughness: 0.55
  });
  const headSphere = new THREE.Mesh(new THREE.SphereGeometry(0.165, 22, 18), faceMat);
  headSphere.rotation.y = -Math.PI / 2;
  headSphere.scale.set(0.95, 1.08, 0.92);
  headSphere.castShadow = true;
  headGroup.add(headSphere);

  const hairMat = makeMat(0x1b1414, { roughness: 0.82 });
  if (helmetColor) {
    const helmet = new THREE.Mesh(
      new THREE.SphereGeometry(0.19, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.6),
      makeMat(helmetColor, { roughness: 0.25, metalness: 0.3 })
    );
    helmet.position.y = 0.02;
    headGroup.add(helmet);
  } else {
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.175, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.54),
      hairMat
    );
    hairCap.position.set(0, 0.03, -0.01);
    hairCap.rotation.x = -0.18;
    headGroup.add(hairCap);

    if (isGirl) {
      const backLocks = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.21, 0.52, 14), hairMat);
      backLocks.position.set(0, -0.22, -0.07);
      const sideL = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.32, 6, 8), hairMat);
      sideL.position.set(-0.14, -0.16, 0.02);
      const sideR = sideL.clone();
      sideR.position.x = 0.14;
      headGroup.add(backLocks, sideL, sideR);
    } else {
      const hairFront = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), hairMat);
      hairFront.scale.set(1.3, 0.55, 0.8);
      hairFront.position.set(0.02, 0.12, 0.07);
      headGroup.add(hairFront);

      const glassMat = makeMat(0x2d2d34, { metalness: 0.85, roughness: 0.2 });
      const frameL = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.005, 6, 12), glassMat);
      frameL.position.set(-0.05, 0.01, 0.152);
      const frameR = frameL.clone();
      frameR.position.x = 0.05;
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.006, 0.006), glassMat);
      bridge.position.set(0, 0.015, 0.155);
      headGroup.add(frameL, frameR, bridge);
    }
  }

  root.add(neck, headGroup);
  return { root, legL, legR, armL, armR, headGroup };
}

function createRealHatchback() {
  const car = new THREE.Group();
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(-2.05, 0.34);
  bodyShape.lineTo(2.05, 0.34);
  bodyShape.quadraticCurveTo(2.18, 0.55, 2.02, 0.82);
  bodyShape.lineTo(1.22, 0.96);
  bodyShape.lineTo(0.68, 1.5);
  bodyShape.lineTo(-0.98, 1.52);
  bodyShape.quadraticCurveTo(-1.72, 1.24, -1.96, 0.86);
  bodyShape.quadraticCurveTo(-2.12, 0.62, -2.05, 0.34);

  const extrudeGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 1.72,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.08,
    bevelSegments: 3
  });
  extrudeGeo.center();
  extrudeGeo.rotateY(-Math.PI / 2);

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbe2ec,
    metalness: 0.62,
    roughness: 0.22,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08
  });
  const bodyMesh = new THREE.Mesh(extrudeGeo, paintMat);
  bodyMesh.position.y = 0.95;
  bodyMesh.castShadow = true;
  car.add(bodyMesh);

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e2b3a,
    metalness: 0.1,
    roughness: 0.08,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.84
  });
  const cabinGlass = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.48, 1.95), glassMat);
  cabinGlass.position.set(0, 1.24, -0.15);
  car.add(cabinGlass);

  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.26, 0.08), makeMat(0x1b1e24, { roughness: 0.4 }));
  grille.position.set(0, 0.64, 2.13);
  car.add(grille);

  const hlMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3c4, emissiveIntensity: 1.1 });
  [-0.72, 0.72].forEach((hx) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.15, 0.12), hlMat);
    hl.position.set(hx, 0.78, 2.08);
    car.add(hl);
  });

  const tlMat = new THREE.MeshStandardMaterial({ color: 0xd62828, emissive: 0xd62828, emissiveIntensity: 0.8 });
  [-0.74, 0.74].forEach((tx) => {
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.1), tlMat);
    tl.position.set(tx, 0.88, -2.11);
    car.add(tl);
  });

  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.14),
    new THREE.MeshBasicMaterial({ map: makeTextTexture("TN 37 ♥ ANDRIEA", "#fff", "#111", 256, 64, 24) })
  );
  plate.position.set(0, 0.52, -2.14);
  plate.rotation.y = Math.PI;
  car.add(plate);

  [-0.99, 0.99].forEach((mx) => {
    const mir = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.14), paintMat);
    mir.position.set(mx, 1.06, 0.72);
    car.add(mir);
  });

  const wheels = [];
  const tireMat = makeMat(0x1b1e24, { roughness: 0.88 });
  const alloyMat = makeMat(0xd5dde8, { metalness: 0.88, roughness: 0.18 });
  [
    [-0.94, 0.38, 1.28],
    [0.94, 0.38, 1.28],
    [-0.94, 0.38, -1.24],
    [0.94, 0.38, -1.24]
  ].forEach(([wx, wy, wz]) => {
    const well = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.32, 16), makeMat(0x111318));
    well.rotation.z = Math.PI / 2;
    well.position.set(wx * 0.86, wy + 0.04, wz);
    car.add(well);

    const wg = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.24, 22), tireMat);
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;
    const rimRing = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.25, 16), alloyMat);
    rimRing.rotation.z = Math.PI / 2;
    wg.add(tire, rimRing);
    for (let s = 0; s < 5; s++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.045, 0.44), alloyMat);
      spoke.rotation.x = (s * Math.PI) / 5;
      wg.add(spoke);
    }
    wg.position.set(wx, wy, wz);
    car.add(wg);
    wheels.push(wg);
  });

  const him = createRealisticPerson({ isGirl: false });
  him.root.scale.setScalar(0.54);
  him.root.position.set(-0.36, 0.48, 0.04);
  const her = createRealisticPerson({ isGirl: true });
  her.root.scale.setScalar(0.52);
  her.root.position.set(0.36, 0.48, 0.04);
  car.add(him.root, her.root);

  return { group: car, wheels, hlMat, herInside: her.root };
}

function createRealClassic350() {
  const bike = new THREE.Group();
  const maroonMat = new THREE.MeshPhysicalMaterial({
    color: 0x6b1623,
    metalness: 0.55,
    roughness: 0.22,
    clearcoat: 1.0
  });
  const chromeMat = makeMat(0xe6ecf2, { metalness: 0.92, roughness: 0.14 });
  const tireMat = makeMat(0x181a20, { roughness: 0.88 });
  const leatherMat = makeMat(0x8e4c26, { roughness: 0.72 });

  const wheels = [];
  [0.98, -0.96].forEach((wz) => {
    const wg = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.095, 12, 26), tireMat);
    tire.rotation.y = Math.PI / 2;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.024, 8, 24), chromeMat);
    rim.rotation.y = Math.PI / 2;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.16, 12), chromeMat);
    hub.rotation.z = Math.PI / 2;
    wg.add(tire, rim, hub);
    for (let s = 0; s < 12; s++) {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.62, 4), chromeMat);
      sp.rotation.x = (s * Math.PI) / 12;
      wg.add(sp);
    }
    wg.position.set(0, 0.48, wz);
    bike.add(wg);
    wheels.push(wg);
  });

  const frontFender = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.07, 8, 16, Math.PI * 0.55), maroonMat);
  frontFender.rotation.y = Math.PI / 2;
  frontFender.rotation.z = Math.PI * 0.22;
  frontFender.position.set(0, 0.54, 0.98);
  const rearFender = frontFender.clone();
  rearFender.position.z = -0.96;
  bike.add(frontFender, rearFender);

  const engineBlock = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.44, 0.46), makeMat(0x2b303a, { metalness: 0.5 }));
  engineBlock.position.set(0, 0.66, 0.04);
  for (let f = 0; f < 5; f++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.025, 0.36), chromeMat);
    fin.position.set(0, 0.72 + f * 0.05, 0.08);
    bike.add(fin);
  }
  const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.072, 1.65, 12), chromeMat);
  exhaust.rotation.x = Math.PI / 2;
  exhaust.position.set(0.24, 0.46, -0.34);
  bike.add(engineBlock, exhaust);

  [-0.12, 0.12].forEach((fx) => {
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.98, 10), chromeMat);
    fork.position.set(fx, 0.92, 0.74);
    fork.rotation.x = -0.36;
    bike.add(fork);
  });
  const hlBody = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 14), chromeMat);
  hlBody.position.set(0, 1.18, 0.82);
  const hlLens = new THREE.Mesh(new THREE.CircleGeometry(0.12, 16), new THREE.MeshBasicMaterial({ color: 0xfff5cc }));
  hlLens.position.set(0, 1.18, 0.97);
  const spot = new THREE.SpotLight(0xffe699, 5.2, 24, 0.48, 0.6, 1.1);
  spot.position.set(0, 1.18, 0.98);
  spot.target.position.set(0, 0.1, 8);
  bike.add(hlBody, hlLens, spot, spot.target);

  const bars = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.82, 8), chromeMat);
  bars.rotation.z = Math.PI / 2;
  bars.position.set(0, 1.32, 0.56);
  bike.add(bars);

  const tank = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 14), maroonMat);
  tank.scale.set(0.88, 0.74, 1.55);
  tank.position.set(0, 1.08, 0.3);
  const goldStripe = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.035, 0.55), makeMat(0xe9c46a, { metalness: 0.7 }));
  goldStripe.position.set(0, 1.1, 0.3);
  bike.add(tank, goldStripe);

  const riderSeat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.46), leatherMat);
  riderSeat.position.set(0, 0.95, -0.18);
  const pillionSeat = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.44), leatherMat);
  pillionSeat.position.set(0, 0.98, -0.72);
  bike.add(riderSeat, pillionSeat);

  const him = createRealisticPerson({ isGirl: false, helmetColor: 0x2b2d42 });
  him.root.scale.setScalar(0.68);
  him.root.position.set(0, 0.44, -0.16);
  him.armL.rotation.x = -0.95;
  him.armR.rotation.x = -0.95;

  const her = createRealisticPerson({ isGirl: true, helmetColor: 0xf6bd60 });
  her.root.scale.setScalar(0.65);
  her.root.position.set(0, 0.47, -0.68);
  her.armL.rotation.x = -0.7;
  her.armR.rotation.x = -0.7;

  const dupatta = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.8), makeMat(0xf28482, { roughness: 0.88 }));
  dupatta.position.set(0.1, 1.25, -1.0);
  bike.add(him.root, her.root, dupatta);

  return { group: bike, wheels, dupatta, riders: [him.root, her.root] };
}

function createCoconutPalm(scale = 1) {
  const palm = new THREE.Group();
  const trunkMat = makeMat(0x7c5c43, { roughness: 0.92 });
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Mesh(
      new THREE.CylinderGeometry((0.18 - i * 0.014) * scale, (0.21 - i * 0.014) * scale, 0.85 * scale, 7),
      trunkMat
    );
    seg.position.set(Math.sin(i * 0.14) * 0.25 * scale, (0.4 + i * 0.78) * scale, 0);
    seg.rotation.z = -0.06 * i;
    seg.castShadow = true;
    palm.add(seg);
  }
  const frondMat = makeMat(0x528f57, { roughness: 0.82 });
  for (let f = 0; f < 7; f++) {
    const frond = new THREE.Mesh(new THREE.BoxGeometry(1.75 * scale, 0.05 * scale, 0.34 * scale), frondMat);
    const angle = (f / 7) * Math.PI * 2;
    frond.position.set(0.55 * scale + Math.cos(angle) * 0.85 * scale, 4.75 * scale, Math.sin(angle) * 0.85 * scale);
    frond.rotation.y = -angle;
    frond.rotation.z = -0.35;
    palm.add(frond);
  }
  return palm;
}

function createIndianTree(scale = 1, gulmohar = false) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.28 * scale, 2.3 * scale, 8), makeMat(0x7e563a, { roughness: 0.92 }));
  trunk.position.y = 1.15 * scale;
  trunk.castShadow = true;
  const leafMat = makeMat(gulmohar ? 0xe76f51 : 0x5c9662, { roughness: 0.86 });
  const c1 = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25 * scale, 1), leafMat);
  c1.position.y = 2.75 * scale;
  c1.castShadow = true;
  const c2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9 * scale, 1), makeMat(gulmohar ? 0xf4a261 : 0x73aa77, { roughness: 0.86 }));
  c2.position.set(0.65 * scale, 2.3 * scale, 0.35 * scale);
  g.add(trunk, c1, c2);
  return g;
}

function createAutoRickshaw() {
  const auto = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.72, 1.85), makeMat(0xf4c430, { roughness: 0.45 }));
  body.position.y = 0.62;
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.65, 1.55), makeMat(0x1b1e24, { roughness: 0.7 }));
  canopy.position.set(0, 1.28, -0.12);
  const w1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 12), makeMat(0x1a1a1a));
  w1.rotation.z = Math.PI / 2;
  w1.position.set(0, 0.22, 0.72);
  const w2 = w1.clone();
  w2.position.set(-0.58, 0.22, -0.64);
  const w3 = w1.clone();
  w3.position.set(0.58, 0.22, -0.64);
  auto.add(body, canopy, w1, w2, w3);
  return auto;
}

// Generous invisible touch hitbox for effortless tapping on Android & desktop
function attachTouchHitbox(parent, radius = 1.2, offset = [0, 0.3, 0]) {
  const hit = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 8, 8),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  hit.position.set(...offset);
  parent.add(hit);
  return hit;
}

/* ==========================================================================
   MAIN WORLD INITIALIZATION
   ========================================================================== */
function initGameWorld() {
  hydrateModals();
  initAudioButtons();

  const canvas = document.getElementById("webgl-stage");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  const fog = new THREE.FogExp2(0xffe9d2, 0.0085);
  scene.fog = fog;
  const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 340);

  function updateResponsiveFov() {
    const aspect = window.innerWidth / window.innerHeight;
    camera.aspect = aspect;
    // Widen FOV automatically on portrait Android screens so nothing clips off the sides
    camera.fov = aspect < 1 ? Math.min(72, 50 / Math.max(0.62, aspect)) : 50;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  updateResponsiveFov();

  // Sky Dome, Sun, Moon, Stars
  const skyUniforms = {
    uTop: { value: new THREE.Color(0xfff1dc) },
    uHorizon: { value: new THREE.Color(0xffdfc2) }
  };
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(260, 24, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: skyUniforms,
      vertexShader: `varying vec3 vPos; void main() { vPos = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uTop; uniform vec3 uHorizon; varying vec3 vPos; void main() { float h = clamp(vPos.y * 1.35 + 0.15, 0.0, 1.0); gl_FragColor = vec4(mix(uHorizon, uTop, pow(h, 0.72)), 1.0); }`
    })
  );
  scene.add(skyDome);

  const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(5.5, 20, 20), new THREE.MeshBasicMaterial({ color: 0xffe49e, fog: false }));
  const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(4.0, 20, 20), new THREE.MeshBasicMaterial({ color: 0xfff8dc, fog: false, transparent: true, opacity: 0 }));
  scene.add(sunMesh, moonMesh);

  const starPos = new Float32Array(1100 * 3);
  for (let i = 0; i < 1100; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.48;
    const r = 195;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi) + 10;
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xfff9e6, size: 1.25, transparent: true, opacity: 0, fog: false });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  const hemiLight = new THREE.HemisphereLight(0xfff5e4, 0xd8c3a5, 0.95);
  const dirLight = new THREE.DirectionalLight(0xffe6c7, 1.35);
  dirLight.position.set(18, 28, 16);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(1024, 1024);
  const d = 24;
  dirLight.shadow.camera.left = -d;
  dirLight.shadow.camera.right = d;
  dirLight.shadow.camera.top = d;
  dirLight.shadow.camera.bottom = -d;
  scene.add(hemiLight, dirLight, dirLight.target);

  // Straight, Cleanly Aligned Indian Avenue Road running along x = 0 from z = -22 to -415
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(380, 580), makeMat(0x7fb478, { roughness: 0.95 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -0.04, -210);
  ground.receiveShadow = true;
  scene.add(ground);

  const road = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 396), makeMat(0x3f4654, { roughness: 0.9 }));
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0.01, -220);
  road.receiveShadow = true;
  scene.add(road);

  // Road Center Dashes
  for (let z = -26; z > -410; z -= 4.5) {
    const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 2.0), makeMat(0xf6e6b4));
    dash.rotation.x = -Math.PI / 2;
    dash.position.set(0, 0.02, z);
    scene.add(dash);
  }

  // Indian Palms & Gulmohar Trees flanking both sides cleanly outside the road
  const swayingTrees = [];
  for (let z = -28; z > -410; z -= 10) {
    if (z < -286 && z > -308) continue; // Keep cinema interior unobstructed
    [-1, 1].forEach((side, idx) => {
      const tree = (Math.abs(z) + idx) % 3 === 0 ? createCoconutPalm(0.95) : createIndianTree(0.95, Math.abs(z) % 20 === 0);
      tree.position.set(side * (7.2 + (Math.abs(z) % 5)), 0, z);
      scene.add(tree);
      swayingTrees.push({ mesh: tree, phase: z * 0.2 + idx });
    });
  }

  // ------------------------------------------------------------------------
  // BUILD ALL 9 EXACTLY ALIGNED STAGES
  // ------------------------------------------------------------------------

  // --- STAGE 0: INDIAN BEDROOM (z = 0) ---
  const bedroom = new THREE.Group();
  const floor1 = new THREE.Mesh(new THREE.BoxGeometry(11, 0.1, 9), makeMat(0xdcb48e));
  floor1.receiveShadow = true;
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(11, 5.8, 0.25), makeMat(0xfff5e6));
  backWall.position.set(0, 2.9, -4.0);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.25, 5.8, 9), makeMat(0xfbe8d3));
  leftWall.position.set(-5.4, 2.9, 0);
  bedroom.add(floor1, backWall, leftWall);

  const fanGroup = new THREE.Group();
  fanGroup.position.set(0, 4.9, -1.5);
  const fanRod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 8), makeMat(0x7c5b43));
  fanRod.position.y = 0.45;
  const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 14), makeMat(0xd99b66));
  fanGroup.add(fanRod, fanHub);
  for (let b = 0; b < 3; b++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.04, 0.22), makeMat(0x8d5b3b));
    blade.position.set(Math.cos((b * Math.PI * 2) / 3) * 0.9, 0, Math.sin((b * Math.PI * 2) / 3) * 0.9);
    blade.rotation.y = -(b * Math.PI * 2) / 3;
    fanGroup.add(blade);
  }
  bedroom.add(fanGroup);

  const bedBase = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.55, 2.1), makeMat(0x9b6238));
  bedBase.position.set(-2.7, 0.35, -2.5);
  const quilt = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.3, 2.0), makeMat(0xe07a5f));
  quilt.position.set(-2.25, 0.72, -2.5);
  const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.22, 1.4), makeMat(0xfffdf8));
  pillow.position.set(-3.8, 0.75, -2.5);
  const nightstand = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.85, 0.95), makeMat(0x8c5630));
  nightstand.position.set(-0.45, 0.42, -3.1);
  bedroom.add(bedBase, quilt, pillow, nightstand);

  const alarmGroup = new THREE.Group();
  alarmGroup.position.set(-0.45, 1.08, -3.1);
  const clockBody = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 16), makeMat(0xd64531));
  clockBody.rotation.x = Math.PI / 2;
  const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.16, 16), makeMat(0xfffdf9));
  clockFace.rotation.x = Math.PI / 2;
  const bellL = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), makeMat(0xd4af37, { metalness: 0.7 }));
  bellL.position.set(-0.18, 0.22, 0);
  const bellR = bellL.clone();
  bellR.position.x = 0.18;
  alarmGroup.add(clockBody, clockFace, bellL, bellR);
  attachTouchHitbox(alarmGroup, 0.95, [0, 0.1, 0]);
  bedroom.add(alarmGroup);

  const mirrorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.7, 3.1, 0.16), makeMat(0x7c4a27));
  mirrorFrame.position.set(2.45, 1.6, -3.5);
  const mirrorGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 2.8), makeMat(0xdcf0fa, { metalness: 0.75, roughness: 0.1 }));
  mirrorGlass.position.set(2.45, 1.6, -3.41);
  for (let m = 0; m < 7; m++) {
    const marigold = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 8), makeMat(m % 2 === 0 ? 0xff9f1c : 0xffbf00));
    marigold.position.set(1.7 + m * 0.25, 3.1 - Math.sin((m / 6) * Math.PI) * 0.16, -3.37);
    bedroom.add(marigold);
  }
  const stickyNote = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.56, 0.05),
    new THREE.MeshStandardMaterial({ color: 0xffe066, emissive: 0xffd166, emissiveIntensity: 0.3 })
  );
  stickyNote.position.set(2.72, 2.0, -3.38);
  attachTouchHitbox(stickyNote, 0.95, [0, 0, 0.2]);
  bedroom.add(mirrorFrame, mirrorGlass, stickyNote);

  const bfMorning = createRealisticPerson({ isGirl: false });
  bfMorning.root.position.set(0.9, 0, -2.1);
  const bouquet = new THREE.Group();
  bouquet.position.set(0.32, 0.95, 0.22);
  const wrap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 8), makeMat(0xfff1e6));
  wrap.rotation.x = Math.PI;
  const roses = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), makeMat(0xd62828));
  roses.position.y = 0.16;
  bouquet.add(wrap, roses);
  bouquet.visible = false;
  bfMorning.root.add(bouquet);
  bedroom.add(bfMorning.root);
  scene.add(bedroom);

  // --- STAGE 1: HER HOUSE GATE & PICKUP (z = -46) ---
  const pickupGroup = new THREE.Group();
  pickupGroup.position.set(0, 0, -46);
  const indianHome = new THREE.Group();
  indianHome.position.set(6.2, 0, 0);
  const homeBody = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.6, 5.0), makeMat(0xfff3de));
  homeBody.position.y = 1.8;
  homeBody.castShadow = true;
  const terracottaRoof = new THREE.Mesh(new THREE.ConeGeometry(4.5, 2.0, 4), makeMat(0xc85a3a));
  terracottaRoof.position.y = 4.6;
  terracottaRoof.rotation.y = Math.PI / 4;
  const compWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.35, 7.2), makeMat(0xf4dec1));
  compWall.position.set(-3.4, 0.68, 0);
  indianHome.add(homeBody, terracottaRoof, compWall);
  pickupGroup.add(indianHome);

  const herPickup = createRealisticPerson({ isGirl: true });
  herPickup.root.position.set(3.5, 0, 0.4);
  herPickup.root.rotation.y = -Math.PI / 2;
  pickupGroup.add(herPickup.root);

  const hearts3d = [];
  for (let i = 0; i < 5; i++) {
    const h = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22, 0),
      new THREE.MeshStandardMaterial({ color: 0xf28482, emissive: 0xf28482, emissiveIntensity: 0.45 })
    );
    h.position.set((i - 2) * 0.55, 2.3 + (i % 2) * 0.35, 0);
    h.visible = false;
    pickupGroup.add(h);
    hearts3d.push({ mesh: h, baseY: h.position.y, phase: i * 1.1 });
  }
  scene.add(pickupGroup);

  // --- STAGE 2: KARUNYA ARCHWAY & CAMPUS CCD (z = -96) ---
  const karunyaGroup = new THREE.Group();
  karunyaGroup.position.set(0, 0, -96);
  [
    [-22, -16, 15, 10, 0x5c9466],
    [22, -18, 17, 11, 0x4f8458]
  ].forEach(([hx, hz, hr, hh, col]) => {
    const hill = new THREE.Mesh(new THREE.ConeGeometry(hr, hh, 12), makeMat(col, { roughness: 0.95 }));
    hill.position.set(hx, hh * 0.42, hz);
    karunyaGroup.add(hill);
  });

  const pillarL = new THREE.Mesh(new THREE.BoxGeometry(1.0, 5.0, 1.0), makeMat(0xfffaf0));
  pillarL.position.set(-3.8, 2.5, -8);
  const pillarR = pillarL.clone();
  pillarR.position.x = 3.8;
  const archTop = new THREE.Mesh(new THREE.BoxGeometry(9.0, 1.3, 1.1), makeMat(0xd96b43));
  archTop.position.set(0, 5.2, -8);
  const archSign = new THREE.Mesh(
    new THREE.PlaneGeometry(5.0, 0.9),
    new THREE.MeshBasicMaterial({ map: makeTextTexture("KARUNYA", "#fffaf0", "#8c3b2b", 512, 128, 56) })
  );
  archSign.position.set(0, 5.2, -7.42);
  karunyaGroup.add(pillarL, pillarR, archTop, archSign);

  const ccdKiosk = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.0, 3.2), makeMat(0xfff2e4));
  ccdKiosk.position.set(-5.2, 1.5, -1.8);
  const ccdRoof = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.7, 3.6), makeMat(0xc93b3b));
  ccdRoof.position.set(-5.2, 3.3, -1.8);
  const ccdSign = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 0.6),
    new THREE.MeshBasicMaterial({ map: makeTextTexture("CAFE COFFEE DAY", "#c93b3b", "#fff9f0", 512, 128, 40) })
  );
  ccdSign.position.set(-5.2, 3.3, 0.03);
  karunyaGroup.add(ccdKiosk, ccdRoof, ccdSign);

  const bistro = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.1, 16), makeMat(0xc48f65));
  bistro.position.set(-2.3, 0.85, 0);
  const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.85, 10), makeMat(0x4a3f3a));
  tableLeg.position.set(-2.3, 0.42, 0);
  const coffeeCluster = new THREE.Group();
  coffeeCluster.position.set(-2.3, 0.96, 0);
  const cup1 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.22, 12), makeMat(0xfffdf8));
  cup1.position.x = -0.24;
  const cup2 = cup1.clone();
  cup2.position.x = 0.24;
  coffeeCluster.add(cup1, cup2);
  attachTouchHitbox(coffeeCluster, 1.15, [0, 0.25, 0]);

  const himCCD = createRealisticPerson({ isGirl: false });
  himCCD.root.position.set(-3.3, 0, 0);
  himCCD.root.rotation.y = Math.PI / 2;
  const herCCD = createRealisticPerson({ isGirl: true });
  herCCD.root.position.set(-1.3, 0, 0);
  herCCD.root.rotation.y = -Math.PI / 2;
  karunyaGroup.add(bistro, tableLeg, coffeeCluster, himCCD.root, herCCD.root);
  scene.add(karunyaGroup);

  // --- STAGE 3: RED DOOR CAFE (RACE COURSE, z = -146) ---
  const redDoorGroup = new THREE.Group();
  redDoorGroup.position.set(0, 0, -146);
  const autoRickshaw = createAutoRickshaw();
  autoRickshaw.position.set(-4.6, 0, -1.5);
  autoRickshaw.rotation.y = 0.35;
  redDoorGroup.add(autoRickshaw);

  const cafeFacade = new THREE.Group();
  cafeFacade.position.set(2.8, 0, -2.4);
  cafeFacade.rotation.y = -0.25;
  const cafeBox = new THREE.Mesh(new THREE.BoxGeometry(6.2, 4.2, 3.8), makeMat(0xfff6ec));
  cafeBox.position.y = 2.1;
  cafeBox.castShadow = true;
  const rdSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 0.7),
    new THREE.MeshBasicMaterial({ map: makeTextTexture("RED DOOR CAFE", "#3d2c2e", "#ffe8d6", 512, 128, 42) })
  );
  rdSign.position.set(0, 3.5, 1.93);
  const alcove = new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.5, 1.2), makeMat(0x2c1b16));
  alcove.position.set(0, 1.25, 1.35);
  const polaroidMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 1.15),
    new THREE.MeshBasicMaterial({ map: makeTextTexture("♥ Polaroid", "#fffdf9", "#d62828", 256, 256, 36) })
  );
  polaroidMesh.position.set(0, 1.5, 1.65);
  attachTouchHitbox(polaroidMesh, 1.15, [0, 0, 0.2]);
  const rdGlow = new THREE.PointLight(0xffd166, 2.8, 7);
  rdGlow.position.set(0, 1.9, 1.6);

  const redDoorPivot = new THREE.Group();
  redDoorPivot.position.set(-0.75, 0, 1.94);
  const redDoorLeaf = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.5, 0.14), makeMat(0xd62828, { roughness: 0.38 }));
  redDoorLeaf.position.set(0.75, 1.25, 0);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), makeMat(0xffd166, { metalness: 0.8 }));
  knob.position.set(1.32, 1.2, 0.1);
  redDoorPivot.add(redDoorLeaf, knob);
  attachTouchHitbox(redDoorLeaf, 1.35, [0, 0, 0.2]);
  cafeFacade.add(cafeBox, rdSign, alcove, polaroidMesh, rdGlow, redDoorPivot);

  const himRD = createRealisticPerson({ isGirl: false });
  himRD.root.position.set(-0.4, 0, -0.5);
  himRD.root.rotation.y = 0.45;
  const herRD = createRealisticPerson({ isGirl: true });
  herRD.root.position.set(0.5, 0, -0.3);
  herRD.root.rotation.y = 0.3;
  redDoorGroup.add(cafeFacade, himRD.root, herRD.root);
  scene.add(redDoorGroup);

  // --- STAGE 4: ANKO CAFE (z = -196) ---
  const ankoGroup = new THREE.Group();
  ankoGroup.position.set(0, 0, -196);
  const ankoBack = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.1, 0.3), makeMat(0xfaf0e1));
  ankoBack.position.set(-1.8, 2.05, -2.2);
  const ankoSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 0.7),
    new THREE.MeshBasicMaterial({ map: makeTextTexture("ANKO CAFE", "#faf0e1", "#7d5a44", 512, 128, 52) })
  );
  ankoSign.position.set(-1.8, 3.5, -2.02);
  ankoGroup.add(ankoBack, ankoSign);
  for (let s = -3; s <= 3; s++) {
    if (Math.abs(s) < 2) continue;
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.0, 0.15), makeMat(0xd7b38c));
    slat.position.set(-1.8 + s * 0.88, 2.0, -2.0);
    ankoGroup.add(slat);
  }
  const ankoTable = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.12, 20), makeMat(0xc6956e));
  ankoTable.position.set(-1.8, 0.9, 0);
  const ankoLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.9, 10), makeMat(0x8b6243));
  ankoLeg.position.set(-1.8, 0.45, 0);

  const cupcake = new THREE.Group();
  cupcake.position.set(-1.8, 1.0, 0);
  const cupWrap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.17, 0.28, 14), makeMat(0xe9c46a));
  cupWrap.position.y = 0.14;
  const frosting = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 10), makeMat(0xf9bec7));
  frosting.scale.set(1, 0.75, 1);
  frosting.position.y = 0.32;
  const candleStick = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.26, 10), makeMat(0xf28482));
  candleStick.position.y = 0.54;
  const flameMesh = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.16, 8), new THREE.MeshBasicMaterial({ color: 0xffb703 }));
  flameMesh.position.y = 0.74;
  const candleLight = new THREE.PointLight(0xffb703, 2.8, 7);
  candleLight.position.y = 0.82;
  cupcake.add(cupWrap, frosting, candleStick, flameMesh, candleLight);
  attachTouchHitbox(cupcake, 1.15, [0, 0.4, 0]);

  const himAnko = createRealisticPerson({ isGirl: false });
  himAnko.root.position.set(-3.0, 0, 0);
  himAnko.root.rotation.y = Math.PI / 2;
  const herAnko = createRealisticPerson({ isGirl: true });
  herAnko.root.position.set(-0.6, 0, 0);
  herAnko.root.rotation.y = -Math.PI / 2;
  ankoGroup.add(ankoTable, ankoLeg, cupcake, himAnko.root, herAnko.root);
  scene.add(ankoGroup);

  // --- STAGE 5: SUNSET INDIAN HIGHWAY (z = -246) ---
  const sunsetGroup = new THREE.Group();
  sunsetGroup.position.set(0, 0, -246);
  for (let i = -2; i <= 2; i++) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.8, 8), makeMat(0x2e294e));
    pole.position.set(i % 2 === 0 ? -3.6 : 3.6, 2.4, i * 8);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xfff3b0, emissive: 0xffd166, emissiveIntensity: 1.4 })
    );
    bulb.position.set(pole.position.x + (i % 2 === 0 ? 0.6 : -0.6), 4.7, pole.position.z);
    const lampLight = new THREE.PointLight(0xffd166, 2.2, 13);
    lampLight.position.copy(bulb.position);
    sunsetGroup.add(pole, bulb, lampLight);
  }
  scene.add(sunsetGroup);

  // --- STAGE 6: PRIVATE CINEMA HALL (z = -296) ---
  const theaterGroup = new THREE.Group();
  theaterGroup.position.set(0, 0, -296);
  const thFloor = new THREE.Mesh(new THREE.BoxGeometry(16, 0.2, 16), makeMat(0x191224));
  const thWallL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 7.5, 16), makeMat(0x281320));
  thWallL.position.set(-7.8, 3.75, 0);
  const thWallR = thWallL.clone();
  thWallR.position.x = 7.8;
  const thBack = new THREE.Mesh(new THREE.BoxGeometry(16, 7.5, 0.4), makeMat(0x120d1a));
  thBack.position.set(0, 3.75, -7.8);
  const curtainL = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 6.2, 12), makeMat(0x6d1b2c));
  curtainL.position.set(-5.2, 3.2, -7.2);
  const curtainR = curtainL.clone();
  curtainR.position.x = 5.2;

  const screenCanvas = document.createElement("canvas");
  screenCanvas.width = 640;
  screenCanvas.height = 360;
  const sctx = screenCanvas.getContext("2d");
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  const cinemaScreen = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 4.8), new THREE.MeshBasicMaterial({ map: screenTex }));
  cinemaScreen.position.set(0, 3.4, -7.0);
  attachTouchHitbox(cinemaScreen, 3.5, [0, 0, 0.5]);
  const screenLight = new THREE.PointLight(0xffcad4, 3.2, 16);
  screenLight.position.set(0, 3.6, -5.0);

  const seatL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 0.9), makeMat(0x6d2838));
  seatL.position.set(-0.7, 0.55, -1.0);
  const seatR = seatL.clone();
  seatR.position.x = 0.7;
  const himSeat = createRealisticPerson({ isGirl: false });
  himSeat.root.position.set(-0.7, 0.35, -0.95);
  himSeat.root.rotation.y = Math.PI;
  const herSeat = createRealisticPerson({ isGirl: true });
  herSeat.root.position.set(0.7, 0.35, -0.95);
  herSeat.root.rotation.y = Math.PI;
  theaterGroup.add(thFloor, thWallL, thWallR, thBack, curtainL, curtainR, cinemaScreen, screenLight, seatL, seatR, himSeat.root, herSeat.root);
  scene.add(theaterGroup);

  // --- STAGE 7: FAIRY-LIT ROOFTOP DINNER (z = -346) ---
  const dinnerGroup = new THREE.Group();
  dinnerGroup.position.set(0, 0, -346);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(12, 0.35, 10), makeMat(0x232d45));
  deck.position.set(0, 0.18, 0);
  const dTable = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.14, 22), makeMat(0xfff7ec));
  dTable.position.set(0, 1.1, 0);
  const dLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.0, 12), makeMat(0x475569));
  dLeg.position.set(0, 0.55, 0);
  const candleGlow = new THREE.PointLight(0xffd166, 4.2, 14);
  candleGlow.position.set(0, 2.2, 0);

  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    const fb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffe082 }));
    fb.position.set(-4.4 + u * 8.8, 4.2 - Math.sin(u * Math.PI) * 0.9, -1.2);
    dinnerGroup.add(fb);
  }

  const giftBox = new THREE.Group();
  giftBox.position.set(0, 1.18, 0);
  const gBase = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.42, 0.58), makeMat(0xd96b43));
  gBase.position.y = 0.21;
  const gRibbon = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.44, 0.12), makeMat(0xffe082));
  gRibbon.position.y = 0.21;
  const gLid = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.14, 0.64), makeMat(0xe07a5f));
  gLid.position.y = 0.48;
  giftBox.add(gBase, gRibbon, gLid);
  attachTouchHitbox(giftBox, 1.2, [0, 0.3, 0]);

  const himDin = createRealisticPerson({ isGirl: false, eveningOutfit: true });
  himDin.root.position.set(-1.55, 0.35, 0);
  himDin.root.rotation.y = Math.PI / 2;
  const herDin = createRealisticPerson({ isGirl: true, eveningOutfit: true });
  herDin.root.position.set(1.55, 0.35, 0);
  herDin.root.rotation.y = -Math.PI / 2;
  dinnerGroup.add(deck, dTable, dLeg, candleGlow, giftBox, himDin.root, herDin.root);
  scene.add(dinnerGroup);

  // --- STAGE 8: MIDNIGHT FINALE & FLOATING 3D SKY PHOTO GALLERY (z = -396) ---
  const finaleGroup = new THREE.Group();
  finaleGroup.position.set(0, 0, -396);
  const nightHouse = new THREE.Group();
  nightHouse.position.set(4.8, 0, -3.5);
  const nhWalls = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.4, 4.8), makeMat(0x2c3657));
  nhWalls.position.y = 1.7;
  const nhRoof = new THREE.Mesh(new THREE.ConeGeometry(4.4, 2.2, 4), makeMat(0x1b2238));
  nhRoof.position.y = 4.5;
  nhRoof.rotation.y = Math.PI / 4;
  const porchLight = new THREE.PointLight(0xffe082, 4.0, 14);
  porchLight.position.set(0, 2.6, 3.2);
  nightHouse.add(nhWalls, nhRoof, porchLight);

  const himFin = createRealisticPerson({ isGirl: false, eveningOutfit: true });
  himFin.root.position.set(-0.55, 0, 0);
  himFin.root.rotation.y = 0.35;
  const herFin = createRealisticPerson({ isGirl: true, eveningOutfit: true });
  herFin.root.position.set(0.55, 0, 0);
  herFin.root.rotation.y = -0.35;
  finaleGroup.add(nightHouse, himFin.root, herFin.root);

  const texLoader = new THREE.TextureLoader();
  const skyPhotoMeshes = [];
  SKY_GALLERY_ITEMS.forEach((item, idx) => {
    const frac = idx / (SKY_GALLERY_ITEMS.length - 1);
    const angle = (frac - 0.5) * Math.PI * 0.65;
    const radius = 12.5;
    const px = Math.sin(angle) * radius;
    const pz = -Math.cos(angle) * radius * 0.55 - 2.0;
    const py = 6.8 + Math.cos(angle) * 2.1 + (idx % 2) * 1.1;

    const frameGroup = new THREE.Group();
    frameGroup.position.set(px, py, pz);
    frameGroup.lookAt(0, 3.6, 12);

    const goldBorder = new THREE.Mesh(
      new THREE.BoxGeometry(2.65, 3.25, 0.12),
      new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xf4a261, emissiveIntensity: 0.38, metalness: 0.6 })
    );
    const photoMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    texLoader.load(item.src, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      photoMat.map = tex;
      photoMat.needsUpdate = true;
    });
    const photoPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.38, 2.95), photoMat);
    photoPlane.position.z = 0.08;
    frameGroup.add(goldBorder, photoPlane);
    attachTouchHitbox(frameGroup, 2.1, [0, 0, 0.2]);
    frameGroup.userData = { skyPhotoIndex: idx, baseY: py, phase: idx * 0.9 };
    finaleGroup.add(frameGroup);
    skyPhotoMeshes.push(frameGroup);
  });
  scene.add(finaleGroup);

  // Hero Vehicles with enlarged touch hitboxes
  const carRig = createRealHatchback();
  attachTouchHitbox(carRig.group, 2.3, [0, 0.9, 0]);
  scene.add(carRig.group);

  const bikeRig = createRealClassic350();
  attachTouchHitbox(bikeRig.group, 1.8, [0, 1.0, 0]);
  bikeRig.group.visible = false;
  scene.add(bikeRig.group);

  // 3D Particle Bursts
  const bursts = [];
  function spawn3DBurst(origin, count = 80, spread = 0.18) {
    const palette = [0xfde68a, 0xf9a8d4, 0x93c5fd, 0xf4a261, 0xa7f3d0];
    const group = new THREE.Group();
    const parts = [];
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.13, 0.13, 0.04),
        new THREE.MeshBasicMaterial({ color: palette[i % palette.length], transparent: true, opacity: 1 })
      );
      m.position.copy(origin);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const spd = (0.45 + Math.random() * 0.95) * spread;
      parts.push({
        mesh: m,
        vx: Math.sin(phi) * Math.cos(theta) * spd,
        vy: Math.cos(phi) * spd + 0.08,
        vz: Math.sin(phi) * Math.sin(theta) * spd
      });
      group.add(m);
    }
    scene.add(group);
    bursts.push({ group, parts, life: 1.0 });
  }

  // Subtle Pulsing 3D Beacon Ring (helps Android & desktop players spot active object!)
  const beaconRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.65, 0.045, 8, 28),
    new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.78 })
  );
  scene.add(beaconRing);

  // ------------------------------------------------------------------------
  // QUEST STATE MACHINE & SMOOTH INTERPOLATION
  // ------------------------------------------------------------------------
  let questIdx = 0;
  let activeStage = 0;
  const camPosCurr = new THREE.Vector3(...STAGE_VIEWS[0].cam);
  const camLookCurr = new THREE.Vector3(...STAGE_VIEWS[0].look);
  let skyCurrT = 0;

  let alarmRinging = true;
  let herWalkingToCar = false;
  let walkProgress = 0;
  let doorOpen = false;
  let candleLit = true;
  let theaterLit = false;
  let giftOpened = false;
  let revLevel = 0;
  let skyGazeMode = false;
  let hintBoost = 0;

  const questTargets = {
    alarm: alarmGroup,
    mirror: stickyNote,
    car_horn: carRig.group,
    coffee: coffeeCluster,
    reddoor: redDoorLeaf,
    polaroid: polaroidMesh,
    cupcake: cupcake,
    bike_rev: bikeRig.group,
    theater: cinemaScreen,
    gift: giftBox
  };

  function showToast(msg) {
    const toast = document.getElementById("world-toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      toast.hidden = true;
    }, 3600);
  }

  function advanceQuest(delayMs = 850) {
    setTimeout(() => {
      if (questIdx < QUESTS.length - 1) {
        questIdx++;
        const q = QUESTS[questIdx];
        activeStage = q.stageIdx;
        audio.setInCarVisible(q.inCar);
        updateQuestHud();
      }
    }, delayMs);
  }

  function updateQuestHud() {
    const q = QUESTS[questIdx];
    document.getElementById("hud-time").textContent = q.time;
    document.getElementById("hud-quest-num").textContent =
      questIdx >= QUESTS.length - 1 ? "Sky Gallery" : `Step ${questIdx + 1} / 10`;
    document.getElementById("clue-text").textContent = q.clue;
    document.getElementById("progress-fill").style.width = `${((questIdx / (QUESTS.length - 1)) * 100).toFixed(1)}%`;

    const clueBar = document.getElementById("quest-clue-bar");
    const finale = document.getElementById("finale-overlay");
    const isFinale = q.id === "finale";
    if (clueBar) clueBar.hidden = isFinale && !skyGazeMode;
    if (finale) finale.hidden = !isFinale || skyGazeMode;
  }

  function handleQuestTrigger(id) {
    if (id !== QUESTS[questIdx].id) return;
    hintBoost = 0;

    if (id === "alarm") {
      alarmRinging = false;
      bouquet.visible = true;
      audio.playChime(); // Automatically starts uploaded song on first touch!
      showToast("☀️ Alarm snoozed! Now tap the yellow note on the mirror.");
      advanceQuest(650);
    } else if (id === "mirror") {
      audio.playChime();
      openModal("mirror-modal", () => {
        showToast("🚗 Stepping outside into the warm Indian morning!");
        advanceQuest(300);
      });
    } else if (id === "car_horn") {
      audio.playHorn();
      carRig.hlMat.emissiveIntensity = 3.4;
      setTimeout(() => (carRig.hlMat.emissiveIntensity = 1.1), 280);
      herWalkingToCar = true;
      walkProgress = 0;
      hearts3d.forEach((h) => (h.mesh.visible = true));
      audio.setInCarVisible(true);
      showToast("♥ She hopped in! Tap 'Play Tamil Car FM' anytime in the car.");
      advanceQuest(2300);
    } else if (id === "coffee") {
      audio.playChime();
      openModal("memory-modal", () => advanceQuest(400));
    } else if (id === "reddoor") {
      doorOpen = true;
      audio.playDoor();
      showToast("🚪 Red Door swung open! Tap the Polaroid inside.");
      advanceQuest(550);
    } else if (id === "polaroid") {
      audio.playChime();
      openModal("polaroid-modal", () => advanceQuest(400));
    } else if (id === "cupcake") {
      candleLit = false;
      flameMesh.visible = false;
      candleLight.intensity = 0;
      audio.playCandleBlow();
      const pos = new THREE.Vector3();
      cupcake.getWorldPosition(pos);
      spawn3DBurst(pos.add(new THREE.Vector3(0, 0.8, 0)), 95, 0.22);
      showToast("🎂 Wish made! Heading into golden hour on two wheels...");
      advanceQuest(1800);
    } else if (id === "bike_rev") {
      revLevel = 2;
      audio.playEnfieldThump();
      showToast("🏍️ Royal Enfield dug-dug-dug! Racing into twilight...");
      advanceQuest(1900);
    } else if (id === "theater") {
      theaterLit = true;
      audio.playChime();
      spawn3DBurst(new THREE.Vector3(0, 3.2, -300), 75, 0.19);
      showToast("🎬 Next stop: fairy-lit rooftop candlelight dinner!");
      advanceQuest(1900);
    } else if (id === "gift") {
      giftOpened = true;
      audio.playChime();
      openModal("letter-modal", () => {
        showToast("✨ Look up at the starry sky, Andriea...");
        advanceQuest(350);
      });
      startLetterTypewriter();
    }
  }

  document.getElementById("hint-btn")?.addEventListener("click", () => {
    hintBoost = 3.0;
    audio.playChime();
    if (QUESTS[questIdx].id === "finale") {
      showToast("✨ Tap any glowing framed photo floating in the starry sky!");
    }
  });

  document.getElementById("car-radio-pill")?.addEventListener("click", () => {
    audio.toggleTamilFm();
  });

  document.getElementById("toggle-sky-gaze-btn")?.addEventListener("click", () => {
    skyGazeMode = true;
    document.getElementById("restore-note-btn").hidden = false;
    updateQuestHud();
  });
  document.getElementById("restore-note-btn")?.addEventListener("click", () => {
    skyGazeMode = false;
    document.getElementById("restore-note-btn").hidden = true;
    updateQuestHud();
  });

  document.getElementById("fireworks-btn")?.addEventListener("click", () => {
    audio.playChime();
    spawn3DBurst(new THREE.Vector3(-4.5, 8.5, -402), 85, 0.25);
    spawn3DBurst(new THREE.Vector3(4.5, 9.2, -402), 85, 0.25);
  });

  document.getElementById("replay-btn")?.addEventListener("click", () => {
    questIdx = 0;
    activeStage = 0;
    alarmRinging = true;
    bouquet.visible = false;
    herWalkingToCar = false;
    walkProgress = 0;
    herPickup.root.visible = true;
    herPickup.root.position.set(3.5, 0, 0.4);
    carRig.herInside.visible = false;
    hearts3d.forEach((h) => (h.mesh.visible = false));
    doorOpen = false;
    candleLit = true;
    flameMesh.visible = true;
    candleLight.intensity = 2.8;
    theaterLit = false;
    giftOpened = false;
    revLevel = 0;
    skyGazeMode = false;
    document.getElementById("restore-note-btn").hidden = true;
    audio.setInCarVisible(false);
    updateQuestHud();
  });

  // ------------------------------------------------------------------------
  // UNIFIED TOUCH & MOUSE RAYCASTING (Android-ready!)
  // ------------------------------------------------------------------------
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let mouseX = 0;
  let mouseY = 0;
  let downX = 0;
  let downY = 0;

  window.addEventListener("pointermove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const activeTarget = questTargets[QUESTS[questIdx].id];
    const testList = QUESTS[questIdx].id === "finale" ? skyPhotoMeshes : activeTarget ? [activeTarget] : [];
    const hits = raycaster.intersectObjects(testList, true);
    canvas.classList.toggle("hovering-prop", hits.length > 0);
  });

  canvas.addEventListener("pointerdown", (e) => {
    downX = e.clientX;
    downY = e.clientY;
  });

  canvas.addEventListener("pointerup", (e) => {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 22) return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const activeId = QUESTS[questIdx].id;
    if (activeId === "finale") {
      const skyHits = raycaster.intersectObjects(skyPhotoMeshes, true);
      if (skyHits.length > 0) {
        let obj = skyHits[0].object;
        while (obj && obj.userData.skyPhotoIndex === undefined) obj = obj.parent;
        if (obj && obj.userData.skyPhotoIndex !== undefined) openSkyPhotoModal(obj.userData.skyPhotoIndex);
      }
      return;
    }

    const activeTarget = questTargets[activeId];
    if (!activeTarget) return;
    const hits = raycaster.intersectObjects([activeTarget], true);
    if (hits.length > 0) {
      handleQuestTrigger(activeId);
    }
  });

  // ------------------------------------------------------------------------
  // SKY & LIGHTING INTERPOLATION
  // ------------------------------------------------------------------------
  const SKY_KEYS = [
    { t: 0.0, top: 0xffe9cc, hor: 0xfff7eb, fog: 0xffeedb, fogD: 0.0055, sun: 1.35 },
    { t: 0.27, top: 0xaad8f0, hor: 0xebf7ee, fog: 0xdff0e8, fogD: 0.008, sun: 1.3 },
    { t: 0.52, top: 0xf9d8b6, hor: 0xfff1de, fog: 0xfbe7d0, fogD: 0.0075, sun: 1.25 },
    { t: 0.64, top: 0xd96b6b, hor: 0xffb380, fog: 0xe69c84, fogD: 0.009, sun: 1.1 },
    { t: 0.78, top: 0x161a38, hor: 0x2c244d, fog: 0x18152c, fogD: 0.011, sun: 0.35 },
    { t: 1.0, top: 0x060916, hor: 0x131d42, fog: 0x0b122b, fogD: 0.0085, sun: 0.45 }
  ];
  const cTopA = new THREE.Color();
  const cTopB = new THREE.Color();
  const cHorA = new THREE.Color();
  const cHorB = new THREE.Color();
  const cFogA = new THREE.Color();
  const cFogB = new THREE.Color();

  carRig.herInside.visible = false;
  updateQuestHud();

  const clock = new THREE.Clock();
  let lastFirework = 0;

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, clock.getDelta());
    const elapsed = clock.elapsedTime;
    const view = STAGE_VIEWS[activeStage];

    // Smooth camera glide to exact stage framing + gentle look parallax
    const targetCamPos = new THREE.Vector3(
      view.cam[0] + mouseX * 0.45,
      view.cam[1] + mouseY * -0.25 + (activeStage === 8 && skyGazeMode ? 0.4 : 0),
      view.cam[2]
    );
    const targetLook = new THREE.Vector3(
      view.look[0] + mouseX * 0.35,
      view.look[1] + mouseY * -0.3 + (activeStage === 8 && skyGazeMode ? 2.1 : 0),
      view.look[2]
    );

    camPosCurr.lerp(targetCamPos, Math.min(1, dt * 2.8));
    camLookCurr.lerp(targetLook, Math.min(1, dt * 3.0));
    camera.position.copy(camPosCurr);
    camera.lookAt(camLookCurr);

    skyCurrT += (view.skyT - skyCurrT) * Math.min(1, dt * 2.5);

    // Sky & Fog colors
    let kA = SKY_KEYS[0];
    let kB = SKY_KEYS[SKY_KEYS.length - 1];
    for (let i = 0; i < SKY_KEYS.length - 1; i++) {
      if (skyCurrT >= SKY_KEYS[i].t && skyCurrT <= SKY_KEYS[i + 1].t) {
        kA = SKY_KEYS[i];
        kB = SKY_KEYS[i + 1];
        break;
      }
    }
    const u = (skyCurrT - kA.t) / Math.max(0.0001, kB.t - kA.t);
    cTopA.setHex(kA.top);
    cTopB.setHex(kB.top);
    cHorA.setHex(kA.hor);
    cHorB.setHex(kB.hor);
    cFogA.setHex(kA.fog);
    cFogB.setHex(kB.fog);

    skyUniforms.uTop.value.copy(cTopA).lerp(cTopB, u);
    skyUniforms.uHorizon.value.copy(cHorA).lerp(cHorB, u);
    fog.color.copy(cFogA).lerp(cFogB, u);
    fog.density = kA.fogD + (kB.fogD - kA.fogD) * u;
    dirLight.intensity = kA.sun + (kB.sun - kA.sun) * u;
    document.body.setAttribute("data-night", skyCurrT >= 0.66 ? "true" : "false");

    skyDome.position.copy(camera.position);
    stars.position.copy(camera.position);

    const sunArc = Math.min(1, skyCurrT / 0.7);
    sunMesh.position.set(camera.position.x - 40 + sunArc * 80, Math.sin(sunArc * Math.PI) * 50 + 8, camera.position.z - 125);
    sunMesh.visible = skyCurrT < 0.72;
    moonMesh.position.set(camera.position.x + 26, 40, camera.position.z - 120);
    moonMesh.material.opacity = Math.max(0, Math.min(1, (skyCurrT - 0.65) / 0.16));
    starMat.opacity = Math.max(0, Math.min(0.96, (skyCurrT - 0.62) / 0.18));

    dirLight.position.set(camera.position.x + 18, 28, camera.position.z + 14);
    dirLight.target.position.copy(camLookCurr);

    // Hero Car & Royal Enfield smoothly parked/driven at exact Stage coordinates
    if (view.car) {
      carRig.group.visible = true;
      const tCar = new THREE.Vector3(view.car[0], view.car[1], view.car[2]);
      const dist = carRig.group.position.distanceTo(tCar);
      carRig.group.position.lerp(tCar, Math.min(1, dt * 3.2));
      carRig.group.rotation.y = view.car[3];
      if (dist > 0.25) carRig.wheels.forEach((w) => (w.rotation.x += dt * 7));
    } else {
      carRig.group.visible = false;
    }

    if (view.bike) {
      bikeRig.group.visible = true;
      const tBike = new THREE.Vector3(view.bike[0], view.bike[1], view.bike[2]);
      bikeRig.group.position.lerp(tBike, Math.min(1, dt * 3.2));
      bikeRig.group.rotation.y = view.bike[3];
      const showRiders = activeStage === 5;
      bikeRig.riders.forEach((r) => (r.visible = showRiders));
      bikeRig.dupatta.visible = showRiders;
      if (showRiders) {
        const spd = 1 + revLevel * 1.1;
        bikeRig.wheels.forEach((w) => (w.rotation.x += dt * 6 * spd));
        bikeRig.dupatta.rotation.y = Math.sin(elapsed * 9 * spd) * 0.25;
      }
    } else {
      bikeRig.group.visible = false;
    }

    // Andriea walking smoothly from gate (x=3.5) right to passenger door (x=0.9)
    if (herWalkingToCar && walkProgress < 1) {
      walkProgress = Math.min(1, walkProgress + dt * 0.68);
      herPickup.root.position.x = 3.5 - walkProgress * 2.55;
      herPickup.legL.rotation.x = Math.sin(elapsed * 12) * 0.45;
      herPickup.legR.rotation.x = -Math.sin(elapsed * 12) * 0.45;
      if (walkProgress >= 1) {
        herPickup.root.visible = false;
        carRig.herInside.visible = true;
      }
    }

    // Update subtle 3D pulsing beacon ring on current quest object
    const activeTarget = questTargets[QUESTS[questIdx].id];
    if (activeTarget) {
      beaconRing.visible = true;
      activeTarget.getWorldPosition(beaconRing.position);
      beaconRing.position.y += 0.35;
      beaconRing.rotation.x = Math.PI / 2;
      const scalePulse = (hintBoost > 0 ? 1.35 : 0.95) + Math.sin(elapsed * 4.5) * 0.12;
      beaconRing.scale.setScalar(scalePulse);
      beaconRing.material.opacity = hintBoost > 0 ? 0.95 : 0.48 + Math.sin(elapsed * 4.5) * 0.2;
      if (hintBoost > 0) hintBoost -= dt;
    } else {
      beaconRing.visible = false;
    }

    // Ambient Props
    fanGroup.rotation.y += dt * 5.2;
    swayingTrees.forEach((tr) => {
      tr.mesh.rotation.z = Math.sin(elapsed * 1.4 + tr.phase) * 0.025;
    });
    if (alarmRinging) alarmGroup.rotation.z = Math.sin(elapsed * 26) * 0.14;
    else alarmGroup.rotation.z *= 0.85;

    hearts3d.forEach((h) => {
      if (!h.mesh.visible) return;
      h.mesh.position.y = h.baseY + Math.sin(elapsed * 2.4 + h.phase) * 0.3;
      h.mesh.rotation.y += dt * 1.8;
    });

    redDoorPivot.rotation.y += ((doorOpen ? -Math.PI * 0.62 : 0) - redDoorPivot.rotation.y) * Math.min(1, dt * 6);
    if (candleLit) {
      flameMesh.scale.y = 0.9 + Math.sin(elapsed * 18) * 0.15;
      candleLight.intensity = 2.6 + Math.sin(elapsed * 15) * 0.4;
    }
    gLid.position.y += ((giftOpened ? 0.82 : 0.48) - gLid.position.y) * Math.min(1, dt * 6);
    gLid.rotation.z += ((giftOpened ? -0.58 : 0) - gLid.rotation.z) * Math.min(1, dt * 6);

    // Theater Screen
    if (activeStage === 6) {
      const grad = sctx.createLinearGradient(0, 0, 640, 360);
      grad.addColorStop(0, theaterLit ? "#2a1647" : "#110b1f");
      grad.addColorStop(1, theaterLit ? "#4b1f48" : "#17142b");
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, 640, 360);
      for (let i = 0; i < 22; i++) {
        const sx = (i * 73 + elapsed * 18) % 640;
        const sy = 50 + Math.sin(elapsed * 1.5 + i) * 110 + 130;
        sctx.fillStyle = "rgba(255, 224, 160, 0.55)";
        sctx.beginPath();
        sctx.arc(sx, sy, (i % 3) + 1.5, 0, Math.PI * 2);
        sctx.fill();
      }
      sctx.fillStyle = "#ffe8d6";
      sctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
      sctx.textAlign = "center";
      sctx.fillText(theaterLit ? "For You, Andriea ♥" : "Tap Screen to Light Up Our Story", 320, 168);
      sctx.fillStyle = "#f9bec7";
      sctx.font = '600 24px "Caveat", cursive';
      sctx.fillText(theaterLit ? "Every frame brighter because of you" : "Tap screen ✨", 320, 214);
      screenTex.needsUpdate = true;
    }

    // Floating Sky Gallery & Fireworks
    if (activeStage === 8) {
      skyPhotoMeshes.forEach((fg) => {
        fg.position.y = fg.userData.baseY + Math.sin(elapsed * 1.1 + fg.userData.phase) * 0.25;
      });
      if (elapsed - lastFirework > 1.4) {
        lastFirework = elapsed;
        spawn3DBurst(new THREE.Vector3((Math.random() - 0.5) * 12, 7.5 + Math.random() * 4, -402), 75, 0.23);
      }
    }

    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.life -= dt * 0.72;
      b.parts.forEach((p) => {
        p.mesh.position.x += p.vx;
        p.mesh.position.y += p.vy;
        p.mesh.position.z += p.vz;
        p.vy -= dt * 0.28;
        p.mesh.material.opacity = Math.max(0, b.life);
      });
      if (b.life <= 0) {
        scene.remove(b.group);
        bursts.splice(i, 1);
      }
    }

    renderer.render(scene, camera);
  }

  window.addEventListener("resize", updateResponsiveFov);
  animate();
}

/* ==========================================================================
   MODALS & UI HELPERS
   ========================================================================== */
let activeModalCallback = null;
let typewriterTimer = null;

function openModal(id, onClose = null) {
  const m = document.getElementById(id);
  if (!m) return;
  activeModalCallback = onClose;
  m.hidden = false;
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (!m || m.hidden) return;
  m.hidden = true;
  if (id === "letter-modal") clearInterval(typewriterTimer);
  const cb = activeModalCallback;
  activeModalCallback = null;
  if (typeof cb === "function") cb();
}

function openSkyPhotoModal(idx) {
  const item = SKY_GALLERY_ITEMS[idx];
  if (!item) return;
  audio.playChime();
  document.getElementById("sky-photo-tag").textContent = `✨ Memory ${idx + 1} of ${SKY_GALLERY_ITEMS.length} in the Stars`;
  document.getElementById("sky-photo-title").textContent = item.title;
  document.getElementById("sky-photo-poem").textContent = item.poem;
  const wrap = document.getElementById("sky-photo-img-wrap");
  wrap.innerHTML = "";
  const img = new Image();
  img.src = item.src;
  img.alt = item.title;
  wrap.appendChild(img);
  openModal("sky-photo-modal");
}

function startLetterTypewriter() {
  const body = document.getElementById("letter-typewriter-body");
  const skip = document.getElementById("letter-skip-btn");
  if (!body) return;
  clearInterval(typewriterTimer);
  let i = 0;
  body.textContent = "";
  if (skip) skip.style.visibility = "visible";

  typewriterTimer = setInterval(() => {
    i += 2;
    body.textContent = POETIC_FINALE_NOTE.slice(0, i);
    body.scrollTop = body.scrollHeight;
    if (i >= POETIC_FINALE_NOTE.length) {
      clearInterval(typewriterTimer);
      if (skip) skip.style.visibility = "hidden";
    }
  }, 20);
}

function hydrateModals() {
  document.getElementById("opening-note-text").textContent =
    "Happy Birthday, Andriea! Every moment in this world is waiting for you to discover it. ♥";

  document.getElementById("karunya-photo-slot").innerHTML =
    `<img src="./assets/photos/photo6.jpg" alt="Our college days memory" />`;
  document.getElementById("karunya-memory-note").textContent =
    "Between classes, green Siruvani hills, and steaming CCD cups — you turned ordinary college days into my favorite chapters.";
  document.getElementById("karunya-memory-caption").textContent = "Guilty of making every day brighter ♥";

  document.getElementById("red-door-modal-photo").innerHTML =
    `<img src="./assets/photos/photo9.jpg" alt="Sitting together outside the cafe door" />`;
  document.getElementById("polaroid-modal-title").textContent = "Right Where I Belong";
  document.getElementById("red-door-memory-note").textContent =
    "Sitting beside you outside a warm cafe door, bouquet in hand, looking at the only person who ever truly healed my heart.";

  document.getElementById("finale-romantic-note").textContent = POETIC_FINALE_NOTE;

  document.getElementById("letter-skip-btn")?.addEventListener("click", () => {
    clearInterval(typewriterTimer);
    document.getElementById("letter-typewriter-body").textContent = POETIC_FINALE_NOTE;
    document.getElementById("letter-skip-btn").style.visibility = "hidden";
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => closeModal(el.dataset.closeModal));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".story-modal:not([hidden])").forEach((m) => closeModal(m.id));
    }
  });
}

function initAudioButtons() {
  const btn = document.getElementById("bgm-toggle");
  btn?.addEventListener("click", () => {
    audio.setMuted(audio.isPlaying);
  });
}

document.addEventListener("DOMContentLoaded", initGameWorld);
