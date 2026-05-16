export interface WavesMeshOptions {
  /** RGB triple as string, e.g. "36,118,255" */
  color?: string;
  /** Overall time multiplier — 0.5 calm, 1 default, 2 storm */
  speed?: number;
  /** Amplitude multiplier — 0.5 subtle, 1 default, 1.5 dramatic */
  intensity?: number;
  /**
   * Where the water surface (horizon) sits on screen, as a fraction of height.
   * 0.45 = horizon at 45% from top, water fills bottom 55%.
   */
  horizonAt?: number;
  /**
   * How many row layers to draw (1–38). Fewer rows = less depth toward the back.
   * Rows are counted from the dense foreground inward.
   */
  rows?: number;
}

/* -------------------------------------------------------
   Wave layers — inspired by real ocean spectral analysis.
   ------------------------------------------------------- */
const WAVE_LAYERS = [
  { amp: 42, freqX: 0.0095, freqZ: 0.013, speed: 0.42 }, // long ocean swell
  { amp: 24, freqX: 0.0190, freqZ: 0.009, speed: 0.68 }, // secondary swell
  { amp: 16, freqX: 0.0340, freqZ: 0.023, speed: 0.95 }, // wind chop
  { amp:  9, freqX: 0.0580, freqZ: 0.041, speed: 1.40 }, // short chop
  { amp:  5, freqX: 0.0920, freqZ: 0.065, speed: 2.10 }, // micro-ripple
];

const GRID_COLS  = 54;
const GRID_ROWS  = 38;
const GRID_SPACE = 70;
const W_HALF     = ((GRID_COLS - 1) * GRID_SPACE) / 2;

const CAM_Y       = 420;
const CAM_Z       = -80;
const FOCAL       = 560;

const SWELL_SPEED  = 0.45;
const SWELL_AMOUNT = 0.32;
const RIPPLE_AMP   = 16;
const RIPPLE_SPEED = 1.30;

function waveY(wx: number, wz: number, t: number, intensity: number): number {
  const swell = 1 + SWELL_AMOUNT * Math.sin(t * SWELL_SPEED + wz * 0.003);
  let y = 0;
  for (const w of WAVE_LAYERS) {
    y += (w.amp * swell * intensity) *
         Math.sin(wx * w.freqX + wz * w.freqZ + t * w.speed);
  }
  y += (RIPPLE_AMP * intensity) *
       Math.sin(wx * 0.011 + wz * 0.007 - t * RIPPLE_SPEED);
  y += (RIPPLE_AMP * 0.5 * intensity) *
       Math.sin(-wx * 0.009 + wz * 0.013 + t * RIPPLE_SPEED * 0.7);
  return y;
}

function project(
  wx: number, wy: number, wz: number,
  width: number, height: number,
  horizonY: number,
): { x: number; y: number; z: number } | null {
  const dz = wz - CAM_Z;
  if (dz <= 0) return null;
  const scale = FOCAL / dz;
  return {
    x: width  / 2 + wx * scale,
    // Flipped: horizon at BOTTOM, water extends UPWARD.
    // Far rows (small scale) → just above horizonY (dense, foreground).
    // Close rows (large scale) → far above horizonY (sparse, background).
    y: horizonY - (CAM_Y - wy) * scale,
    z: dz,
  };
}

export function initWavesMesh(
  canvas: HTMLCanvasElement,
  opts: WavesMeshOptions = {}
): () => void {
  const color      = opts.color      ?? "36,118,255";
  const speedMul   = opts.speed      ?? 1;
  const intensity  = opts.intensity  ?? 1;
  const horizonAt  = opts.horizonAt  ?? 0.93;   // horizon near bottom: water fills lower area
  const rowCount   = Math.max(1, Math.min(Math.round(opts.rows ?? GRID_ROWS), GRID_ROWS));

  const ctx = canvas.getContext("2d")!;
  let t      = 0;
  let raf    = 0;
  let lastTs = 0;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width  = Math.floor(canvas.clientWidth  * dpr);
    canvas.height = Math.floor(canvas.clientHeight * dpr);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
  }

  function draw(ts: number) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    const W  = canvas.clientWidth;
    const H  = canvas.clientHeight;
    const horizonY = H * horizonAt;   // screen Y of the water surface

    ctx.clearRect(0, 0, W, H);

    /* --------------------------------------------------
       CLIP — only render above the horizon line.
       Horizon is now at the BOTTOM: water extends upward.
       Dense rows sit just above horizonY (foreground).
       -------------------------------------------------- */
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, horizonY);
    ctx.clip();

    /* ---- Build projected grid ---- */
    type Pt = { x: number; y: number; z: number; wy: number } | null;
    const pts: Pt[][] = [];
    const ziStart = GRID_ROWS - rowCount;

    for (let zi = ziStart; zi < GRID_ROWS; zi++) {
      pts[zi] = [];
      const wz = zi * GRID_SPACE + 55;
      for (let xi = 0; xi < GRID_COLS; xi++) {
        const wx = xi * GRID_SPACE - W_HALF;
        const wy = waveY(wx, wz, t, intensity);
        const p  = project(wx, wy, wz, W, H, horizonY);
        pts[zi][xi] = p ? { ...p, wy } : null;
      }
    }

    /* --------------------------------------------------
       PASS 1 — HORIZONTAL lines (wave rows, smooth bezier)
       Opacity + line-width grow with depth (closer = thicker).
       -------------------------------------------------- */
    for (let zi = ziStart; zi < GRID_ROWS; zi++) {
      ctx.beginPath();
      let started = false;

      for (let xi = 0; xi < GRID_COLS; xi++) {
        const p = pts[zi][xi];
        if (!p) continue;
        if (!started) {
          ctx.moveTo(p.x, p.y);
          started = true;
        } else {
          const prev = pts[zi][xi - 1];
          if (prev) {
            const mx = (prev.x + p.x) / 2;
            const my = (prev.y + p.y) / 2;
            ctx.quadraticCurveTo(prev.x, prev.y, mx, my);
          }
        }
      }
      const last = pts[zi][GRID_COLS - 1];
      if (last) ctx.lineTo(last.x, last.y);

      // Far rows (large zi) → near horizonY = visual foreground → brighter + thicker.
      // Close rows (small zi) → near screen top = visual background → dimmer + thinner.
      const depthFactor   = zi / (GRID_ROWS - 1);
      const baseAlpha     = 0.025 + depthFactor * 0.24;
      const lw            = 0.3 + depthFactor * 1.2;
      ctx.strokeStyle = `rgba(${color},${baseAlpha.toFixed(3)})`;
      ctx.lineWidth   = lw;
      ctx.stroke();
    }

    /* --------------------------------------------------
       PASS 2 — CREST highlights (foam / light reflection)
       Only segments whose world-Y is in the upper fraction
       get a brighter cyan-white stroke.
       -------------------------------------------------- */
    const maxAmp = (42 + 24 + 16 + 9 + 5 + 16) * intensity * (1 + SWELL_AMOUNT);

    for (let zi = Math.max(ziStart, 2); zi < GRID_ROWS; zi += 2) {
      for (let xi = 1; xi < GRID_COLS - 1; xi++) {
        const p    = pts[zi][xi];
        const prev = pts[zi][xi - 1];
        if (!p || !prev) continue;

        const heightNorm = p.wy / maxAmp;
        if (heightNorm < 0.22) continue;

        const strength = Math.min(1, (heightNorm - 0.22) / 0.44);
        const alpha    = strength * 0.24;

        ctx.beginPath();
        const mx = (prev.x + p.x) / 2;
        const my = (prev.y + p.y) / 2;
        ctx.moveTo(prev.x, prev.y);
        ctx.quadraticCurveTo(p.x, p.y, mx, my);
        ctx.strokeStyle = `rgba(140,200,255,${alpha.toFixed(3)})`;
        ctx.lineWidth   = 0.6 + strength * 0.6;
        ctx.stroke();
      }
    }

    /* --------------------------------------------------
       PASS 3 — VERTICAL lines (depth / perspective grid)
       Center columns brightest, edge-faded.
       -------------------------------------------------- */
    for (let xi = 0; xi < GRID_COLS; xi++) {
      ctx.beginPath();
      let started = false;
      for (let zi = ziStart; zi < GRID_ROWS; zi++) {
        const p = pts[zi][xi];
        if (!p) continue;
        if (!started) { ctx.moveTo(p.x, p.y); started = true; }
        else           { ctx.lineTo(p.x, p.y); }
      }
      const centerDist = Math.abs((xi / (GRID_COLS - 1)) - 0.5) * 2;
      const edgeFade   = Math.max(0, 1 - centerDist * 1.5);
      ctx.strokeStyle = `rgba(${color},${(0.055 * edgeFade).toFixed(3)})`;
      ctx.lineWidth   = 0.5;
      ctx.stroke();
    }

    ctx.restore(); // end clip region

    /* --------------------------------------------------
       TOP FADE — dissolves sparse background rows into the
       dark background. Gradient goes: solid bg at very top
       → transparent so the dense foreground rows show clearly.
       -------------------------------------------------- */
    const fadeH = horizonY * 0.60;
    const grad  = ctx.createLinearGradient(0, 0, 0, fadeH);
    grad.addColorStop(0,   "rgba(5,5,5,1)");
    grad.addColorStop(1,   "rgba(5,5,5,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, fadeH);

    /* --------------------------------------------------
       BOTTOM EDGE — thin gradient at the horizon line itself
       so the clip doesn't leave a hard edge.
       -------------------------------------------------- */
    const edgeH = H * 0.04;
    const edgeGrad = ctx.createLinearGradient(0, horizonY - edgeH, 0, horizonY);
    edgeGrad.addColorStop(0, "rgba(5,5,5,0)");
    edgeGrad.addColorStop(1, "rgba(5,5,5,1)");
    ctx.fillStyle = edgeGrad;
    ctx.fillRect(0, horizonY - edgeH, W, edgeH);

    t  += dt * 1.2 * speedMul;
    raf = requestAnimationFrame(draw);
  }

  function start() {
    cancelAnimationFrame(raf);
    lastTs = 0;
    resize();
    raf = requestAnimationFrame(draw);
  }

  const onResize     = () => start();
  const onVisibility = () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else start();
  };

  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVisibility);
  start();

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
