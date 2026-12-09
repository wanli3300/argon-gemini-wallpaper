// Constructivist Background Architecture, 96-Bin Polar Audio Astrolabe, Indigo Disk,
// Right Indigo Spine + Dual Stereo L/R Columns & 3D Cyber Halo (Daylight & Nocturne aware).

function drawBackgroundArchitecture(ctx, L, st, pal, audio, motion, opts) {
  const { W, H, spineX, spineW, heroDx, u01 } = L;
  const mx = opts.mx || 0;
  const my = opts.my || 0;
  const charCenter = opts.charCenter;
  const p = st.p;
  const t2pi = st.t2pi;
  const live = audio.liveMix;
  const bass = audio.bass * live;
  const mid = audio.mid * live;
  const rms = audio.rms * live;

  // 0. Paper / Obsidian ground
  ctx.fillStyle = pal.paper;
  ctx.fillRect(0, 0, W, H);

  // 1. Precision architectural blueprint grid + registration crosshairs
  ctx.save();
  ctx.strokeStyle = pal.inkGrid;
  ctx.lineWidth = 1;
  const step = 160;
  ctx.beginPath();
  for (let x = 80; x < W; x += step) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, H);
  }
  for (let y = 80; y < H; y += step) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(W, y + 0.5);
  }
  ctx.stroke();

  ctx.strokeStyle = pal.cross;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let x = 240; x < W - 200; x += step * 2) {
    for (let y = 240; y < H - 140; y += step * 2) {
      ctx.moveTo(x - 7, y);
      ctx.lineTo(x + 7, y);
      ctx.moveTo(x, y - 7);
      ctx.lineTo(x, y + 7);
    }
  }
  ctx.stroke();
  ctx.restore();

  // 2. Oversized hollow architectural stroked background typography (calm horizontal drift)
  ctx.save();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = pal.watermark;
  ctx.font = `900 ${Math.round(lerp(310, 370, u01))}px "Arial Black", "Segoe UI", sans-serif`;
  ctx.textBaseline = "middle";
  const wmX = Math.sin(t2pi) * 32 - mx * 16;
  ctx.strokeText("ARGON//04", Math.round(lerp(60, 110, u01)) + wmX, 275);
  ctx.strokeText("GEMINI", Math.round(lerp(560, 1020, u01)) - wmX, 1210);
  ctx.restore();

  // 3. Kinetic 45° Diagonal Industrial Conveyor Ribbons + Live Electric-Arc Audio Wave
  ctx.save();
  ctx.translate(1820 + heroDx - mx * 11, 690 - my * 8);
  ctx.rotate(-Math.PI / 4);

  const ribW = 3600;
  const pitch = 88;
  const scrollA = ((p * 6) % 1) * pitch;
  ctx.fillStyle = pal.conveyorBg;
  ctx.fillRect(-ribW / 2, -330, ribW, 68);
  ctx.strokeStyle = pal.conveyorChev;
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  for (let x = -ribW / 2 - pitch; x < ribW / 2 + pitch; x += pitch) {
    const cx = x + scrollA;
    ctx.moveTo(cx - 16, -311);
    ctx.lineTo(cx + 5, -296);
    ctx.lineTo(cx - 16, -281);
  }
  ctx.stroke();

  // Live Electric-Arc Audio Vibration Wave along the 45° conveyor
  ctx.save();
  ctx.strokeStyle = pal.cyan;
  ctx.globalAlpha = 0.34 + clamp01(rms * 1.6) * 0.62;
  ctx.lineWidth = 2.4 + bass * 2.6;
  ctx.beginPath();
  const convSteps = 140;
  for (let s = 0; s <= convSteps; s++) {
    const f = s / convSteps;
    const bi = Math.min(63, Math.floor(f * 63));
    const amp = (2.4 + audio.bins64[bi] * live * 92) * Math.sin(f * Math.PI);
    const py = -296 + Math.sin(f * TAU * 10 - motion.wavePhase * 1.15) * amp;
    const px = -1400 + f * 2800;
    if (s === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();

  // Conveyor Ribbon B: Constructivist telemetry ticker strip
  const tickStr = `ARC-04 // ARGON PLASMA // ${W}×${H} ADAPTIVE AUDIO MATRIX // PRECISION · SPARK · TENSION //   `;
  ctx.fillStyle = pal.tickerBg;
  ctx.fillRect(-ribW / 2, 305, ribW, 42);
  ctx.fillStyle = pal.tickerText;
  ctx.font = '700 18px "Consolas", monospace';
  ctx.textBaseline = "middle";
  const unitW = ctx.measureText(tickStr).width;
  const scrollB = ((p * 2) % 1) * unitW;
  for (let x = -ribW / 2 - unitW; x < ribW / 2 + unitW; x += unitW) {
    ctx.fillText(tickStr, x - scrollB, 326);
  }

  // Conveyor Ribbon C: diagonal cyan hazard-stripe bar
  const hazPitch = 44;
  const scrollC = ((p * 8) % 1) * hazPitch;
  ctx.save();
  ctx.beginPath();
  ctx.rect(-ribW / 2, -254, ribW, 15);
  ctx.clip();
  ctx.fillStyle = pal.cyan;
  ctx.globalAlpha = 0.24 + bass * 0.38;
  for (let x = -ribW / 2 - hazPitch; x < ribW / 2 + hazPitch; x += hazPitch) {
    const hx = x + scrollC;
    ctx.beginPath();
    ctx.moveTo(hx, -254);
    ctx.lineTo(hx + 20, -254);
    ctx.lineTo(hx + 5, -239);
    ctx.lineTo(hx - 15, -239);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  ctx.restore();

  // 4. MONUMENTAL NESTED PROTRACTOR ASTROLABE + 96-BIN POLAR AUDIO CROWN behind Neon Gemini
  const ax = charCenter.x - mx * 16;
  const ay = charCenter.y - my * 11;
  const audioPush = bass * 34;

  ctx.save();
  ctx.translate(ax, ay);

  // 4a. 96-Bin Circular Polar Audio-Spectrum Crown radiating outside the Astrolabe
  const crownBaseR = 590 + audioPush * 0.5;
  for (let i = 0; i < 96; i++) {
    const a = (i / 96) * TAU - Math.PI * 0.5;
    const mirrorBin = Math.min(63, Math.floor((i < 48 ? i / 48 : (95 - i) / 48) * 63));
    const val = audio.bins64[mirrorBin] * live;
    const barLen = 8 + val * 148;
    ctx.strokeStyle = i % 3 === 0 ? pal.magenta : i % 2 === 0 ? pal.cyan : pal.indigoText;
    ctx.globalAlpha = 0.34 + clamp01(val * 1.4) * 0.62;
    ctx.lineWidth = i % 2 === 0 ? 3.8 : 2.2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * crownBaseR, Math.sin(a) * crownBaseR);
    ctx.lineTo(Math.cos(a) * (crownBaseR + barLen), Math.sin(a) * (crownBaseR + barLen));
    ctx.stroke();
  }

  // Continuous Polar Plasma Wave Envelope Ring
  ctx.globalAlpha = 0.86;
  ctx.strokeStyle = pal.cyan;
  ctx.lineWidth = 2.6 + bass * 2.8;
  ctx.beginPath();
  for (let i = 0; i <= 128; i++) {
    const k = i % 128;
    const mirrorBin = k < 64 ? k : 127 - k;
    const a = (k / 128) * TAU - Math.PI * 0.5;
    const hum = Math.sin(a * 6 + t2pi * 3) * 4.5;
    const rr = crownBaseR + 14 + audio.bins64[mirrorBin] * live * 154 + hum;
    const px = Math.cos(a) * rr;
    const py = Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.globalAlpha = 1;

  // 4b. Outer giant 72-tick degree protractor ring
  ctx.save();
  ctx.rotate(t2pi);
  const rOuter = 574 + audioPush * 0.45;
  ctx.strokeStyle = pal.inkRuler;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, rOuter, 0, TAU);
  ctx.stroke();

  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * TAU;
    const isMajor = i % 6 === 0;
    const len = isMajor ? 28 : 12;
    ctx.strokeStyle = isMajor ? (i % 12 === 0 ? pal.cyan : pal.indigoText) : pal.inkRuler;
    ctx.lineWidth = isMajor ? 3.0 : 1.3;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (rOuter - len), Math.sin(a) * (rOuter - len));
    ctx.lineTo(Math.cos(a) * rOuter, Math.sin(a) * rOuter);
    ctx.stroke();
  }

  ctx.strokeStyle = pal.cyan;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(0, 0, rOuter + 18, -0.5, 0.75 + bass * 0.4);
  ctx.stroke();

  ctx.strokeStyle = pal.magenta;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.arc(0, 0, rOuter + 18, 2.3, 3.25 + mid * 0.4);
  ctx.stroke();
  ctx.restore();

  // 4c. Middle counter-rotating Indigo sector ring
  ctx.save();
  ctx.rotate(-t2pi * 2);
  const rMid = 456 + audioPush * 0.35;
  ctx.strokeStyle = pal.indigoText;
  ctx.lineWidth = 18;
  ctx.setLineDash([104, 56, 32, 50]);
  ctx.beginPath();
  ctx.arc(0, 0, rMid, 0, TAU);
  ctx.stroke();
  ctx.setLineDash([]);

  for (let k = 0; k < 4; k++) {
    const a = k * (Math.PI / 2) + 0.4;
    ctx.strokeStyle = k % 2 === 0 ? pal.cyan : pal.magenta;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (rMid - 62), Math.sin(a) * (rMid - 62));
    ctx.lineTo(Math.cos(a) * (rMid + 44), Math.sin(a) * (rMid + 44));
    ctx.stroke();
    drawFourStar(ctx, Math.cos(a) * (rMid + 60), Math.sin(a) * (rMid + 60), 13, 4, a, k % 2 === 0 ? pal.cyan : pal.magenta);
  }
  ctx.restore();

  // 4d. Inner hexagon core
  ctx.save();
  ctx.rotate(t2pi);
  const rIn = 312 + audioPush * 0.25;
  ctx.strokeStyle = pal.hexRing;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    if (i === 0) ctx.moveTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
    else ctx.lineTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  // 5. Classic Constructivist Bold Indigo Disk + Bass Ripples & Upper Split-Triangle Wedge
  const drift1 = Math.sin(t2pi) * 16;
  const drift2 = Math.cos(t2pi) * 14;

  ctx.save();
  const cxD = 1585 + heroDx + drift1 * 0.7 - mx * 12;
  const cyD = 838 - drift2 * 0.5 - my * 9;

  for (let i = 0; i < audio.diskRipples.length; i++) {
    const dr = audio.diskRipples[i];
    ctx.save();
    ctx.strokeStyle = i % 2 === 0 ? pal.cyan : pal.magenta;
    ctx.globalAlpha = clamp01(dr.alpha);
    ctx.lineWidth = 3.0 * clamp01(dr.alpha + 0.2);
    ctx.beginPath();
    ctx.arc(cxD, cyD, dr.r, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }

  ctx.fillStyle = pal.indigo;
  ctx.beginPath();
  ctx.arc(cxD, cyD, 236 + bass * 26, 0, TAU);
  ctx.fill();

  if (pal.isDark) {
    ctx.strokeStyle = "rgba(140, 133, 255, 0.36)";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cxD, cyD, 236 + bass * 26, 0, TAU);
    ctx.stroke();
  }

  ctx.strokeStyle = pal.cyan;
  ctx.lineWidth = 5.2;
  ctx.beginPath();
  ctx.arc(cxD - 22, cyD - 15, 260 + mid * 18, Math.PI * 0.72 + Math.sin(t2pi) * 0.22, Math.PI * 1.48 + Math.sin(t2pi) * 0.22);
  ctx.stroke();

  // Upper-center Indigo split-triangle wedge
  const sx = 1605 + heroDx;
  const sy = 248 + drift2 * 0.8;
  ctx.fillStyle = pal.indigo;
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.lineTo(sx + 188, sy);
  ctx.lineTo(sx, sy + 188);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = pal.cyan;
  ctx.fillRect(sx + 204, sy, 13, 76 + bass * 64);
  ctx.fillStyle = pal.magenta;
  ctx.fillRect(sx + 228, sy + 22, 8, 56 + audio.high * live * 54);

  // Floating geometric hollow diamonds across the panorama
  const floaters = [
    [Math.round(lerp(820, 1180, u01)), 220, 20, 1, pal.cyan],
    [1940 + heroDx, 165, 16, -2, pal.magenta],
    [Math.round(lerp(900, 1340, u01)), 495, 14, 2, pal.ink],
    [spineX - 386, 195, 19, -1, pal.indigoText],
    [Math.round(lerp(760, 1020, u01)), 560, 15, 1, pal.magenta],
  ];
  for (let i = 0; i < floaters.length; i++) {
    const fl = floaters[i];
    ctx.save();
    ctx.translate(
      fl[0] + Math.sin(t2pi * Math.abs(fl[3]) + fl[0]) * 14,
      fl[1] + Math.cos(t2pi * Math.abs(fl[3])) * 12
    );
    ctx.rotate(t2pi * fl[3] + Math.PI / 4);
    ctx.strokeStyle = fl[4];
    ctx.lineWidth = 2.4;
    const sz = fl[2] * (1 + bass * 0.22);
    ctx.strokeRect(-sz / 2, -sz / 2, sz, sz);
    ctx.restore();
  }
  ctx.restore();

  // 6. Bold Constructivist 45° Structural Beams launching from BOTTOM-CENTER-LEFT behind hair
  ctx.save();
  const blPush = Math.sin(t2pi) * 24 + bass * 78;
  const drawBLBeam = function (x0, th, len, col, alpha = 1) {
    const ux = Math.SQRT1_2;
    const uy = -Math.SQRT1_2;
    const nx = -uy;
    const ny = ux;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(x0, H);
    ctx.lineTo(x0 + ux * len, H + uy * len);
    ctx.lineTo(x0 + ux * len + nx * th, H + uy * len + ny * th);
    ctx.lineTo(x0 + nx * th, H + ny * th);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  drawBLBeam(1080 + heroDx, 88, 1020 + blPush * 1.35, pal.beamDark, 0.96);
  if (pal.isDark) {
    drawBLBeam(1080 + heroDx, 2.5, 1020 + blPush * 1.35, pal.cyan, 0.46);
  }
  drawBLBeam(1184 + heroDx, 32, 820 + blPush * 1.75, pal.cyan, 0.95);
  drawBLBeam(760 + heroDx, 54, 540 + blPush * 1.15, pal.indigo, 0.92);
  drawBLBeam(830 + heroDx, 13, 910 + blPush * 2.0, pal.magenta, 0.95);
  drawBLBeam(0, 66, 310 + blPush * 0.7, pal.beamDark, 0.90);
  drawBLBeam(78, 18, 380 + blPush * 1.0, pal.cyan, 0.92);

  ctx.strokeStyle = pal.ink;
  ctx.globalAlpha = pal.isDark ? 0.35 : 1;
  ctx.lineWidth = 3.0;
  ctx.beginPath();
  ctx.moveTo(spineX - 546, 460);
  ctx.lineTo(spineX - 66, -20);
  ctx.moveTo(1165 + heroDx, H);
  ctx.lineTo(2605 + heroDx, 0);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.strokeStyle = pal.cyan;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(1208 + heroDx, H);
  ctx.lineTo(2648 + heroDx, 0);
  ctx.stroke();
  ctx.restore();

  // 7. RIGHT-SIDE ARCHITECTURAL INDIGO SPINE + DUAL STEREO L/R PLASMA COLUMNS (anchored cleanly to W!)
  ctx.save();
  const chamf = Math.round(lerp(124, 156, u01));
  ctx.fillStyle = pal.indigo;
  ctx.beginPath();
  ctx.moveTo(spineX, chamf);
  ctx.lineTo(spineX + chamf, 0);
  ctx.lineTo(W, 0);
  ctx.lineTo(W, 748);
  ctx.lineTo(spineX, 748);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = pal.indigoDeep;
  ctx.fillRect(spineX, 560, spineW, 188);

  // Dual Stereo L/R Audio-Reactive Vertical Plasma Columns just left of the spine
  const colL = 160 + audio.leftVU * 420;
  const colR = 160 + audio.rightVU * 420;
  const colLX = spineX - 74;
  const colRX = spineX - 44;
  ctx.fillStyle = pal.indigoText;
  ctx.fillRect(colLX, 0, 22, colL);
  ctx.fillStyle = pal.cyan;
  ctx.fillRect(colLX, colL + 10, 22, 18);

  ctx.fillStyle = pal.indigo;
  ctx.fillRect(colRX, 0, 22, colR);
  ctx.fillStyle = pal.magenta;
  ctx.fillRect(colRX, colR + 10, 22, 18);

  // Top-right Neon Gemini dual-layer 4-point emblem
  const spMidX = spineX + spineW * 0.5;
  drawFourStar(ctx, spMidX, 148, 46 + bass * 8, 12.5, t2pi * 0.5, pal.paperWhite);
  drawFourStar(ctx, spMidX, 148, 22 + mid * 5, 6.2, -t2pi, pal.cyan);

  ctx.save();
  ctx.translate(spMidX, 384);
  ctx.rotate(Math.PI / 2);
  ctx.fillStyle = pal.spineText;
  ctx.font = '700 18.5px "Consolas", "Segoe UI", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("—  A R G O N   U N I T   //   0 4  —", 0, 0);
  ctx.restore();

  // 6-cell audio energy meter + live spectral peak telemetry centered cleanly inside deep spine box
  const ledW = Math.round(lerp(18, 21, u01));
  const ledGap = Math.round(lerp(26, 32, u01));
  const ledSpan = 5 * ledGap + ledW;
  const ledStartX = Math.round(spMidX - ledSpan * 0.5);
  for (let i = 0; i < 6; i++) {
    const lit = live > 0.08
      ? i < Math.ceil(rms * 9)
      : ((Math.floor(p * 18) + i) % 6) < 2;
    ctx.fillStyle = lit ? (i % 2 === 0 ? pal.cyan : pal.magenta) : pal.spineDim;
    ctx.fillRect(ledStartX + i * ledGap, 592, ledW, 8);
  }
  ctx.fillStyle = pal.spineRule;
  ctx.fillRect(ledStartX, 616, ledSpan, 2);

  // Live SPL dB & Peak Hz micro-telemetry tucked cleanly inside the indigoDeep box
  ctx.fillStyle = pal.spineText;
  ctx.font = '700 13px "Consolas", monospace';
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  const dbText = live > 0.08 ? `SPL  ${audio.splDb.toFixed(1)} DB` : "SPL  STANDBY";
  const pkText = audio.peakHz > 0
    ? (audio.peakHz >= 1000 ? `PEAK ${(audio.peakHz / 1000).toFixed(1)} KHZ` : `PEAK ${audio.peakHz} HZ`)
    : "60 FPS / 2CH";
  ctx.fillText(dbText, ledStartX, 632);
  ctx.fillStyle = pal.cyanBright;
  ctx.fillText(pkText, ledStartX, 654);

  // Lower-right solid dark structural wedge behind foreground 45° blades
  ctx.fillStyle = pal.wedgeDark;
  ctx.beginPath();
  ctx.moveTo(spineX, 748);
  ctx.lineTo(W, 748);
  ctx.lineTo(W, H);
  ctx.lineTo(W - 750, H);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawTiltedHaloArc(ctx, cx, cy, rx, ry, tilt, st, pal, audio, isFront) {
  const t2pi = st.t2pi;
  const live = audio.liveMix;
  const pulse = (audio.high * 6 + audio.bass * 4) * live;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);

  const a0 = isFront ? 0 : Math.PI;
  const a1 = isFront ? Math.PI : TAU;

  ctx.strokeStyle = pal.haloDash;
  ctx.lineWidth = 2.6;
  ctx.setLineDash([18, 13]);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx + 28 + pulse, ry + 13 + pulse * 0.3, 0, a0, a1);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = pal.haloDark;
  ctx.lineWidth = 22 + audio.bass * live * 4;
  ctx.lineCap = "butt";
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, a0, a1);
  ctx.stroke();

  const g = ctx.createLinearGradient(-rx, 0, rx, 0);
  g.addColorStop(0, pal.indigoText);
  g.addColorStop(0.5, pal.cyan);
  g.addColorStop(1, pal.magenta);
  ctx.strokeStyle = g;
  ctx.lineWidth = 10 + audio.mid * live * 5;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, a0, a1);
  ctx.stroke();

  for (let k = 0; k < 3; k++) {
    const theta = (t2pi * 2 + (k * TAU) / 3) % TAU;
    const inFront = theta >= 0 && theta <= Math.PI;
    if (inFront === isFront) {
      const sx = Math.cos(theta) * (rx + 28 + pulse);
      const sy = Math.sin(theta) * (ry + 13 + pulse * 0.3);
      drawFourStar(ctx, sx, sy, k === 0 ? 20 : 14, k === 0 ? 5.6 : 4, theta, k % 2 === 0 ? pal.cyan : pal.magenta, pal.haloDark, 1.8);
    }
  }
  ctx.restore();
}
