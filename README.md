# SOMNUS STUDIO · Final Exam Interactive Review Hub

面向电子工程（UESTC Glasgow College）多课程打造的交互式期末复习与仿真实验室网站，部署于 [https://hypnosomnus.github.io/](https://hypnosomnus.github.io/)。

## 当前内容进度

- **VLSI Design（已完成 · 全套内容 + 10 个交互仿真实验）**
  - **Part I · Digital CMOS (D1–D6)**：6 层掩膜与工艺、传输管与复合门 Sizing、欧拉路径与 Stick Diagram、MOSFET I–V / 栅电容 / 体效应、反相器 VTC 与噪声容限 / Elmore 延时、逻辑努力多级优化、CMOS 功耗缩降与 PIC 概览。
  - **Part II · Analog CMOS (A1–A4)**：小信号模型与跨导 $g_m$、六种单级放大器与 Cascode、电流镜与差分对电流转向/半电路法、密勒效应波特图与五大 Op-Amp 架构对比。
  - **助记与刷题工具**：考前公式墙（支持「背诵遮罩模式 Blur-to-Recall」）、26 张 3D 主动回忆记忆卡（支持键盘快捷键）、12 道期末真题与核心计算逐步精讲、`Ctrl+K` 全局中英文混搜、明暗主题切换与本地复习进度持久化。
- **Digital Image Processing (DIP)**：多课程框架已预留入口，后续可按 `src/data/<course>/` 结构直接扩展。
- **Information Security & Blockchain (IS)**：多课程框架已预留入口，后续可按同样模块结构直接扩展。

## 本地开发与构建

```bash
npm install
npm run dev       # 启动本地开发预览
npm run build     # TypeScript 类型检查 + Vite 生产构建
npm run preview   # 本地预览生产构建产物
```

## GitHub Pages 自动部署

仓库已内置 `.github/workflows/deploy.yml`：每次推送到 `main` 分支后自动构建并部署至 GitHub Pages。
请在 GitHub 仓库的 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。
