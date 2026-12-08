#!/usr/bin/env node
/**
 * Antigravity Obsidian Frost — Zero-Dependency Pure-Node ASAR Installer & Restorer CLI
 *
 * Why Pure Node.js (no `npx @electron/asar`)?
 * - Works 100% offline with zero npm downloads and zero external dependencies.
 * - Compatible with all Node.js versions (Node 18, 20, 22, 24, 26+).
 * - Patches `app.asar` in < 0.3s using append-only payload streaming + SHA-256 4MB block
 *   integrity calculation + post-write verification + atomic replacement.
 * - Upgrade-safe backup detection: automatically refreshes `.obsidian-frost.bak` whenever
 *   Antigravity updates `app.asar` to a new official release.
 *
 * Usage:
 *   node scripts/patcher.mjs status  [--resources-dir <path>]
 *   node scripts/patcher.mjs install [--resources-dir <path>]
 *   node scripts/patcher.mjs restore [--resources-dir <path>]
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const bundlePath = path.join(rootDir, 'dist', 'obsidian-frost.bundle.js');
const cssPath = path.join(rootDir, 'dist', 'obsidian-frost.css');

const MARKER_START = '<!-- OBSIDIAN-FROST-START -->';
const MARKER_END = '<!-- OBSIDIAN-FROST-END -->';
const JS_MARKER = '/* === OBSIDIAN-FROST-RUNTIME-INJECTED === */';
const BUNDLE_FILENAME = 'obsidian-frost.bundle.js';
const CSS_FILENAME = 'obsidian-frost.css';
const ASAR_BLOCK_SIZE = 4 * 1024 * 1024; // 4 MB standard Electron ASAR integrity block size

function parseArgs(argv) {
  const args = { command: argv[2] || 'status', resourcesDir: null };
  for (let i = 3; i < argv.length; i++) {
    if (argv[i] === '--resources-dir' && argv[i + 1]) {
      args.resourcesDir = path.resolve(argv[++i]);
    }
  }
  return args;
}

function getCandidateResourceDirs() {
  const home = os.homedir();
  const platform = process.platform;
  if (platform === 'win32') {
    const localAppData = process.env.LOCALAPPDATA || path.join(home, 'AppData', 'Local');
    const progFiles = process.env.PROGRAMFILES || 'C:\\Program Files';
    const progFilesX86 = process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)';
    return [
      path.join(localAppData, 'Programs', 'Antigravity', 'resources'),
      path.join(localAppData, 'Programs', 'Google Antigravity', 'resources'),
      path.join(localAppData, 'Programs', 'antigravity', 'resources'),
      path.join(localAppData, 'Antigravity', 'resources'),
      path.join(progFiles, 'Antigravity', 'resources'),
      path.join(progFiles, 'Google Antigravity', 'resources'),
      path.join(progFilesX86, 'Antigravity', 'resources'),
      'D:\\Program Files\\Antigravity\\resources',
      'D:\\Antigravity\\resources',
    ];
  }
  if (platform === 'darwin') {
    return [
      '/Applications/Antigravity.app/Contents/Resources',
      '/Applications/Google Antigravity.app/Contents/Resources',
      path.join(home, 'Applications', 'Antigravity.app', 'Contents', 'Resources'),
    ];
  }
  return [
    '/opt/Antigravity/resources',
    '/opt/google/antigravity/resources',
    '/usr/share/antigravity/resources',
  ];
}

function locateResourcesDir(customPath) {
  if (customPath) {
    if (fs.existsSync(path.join(customPath, 'resources'))) {
      return path.join(customPath, 'resources');
    }
    if (fs.existsSync(customPath)) return customPath;
    throw new Error(`指定的目录不存在: ${customPath}`);
  }
  for (const dir of getCandidateResourceDirs()) {
    if (fs.existsSync(path.join(dir, 'app.asar')) || fs.existsSync(path.join(dir, 'app'))) {
      return dir;
    }
  }
  return null;
}

function assertFileUnlocked(filePath) {
  try {
    const fd = fs.openSync(filePath, 'r+');
    fs.closeSync(fd);
  } catch (err) {
    if (err.code === 'EBUSY' || err.code === 'EPERM' || err.code === 'EACCES') {
      console.error('\n[错误] 客户端文件正在被占用（或需要管理员权限）：');
      console.error(`  ${filePath}`);
      console.error('👉 请先完全关闭 Antigravity 客户端（检查任务栏/右下角托盘），然后再双击运行！\n');
      process.exit(1);
    }
    throw err;
  }
}

// =============================================================================
// Pure Node.js Electron ASAR Binary Reader & Writer
// =============================================================================

function readAsarHeader(asarFile) {
  const fd = fs.openSync(asarFile, 'r');
  try {
    const prefix = Buffer.alloc(16);
    const bytesRead = fs.readSync(fd, prefix, 0, 16, 0);
    if (bytesRead < 16) {
      throw new Error(`ASAR 文件头过短: ${asarFile}`);
    }
    const sizePicklePayload = prefix.readUInt32LE(0);
    const headerSize = prefix.readUInt32LE(4);
    const jsonByteLength = prefix.readUInt32LE(12);

    if (sizePicklePayload !== 4 || jsonByteLength <= 0 || jsonByteLength > headerSize) {
      throw new Error(`无效的 ASAR Pickle 文件头: ${asarFile}`);
    }

    const dataOffset = 8 + headerSize;
    const jsonBuf = Buffer.alloc(jsonByteLength);
    fs.readSync(fd, jsonBuf, 0, jsonByteLength, 16);
    const header = JSON.parse(jsonBuf.toString('utf8'));
    const stat = fs.fstatSync(fd);

    return {
      header,
      dataOffset,
      fileSize: stat.size,
      payloadSize: stat.size - dataOffset,
    };
  } finally {
    fs.closeSync(fd);
  }
}

function buildAsarHeaderBuffer(headerObj) {
  const jsonBuf = Buffer.from(JSON.stringify(headerObj), 'utf8');
  const jsonLen = jsonBuf.length;
  const alignedJsonLen = Math.ceil(jsonLen / 4) * 4;
  const headerPicklePayload = 4 + alignedJsonLen;
  const headerPickleSize = 8 + alignedJsonLen;
  const totalHeaderBytes = 16 + alignedJsonLen;

  const out = Buffer.alloc(totalHeaderBytes, 0);
  out.writeUInt32LE(4, 0);
  out.writeUInt32LE(headerPickleSize, 4);
  out.writeUInt32LE(headerPicklePayload, 8);
  out.writeUInt32LE(jsonLen, 12);
  jsonBuf.copy(out, 16);
  return out;
}

function computeAsarIntegrity(buf) {
  const hash = crypto.createHash('sha256').update(buf).digest('hex');
  const blocks = [];
  if (buf.length === 0) {
    blocks.push(crypto.createHash('sha256').update(Buffer.alloc(0)).digest('hex'));
  } else {
    for (let off = 0; off < buf.length; off += ASAR_BLOCK_SIZE) {
      const chunk = buf.subarray(off, Math.min(off + ASAR_BLOCK_SIZE, buf.length));
      blocks.push(crypto.createHash('sha256').update(chunk).digest('hex'));
    }
  }
  return {
    algorithm: 'SHA256',
    hash,
    blockSize: ASAR_BLOCK_SIZE,
    blocks,
  };
}

function readPackedVirtualFile(asarFile, dataOffset, node) {
  const size = Number(node.size);
  const relOffset = Number(node.offset);
  const buf = Buffer.alloc(size);
  const fd = fs.openSync(asarFile, 'r');
  try {
    fs.readSync(fd, buf, 0, size, dataOffset + relOffset);
    return buf;
  } finally {
    fs.closeSync(fd);
  }
}

function walkAsarTree(node, prefix = '', out = []) {
  if (!node || !node.files) return out;
  for (const [name, child] of Object.entries(node.files)) {
    // Never skip .vite / .webpack / .output (Electron Forge places renderer bundles there!)
    if (name === 'node_modules' || name === '.git') continue;
    const vpath = prefix ? `${prefix}/${name}` : name;
    if (child.files) {
      walkAsarTree(child, vpath, out);
    } else if (!child.unpacked && !child.link && child.offset !== undefined) {
      out.push({
        vpath,
        dir: prefix,
        name,
        parentFilesObj: node.files,
        node: child,
      });
    }
  }
  return out;
}

function isAsarAlreadyPatched(header) {
  const all = walkAsarTree(header);
  return all.some((f) => f.name === CSS_FILENAME || f.name === BUNDLE_FILENAME);
}

function lookupVirtualPackedFile(rootHeader, vpath) {
  const parts = vpath.split('/').filter(Boolean);
  if (parts.length === 0) return null;
  let cur = rootHeader;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!cur.files || !cur.files[parts[i]] || !cur.files[parts[i]].files) return null;
    cur = cur.files[parts[i]];
  }
  const leafName = parts[parts.length - 1];
  if (!cur.files || !cur.files[leafName]) return null;
  const leaf = cur.files[leafName];
  if (leaf.files || leaf.unpacked || leaf.link || leaf.offset === undefined) return null;
  return {
    vpath: parts.join('/'),
    name: leafName,
    parentFilesObj: cur.files,
    node: leaf,
  };
}

function resolveLocalScriptsFromHtml(rootHeader, htmlDir, htmlText) {
  const found = [];
  const tagRegex = /<script\b([^>]*)>/gi;
  let match;
  while ((match = tagRegex.exec(htmlText)) !== null) {
    const attrs = match[1] || '';
    if (/\bintegrity\s*=/i.test(attrs)) continue;
    const srcMatch = attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
    if (!srcMatch) continue;
    const rawSrc = srcMatch[1].split(/[?#]/)[0].trim();
    if (!rawSrc || /^(https?:|data:|blob:|chrome-extension:|vscode-)/i.test(rawSrc)) continue;

    const candidates = rawSrc.startsWith('/')
      ? [rawSrc.slice(1), path.posix.normalize(path.posix.join(htmlDir || '.', rawSrc.slice(1)))]
      : [path.posix.normalize(path.posix.join(htmlDir || '.', rawSrc))];

    for (const cand of candidates) {
      if (cand.startsWith('..')) continue;
      const hit = lookupVirtualPackedFile(rootHeader, cand);
      if (hit && /\.m?js$/i.test(hit.name)) {
        found.push(hit);
        break;
      }
    }
  }
  return found;
}

function buildMainProcessHook(isEsm, cssText, jsText) {
  const cssLit = JSON.stringify(cssText);
  const jsLit = JSON.stringify(jsText);

  if (isEsm) {
    return `${JS_MARKER}
(async () => {
  try {
    const electronMod = await import('electron');
    const app = electronMod.app || (electronMod.default && electronMod.default.app);
    if (!app || app.__obsidianFrostHooked) return;
    app.__obsidianFrostHooked = true;
    const cssText = ${cssLit};
    const jsText = ${jsLit};
    const inject = (wc) => {
      if (!wc || wc.isDestroyed()) return;
      let url = '';
      try { url = wc.getURL() || ''; } catch (_) {}
      if (!url || url.startsWith('devtools://') || url === 'about:blank') return;
      try { Promise.resolve(wc.insertCSS(cssText)).catch(() => {}); } catch (_) {}
      try { Promise.resolve(wc.executeJavaScript(jsText, true)).catch(() => {}); } catch (_) {}
    };
    app.on('web-contents-created', (_ev, wc) => {
      if (!wc) return;
      wc.on('dom-ready', () => inject(wc));
      wc.on('did-finish-load', () => inject(wc));
      wc.on('did-navigate', () => setTimeout(() => inject(wc), 250));
    });
  } catch (_) {}
})();
`;
  }

  return `${JS_MARKER}
(function () {
  try {
    var electron = require('electron');
    var app = electron && electron.app;
    if (!app || app.__obsidianFrostHooked) return;
    app.__obsidianFrostHooked = true;
    var cssText = ${cssLit};
    var jsText = ${jsLit};
    var inject = function (wc) {
      if (!wc || wc.isDestroyed()) return;
      var url = '';
      try { url = wc.getURL() || ''; } catch (_) {}
      if (!url || url.indexOf('devtools://') === 0 || url === 'about:blank') return;
      try { Promise.resolve(wc.insertCSS(cssText)).catch(function () {}); } catch (_) {}
      try { Promise.resolve(wc.executeJavaScript(jsText, true)).catch(function () {}); } catch (_) {}
    };
    app.on('web-contents-created', function (_ev, wc) {
      if (!wc) return;
      wc.on('dom-ready', function () { inject(wc); });
      wc.on('did-finish-load', function () { inject(wc); });
      wc.on('did-navigate', function () { setTimeout(function () { inject(wc); }, 250); });
    });
  } catch (_) {}
})();
`;
}

function prependAfterShebang(source, hookCode) {
  let clean = source.charCodeAt(0) === 0xfeff ? source.slice(1) : source;
  if (clean.startsWith('#!')) {
    const nl = clean.indexOf('\n');
    if (nl !== -1) {
      return `${clean.slice(0, nl + 1)}\n${hookCode}\n${clean.slice(nl + 1)}`;
    }
  }
  return `${hookCode}\n${clean}`;
}

function patchAsarArchive(sourceStockAsar, targetAsar, cssBuf, bundleBuf) {
  const { header, dataOffset, payloadSize } = readAsarHeader(sourceStockAsar);
  if (payloadSize < 0) {
    throw new Error('ASAR 数据区长度异常');
  }

  let nextOffset = payloadSize;
  const appendedBuffers = [];

  function stageVirtualFile(parentFilesObj, fileName, buf) {
    parentFilesObj[fileName] = {
      ...(parentFilesObj[fileName] || {}),
      size: buf.length,
      offset: String(nextOffset),
      integrity: computeAsarIntegrity(buf),
    };
    delete parentFilesObj[fileName].unpacked;
    appendedBuffers.push(buf);
    nextOffset += buf.length;
  }

  const allFiles = walkAsarTree(header);
  const htmlEntries = allFiles.filter((f) => /\.html$/i.test(f.name));
  const primaryHtml = htmlEntries.filter((f) =>
    /^(index|workbench|main|app|window|shell|chat)\.html$/i.test(f.name)
  );
  const targets = primaryHtml.length > 0 ? primaryHtml : htmlEntries;

  if (targets.length > 0) {
    // Strategy A: Renderer HTML found inside app.asar (including .vite / .webpack)
    const patchedJsSet = new Set();
    const bundleText = bundleBuf.toString('utf8');

    for (const entry of targets) {
      let html = readPackedVirtualFile(sourceStockAsar, dataOffset, entry.node).toString('utf8');
      html = html.replace(new RegExp(`${MARKER_START}[\\s\\S]*?${MARKER_END}`, 'g'), '');

      stageVirtualFile(entry.parentFilesObj, CSS_FILENAME, cssBuf);

      const localScripts = resolveLocalScriptsFromHtml(header, entry.dir, html);
      let piggybacked = false;

      if (localScripts.length > 0) {
        const targetScript = localScripts[localScripts.length - 1];
        if (!patchedJsSet.has(targetScript.vpath)) {
          const origJs = readPackedVirtualFile(sourceStockAsar, dataOffset, targetScript.node).toString('utf8');
          if (!origJs.includes(JS_MARKER)) {
            const mergedJsBuf = Buffer.from(`${origJs}\n;\n${JS_MARKER}\n${bundleText}\n`, 'utf8');
            stageVirtualFile(targetScript.parentFilesObj, targetScript.name, mergedJsBuf);
          }
          patchedJsSet.add(targetScript.vpath);
        }
        piggybacked = true;
      }

      let snippet = `${MARKER_START}<link rel="stylesheet" href="./${CSS_FILENAME}" />`;
      if (!piggybacked) {
        stageVirtualFile(entry.parentFilesObj, BUNDLE_FILENAME, bundleBuf);
        snippet += `<script defer src="./${BUNDLE_FILENAME}"></script>`;
      }
      snippet += MARKER_END;

      if (html.includes('</head>')) {
        html = html.replace('</head>', `  ${snippet}\n</head>`);
      } else if (html.includes('</body>')) {
        html = html.replace('</body>', `  ${snippet}\n</body>`);
      } else {
        html += `\n${snippet}\n`;
      }

      stageVirtualFile(entry.parentFilesObj, entry.name, Buffer.from(html, 'utf8'));
      console.log(
        `  -> 已注入渲染入口: ${entry.vpath}` +
          (piggybacked ? ` (联动脚本: ${localScripts[localScripts.length - 1].vpath})` : '')
      );
    }
  } else {
    // Strategy B: No static HTML inside app.asar (e.g. Electron main process loads local/remote URL)
    // Hook package.json -> main entry via Electron's browser-window-created + insertCSS + executeJavaScript!
    const pkgEntry = lookupVirtualPackedFile(header, 'package.json');
    if (!pkgEntry) {
      throw new Error('在 app.asar 中既未找到 HTML 入口，也未找到 package.json');
    }
    const pkg = JSON.parse(readPackedVirtualFile(sourceStockAsar, dataOffset, pkgEntry.node).toString('utf8'));
    const mainRel = (pkg.main || 'index.js').replace(/^\.\//, '');
    const mainEntry =
      lookupVirtualPackedFile(header, mainRel) ||
      lookupVirtualPackedFile(header, `${mainRel}.js`) ||
      lookupVirtualPackedFile(header, `${mainRel}/index.js`);

    if (!mainEntry) {
      const topKeys = Object.keys(header.files || {}).slice(0, 15).join(', ');
      throw new Error(`未找到主进程入口 "${mainRel}"（顶层目录: ${topKeys}）`);
    }

    const isEsm = pkg.type === 'module' || /\.mjs$/i.test(mainEntry.name);
    const origMain = readPackedVirtualFile(sourceStockAsar, dataOffset, mainEntry.node).toString('utf8');

    // Keep marker files in ASAR for status detection, and inline CSS/JS directly into the prepended hook
    stageVirtualFile(mainEntry.parentFilesObj, CSS_FILENAME, cssBuf);
    stageVirtualFile(mainEntry.parentFilesObj, BUNDLE_FILENAME, bundleBuf);

    if (!origMain.includes(JS_MARKER)) {
      const hookCode = buildMainProcessHook(isEsm, cssBuf.toString('utf8'), bundleBuf.toString('utf8'));
      const patchedMain = prependAfterShebang(origMain, hookCode);
      stageVirtualFile(mainEntry.parentFilesObj, mainEntry.name, Buffer.from(patchedMain, 'utf8'));
    }

    console.log(`  -> 已前置注入 Electron 全窗口钩子: ${mainEntry.vpath} (${isEsm ? 'ESM' : 'CJS'} · web-contents-created)`);
  }

  // Write new ASAR to a temporary file in the same directory, verify, then atomically replace
  const newHeaderBuf = buildAsarHeaderBuffer(header);
  const tmpPath = `${targetAsar}.obsidian-frost.tmp`;

  const inFd = fs.openSync(sourceStockAsar, 'r');
  const outFd = fs.openSync(tmpPath, 'w');
  try {
    fs.writeSync(outFd, newHeaderBuf, 0, newHeaderBuf.length);

    // Stream copy original untouched payload in 4MB chunks
    const copyBuf = Buffer.allocUnsafe(4 * 1024 * 1024);
    let remaining = payloadSize;
    let readPos = dataOffset;
    while (remaining > 0) {
      const toRead = Math.min(copyBuf.length, remaining);
      const n = fs.readSync(inFd, copyBuf, 0, toRead, readPos);
      if (n <= 0) throw new Error('读取原始 app.asar 数据区时意外提前结束');
      fs.writeSync(outFd, copyBuf, 0, n);
      readPos += n;
      remaining -= n;
    }

    // Write appended patched/added files
    for (const chunk of appendedBuffers) {
      fs.writeSync(outFd, chunk, 0, chunk.length);
    }

    fs.fsyncSync(outFd);
  } finally {
    fs.closeSync(outFd);
    fs.closeSync(inFd);
  }

  // Self-verify the newly written ASAR archive before replacing targetAsar
  const check = readAsarHeader(tmpPath);
  if (!isAsarAlreadyPatched(check.header)) {
    fs.unlinkSync(tmpPath);
    throw new Error('构建后的 ASAR 自检未通过，已中止写入并保护原文件');
  }

  try {
    fs.renameSync(tmpPath, targetAsar);
  } catch {
    fs.copyFileSync(tmpPath, targetAsar);
    fs.unlinkSync(tmpPath);
  }
}

// =============================================================================
// Unpacked Directory Fallback Helpers
// =============================================================================

function findUnpackedEntryHtmlFiles(appDir) {
  const primary = [];
  const fallback = [];
  function walk(dir, depth) {
    if (depth > 7 || !fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full, depth + 1);
      else if (entry.isFile() && /\.html$/i.test(entry.name)) {
        if (/^(index|workbench|main|app|window|shell)\.html$/i.test(entry.name)) primary.push(full);
        else fallback.push(full);
      }
    }
  }
  walk(appDir, 0);
  return primary.length > 0 ? primary : fallback;
}

// =============================================================================
// Main CLI Entrypoint
// =============================================================================

function run() {
  const { command, resourcesDir: customDir } = parseArgs(process.argv);
  const resDir = locateResourcesDir(customDir);

  if (!resDir) {
    console.log('[Obsidian Frost] 未能自动检测到 Antigravity 安装目录。');
    console.log('请手动传入路径，例如：');
    console.log(`  install.bat --resources-dir "D:\\Antigravity\\resources"`);
    process.exit(command === 'status' ? 0 : 1);
  }

  const asarPath = path.join(resDir, 'app.asar');
  const asarBackup = path.join(resDir, 'app.asar.obsidian-frost.bak');
  const unpackedAppDir = path.join(resDir, 'app');

  if (command === 'status') {
    console.log(`[Obsidian Frost] 客户端资源目录: ${resDir}`);
    if (fs.existsSync(asarPath)) {
      const { header } = readAsarHeader(asarPath);
      const patched = isAsarAlreadyPatched(header);
      console.log(
        patched
          ? '当前状态: ❄ 已启用黑曜微霜皮肤 (INSTALLED)'
          : '当前状态: 官方原版状态 (NOT INSTALLED)'
      );
      if (fs.existsSync(asarBackup)) {
        console.log('备份状态: 原版备份文件 app.asar.obsidian-frost.bak 完好');
      }
    } else if (
      fs.existsSync(unpackedAppDir) &&
      fs.existsSync(path.join(unpackedAppDir, CSS_FILENAME))
    ) {
      console.log('当前状态: ❄ 已启用黑曜微霜皮肤 (unpacked 模式)');
    } else {
      console.log('当前状态: 官方原版状态 (NOT INSTALLED)');
    }
    return;
  }

  if (command === 'restore') {
    if (fs.existsSync(asarPath)) {
      assertFileUnlocked(asarPath);
      const { header } = readAsarHeader(asarPath);
      const currentlyPatched = isAsarAlreadyPatched(header);

      if (fs.existsSync(asarBackup)) {
        if (currentlyPatched) {
          fs.copyFileSync(asarBackup, asarPath);
          fs.unlinkSync(asarBackup);
          console.log('[Obsidian Frost] ✅ 已从原版备份 100% 无损还原官方客户端！重新打开 Antigravity 即可。');
        } else {
          // app.asar is already stock (e.g. after official auto-update or aborted install)
          fs.unlinkSync(asarBackup);
          console.log('[Obsidian Frost] ✅ 当前客户端已经是纯净官方原版（已清理旧备份文件）。');
        }
        return;
      }
      console.log('[Obsidian Frost] 当前客户端已经是纯净官方原版，无需还原。');
      return;
    }

    if (fs.existsSync(unpackedAppDir)) {
      for (const f of findUnpackedEntryHtmlFiles(unpackedAppDir)) {
        const bak = f + '.obsidian-frost.bak';
        if (fs.existsSync(bak)) {
          fs.copyFileSync(bak, f);
          fs.unlinkSync(bak);
        }
      }
      for (const fname of [BUNDLE_FILENAME, CSS_FILENAME]) {
        const p = path.join(unpackedAppDir, fname);
        if (fs.existsSync(p)) fs.unlinkSync(p);
      }
      console.log('[Obsidian Frost] ✅ 已无损还原官方原版！');
      return;
    }
    return;
  }

  if (command === 'install') {
    if (!fs.existsSync(bundlePath) || !fs.existsSync(cssPath)) {
      throw new Error('未找到 dist 构建产物，请先运行 build 脚本');
    }

    const cssBuf = fs.readFileSync(cssPath);
    const bundleBuf = fs.readFileSync(bundlePath);

    if (fs.existsSync(asarPath)) {
      assertFileUnlocked(asarPath);
      console.log(`[Obsidian Frost] 目标客户端: ${asarPath}`);

      const currentInfo = readAsarHeader(asarPath);
      const alreadyPatched = isAsarAlreadyPatched(currentInfo.header);

      // If current app.asar is clean stock (first install OR after an official Antigravity update),
      // always refresh the backup so we never roll back to an outdated app version!
      if (!alreadyPatched || !fs.existsSync(asarBackup)) {
        fs.copyFileSync(asarPath, asarBackup);
        console.log('[Obsidian Frost] 已保存当前版本的官方原版备份: app.asar.obsidian-frost.bak');
      } else {
        console.log('[Obsidian Frost] 检测到现有原版备份 app.asar.obsidian-frost.bak，基于纯净备份更新皮肤...');
      }

      const t0 = Date.now();
      patchAsarArchive(asarBackup, asarPath, cssBuf, bundleBuf);
      const ms = Date.now() - t0;

      console.log(`\n[Obsidian Frost] ❄ 安装完成（耗时 ${ms} ms，零外部依赖）！`);
      console.log('👉 现在直接打开 Antigravity 客户端即可体验；进入后按 Alt + Shift + W（或点右下角 ❄）可调微霜浓度与开关。');
      return;
    }

    if (fs.existsSync(unpackedAppDir)) {
      const htmlFiles = findUnpackedEntryHtmlFiles(unpackedAppDir);
      if (htmlFiles.length === 0) {
        throw new Error(`在 ${unpackedAppDir} 中未找到 HTML 入口文件`);
      }
      const destBundle = path.join(unpackedAppDir, BUNDLE_FILENAME);
      const destCss = path.join(unpackedAppDir, CSS_FILENAME);
      fs.copyFileSync(bundlePath, destBundle);
      fs.copyFileSync(cssPath, destCss);

      for (const f of htmlFiles) {
        const bak = f + '.obsidian-frost.bak';
        if (!fs.existsSync(bak)) fs.copyFileSync(f, bak);
        let html = fs.readFileSync(bak, 'utf8');
        const relCss = './' + path.posix.normalize(path.relative(path.dirname(f), destCss).replace(/\\/g, '/'));
        const relJs = './' + path.posix.normalize(path.relative(path.dirname(f), destBundle).replace(/\\/g, '/'));
        const snippet = `${MARKER_START}<link rel="stylesheet" href="${relCss}" /><script defer src="${relJs}"></script>${MARKER_END}`;
        html = html.includes('</head>') ? html.replace('</head>', `  ${snippet}\n</head>`) : `${html}\n${snippet}\n`;
        fs.writeFileSync(f, html, 'utf8');
      }
      console.log('[Obsidian Frost] ❄ 安装完成！现在重新打开 Antigravity 即可。');
      return;
    }

    throw new Error(`在 ${resDir} 下未找到 app.asar`);
  }

  console.error(`未知命令: ${command}（支持: status | install | restore）`);
  process.exit(1);
}

run();
