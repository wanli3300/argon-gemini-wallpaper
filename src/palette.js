// PROJECT ARGON // GEMINI — Dual-Theme Palette, Responsive 21:9/16:9/32:9 Layout Solver,
// Strictly Periodic State, Deterministic Paper Grain & Unified 128-Bin Stereo Audio Bridge.
// Adapted from 高锰酸猫 / @ZipZipPipe (ricedebucat-glitch/h5-wallpapers, CC BY-NC 4.0).

const BASE_H = 1440;
const DEFAULT_W = 3440;
const LOOP_SECONDS = 36.0; // Calm 36.0s exact seamless periodic cycle
const TAU = Math.PI * 2;
const NUM_HORIZON_BARS = 74;

const PALETTES = {
  day: {
    id: "day",
    isDark: false,
    paper: "#F4F1EC",
    paperWhite: "#F6F4FA",
    ink: "#141729",
    inkSoft: "rgba(20, 23, 41, 0.72)",
    inkMuted: "rgba(20, 23, 41, 0.36)",
    inkGrid: "rgba(20, 23, 41, 0.065)",
    inkRuler: "rgba(20, 23, 41, 0.22)",
    inkBarBg: "rgba(20, 23, 41, 0.16)",
    inkScopeBorder: "rgba(20, 23, 41, 0.26)",
    scopeFill: "rgba(255, 255, 255, 0.44)",
    watermark: "rgba(20, 23, 41, 0.072)",
    cross: "rgba(86, 78, 184, 0.22)",
    conveyorBg: "rgba(86, 78, 184, 0.065)",
    conveyorChev: "rgba(86, 78, 184, 0.30)",
    tickerBg: "rgba(20, 23, 41, 0.055)",
    tickerText: "rgba(20, 23, 41, 0.36)",
    indigo: "#564EB8",
    indigoDeep: "#342E7A",
    indigoText: "#564EB8",
    cyan: "#1FB6F0",
    cyanBright: "#5CE1FF",
    magenta: "#DE4EC8",
    magentaBright: "#FF6EE6",
    beamDark: "#141729",
    wedgeDark: "#141729",
    haloDark: "#141729",
    haloDash: "rgba(86, 78, 184, 0.48)",
    hexRing: "rgba(222, 78, 200, 0.32)",
    spineText: "rgba(244, 241, 236, 0.92)",
    spineDim: "rgba(244, 241, 236, 0.22)",
    spineRule: "rgba(244, 241, 236, 0.55)",
    scopeAxis: "rgba(86, 78, 184, 0.16)",
    pillText: "#F4F1EC",
  },
  noc: {
    id: "noc",
    isDark: true,
    paper: "#0B0E1D",
    paperWhite: "#12162B",
    ink: "#F4F1EC",
    inkSoft: "rgba(244, 241, 236, 0.84)",
    inkMuted: "rgba(244, 241, 236, 0.46)",
    inkGrid: "rgba(56, 212, 255, 0.070)",
    inkRuler: "rgba(244, 241, 236, 0.24)",
    inkBarBg: "rgba(244, 241, 236, 0.18)",
    inkScopeBorder: "rgba(56, 212, 255, 0.34)",
    scopeFill: "rgba(18, 23, 46, 0.66)",
    watermark: "rgba(115, 107, 232, 0.115)",
    cross: "rgba(56, 212, 255, 0.30)",
    conveyorBg: "rgba(115, 107, 232, 0.12)",
    conveyorChev: "rgba(92, 225, 255, 0.34)",
    tickerBg: "rgba(115, 107, 232, 0.12)",
    tickerText: "rgba(244, 241, 236, 0.48)",
    indigo: "#3A338F",
    indigoDeep: "#201B56",
    indigoText: "#8C85FF",
    cyan: "#38D4FF",
    cyanBright: "#8CE8FF",
    magenta: "#FF6EE6",
    magentaBright: "#FFA3F0",
    beamDark: "#191E38",
    wedgeDark: "#151930",
    haloDark: "#060811",
    haloDash: "rgba(92, 225, 255, 0.52)",
    hexRing: "rgba(255, 110, 230, 0.42)",
    spineText: "rgba(244, 241, 236, 0.94)",
    spineDim: "rgba(244, 241, 236, 0.20)",
    spineRule: "rgba(92, 225, 255, 0.52)",
    scopeAxis: "rgba(92, 225, 255, 0.20)",
    pillText: "#0B0E1D",
  },
};

function wrap01(v) {
  return ((v % 1) + 1) % 1;
}

function clamp(v, a = 0, b = 1) {
  return v < a ? a : v > b ? b : v;
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

function easeOutExpo(t) {
  const x = clamp01(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

function hash1(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function drawFourStar(ctx, x, y, rOut, rIn, rot, fill, stroke, lw) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? rOut : rIn;
    const a = (i * Math.PI) / 4;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke && lw) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  ctx.restore();
}

// Responsive layout solver:
// - Logical H fixed at 1440px
// - W = 3440 on 21:9 (u = 1.0 -> 1:1 faithful to original Argon 3440x1440!)
// - W = 2560 on 16:9 (u = 0.0 -> zero black bars, clean full-bleed 2K!)
// - W up to 4200 on 32:9 (u > 1.0 -> graceful ultrawide expansion)
function computeLayout(W, H, imgAspect = 2304 / 1728) {
  const u = clamp((W - 2560) / (3440 - 2560), 0, 1.35);
  const u01 = clamp(u, 0, 1);

  // Right Indigo Spine anchored flush to W
  const spineW = Math.round(lerp(218, 274, u01));
  const spineX = W - spineW;

  // Left HUD block anchored cleanly to left edge
  const hudScale = lerp(0.84, 1.0, u01);
  const lx = Math.round(lerp(64, 94, u01));
  const topCrossX = Math.round(lerp(56, 82, u01));

  // Hero character (Neon Gemini) anchored cleanly to the right gallery
  // At 3440 (u=1): charXBase = 1290 (1:1 original!); at 2560 (u=0): charXBase = 710 (exact same ~69% face framing!)
  const charH = Math.round(lerp(1335, 1360, u01));
  const charW = imgAspect * charH;
  const charXBase = Math.round(W - lerp(1850, 2150, u01) + Math.max(0, u - 1) * 160);
  const charYBase = Math.round(lerp(136, 124, u01));

  // Shared shift delta relative to original 3440 hero anchor (1290) so disk, beams, conveyor, wedges stay locked to Gemini!
  const heroDx = charXBase - 1290;

  // Face sanctuary ellipse (for optional 45° semantic inversion sweep — protects blank face & goggles!)
  const faceX = charXBase + charW * 0.56;
  const faceY = charYBase + charH * 0.30;
  const faceRx = 275;
  const faceRy = 315;

  // Browser-only interactive audio pills (hidden in Wallpaper Engine)
  const uiButtons = {
    micBtn: { x: lx, y: 186, w: 228, h: 36 },
    demoBtn: { x: lx + 242, y: 186, w: 162, h: 36 },
  };

  return {
    W,
    H,
    u,
    u01,
    spineW,
    spineX,
    hudScale,
    lx,
    topCrossX,
    charH,
    charW,
    charXBase,
    charYBase,
    heroDx,
    faceX,
    faceY,
    faceRx,
    faceRy,
    uiButtons,
  };
}

// Compute hero + torch + halo + astrolabe center coordinates for frame phase p and mouse parallax (mx, my)
function computeGeometry(L, p, mx, my) {
  const t2pi = p * TAU;
  const floatY = Math.sin(t2pi) * 9;
  const floatX = Math.cos(t2pi) * 4;
  const charX = L.charXBase + floatX + mx * 20;
  const charY = L.charYBase + floatY + my * 12;

  return {
    floatX,
    floatY,
    heroOffX: floatX + mx * 20,
    heroOffY: floatY + my * 12,
    charRect: { x: charX, y: charY, w: L.charW, h: L.charH },
    charCenter: { x: charX + L.charW * 0.58, y: charY + L.charH * 0.44 },
    torch: { x: charX + L.charW * 0.185, y: charY + L.charH * 0.242 },
    halo: {
      cx: charX + L.charW * 0.620,
      cy: charY - 20,
      rx: 298 * (L.charH / 1360),
      ry: 43 * (L.charH / 1360),
      tilt: 0.08 + Math.sin(t2pi) * 0.025,
    },
  };
}

// Strictly periodic state solver (exact p=0 === p=1 bit-identical loop!)
function computeArgonState(pRaw, sweepEnabled = false) {
  const p = wrap01(pRaw);
  // Optional 45° semantic inversion sweep once per 36s cycle (p in [0.68, 0.88])
  let sweepProgress = 0;
  let sweepActive = false;
  if (sweepEnabled && p >= 0.68 && p <= 0.88) {
    const u = (p - 0.68) / 0.20;
    sweepProgress = Math.pow(Math.sin(u * Math.PI), 1.15);
    sweepActive = sweepProgress > 0.002;
  }
  return { p, t2pi: p * TAU, sweepProgress, sweepActive };
}

// Deterministic fine-art paper grain tile (separate light & dark tiles so Nocturne grain looks crisp, never invisible!)
function createPaperGrainPattern(ctx, isDark) {
  const size = 256;
  const oc = document.createElement("canvas");
  oc.width = size;
  oc.height = size;
  const octx = oc.getContext("2d");
  const img = octx.createImageData(size, size);
  const d = img.data;
  let seed = isDark ? 0x41a9c217 : 12062026;
  for (let i = 0; i < d.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const r = seed / 4294967296;
    if (isDark) {
      const bright = r > 0.5;
      d[i] = bright ? 225 : 8;
      d[i + 1] = bright ? 235 : 10;
      d[i + 2] = bright ? 255 : 22;
      d[i + 3] = Math.round(Math.abs(r - 0.5) * 2 * 255);
    } else {
      const v = 214 + Math.floor(r * 42);
      d[i] = v;
      d[i + 1] = v - 2;
      d[i + 2] = v - 6;
      d[i + 3] = 255;
    }
  }
  octx.putImageData(img, 0, 0);
  return ctx.createPattern(oc, "repeat");
}

// Unified 128-bin Stereo Audio Bridge (parity with OPUS 5.5 v11b):
// - WASAPI silence noise gate (zero silent twitching!)
// - Low-volume adaptive AGC (0.06 floor -> quiet desktop volume pops vividly!)
// - NaN / Infinity / 64-bin mono safety
// - Deterministic periodic demo mode (p=0 === p=1 bit-identical!)
// - Browser Web Audio fallback (mic / desktop tab capture outside Wallpaper Engine)
class ArgonAudioBridge {
  constructor() {
    this.sourceMode = "idle"; // "idle" | "we" | "web" | "demo"
    this.rawLeft = new Float32Array(64);
    this.rawRight = new Float32Array(64);
    this.smoothLeft = new Float32Array(64);
    this.smoothRight = new Float32Array(64);
    this.bins64 = new Float32Array(64);
    this.horizonBars = new Float32Array(NUM_HORIZON_BARS);
    this.horizonPeaks = new Float32Array(NUM_HORIZON_BARS);
    this.horizonVel = new Float32Array(NUM_HORIZON_BARS);
    this.eq36 = new Float32Array(36);
    this.eq36Peak = new Float32Array(36);
    this.torchShocks = [];
    this.diskRipples = [];

    this.bass = 0;
    this.prevBass = 0;
    this.bassPulse = 0;
    this.mid = 0;
    this.midSmooth = 0;
    this.high = 0;
    this.rms = 0;
    this.leftVU = 0.045;
    this.rightVU = 0.045;
    this.liveMix = 0;
    this.agcEnv = 0.14;
    this.splDb = 52.0;
    this.peakHz = 0;
    this.lastFeedAge = 999;
    this.shockCooldown = 0;
    this.sparkTimer = 0;
    this.sparkStep = 0;
    this.manualArc = 0;

    this.webCtx = null;
    this.analyser = null;
    this.freqBuf = null;
    this.mediaStream = null;
  }

  sanitizeSample(v) {
    if (typeof v !== "number" || !Number.isFinite(v) || v <= 0) return 0;
    const capped = v > 4.0 ? 4.0 : v;
    return capped <= 1.0 ? capped : 1.0 + Math.tanh((capped - 1.0) * 0.7) * 0.55;
  }

  feed(audioArray) {
    if (!audioArray || typeof audioArray.length !== "number" || audioArray.length === 0) return;
    const len = audioArray.length;
    let sum = 0;
    if (len >= 128) {
      for (let i = 0; i < 64; i++) {
        const lv = this.sanitizeSample(audioArray[i]);
        const rv = this.sanitizeSample(audioArray[i + 64]);
        this.rawLeft[i] = lv;
        this.rawRight[i] = rv;
        sum += lv + rv;
      }
    } else if (len >= 64) {
      for (let i = 0; i < 64; i++) {
        const mv = this.sanitizeSample(audioArray[i]);
        this.rawLeft[i] = mv;
        this.rawRight[i] = mv;
        sum += mv * 2;
      }
    } else {
      for (let i = 0; i < 64; i++) {
        const idx = Math.min(len - 1, Math.floor((i / 64) * len));
        const mv = this.sanitizeSample(audioArray[idx]);
        this.rawLeft[i] = mv;
        this.rawRight[i] = mv;
        sum += mv * 2;
      }
    }
    // WASAPI silence gate: reject tiny inaudible loopback floor
    if (sum > 0.020) {
      this.lastFeedAge = 0;
      this.sourceMode = "we";
    }
  }

  triggerManualArc() {
    this.manualArc = 1.0;
    this.bassPulse = Math.max(this.bassPulse, 0.85);
    this.torchShocks.push({
      rad: 26,
      alpha: 0.92,
      speed: 380,
      rot: Math.PI / 4 + (this.torchShocks.length % 2) * 0.32,
      colorIdx: this.torchShocks.length % 2,
      lw: 4.5,
    });
    if (this.torchShocks.length > 6) this.torchShocks.shift();
    this.diskRipples.push({ r: 236, alpha: 0.72, speed: 300 });
    if (this.diskRipples.length > 4) this.diskRipples.shift();
  }

  // Strictly periodic musical demo spectrum (exact integer cycles per LOOP_SECONDS -> p=0 === p=1!)
  fillDemoSpectrum(pRaw, sensitivity = 1.25) {
    const p = wrap01(pRaw);
    const ang = p * TAU;
    const sens = clamp(sensitivity || 1.25, 0.2, 3.0);
    // Exact 48 beats per 36s loop (80 BPM!) -> exact integer period
    const beat = p * 48;
    const beatFrac = beat % 1;
    const beatIdx = Math.floor(beat) % 48;
    const kickEnv = beatIdx % 2 === 0 ? Math.exp(-beatFrac * 3.8) : Math.exp(-beatFrac * 5.8) * 0.45;
    const snareEnv = beatIdx % 2 === 1 ? Math.exp(-beatFrac * 4.5) * 0.88 : 0;
    const synthPad = 0.50 + 0.32 * Math.sin(ang * 5) + 0.20 * Math.cos(ang * 10);

    let sumL = 0, sumR = 0;
    for (let i = 0; i < 64; i++) {
      const f = i / 63;
      const subBass = Math.exp(-i * 0.20) * (0.20 + kickEnv * 0.92);
      const leadSynth = Math.exp(-Math.pow((f - 0.28 - 0.11 * Math.sin(ang * 6)) / 0.15, 2)) * synthPad * 0.82;
      const arpHarmonic = Math.exp(-Math.pow((f - 0.58 + 0.09 * Math.cos(ang * 9)) / 0.13, 2)) * (0.34 * synthPad + snareEnv * 0.72);
      const airSparkle = f > 0.62 ? (0.14 + 0.30 * Math.abs(Math.sin(ang * 24 + i * 0.85))) * (0.38 + snareEnv * 0.68) : 0;
      const stereoPan = 0.22 * Math.sin(ang * 8 + f * 5.2);
      const val = clamp01(subBass + leadSynth + arpHarmonic + airSparkle);
      const eqBoost = 0.94 + f * 0.64;
      const tL = clamp01(Math.pow(clamp01(val * (1 + stereoPan)), 0.72) * 1.18 * sens * eqBoost);
      const tR = clamp01(Math.pow(clamp01(val * (1 - stereoPan)), 0.72) * 1.18 * sens * eqBoost);
      this.rawLeft[i] = val;
      this.rawRight[i] = val;
      this.smoothLeft[i] = tL;
      this.smoothRight[i] = tR;
      this.bins64[i] = (tL + tR) * 0.5;
      sumL += tL * tL;
      sumR += tR * tR;
    }
    this._smoothBins64();

    const rmsL = Math.sqrt(sumL / 64);
    const rmsR = Math.sqrt(sumR / 64);
    this.rms = (rmsL + rmsR) * 0.5;
    this.liveMix = 1.0;
    this.leftVU = clamp(Math.pow(rmsL * 1.28, 0.82), 0.045, 1.0);
    this.rightVU = clamp(Math.pow(rmsR * 1.28, 0.82), 0.045, 1.0);
    this._computeBands();
    this.bassPulse = clamp01(kickEnv * 0.82);
    this.splDb = clamp(52.0 + Math.pow(this.rms, 0.66) * 39.0 + this.bassPulse * 8.5, 52.0, 99.9);
    this.sparkStep = Math.floor(p * 360) % 360;

    // Periodic deterministic shockwaves & disk ripples
    this.torchShocks.length = 0;
    this.diskRipples.length = 0;
    for (let k = 0; k < 2; k++) {
      const cyc = wrap01(p * 24 + k * 0.5);
      const rad = 28 + cyc * 320;
      const alpha = (1 - cyc) * 0.82;
      if (alpha > 0.03) {
        this.torchShocks.push({
          rad,
          alpha,
          speed: 0,
          rot: Math.PI / 4 + k * 0.32,
          colorIdx: k % 2,
          lw: 3.4 * (1 - cyc * 0.5),
        });
        this.diskRipples.push({ r: 236 + cyc * 240, alpha: (1 - cyc) * 0.62, speed: 0 });
      }
    }

    for (let i = 0; i < NUM_HORIZON_BARS; i++) {
      const u = i / (NUM_HORIZON_BARS - 1);
      const bp = Math.pow(u, 1.12) * 62;
      const bi = Math.floor(bp);
      const v = lerp(this.bins64[bi], this.bins64[Math.min(63, bi + 1)], bp - bi);
      this.horizonBars[i] = v;
      this.horizonPeaks[i] = clamp01(v + 0.08);
      this.horizonVel[i] = 0;
    }
    for (let i = 0; i < 36; i++) {
      const bp = Math.pow(i / 35, 1.18) * 62;
      const bi = Math.floor(bp);
      const v = lerp(this.bins64[bi], this.bins64[Math.min(63, bi + 1)], bp - bi);
      this.eq36[i] = v;
      this.eq36Peak[i] = clamp01(v + 0.08);
    }
  }

  _smoothBins64() {
    for (let i = 1; i < 63; i++) {
      this.bins64[i] = this.bins64[i - 1] * 0.22 + this.bins64[i] * 0.56 + this.bins64[i + 1] * 0.22;
    }
  }

  _computeBands() {
    let bSum = 0, mSum = 0, hSum = 0, bestI = 0, bestV = -1;
    for (let i = 0; i < 64; i++) {
      const v = this.bins64[i];
      if (i < 7) bSum += v;
      else if (i < 28) mSum += v;
      else hSum += v;
      if (v > bestV) { bestV = v; bestI = i; }
    }
    this.bass = bSum / 7;
    this.mid = mSum / 21;
    this.high = hSum / 36;
    this.midSmooth = this.mid;
    this.peakHz = bestV > 0.06 ? Math.round(55 * Math.pow(240, bestI / 63)) : 0;
  }

  step(dtSec, timeSec, sensitivity) {
    const dt = clamp(dtSec || 0.016, 0.001, 0.05);
    const sens = clamp(sensitivity || 1.25, 0.2, 3.0);
    this.lastFeedAge += dt;
    this.manualArc *= Math.exp(-dt * 4.2);

    if (this.sourceMode === "web" && this.analyser && this.freqBuf) {
      this.analyser.getByteFrequencyData(this.freqBuf);
      for (let i = 0; i < 64; i++) {
        const idxA = Math.min(127, Math.floor(Math.pow(i / 63, 1.35) * 96));
        const idxB = Math.min(127, idxA + 1);
        this.rawLeft[i] = Math.max(0, (this.freqBuf[idxA] - 14) / 225);
        this.rawRight[i] = Math.max(0, (this.freqBuf[idxB] - 14) / 225);
      }
      this.lastFeedAge = 0;
    } else if (this.sourceMode === "demo") {
      this.fillDemoSpectrum((timeSec / LOOP_SECONDS) % 1, sens);
      return;
    } else if (this.sourceMode === "idle" || (this.sourceMode === "we" && this.lastFeedAge > 1.2)) {
      if (this.sourceMode === "we" && this.lastFeedAge > 1.2) this.sourceMode = "idle";
      this.rawLeft.fill(0);
      this.rawRight.fill(0);
    }

    // Rolling low-volume adaptive AGC (0.06 floor -> quiet desktop volume pops cleanly!)
    let rawPeak = 0;
    for (let i = 0; i < 52; i++) {
      const m = (this.rawLeft[i] + this.rawRight[i]) * 0.5;
      if (m > rawPeak) rawPeak = m;
    }
    const kAgc = 1 - Math.exp(-dt / (rawPeak > this.agcEnv ? 0.28 : 2.6));
    this.agcEnv = clamp(this.agcEnv + (Math.max(0.06, rawPeak) - this.agcEnv) * kAgc, 0.06, 1.35);
    const agcLift = clamp(Math.pow(0.32 / this.agcEnv, 0.40), 0.74, 1.98);

    const atk = 1 - Math.exp(-dt * 28.0);
    const rel = 1 - Math.exp(-dt * 7.8);
    let sumL = 0, sumR = 0;
    for (let i = 0; i < 64; i++) {
      const eqBoost = 0.94 + (i / 63) * 0.68;
      const rL = this.rawLeft[i];
      const rR = this.rawRight[i];
      // Strict WASAPI background hiss gate (0.0045 threshold!)
      const compL = rL > 0.0045 ? Math.pow(rL - 0.0035, 0.68) * 1.40 : 0;
      const compR = rR > 0.0045 ? Math.pow(rR - 0.0035, 0.68) * 1.40 : 0;
      const targetL = clamp01(compL * sens * agcLift * eqBoost);
      const targetR = clamp01(compR * sens * agcLift * eqBoost);

      const curL = this.smoothLeft[i];
      const curR = this.smoothRight[i];
      this.smoothLeft[i] = curL + (targetL - curL) * (targetL > curL ? atk : rel);
      this.smoothRight[i] = curR + (targetR - curR) * (targetR > curR ? atk : rel);
      this.bins64[i] = (this.smoothLeft[i] + this.smoothRight[i]) * 0.5;
      sumL += this.smoothLeft[i] * this.smoothLeft[i];
      sumR += this.smoothRight[i] * this.smoothRight[i];
    }
    this._smoothBins64();

    const rmsL = Math.sqrt(sumL / 64);
    const rmsR = Math.sqrt(sumR / 64);
    this.rms = (rmsL + rmsR) * 0.5;

    // Smooth analog flywheel gate (zero popping, dead silent on WASAPI hiss!)
    const targetLive = (rawPeak > 0.006 && this.rms > 0.020) ? clamp01((this.rms - 0.016) / 0.068) : 0;
    const liveRate = targetLive > this.liveMix ? 4.8 : 1.05;
    this.liveMix += (targetLive - this.liveMix) * (1 - Math.exp(-dt * liveRate));

    const idleL = 0.045;
    const idleR = 0.045;
    const tVuL = Math.max(idleL, clamp01(Math.pow(rmsL * 1.24, 0.84)));
    const tVuR = Math.max(idleR, clamp01(Math.pow(rmsR * 1.24, 0.84)));
    const vuAtk = 1 - Math.exp(-dt * 15.0);
    const vuRel = 1 - Math.exp(-dt * 5.0);
    this.leftVU += (tVuL - this.leftVU) * (tVuL > this.leftVU ? vuAtk : vuRel);
    this.rightVU += (tVuR - this.rightVU) * (tVuR > this.rightVU ? vuAtk : vuRel);

    let bSum = 0, mSum = 0, hSum = 0, bestI = 0, bestV = -1;
    for (let i = 0; i < 64; i++) {
      const v = this.bins64[i];
      if (i < 7) bSum += v;
      else if (i < 28) mSum += v;
      else hSum += v;
      if (v > bestV) { bestV = v; bestI = i; }
    }
    this.bass = bSum / 7;
    this.mid = mSum / 21;
    this.high = hSum / 36;
    this.midSmooth += (this.mid - this.midSmooth) * (1 - Math.exp(-dt * 9.5));
    this.peakHz = this.liveMix > 0.08 && bestV > 0.06 ? Math.round(55 * Math.pow(240, bestI / 63)) : 0;

    const bassRise = Math.max(0, this.bass - this.prevBass);
    this.prevBass = this.bass;
    this.bassPulse = Math.max(this.bassPulse * Math.exp(-dt * 7.6), clamp01(bassRise * 3.8));

    const targetDb = clamp(52.0 + this.liveMix * (Math.pow(this.rms, 0.64) * 39.0 + this.bassPulse * 8.9), 52.0, 99.9);
    this.splDb += (targetDb - this.splDb) * (1 - Math.exp(-dt * 8.0));

    this.sparkTimer += dt * lerp(3.2, 16.0 + this.rms * 24.0, this.liveMix);
    this.sparkStep = Math.floor(this.sparkTimer);

    this.shockCooldown = Math.max(0, this.shockCooldown - dt);
    if (this.liveMix > 0.12 && this.bassPulse > 0.15 && this.bass > 0.14 && this.shockCooldown <= 0) {
      this.torchShocks.push({
        rad: 26,
        alpha: Math.min(0.92, 0.40 + this.bassPulse * 0.68),
        speed: 230 + this.bass * 240,
        rot: Math.PI / 4 + (this.torchShocks.length % 2) * 0.32,
        colorIdx: this.torchShocks.length % 2,
        lw: 2.6 + this.bass * 3.0,
      });
      if (this.torchShocks.length > 6) this.torchShocks.shift();
      this.diskRipples.push({ r: 236, alpha: 0.66, speed: 190 + this.bass * 180 });
      if (this.diskRipples.length > 4) this.diskRipples.shift();
      this.shockCooldown = 0.145;
    }

    for (let i = this.torchShocks.length - 1; i >= 0; i--) {
      const sh = this.torchShocks[i];
      sh.rad += sh.speed * dt;
      sh.alpha -= dt * 0.72;
      if (sh.alpha <= 0.01 || sh.rad > 420) this.torchShocks.splice(i, 1);
    }
    for (let i = this.diskRipples.length - 1; i >= 0; i--) {
      const dr = this.diskRipples[i];
      dr.r += dr.speed * dt;
      dr.alpha -= dt * 0.55;
      if (dr.alpha <= 0.01 || dr.r > 520) this.diskRipples.splice(i, 1);
    }

    for (let i = 0; i < NUM_HORIZON_BARS; i++) {
      const u = i / (NUM_HORIZON_BARS - 1);
      const bp = Math.pow(u, 1.12) * 62;
      const bi = Math.floor(bp);
      const specVal = lerp(this.bins64[bi], this.bins64[Math.min(63, bi + 1)], bp - bi);
      const idleVal = 0.022;
      const val = Math.max(idleVal, specVal * this.liveMix);
      this.horizonBars[i] = val;
      if (val >= this.horizonPeaks[i]) {
        this.horizonPeaks[i] = val;
        this.horizonVel[i] = 0;
      } else {
        this.horizonVel[i] += dt * 0.55;
        this.horizonPeaks[i] = Math.max(val, this.horizonPeaks[i] - this.horizonVel[i] * dt);
      }
    }

    for (let i = 0; i < 36; i++) {
      const bp = Math.pow(i / 35, 1.18) * 62;
      const bi = Math.floor(bp);
      const specVal = lerp(this.bins64[bi], this.bins64[Math.min(63, bi + 1)], bp - bi);
      const idleEq = 0.075;
      const v = Math.max(idleEq, specVal * this.liveMix);
      this.eq36[i] = v;
      this.eq36Peak[i] = v >= this.eq36Peak[i] ? v : Math.max(v, this.eq36Peak[i] - dt * 0.28);
    }
  }
}
