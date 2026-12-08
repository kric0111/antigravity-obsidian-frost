/**
 * Antigravity Obsidian Frost (黑曜微霜) — All-in-One Self-Injecting Bundle v1.0.0
 * Repository: https://github.com/<your-username>/antigravity-obsidian-frost
 * License: MIT
 *
 * Tip: You can also paste this entire file into Electron DevTools Console
 * for an instant zero-install live preview (Press Alt+Shift+F for settings).
 */

(function () {
  if (document.querySelector('link[href*="obsidian-frost.css"]')) return;
  try {
    var STYLE_ID = 'ag-obsidian-frost-style';
    var css = "/**\n * Antigravity Obsidian Frost (黑曜微霜) — Core Stylesheet v2.0.0\n *\n * Non-Invasive Single-Overlay Architecture:\n * - Zero overrides on Antigravity's React DOM layout (`position`, `overflow`, `display`),\n *   keeping 100% of native clicks, scrolling, selection, and modals responsive.\n * - Styles the single fixed pointer-events:none viewport stage canvas and the\n *   Sidebar-Docked Frost Studio Control Button & Popover (Alt + Shift + W).\n */\n\nhtml[data-obsidian-frost=\"on\"] ::selection {\n  background: rgba(215, 232, 255, 0.22);\n  color: #ffffff;\n}\n\nhtml[data-obsidian-frost=\"on\"] ::-webkit-scrollbar-thumb {\n  background: rgba(235, 243, 255, 0.14);\n  border-radius: 999px;\n}\n\nhtml[data-obsidian-frost=\"on\"] ::-webkit-scrollbar-thumb:hover {\n  background: rgba(235, 243, 255, 0.26);\n}\n\n/* Single Full-Viewport Non-Invasive Stage Canvas */\n.of-stage-canvas {\n  position: fixed !important;\n  inset: 0 !important;\n  width: 100vw !important;\n  height: 100vh !important;\n  pointer-events: none !important;\n  user-select: none !important;\n  z-index: 9990 !important;\n  display: block !important;\n  background: transparent !important;\n}\n\n.of-is-hidden {\n  display: none !important;\n}\n\n/* Sidebar-Docked Quick Trigger Pill (\"❄ 微霜\") */\n.of-hud-trigger {\n  position: fixed !important;\n  left: 148px;\n  bottom: 10px !important;\n  z-index: 9998 !important;\n  height: 28px !important;\n  padding: 0 10px !important;\n  border-radius: 10px !important;\n  background: rgba(20, 22, 26, 0.92) !important;\n  color: #dfe3ec !important;\n  border: 1px solid rgba(255, 255, 255, 0.15) !important;\n  box-shadow: 0 0 0 2px #060708, 0 6px 18px rgba(0, 0, 0, 0.8) !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 5px !important;\n  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Inter, sans-serif !important;\n  font-size: 11.5px !important;\n  font-weight: 500 !important;\n  cursor: pointer !important;\n  opacity: 0.82 !important;\n  transition: opacity 0.2s ease, border-color 0.2s ease, transform 0.15s ease !important;\n  user-select: none !important;\n  line-height: 1 !important;\n  white-space: nowrap !important;\n}\n\n.of-hud-trigger:hover {\n  opacity: 1 !important;\n  border-color: rgba(255, 255, 255, 0.32) !important;\n  transform: translateY(-1px) !important;\n}\n\n.of-hud-trigger.is-fallback-corner {\n  left: auto !important;\n  right: 14px !important;\n  bottom: 14px !important;\n}\n\n/* Multi-Zone Frost Studio Popover */\n.of-hud-panel {\n  position: fixed !important;\n  left: 12px;\n  bottom: 46px !important;\n  z-index: 9999 !important;\n  width: 294px !important;\n  padding: 14px 15px !important;\n  border-radius: 18px !important;\n  background: rgba(16, 17, 20, 0.96) !important;\n  backdrop-filter: blur(18px) !important;\n  -webkit-backdrop-filter: blur(18px) !important;\n  border: 1px solid rgba(255, 255, 255, 0.16) !important;\n  box-shadow:\n    0 0 0 3px #060708,\n    0 0 0 4px rgba(255, 255, 255, 0.06),\n    0 24px 64px rgba(0, 0, 0, 0.96) !important;\n  color: #e6e8ec !important;\n  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Inter, sans-serif !important;\n  font-size: 12px !important;\n  display: none !important;\n  box-sizing: border-box !important;\n}\n\n.of-hud-panel.is-fallback-corner {\n  left: auto !important;\n  right: 16px !important;\n  bottom: 50px !important;\n}\n\n.of-hud-panel.is-open {\n  display: block !important;\n}\n\n.of-hud-header {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  padding-bottom: 9px !important;\n  margin-bottom: 9px !important;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.09) !important;\n}\n\n.of-hud-title {\n  font-weight: 600 !important;\n  font-size: 12.5px !important;\n  color: #f3f5f8 !important;\n}\n\n.of-hud-kbd {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important;\n  font-size: 10.5px !important;\n  color: #828690 !important;\n  background: rgba(255, 255, 255, 0.05) !important;\n  padding: 2px 6px !important;\n  border-radius: 6px !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n}\n\n.of-hud-section {\n  padding-bottom: 8px !important;\n  margin-bottom: 8px !important;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.07) !important;\n}\n\n.of-hud-section-label {\n  font-size: 11px !important;\n  font-weight: 600 !important;\n  color: #cfd3dc !important;\n  margin-bottom: 6px !important;\n  letter-spacing: 0.01em !important;\n}\n\n.of-hud-row {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 10px !important;\n  margin-bottom: 7px !important;\n  color: #9ea2ab !important;\n  cursor: pointer !important;\n}\n\n.of-hud-row:last-child {\n  margin-bottom: 0 !important;\n}\n\n.of-hud-row input[type=\"range\"] {\n  width: 118px !important;\n  accent-color: #ffffff !important;\n  cursor: pointer !important;\n}\n\n.of-hud-row input[type=\"checkbox\"] {\n  accent-color: #ffffff !important;\n  width: 14px !important;\n  height: 14px !important;\n  cursor: pointer !important;\n}\n\n.of-hud-select {\n  background: #0b0c0f !important;\n  color: #e6e8ec !important;\n  border: 1px solid rgba(255, 255, 255, 0.16) !important;\n  border-radius: 8px !important;\n  padding: 3px 7px !important;\n  font-size: 11.5px !important;\n  outline: none !important;\n  cursor: pointer !important;\n}\n\n.of-hud-actions {\n  display: flex !important;\n  gap: 8px !important;\n  margin-top: 10px !important;\n  padding-top: 9px !important;\n  border-top: 1px solid rgba(255, 255, 255, 0.08) !important;\n}\n\n.of-hud-btn {\n  flex: 1 !important;\n  padding: 6px 10px !important;\n  border-radius: 999px !important;\n  font-size: 11.5px !important;\n  font-weight: 500 !important;\n  cursor: pointer !important;\n  border: 1px solid rgba(255, 255, 255, 0.14) !important;\n  background: rgba(255, 255, 255, 0.06) !important;\n  color: #eceef2 !important;\n}\n\n.of-hud-btn.is-primary {\n  background: #f4f6fa !important;\n  color: #050507 !important;\n  border-color: transparent !important;\n}\n\n.of-hud-btn:hover {\n  opacity: 0.9 !important;\n}\n";
    var el = document.getElementById(STYLE_ID);
    if (!el) {
      el = document.createElement('style');
      el.id = STYLE_ID;
      (document.head || document.documentElement).appendChild(el);
    }
    el.textContent = css;
  } catch (_) {}
})();

/**
 * Antigravity Obsidian Frost (黑曜微霜) — Full-Client Winter Overlay Engine v2.0.0
 *
 * 4 Cohesive Winter Zones (Zero React DOM Mutation, Single Fixed pointer-events:none Stage):
 * 1. Top Window Titlebar: Window-eaves downward gossamer frost + powdery ice-stipple horizon.
 * 2. Left Project Sidebar: Top eaves frost + right seam frost + falling snow + "+ New Conversation"
 *    & active conversation micro-snowdrift caps + sidebar-footer "❄ 微霜调节" quick control pill
 *    with independent sliders for Sidebar Eaves Frost & Sidebar Snowfall.
 * 3. Main Conversation Area: Left & right wide-gutter windowpane edge frost + top-to-bottom
 *    Depth-of-Field falling snow (clear/attenuated over the center reading text column).
 * 4. Conversation Capsules: Snow-capped & corner-frosted code blocks (<pre>), user message bubbles,
 *    and bottom prompt composer.
 */

(function () {
  'use strict';

  if (window.ObsidianFrost && window.ObsidianFrost.__loaded) {
    window.ObsidianFrost.replay();
    return;
  }

  const STORAGE_KEY = 'ag_obsidian_frost_config_v2';
  const DEFAULT_CONFIG = {
    enabled: true,
    sidebarFrost: 1.05,
    sidebarSnow: 1.0,
    topbarFrost: 1.05,
    mainFrost: 1.0,
    mainSnow: 1.0,
    snowMode: 'dof', // 'dof' | 'gutters' | 'full'
    capsuleFrost: true, // Code blocks, user bubbles, sidebar active pills
    composerFrost: true,
    showHudTrigger: true,
  };

  function loadConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_CONFIG };
      return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_CONFIG };
    }
  }

  function saveConfig(cfg) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    } catch {}
  }

  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const config = loadConfig();

  function makePlume(rand, ox, oy, angle, len, alphaScale, startDelay) {
    const steps = Math.max(4, Math.floor(len / 3.6));
    let cx = ox;
    let cy = oy;
    let curA = angle;
    const curve = (rand() - 0.5) * 0.035;
    const pts = [{ x: cx, y: cy }];
    const barbs = [];
    for (let s = 1; s <= steps; s++) {
      curA += curve + (rand() - 0.5) * 0.04;
      cx += Math.cos(curA) * (len / steps);
      cy += Math.sin(curA) * (len / steps);
      pts.push({ x: cx, y: cy });
      const t = s / steps;
      if (t > 0.1 && t < 0.95) {
        for (const side of [-1, 1]) {
          if (rand() < 0.72) {
            const ba = curA + side * (0.94 + (rand() - 0.5) * 0.22);
            const bl = (1 - t * 0.7) * (2.8 + rand() * 7.2) * Math.min(1.18, len / 36);
            barbs.push({
              t,
              x1: cx,
              y1: cy,
              x2: cx + Math.cos(ba) * bl,
              y2: cy + Math.sin(ba) * bl,
              a: (0.05 + rand() * 0.11) * alphaScale * (1 - t * 0.5),
            });
          }
        }
      }
    }
    return {
      pts,
      barbs,
      alpha: (0.08 + rand() * 0.13) * alphaScale,
      width: 0.36 + rand() * 0.25,
      startDelay,
    };
  }

  // ===========================================================================
  // 1. Offscreen Cached Frost + Snowdrift Sprite (0% Idle Redraw Overhead!)
  // ===========================================================================
  class FrostSprite {
    constructor(variant, seed) {
      // variant: 'topbar' | 'sidebar' | 'maingutter' | 'composer' | 'code' | 'pill'
      this.variant = variant;
      this.seed = seed;
      this.w = 0;
      this.h = 0;
      this.dpr = 1;
      this.growth = 0;
      this.lastRenderedGrowth = -1;
      this.lastFrostScale = -1;
      this.lastDriftScale = -1;
      this.canvas = document.createElement('canvas');
      this.ctx = this.canvas.getContext('2d');
      this.mists = [];
      this.plumes = [];
      this.dust = [];
      this.padTop =
        variant === 'composer'
          ? 12
          : variant === 'code' || variant === 'pill'
          ? 8
          : 0;
    }

    replay() {
      this.growth = 0;
      this.lastRenderedGrowth = -1;
    }

    invalidate() {
      this.lastRenderedGrowth = -1;
    }

    ensureSize(w, h) {
      const rw = Math.max(24, Math.round(w));
      const rh = Math.max(18, Math.round(h));
      if (Math.abs(rw - this.w) <= 3 && Math.abs(rh - this.h) <= 3) return;
      this.w = rw;
      this.h = rh;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.floor(this.w * this.dpr);
      this.canvas.height = Math.floor((this.h + this.padTop) * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.buildGeometry();
      this.lastRenderedGrowth = -1;
    }

    buildGeometry() {
      const rand = mulberry32(this.seed);
      const w = this.w;
      const h = this.h;
      this.mists = [];
      this.plumes = [];
      this.dust = [];

      if (this.variant === 'topbar') {
        this.mists = [
          { x: 0, y: 0, r: 140, a: 0.13, start: 0.0 },
          { x: w, y: 0, r: 165, a: 0.15, start: 0.0 },
          { x: w * 0.44, y: 0, r: 180, a: 0.095, start: 0.06 },
          { x: w * 0.70, y: 0, r: 195, a: 0.11, start: 0.04 },
        ];
        const pCount = Math.max(20, Math.floor(w / 38));
        for (let i = 0; i < pCount; i++) {
          const u = i / (pCount - 1);
          const x = u * w + (rand() - 0.5) * 16;
          // Attenuate over left menu labels (Antigravity Workspace View Window)
          const overMenu = x > 14 && x < 290;
          const cb = u < 0.06 || u > 0.88 ? 1.3 : 1.0;
          const len = (overMenu ? 8 + rand() * 10 : 13 + rand() * 19) * cb;
          this.plumes.push(
            makePlume(rand, x, 0, Math.PI * (0.3 + rand() * 0.4), Math.min(h * 0.92, len), overMenu ? 0.62 : 1.0, rand() * 0.28)
          );
        }
        for (let i = 0; i < 1200; i++) {
          const bot = rand() < 0.2;
          const x = rand() * w;
          const overMenu = x > 14 && x < 290;
          const y = bot ? h - Math.pow(rand(), 2.3) * 8 : Math.pow(rand(), 1.85) * (overMenu ? h * 0.44 : h * 0.92);
          const dn = bot ? (h - y) / 9 : y / h;
          this.dust.push({
            x,
            y,
            r: 0.3 + Math.pow(rand(), 2) * 0.85,
            a: (0.06 + rand() * 0.36) * (1 - dn * 0.6) * (overMenu ? 0.55 : 1.0),
            at: dn * 0.7 + rand() * 0.26,
          });
        }
      } else if (this.variant === 'sidebar') {
        this.mists = [
          { x: 0, y: 0, r: 145, a: 0.11, start: 0.0 },
          { x: w, y: 0, r: 135, a: 0.10, start: 0.04 },
          { x: 0, y: h, r: 160, a: 0.10, start: 0.04 },
          { x: w, y: h * 0.65, r: 125, a: 0.07, start: 0.08 },
        ];
        // Top eaves frost of sidebar
        for (let i = 0; i < 9; i++) {
          const x = (i / 8) * w + (rand() - 0.5) * 14;
          this.plumes.push(makePlume(rand, x, 0, Math.PI * (0.28 + rand() * 0.44), 15 + rand() * 22, 0.86, rand() * 0.26));
        }
        for (let i = 0; i < 7; i++)
          this.plumes.push(makePlume(rand, rand() * 58, h, -Math.PI * (0.2 + rand() * 0.35), 20 + rand() * 26, 0.76, rand() * 0.28));
        for (let i = 0; i < 10; i++)
          this.plumes.push(makePlume(rand, w, h * (0.06 + rand() * 0.88), Math.PI * (0.82 + rand() * 0.36), 13 + rand() * 18, 0.7, rand() * 0.28));

        for (let i = 0; i < 900; i++) {
          const pick = rand();
          let x, y, dn;
          if (pick < 0.32) {
            x = rand() * w;
            y = Math.pow(rand(), 1.9) * 54;
            dn = y / 56;
          } else if (pick < 0.56) {
            const rx = Math.pow(rand(), 1.8) * w * 0.72;
            const ry = Math.pow(rand(), 1.9) * 120;
            x = rx;
            y = h - ry;
            dn = Math.min(1, Math.hypot(rx, ry) / 125);
          } else {
            const d = Math.pow(rand(), 2.15) * 36;
            x = w - d;
            y = rand() * h;
            dn = d / 38;
          }
          this.dust.push({
            x,
            y,
            r: 0.32 + Math.pow(rand(), 2) * 0.82,
            a: (0.045 + rand() * 0.26) * (1 - dn * 0.65),
            at: dn * 0.72 + rand() * 0.25,
          });
        }
      } else if (this.variant === 'maingutter') {
        const gutterW = Math.max(42, (w - 690) * 0.5);
        const reach = Math.min(185, gutterW * 0.9);
        this.mists = [
          { x: 0, y: 0, r: reach * 1.45, a: 0.105, start: 0.0 },
          { x: w, y: 0, r: reach * 1.55, a: 0.115, start: 0.0 },
          { x: 0, y: h * 0.48, r: reach * 1.05, a: 0.07, start: 0.1 },
          { x: w, y: h * 0.46, r: reach * 1.15, a: 0.08, start: 0.08 },
          { x: 0, y: h * 0.92, r: reach * 1.35, a: 0.09, start: 0.05 },
          { x: w, y: h * 0.92, r: reach * 1.45, a: 0.105, start: 0.04 },
        ];
        for (let i = 0; i < 14; i++) {
          const v = i / 13;
          const cf = v < 0.16 || v > 0.82 ? 1.35 : 0.82;
          this.plumes.push(
            makePlume(rand, 0, v * h, (rand() - 0.5) * 0.75, Math.min(reach * 0.7, (20 + rand() * 34) * cf), 0.82, rand() * 0.3)
          );
          this.plumes.push(
            makePlume(rand, w, v * h, Math.PI + (rand() - 0.5) * 0.75, Math.min(reach * 0.76, (22 + rand() * 38) * cf), 0.9, rand() * 0.3)
          );
        }
        for (let i = 0; i < 8; i++) {
          this.plumes.push(makePlume(rand, rand() * reach * 0.8, 0, Math.PI * (0.22 + rand() * 0.35), 20 + rand() * 30, 0.85, rand() * 0.25));
          this.plumes.push(makePlume(rand, w - rand() * reach * 0.85, 0, Math.PI * (0.45 + rand() * 0.35), 22 + rand() * 32, 0.9, rand() * 0.25));
        }
        for (let i = 0; i < 1400; i++) {
          const left = rand() < 0.47;
          const d = Math.pow(rand(), 1.95) * reach;
          const x = left ? d : w - d;
          const y = rand() * h;
          const vw = 0.65 + 0.55 * Math.pow(Math.abs(y / h - 0.5) * 2, 1.4);
          const dn = Math.min(1, d / reach);
          this.dust.push({
            x,
            y,
            r: 0.32 + Math.pow(rand(), 2) * 0.9,
            a: (0.045 + rand() * 0.3) * (1 - dn * 0.72) * vw,
            at: dn * 0.74 + rand() * 0.24,
          });
        }
      } else if (this.variant === 'composer') {
        this.mists = [
          { x: w * 0.96, y: h * 0.14, r: Math.min(w * 0.35, 210), a: 0.12, start: 0.0 },
          { x: w * 0.99, y: h * 0.58, r: Math.min(w * 0.27, 165), a: 0.10, start: 0.08 },
          { x: w * 0.80, y: 0, r: Math.min(w * 0.26, 155), a: 0.08, start: 0.12 },
          { x: w * 0.03, y: h * 0.92, r: Math.min(w * 0.19, 120), a: 0.09, start: 0.05 },
        ];
        for (let i = 0; i < 1100; i++) {
          const z = rand();
          let x, y, dn;
          if (z < 0.65) {
            x = w * (0.65 + 0.35 * Math.pow(rand(), 0.45)) + (rand() - 0.5) * 26;
            y = rand() < 0.68 ? Math.pow(rand(), 1.6) * h * 0.72 : h - Math.pow(rand(), 1.7) * h * 0.55;
            dn = Math.max(0, Math.min(1, Math.min(w - x, y, h - y) / 92));
          } else {
            const rx = Math.pow(rand(), 1.75) * w * 0.24;
            const ry = Math.pow(rand(), 1.75) * h * 0.68;
            x = rx;
            y = h - ry;
            dn = Math.min(1, Math.hypot(rx, ry) / 88);
          }
          if (x < 0 || x > w || y < 0 || y > h) continue;
          if (x > 26 && x < w * 0.62 && y > 18 && y < h * 0.64 && rand() < 0.92) continue;
          this.dust.push({
            x,
            y,
            r: 0.35 + Math.pow(rand(), 2) * 0.9,
            a: Math.max(0.025, (0.06 + Math.pow(rand(), 1.5) * 0.4) * (1 - dn * 0.68)),
            at: Math.min(0.95, dn * 0.72 + rand() * 0.26),
          });
        }
        for (let i = 0; i < 14; i++)
          this.plumes.push(makePlume(rand, w * (0.62 + (i / 13) * 0.36), 0, Math.PI * (0.42 + rand() * 0.28), 18 + rand() * 32, 0.95, 0.04 + rand() * 0.26));
        for (let i = 0; i < 10; i++)
          this.plumes.push(makePlume(rand, w, h * (0.06 + (i / 9) * 0.88), Math.PI * (0.82 + rand() * 0.36), 18 + rand() * 32, 0.98, 0.02 + rand() * 0.24));
        for (let i = 0; i < 9; i++)
          this.plumes.push(makePlume(rand, i < 5 ? rand() * w * 0.16 : 0, i < 5 ? h : h - rand() * h * 0.52, -Math.PI * (0.15 + rand() * 0.35), 16 + rand() * 26, 0.86, 0.06 + rand() * 0.24));
      } else {
        // 'code' or 'pill' (code blocks, user message bubbles, sidebar pills)
        const isCode = this.variant === 'code';
        this.mists = [
          { x: w * 0.96, y: h * 0.18, r: isCode ? 115 : 54, a: isCode ? 0.10 : 0.088, start: 0.0 },
          { x: w * 0.04, y: h * 0.86, r: isCode ? 88 : 42, a: isCode ? 0.075 : 0.068, start: 0.08 },
        ];
        const count = isCode ? 320 : 120;
        for (let i = 0; i < count; i++) {
          const right = rand() < 0.72;
          const spread = Math.min(isCode ? 115 : 56, w * 0.36);
          const rx = Math.pow(rand(), 1.8) * spread;
          const x = right ? w - rx : rx * 0.72;
          const y = right ? Math.pow(rand(), 1.35) * h * 0.88 : h - Math.pow(rand(), 1.45) * h * 0.82;
          const dn = Math.min(1, rx / Math.max(1, spread));
          this.dust.push({ x, y, r: 0.32 + rand() * 0.7, a: (0.05 + rand() * 0.3) * (1 - dn * 0.65), at: dn * 0.7 + rand() * 0.26 });
        }
        const pc = isCode ? 10 : 5;
        for (let i = 0; i < pc; i++) {
          const ox = i % 3 === 0 ? rand() * 24 : w - rand() * 38;
          const oy = i % 3 === 0 ? h : 0;
          const ang = oy === 0 ? Math.PI * (0.38 + rand() * 0.34) : -Math.PI * (0.32 + rand() * 0.34);
          this.plumes.push(makePlume(rand, ox, oy, ang, Math.min(h * 0.75, (isCode ? 14 : 8) + rand() * (isCode ? 18 : 9)), isCode ? 0.82 : 0.7, rand() * 0.25));
        }
      }
    }

    drawSnowdrift(ctx, g, driftScale) {
      if (this.padTop <= 0 || driftScale <= 0.02) return;
      const scale = Math.min(1.35, driftScale) * (0.25 + 0.75 * g);
      const margin = this.variant === 'composer' ? 24 : this.variant === 'pill' ? 12 : 16;
      const span = this.w - margin * 2;
      if (span < 24) return;

      const maxH = this.variant === 'composer' ? 6.2 : this.variant === 'pill' ? 2.8 : 3.5;
      const opacity = this.variant === 'composer' ? 0.95 : 0.76;
      const baseY = this.padTop + 0.5;
      const peak = maxH * scale;
      const steps = Math.max(40, Math.floor(span / 3));

      const waveAt = (u, off) => {
        const env = u < 0.09 ? Math.pow(u / 0.09, 1.4) : u > 0.91 ? Math.pow((1 - u) / 0.09, 1.4) : 1;
        const s = this.seed + off;
        return Math.max(
          0,
          (0.52 + 0.2 * Math.sin(u * 26 + s) + 0.14 * Math.sin(u * 54 + s * 2.1) + 0.09 * Math.cos(u * 96 + s * 0.7)) * env
        );
      };

      ctx.beginPath();
      ctx.moveTo(margin, baseY);
      for (let i = 0; i <= steps; i++) ctx.lineTo(margin + (i / steps) * span, baseY - waveAt(i / steps, 1.8) * peak * 1.06);
      ctx.lineTo(margin + span, baseY);
      ctx.closePath();
      ctx.fillStyle = `rgba(186, 210, 238, ${(0.55 * opacity).toFixed(3)})`;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(margin, baseY);
      for (let i = 0; i <= steps; i++) ctx.lineTo(margin + (i / steps) * span, baseY - waveAt(i / steps, 0) * peak * 0.88);
      ctx.lineTo(margin + span, baseY);
      ctx.closePath();
      ctx.fillStyle = `rgba(242, 247, 253, ${(0.95 * opacity).toFixed(3)})`;
      ctx.fill();
    }

    update(dt, radius, frostScale, driftScale) {
      if (this.growth < 1.0) {
        this.growth = Math.min(1.0, this.growth + dt * 0.28);
      }
      const needsRedraw =
        Math.abs(this.growth - this.lastRenderedGrowth) > 0.016 ||
        (this.growth >= 1.0 && this.lastRenderedGrowth < 1.0) ||
        this.lastFrostScale !== frostScale ||
        this.lastDriftScale !== driftScale;

      if (!needsRedraw || !this.w || !this.h) return;

      this.lastRenderedGrowth = this.growth;
      this.lastFrostScale = frostScale;
      this.lastDriftScale = driftScale;

      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h + this.padTop);

      this.drawSnowdrift(ctx, this.growth, driftScale);

      if (frostScale <= 0.01) return;

      ctx.save();
      ctx.translate(0, this.padTop);
      if (radius > 0) {
        const r = Math.min(radius, this.w * 0.5, this.h * 0.5);
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') ctx.roundRect(0, 0, this.w, this.h, r);
        else ctx.rect(0, 0, this.w, this.h);
        ctx.clip();
      }

      const g = this.growth;
      for (const m of this.mists) {
        const lg = Math.max(0, Math.min(1, (g - m.start) / (1 - m.start)));
        if (lg <= 0) continue;
        const ease = lg * lg * (3 - 2 * lg);
        const rad = m.r * (0.35 + 0.65 * ease);
        const a = Math.min(0.32, m.a * ease * frostScale);
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, rad);
        grad.addColorStop(0, `rgba(236, 243, 252, ${a.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(230, 239, 250, ${(a * 0.42).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(230, 239, 250, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.lineCap = 'round';
      for (const p of this.plumes) {
        const lg = Math.max(0, Math.min(1, (g - p.startDelay) / (1 - p.startDelay)));
        if (lg <= 0.02) continue;
        const maxIdx = Math.max(1, Math.floor((p.pts.length - 1) * lg));
        ctx.beginPath();
        ctx.moveTo(p.pts[0].x, p.pts[0].y);
        for (let i = 1; i <= maxIdx; i++) ctx.lineTo(p.pts[i].x, p.pts[i].y);
        ctx.lineWidth = p.width;
        ctx.strokeStyle = `rgba(240, 246, 255, ${Math.min(0.42, p.alpha * frostScale).toFixed(3)})`;
        ctx.stroke();

        for (const b of p.barbs) {
          if (b.t > lg) continue;
          const bg = Math.min(1, (lg - b.t) / 0.25);
          ctx.beginPath();
          ctx.moveTo(b.x1, b.y1);
          ctx.lineTo(b.x1 + (b.x2 - b.x1) * bg, b.y1 + (b.y2 - b.y1) * bg);
          ctx.lineWidth = 0.30;
          ctx.strokeStyle = `rgba(238, 245, 255, ${Math.min(0.34, b.a * frostScale).toFixed(3)})`;
          ctx.stroke();
        }
      }

      for (let i = 0; i < this.dust.length; i++) {
        const d = this.dust[i];
        if (g < d.at) continue;
        const fade = Math.min(1, (g - d.at) / 0.22);
        const a = d.a * fade * frostScale;
        if (a < 0.015) continue;
        ctx.fillStyle = `rgba(242, 247, 255, ${Math.min(0.75, a).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  // ===========================================================================
  // 2. Read-Only Target Discovery Across All 4 Client Zones
  // ===========================================================================
  const spriteCache = new WeakMap();
  const allSprites = new Set();
  const topbarDummyKey = {};
  const mainGutterDummyKey = {};
  let seedCounter = 200;

  let trackedSidebar = null;
  let trackedSidebarPills = [];
  let trackedComposer = null;
  let trackedMainPane = null;
  let trackedCapsules = []; // visible code blocks + user message bubbles

  function getSprite(keyObj, variant) {
    let sp = spriteCache.get(keyObj);
    if (!sp) {
      sp = new FrostSprite(variant, (seedCounter += 37));
      spriteCache.set(keyObj, sp);
      allSprites.add(sp);
    }
    return sp;
  }

  function hasVisibleFillOrBorder(el) {
    const cs = getComputedStyle(el);
    const bg = cs.backgroundColor || '';
    if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') {
      const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (m) {
        const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]);
        const a = m[4] === undefined ? 1 : Number(m[4]);
        if (a > 0.05 && r + g + b >= 24) return true;
      }
    }
    const bw = parseFloat(cs.borderTopWidth) || 0;
    if (bw >= 0.5 && cs.borderTopColor !== 'transparent' && cs.borderTopColor !== 'rgba(0, 0, 0, 0)') {
      return true;
    }
    return false;
  }

  function scanTargets() {
    // 1. Left Sidebar
    let side = document.querySelector('[data-of-sidebar]');
    if (!side) {
      const candidates = document.querySelectorAll('aside, nav, [role="navigation"]');
      for (const el of candidates) {
        const r = el.getBoundingClientRect();
        if (r.left <= 16 && r.width >= 140 && r.width <= 420 && r.height >= window.innerHeight * 0.6) {
          side = el;
          break;
        }
      }
    }
    if (!side) {
      const btns = document.querySelectorAll('button, a, [role="button"]');
      for (const btn of btns) {
        const txt = (btn.textContent || '').trim();
        if (/^(?:\+\s*)?New Conversation$/i.test(txt) || /^新建对话/.test(txt)) {
          let cur = btn.parentElement;
          while (cur && cur !== document.body) {
            const r = cur.getBoundingClientRect();
            if (r.left <= 16 && r.width >= 140 && r.width <= 420 && r.height >= window.innerHeight * 0.6) {
              side = cur;
              break;
            }
            cur = cur.parentElement;
          }
          if (side) break;
        }
      }
    }
    trackedSidebar = side && side.isConnected ? side : null;

    // Sidebar featured pills ("+ New Conversation" + currently active conversation pill)
    const pills = [];
    if (trackedSidebar) {
      const sr = trackedSidebar.getBoundingClientRect();
      const items = trackedSidebar.querySelectorAll('button, a, [role="button"], [role="listitem"], [role="treeitem"], [data-of-pill-btn], [data-of-nav-item]');
      for (const item of items) {
        if (pills.length >= 3) break;
        const r = item.getBoundingClientRect();
        if (r.width < sr.width * 0.65 || r.height < 26 || r.height > 54) continue;
        const br = parseFloat(getComputedStyle(item).borderRadius) || 0;
        const txt = (item.textContent || '').trim();
        const isNewBtn = /^(?:\+\s*)?New Conversation/i.test(txt);
        const isSelected =
          item.classList.contains('is-active') ||
          item.getAttribute('aria-selected') === 'true' ||
          item.getAttribute('aria-current') === 'page' ||
          (br >= 6 && hasVisibleFillOrBorder(item));
        if (isNewBtn || isSelected) {
          pills.push(item);
        }
      }
    }
    trackedSidebarPills = pills;

    // 2. Main Composer
    let comp = document.querySelector('[data-of-composer]');
    if (!comp) {
      const inputs = document.querySelectorAll('textarea, [contenteditable="true"], [role="textbox"]');
      for (const inp of inputs) {
        if (inp.closest('.of-hud-panel')) continue;
        const r = inp.getBoundingClientRect();
        if (r.width >= 200 && r.top > window.innerHeight * 0.42) {
          let cur = inp.parentElement;
          while (cur && cur !== document.body) {
            const cr = cur.getBoundingClientRect();
            const br = parseFloat(getComputedStyle(cur).borderRadius) || 0;
            if (br >= 12 && cr.height >= 54 && cr.height <= 360 && cr.width >= r.width) {
              comp = cur;
              break;
            }
            if (cr.height > 380) break;
            cur = cur.parentElement;
          }
          if (comp) break;
        }
      }
    }
    trackedComposer = comp && comp.isConnected ? comp : null;

    // 3. Main Conversation Pane Bounds (walks up from composer to full-height chat pane!)
    let mainPane = null;
    if (trackedComposer) {
      let cur = trackedComposer.parentElement;
      while (cur && cur !== document.body) {
        const r = cur.getBoundingClientRect();
        if (r.height >= window.innerHeight * 0.68 && r.width >= 340) {
          mainPane = cur;
          // Stop before merging with the left sidebar
          if (trackedSidebar && r.left <= trackedSidebar.getBoundingClientRect().left + 8) {
            mainPane = null;
            break;
          }
          // Keep walking up while width stays the same chat pane column
          const pr = cur.parentElement ? cur.parentElement.getBoundingClientRect() : null;
          if (!pr || (trackedSidebar && pr.left <= trackedSidebar.getBoundingClientRect().left + 8) || pr.width > r.width + 80) {
            break;
          }
        }
        cur = cur.parentElement;
      }
    }
    trackedMainPane = mainPane;

    // 4. Visible Conversation Capsules: Code Blocks (<pre>) + User Message Bubbles
    const capsules = [];
    const seen = new Set();

    const codeNodes = document.querySelectorAll('[data-of-codeblock], pre');
    for (const node of codeNodes) {
      if (capsules.length >= 8) break;
      if (node.closest('.of-hud-panel')) continue;
      let target = node;
      if (node.tagName === 'PRE') {
        const p = node.parentElement;
        if (p && p.tagName === 'DIV' && p.children.length <= 4 && p.getBoundingClientRect().height < node.getBoundingClientRect().height + 72) {
          target = p;
        }
      }
      if (seen.has(target)) continue;
      const r = target.getBoundingClientRect();
      if (r.width < 120 || r.height < 34 || r.bottom < 36 || r.top > window.innerHeight) continue;
      seen.add(target);
      capsules.push(target);
    }

    // Right-aligned user message bubbles inside the main conversation pane
    if (trackedComposer) {
      const compRect = trackedComposer.getBoundingClientRect();
      const chatRoot = trackedMainPane || document.body;
      const divs = chatRoot.querySelectorAll('div');
      for (let i = 0; i < divs.length && capsules.length < 11; i++) {
        const d = divs[i];
        if (seen.has(d) || d === trackedComposer || d.contains(trackedComposer)) continue;
        if (d.querySelector('pre')) continue;
        const r = d.getBoundingClientRect();
        if (r.height < 32 || r.height > 220 || r.width < 120 || r.width > compRect.width * 0.92) continue;
        if (r.bottom < 42 || r.bottom > compRect.top - 8) continue;
        // User bubbles align near the right edge of the center conversation column
        if (Math.abs(r.right - compRect.right) > 48) continue;
        const br = parseFloat(getComputedStyle(d).borderRadius) || 0;
        if (br >= 14 && hasVisibleFillOrBorder(d)) {
          seen.add(d);
          capsules.push(d);
        }
      }
    }

    trackedCapsules = capsules;
    syncHudDockPosition();
  }

  // ===========================================================================
  // 3. Independent Ambient Snowflakes (Sidebar + Main Conversation Stage)
  // ===========================================================================
  const sidebarFlakes = [];
  const mainFlakes = [];

  function syncFlakes(arr, baseCount, mult) {
    const target = Math.max(0, Math.round(baseCount * mult));
    while (arr.length < target) {
      const z = Math.random();
      arr.push({
        u: Math.random(),
        v: Math.random(),
        r: 0.6 + Math.pow(z, 1.45) * 1.55,
        vy: 0.16 + z * 0.36,
        vx: (Math.random() - 0.5) * 0.13,
        phase: Math.random() * Math.PI * 2,
        a: 0.28 + z * 0.56,
      });
    }
    if (arr.length > target) arr.length = target;
  }

  // ===========================================================================
  // 4. Single Fixed Stage Canvas + Master Render Loop
  // ===========================================================================
  let stageCanvas = null;
  let stageCtx = null;
  let vw = 0;
  let vh = 0;

  function resizeStage() {
    if (!stageCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth;
    vh = window.innerHeight;
    stageCanvas.width = Math.floor(vw * dpr);
    stageCanvas.height = Math.floor(vh * dpr);
    stageCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    syncHudDockPosition();
  }

  function mountStage() {
    if (document.querySelector('.of-stage-canvas')) return;
    stageCanvas = document.createElement('canvas');
    stageCanvas.className = 'of-stage-canvas';
    document.documentElement.appendChild(stageCanvas);
    stageCtx = stageCanvas.getContext('2d');
    resizeStage();
    window.addEventListener('resize', resizeStage);
  }

  let prevTime = performance.now();
  let scanAccum = 0;

  function renderFrame(now) {
    const dt = Math.min(0.05, (now - prevTime) / 1000);
    prevTime = now;

    if (!stageCtx) {
      requestAnimationFrame(renderFrame);
      return;
    }

    if (!document.hidden) {
      scanAccum += dt;
      if (scanAccum >= 0.65) {
        scanAccum = 0;
        scanTargets();
      }

      stageCtx.clearRect(0, 0, vw, vh);

      if (config.enabled) {
        const topbarH = 38;

        // ---------------------------------------------------------------------
        // ZONE 1: Top Window Titlebar Eaves Frost
        // ---------------------------------------------------------------------
        if (config.topbarFrost > 0.01 && vw > 200) {
          const sp = getSprite(topbarDummyKey, 'topbar');
          sp.ensureSize(vw, topbarH);
          sp.update(dt, 0, config.topbarFrost, 0);
          stageCtx.drawImage(sp.canvas, 0, 0, sp.w, sp.h);
        }

        // ---------------------------------------------------------------------
        // ZONE 2: Left Project Sidebar (Eaves & Seam Frost + Pills + Snowfall)
        // ---------------------------------------------------------------------
        let sideRight = 0;
        if (trackedSidebar && trackedSidebar.isConnected) {
          const sr = trackedSidebar.getBoundingClientRect();
          if (sr.width > 80 && sr.height > 120) {
            sideRight = sr.right;

            if (config.sidebarFrost > 0.01) {
              const sp = getSprite(trackedSidebar, 'sidebar');
              sp.ensureSize(sr.width, sr.height);
              sp.update(dt, 0, config.sidebarFrost, 0);
              stageCtx.drawImage(sp.canvas, sr.left, sr.top, sp.w, sp.h);

              if (config.capsuleFrost) {
                for (const pill of trackedSidebarPills) {
                  if (!pill.isConnected) continue;
                  const pr = pill.getBoundingClientRect();
                  const br = Math.max(8, parseFloat(getComputedStyle(pill).borderRadius) || 10);
                  const psp = getSprite(pill, 'pill');
                  psp.ensureSize(pr.width, pr.height);
                  psp.update(dt, br, config.sidebarFrost, config.sidebarSnow);
                  stageCtx.drawImage(psp.canvas, pr.left, pr.top - psp.padTop, psp.w, psp.h + psp.padTop);
                }
              }
            }

            if (config.sidebarSnow > 0.01 && sidebarFlakes.length > 0) {
              for (let i = 0; i < sidebarFlakes.length; i++) {
                const f = sidebarFlakes[i];
                f.v += (f.vy * 60 * dt) / Math.max(200, sr.height);
                f.u += ((f.vx + Math.sin(now * 0.0008 + f.phase) * 0.1) * 60 * dt) / Math.max(120, sr.width);
                if (f.v > 1) { f.v = 0; f.u = Math.random(); }
                if (f.u < 0) f.u = 1;
                if (f.u > 1) f.u = 0;
                const fade = f.v < 0.06 ? f.v / 0.06 : f.v > 0.92 ? (1 - f.v) / 0.08 : 1;
                stageCtx.beginPath();
                stageCtx.arc(sr.left + f.u * sr.width, sr.top + f.v * sr.height, f.r, 0, Math.PI * 2);
                stageCtx.fillStyle = `rgba(245, 249, 255, ${(f.a * 0.78 * fade).toFixed(3)})`;
                stageCtx.fill();
              }
            }
          }
        }

        // ---------------------------------------------------------------------
        // ZONE 3: Main Conversation Area (Wide-Gutter Frost + DoF Snowfall)
        // ---------------------------------------------------------------------
        const mr =
          trackedMainPane && trackedMainPane.isConnected
            ? trackedMainPane.getBoundingClientRect()
            : { left: sideRight, top: topbarH, width: Math.max(200, vw - sideRight), height: Math.max(200, vh - topbarH), right: vw, bottom: vh };

        if (mr.width > 240 && mr.height > 180) {
          if (config.mainFrost > 0.01) {
            const msp = getSprite(mainGutterDummyKey, 'maingutter');
            msp.ensureSize(mr.width, mr.height);
            msp.update(dt, 0, config.mainFrost, 0);
            stageCtx.drawImage(msp.canvas, mr.left, mr.top, msp.w, msp.h);
          }

          if (config.mainSnow > 0.01 && mainFlakes.length > 0) {
            const compRect = trackedComposer && trackedComposer.isConnected ? trackedComposer.getBoundingClientRect() : null;
            const colCenter = compRect ? (compRect.left + compRect.right) * 0.5 : mr.left + mr.width * 0.5;
            const colHalf = compRect ? compRect.width * 0.5 + 12 : 350;

            for (let i = 0; i < mainFlakes.length; i++) {
              const f = mainFlakes[i];
              f.v += (f.vy * 60 * dt) / Math.max(260, mr.height);
              f.u += ((f.vx + Math.sin(now * 0.00075 + f.phase) * 0.12) * 60 * dt) / Math.max(300, mr.width);
              if (f.v > 1) { f.v = 0; f.u = Math.random(); }
              if (f.u < 0) f.u = 1;
              if (f.u > 1) f.u = 0;

              const px = mr.left + f.u * mr.width;
              const py = mr.top + f.v * mr.height;

              let zoneFactor = 1.0;
              const distFromCenter = Math.abs(px - colCenter);
              if (distFromCenter < colHalf + 40) {
                const tIn = Math.max(0, Math.min(1, (colHalf + 40 - distFromCenter) / 70));
                if (config.snowMode === 'gutters') zoneFactor = 1.0 - tIn;
                else if (config.snowMode === 'dof') zoneFactor = 1.0 - tIn * 0.72;
              }
              if (zoneFactor <= 0.02) continue;

              const botFade = f.v > 0.93 ? (1 - f.v) / 0.07 : 1;
              stageCtx.beginPath();
              stageCtx.arc(px, py, f.r, 0, Math.PI * 2);
              stageCtx.fillStyle = `rgba(244, 248, 255, ${(f.a * zoneFactor * botFade).toFixed(3)})`;
              stageCtx.fill();
            }
          }
        }

        // ---------------------------------------------------------------------
        // ZONE 4: Conversation Capsules (Code Blocks + User Bubbles + Composer)
        // ---------------------------------------------------------------------
        if (config.capsuleFrost && trackedCapsules.length > 0) {
          const clipTop = topbarH + 4;
          const clipBot =
            trackedComposer && trackedComposer.isConnected
              ? Math.max(clipTop + 40, trackedComposer.getBoundingClientRect().top - 10)
              : vh - 16;

          stageCtx.save();
          stageCtx.beginPath();
          stageCtx.rect(0, clipTop, vw, Math.max(0, clipBot - clipTop));
          stageCtx.clip();

          for (const el of trackedCapsules) {
            if (!el.isConnected) continue;
            const r = el.getBoundingClientRect();
            if (r.width < 100 || r.height < 30 || r.bottom < clipTop || r.top > clipBot) continue;
            const br = Math.max(10, parseFloat(getComputedStyle(el).borderRadius) || 14);
            const sp = getSprite(el, 'code');
            sp.ensureSize(r.width, r.height);
            sp.update(dt, br, config.mainFrost, config.mainSnow);
            stageCtx.drawImage(sp.canvas, r.left, r.top - sp.padTop, sp.w, sp.h + sp.padTop);
          }

          stageCtx.restore();
        }

        if (config.composerFrost && trackedComposer && trackedComposer.isConnected) {
          const cr = trackedComposer.getBoundingClientRect();
          if (cr.width > 180 && cr.height > 44) {
            const br = Math.max(16, parseFloat(getComputedStyle(trackedComposer).borderRadius) || 24);
            const sp = getSprite(trackedComposer, 'composer');
            sp.ensureSize(cr.width, cr.height);
            sp.update(dt, br, Math.max(0.2, config.mainFrost), config.mainSnow);
            stageCtx.drawImage(sp.canvas, cr.left, cr.top - sp.padTop, sp.w, sp.h + sp.padTop);
          }
        }
      }
    }

    requestAnimationFrame(renderFrame);
  }

  // ===========================================================================
  // 5. Sidebar-Docked Frost Studio Button & Multi-Zone Control Panel
  // ===========================================================================
  let hudPanel = null;
  let hudTrigger = null;

  function mkEl(tag, props = {}, children = []) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'className') el.className = v;
      else if (k === 'textContent') el.textContent = v;
      else if (k === 'checked') el.checked = Boolean(v);
      else if (k === 'selected') el.selected = Boolean(v);
      else el.setAttribute(k, String(v));
    }
    for (const ch of children) {
      if (typeof ch === 'string') el.appendChild(document.createTextNode(ch));
      else if (ch) el.appendChild(ch);
    }
    return el;
  }

  function syncHudDockPosition() {
    if (!hudTrigger || !hudPanel) return;
    if (trackedSidebar && trackedSidebar.isConnected) {
      const sr = trackedSidebar.getBoundingClientRect();
      if (sr.width >= 150 && sr.left <= 16) {
        hudTrigger.classList.remove('is-fallback-corner');
        hudPanel.classList.remove('is-fallback-corner');
        try {
          hudTrigger.style.left = `${Math.max(96, Math.round(sr.right - 84))}px`;
          hudPanel.style.left = '12px';
        } catch (_) {}
        return;
      }
    }
    hudTrigger.classList.add('is-fallback-corner');
    hudPanel.classList.add('is-fallback-corner');
    try {
      hudTrigger.style.left = '';
      hudPanel.style.left = '';
    } catch (_) {}
  }

  function applyRootState() {
    if (config.enabled) document.documentElement.setAttribute('data-obsidian-frost', 'on');
    else document.documentElement.removeAttribute('data-obsidian-frost');
    syncFlakes(sidebarFlakes, 24, config.sidebarSnow);
    syncFlakes(mainFlakes, 62, config.mainSnow);
    allSprites.forEach((sp) => sp.invalidate());
  }

  function replayAll() {
    allSprites.forEach((sp) => sp.replay());
  }

  function mountHUD() {
    if (document.querySelector('.of-hud-panel')) return;

    hudTrigger = mkEl(
      'button',
      {
        type: 'button',
        className: config.showHudTrigger ? 'of-hud-trigger' : 'of-hud-trigger of-is-hidden',
        title: '黑曜微霜分区调节 (Alt + Shift + W)',
      },
      [mkEl('span', { textContent: '❄' }), mkEl('span', { textContent: '微霜调节' })]
    );

    const chkEnabled = mkEl('input', { type: 'checkbox', checked: config.enabled });
    const rngSideFrost = mkEl('input', { type: 'range', min: '0', max: '160', value: String(Math.round(config.sidebarFrost * 100)) });
    const rngSideSnow = mkEl('input', { type: 'range', min: '0', max: '160', value: String(Math.round(config.sidebarSnow * 100)) });
    const rngTopFrost = mkEl('input', { type: 'range', min: '0', max: '160', value: String(Math.round(config.topbarFrost * 100)) });
    const rngMainFrost = mkEl('input', { type: 'range', min: '0', max: '160', value: String(Math.round(config.mainFrost * 100)) });
    const rngMainSnow = mkEl('input', { type: 'range', min: '0', max: '160', value: String(Math.round(config.mainSnow * 100)) });

    const selSnowMode = mkEl('select', { className: 'of-hud-select' }, [
      mkEl('option', { value: 'dof', textContent: '景深微雪 (推荐)', selected: config.snowMode === 'dof' }),
      mkEl('option', { value: 'gutters', textContent: '仅两侧留白飘雪', selected: config.snowMode === 'gutters' }),
      mkEl('option', { value: 'full', textContent: '全局均匀飘雪', selected: config.snowMode === 'full' }),
    ]);

    const chkCapsule = mkEl('input', { type: 'checkbox', checked: config.capsuleFrost });
    const chkComposer = mkEl('input', { type: 'checkbox', checked: config.composerFrost });
    const btnReplay = mkEl('button', { type: 'button', className: 'of-hud-btn is-primary', textContent: '❄ 重播结霜' });
    const btnClose = mkEl('button', { type: 'button', className: 'of-hud-btn', textContent: '收起' });

    hudPanel = mkEl('div', { className: 'of-hud-panel' }, [
      mkEl('div', { className: 'of-hud-header' }, [
        mkEl('span', { className: 'of-hud-title', textContent: '❄ 黑曜微霜 v2.0 · 分区调节' }),
        mkEl('span', { className: 'of-hud-kbd', textContent: 'Alt+Shift+W' }),
      ]),
      mkEl('div', { className: 'of-hud-section' }, [
        mkEl('label', { className: 'of-hud-row' }, [mkEl('span', { textContent: '启用黑曜微霜总开关' }), chkEnabled]),
      ]),
      mkEl('div', { className: 'of-hud-section' }, [
        mkEl('div', { className: 'of-hud-section-label', textContent: '左侧项目栏（独立控制）' }),
        mkEl('label', { className: 'of-hud-row' }, [mkEl('span', { textContent: '侧栏檐霜与边缝霜' }), rngSideFrost]),
        mkEl('label', { className: 'of-hud-row' }, [mkEl('span', { textContent: '侧栏落雪密度' }), rngSideSnow]),
      ]),
      mkEl('div', { className: 'of-hud-section' }, [
        mkEl('div', { className: 'of-hud-section-label', textContent: '顶栏 & 对话主区域' }),
        mkEl('label', { className: 'of-hud-row' }, [mkEl('span', { textContent: '顶栏窗檐垂霜' }), rngTopFrost]),
        mkEl('label', { className: 'of-hud-row' }, [mkEl('span', { textContent: '主区域两侧边缘霜' }), rngMainFrost]),
        mkEl('label', { className: 'of-hud-row' }, [mkEl('span', { textContent: '主区域落雪密度' }), rngMainSnow]),
        mkEl('div', { className: 'of-hud-row' }, [mkEl('span', { textContent: '主区落雪范围' }), selSnowMode]),
      ]),
      mkEl('label', { className: 'of-hud-row' }, [mkEl('span', { textContent: '代码块与用户气泡积雪' }), chkCapsule]),
      mkEl('label', { className: 'of-hud-row' }, [mkEl('span', { textContent: '输入框积雪与微霜' }), chkComposer]),
      mkEl('div', { className: 'of-hud-actions' }, [btnReplay, btnClose]),
    ]);

    document.documentElement.appendChild(hudTrigger);
    document.documentElement.appendChild(hudPanel);

    const togglePanel = () => {
      syncHudDockPosition();
      hudPanel.classList.toggle('is-open');
    };
    hudTrigger.addEventListener('click', togglePanel);
    btnClose.addEventListener('click', () => hudPanel.classList.remove('is-open'));

    chkEnabled.addEventListener('change', (e) => { config.enabled = e.target.checked; saveConfig(config); applyRootState(); });
    rngSideFrost.addEventListener('input', (e) => { config.sidebarFrost = Number(e.target.value) / 100; saveConfig(config); allSprites.forEach((s) => s.invalidate()); });
    rngSideSnow.addEventListener('input', (e) => { config.sidebarSnow = Number(e.target.value) / 100; saveConfig(config); syncFlakes(sidebarFlakes, 24, config.sidebarSnow); allSprites.forEach((s) => s.invalidate()); });
    rngTopFrost.addEventListener('input', (e) => { config.topbarFrost = Number(e.target.value) / 100; saveConfig(config); allSprites.forEach((s) => s.invalidate()); });
    rngMainFrost.addEventListener('input', (e) => { config.mainFrost = Number(e.target.value) / 100; saveConfig(config); allSprites.forEach((s) => s.invalidate()); });
    rngMainSnow.addEventListener('input', (e) => { config.mainSnow = Number(e.target.value) / 100; saveConfig(config); syncFlakes(mainFlakes, 62, config.mainSnow); allSprites.forEach((s) => s.invalidate()); });
    selSnowMode.addEventListener('change', (e) => { config.snowMode = e.target.value; saveConfig(config); });
    chkCapsule.addEventListener('change', (e) => { config.capsuleFrost = e.target.checked; saveConfig(config); });
    chkComposer.addEventListener('change', (e) => { config.composerFrost = e.target.checked; saveConfig(config); });
    btnReplay.addEventListener('click', replayAll);

    window.addEventListener('keydown', (e) => {
      if (e.altKey && e.shiftKey && e.code === 'KeyW') {
        e.preventDefault();
        togglePanel();
      }
    });
  }

  function bootstrap() {
    applyRootState();
    mountStage();
    mountHUD();
    scanTargets();
    requestAnimationFrame(renderFrame);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }

  window.ObsidianFrost = {
    __loaded: true,
    replay: replayAll,
    refresh: scanTargets,
    getConfig: () => ({ ...config }),
    setConfig: (partial) => {
      Object.assign(config, partial);
      saveConfig(config);
      applyRootState();
    },
    toggleHUD: () => hudPanel && hudPanel.classList.toggle('is-open'),
  };
})();
