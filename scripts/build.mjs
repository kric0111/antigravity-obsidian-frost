#!/usr/bin/env node
/**
 * Zero-dependency bundler for Antigravity Obsidian Frost.
 * Combines src/obsidian-frost.css and src/obsidian-frost.js into:
 *   - dist/obsidian-frost.css
 *   - dist/obsidian-frost.bundle.js (self-injecting single-file bundle, also usable in DevTools Console)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const srcCssPath = path.join(rootDir, 'src', 'obsidian-frost.css');
const srcJsPath = path.join(rootDir, 'src', 'obsidian-frost.js');
const distDir = path.join(rootDir, 'dist');

fs.mkdirSync(distDir, { recursive: true });

const cssContent = fs.readFileSync(srcCssPath, 'utf8');
const jsContent = fs.readFileSync(srcJsPath, 'utf8');

const bundleBanner = `/**
 * Antigravity Obsidian Frost (黑曜微霜) — All-in-One Self-Injecting Bundle v1.0.0
 * Repository: https://github.com/<your-username>/antigravity-obsidian-frost
 * License: MIT
 *
 * Tip: You can also paste this entire file into Electron DevTools Console
 * for an instant zero-install live preview (Press Alt+Shift+F for settings).
 */
`;

const styleInjector = `(function () {
  if (document.querySelector('link[href*="obsidian-frost.css"]')) return;
  try {
    var STYLE_ID = 'ag-obsidian-frost-style';
    var css = ${JSON.stringify(cssContent)};
    var el = document.getElementById(STYLE_ID);
    if (!el) {
      el = document.createElement('style');
      el.id = STYLE_ID;
      (document.head || document.documentElement).appendChild(el);
    }
    el.textContent = css;
  } catch (_) {}
})();
`;

const bundleOutput = `${bundleBanner}\n${styleInjector}\n${jsContent}`;

fs.writeFileSync(path.join(distDir, 'obsidian-frost.css'), cssContent, 'utf8');
fs.writeFileSync(path.join(distDir, 'obsidian-frost.bundle.js'), bundleOutput, 'utf8');

const kb = (Buffer.byteLength(bundleOutput, 'utf8') / 1024).toFixed(1);
console.log(`[Obsidian Frost] Built dist/obsidian-frost.bundle.js (${kb} KB) & dist/obsidian-frost.css`);
