# Zero-dependency Windows PowerShell bundler (works even without Node.js installed)
$ErrorActionPreference = "Stop"

$RootDir = Split-Path -Parent $PSScriptRoot
$SrcCss  = Join-Path $RootDir "src\obsidian-frost.css"
$SrcJs   = Join-Path $RootDir "src\obsidian-frost.js"
$DistDir = Join-Path $RootDir "dist"

if (-not (Test-Path $DistDir)) {
  New-Item -ItemType Directory -Path $DistDir | Out-Null
}

$CssText = [System.IO.File]::ReadAllText($SrcCss, [System.Text.Encoding]::UTF8)
$JsText  = [System.IO.File]::ReadAllText($SrcJs,  [System.Text.Encoding]::UTF8)

# Escape CSS safely as a JS JSON string literal
$EscapedCss = $CssText.Replace('\', '\\').Replace('"', '\"').Replace("`r", '\r').Replace("`n", '\n').Replace("`t", '\t')

$Bundle = @"
/**
 * Antigravity Obsidian Frost (黑曜微霜) — All-in-One Self-Injecting Bundle v1.0.0
 * License: MIT
 *
 * Tip: Paste this file into Electron DevTools Console for an instant zero-install live preview
 * (Press Alt+Shift+F anytime to customize frost & snow).
 */
(function () {
  if (document.querySelector('link[href*="obsidian-frost.css"]')) return;
  try {
    var STYLE_ID = 'ag-obsidian-frost-style';
    var css = "$EscapedCss";
    var el = document.getElementById(STYLE_ID);
    if (!el) {
      el = document.createElement('style');
      el.id = STYLE_ID;
      (document.head || document.documentElement).appendChild(el);
    }
    el.textContent = css;
  } catch (_) {}
})();

$JsText
"@

$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText((Join-Path $DistDir "obsidian-frost.css"), $CssText, $Utf8NoBom)
[System.IO.File]::WriteAllText((Join-Path $DistDir "obsidian-frost.bundle.js"), $Bundle, $Utf8NoBom)

$SizeKb = [Math]::Round(([System.IO.FileInfo](Join-Path $DistDir "obsidian-frost.bundle.js")).Length / 1024, 1)
Write-Host "[Obsidian Frost] Built dist/obsidian-frost.bundle.js ($SizeKb KB) & dist/obsidian-frost.css"
