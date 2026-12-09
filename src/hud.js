// Custom Geometric "GEMINI" Vector Title & Swiss Constructivist Music-Reactive Telemetry HUD
// (Daylight & Nocturne aware, responsive scale across 16:9 / 21:9 / 32:9).

function drawConstructivistGeminiTitle(ctx, x, y, scale, st, pal, audio) {
  const h = 114;
  const lw = 11.5;
  const gap = 36;
  const t2pi = st.t2pi;
  const wave = Math.sin(t2pi * 2);
  const live = audio.liveMix;
  const bass = audio.bass * live;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.lineCap = "butt";
  ctx.lineJoin = "miter";

  let cx = 0;

  // G
  {
    const w = 88;
    const r = 44;
    const gCx = cx + r;
    const gCy = h / 2;
    ctx.strokeStyle = pal.indigoText;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.arc(gCx, gCy, r, -Math.PI * 0.22, Math.PI * 1.15, true);
    ctx.stroke();

    ctx.strokeStyle = pal.ink;
    ctx.beginPath();
    ctx.arc(gCx, gCy, r, Math.PI * 0.12, Math.PI * 0.95);
    ctx.stroke();

    ctx.fillStyle = pal.cyan;
    const sh = bass * 12;
    ctx.fillRect(gCx - 4 + sh, gCy - 5.5, r + 10 - sh, 11);
    ctx.fillStyle = pal.ink;
    ctx.fillRect(gCx + r - 5.5, gCy - 5.5, 11, 38);
    cx += w + gap;
  }

  // E
  {
    const w = 68;
    ctx.fillStyle = pal.ink;
    ctx.fillRect(cx, 0, lw, h);
    ctx.fillStyle = pal.indigoText;
    ctx.fillRect(cx + lw, 0, w - lw, lw);
    const midOff = Math.sin(t2pi * 2 + 0.6) * (2.5 + live * 2.5) + audio.midSmooth * live * 14;
    ctx.fillStyle = pal.magenta;
    ctx.fillRect(cx + lw + 6 + midOff, h / 2 - lw / 2, w - lw - 14, lw);
    ctx.fillStyle = pal.ink;
    ctx.fillRect(cx + lw, h - lw, w - lw, lw);
    cx += w + gap;
  }

  // M
  {
    const w = 104;
    ctx.fillStyle = pal.indigoText;
    ctx.fillRect(cx, 0, lw, h);
    ctx.fillStyle = pal.ink;
    ctx.fillRect(cx + w - lw, 0, lw, h);
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(cx + lw * 0.5, 4);
    ctx.lineTo(cx + w / 2, h * 0.64);
    ctx.lineTo(cx + w - lw * 0.5, 4);
    ctx.stroke();

    ctx.fillStyle = pal.cyan;
    const td = bass * 12;
    ctx.beginPath();
    ctx.moveTo(cx + w / 2, h * 0.90 + td);
    ctx.lineTo(cx + w / 2 - 19, h * 0.52 + td);
    ctx.lineTo(cx + w / 2 + 19, h * 0.52 + td);
    ctx.closePath();
    ctx.fill();
    cx += w + gap;
  }

  // I
  {
    const w = 18;
    const splitY = h * (0.48 + wave * (0.04 + live * 0.06) + (audio.leftVU - 0.045) * 0.14 * live);
    ctx.fillStyle = pal.indigoText;
    ctx.fillRect(cx + 3, 0, lw, splitY - 6);
    ctx.fillStyle = pal.cyan;
    ctx.fillRect(cx + 3, splitY + 6, lw, h - splitY - 6);
    cx += w + gap;
  }

  // N
  {
    const w = 84;
    ctx.fillStyle = pal.ink;
    ctx.fillRect(cx, 0, lw, h);
    ctx.fillStyle = pal.indigoText;
    ctx.fillRect(cx + w - lw, 0, lw, h);
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(cx + lw * 0.45, 3);
    ctx.lineTo(cx + w - lw * 0.45, h - 3);
    ctx.stroke();

    ctx.strokeStyle = pal.magenta;
    ctx.lineWidth = 4.5 + audio.high * live * 3;
    ctx.beginPath();
    ctx.moveTo(cx + lw + 8, 8);
    ctx.lineTo(cx + w - lw - 8, h - 22);
    ctx.stroke();
    cx += w + gap;
  }

  // I + rotating split corner badge
  {
    ctx.fillStyle = pal.ink;
    ctx.fillRect(cx + 3, 0, lw, h);
    const bx = cx + 26;
    const by = -28;
    const bs = 34;
    ctx.save();
    ctx.translate(bx + bs / 2, by + bs / 2);
    ctx.rotate(t2pi + bass * Math.PI * 0.6);
    ctx.fillStyle = pal.ink;
    ctx.beginPath();
    ctx.moveTo(-bs / 2, -bs / 2);
    ctx.lineTo(bs / 2, -bs / 2);
    ctx.lineTo(-bs / 2, bs / 2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = pal.cyan;
    ctx.beginPath();
    ctx.moveTo(bs / 2, -bs / 2);
    ctx.lineTo(bs / 2, bs / 2);
    ctx.lineTo(-bs / 2, bs / 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

function drawBrowserAudioPill(ctx, btn, label, active, accentCol, pal) {
  ctx.save();
  ctx.fillStyle = active ? accentCol : pal.ink;
  ctx.beginPath();
  ctx.roundRect(btn.x, btn.y, btn.w, btn.h, 5);
  ctx.fill();
  ctx.strokeStyle = active ? pal.ink : accentCol;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.fillStyle = active ? "#FFFFFF" : accentCol;
  ctx.beginPath();
  ctx.arc(btn.x + 18, btn.y + btn.h * 0.5, 4.5, 0, TAU);
  ctx.fill();

  ctx.font = '700 13px "Segoe UI", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = active ? "#FFFFFF" : pal.pillText;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(label, btn.x + 30, btn.y + btn.h * 0.5 + 0.5);
  ctx.restore();
}

function drawSwissConstructivistHUD(ctx, L, st, pal, audio, motion, clockStr, isWallpaperEngine) {
  const { W, H, lx, topCrossX, hudScale, uiButtons } = L;
  const p = st.p;
  const t2pi = st.t2pi;
  const live = audio.liveMix;
  const rms = audio.rms * live;
  const bass = audio.bass * live;
  const kv = (9.42 + rms * 9.8 + bass * 3.4 + audio.manualArc * 4.2).toFixed(2);
  const aspectLabel = W >= 3300 ? "21:9" : W >= 2480 ? "16:9" : "ADAPTIVE";

  ctx.save();

  // 1. Top-Left Registration Crosshair + 4 Swatches + Barcode + Clock/Arc Telemetry
  ctx.strokeStyle = pal.ink;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(topCrossX, 58);
  ctx.lineTo(topCrossX, 76);
  ctx.moveTo(topCrossX - 9, 67);
  ctx.lineTo(topCrossX + 9, 67);
  ctx.moveTo(topCrossX, 88);
  ctx.lineTo(topCrossX, 168);
  ctx.stroke();

  const swatches = [pal.indigoText, pal.ink, pal.cyan, pal.magenta];
  const swX0 = topCrossX + 36;
  for (let idx = 0; idx < swatches.length; idx++) {
    const py = Math.sin(t2pi * 2 - idx * 0.7) * 4 - audio.bins64[idx * 12] * live * 10;
    ctx.fillStyle = swatches[idx];
    ctx.fillRect(swX0 + idx * 32, 142 + py, 22, 22);
  }

  const bars = [3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 2];
  let bx = swX0;
  ctx.fillStyle = pal.ink;
  for (let i = 0; i < bars.length; i++) {
    if (i % 2 === 0) ctx.fillRect(bx, 94, bars[i] * 2.6, 30);
    bx += bars[i] * 2.6 + 2.6;
  }

  ctx.font = '700 16px "Consolas", monospace';
  ctx.fillStyle = pal.indigoText;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const topLine = clockStr
    ? `TIME ${clockStr}  //  ARC ${kv} kV  //  ${W}×${H} (${aspectLabel})`
    : `ARC ${kv} kV  //  ${W}×${H} (${aspectLabel})`;
  ctx.fillText(topLine, bx + 18, 109);

  // Browser-only 1-click Audio Capture & Demo pills (hidden automatically in Wallpaper Engine)
  if (!isWallpaperEngine) {
    drawBrowserAudioPill(
      ctx,
      uiButtons.micBtn,
      audio.sourceMode === "web" ? "系统/麦克风律动中 (停止)" : "开启音乐律动 (桌面/麦克风)",
      audio.sourceMode === "web",
      pal.cyan,
      pal
    );
    drawBrowserAudioPill(
      ctx,
      uiButtons.demoBtn,
      audio.sourceMode === "demo" ? "律动演示中 (停止)" : "试听音乐律动",
      audio.sourceMode === "demo",
      pal.magenta,
      pal
    );
  }

  // Scaled left editorial & telemetry cluster (1.0x at 3440 -> 0.84x at 2560 for crisp open corridor!)
  ctx.save();
  ctx.translate(lx, 290);
  ctx.scale(hudScale, hudScale);

  // 2. Monumental Eyebrow + Custom Geometric "GEMINI" Title
  ctx.fillStyle = pal.ink;
  ctx.font = '700 34px "Segoe UI", "Arial", sans-serif';
  ctx.fillText("P  R  O  J  E  C  T     A  R  G  O  N", 0, 22);

  drawConstructivistGeminiTitle(ctx, 0, 78, 1.38, st, pal, audio);

  ctx.fillStyle = pal.indigoText;
  ctx.font = '800 42px "Segoe UI", "Arial", sans-serif';
  ctx.fillText("A R G O N   //   M O D E L   0 4", 0, 304);

  // Dual-layer audio-reactive cyan/magenta divider
  const divW = 736;
  ctx.fillStyle = pal.cyan;
  ctx.fillRect(0, 352, divW, 6);
  const sigW = 110 + bass * 240;
  const sigX = ((p * 4) % 1) * (divW - sigW);
  ctx.fillStyle = pal.magenta;
  ctx.fillRect(sigX, 349.5, sigW, 11);
  ctx.fillStyle = pal.ink;
  ctx.fillRect(0, 365, 260 + audio.leftVU * live * 320, 2.5);

  ctx.fillStyle = pal.cyan;
  ctx.font = '700 24px "Segoe UI", "Arial", sans-serif';
  ctx.fillText(`A R C   P L A S M A   ·   ${W} × ${H}   A U D I O   E D I T I O N`, 0, 408);

  // 3a. Rotating 4-Star Seal + 36-Band Logarithmic Arc-Spectrum Visualizer
  const sealX = 34;
  const sealY = 514;
  ctx.strokeStyle = pal.indigoText;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 34, 0, TAU);
  ctx.stroke();
  drawFourStar(ctx, sealX, sealY, 22 + bass * 8, 6, t2pi, pal.ink);
  drawFourStar(ctx, sealX, sealY, 10 + audio.high * live * 5, 3, -t2pi * 2, pal.cyan);

  const specX = 92;
  const specY = 552;
  for (let i = 0; i < 36; i++) {
    const val = clamp(audio.eq36[i] * 1.25, 0.08, 1.15);
    const pk = clamp(audio.eq36Peak[i] * 1.25, 0.08, 1.18);
    const bh = val * 74;
    const pkH = pk * 74;
    ctx.fillStyle = i % 4 === 0 ? pal.magenta : i % 2 === 0 ? pal.cyan : pal.indigoText;
    ctx.fillRect(specX + i * 18, specY - bh, 12, bh);
    ctx.fillStyle = pal.ink;
    ctx.fillRect(specX + i * 18, specY - pkH - 5, 12, 3);
  }
  ctx.fillStyle = pal.ink;
  ctx.fillRect(specX, specY + 4, 36 * 18 - 6, 2);

  // 3b. Swiss Framed Stereo Lissajous Scope + Live Electric-Arc Audio Waveform
  const scY = 584;
  const scH = 156;
  const lisW = 196;
  const wavX = lisW + 18;
  const wavW = 736 - lisW - 18;

  ctx.fillStyle = pal.scopeFill;
  ctx.fillRect(0, scY, lisW, scH);
  ctx.fillRect(wavX, scY, wavW, scH);
  ctx.strokeStyle = pal.inkScopeBorder;
  ctx.lineWidth = 1.8;
  ctx.strokeRect(0, scY, lisW, scH);
  ctx.strokeRect(wavX, scY, wavW, scH);

  const lcx = lisW * 0.5;
  const lcy = scY + scH * 0.54;
  const lr = 52;
  const sL = 0.28 + clamp01(audio.leftVU * 1.15) * 0.78;
  const sR = 0.28 + clamp01(audio.rightVU * 1.15) * 0.78;

  ctx.strokeStyle = pal.scopeAxis;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(lcx, lcy, lr, 0, TAU);
  ctx.moveTo(10, lcy);
  ctx.lineTo(lisW - 10, lcy);
  ctx.moveTo(lcx, scY + 24);
  ctx.lineTo(lcx, scY + scH - 10);
  ctx.stroke();

  ctx.strokeStyle = pal.magenta;
  ctx.globalAlpha = 0.65;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const t = (i / 120) * TAU;
    const px = lcx + Math.sin(3 * t - t2pi * 3) * lr * sL * 0.9;
    const py = lcy + Math.sin(2 * t) * lr * sR * 0.9;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.globalAlpha = 1;
  ctx.strokeStyle = pal.cyan;
  ctx.lineWidth = 2.6 + bass * 1.6;
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const t = (i / 120) * TAU;
    const mod = audio.bins64[i % 64] * live * 0.22;
    const px = lcx + Math.sin(2 * t + t2pi * 2) * lr * (sL + mod);
    const py = lcy + Math.cos(3 * t) * lr * (sR + mod);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.font = '700 11px "Consolas", monospace';
  ctx.fillStyle = pal.indigoText;
  ctx.fillText("STEREO PHASE // L-R", 10, scY + 15);

  // Live Electric-Arc Audio Waveform Scope
  const wMidY = scY + scH * 0.55;
  ctx.strokeStyle = pal.scopeAxis;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(wavX + 10, wMidY);
  ctx.lineTo(wavX + wavW - 10, wMidY);
  ctx.stroke();

  const wSteps = 128;
  const wSpan = wavW - 24;
  const wp = motion.wavePhase;
  ctx.strokeStyle = pal.magenta;
  ctx.globalAlpha = 0.62;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  for (let i = 0; i <= wSteps; i++) {
    const u = i / wSteps;
    const env = Math.sin(u * Math.PI);
    const bR = audio.smoothRight[Math.min(63, Math.floor(u * 63))] * live;
    const py = wMidY + Math.sin(TAU * (u * 2.6 - wp * 0.30)) * (2.6 + bR * 52) * env;
    const px = wavX + 12 + u * wSpan;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.globalAlpha = 1;
  ctx.strokeStyle = pal.cyan;
  ctx.lineWidth = 2.8 + bass * 1.6;
  ctx.beginPath();
  for (let i = 0; i <= wSteps; i++) {
    const u = i / wSteps;
    const env = Math.sin(u * Math.PI);
    const bL = audio.smoothLeft[Math.min(63, Math.floor(u * 63))] * live;
    const s =
      Math.sin(TAU * (u * 2.5 + wp * 0.28)) * (0.38 + bass) +
      Math.sin(TAU * (u * 7.5 - wp * 0.62)) * (live * 0.08 + bL * 0.95) +
      Math.sin(TAU * (u * 14.0 + wp * 0.96)) * (audio.high * live * 0.50);
    const py = wMidY + s * (2.8 + live * 3.0 + rms * 56) * env;
    const px = wavX + 12 + u * wSpan;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.fillStyle = pal.indigoText;
  ctx.fillText("ARC PLASMA WAVEFORM // LIVE FFT", wavX + 12, scY + 15);
  ctx.fillStyle = live > 0.08 ? pal.magenta : pal.cyan;
  ctx.textAlign = "right";
  ctx.fillText(live > 0.08 ? `AUDIO LOCK · ${audio.splDb.toFixed(1)} DB` : "STANDBY", wavX + wavW - 12, scY + 15);
  ctx.textAlign = "left";

  // 3c. Deduplicated live technical telemetry + motto + 5 slanted stripes + Swiss dot matrix
  ctx.font = '700 16px "Consolas", monospace';
  ctx.fillStyle = pal.ink;
  const themeLbl = pal.isDark ? "NOCTURNE ARC" : "DAYLIGHT PAPER";
  ctx.fillText(`AR-18 IONIZATION // ${themeLbl} // 128-BIN STEREO FFT`, 0, 778);
  const modeStr = live > 0.08 ? "STEREO RESONANCE" : "CALM STANDBY";
  const pkStr = audio.peakHz > 0
    ? (audio.peakHz >= 1000 ? `${(audio.peakHz / 1000).toFixed(1)} KHZ` : `${audio.peakHz} HZ`)
    : "20 HZ – 20 KHZ";
  ctx.fillText(`MODE: ${modeStr}   //   PEAK: ${pkStr}`, 0, 804);
  ctx.fillStyle = pal.indigoText;
  ctx.fillText("PRECISION · SPARK · ACOUSTIC TENSION", 0, 830);

  const stripes = [pal.indigoText, pal.ink, pal.cyan, pal.magenta, pal.indigoText];
  for (let i = 0; i < stripes.length; i++) {
    const sx = i * 32 + Math.sin(t2pi * 2 + i * 0.5) * 4 + bass * 8;
    const sy = 862;
    ctx.fillStyle = stripes[i];
    ctx.beginPath();
    ctx.moveTo(sx + 13, sy);
    ctx.lineTo(sx + 32, sy);
    ctx.lineTo(sx + 19, sy + 24);
    ctx.lineTo(sx, sy + 24);
    ctx.closePath();
    ctx.fill();
  }

  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 8; c++) {
      const a = 0.22 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(t2pi * 2 - (r + c) * 0.5), 2);
      ctx.globalAlpha = a;
      ctx.fillStyle = (r + c) % 3 === 0 ? pal.cyan : pal.indigoText;
      ctx.beginPath();
      ctx.arc(c * 28, 928 + r * 28, 3.0, 0, TAU);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  ctx.restore();
  ctx.restore();
}
