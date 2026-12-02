// ============================================================================
// 🎄 CHRISTMAS THEME MODULE (Snow, Santa Hats, Santa Sleigh, Christmas Trees)
// ============================================================================
// EASY REMOVAL GUIDE:
//   Option 1 (Instant Off): Change `CHRISTMAS_ENABLED` below from `true` to `false`.
//   Option 2 (Full Remove): Delete this `src/christmas/` folder and remove the
//                           Christmas import & 2 calls in `src/main.js`.
// ============================================================================

export const CHRISTMAS_ENABLED = true;

import "./christmas.css";

const STORAGE_PAUSE_KEY = "study_xmas_animations_paused";

// --- Crisp Vector SVGs ---
const SANTA_HAT_SVG = `
<svg viewBox="0 0 40 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M8 23C9 12 16 4 27 5C32 5.5 35 9 34 13C31 12 28 13 26 16C24 19 25 22 26 23H8Z" fill="url(#xmasHatRed)"/>
  <path d="M27 5C32 5.5 35 9 34 13C33 10.5 30.5 9 27 9.5C22 10 17 15 15 22H10C11 12 17 4.5 27 5Z" fill="#ef4444" opacity="0.55"/>
  <circle cx="34.5" cy="13.5" r="4.2" fill="#f8fafc"/>
  <circle cx="33.8" cy="12.8" r="1.4" fill="#ffffff"/>
  <rect x="4.5" y="21.5" width="24" height="6.8" rx="3.4" fill="#f8fafc"/>
  <path d="M6.5 23.2C9 21.8 13 22 16.5 22.8C20 22 24 22 26.5 23.2" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
  <defs>
    <linearGradient id="xmasHatRed" x1="8" y1="5" x2="32" y2="24" gradientUnits="userSpaceOnUse">
      <stop stop-color="#ef4444"/>
      <stop offset="1" stop-color="#b91c1c"/>
    </linearGradient>
  </defs>
</svg>`;

const SANTA_SLEIGH_SVG = `
<svg viewBox="0 0 280 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Stardust Trail -->
  <g opacity="0.85">
    <circle cx="10" cy="46" r="1.8" fill="#fde68a"/>
    <circle cx="22" cy="39" r="1.3" fill="#bae6fd"/>
    <circle cx="31" cy="51" r="1.5" fill="#fde68a"/>
    <path d="M16 53L17.2 55.6L20 56L17.8 57.8L18.4 60.5L16 59L13.6 60.5L14.2 57.8L12 56L14.8 55.6L16 53Z" fill="#fbbf24" opacity="0.75"/>
  </g>

  <!-- Gift Sack & Presents in Sleigh -->
  <ellipse cx="64" cy="38" rx="11" ry="12" fill="#b45309"/>
  <rect x="55" y="30" width="9" height="9" rx="1.5" fill="#10b981" transform="rotate(-12 55 30)"/>
  <path d="M59.5 30V39M55 34.5H64" stroke="#fbbf24" stroke-width="1.2" transform="rotate(-12 55 30)"/>
  <rect x="65" y="28" width="8" height="8" rx="1.5" fill="#38bdf8" transform="rotate(10 65 28)"/>

  <!-- Santa Claus -->
  <g>
    <!-- Body -->
    <path d="M77 32C77 27 81 24 86 24C91 24 94 28 94 34V44H77V32Z" fill="#dc2626"/>
    <!-- Waving Arm -->
    <path d="M89 28L98 19" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="99" cy="18" r="2.6" fill="#f8fafc"/>
    <!-- Head & Beard -->
    <circle cx="85.5" cy="19.5" r="5" fill="#fed7aa"/>
    <path d="M80.5 21C80.5 25.5 83 28 86 28C89 28 91 25.5 91 21C88.5 22.2 83 22.2 80.5 21Z" fill="#ffffff"/>
    <!-- Santa Hat -->
    <path d="M80 17C81 11 86 9 91 11L94 14L89 16H80Z" fill="#dc2626"/>
    <rect x="79.5" y="15.2" width="11.5" height="2.6" rx="1.3" fill="#ffffff"/>
    <circle cx="94.5" cy="13.5" r="2" fill="#ffffff"/>
  </g>

  <!-- Sleigh Body & Golden Runners -->
  <path d="M44 43C44 38 48 36 53 37L82 40C91 41 98 37 104 33C107 31 110 34 108 38C104 46 96 52 84 52H53C47 52 44 48 44 43Z" fill="url(#xmasSleighRed)"/>
  <path d="M46 41C55 42 75 43 85 43C93 43 100 39 105 35" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>
  <!-- Sleigh Runner -->
  <path d="M40 57H102C109 57 113 53 114 48" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M56 52V57M88 52V57" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>

  <!-- Reins -->
  <path d="M98 31C126 39 156 38 188 33M98 32C132 42 178 40 232 32" stroke="#fcd34d" stroke-width="1.1" stroke-dasharray="3 2" opacity="0.85"/>

  <!-- Back Reindeer -->
  <g transform="translate(152, 22)">
    <ellipse cx="22" cy="21" rx="12" ry="6.5" fill="#92400e"/>
    <path d="M30 18L36 10L42 11L40 15L34 17Z" fill="#92400e"/>
    <circle cx="42.5" cy="11.5" r="1.4" fill="#451a03"/>
    <!-- Antlers -->
    <path d="M35 10L33 2M33 6L29 4M37 10L39 3" stroke="#d97706" stroke-width="1.5" stroke-linecap="round"/>
    <!-- Legs -->
    <path d="M14 25L8 34M18 26L15 36M28 25L35 33M31 24L39 29" stroke="#78350f" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Harness -->
    <path d="M27 16L31 24" stroke="#ef4444" stroke-width="2"/>
  </g>

  <!-- Lead Reindeer (Rudolph) -->
  <g transform="translate(206, 17)">
    <ellipse cx="22" cy="21" rx="12.5" ry="6.8" fill="#b45309"/>
    <path d="M30 18L37 9L44 10.5L41 15L35 17Z" fill="#b45309"/>
    <!-- Glowing Red Nose -->
    <circle cx="44.8" cy="11.2" r="2.4" fill="#ef4444"/>
    <circle cx="44.8" cy="11.2" r="4.5" fill="#ef4444" opacity="0.35"/>
    <!-- Antlers -->
    <path d="M36 9L34 1M34 5L30 3M38 9L41 2" stroke="#f59e0b" stroke-width="1.5" stroke-linecap="round"/>
    <!-- Legs -->
    <path d="M13 25L7 33M18 26L14 36M29 25L37 32M32 23L41 27" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Harness -->
    <path d="M27 16L31 24" stroke="#10b981" stroke-width="2"/>
  </g>

  <defs>
    <linearGradient id="xmasSleighRed" x1="44" y1="33" x2="108" y2="52" gradientUnits="userSpaceOnUse">
      <stop stop-color="#dc2626"/>
      <stop offset="1" stop-color="#991b1b"/>
    </linearGradient>
  </defs>
</svg>`;

function createChristmasTreeSVG(idSuffix = "main") {
  return `
<svg viewBox="0 0 120 155" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Soft Snow Mound -->
  <ellipse cx="60" cy="145" rx="44" ry="7" fill="#e2e8f0" opacity="0.55"/>
  <!-- Trunk -->
  <rect x="52" y="124" width="16" height="20" rx="3" fill="#78350f"/>
  <!-- Bottom Tier -->
  <path d="M60 66L16 128C14.5 130 16 132 18.5 132H101.5C104 132 105.5 130 104 128L60 66Z" fill="url(#xmasTreeG1_${idSuffix})"/>
  <!-- Middle Tier -->
  <path d="M60 40L24 96C22.5 98 24 100 26.5 100H93.5C96 100 97.5 98 96 96L60 40Z" fill="url(#xmasTreeG2_${idSuffix})"/>
  <!-- Top Tier -->
  <path d="M60 18L34 64C32.5 66 34 68 36.5 68H83.5C86 68 87.5 66 86 64L60 18Z" fill="url(#xmasTreeG3_${idSuffix})"/>
  <!-- Subtle Snow Tips -->
  <path d="M36 65C43 69 52 67 60 65C68 67 77 69 84 65" stroke="#f1f5f9" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
  <path d="M26 97C36 101 48 99 60 97C72 99 84 101 94 97" stroke="#f1f5f9" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>
  <!-- Garland -->
  <path d="M43 56C54 62 66 62 77 56" stroke="#fbbf24" stroke-width="1.5" stroke-linecap="round" opacity="0.75"/>
  <path d="M32 88C50 96 70 96 88 88" stroke="#fbbf24" stroke-width="1.6" stroke-linecap="round" opacity="0.75"/>
  <path d="M24 119C48 128 72 128 96 119" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>
  <!-- Twinkling Ornaments -->
  <circle class="xmas-ornament-1" cx="50" cy="52" r="3.4" fill="#ef4444"/>
  <circle class="xmas-ornament-2" cx="69" cy="60" r="3" fill="#38bdf8"/>
  <circle class="xmas-ornament-3" cx="44" cy="84" r="3.6" fill="#fbbf24"/>
  <circle class="xmas-ornament-4" cx="73" cy="88" r="3.5" fill="#ef4444"/>
  <circle class="xmas-ornament-2" cx="58" cy="108" r="3.8" fill="#38bdf8"/>
  <circle class="xmas-ornament-1" cx="36" cy="116" r="3.6" fill="#fbbf24"/>
  <circle class="xmas-ornament-3" cx="82" cy="117" r="3.6" fill="#ef4444"/>
  <!-- Golden Star -->
  <path class="xmas-tree-star" d="M60 4L63.2 11.2L71 12L65 17.2L66.8 25L60 20.8L53.2 25L55 17.2L49 12L56.8 11.2L60 4Z" fill="#fbbf24"/>
  <defs>
    <linearGradient id="xmasTreeG1_${idSuffix}" x1="60" y1="66" x2="60" y2="132" gradientUnits="userSpaceOnUse">
      <stop stop-color="#059669"/>
      <stop offset="1" stop-color="#064e3b"/>
    </linearGradient>
    <linearGradient id="xmasTreeG2_${idSuffix}" x1="60" y1="40" x2="60" y2="100" gradientUnits="userSpaceOnUse">
      <stop stop-color="#10b981"/>
      <stop offset="1" stop-color="#065f46"/>
    </linearGradient>
    <linearGradient id="xmasTreeG3_${idSuffix}" x1="60" y1="18" x2="60" y2="68" gradientUnits="userSpaceOnUse">
      <stop stop-color="#34d399"/>
      <stop offset="1" stop-color="#047857"/>
    </linearGradient>
  </defs>
</svg>`;
}

// --- State ---
let _initialized = false;
let _snowAnimId = null;
let _sleighAnimId = null;
let _sleighTimerId = null;
let _refreshRafId = null;
let _isPaused = false;

try {
  _isPaused = localStorage.getItem(STORAGE_PAUSE_KEY) === "1";
} catch (e) {}

function isLessonFocusRoute() {
  const p = window.location.pathname || "";
  // e.g. /recording/maths/theory/lesson1
  if (p.startsWith("/recording/")) {
    const parts = p.split("/").filter(Boolean);
    return parts.length >= 4;
  }
  return false;
}

// --- 1. Falling Snow Canvas ---
function startSnowOverlay() {
  let canvas = document.getElementById("christmas-snow-canvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = "christmas-snow-canvas";
    document.body.appendChild(canvas);
  }

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let flakes = [];

  // Pre-render crisp ❄️ branched crystal sprites once for ultra-smooth 60fps performance
  function buildSnowflakeSprite(strokeColor, glowColor) {
    const dim = 48; // 2x crisp sprite canvas
    const off = document.createElement("canvas");
    off.width = dim;
    off.height = dim;
    const octx = off.getContext("2d");
    const c = dim / 2;
    const R = 18;

    octx.translate(c, c);
    octx.strokeStyle = strokeColor;
    octx.fillStyle = strokeColor;
    octx.lineWidth = 2.1;
    octx.lineCap = "round";
    octx.lineJoin = "round";
    octx.shadowColor = glowColor;
    octx.shadowBlur = 4;

    for (let i = 0; i < 6; i++) {
      octx.save();
      octx.rotate((i * Math.PI) / 3);

      // Main crystal arm
      octx.beginPath();
      octx.moveTo(0, 0);
      octx.lineTo(0, -R);
      octx.stroke();

      // Outer chevron branches
      octx.beginPath();
      octx.moveTo(-4.6, -R * 0.82);
      octx.lineTo(0, -R * 0.62);
      octx.lineTo(4.6, -R * 0.82);
      octx.stroke();

      // Inner chevron branches
      octx.beginPath();
      octx.moveTo(-3.2, -R * 0.48);
      octx.lineTo(0, -R * 0.33);
      octx.lineTo(3.2, -R * 0.48);
      octx.stroke();

      octx.restore();
    }

    // Center crystal hub
    octx.beginPath();
    octx.arc(0, 0, 1.8, 0, Math.PI * 2);
    octx.fill();

    return off;
  }

  const sprites = {
    darkWhite: buildSnowflakeSprite("rgba(255, 255, 255, 0.95)", "rgba(255, 255, 255, 0.45)"),
    darkIcy: buildSnowflakeSprite("rgba(186, 230, 253, 0.95)", "rgba(56, 189, 248, 0.5)"),
    lightIcy: buildSnowflakeSprite("rgba(56, 189, 248, 0.85)", "rgba(14, 165, 233, 0.35)"),
    lightSlate: buildSnowflakeSprite("rgba(100, 116, 139, 0.72)", "rgba(148, 163, 184, 0.25)")
  };

  function createFlake(randomY = false) {
    const isMobile = width < 768;
    const size = (isMobile ? 8 : 9) + Math.random() * (isMobile ? 8 : 10);
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20 - Math.random() * 40,
      size,
      // Pixels per second (frame-rate independent across 30Hz/60Hz/120Hz devices)
      speedY: 28 + Math.random() * 48 + size * 1.4,
      driftAmp: 14 + Math.random() * 28,
      driftFreq: 0.45 + Math.random() * 0.75,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 1.05,
      alpha: 0.32 + Math.random() * 0.5,
      tint: Math.random() > 0.65 ? "icy" : "white"
    };
  }

  function resize() {
    const nextW = window.innerWidth || document.documentElement.clientWidth || 0;
    const nextH = window.innerHeight || document.documentElement.clientHeight || 0;
    if (nextW < 1 || nextH < 1) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = nextW;
    height = nextH;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = width < 768 ? 22 : 44;
    if (flakes.length === 0) {
      for (let i = 0; i < targetCount; i++) flakes.push(createFlake(true));
    } else {
      if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
      // Ensure no flakes remain out of bounds after orientation/resize
      for (let i = 0; i < flakes.length; i++) {
        if (flakes[i].x > width + 20) flakes[i].x = Math.random() * width;
        if (flakes[i].y > height + 20) flakes[i].y = Math.random() * height;
      }
    }
  }

  resize();
  window.addEventListener("resize", resize);

  let elapsedSec = 0;
  let lastTime = 0;

  function renderFrame(now) {
    if (document.hidden || _isPaused) {
      _snowAnimId = null;
      lastTime = 0;
      return;
    }

    if (width < 1 || height < 1) {
      resize();
    }

    if (!lastTime) lastTime = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    elapsedSec += dt;

    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.speedY * dt;
      f.x += Math.sin(elapsedSec * f.driftFreq + f.phase) * f.driftAmp * dt;
      f.rot += f.rotSpeed * dt;

      if (f.y > height + 20) {
        flakes[i] = createFlake(false);
        continue;
      }
      if (f.x > width + 20) f.x = -20;
      if (f.x < -20) f.x = width + 20;

      const sprite = isLight
        ? (f.tint === "icy" ? sprites.lightIcy : sprites.lightSlate)
        : (f.tint === "icy" ? sprites.darkIcy : sprites.darkWhite);

      ctx.save();
      ctx.globalAlpha = f.alpha;
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
      ctx.restore();
    }

    ctx.globalAlpha = 1;
    _snowAnimId = requestAnimationFrame(renderFrame);
  }

  const ensureRunning = () => {
    if (!_snowAnimId && !document.hidden && !_isPaused) {
      lastTime = 0;
      _snowAnimId = requestAnimationFrame(renderFrame);
    }
  };

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) ensureRunning();
  });
  window.addEventListener("focus", ensureRunning);
  window.addEventListener("pageshow", ensureRunning);

  window.__xmasEnsureSnow = ensureRunning;
  window.__xmasClearSnow = () => ctx.clearRect(0, 0, width, height);
  ensureRunning();
}

// --- 2. Santa & Reindeer Sleigh Flight (rAF-driven for all devices) ---
function initSantaSleigh() {
  let sleigh = document.getElementById("xmas-santa-sleigh");
  if (!sleigh) {
    sleigh = document.createElement("div");
    sleigh.id = "xmas-santa-sleigh";
    sleigh.innerHTML = SANTA_SLEIGH_SVG;
    document.body.appendChild(sleigh);
  }

  const FLIGHT_DURATION_SEC = 16;
  const REST_DELAY_MS = 22000;
  let flightElapsed = 0;
  let lastFrame = 0;

  function hideSleigh() {
    sleigh.style.opacity = "0";
    sleigh.style.transform = "translate3d(-320px, 0, 0)";
  }

  function stepFlight(now) {
    if (
      _isPaused ||
      document.hidden ||
      document.body.classList.contains("chat-fullscreen-mode") ||
      document.body.classList.contains("xmas-lesson-focus")
    ) {
      _sleighAnimId = null;
      lastFrame = 0;
      hideSleigh();
      scheduleNextFlight(8000);
      return;
    }

    if (!lastFrame) lastFrame = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;
    flightElapsed += dt;

    const progress = Math.min(1, flightElapsed / FLIGHT_DURATION_SEC);
    const vw = window.innerWidth || document.documentElement.clientWidth || 1024;
    const sleighWidth = sleigh.offsetWidth || (vw < 640 ? 165 : 230);

    const startX = -sleighWidth - 40;
    const endX = vw + 60;
    const x = startX + progress * (endX - startX);
    const y = Math.sin(progress * Math.PI * 3.5) * 14;
    const rot = Math.cos(progress * Math.PI * 3.5) * 2.6;
    const scale = 0.92 + Math.sin(progress * Math.PI) * 0.08;

    let opacity = 0.9;
    if (progress < 0.08) {
      opacity = (progress / 0.08) * 0.9;
    } else if (progress > 0.9) {
      opacity = ((1 - progress) / 0.1) * 0.9;
    }

    sleigh.style.opacity = opacity.toFixed(3);
    sleigh.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;

    if (progress < 1) {
      _sleighAnimId = requestAnimationFrame(stepFlight);
    } else {
      _sleighAnimId = null;
      lastFrame = 0;
      hideSleigh();
      scheduleNextFlight(REST_DELAY_MS);
    }
  }

  function startFlight() {
    if (_sleighAnimId) return;
    if (
      _isPaused ||
      document.hidden ||
      document.body.classList.contains("chat-fullscreen-mode") ||
      document.body.classList.contains("xmas-lesson-focus")
    ) {
      scheduleNextFlight(8000);
      return;
    }
    flightElapsed = 0;
    lastFrame = 0;
    _sleighAnimId = requestAnimationFrame(stepFlight);
  }

  function scheduleNextFlight(delayMs) {
    clearTimeout(_sleighTimerId);
    _sleighTimerId = setTimeout(startFlight, delayMs);
  }

  const ensureSleigh = () => {
    if (!_sleighAnimId && !_isPaused && !document.hidden) {
      scheduleNextFlight(1800);
    }
  };

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) ensureSleigh();
  });

  window.__xmasEnsureSleigh = ensureSleigh;
  window.__xmasStopSleigh = () => {
    clearTimeout(_sleighTimerId);
    if (_sleighAnimId) {
      cancelAnimationFrame(_sleighAnimId);
      _sleighAnimId = null;
    }
    hideSleigh();
  };

  scheduleNextFlight(2000);
}

// --- 3. Ambient Corner Tree & Subtle Snow Toggle ---
function initCornerTreeAndToggle() {
  if (!document.getElementById("xmas-corner-tree")) {
    const tree = document.createElement("div");
    tree.id = "xmas-corner-tree";
    tree.innerHTML = createChristmasTreeSVG("corner");
    document.body.appendChild(tree);
  }

  let btn = document.getElementById("xmas-toggle-btn");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "xmas-toggle-btn";
    btn.type = "button";
    document.body.appendChild(btn);
  }

  const syncToggleUI = () => {
    document.body.classList.toggle("xmas-animations-paused", _isPaused);
    btn.title = _isPaused ? "Resume Christmas Snow & Santa" : "Pause Christmas Snow & Santa";
    btn.innerHTML = _isPaused
      ? `<span>🎄</span><span>Snow Off</span>`
      : `<span>❄️</span><span>Snow On</span>`;
  };

  syncToggleUI();

  btn.onclick = () => {
    _isPaused = !_isPaused;
    try {
      localStorage.setItem(STORAGE_PAUSE_KEY, _isPaused ? "1" : "0");
    } catch (e) {}
    syncToggleUI();
    if (_isPaused) {
      if (window.__xmasClearSnow) window.__xmasClearSnow();
      if (window.__xmasStopSleigh) window.__xmasStopSleigh();
    } else {
      if (window.__xmasEnsureSnow) window.__xmasEnsureSnow();
      if (window.__xmasEnsureSleigh) window.__xmasEnsureSleigh();
    }
  };
}

// --- 4. Santa Hats, Header Lights & In-Card Trees ---
function attachLogoHat(logoContainer) {
  if (!logoContainer || logoContainer.dataset.xmasHat === "1") return;
  if (logoContainer.closest(".xmas-logo-wrap")) {
    logoContainer.dataset.xmasHat = "1";
    return;
  }
  const wrap = document.createElement("span");
  wrap.className = "xmas-logo-wrap";
  logoContainer.parentNode.insertBefore(wrap, logoContainer);
  wrap.appendChild(logoContainer);

  const hat = document.createElement("span");
  hat.className = "xmas-hat-logo";
  hat.innerHTML = SANTA_HAT_SVG;
  wrap.appendChild(hat);

  logoContainer.dataset.xmasHat = "1";
}

function attachFirstCharHat(headingEl) {
  if (!headingEl || headingEl.dataset.xmasHat === "1") return;
  // Skip transparent gradient headings where nested elements could clip
  if (headingEl.classList.contains("text-transparent")) return;

  const walker = document.createTreeWalker(headingEl, NodeFilter.SHOW_TEXT, null);
  let firstTextNode = null;
  while (walker.nextNode()) {
    if (walker.currentNode.nodeValue && walker.currentNode.nodeValue.trim().length > 0) {
      firstTextNode = walker.currentNode;
      break;
    }
  }
  if (!firstTextNode) return;

  const text = firstTextNode.nodeValue;
  const firstNonSpaceIdx = text.search(/\S/);
  if (firstNonSpaceIdx === -1) return;

  const targetNode = firstNonSpaceIdx > 0 ? firstTextNode.splitText(firstNonSpaceIdx) : firstTextNode;
  if (!targetNode.nodeValue || targetNode.nodeValue.length === 0) return;

  // Split off just the first character safely without touching HTML/user data strings
  const restNode = targetNode.splitText(1);
  const charWrap = document.createElement("span");
  charWrap.className = "xmas-char-hat-wrap";
  charWrap.textContent = targetNode.nodeValue;

  const hat = document.createElement("span");
  hat.className = "xmas-hat-text";
  hat.innerHTML = SANTA_HAT_SVG;
  charWrap.appendChild(hat);

  targetNode.parentNode.replaceChild(charWrap, targetNode);
  void restNode;
  headingEl.dataset.xmasHat = "1";
}

function decorateHeader() {
  const header = document.getElementById("app-header");
  if (!header) return;

  // Subtle fairy lights strip along bottom border of header
  if (!document.getElementById("xmas-header-lights")) {
    const lights = document.createElement("div");
    lights.id = "xmas-header-lights";
    const colors = ["red", "green", "gold", "cyan"];
    const bulbCount = window.innerWidth < 640 ? 12 : 24;
    let html = "";
    for (let i = 0; i < bulbCount; i++) {
      const c = colors[i % colors.length];
      const delay = ((i % 6) * 0.35).toFixed(2);
      html += `<span class="xmas-bulb xmas-bulb--${c}" style="animation-delay:${delay}s"></span>`;
    }
    lights.innerHTML = html;
    header.appendChild(lights);
  }

  // Santa hat on the StudyTracker logo box in the header
  const logoImg = header.querySelector('img[src="/icon.png"]');
  if (logoImg) {
    const logoBox = logoImg.closest("div.rounded-xl, div.rounded-2xl") || logoImg;
    attachLogoHat(logoBox);
  }
}

function decorateContainer() {
  const container = document.getElementById("app-container");
  if (!container) return;

  // 1. Auth page logo & headings
  const authCard = container.querySelector(".neo-glass-auth");
  if (authCard) {
    const authLogoImg = container.querySelector('img[src="/icon.png"]');
    if (authLogoImg) {
      const logoBox = authLogoImg.closest("div.rounded-2xl, div.rounded-xl") || authLogoImg;
      attachLogoHat(logoBox);
    }
    const authHeading = container.querySelector(".neo-glass-auth h1, .neo-glass-auth h2");
    if (authHeading) attachFirstCharHat(authHeading);

    const heroTitle = container.querySelector("h1.font-display");
    if (heroTitle && !heroTitle.closest(".neo-glass-auth")) {
      attachFirstCharHat(heroTitle);
    }

    // Subtle tree in auth countdown card
    const authCountdownCard = container.querySelector(".neo-glass-auth.p-5");
    if (authCountdownCard && !authCountdownCard.querySelector(".xmas-card-tree")) {
      const tree = document.createElement("div");
      tree.className = "xmas-card-tree";
      tree.innerHTML = createChristmasTreeSVG("authcard");
      authCountdownCard.prepend(tree);
    }
  }

  // 2. Dashboard (/home) greeting & Exam Countdown decorations
  const greetingH1 = container.querySelector("h1.text-3xl");
  if (greetingH1) {
    attachFirstCharHat(greetingH1);
    if (!greetingH1.querySelector(".xmas-greeting-pill")) {
      const pill = document.createElement("span");
      pill.className = "xmas-greeting-pill";
      pill.textContent = "🎄 Merry Christmas";
      greetingH1.appendChild(pill);
    }
  }

  // 3. Exam Countdown banner subtle Christmas tree in background corner
  const countdownTimer = container.querySelector("#exam-countdown-timer");
  if (countdownTimer) {
    const banner = countdownTimer.parentElement;
    if (banner && !banner.querySelector(".xmas-card-tree")) {
      const tree = document.createElement("div");
      tree.className = "xmas-card-tree";
      tree.innerHTML = createChristmasTreeSVG("homecard");
      banner.prepend(tree);
    }
  }

  // 4. Primary page H2 headings (e.g., Lecture Hall, Time Table, Live Classes, etc.)
  const pageH2 = container.querySelector(".max-w-6xl > div > div > h2.text-3xl, .max-w-7xl > div > div > h2.text-3xl, h2.text-3xl");
  if (pageH2) {
    attachFirstCharHat(pageH2);
  }
}

export function refreshChristmasUI() {
  if (!CHRISTMAS_ENABLED) return;
  document.body.classList.toggle("xmas-lesson-focus", isLessonFocusRoute());

  if (_refreshRafId) cancelAnimationFrame(_refreshRafId);
  _refreshRafId = requestAnimationFrame(() => {
    _refreshRafId = null;
    decorateHeader();
    decorateContainer();
  });
}

function observeUIUpdates() {
  const targets = [document.getElementById("app-header"), document.getElementById("app-container")].filter(Boolean);
  if (targets.length === 0) return;

  const observer = new MutationObserver(() => {
    refreshChristmasUI();
  });

  targets.forEach((el) => {
    observer.observe(el, { childList: true });
  });
}

export function initChristmasTheme() {
  if (!CHRISTMAS_ENABLED || _initialized) return;
  _initialized = true;

  document.body.classList.add("christmas-theme-active");
  startSnowOverlay();
  initSantaSleigh();
  initCornerTreeAndToggle();
  refreshChristmasUI();
  observeUIUpdates();
}
