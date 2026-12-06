# SOMNUS STUDIO · Final Exam Interactive Review Hub

面向电子工程（UESTC Glasgow College）多课程打造的交互式期末复习与仿真实验室网站，部署于 [https://hypnosomnus.github.io/](https://hypnosomnus.github.io/)。

## 当前内容进度

- **VLSI Design（已完成 · 10 章 + 10 个交互仿真实验 + 26 闪卡 + 12 真题）**
  - **Part I · Digital CMOS (D1–D6)**：6 层掩膜与工艺、传输管与复合门 Sizing、欧拉路径与 Stick Diagram、MOSFET I–V / 栅电容 / 体效应、反相器 VTC 与噪声容限 / Elmore 延时、逻辑努力多级优化、CMOS 功耗缩降与 PIC 概览。
  - **Part II · Analog CMOS (A1–A4)**：小信号模型与跨导 $g_m$、六种单级放大器与 Cascode、电流镜与差分对电流转向/半电路法、密勒效应波特图与五大 Op-Amp 架构对比。
- **Digital Image Processing · DIP（已完成 · 8 章 + 8 个交互动画实验 + 24 闪卡 + 9 作业/真题精讲）**
  - **Part I · 视觉基础、空域增强与频域变换 (C1–C4)**：马赫带/同时对比度、RGB↔HSI/CMY 色彩空间、量化伪轮廓、4/8/m-邻接最短路径、位平面与直方图均衡/规定化、2D 卷积相关/中值/拉普拉斯锐化、2D DFT 共轭性质与 Ideal/Butterworth/Gaussian/同态频域滤波。
  - **Part II · 图像复原、形态学、压缩与分割 (C5–C8)**：逆谐波 $Q$ 法则与空域去噪、共轭陷波去周期噪、逆滤波 vs 维纳滤波、二值形态学腐蚀/膨胀/开闭/边界提取、香农熵/霍夫曼/算术/LZW 与 JPEG 8×8 DCT 量化、Canny 五步法/极坐标霍夫变换/Otsu 与区域分裂合并。
- **Information Security & Blockchain (IS)**：多课程框架已预留入口，后续按 `src/data/is/` + `src/labs/is/` 接入即可自动生效。

## 本地开发与构建

```bash
npm install
npm run dev       # 启动本地开发预览
npm run build     # TypeScript 类型检查 + Vite 生产构建
npm run preview   # 本地预览生产构建产物
```
