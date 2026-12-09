// Optional Periodic 45° Semantic Inversion Curtain Choreography (Daylight <-> Nocturne)
// OFF by default in project.json (toggle via Wallpaper Engine property `inversion_sweep` or key "I").
// Because Neon Gemini's cutout renders identically in both polarities, the 45° window cuts seamlessly
// behind her silhouette with zero awkward cutout halo, while face-sanctuary clipping prevents any
// diagonal accent blade line from ever slashing across her blank face or goggles!

function withFaceEdgeSanctuary(ctx, L, heroOffX, heroOffY, drawFn) {
  const { W, H, faceX, faceY } = L;
  ctx.save();
  ctx.beginPath();
  ctx.rect(-64, -64, W + 128, H + 128);
  ctx.ellipse(faceX + heroOffX, faceY + heroOffY, 175, 205, 0.10, 0, TAU);
  ctx.clip("evenodd");
  drawFn();
  ctx.restore();
}

function renderInversionSweepOverlay(ctx, L, st, altPal, heroOffX, heroOffY, renderSceneFn) {
  if (!st.sweepActive || st.sweepProgress <= 0.001) return;
  const { W, H } = L;
  const prog = st.sweepProgress; // 0 -> 1 -> 0 smoothly
  const shift = H; // exact 45° Constructivist slope (dx = dy = H)

  // Left editorial/HUD diagonal window + right flank counterpoint window
  const leftBandW = 460 + prog * 780;
  const leftCenter = W * 0.24 + (1 - prog) * 320;
  const l0 = leftCenter - leftBandW * 0.5;
  const l1 = leftCenter + leftBandW * 0.5;

  const rightBandW = 160 + prog * 300;
  const r1 = W + shift * 0.65 - prog * 540;
  const r0 = r1 - rightBandW;

  // Render opposite polarity cleanly inside the 45° architectural windows (hero remains naturally un-inverted!)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(l0 + shift, -2);
  ctx.lineTo(l1 + shift, -2);
  ctx.lineTo(l1, H + 2);
  ctx.lineTo(l0, H + 2);
  ctx.closePath();
  ctx.moveTo(r0 + shift, -2);
  ctx.lineTo(r1 + shift, -2);
  ctx.lineTo(r1, H + 2);
  ctx.lineTo(r0, H + 2);
  ctx.closePath();
  ctx.clip();
  renderSceneFn(altPal);
  ctx.restore();

  // Accent cyan/magenta 45° slit rules skip Neon Gemini's blank face & goggles cleanly
  withFaceEdgeSanctuary(ctx, L, heroOffX, heroOffY, () => {
    const drawEdgeRule = (xBot, col, lw) => {
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(xBot + shift, -2);
      ctx.lineTo(xBot, H + 2);
      ctx.stroke();
      ctx.restore();
    };
    const a = smoothstep(0, 0.25, prog);
    ctx.save();
    ctx.globalAlpha = a;
    drawEdgeRule(l1, altPal.cyan, 5.5);
    drawEdgeRule(l1 + 12, altPal.magenta, 2.4);
    drawEdgeRule(l0, altPal.indigoText, 3.2);
    drawEdgeRule(r0, altPal.cyan, 3.6);
    ctx.restore();
  });
}
