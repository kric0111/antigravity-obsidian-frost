# ❄️ Antigravity Obsidian Frost · 黑曜微霜

> A pure-black (`#000000`) luxury winter skin for **Google Antigravity**, inspired by the client's winter *Seasonal Touches* composer — extending organic top snowdrifts, gossamer pine-needle frost filaments, and powdery ice-stipple dust across the **composer, left project sidebar, and conversation code blocks**.
>
> 灵感源自 Google Antigravity 冬季限定的 *Seasonal Touches* 下雪微霜输入框，将「纯黑曜石基底 + 顶部自然薄积雪 + 细密冰沙粉尘 + 发丝级松针羽霜」克制地延展至**全客户端（输入框、左侧项目栏、以及对话代码块）**。

![License: MIT](https://img.shields.io/badge/License-MIT-white.svg)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-9bc9ff.svg)
![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-121315.svg)

---

## ✨ 核心视觉设计 · Design Highlights

1. **纯黑曜石双层胶囊（Pure `#000000` + Double-Bezel Capsule）**
   摒弃发浑的蓝灰底色，采用 `#000000` 纯黑背景搭配 `#070809` 外暗槽与 `#121315` 内胶囊框，保持极简黑白高级感与长时间阅读舒适度。
2. **四层无硬边物理微霜（4-Layer Organic Winter Materiality）**
   * **框外落雪 + 框顶薄积雪层（Undulating Snowdrift Cap）**：雪点在纯黑背景中缓落，在胶囊框顶部堆积出双层自然起伏的银白薄雪带；
   * **柔雾底晕（Airy Frost Mist）**：无边界感的高斯冷雾打底；
   * **细密冰沙粉尘（Powdery Stipple Dust）**：近两千颗 `0.3px–1.1px` 半透明霜尘按边角不对称向内消散，留出纯净的中心输入与代码阅读区；
   * **发丝级松针羽霜（Gossamer Fern Filaments）**：`6%–22%` 极低透明度的 `58°` 分叉绒毛冰丝融于霜尘之中，鼠标靠近对话框边缘时会随“指尖微温”局部消融、移开后重新结晶。
3. **全客户端联动（Full-Client Cohesion）**
   * **左侧项目栏（Project Sidebar）**：左上/左下与右侧分割缝同步晕染冰沙绒霜；切换选中任意项目/对话时，新选中的胶囊框会**实时从边角蔓延结霜**；
   * **对话代码块（Conversation Code Blocks）**：通过 `MutationObserver` 自动识别历史与流式新生成的代码块（`<pre>`），为其赋予克制的顶部微型积雪与边角绒霜。
4. **静止零重绘功耗优化（0% Idle Frost Redraw）**
   所有静态绒霜与积雪在约 `3.6s` 蔓延结晶完成后自动休眠锁定高分位图（**0% 空闲重绘开销**），仅在光标悬停微融、窗口缩放或手动重播时唤醒；不可见区域由 `IntersectionObserver` 自动暂停，窗口最小化/失焦时全局休眠。

---

## 🚀 快速开始 · Quick Start

### 方式一：直接在浏览器预览交互演示（无需安装）
克隆仓库后，直接用浏览器打开 `preview/index.html`（也可一键部署到 **GitHub Pages** 作为在线展示页）：

```bash
git clone https://github.com/<your-username>/antigravity-obsidian-frost.git
cd antigravity-obsidian-frost
```

### 方式二：DevTools 控制台零修改实时体验（安全免打补丁）
仓库已预构建好 [`dist/obsidian-frost.bundle.js`](./dist/obsidian-frost.bundle.js)。如果你修改了 `src/` 源码，可重新打包（任选其一）：

```bash
# Node.js 环境
npm run build

# Windows 原生 PowerShell（无需安装 Node.js）
powershell -ExecutionPolicy Bypass -File scripts/build.ps1
```

打开客户端的开发者工具（DevTools Console），将 [`dist/obsidian-frost.bundle.js`](./dist/obsidian-frost.bundle.js) 的内容粘贴回车，即可在不改动任何本地客户端文件的前提下立刻加载整套皮肤。

### 方式三：一键注入客户端 & 一键无损还原
* **Windows 最简方式**：先完全关闭 Antigravity 客户端，然后直接双击仓库根目录下的 **`install.bat`** 即可自动备份并安装；想还原时双击 **`restore.bat`**。
* **命令行方式**（安装器会自动在修改前创建 `.obsidian-frost.bak` 原始备份，客户端更新后重新运行一次即可）：

```bash
# 构建并安装主题（自动备份原始文件）
npm run install-theme

# 查看当前安装状态
npm run status

# 一键无损还原为官方原版
npm run restore-theme
```

> 如果你的 Antigravity 安装在自定义路径，可手动指定 `resources` 目录：
> ```bash
> node scripts/patcher.mjs install --resources-dir "D:/Apps/Antigravity/resources"
> node scripts/patcher.mjs restore --resources-dir "D:/Apps/Antigravity/resources"
> ```

---

## ⌨️ 快捷键与实时调参面板 · Live Customization HUD

加载皮肤后，随时按下快捷键 **`Alt + Shift + F`**（或点击右下角半透明 `❄` 按钮）即可呼出微霜控制面板，所有配置自动持久化保存：

* **启用黑曜微霜皮肤**：一键开关对比原版与皮肤效果
* **冰沙绒霜浓度**：`40% – 160%` 实时无级调节
* **顶部积雪与落雪**：`0% – 150%` 实时调节积雪厚度与雪花密度
* **对话代码块结霜**：独立开关对话流中的代码块积雪/微霜效果
* **左侧项目栏联动**：独立开关左侧栏微霜与落雪效果
* **❄ 重播结霜蔓延**：随时重播全界面从边角生长结霜的动画

也可通过全局 JS API 控制：

```js
window.ObsidianFrost.replay();
window.ObsidianFrost.setConfig({
  frostIntensity: 1.1,
  snowIntensity: 0.9,
  codeBlockFrost: true,
  sidebarFrost: true,
});
```

---

## 📁 目录结构 · Project Structure

```text
antigravity-obsidian-frost/
├── src/
│   ├── obsidian-frost.css        # 纯黑双层胶囊、色彩变量与 HUD 面板样式
│   └── obsidian-frost.js         # 三层绒霜/积雪引擎、DOM 自动监听与零重绘优化
├── dist/
│   ├── obsidian-frost.css        # 构建产物：独立样式表
│   └── obsidian-frost.bundle.js  # 构建产物：CSS+JS 单文件自注入包
├── preview/
│   └── index.html                # 本地 & GitHub Pages 全客户端交互演示页
├── scripts/
│   ├── build.mjs                 # 零依赖 Node.js 打包脚本
│   ├── build.ps1                 # 零依赖 Windows PowerShell 打包脚本（免装 Node）
│   └── patcher.mjs               # 跨平台安全备份安装与一键还原工具
├── package.json
├── LICENSE
└── README.md
```

---

## 📄 License

Released under the [MIT License](./LICENSE).
