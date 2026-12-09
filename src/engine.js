// Main PROJECT ARGON // GEMINI 60fps Runtime — Unified Sister Engine to OPUS 5.5:
// - Native 3440x1440 (21:9 WQHD) with full-bleed adaptive framing for 2560x1440 (16:9) & 32:9 (zero black bars!)
// - Dual Daylight / Nocturne themes + optional 45° semantic inversion sweep (with face protection)
// - Unified WASAPI silence-gated 128-bin stereo audio + low-volume AGC + browser Web Audio/Demo controls
// - Deterministic URL verification hooks (?theme=day|noc&demo=1&p=0..1&mx=..&my=..&par=..&mask=0|1&horizon=0|1&sweep=0|1&clock=0|1&grain=..&we=1&w=..&h=..)
// - Keyboard shortcuts: T theme | I inversion sweep | M masks | H horizon wave | D demo audio | Space manual arc pulse | P pause

function formatClock(dateObj) {
  const pad = (n) => (n < 10 ? "0" + n : String(n));
  return `${pad(dateObj.getHours())}:${pad(dateObj.getMinutes())}:${pad(dateObj.getSeconds())}`;
}

function bootArgonWallpaper(charDataUri) {
  const stage = document.getElementById("wallpaper-stage");
  const canvas = document.getElementById("wp");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: false });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const params = new URLSearchParams(window.location.search);
  const fixedP = params.has("p") ? parseFloat(params.get("p")) : null;
  const fixedT = params.has("t") ? parseFloat(params.get("t")) : null;
  const fixedMx = params.has("mx") ? parseFloat(params.get("mx")) : null;
  const fixedMy = params.has("my") ? parseFloat(params.get("my")) : null;
  const forceW = params.has("w") ? parseInt(params.get("w"), 10) : null;
  const forceH = params.has("h") ? parseInt(params.get("h"), 10) : null;
  const deterministic = (fixedP !== null && Number.isFinite(fixedP)) || (fixedT !== null && Number.isFinite(fixedT));

  const settings = {
    theme: params.get("theme") === "noc" ? "noc" : "day",
    audioSensitivity: params.has("sens") ? clamp(parseFloat(params.get("sens")) || 1.25, 0.2, 3.0) : 1.25,
    animationSpeed: params.has("speed") ? clamp(parseFloat(params.get("speed")) || 1.0, 0.2, 2.5) : 1.0,
    parallaxStrength: params.has("par") ? clamp(parseFloat(params.get("par")) || 0, 0, 2.0) : 1.0,
    paperGrain: params.has("grain") ? clamp(parseFloat(params.get("grain")) || 0, 0, 1.5) : 0.75,
    showMasks: params.get("mask") !== "0",
    showHorizon: params.get("horizon") === "1",
    inversionSweep: params.get("sweep") === "1",
    showClock: params.get("clock") !== "0",
  };

  const audio = new ArgonAudioBridge();
  if (params.get("demo") === "1") {
    audio.sourceMode = "demo";
  }

  let isWallpaperEngine = typeof window.wallpaperRegisterAudioListener === "function" || params.get("we") === "1";
  let weAudioRegistered = false;
  let wePaused = false;
  let userPaused = false;
  let pageHidden = Boolean(document.hidden);
  let stageSkipped = false;
  let ready = false;
  let rafId = 0;
  let lastTs = 0;
  let elapsed = fixedT !== null && Number.isFinite(fixedT)
    ? fixedT
    : (fixedP !== null && Number.isFinite(fixedP) ? fixedP * LOOP_SECONDS : 0);
  let totalSec = elapsed;

  let charImg = null;
  let grainDay = null;
  let grainNoc = null;
  let logicalW = DEFAULT_W;
  let logicalH = BASE_H;
  let layout = computeLayout(logicalW, logicalH, 2304 / 1728);

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const motion = { wavePhase: 0 };

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

  function tryRegisterWEAudio() {
    if (weAudioRegistered) return;
    if (typeof window.wallpaperRegisterAudioListener === "function") {
      isWallpaperEngine = true;
      try {
        window.wallpaperRegisterAudioListener((audioArray) => {
          audio.feed(audioArray);
        });
        weAudioRegistered = true;
      } catch (_) {}
    }
  }

  async function toggleBrowserLiveAudio() {
    if (isWallpaperEngine) return;
    if (audio.sourceMode === "web") {
      if (audio.mediaStream) {
        for (const tr of audio.mediaStream.getTracks()) tr.stop();
        audio.mediaStream = null;
      }
      audio.sourceMode = "idle";
      audio.rawLeft.fill(0);
      audio.rawRight.fill(0);
      return;
    }
    try {
      let stream = null;
      if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
        try {
          stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
          for (const vt of stream.getVideoTracks()) vt.stop();
          if (stream.getAudioTracks().length === 0) stream = null;
        } catch (_) {
          stream = null;
        }
      }
      if (!stream && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
        });
      }
      if (!stream) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audio.webCtx) audio.webCtx = new AudioCtx();
      if (audio.webCtx.state === "suspended") await audio.webCtx.resume();
      const src = audio.webCtx.createMediaStreamSource(stream);
      const analyser = audio.webCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.74;
      src.connect(analyser);
      audio.mediaStream = stream;
      audio.analyser = analyser;
      audio.freqBuf = new Uint8Array(analyser.frequencyBinCount);
      audio.sourceMode = "web";
      const tracks = stream.getAudioTracks();
      if (tracks[0]) {
        tracks[0].addEventListener("ended", () => {
          if (audio.sourceMode === "web") {
            audio.sourceMode = "idle";
            audio.rawLeft.fill(0);
            audio.rawRight.fill(0);
          }
        });
      }
    } catch (_) {}
  }

  function toggleDemoWave() {
    if (audio.sourceMode === "demo") {
      audio.sourceMode = "idle";
      audio.rawLeft.fill(0);
      audio.rawRight.fill(0);
    } else {
      if (audio.mediaStream) {
        for (const tr of audio.mediaStream.getTracks()) tr.stop();
        audio.mediaStream = null;
      }
      audio.sourceMode = "demo";
    }
  }

  function resizeCanvas() {
    const vw = forceW && forceW > 0 ? forceW : Math.max(320, window.innerWidth || DEFAULT_W);
    const vh = forceH && forceH > 0 ? forceH : Math.max(240, window.innerHeight || BASE_H);
    const viewAspect = vw / vh;

    logicalH = BASE_H;
    logicalW = clamp(Math.round(BASE_H * viewAspect), 2280, 4200);
    if (Math.abs(logicalW - 3440) <= 12) logicalW = 3440;
    if (Math.abs(logicalW - 2560) <= 12) logicalW = 2560;

    const bufW = forceW && forceW > 0 ? forceW : logicalW;
    const bufH = forceH && forceH > 0 ? forceH : logicalH;
    if (canvas.width !== bufW || canvas.height !== bufH) {
      canvas.width = bufW;
      canvas.height = bufH;
    }
    const imgAspect = charImg && charImg.naturalHeight ? charImg.naturalWidth / charImg.naturalHeight : 2304 / 1728;
    layout = computeLayout(logicalW, logicalH, imgAspect);
  }

  function renderSinglePolarity(pal, st, clockStr, mx, my) {
    const L = layout;
    const geom = computeGeometry(L, st.p, mx, my);

    // 1. Constructivist background architecture, Polar Audio Astrolabe & Right Indigo Spine
    drawBackgroundArchitecture(ctx, L, st, pal, audio, motion, { mx, my, charCenter: geom.charCenter });

    // 2. Back half of 3D Cyber Halo
    drawTiltedHaloArc(ctx, geom.halo.cx, geom.halo.cy, geom.halo.rx, geom.halo.ry, geom.halo.tilt, st, pal, audio, false);

    // 3. Crisp native 2304x1728 Neon Gemini character
    if (charImg) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(charImg, geom.charRect.x, geom.charRect.y, geom.charRect.w, geom.charRect.h);
    }

    // 4. Front half of 3D Cyber Halo
    drawTiltedHaloArc(ctx, geom.halo.cx, geom.halo.cy, geom.halo.rx, geom.halo.ry, geom.halo.tilt, st, pal, audio, true);

    // 5. Music-reactive Welding Torch Plasma Arc & Floating 4-Point Neon Stars
    drawWeldingArcFX(ctx, L, geom.torch.x, geom.torch.y, st, pal, audio);

    // 6. Foreground 45° Spears, Negative-Space Paper Cutouts, Optional Horizon Wave & Bottom-Right Blade Assembly
    drawForegroundBlades(ctx, L, st, pal, audio, settings);

    // 7. Swiss Constructivist "GEMINI" Title & Telemetry Console
    drawSwissConstructivistHUD(ctx, L, st, pal, audio, motion, clockStr, isWallpaperEngine);

    // 8. Matte gallery paper grain unify pass (multiply on Daylight, soft source-over on Nocturne!)
    if (settings.paperGrain > 0.01) {
      const pat = pal.isDark ? grainNoc : grainDay;
      if (pat) {
        ctx.save();
        ctx.globalAlpha = clamp(settings.paperGrain, 0, 1.5) * (pal.isDark ? 0.032 : 0.040);
        if (!pal.isDark) ctx.globalCompositeOperation = "multiply";
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, L.W, L.H);
        ctx.restore();
      }
    }

    return { heroOffX: geom.heroOffX, heroOffY: geom.heroOffY };
  }

  function renderFrame() {
    if (!ready) return;
    const p = fixedP !== null && Number.isFinite(fixedP) ? wrap01(fixedP) : wrap01(elapsed / LOOP_SECONDS);
    const st = computeArgonState(p, settings.inversionSweep);

    if (deterministic) {
      motion.wavePhase = st.p * 24;
      if (audio.sourceMode === "demo") {
        audio.fillDemoSpectrum(st.p, settings.audioSensitivity);
      }
    }

    const pal = PALETTES[settings.theme] || PALETTES.day;
    const altPal = pal.isDark ? PALETTES.day : PALETTES.noc;
    document.documentElement.style.background = pal.paper;
    document.body.style.background = pal.paper;
    if (stage) stage.style.backgroundColor = pal.paper;

    const hasForcedPointer = (fixedMx !== null && Number.isFinite(fixedMx)) || (fixedMy !== null && Number.isFinite(fixedMy));
    const effX = hasForcedPointer ? clamp(fixedMx || 0, -1, 1) : (deterministic ? 0 : pointer.x);
    const effY = hasForcedPointer ? clamp(fixedMy || 0, -1, 1) : (deterministic ? 0 : pointer.y);
    const mx = effX * settings.parallaxStrength;
    const my = effY * settings.parallaxStrength;

    const clockStr = settings.showClock
      ? (deterministic ? "12:06:00" : formatClock(new Date()))
      : null;

    ctx.save();
    ctx.setTransform(canvas.width / layout.W, 0, 0, canvas.height / layout.H, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const { heroOffX, heroOffY } = renderSinglePolarity(pal, st, clockStr, mx, my);

    if (settings.inversionSweep && st.sweepActive) {
      renderInversionSweepOverlay(ctx, layout, st, altPal, heroOffX, heroOffY, (targetPal) => {
        renderSinglePolarity(targetPal, st, clockStr, mx, my);
      });
    }

    ctx.restore();
  }

  function shouldAnimate() {
    if (!ready || deterministic || userPaused || wePaused) return false;
    if (!isWallpaperEngine && (pageHidden || stageSkipped)) return false;
    return true;
  }

  function tick(ts) {
    rafId = 0;
    if (!weAudioRegistered) tryRegisterWEAudio();
    if (!shouldAnimate()) return;

    if (!lastTs) lastTs = ts;
    const dtMs = Math.min(50, Math.max(1, ts - lastTs));
    lastTs = ts;
    const dtSec = dtMs * 0.001;
    const motionScale = reducedMotionQuery && reducedMotionQuery.matches ? 0.45 : 1.0;

    elapsed = (elapsed + dtSec * settings.animationSpeed * motionScale) % LOOP_SECONDS;
    totalSec += dtSec * settings.animationSpeed * motionScale;

    audio.step(dtSec, totalSec, settings.audioSensitivity);
    motion.wavePhase += dtSec * settings.animationSpeed * motionScale * lerp(0.24, 1.45, audio.liveMix);

    const ease = 1 - Math.exp(-dtSec * 4.5);
    pointer.x += (pointer.tx - pointer.x) * ease;
    pointer.y += (pointer.ty - pointer.y) * ease;

    renderFrame();
    rafId = window.requestAnimationFrame(tick);
  }

  function scheduleLoop() {
    if (shouldAnimate()) {
      if (!rafId) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    } else {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      renderFrame();
    }
  }

  function clientToLogical(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / Math.max(1, rect.width)) * layout.W,
      y: ((clientY - rect.top) / Math.max(1, rect.height)) * layout.H,
    };
  }

  function hitBox(pt, box) {
    return pt.x >= box.x && pt.x <= box.x + box.w && pt.y >= box.y && pt.y <= box.y + box.h;
  }

  const onPointerMove = (e) => {
    const w = Math.max(1, window.innerWidth || DEFAULT_W);
    const h = Math.max(1, window.innerHeight || BASE_H);
    pointer.tx = clamp((e.clientX / w - 0.5) * 2, -1, 1);
    pointer.ty = clamp((e.clientY / h - 0.5) * 2, -1, 1);
    if (!isWallpaperEngine) {
      const pt = clientToLogical(e.clientX, e.clientY);
      const overBtn = hitBox(pt, layout.uiButtons.micBtn) || hitBox(pt, layout.uiButtons.demoBtn);
      canvas.style.cursor = overBtn ? "pointer" : "default";
    }
  };
  const onPointerLeave = () => {
    pointer.tx = 0;
    pointer.ty = 0;
  };
  if (window.PointerEvent) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
  } else {
    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("mouseleave", onPointerLeave, { passive: true });
  }

  canvas.addEventListener("click", (e) => {
    if (isWallpaperEngine) return;
    const pt = clientToLogical(e.clientX, e.clientY);
    if (hitBox(pt, layout.uiButtons.micBtn)) {
      toggleBrowserLiveAudio();
    } else if (hitBox(pt, layout.uiButtons.demoBtn)) {
      toggleDemoWave();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      audio.triggerManualArc();
      if (deterministic) renderFrame();
    } else if (e.key === "p" || e.key === "P") {
      userPaused = !userPaused;
      scheduleLoop();
    } else if (e.key === "t" || e.key === "T") {
      settings.theme = settings.theme === "day" ? "noc" : "day";
      if (deterministic) renderFrame();
    } else if (e.key === "i" || e.key === "I") {
      settings.inversionSweep = !settings.inversionSweep;
      if (deterministic) renderFrame();
    } else if (e.key === "m" || e.key === "M") {
      settings.showMasks = !settings.showMasks;
      if (deterministic) renderFrame();
    } else if (e.key === "h" || e.key === "H") {
      settings.showHorizon = !settings.showHorizon;
      if (deterministic) renderFrame();
    } else if (e.key === "d" || e.key === "D") {
      if (!isWallpaperEngine) toggleDemoWave();
    }
  });

  window.addEventListener("resize", () => {
    resizeCanvas();
    if (deterministic || !shouldAnimate()) renderFrame();
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    pageHidden = Boolean(document.hidden);
    scheduleLoop();
  });

  if (stage && "contentVisibility" in document.documentElement.style) {
    stage.addEventListener("contentvisibilityautostatechange", (e) => {
      stageSkipped = Boolean(e.skipped);
      scheduleLoop();
    });
  }

  tryRegisterWEAudio();
  window.addEventListener("DOMContentLoaded", tryRegisterWEAudio);
  window.addEventListener("load", tryRegisterWEAudio);

  // Unified Wallpaper Engine property listener (1:1 parity with OPUS 5.5!)
  window.wallpaperPropertyListener = {
    applyUserProperties(props) {
      isWallpaperEngine = true;
      tryRegisterWEAudio();
      if (!props) return;
      if (props.theme_mode && props.theme_mode.value !== undefined) {
        settings.theme = props.theme_mode.value === "noc" ? "noc" : "day";
      }
      if (props.audio_sensitivity && props.audio_sensitivity.value !== undefined) {
        const v = Number(props.audio_sensitivity.value);
        if (Number.isFinite(v)) settings.audioSensitivity = clamp(v, 0.2, 3.0);
      }
      if (props.animation_speed && props.animation_speed.value !== undefined) {
        const v = Number(props.animation_speed.value);
        if (Number.isFinite(v)) settings.animationSpeed = clamp(v, 0.2, 2.5);
      }
      if (props.parallax_strength && props.parallax_strength.value !== undefined) {
        const v = Number(props.parallax_strength.value);
        if (Number.isFinite(v)) settings.parallaxStrength = clamp(v, 0, 2.0);
      }
      if (props.paper_grain && props.paper_grain.value !== undefined) {
        const v = Number(props.paper_grain.value);
        if (Number.isFinite(v)) settings.paperGrain = clamp(v, 0, 1.5);
      }
      if (props.show_masks && props.show_masks.value !== undefined) {
        settings.showMasks = Boolean(props.show_masks.value);
      }
      if (props.show_horizon_wave && props.show_horizon_wave.value !== undefined) {
        settings.showHorizon = Boolean(props.show_horizon_wave.value);
      }
      if (props.inversion_sweep && props.inversion_sweep.value !== undefined) {
        settings.inversionSweep = Boolean(props.inversion_sweep.value);
      }
      if (props.show_clock && props.show_clock.value !== undefined) {
        settings.showClock = Boolean(props.show_clock.value);
      }
      renderFrame();
    },
    setPaused(isPaused) {
      wePaused = Boolean(isPaused);
      scheduleLoop();
    },
  };

  // Expose lightweight read-only diagnostic hook for automated testing
  window.__ARGON_WP__ = {
    getLayout: () => layout,
    getSettings: () => ({ ...settings }),
    computeArgonState,
    ArgonAudioBridge,
    renderAt(pVal) {
      elapsed = wrap01(pVal) * LOOP_SECONDS;
      renderFrame();
    },
  };

  grainDay = createPaperGrainPattern(ctx, false);
  grainNoc = createPaperGrainPattern(ctx, true);

  const img = new Image();
  img.decoding = "sync";
  const start = () => {
    if (img.naturalWidth > 0) charImg = img;
    ready = true;
    resizeCanvas();
    renderFrame();
    scheduleLoop();
  };
  img.onload = start;
  img.onerror = start;
  img.src = charDataUri;
}
