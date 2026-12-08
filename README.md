# ❄️ Antigravity Obsidian Frost · 黑曜微霜 v2.0

> A pure-black (`#000000`) luxury winter skin for **Google Antigravity 2.x**, inspired by the client's winter *Seasonal Touches* composer — extending organic top snowdrifts, window-eaves frost, gossamer pine-needle filaments, powdery ice-stipple dust, and depth-of-field snowfall across the **top titlebar, left project sidebar, main conversation area, user bubbles, and code blocks**.
>
> 灵感源自 Google Antigravity 冬季限定的 *Seasonal Touches* 下雪微霜输入框，以**纯黑曜石基底 + 无侵入单层穿透画布**架构，将「顶部薄积雪 + 窗檐垂霜 + 细密冰沙粉尘 + 发丝级松针羽霜 + 景深落雪」延展至**全客户端四大区域**，并内置侧栏快捷分区调节面板。

![Version](https://img.shields.io/badge/Version-2.0.0-white.svg)
![License: MIT](https://img.shields.io/badge/License-MIT-9bc9ff.svg)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-121315.svg)
![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-121315.svg)

---

## ✨ 四大区域视觉设计 · 4 Cohesive Winter Zones

1. **最顶部窗口标题栏（Top Window Titlebar）**
   * 窗檐垂落松针羽霜与细密冰沙粉尘，菜单文字区自动减淡避让保证极高可读性，顶栏底边带有极细霜尘分割线。
2. **左侧项目栏（Left Project Sidebar · 支持独立调节）**
   * 侧栏顶部垂落檐霜 + 右侧分割缝冰沙绒霜 + 侧栏独立慢速落雪；
   * `+ New Conversation` 与当前激活对话胶囊自动附着微型薄积雪与边角绒霜；
   * 侧栏底部 `⚙ Settings` 旁内嵌 **`❄ 微霜调节`** 胶囊按钮，可独立拖动 **「侧栏檐霜与边缝霜」** 和 **「侧栏落雪密度」**。
3. **对话主区域（Main Conversation Area）**
   * 左右宽屏纯黑留白区自然蔓延窗框边缘绒霜，绝不遮挡正文阅读；
   * 从顶栏贯通飘落的**景深落雪**，支持三种模式自由切换：**景深微雪（两侧清晰 + 正文区自动减淡）** / **仅两侧留白飘雪** / **全局均匀飘雪**。
4. **对话胶囊家族（Code Blocks · User Bubbles · Composer）**
   * 自动识别对话流中的代码框（`<pre>`）、用户消息气泡与底部输入框，为其附着克制的顶部起伏薄积雪与边角冰沙绒霜。

---

## 🛡️ 工程亮点 · Architecture & Performance

* **零侵入单画布架构（Zero React DOM Mutation）**：不向客户端内部 React 组件插入子节点、不覆盖原版 `position`/`overflow` 布局，100% 保证所有点击、滚动、选字与弹窗丝滑响应。
* **0% 空闲重绘开销**：所有静态绒霜与积雪在 ~3.5 秒生长结晶完成后锁定为离屏高清位图，窗口隐藏/最小化时全局休眠。
* **纯原生零依赖 ASAR 安装器**：内置纯 Node.js 二进制 ASAR 补丁引擎（不依赖 `npx` 或任何第三方 npm 包，离线 `< 50ms` 完成），自动保存原版 `.bak` 备份并在客户端官方更新后智能刷新备份，支持一键字节级无损回退。

---

## 🚀 一键安装与一键回退 · Quick Install & Rollback

### Windows 傻瓜式双击安装（推荐）
1. **先完全关闭 Antigravity 客户端**（检查右下角托盘确保已退出）；
2. 双击根目录下的 **`install.bat`**，看到 `❄ 安装完成` 后重新打开 Antigravity 即可；
3. **一键无损回退**：关掉客户端，双击 **`restore.bat`** 即可 100% 字节级恢复官方原版；
4. **随时查看状态**：双击 **`status.bat`**。

### macOS / Linux / 命令行方式
```bash
# 构建并安装主题（自动备份原始 app.asar）
npm run install-theme

# 查看当前安装状态
npm run status

# 一键无损还原为官方原版
npm run restore-theme
```

> 若客户端安装在自定义目录，可手动指定路径：
> ```bash
> node scripts/patcher.mjs install --resources-dir "D:/Apps/Antigravity/resources"
> node scripts/patcher.mjs restore --resources-dir "D:/Apps/Antigravity/resources"
> ```

---

## ⌨️ 客户端内实时调参 · Live Customization Panel

装好打开 Antigravity 后，点击左侧栏底部 **`❄ 微霜调节`** 按钮，或随时按下快捷键 **`Alt + Shift + W`**，即可实时调节并自动保存：

* **启用黑曜微霜总开关**（无需卸载即可随时对比原版）
* **左侧项目栏独立滑块**：`侧栏檐霜与边缝霜 (0%–160%)`、`侧栏落雪密度 (0%–160%)`
* **顶栏 & 主区域滑块**：`顶栏窗檐垂霜`、`主区域两侧边缘霜`、`主区域落雪密度`、`主区落雪范围（景深/仅两侧/全局）`
* **局部开关**：`代码块与用户气泡积雪`、`输入框积雪与微霜`
* **❄ 重播结霜**：随时重播全界面从边角蔓延结霜的动画

---

## 📁 目录结构 · Project Structure

```text
antigravity-obsidian-frost/
├── install.bat                   # Windows 双击一键安装 / 更新
├── restore.bat                   # Windows 双击一键无损回退
├── status.bat                    # Windows 双击查看安装状态
├── src/
│   ├── obsidian-frost.css        # 单画布穿透层与侧栏调节面板样式
│   └── obsidian-frost.js         # 四区域离屏缓存绒霜/积雪引擎
├── dist/
│   ├── obsidian-frost.css        # 预构建独立样式表
│   └── obsidian-frost.bundle.js  # 预构建自注入单文件包
├── preview/
│   └── index.html                # 零依赖本地 & GitHub Pages 演示页
├── scripts/
│   ├── build.mjs                 # 零依赖 Node.js 打包脚本
│   ├── build.ps1                 # 零依赖 PowerShell 打包脚本
│   └── patcher.mjs               # 纯原生零依赖 ASAR 安全备份安装/还原器
├── package.json
├── LICENSE
└── README.md
```

---

## 📄 License

Released under the [MIT License](./LICENSE).
