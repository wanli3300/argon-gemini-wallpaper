// Music-Reactive Welding Torch Plasma Arc, Floating Neon Stars,
// Optional 74-Bar Bottom-Horizon Plasma Wave, Foreground 45° Blades,
// Toggleable Negative-Space Paper Cutouts & Vernier Rulers (Daylight & Nocturne aware).

function drawWeldingArcFX(ctx, L, torchX, torchY, st, pal, audio) {
  const { spineX } = L;
  const p = st.p;
  const t2pi = st.t2pi;
  const live = Math.max(audio.liveMix, audio.manualArc);
  const bass = audio.bass * live + audio.manualArc * 0.7;
  const mid = audio.mid * live;
  const high = audio.high * live;
  const flare = 0.35 + bass * 1.25 + mid * 0.65;
  const stepQ = audio.sparkStep;

  ctx.save();
  ctx.translate(torchX, torchY);

  // 1. Industrial targeting brackets contracting on bass kicks
  const brkR = 84 - audio.bassPulse * 20 + Math.sin(t2pi * 2) * 5;
  ctx.strokeStyle = pal.ink;
  ctx.lineWidth = 2.8;
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate(i * (Math.PI / 2) + Math.PI / 4 + Math.sin(t2pi) * 0.14);
    ctx.beginPath();
    ctx.moveTo(brkR - 16, -13);
    ctx.lineTo(brkR, -13);
    ctx.lineTo(brkR, 13);
    ctx.lineTo(brkR - 16, 13);
    ctx.stroke();
    ctx.restore();
  }

  // 2. Counter-rotating dashed reticle ring
  ctx.save();
  ctx.rotate(t2pi * 2);
  ctx.strokeStyle = pal.cyan;
  ctx.lineWidth = 2.8;
  ctx.setLineDash([18, 10, 5, 10]);
  ctx.beginPath();
  ctx.arc(0, 0, 56 + flare * 12, 0, TAU);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // 3. Audio-triggered expanding diamond shockwaves
  for (let i = 0; i < audio.torchShocks.length; i++) {
    const sh = audio.torchShocks[i];
    ctx.save();
    ctx.globalAlpha = clamp01(sh.alpha);
    ctx.rotate(sh.rot);
    ctx.strokeStyle = sh.colorIdx === 0 ? pal.cyan : pal.magenta;
    ctx.lineWidth = sh.lw * clamp01(sh.alpha + 0.25);
    ctx.strokeRect(-sh.rad * 0.5, -sh.rad * 0.5, sh.rad, sh.rad);
    ctx.restore();
  }

  // 4. Smooth liveMix-interpolated Electric Welding Lightning Filaments
  const maxArcs = 3 + Math.min(6, Math.ceil(live * (2 + bass * 4.5)));
  const powerScale = lerp(0.32, 0.65 + bass * 1.15 + high * 0.55, live);
  for (let i = 0; i < maxArcs; i++) {
    const arcAlpha = i < 3 ? lerp(0.72, 1.0, live) : clamp01(live * 2.2 - (i - 3) * 0.25);
    if (arcAlpha <= 0.02) continue;
    const baseAng = -Math.PI * 0.95 + (i / Math.max(1, maxArcs - 1)) * Math.PI * 1.15;
    const hSeed = stepQ * 13 + i * 71;
    const arcLen = (68 + hash1(hSeed) * 92) * powerScale;
    const segs = 5;

    ctx.save();
    ctx.globalAlpha = arcAlpha;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let s = 1; s <= segs; s++) {
      const f = s / segs;
      const jitter = (hash1(hSeed + s * 17) - 0.5) * 34 * powerScale * Math.sin(f * Math.PI);
      const px = Math.cos(baseAng) * arcLen * f - Math.sin(baseAng) * jitter;
      const py = Math.sin(baseAng) * arcLen * f + Math.cos(baseAng) * jitter;
      ctx.lineTo(px, py);
    }
    ctx.strokeStyle = i % 2 === 0 ? pal.cyan : pal.magenta;
    ctx.lineWidth = 2.6 + bass * 2.4;
    ctx.stroke();

    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }

  // 5. Flying vector spark streaks
  for (let i = 0; i < 10; i++) {
    const spAlpha = i < 4 ? lerp(0.55, 1.0, live) : clamp01(live * 1.6 - (i - 4) * 0.14);
    if (spAlpha <= 0.02) continue;
    const cyc = (p * 6 + i * 0.11) % 1;
    const ang = -Math.PI * 1.15 + (i / 10) * Math.PI * 1.45;
    const dist = 28 + easeOutExpo(cyc) * (120 + bass * 115);
    const len = (1 - cyc) * (14 + live * 6 + high * 28);
    if (len > 2) {
      ctx.save();
      ctx.globalAlpha = spAlpha;
      ctx.strokeStyle = i % 3 === 0 ? pal.magenta : pal.cyan;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * dist, Math.sin(ang) * dist);
      ctx.lineTo(Math.cos(ang) * (dist + len), Math.sin(ang) * (dist + len));
      ctx.stroke();
      ctx.restore();
    }
  }

  // 6. Welding core 4-point star
  drawFourStar(ctx, 0, 0, 38 + flare * 22, 9 + flare * 4.5, Math.sin(t2pi * 2) * 0.2, pal.cyan, pal.haloDark, 2.2);
  drawFourStar(ctx, 0, 0, 21 + flare * 11, 5, Math.PI / 4, "#FFFFFF");
  ctx.restore();

  // Floating Constructivist 4-point neon stars
  const floatingStars = [
    { x: torchX - 118, y: torchY - 82, r: 44, phase: 0.0, col: pal.cyan },
    { x: torchX - 156, y: torchY + 96, r: 31, phase: 1.8, col: pal.magenta },
    { x: spineX - 186, y: 285, r: 42, phase: 3.1, col: pal.cyan },
    { x: spineX - 126, y: 520, r: 24, phase: 4.4, col: pal.magenta },
  ];
  for (let i = 0; i < floatingStars.length; i++) {
    const stObj = floatingStars[i];
    const sy = stObj.y + Math.sin(t2pi * 2 + stObj.phase) * 15;
    const sx = stObj.x + Math.cos(t2pi + stObj.phase) * 8;
    const sc = 1 + bass * 0.28;
    drawFourStar(ctx, sx + 6, sy + 6, stObj.r * sc, stObj.r * 0.30 * sc, Math.sin(t2pi + stObj.phase) * 0.16, pal.haloDark);
    drawFourStar(ctx, sx, sy, stObj.r * sc, stObj.r * 0.30 * sc, Math.sin(t2pi + stObj.phase) * 0.16, stObj.col, "#FFFFFF", 2.4);
    drawFourStar(ctx, sx, sy, stObj.r * 0.45 * sc, stObj.r * 0.14 * sc, Math.sin(t2pi + stObj.phase) * 0.16, "#FFFFFF");
  }
}

function drawHorizonArcAudioWave(ctx, L, st, pal, audio) {
  const { W, H } = L;
  const u = st.p;
  const x0 = Math.round(W * 0.25);
  const x1 = Math.round(W * 0.73);
  const span = x1 - x0;
  const baseY = H - 12;
  const stepX = span / NUM_HORIZON_BARS;
  const barW = Math.max(4, stepX * 0.50);
  const maxRise = 185;

  ctx.save();
  const grad = ctx.createLinearGradient(x0, baseY - maxRise, x0, baseY);
  grad.addColorStop(0.0, "rgba(31, 182, 240, 0.28)");
  grad.addColorStop(0.55, "rgba(222, 78, 200, 0.18)");
  grad.addColorStop(1.0, "rgba(86, 78, 184, 0.04)");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(x0, baseY);
  for (let i = 0; i < NUM_HORIZON_BARS; i++) {
    const f = i / (NUM_HORIZON_BARS - 1);
    const env = 0.35 + 0.65 * Math.sin(f * Math.PI);
    const val = audio.horizonBars[i] * env;
    const vib = Math.sin(f * TAU * 6 - u * TAU * 10) * (2.5 + val * 15);
    ctx.lineTo(x0 + i * stepX + barW * 0.5, baseY - (6 + val * maxRise * 0.86) + vib);
  }
  ctx.lineTo(x1, baseY);
  ctx.closePath();
  ctx.fill();

  for (let i = 0; i < NUM_HORIZON_BARS; i++) {
    const f = i / (NUM_HORIZON_BARS - 1);
    const env = 0.35 + 0.65 * Math.sin(f * Math.PI);
    const val = audio.horizonBars[i] * env;
    const peak = audio.horizonPeaks[i] * env;
    const hBar = Math.max(4, val * maxRise);
    const peakH = Math.max(hBar + 4, peak * maxRise + 5);
    const bx = x0 + i * stepX;

    ctx.fillStyle = f < 0.34 ? pal.indigoText : f < 0.68 ? pal.cyan : pal.magenta;
    ctx.globalAlpha = 0.62 + clamp01(val * 1.4) * 0.36;
    ctx.fillRect(bx, baseY - hBar, barW, hBar);

    ctx.fillStyle = pal.ink;
    ctx.globalAlpha = 0.82;
    ctx.fillRect(bx, baseY - peakH - 3.5, barW, 3.5);
  }

  ctx.globalAlpha = 0.95;
  ctx.strokeStyle = pal.cyan;
  ctx.lineWidth = 3.0 + audio.rms * audio.liveMix * 2.4;
  ctx.beginPath();
  for (let i = 0; i < NUM_HORIZON_BARS; i++) {
    const f = i / (NUM_HORIZON_BARS - 1);
    const env = 0.35 + 0.65 * Math.sin(f * Math.PI);
    const val = audio.horizonBars[i] * env;
    const vib = Math.sin(f * TAU * 6 - u * TAU * 10) * (2.5 + val * 15);
    const px = x0 + i * stepX + barW * 0.5;
    const py = baseY - (6 + val * maxRise * 0.86) + vib;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.strokeStyle = pal.magenta;
  ctx.lineWidth = 2.2 + audio.bass * audio.liveMix * 2.0;
  ctx.globalAlpha = 0.84;
  ctx.beginPath();
  for (let i = 0; i < NUM_HORIZON_BARS; i++) {
    const f = i / (NUM_HORIZON_BARS - 1);
    const env = 0.35 + 0.65 * Math.sin(f * Math.PI);
    const mirrorVal = audio.horizonBars[NUM_HORIZON_BARS - 1 - i] * env;
    const vib = Math.cos(f * TAU * 9 + u * TAU * 12) * (2.0 + mirrorVal * 16);
    const px = x0 + i * stepX + barW * 0.5;
    const py = baseY - (4 + mirrorVal * maxRise * 0.58) + vib;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.globalAlpha = 0.85;
  ctx.fillStyle = pal.ink;
  ctx.fillRect(x0, baseY, span, 3);
  ctx.restore();
}

function drawForegroundBlades(ctx, L, st, pal, audio, settings) {
  const { W, H, heroDx, u01 } = L;
  const p = st.p;
  const t2pi = st.t2pi;
  const live = audio.liveMix;
  const bass = audio.bass * live;
  const cutDrift = Math.sin(t2pi) * 20;
  const bladeSlide = Math.sin(t2pi) * 32 + bass * 38;

  ctx.save();

  // 1. Foreground interlocking 45° Constructivist spears in front of lower-left hair tips
  const drawFGBLBar = function (x0, th, len, col) {
    const ux = Math.SQRT1_2;
    const uy = -Math.SQRT1_2;
    const nx = -uy;
    const ny = ux;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(x0, H);
    ctx.lineTo(x0 + ux * len, H + uy * len);
    ctx.lineTo(x0 + ux * len + nx * th, H + uy * len + ny * th);
    ctx.lineTo(x0 + nx * th, H + ny * th);
    ctx.closePath();
    ctx.fill();
  };
  const blFG = Math.sin(t2pi) * 24 + bass * 56;
  drawFGBLBar(980 + heroDx, 24, 455 + blFG * 1.3, pal.cyan);
  drawFGBLBar(1018 + heroDx, 10, 575 + blFG * 1.6, pal.beamDark);
  drawFGBLBar(640 + heroDx, 15, 280 + blFG, pal.magenta);

  // Toggleable negative-space paper cutout masks (ON by default, toggle via property or key M!)
  if (settings.showMasks) {
    const barX = 1340 + heroDx;
    ctx.fillStyle = pal.paper;
    ctx.fillRect(barX, 1160 + cutDrift * 0.6, 68, 280);
    ctx.fillStyle = pal.cyan;
    ctx.fillRect(barX, 1160 + cutDrift * 0.6, 68, 8);

    const wX0 = 1865 + heroDx;
    const wX1 = 2280 + heroDx;
    const wX2 = 1965 + heroDx;
    ctx.fillStyle = pal.paper;
    ctx.beginPath();
    ctx.moveTo(wX0, 1020 + cutDrift * 0.4);
    ctx.lineTo(wX1, 1288 + cutDrift * 0.4);
    ctx.lineTo(wX1, H);
    ctx.lineTo(wX2, H);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(wX0, 1020 + cutDrift * 0.4);
    ctx.lineTo(wX1, 1288 + cutDrift * 0.4);
    ctx.stroke();
  }

  // Optional bottom-horizon audio spectrum (OFF by default)
  if (settings.showHorizon) {
    drawHorizonArcAudioWave(ctx, L, st, pal, audio);
  }

  // 2. Iconic Bottom-Right 45° Diagonal Cyan/Magenta/Ink Blade Assembly anchored cleanly to (W, H)
  const bScale = lerp(0.84, 1.0, u01);
  const drawDiag = function (distFromRight, width, col) {
    const xBottom = W - distFromRight * bScale;
    const w = width * bScale;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(xBottom, H);
    ctx.lineTo(W, H - (W - xBottom));
    ctx.lineTo(W, H - (W - xBottom) + w);
    ctx.lineTo(xBottom + w, H);
    ctx.closePath();
    ctx.fill();
  };

  drawDiag(875 - bladeSlide * 1.15, 16, pal.magenta);
  drawDiag(838 - bladeSlide, 98, pal.cyan);

  // Scrolling white chevron dashes inside the wide cyan blade
  ctx.save();
  {
    const xB = W - (838 - bladeSlide) * bScale;
    const wB = 98 * bScale;
    ctx.beginPath();
    ctx.moveTo(xB, H);
    ctx.lineTo(W, H - (W - xB));
    ctx.lineTo(W, H - (W - xB) + wB);
    ctx.lineTo(xB + wB, H);
    ctx.closePath();
    ctx.clip();
    ctx.strokeStyle = "rgba(244, 241, 236, 0.76)";
    ctx.lineWidth = 4;
    const chPitch = 74;
    const chShift = ((p * 8) % 1) * chPitch;
    for (let k = -4; k < 24; k++) {
      const sx = xB - 12 + k * chPitch + chShift;
      const sy = H - k * chPitch - chShift;
      ctx.beginPath();
      ctx.moveTo(sx + 10, sy + 22);
      ctx.lineTo(sx + 45, sy + 22);
      ctx.lineTo(sx + 45, sy + 57);
      ctx.stroke();
    }
  }
  ctx.restore();

  drawDiag(732 - bladeSlide, 8, pal.paper);
  drawDiag(706 - bladeSlide * 0.75, 76, pal.beamDark);
  drawDiag(614 - bladeSlide * 0.55, 30, pal.indigo);

  // Bottom-right clean paper corner wedge for Swiss index anchored to (W, H)
  const wedgeSize = Math.round(lerp(436, 460, u01));
  ctx.fillStyle = pal.paper;
  ctx.beginPath();
  ctx.moveTo(W - wedgeSize, H);
  ctx.lineTo(W, H - wedgeSize);
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();

  const rx = W - Math.round(lerp(44, 74, u01));
  const fScale = lerp(0.84, 1.0, u01);
  const barW = Math.round(198 * fScale);
  ctx.fillStyle = pal.ink;
  ctx.font = `700 ${Math.round(32 * fScale)}px "Consolas", monospace`;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillText("04", rx, 1268);
  ctx.fillStyle = pal.indigoText;
  ctx.fillRect(rx - Math.round(64 * fScale), 1296, Math.round(64 * fScale), 3.5);
  ctx.fillStyle = pal.ink;
  ctx.font = `700 ${Math.round(23 * fScale)}px "Segoe UI", sans-serif`;
  ctx.fillText("A R G O N · G E M I N I", rx, 1334);

  ctx.fillStyle = pal.inkBarBg;
  ctx.fillRect(rx - barW, 1364, barW, 5);
  ctx.fillStyle = pal.cyan;
  ctx.fillRect(rx - barW, 1364, barW * p, 5);
  ctx.fillStyle = pal.magenta;
  ctx.fillRect(rx - barW + barW * p - 5, 1361.5, 10, 10);

  // Top & Bottom precision vernier ruler tracks spanning dynamically across W
  const rStart = Math.round(lerp(240, 320, u01));
  const rEnd = W - Math.round(lerp(300, 400, u01));
  const rSpan = Math.max(400, rEnd - rStart);
  ctx.strokeStyle = pal.inkRuler;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let x = rStart; x <= rEnd; x += 34) {
    const big = (x - rStart) % 170 === 0;
    ctx.moveTo(x, 0);
    ctx.lineTo(x, big ? 20 : 10);
    ctx.moveTo(x, H);
    ctx.lineTo(x, H - (big ? 20 : 10));
  }
  ctx.stroke();

  const vX = rStart + ((p * 2) % 1) * rSpan;
  ctx.fillStyle = pal.cyan;
  ctx.beginPath();
  ctx.moveTo(vX, 24);
  ctx.lineTo(vX - 9, 8);
  ctx.lineTo(vX + 9, 8);
  ctx.closePath();
  ctx.fill();

  const vX2 = rEnd - ((p * 2) % 1) * rSpan;
  ctx.fillStyle = pal.magenta;
  ctx.beginPath();
  ctx.moveTo(vX2, H - 24);
  ctx.lineTo(vX2 - 9, H - 8);
  ctx.lineTo(vX2 + 9, H - 8);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}
