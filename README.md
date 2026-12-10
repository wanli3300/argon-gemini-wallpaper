# PROJECT ARGON // GEMINI — Unified Daylight / Nocturne Audio Edition

> **瑞士构成主义 · 纯 HTML5 Canvas 2D 代码渲染 · 60fps 实时 128-bin 立体声音频律动动态壁纸（支持 2560×1440 / 3440×1440 / 32:9 全幅自适应）**
>
> **Swiss Constructivist Pure-Canvas Interactive Wallpaper for Wallpaper Engine & Modern Browsers — Unified Sister Edition to [OPUS 5.5 // CLAUDE](https://github.com/wanli3300/opus-5-5-claude-wallpaper)**

[![Live Daylight Preview](https://img.shields.io/badge/Live%20Demo-Daylight%20Paper-00C2FF?style=for-the-badge)](https://wanli3300.github.io/argon-gemini-wallpaper/?demo=1)
[![Live Nocturne Preview](https://img.shields.io/badge/Live%20Demo-Nocturne%20Arc-FF45B5?style=for-the-badge)](https://wanli3300.github.io/argon-gemini-wallpaper/?theme=noc&demo=1)
[![Steam Workshop](https://img.shields.io/badge/Steam%20Workshop-3853672515-171A21?style=for-the-badge&logo=steam)](https://steamcommunity.com/sharedfiles/filedetails/?id=3853672515)
[![License CC BY-NC 4.0](https://img.shields.io/badge/License-CC%20BY--NC%204.0-4D43B8?style=for-the-badge)](LICENSE)

<p align="center">
  <img src="docs/preview_readme.gif" alt="PROJECT ARGON // GEMINI Animated Showcase" width="100%" />
</p>

---

## 致谢与原作声明 / Credits & Attribution

本仓库是对 **@高锰酸猫** 原作 **PROJECT ARGON** 的开源深度重构与姊妹篇统一升级版（遵循原项目 **CC BY-NC 4.0** 非商业署名协议）：

- **原作与风格体系 / Original Project**: **[@高锰酸猫](https://github.com/ricedebucat-glitch/h5-wallpapers)** · 原作演示 [BV1NhkzzCECh](https://www.bilibili.com/video/BV1NhkzzCECh/)
- **角色形象设计 / Character Concept**: **@ZipZipPipe**（Neon Gemini）
- **统一架构与重构制作 / Adaptation & Engine Unification**: **wanli3300 × Gemini 4 Neon (Antigravity)**
- **同系列姊妹作品 / Sister Edition**: **[OPUS 5.5 // CLAUDE — Concerto for Strings](https://github.com/wanli3300/opus-5-5-claude-wallpaper)**（[Steam 创意工坊 #3853321008](https://steamcommunity.com/sharedfiles/filedetails/?id=3853321008)）

---

## 画廊预览 / Gallery

| Daylight Paper（日间暖纸 · 实时律动） | Nocturne Arc（夜间深靛 · 实时律动） |
| :---: | :---: |
| ![Daylight Live](docs/daylight_live.jpg) | ![Nocturne Live](docs/nocturne_live.jpg) |

| 45° Semantic Inversion Sweep（可选双极扫幕） | 16:9 2K Full-Bleed Adaptive（2560×1440 无黑边） |
| :---: | :---: |
| ![Inversion Sweep](docs/inversion_sweep.jpg) | ![Adaptive 16:9](docs/adaptive_16x9.jpg) |

---

## 本次统一升级亮点 / What's Upgraded

与 [OPUS 5.5 // CLAUDE](https://github.com/wanli3300/opus-5-5-claude-wallpaper) 共享同一套现代化模块化引擎与 Wallpaper Engine 控制体系：

1. **全幅自适应排版（告别黑边）**：消除旧版 16:9 锁定带来的上下/左右黑边，自动适配 **2560×1440 (16:9 2K)**、**3440×1440 (21:9 带鱼屏)** 与 **32:9 超宽屏**，右侧靛蓝脊柱、左下 Swiss HUD 与 45° 构图刀锋随画幅动态对齐。
2. **日间暖纸 / 夜间深靛双主题（Daylight & Nocturne）**：
   - **Daylight Paper**：`#F4F1EC` 暖白美术纸底 + `#0F1426` 深墨 + `#00C2FF` 电弧青 + `#FF45B5` 霓虹洋红 + `#4D43B8` 钴靛，完整保留原作质感。
   - **Nocturne Arc**：`#0B0E1D` 深靛暗夜画布 + 发光青/洋红电弧与高对比白墨 HUD，深夜观感通透不刺眼。
3. **升级版 128-bin 立体声音频桥（与 OPUS 5.5 同源内核）**：
   - **WASAPI 静音底噪门限（0.0045）**：电脑未播放音乐时彻底拒绝假抽动，保持优雅静默待机。
   - **低音量自适应增益（AGC）**：电脑小音量听歌时依然律动饱满，自动映射焊枪冲击波、36 段峰值均衡器、L/R 利萨如图形、等离子波形示波器、右侧 L/R 双立体声能量柱与实时 `SPL dB` / `PEAK HZ` 遥测。
   - 支持 **64-bin 单声道回退** 与 `NaN/Infinity` 防护，以及浏览器内麦克风 / 桌面标签页音频捕获与内置 Demo 律动预览。
4. **可选 45° 语义双极扫幕（`inversion_sweep`，默认关闭）**：开启后每周期沿 45° 构图轴斜切日/夜双极光幕，且自动避让角色留白面部与护目镜，不划脸、无多余遮罩光晕。
5. **零外部依赖单文件交付**：完整拆分 `src/` 模块化源码 + `scripts/build.py` 打包脚本，编译为单个零外部 CDN 依赖的 `index.html`，离线即开即用。

---

## 在线预览 & 快捷键 / Live Preview & Shortcuts

无需安装即可在浏览器中直接体验：

- **Daylight Paper（日间律动）**: https://wanli3300.github.io/argon-gemini-wallpaper/?demo=1
- **Nocturne Arc（夜间律动）**: https://wanli3300.github.io/argon-gemini-wallpaper/?theme=noc&demo=1
- **45° 双极扫幕预览**: https://wanli3300.github.io/argon-gemini-wallpaper/?demo=1&sweep=1
- **底部电弧地平线频谱**: https://wanli3300.github.io/argon-gemini-wallpaper/?theme=noc&demo=1&horizon=1

| 快捷键 | 功能说明 |
| :---: | :--- |
| `T` | 切换日间暖纸（Daylight）/ 夜间深靛（Nocturne）主题 |
| `I` | 开关 45° 语义双极扫幕（默认关闭） |
| `M` | 开关前景负空间纸面切块 |
| `H` | 开关底部 74 段电弧地平线频谱（默认关闭） |
| `D` | 浏览器中切换内置周期 Demo 音频 |
| `Space` / 双击 | 手动触发一次高能电弧放电冲击波 |
| `P` | 暂停 / 恢复动画 |

---

## Wallpaper Engine 订阅与自定义属性

- **Steam 创意工坊一键订阅**：https://steamcommunity.com/sharedfiles/filedetails/?id=3853672515（`ID: 3853672515`）
- **本地加载**：下载本仓库，在 Wallpaper Engine 中选择 **打开壁纸 → 打开离线壁纸**，指向根目录的 `index.html` 或导入包含 `project.json` 的文件夹即可。

支持 9 项可视化属性实时调节：
`theme_mode`（主题） · `audio_sensitivity`（音频灵敏度） · `animation_speed`（动画速度） · `parallax_strength`（2.5D 鼠标视差） · `paper_grain`（画纸颗粒度） · `show_masks`（前景负空间遮罩） · `show_horizon_wave`（底部电弧频谱） · `inversion_sweep`（45° 双极扫幕） · `show_clock`（控制台时钟）

---

## 项目结构 & 本地构建 / Project Structure & Build

```text
argon-gemini-wallpaper/
├── index.html                   # 单文件零依赖成品（由 scripts/build.py 自动生成）
├── project.json                 # Wallpaper Engine 清单与 9 项自定义属性
├── preview.jpg                  # 壁纸静态封面（1720×720）
├── assets/
│   └── argon_gemini_cutout.png  # Neon Gemini 高清透明立绘（2304×1728）
├── src/
│   ├── template.html            # HTML 容器与响应式全幅样式
│   ├── palette.js               # 双主题色板、全幅布局、128-bin WASAPI 静音门限 + AGC 音频桥
│   ├── architecture.js          # 蓝图网格、96 段星盘、45° 构图光束、右侧靛蓝脊柱与 3D 光环
│   ├── plasma-fx.js             # 焊枪冲击波、电弧闪电、星辉粒子、前景切块、45° 刀锋与游标尺
│   ├── hud.js                   # 定制几何 GEMINI 字标、36 段 EQ、利萨如相位、等离子波形与实时遥测
│   ├── mask-choreography.js     # 可选 45° 语义双极扫幕（面容保护）
│   └── engine.js                # 60fps 主循环、Wallpaper Engine 属性监听与快捷键调度
├── scripts/
│   └── build.py                 # 零依赖单文件打包与 SHA-256 校验部署脚本
├── docs/                        # 画廊预览图与 README 动图
└── steam/
    └── WORKSHOP_SUBMISSION.md   # Steam 创意工坊 & B站投稿文案包
```

重新编译并部署到本地 Wallpaper Engine 项目目录：

```bash
python scripts/build.py
python scripts/build.py --deploy "D:\Steam\steamapps\common\wallpaper_engine\projects\myprojects\argon_gemini_3440"
```

---

## 许可协议 / License

本项目基于 **CC BY-NC 4.0（署名-非商业性使用 4.0 国际）** 开源，完整署名声明见 [LICENSE](LICENSE)。
演示视频配乐：《Helios》 by Scott Buckley（https://www.scottbuckley.com.au），基于 CC-BY 4.0 使用。
