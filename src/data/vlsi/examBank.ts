import { ExamAnalyticsData, ExamQuestion } from '../../types/course';

export const VLSI_EXAM_ANALYTICS: ExamAnalyticsData = {
  yearsCovered: ['2025', '2024', '2023', '2022', '2018'],
  formatSummary:
    '自 2022 年起连续 4 年锁定为 4 大题 × 25 分 = 100 分（2 小时）：Q1–Q2 为 Digital（50 分，Q1 为 5×5 分短题，Q2 必为复合 CMOS 门四连问），Q3–Q4 为 Analog（50 分，涵盖差分对、波特图/带宽、小信号模型、Cascode 与带隙基准）。',
  attachmentNote:
    '考卷附表仅提供 Digital 逻辑努力表 (g/p)、MOSFET I–V 方程，以及近年补充的 V_inv / R_n / R_p 公式；所有 Analog 公式（g_m、Cascode R_out、密勒定理、两级 -3 dB 带宽、Bandgap CTAT/PTAT）均不在附表上，必须熟背！',
  topics: [
    {
      id: 'tf-compound-q2',
      part: 'digital',
      topic: '复合 CMOS 门四连问（原理图 + 棒图 + Sizing + 8λ 面积）',
      years: ['2025', '2024', '2023', '2022', '2018'],
      avgMarks: '25 分',
      priority: 'A',
      keyPattern:
        '连续 5 届必考 Q2！固定套路：先布尔化简(2024) → 最小管数原理图[8] → 零断开欧拉路径棒图[7] → 对齐单位反相器(Wni=1, Wpi=2) Sizing[5] → 8λ 轨道面积估算[5]。',
      relatedChapterId: 'd2-stick-sizing',
    },
    {
      id: 'tf-logical-effort',
      part: 'digital',
      topic: 'Logical Effort 多级路径延时与最优级数',
      years: ['2025', '2024', '2023', '2022', '2018'],
      avgMarks: '5 分',
      priority: 'A',
      keyPattern:
        '5 届全勤！重点考 6-input AND 三种分解路径（2022 NAND3→NOR2、2024 NAND2→NOR3、2025 NAND3→INV→NAND2→INV），以及反相器链最佳级数 N*≈log₄F 与 FO4=5τ 换算(2023/2018)。',
      relatedChapterId: 'd5-logical-effort',
    },
    {
      id: 'tf-inverter-vtc',
      part: 'digital',
      topic: 'CMOS 反相器 V_th、β_n/β_p 尺寸比、对称性与 RC 延时',
      years: ['2025', '2024', '2023', '2022', '2018'],
      avgMarks: '5 分',
      priority: 'A',
      keyPattern:
        '5 届全勤！由给定 V_th 反推 β_n/β_p 与 W_p/W_n(2022/2023/2025)、判别能否完全对称(需 V_tn=|V_tp|)、峰值电流点在 V_in=V_th、最小反相器 R_n/R_p/t_LH/t_HL(2024)。',
      relatedChapterId: 'd4-inverter-vtc-rc',
    },
    {
      id: 'tf-pass-transistor',
      part: 'digital',
      topic: '传输管链阈值跌落 (NMOS / PMOS Pass Chain)',
      years: ['2025', '2024', '2023', '2018'],
      avgMarks: '5 分',
      priority: 'A',
      keyPattern:
        '4/5 届高频原题！两串联 NMOS（栅接 VDD）仅丢一次 V_tn(2023 & 2025 原题重现)；PMOS 输出接 NMOS 栅级联逐级传递(2024 Q1a)。',
      relatedChapterId: 'd1-fabrication-cmos',
    },
    {
      id: 'tf-diff-pair-sens',
      part: 'analog',
      topic: '差分放大器增益、小信号模型、PMOS 对偶与参数灵敏度',
      years: ['2025', '2024', '2023', '2022'],
      avgMarks: '15–25 分',
      priority: 'A',
      keyPattern:
        '2024 与 2025 连续两年核心大题！固定三问：加倍 W(×√2)、同加倍 W 与 I_SS(×2)、升温 T↑(μ∝T⁻¹·⁵ 导致增益下降)；另考 PMOS 差分重构(2025)及交叉漏阻 R₁/2(2022)。',
      relatedChapterId: 'a3-mirrors-diffpair',
    },
    {
      id: 'tf-bode-2stage',
      part: 'analog',
      topic: '波特图、Bode 法则、两级共源 -3 dB/-6 dB 带宽与稳定性',
      years: ['2025', '2024', '2023', '2022'],
      avgMarks: '8–25 分',
      priority: 'A',
      keyPattern:
        '2025 Q4 整道 25 分压轴！务必死记两级同极点共源级：ω_-6dB = ω_p，ω_-3dB = √(√2-1)ω_p ≈ 0.644ω_p；以及 ω_GX / ω_PX 交越频率与相位裕度判断(2024/2025)。',
      relatedChapterId: 'a4-freq-opamp',
    },
    {
      id: 'tf-small-signal-rev',
      part: 'analog',
      topic: 'MOS 直流偏置与小信号模型互推（原理图 ↔ 小信号）',
      years: ['2025', '2024', '2023', '2022'],
      avgMarks: '6–12 分',
      priority: 'A',
      keyPattern:
        '互补推挽 CMOS 共源放大器在 2023 Q3b（给图画小信号）与 2024 Q3a（给小信号反推原理图）双向互考！外加完整高频含电容小信号模型(2022)。',
      relatedChapterId: 'a1-analog-mos-small-signal',
    },
    {
      id: 'tf-layout-reverse',
      part: 'digital',
      topic: '棒图反推逻辑 / 剖面图 / 4 输入 NAND 尺寸与 g',
      years: ['2024', '2023', '2022', '2018'],
      avgMarks: '5 分',
      priority: 'A',
      keyPattern:
        '从棒图反推门电路（2023 NAND2 + X–X\' 剖面图；2022 OAI31 + 面积）以及 4-input NAND 尺寸(Wn=4,Wp=2)与逻辑努力 g=2（2018 & 2024 原题重现）。',
      relatedChapterId: 'd2-stick-sizing',
    },
    {
      id: 'tf-clm-cascode',
      part: 'analog',
      topic: 'CLM 沟道长度调制、端口阻抗与 Telescopic Cascode 缩放',
      years: ['2024', '2023', '2022'],
      avgMarks: '10–20 分',
      priority: 'A',
      keyPattern:
        'CLM 原理与三大缓解法(2024)、端口阻抗与 CS 增益-带宽权衡(2024)、Telescopic 替换真实 PMOS Cascode 负载(2023)、偏置电流减半使 Cascode 增益翻倍(2022)。',
      relatedChapterId: 'a2-single-stage-amps',
    },
    {
      id: 'tf-power-activity',
      part: 'digital',
      topic: 'CMOS 活动因子 α、动态功耗与静态漏电占比',
      years: ['2025', '2024', '2018'],
      avgMarks: '5 分',
      priority: 'A',
      keyPattern:
        '2024 考 NOR2(α=0.1875, 99.12%)，2025 考 XOR2(α=0.25, 99.34%)，套路完全一致：α=p₀p₁ → P_dyn=αCV²f → P_stat=I_q V_DD → 求百分比。',
      relatedChapterId: 'd6-power-pic',
    },
    {
      id: 'tf-body-elmore-ft',
      part: 'digital',
      topic: '体效应 / 串联双管工作区 / NOR2 Elmore / f_T 证明',
      years: ['2025', '2023', '2022'],
      avgMarks: '5 分',
      priority: 'B',
      keyPattern:
        'Q1 轮换压轴小题：2025 考 NOR2 含 C_x 最坏上升时间 79.2 ps；2023 考体效应；2022 考双串 NMOS(下线性上饱和)及 f_T = 3μ/(4πL²)V_ov 推导。',
      relatedChapterId: 'd3-mosfet-nonideal',
    },
    {
      id: 'tf-bandgap-miller',
      part: 'analog',
      topic: '带隙基准 (CTAT+PTAT) / 密勒定理 / 精密电容匹配版图',
      years: ['2024', '2023', '2022', '2018'],
      avgMarks: '5–15 分',
      priority: 'B',
      keyPattern:
        'Bandgap Reference 在 2023 Q4d 与 2024 Q4c 连续原题重现！密勒定理考共源倍增(2022)与源随器自举降容(2018)；精密电容比例匹配考单位阵+共质心+Dummy(2018)。',
      relatedChapterId: 'a4-freq-opamp',
    },
  ],
};

export const VLSI_EXAM_QUESTIONS: ExamQuestion[] = [
  // ===================== 2025-12 FULL PAPER (100 MARKS) =====================
  {
    id: 'eq-2025-q1',
    courseId: 'vlsi',
    source: '2025-12 真题 Q1 (a)–(e)',
    year: '2025',
    marks: 25,
    alsoAppeared: ['2023 Q1(a)/(e)', 'Review p26/p32'],
    part: 'digital',
    topic: 'Digital Short Problems (Pass / LE / Power / Elmore / V_th)',
    priority: 'A',
    title: '【2025 真题 Q1 全解】传输管链、6 输入 AND 路径、XOR 功耗、NOR2 Elmore 与反相器 V_th',
    prompt:
      '(a) 两串联 NMOS 传输管（两栅均接 $V_{DD}=2.5\\text{ V}, V_{tn}=0.5\\text{ V}$，忽略体效应），求 $V_{in}=0, 1.1, 2.2\\text{ V}$ 时的 $V_x, V_{out}$ [5]；(b) 6 输入 AND 路径 `NAND3 → INV → NAND2 → INV`，推导延时表达式并求 $H=20$ 时的延时 [5]；(c) 2 输入 XOR 门求 $\\alpha$、$C=12\\text{ fF}, f=100\\text{ MHz}, V_{DD}=2\\text{ V}$ 动态功耗，及 $I_q=4\\text{ nA}$ 时动态占比 [5]；(d) 2 输入 NOR 门 $R_n=1\\text{ k}\\Omega, R_p=2\\text{ k}\\Omega, C_{out}=8\\text{ fF}, C_x=2\\text{ fF}$，求最坏上升时间 $t_r$ [5]；(e) CMOS 反相器 $V_{tn}=0.6\\text{ V}, V_{tp}=-0.82\\text{ V}, \\mu_n=2.2\\mu_p, V_{DD}=3.0\\text{ V}$，求令 $V_{th}=1.3\\text{ V}$ 的 $\\beta_n/\\beta_p$ 与 $W_p/W_n$ [5]。',
    hint: '5 道 5 分小题全为课上 Review / 往年真题高频经典！特别注意 (a) 两栅均接 VDD 只损失一次 V_tn；(b) 是 4 级路径 N=4；(d) 上升时间系数是 2.2 而非 ln(2)！',
    steps: [
      {
        title: '(a) 双串联 NMOS 传输管 [5 分]',
        detail:
          '第一级 NMOS 栅接 $V_{DD}=2.5\\text{ V}$，上限为 $V_{DD}-V_{tn}=2.0\\text{ V}$，故 $V_x = \\min(V_{in}, 2.0\\text{ V})$。第二级 NMOS 栅同样接 $V_{DD}=2.5\\text{ V}$（而非接 $V_x$！），因此上限仍是 $2.0\\text{ V}$，**不会再损失第二个 $V_{tn}$**！',
        latex: '(i)\\; 0\\text{ V},\\; 0\\text{ V}; \\qquad (ii)\\; 1.1\\text{ V},\\; 1.1\\text{ V}; \\qquad (iii)\\; 2.0\\text{ V},\\; 2.0\\text{ V}',
      },
      {
        title: '(b) 6-input AND 路径 NAND3 → INV → NAND2 → INV [5 分]',
        detail:
          '该路径共 $N = 4$ 级，无分支 ($B=1$)。查附表得各门逻辑努力与寄生延时：NAND3 $(5/3, 3)$、INV $(1, 1)$、NAND2 $(4/3, 2)$、INV $(1, 1)$。',
        latex:
          'G = \\frac{5}{3}\\cdot 1\\cdot \\frac{4}{3}\\cdot 1 = \\frac{20}{9}, \\quad P = 3+1+2+1 = 7, \\quad D = 4\\left(\\frac{20}{9}H\\right)^{1/4} + 7 \\xrightarrow{H=20} 4(44.44)^{1/4} + 7 = 17.33\\tau',
      },
      {
        title: '(c) 2 输入 CMOS XOR 功耗与占比 [5 分]',
        detail:
          '2 输入 XOR 真值表有 2 个 0 和 2 个 1，故 $p_0 = p_1 = 0.5$，活动因子 $\\alpha = p_0 p_1 = 0.25$。动态功耗 $P_{\\text{dyn}} = \\alpha C V_{DD}^2 f = 1.2\\,\\mu\\text{W} = 1200\\text{ nW}$，静态功耗 $P_{\\text{stat}} = I_q V_{DD} = 4\\text{ nA}\\times 2\\text{ V} = 8\\text{ nW}$。',
        latex:
          'P_{\\text{dyn}} = 0.25\\times 12\\text{ fF}\\times 2^2\\times 100\\text{ MHz} = 1.2\\,\\mu\\text{W}, \\qquad \\text{Share} = \\frac{1200}{1200+8} = 99.34\\%',
      },
      {
        title: '(d) 2 输入 NOR 门含内部节点 C_x 的最坏上升时间 [5 分]',
        detail:
          '画出 NOR2 电路：PUN 为两颗 PMOS 串联（中间节点标出对地电容 $C_x$），PDN 为两颗 NMOS 并联，输出端标出 $C_{out}$。最坏充电时两串联 PMOS 同时导通，由 Elmore 延时乘 $2.2$：',
        latex: 't_r = 2.2\\left(2 R_p C_{out} + R_p C_x\\right) = 2.2\\,(2\\times 2\\times 8 + 2\\times 2) = 2.2\\times 36 = 79.2\\text{ ps}',
      },
      {
        title: '(e) 反相器 V_th = 1.3 V 反求 β_n/β_p 与 W_p/W_n [5 分]',
        detail:
          '代入翻转阈值公式反解 $\\sqrt{\\beta_n/\\beta_p}$，再结合 $\\beta_n/\\beta_p = \\frac{\\mu_n}{\\mu_p}\\frac{W_n}{W_p}$（默认 $L_n=L_p$）求 $W_p/W_n$：',
        latex:
          '\\frac{\\beta_n}{\\beta_p} = \\left(\\frac{V_{DD}-|V_{tp}|-V_{th}}{V_{th}-V_{tn}}\\right)^2 = \\left(\\frac{3.0-0.82-1.3}{1.3-0.6}\\right)^2 = \\left(\\frac{0.88}{0.70}\\right)^2 = 1.580, \\qquad \\frac{W_p}{W_n} = \\frac{\\mu_n/\\mu_p}{\\beta_n/\\beta_p} = \\frac{2.2}{1.580} = 1.392',
      },
    ],
    finalAnswer: '(a) 0/0, 1.1/1.1, 2.0/2.0 V；(b) D = 17.33 τ；(c) α=0.25, 1.2 μW, 99.34%；(d) t_r = 79.2 ps；(e) β_n/β_p = 1.580, W_p/W_n = 1.392',
    relatedChapterId: 'd5-logical-effort',
    relatedLabId: 'logical-effort',
  },
  {
    id: 'eq-2025-q2',
    courseId: 'vlsi',
    source: '2025-12 真题 Q2',
    year: '2025',
    marks: 25,
    part: 'digital',
    topic: 'Compound CMOS Gate 4-Part Design',
    priority: 'A',
    title: '【2025 真题 Q2 压轴】5 输入复合 CMOS 门 Y = ¬(A(B+C) + DE) 四连问全解',
    prompt:
      '针对 5 输入静态 CMOS 逻辑门 $Y = \\overline{A(B+C) + DE}$：(a) 画出最少晶体管数的 CMOS 原理图 [8]；(b) 画出含合并扩散区与衬底/阱连接的 Stick Diagram [7]；(c) 按单位反相器 $W_{ni}=1, W_{pi}=2$ 对每颗管子进行 Sizing [5]；(d) 假设轨道间距 $8\\lambda$，估算版图面积 [5]。',
    promptLatex: 'Y = \\overline{A(B+C) + DE}',
    hint: '5 输入门最少 10 颗晶体管！通过交换串联次序，零断开公共欧拉路径 `B → C → A → D → E` 可以让 PUN 和 PDN 均只有 0 个扩散断开！',
    steps: [
      {
        title: '(a) 最小管数静态 CMOS 原理图（10 颗管子）[8 分]',
        detail:
          '按括号直接构建 **PDN (5 NMOS)**：`[nA − (nB ∥ nC)] ∥ (nD − nE)`；严格对偶构建 **PUN (5 PMOS)**：`[pA ∥ (pB − pC)] − (pD ∥ pE)`。记得标注 VDD、GND、Y 及 5 个输入端口。',
      },
      {
        title: '(b) 零断开共享欧拉路径与 Stick Diagram [7 分]',
        detail:
          '选用完美零断开欧拉序列 **`B → C → A → D → E`**（可在交互仿真 `EulerStickLab` 中逐步播放验证！）：\n• **PUN (p+ 连续条)**：`[0:X]−(pB)−[1:p1]−(pC)−[2:VDD]−(pA)−[3:X]−(pD)−[4:OUT]−(pE)−[5:X]`，仅需一条金属桥连通 `0–3–5`（内部公共节点 X），2 接 VDD，4 接 OUT；\n• **PDN (n+ 连续条)**：`[0:m]−(nB)−[1:OUT]−(nC)−[2:m]−(nA)−[3:GND]−(nD)−[4:k]−(nE)−[5:OUT]`，仅需一条金属桥连通 `0–2`（内部节点 m），3 接 GND，1、5 接 OUT。记得标出 n-well（接 VDD）与 p-substrate（接 GND）衬底接触！',
      },
      {
        title: '(c) 对齐单位反相器 (W_ni=1, W_pi=2) 的 Sizing [5 分]',
        detail:
          '• **PDN (NMOS)**：左支路 `nA − (nB ∥ nC)` 最坏 2 管串联，右支路 `nD − nE` 也是 2 管串联，故 **全部 5 颗 NMOS 宽度均取 `2`**（每路 $1/2+1/2=1$）。\n• **PUN (PMOS)**：上半 `[pA ∥ (pB − pC)]` 与下半 `(pD ∥ pE)` 串联，最坏导通链为 `pB − pC − pD`（**3 颗 PMOS 串联**）。\n  - **方案一（最省总宽度，考场首选）**：令最坏 3 串链均分电阻 → `pB = pC = pD = pE = 3×2 = 6`；再看 `pA − pD` 路径：$\\frac{2}{W_{pA}} + \\frac{2}{6} \\le 1 \\Rightarrow W_{pA} \\ge 3$（取 `pA = 3` 或保守取 `4`）。\n  - **方案二（上下块 50/50 均分）**：`pD = pE = 4`、`pA = 4`、`pB = pC = 8`（验证 $2/8+2/8+2/4 = 1$）。两种均完全正确！',
      },
      {
        title: '(d) 轨道面积估算（pitch = 8λ）[5 分]',
        detail:
          '水平方向：5 根多晶硅栅极 + 1 侧边接触余量 = **6 tracks** ($6\\times 8\\lambda = 48\\lambda$)；垂直方向：VDD、p+ 扩散、2 条中间金属走线 (OUT/桥)、n+ 扩散、GND = **6 tracks** ($48\\lambda$)：',
        latex: '\\text{Area} = (6\\times 8\\lambda)\\times(6\\times 8\\lambda) = 48\\lambda \\times 48\\lambda = 2304\\,\\lambda^2',
      },
    ],
    finalAnswer: '10 管；零断开欧拉序 B→C→A→D→E；PDN 全为 2，PUN 为 pB=pC=pD=pE=6, pA=3(或4)；面积 6×6 tracks = 2304 λ²',
    relatedChapterId: 'd2-stick-sizing',
    relatedLabId: 'euler-stick',
  },
  {
    id: 'eq-2025-q3',
    courseId: 'vlsi',
    source: '2025-12 真题 Q3',
    year: '2025',
    marks: 25,
    alsoAppeared: ['2024 Q3(c)'],
    part: 'analog',
    topic: 'Differential Pair Gain, Sensitivity & PMOS Dual',
    priority: 'A',
    title: '【2025 真题 Q3 模拟大题】NMOS 差分放大器增益、三项设计改动灵敏度 (2W / 2I_SS / T↑) 与 PMOS 重构',
    prompt:
      '如图 Q3 为电阻负载 $R_d$、尾电流源 $M_3$（提供 $I_{SS}$）偏置的 NMOS 差分放大器（忽略 CLM）：(a)(i) 推导交流差模电压增益表达式 [4]；(a)(ii) 分别分析以下三项设计改动对跨导 $g_m$ 与总增益的影响：`a.` 将 $M_1, M_2$ 宽度 $W$ 加倍 [4]；`b.` 同时将 $W$ 与尾电流 $I_{SS}$ 加倍 [4]；`c.` 升高工作温度 $T$ 而保持 $R_d$ 恒定 [4]；(b) 画出该差分放大器的等效小信号模型 [5]；(c) 用 PMOS 完整重构该电路 [4]。',
    hint: '平衡态每管电流 $I_D = I_{SS}/2$，因此 $g_m = \\sqrt{\\mu_n C_{ox}(W/L) I_{SS}}$！牢记迁移率随温度升高而显著下降（$\\mu_n \\propto T^{-3/2}$）！',
    steps: [
      {
        title: '(a)(i) 交流差模电压增益推导 [4 分]',
        detail:
          '平衡态下尾电流均分，$I_{D1} = I_{D2} = I_{SS}/2$。利用差模半电路（公共尾节点为交流虚地）：',
        latex:
          'g_m = \\sqrt{2\\mu_n C_{ox}\\frac{W}{L}\\cdot\\frac{I_{SS}}{2}} = \\sqrt{\\mu_n C_{ox}\\frac{W}{L} I_{SS}}, \\qquad A_{v,\\text{diff}} = \\frac{v_{out1}-v_{out2}}{v_{in1}-v_{in2}} = -g_m R_d = -\\sqrt{\\mu_n C_{ox}\\frac{W}{L} I_{SS}}\\,R_d',
      },
      {
        title: '(a)(ii) 三项设计改动对 g_m 与总增益的影响 [12 分]',
        detail:
          '• **a. 仅将 $M_1, M_2$ 宽度 $W$ 加倍（$I_{SS}$ 恒定）**：由 $g_m \\propto \\sqrt{W}$，$g_m$ 增大为原来的 **$\\sqrt{2}$ 倍**（约 $+41.4\\%$），总增益 $|A_v|$ 也增大为 **$\\sqrt{2}$ 倍**（同时 $V_{ov}$ 缩小为 $1/\\sqrt{2}$，输入线性转向范围变窄）。\n• **b. 同时将 $W$ 与 $I_{SS}$ 加倍**：由 $g_m \\propto \\sqrt{W \\cdot I_{SS}}$，$g_m$ 变为原来的 $\\sqrt{2\\times 2} = \\mathbf{2}$ **倍**，只要 $M_1, M_2$ 仍保持饱和，总增益 $|A_v|$ **翻倍 ($2\\times$)**（注意：$I_{SS}$ 翻倍会使 $R_d$ 上直流压降 $\\frac{I_{SS}}{2}R_d$ 翻倍，输出电压裕度缩小，功耗翻倍）。\n• **c. 升高工作温度 $T$（$R_d$ 恒定）**：在硅 MOSFET 中，晶格散射增强导致载流子迁移率随温度升高显著下降（$\\mu_n(T) \\propto T^{-3/2}$）。在 $I_{SS}$ 固定下，$g_m = \\sqrt{\\mu_n C_{ox}(W/L) I_{SS}}$ **减小**，因此总电压增益 $|A_v| = g_m R_d$ **下降**！',
      },
      {
        title: '(b) 等效小信号模型 [5 分]',
        detail:
          '将直流电源 $V_{DD}$ 和偏置 $V_b$ 置为交流地：左半管 $M_1$（$v_{gs1}$ 控制电流源 $g_{m1}v_{gs1}$，漏极接 $R_d$ 至地）与右半管 $M_2$（$g_{m2}v_{gs2}$，漏极接 $R_d$ 至地）的源极汇合于公共节点 $P$，经尾电流源输出电阻 $r_{o3}$ 接地（理想尾电流源时开路，纯差模下 $P$ 点等效虚地；若计及 CLM 则并联 $r_{o1}, r_{o2}$）。',
      },
      {
        title: '(c) 用 PMOS 完整重构电路 [4 分]',
        detail:
          '将整体拓扑上下翻转：顶部 $V_{DD}$ 接 **PMOS 尾电流源 $M_3$**（栅接偏置 $V_b$，源接 $V_{DD}$）→ 漏极汇接两颗 **PMOS 差分输入管 $M_1, M_2$** 的源极 → $M_1, M_2$ 的漏极作为 $V_{out1}, V_{out2}$ 分别经负载电阻 $R_d$ 接地 (GND)。差模增益大小仍为 $g_{mp} R_d$！',
      },
    ],
    finalAnswer: 'A_v = -√(μ_n C_ox (W/L) I_SS)·R_d；改动影响：2W → ×√2，2W+2I_SS → ×2，T↑ → μ↓ 致 |A_v|↓',
    relatedChapterId: 'a3-mirrors-diffpair',
    relatedLabId: 'diff-pair',
  },
  {
    id: 'eq-2025-q4',
    courseId: 'vlsi',
    source: '2025-12 真题 Q4',
    year: '2025',
    marks: 25,
    part: 'analog',
    topic: '2-Stage CS Bode Plot, -3 dB/-6 dB BW & Stability',
    priority: 'A',
    title: '【2025 真题 Q4 压轴】两级级联共源放大器波特图、-3 dB vs -6 dB 带宽、器件反算与稳定性判断',
    prompt:
      '两级完全相同的电阻负载共源放大器直接级联（$M_1$ 漏极 $V_x$ 接 $R_d, C_L$ 驱动 $M_2$ 栅极，$M_2$ 漏极 $V_{out}$ 接 $R_d, C_L$，忽略 CLM 与其他寄生电容）：(i) 写 $s$ 域传递函数 $V_{out}/V_{in}(s)$ [3]；(ii) 代入 $s=j\\omega$ 写幅频 $|H(j\\omega)|$ 与相频 $\\angle H(j\\omega)$ [5]；(iii) 画波特图并分别写出 **$-6\\text{ dB}$ 带宽**与 **$-3\\text{ dB}$ 带宽**公式 [8]；(iv) 设计总直流增益 $= 16$、$f_{-3\\text{dB}} = 1\\text{ GHz}$，已知 $I_D = 1\\text{ mA}, C_L = 50\\text{ fF}, \\mu_n C_{ox} = 100\\,\\mu\\text{A/V}^2$，求 $R_d$ 与 $W/L$ [4]；(v) 求增益交越频率 $\\omega_{GX}$、相位交越频率 $\\omega_{PX}$ 并判断稳定性（提示 $10^{0.6}=3.98$）[5]。',
    promptLatex: 'H(s) = \\frac{V_{out}(s)}{V_{in}(s)} = \\left(\\frac{-g_m R_d}{1 + s R_d C_L}\\right)^2',
    hint: '致命易错点：两级相同极点在 $\\omega_p = 1/(R_d C_L)$ 处每级各掉 $-3\\text{ dB}$，总计掉了 **$-6\\text{ dB}$**！因此真正的总 $-3\\text{ dB}$ 带宽缩窄为 $\\omega_{-3\\text{dB}} = \\sqrt{\\sqrt{2}-1}\\,\\omega_p \\approx 0.6436\\,\\omega_p$！',
    steps: [
      {
        title: '(i)–(ii) s 域传递函数、幅频与相频特性 [8 分]',
        detail:
          '每级单极点传递函数为 $\\frac{-g_m R_d}{1+s R_d C_L}$，两级级联负号相乘变正（低频同相 $0^\\circ$！），极点重数为 2，位于 $\\omega_p = 1/(R_d C_L)$：',
        latex:
          'H(s) = \\frac{g_m^2 R_d^2}{(1 + s R_d C_L)^2}, \\qquad |H(j\\omega)| = \\frac{g_m^2 R_d^2}{1 + (\\omega R_d C_L)^2}, \\qquad \\angle H(j\\omega) = -2\\arctan(\\omega R_d C_L)',
      },
      {
        title: '(iii) 波特图与 -6 dB vs -3 dB 带宽精确公式 [8 分]',
        detail:
          '• **幅频图**：$\\omega < \\omega_p$ 平坦保持 $20\\log_{10}(g_m^2 R_d^2)$；过 $\\omega_p$ 后因双重极点以 **$-40\\text{ dB/dec}$** 滚降。\n• **相频图**：低频从 $0^\\circ$ 起步，在 $0.1\\omega_p \\to 10\\omega_p$ 间以 $-90^\\circ/\\text{dec}$ 下降（$\\omega_p$ 处为 $-90^\\circ$），高频渐近 $-180^\\circ$。\n• **$-6\\text{ dB}$ 带宽**：令 $|H| = A_0 / 2 \\implies 1 + (\\omega/\\omega_p)^2 = 2 \\implies \\omega_{-6\\text{dB}} = \\omega_p = \\frac{1}{R_d C_L}$。\n• **$-3\\text{ dB}$ 带宽**：令 $|H| = A_0 / \\sqrt{2} \\implies 1 + (\\omega/\\omega_p)^2 = \\sqrt{2}$：',
        latex:
          '\\omega_{-6\\text{dB}} = \\omega_p = \\frac{1}{R_d C_L}, \\qquad \\omega_{-3\\text{dB}} = \\sqrt{\\sqrt{2}-1}\\,\\omega_p \\approx 0.6436\\,\\omega_p = \\frac{0.6436}{R_d C_L}',
      },
      {
        title: '(iv) 按指标反算 R_d 与 W/L [4 分]',
        detail:
          '总直流增益 $A_0 = (g_m R_d)^2 = 16 \\Rightarrow g_m R_d = 4$。先由 $f_{-3\\text{dB}} = 1\\text{ GHz}$ 反推单级极点 $f_p$，再求 $R_d$、$g_m$ 与 $W/L$：',
        latex:
          'f_p = \\frac{1\\text{ GHz}}{0.6436} = 1.554\\text{ GHz} \\implies R_d = \\frac{1}{2\\pi f_p C_L} = \\frac{1}{2\\pi(1.554\\times 10^9)(50\\times 10^{-15})} = 2.049\\text{ k}\\Omega',
      },
      {
        title: '(iv) 续：求解跨导 g_m 与晶体管宽长比 W/L',
        detail:
          '利用 $g_m = 4 / R_d$ 与 $g_m = \\sqrt{2\\mu_n C_{ox}(W/L) I_D}$：',
        latex:
          'g_m = \\frac{4}{2.049\\text{ k}\\Omega} = 1.952\\text{ mS} \\implies \\frac{W}{L} = \\frac{g_m^2}{2\\mu_n C_{ox} I_D} = \\frac{(1.952\\times 10^{-3})^2}{2(100\\times 10^{-6})(1\\times 10^{-3})} = 19.06 \\approx 19.1',
      },
      {
        title: '(v) 增益交越 f_GX、相位交越 f_PX 与稳定性评估 [5 分]',
        detail:
          '• **增益交越频率** ($|H|=1$，即 $0\\text{ dB}$)：精确解 $1+(f_{GX}/f_p)^2 = 16 \\Rightarrow f_{GX} = \\sqrt{15}f_p = 3.873 f_p \\approx 6.02\\text{ GHz}$；按波特图渐近线（$20\\log_{10}16 \\approx 24\\text{ dB}$ 以 $-40\\text{ dB/dec}$ 跌到 $0\\text{ dB}$ 需 $24/40 = 0.6$ 个十倍频程，利用题干提示 $10^{0.6}=3.98$）：$f_{GX,\\text{asymp}} = 3.98 f_p \\approx 6.18\\text{ GHz}$。\n• **相位交越频率** ($\\angle H = -180^\\circ$)：两极点系统相位仅在 $\\omega \\to \\infty$ 时渐近达到 $-180^\\circ$，故 $f_{PX} = \\infty$（$f_{GX} < f_{PX}$）。\n• **稳定性结论**：相位裕度 $\\text{PM} = 180^\\circ - 2\\arctan(\\sqrt{15}) \\approx 28.9^\\circ > 0^\\circ$（渐近估算 $\\approx 28.2^\\circ$），**理论上闭环稳定**，但相位裕度远低于工程推荐的 $60^\\circ$，单位增益负反馈下会出现严重振铃/过冲，工程上需频率补偿！',
        latex:
          'f_{GX} = \\sqrt{15} f_p \\approx 6.02\\text{ GHz} \\;(\\text{Bode 渐近 } 3.98 f_p \\approx 6.18\\text{ GHz}), \\quad f_{PX} \\to \\infty, \\quad \\text{PM} \\approx 28.9^\\circ > 0',
      },
    ],
    finalAnswer: 'ω_-6dB = ω_p，ω_-3dB = 0.6436ω_p；R_d = 2.05 kΩ，W/L = 19.1；f_GX ≈ 6.02 GHz (渐近 6.18 GHz)，f_PX = ∞，PM ≈ 28.9°（理论稳定但裕度偏低）',
    relatedChapterId: 'a4-freq-opamp',
    relatedLabId: 'frequency-opamp',
  },

  // ===================== 2024-12 FULL PAPER (100 MARKS) =====================
  {
    id: 'eq-2024-q1',
    courseId: 'vlsi',
    source: '2024-12 真题 Q1 (a)–(e)',
    year: '2024',
    marks: 25,
    alsoAppeared: ['2018 Q1(d)', 'Review Q1-8 / p23'],
    part: 'digital',
    topic: 'Pass Chain, LE, NOR2 Power, NAND4 Sizing & Min Inverter',
    priority: 'A',
    title: '【2024 真题 Q1 全解】PMOS→NMOS 级联、NAND2→NOR3 路径、NOR2 功耗、NAND4 与最小反相器',
    prompt:
      '(a) 栅接地 PMOS ($V_{i1}$) 输出 $V_{g2}$ 接第二级 NMOS 栅（输入 $V_{i2}$），$V_{DD}=2.5\\text{ V}, V_{tn}=|V_{tp}|=0.5\\text{ V}$，求 $(V_{i1}, V_{i2}) = (0,0), (2,2), (2.5,2.5), (0,1)\\text{ V}$ 时的 $V_{g2}, V_o$ [5]；(b) 6 输入 AND 路径 `NAND2 → NOR3` 推导延时并求 $H=5$ 值 [5]；(c) 2 输入 **NOR** 门求 $\\alpha$、动态功耗 ($12\\text{ fF}, 100\\text{ MHz}, 2\\text{ V}$) 与 $I_q=4\\text{ nA}$ 时动态占比 [5]；(d) 4 输入 NAND 门按单位反相器 Sizing 并求逻辑努力 $g$ [5]；(e) 最小反相器 $\\beta_n=0.2, \\beta_p=0.1\\text{ mA/V}^2, V_{tn}=|V_{tp}|=0.6\\text{ V}, V_{DD}=3.3\\text{ V}, C_{par}=9\\text{ fF}, C_L=25\\text{ fF}$，求 $V_{th}, R_n, R_p, t_{LH}, t_{HL}$ [5]。',
    hint: '注意 (a) 第 4 组 $(0, 1)\\text{ V}$ 中 $V_{g2}=0.5\\text{ V}$，而第二级 NMOS 栅压刚好等于阈值 $0.5\\text{ V}$，传 $V_{i2}=1\\text{ V}$ 只能传到 $V_{g2}-V_{tn} = 0\\text{ V}$！',
    steps: [
      {
        title: '(a) PMOS 驱动 NMOS 栅级联（4 组电压）[5 分]',
        detail:
          '先算 $V_{g2} = \\max(V_{i1}, 0 + |V_{tp}|) = \\max(V_{i1}, 0.5\\text{ V})$，再算 $V_o = \\min(V_{i2}, V_{g2} - V_{tn})$：\n• (i) $(0, 0)$ → $V_{g2}=0.5\\text{ V},\\; V_o = \\min(0, 0) = 0\\text{ V}$；\n• (ii) $(2, 2)$ → $V_{g2}=2.0\\text{ V},\\; V_o = \\min(2, 1.5) = 1.5\\text{ V}$；\n• (iii) $(2.5, 2.5)$ → $V_{g2}=2.5\\text{ V},\\; V_o = \\min(2.5, 2.0) = 2.0\\text{ V}$；\n• (iv) $(0, 1)$ → $V_{g2}=0.5\\text{ V},\\; V_o = \\min(1, 0.5-0.5) = 0\\text{ V}$（NMOS 栅压仅 $0.5\\text{ V}$，无法把输出充过 $0\\text{ V}$！）。',
      },
      {
        title: '(b) 6-input AND 路径 NAND2 → NOR3 (H=5) [5 分]',
        detail:
          '$N=2$ 级（三颗 NAND2 并行喂入一颗 NOR3，单条路径无分支 $B=1$）。查表 NAND2 $(4/3, 2)$，NOR3 $(7/3, 3)$：',
        latex:
          'G = \\frac{4}{3}\\cdot\\frac{7}{3} = \\frac{28}{9}, \\quad P = 2+3=5, \\quad D = 2\\sqrt{\\frac{28}{9}H} + 5 \\xrightarrow{H=5} 2\\sqrt{15.56} + 5 = 12.89\\tau',
      },
      {
        title: '(c) 2 输入 CMOS NOR 门活动因子与功耗占比 [5 分]',
        detail:
          'NOR2 真值表仅 $(0,0)$ 输出 1，故 $p_1 = 0.25, p_0 = 0.75$，活动因子 $\\alpha = 0.75\\times 0.25 = 0.1875$！',
        latex:
          'P_{\\text{dyn}} = 0.1875\\times 12\\text{ fF}\\times 2^2\\times 100\\text{ MHz} = 900\\text{ nW} = 0.9\\,\\mu\\text{W}, \\quad \\text{Share} = \\frac{900}{900+8} = 99.12\\%',
      },
      {
        title: '(d) 4 输入 NAND 门 Sizing 与逻辑努力 [5 分]',
        detail:
          '单位反相器 $W_n=1, W_p=2$（总输入电容 $=3$）。4-input NAND 的 PDN 为 4 NMOS 串联故每管 $W_n = 4$，PUN 为 4 PMOS 并联故每管 $W_p = 2$；单输入栅宽 $= 4 + 2 = 6$：',
        latex: 'g_{\\text{NAND4}} = \\frac{4 + 2}{1 + 2} = \\frac{6}{3} = 2',
      },
      {
        title: '(e) 最小反相器 V_th、有效电阻与传播延时 [5 分]',
        detail:
          '与 Review p23–24 数值完全一致！总电容 $C_{out}=9+25=34\\text{ fF}$，传播延时系数 $\\ln 2 \\approx 0.693$：',
        latex:
          'V_{th}=1.47\\text{ V}, \\quad R_n=1.85\\text{ k}\\Omega, \\; R_p=3.70\\text{ k}\\Omega, \\quad t_{LH}=87.3\\text{ ps}, \\; t_{HL}=43.6\\text{ ps}',
      },
    ],
    finalAnswer: '(a) (0.5,0), (2,1.5), (2.5,2), (0.5,0) V；(b) 12.89 τ；(c) α=0.1875, 0.9 μW, 99.12%；(d) Wn=4, Wp=2, g=2；(e) 1.47V, 1.85/3.70kΩ, 87.3/43.6ps',
    relatedChapterId: 'd4-inverter-vtc-rc',
    relatedLabId: 'pass-and-gate',
  },
  {
    id: 'eq-2024-q2',
    courseId: 'vlsi',
    source: '2024-12 真题 Q2',
    year: '2024',
    marks: 25,
    alsoAppeared: ['2023 Q2 (AOI31)', 'Review p19'],
    part: 'digital',
    topic: 'Boolean Simplification + AOI31 4-Part Design',
    priority: 'A',
    title: '【2024 真题 Q2 压轴】先布尔化简再设计的 AOI31：F = ¬((X+YZ)(W+X))',
    prompt:
      '已知函数 $F = \\overline{(X + YZ)\\cdot(W + X)}$：先证明 $F = \\overline{X + WYZ}$，再完成 4 输入静态 CMOS 门四连问：(a) 最小管数原理图 [8]；(b) 零断开 Stick Diagram [7]；(c) 对齐单位反相器 ($W_{ni}=1, W_{pi}=2$) 的 Sizing [5]；(d) $8\\lambda$ 轨道面积估算 [5]。',
    promptLatex: 'F = \\overline{(X + YZ)(W + X)} = \\overline{X + WYZ}',
    hint: '切勿直接按未化简式画 10 颗管子！分配律吸收掉 $X$ 后仅剩 4 输入 AOI31（8 颗管子），与 **2023 Q2** $Z = \\overline{ABC + D}$ 结构完全同构！',
    steps: [
      {
        title: '第一步：布尔代数吸收律化简',
        detail: '展开括号并提取公因式 $X$（利用 $1 + W + YZ = 1$）：',
        latex: '(X + YZ)(W + X) = XW + X + WYZ + XYZ = X(1 + W + YZ) + WYZ = X + WYZ \\implies F = \\overline{X + WYZ}',
      },
      {
        title: '(a) 8 管静态 CMOS AOI31 原理图 [8 分]',
        detail:
          '**PDN (4 NMOS)**：`nX ∥ (nW − nY − nZ)`；**PUN (4 PMOS)**：`pX − (pW ∥ pY ∥ pZ)`。共 8 颗管子（2023 Q2 中 $Z=\\overline{ABC+D}$ 只需把 $W,Y,Z,X$ 换为 $A,B,C,D$！）。',
      },
      {
        title: '(b) 零断开欧拉路径 W → Y → Z → X 与棒图 [7 分]',
        detail:
          '• **PDN (0 金属桥！)**：`[0:OUT]−(nW)−[1:n1]−(nY)−[2:n2]−(nZ)−[3:GND]−(nX)−[4:OUT]`；\n• **PUN (仅 1 条金属桥 `1–3` 连内部节点 M)**：`[0:VDD]−(pW)−[1:M]−(pY)−[2:VDD]−(pZ)−[3:M]−(pX)−[4:OUT]`。\n可在 `EulerStickLab` 切换到 **`2023/2024 Q2: AOI31`** 预设动态查看！',
      },
      {
        title: '(c)–(d) Sizing 与 8λ 轨道面积估算 [10 分]',
        detail:
          '• **PDN**：`nX = 1`（单管支路），`nW = nY = nZ = 3`（3 管串联）；\n• **PUN**：`pX` 与 `(pW ∥ pY ∥ pZ)` 串联，最坏 2 PMOS 串联，故 **4 颗 PMOS 均取 `4`** ($2\\times 2$)。\n• **面积**：水平 5 tracks × 垂直 6 tracks × $(8\\lambda)^2 = 1920\\,\\lambda^2$。',
        latex: 'W_{nX}=1,\\; W_{nW}=W_{nY}=W_{nZ}=3; \\quad W_{pX}=W_{pW}=W_{pY}=W_{pZ}=4; \\quad \\text{Area} = 5\\times 6\\times 64\\lambda^2 = 1920\\,\\lambda^2',
      },
    ],
    finalAnswer: '化简为 AOI31 (8 管)；欧拉序 W→Y→Z→X；PDN(X=1, W/Y/Z=3)，PUN(全4)；面积 1920 λ²',
    relatedChapterId: 'd2-stick-sizing',
    relatedLabId: 'euler-stick',
  },
  {
    id: 'eq-2024-q3',
    courseId: 'vlsi',
    source: '2024-12 真题 Q3',
    year: '2024',
    marks: 25,
    alsoAppeared: ['2023 Q3(b)', '2025 Q3(a)(ii)'],
    part: 'analog',
    topic: 'Small-Signal Reverse Engineering, Bode Crossover & Diff Pair',
    priority: 'A',
    title: '【2024 真题 Q3 模拟大题】由小信号反推互补共源电路、H(s)=10/[s(s+10)] 波特稳定性与差分对灵敏度',
    prompt:
      '(a) 根据给定小信号电路图（$V_{in}$ 同时驱动 $M_1$ 的 $g_{m1}v_1, r_{o1}$ 和 $M_2$ 的 $g_{m2}v_2, r_{o2}$ 并联接至 $V_{out}$）反推原始 MOSFET 电路原理图 [6]；(b) 对 $H(s) = \\frac{10}{s(s+10)}$ 画波特图，定义并标出增益交越频率 $\\omega_{GX}$ 与相位交越频率 $\\omega_{PX}$，阐述它们如何影响系统稳定性 [8]；(c) 分析差分放大器在 `a.` 加倍 $W$、`b.` 同加倍 $W$ 与 $I_{SS}$、`c.` 升温 $T$ 时的 $g_m$ 与增益变化 [11]。',
    promptLatex: 'H(s) = \\frac{10}{s(s+10)} = \\frac{1}{s\\left(1 + \\frac{s}{10}\\right)}',
    hint: '(a) 正是 2023 Q3(b) 互补推挽 CMOS 反相器放大器的逆题！两管栅极并接 $V_{in}$、漏极并接 $V_{out}$、源极分别接 GND 与 $V_{DD}$！(b) 注意分母有原点积分极点 $1/s$，起始斜率就是 $-20\\text{ dB/dec}$、起始相位 $-90^\\circ$！',
    steps: [
      {
        title: '(a) 小信号模型反推 MOSFET 原理图 [6 分]',
        detail:
          '观察小信号图中两管栅极均接 $V_{in}$、两管源极均接交流地、两管漏极与输出电阻 $r_{o1}, r_{o2}$ 均汇于 $V_{out}$，且两跨导同向叠加电流！这正是 **CMOS 反相器型互补推挽共源放大器 (Complementary Push-Pull CS Stage / Active-Load Inverter Amp)**：下管 NMOS $M_1$（源接 GND）与上管 PMOS $M_2$（源接 $V_{DD}$），两管栅极相连输入 $V_{in}$（加直流偏置），两管漏极相连输出 $V_{out}$！',
        latex: 'A_v = -(g_{m1} + g_{m2})(r_{o1} \\parallel r_{o2})',
      },
      {
        title: '(b)(i) H(s) = 10/[s(s+10)] 波特图与 ω_GX, ω_PX [4 分]',
        detail:
          '改写为标准形式 $H(j\\omega) = \\frac{1}{j\\omega(1 + j\\omega/10)}$：\n• **幅频**：$\\omega=1\\text{ rad/s}$ 处渐近线穿过 $0\\text{ dB}$（斜率 $-20\\text{ dB/dec}$）；过极点 $\\omega_p=10\\text{ rad/s}$ 后变为 $-40\\text{ dB/dec}$。精确 $|H(j\\omega_{GX})|=1 \\implies \\omega_{GX}\\sqrt{1+(\\omega_{GX}/10)^2}=1 \\implies \\omega_{GX} \\approx 0.995\\text{ rad/s} \\approx 1\\text{ rad/s}$。\n• **相频**：$\\angle H(j\\omega) = -90^\\circ - \\arctan(\\omega/10)$，从 $-90^\\circ$ 单调降至 $-180^\\circ$（在 $\\omega=10$ 处为 $-135^\\circ$），故相位交越频率 $\\omega_{PX} \\to \\infty$！',
        latex: '\\omega_{GX} \\approx 1\\text{ rad/s}, \\qquad \\omega_{PX} \\to \\infty, \\qquad \\text{PM} = 180^\\circ - 90^\\circ - \\arctan(0.1) \\approx 84.3^\\circ',
      },
      {
        title: '(b)(ii) ω_GX 与 ω_PX 如何决定稳定性 [4 分]',
        detail:
          '• **增益交越 $\\omega_{GX}$**（$|H|=0\\text{ dB}$ 处）决定 **相位裕度 $\\text{PM} = 180^\\circ + \\angle H(j\\omega_{GX})$**；\n• **相位交越 $\\omega_{PX}$**（$\\angle H=-180^\\circ$ 处）决定 **增益裕度 $\\text{GM} = -20\\log_{10}|H(j\\omega_{PX})|$**。\n• **巴克豪森稳定判据**：负反馈稳定要求 **$\\omega_{GX} < \\omega_{PX}$**（即 $\\text{PM} > 0, \\text{GM} > 0$，工程上常要求 $\\text{PM} \\ge 60^\\circ$ 以避免振铃）；若 $\\omega_{GX} \\ge \\omega_{PX}$ 则负反馈在环路增益 $\\ge 1$ 时翻转为正反馈，引发自激振荡！',
      },
      {
        title: '(c) 差分对三项设计改动灵敏度 [11 分]',
        detail:
          '与 **2025 Q3(a)(ii)** 完全同题！（注：2024 卷面 Fig Q3(b) 图注虽笔误称 PMOS 但画的是 NMOS 符号，两种沟道结论完全一致：）\n① 加倍 $W$ → $g_m \\propto \\sqrt{W}$ 增为 **$\\sqrt{2}\\times$**，$|A_v|$ 增为 **$\\sqrt{2}\\times$**；\n② 同加倍 $W$ 与 $I_{SS}$ → $g_m \\propto \\sqrt{W I_{SS}}$ **翻倍 ($2\\times$)**，$|A_v|$ **翻倍 ($2\\times$)**（饱和前提下）；\n③ 升高温度 $T$ → 迁移率 $\\mu \\propto T^{-3/2}$ 下降 → $g_m$ 与总增益 $|A_v|$ 均**下降**！',
      },
    ],
    finalAnswer: '(a) CMOS 推挽反相器放大器 A_v = -(g_m1+g_m2)(r_o1∥r_o2)；(b) ω_GX≈1 rad/s, ω_PX=∞, PM≈84.3° 非常稳定；(c) ×√2, ×2, 下降',
    relatedChapterId: 'a4-freq-opamp',
    relatedLabId: 'frequency-opamp',
  },
  {
    id: 'eq-2024-q4',
    courseId: 'vlsi',
    source: '2024-12 真题 Q4',
    year: '2024',
    marks: 25,
    alsoAppeared: ['2023 Q4(d)'],
    part: 'analog',
    topic: 'CLM, Port Impedance & Bandgap Voltage Reference',
    priority: 'A',
    title: '【2024 真题 Q4 模拟论述】沟道长度调制 (CLM)、端口阻抗与共源 R_out、带隙基准电压源 (CTAT+PTAT)',
    prompt:
      '(a) 解释沟道长度调制 (CLM) 概念、其对 MOS I–V 特性的影响及缓解技术 [10]；(b) 什么是 MOS 端口阻抗？为何在放大器设计中至关重要？写出求共源级输出阻抗 $R_{out}$ 的步骤并讨论其对增益与带宽的影响 [10]；(c) 阐述带隙基准电压源如何结合 CTAT 与 PTAT 实现温度无关的基准电压 [5]。',
    hint: '三大模拟必考概念问答题！每问一定要配公式与物理机理——写全 `1 + λV_DS`、`r_O ≈ 1/(λI_D)`、`A_v = -G_m R_out`、`ω_p = 1/(R_out C_L)` 和 `V_REF = V_BE + K V_T ln(n) ≈ 1.2 V`！',
    steps: [
      {
        title: '(a) 沟道长度调制 (CLM) 与三大缓解策略 [10 分]',
        detail:
          '• **物理概念**：饱和区中当 $V_{DS}$ 超过 $V_{GS}-V_{TH}$ 后，漏端夹断点向源端移动，有效沟道长度缩短为 $L_{\\text{eff}} = L - \\Delta L$，导致漏电流 $I_D$ 不再完全平坦而是随 $V_{DS}$ 线性微增。\n• **I–V 影响**：平方律多出因子 $(1 + \\lambda V_{DS})$（其中 $\\lambda \\propto 1/L$），使小信号输出电阻不再为无穷大，而是有限值 $r_O = (\\partial I_D/\\partial V_{DS})^{-1} \\approx \\frac{1}{\\lambda I_D}$，限制单级放大器本征增益上限并引起电流镜复制误差。\n• **缓解技术**：① **增大沟道长度 $L$**（$\\lambda \\propto 1/L$，最直接但增大寄生电容）；② **Cascode（共源共栅）结构**（上管屏蔽下管漏压变化，将 $R_{out}$ 提升至 $\\sim g_m r_O^2$）；③ **Gain-Boosting（增益自举）** 与降低偏置电流 $I_D$。',
        latex: 'I_D = \\frac{1}{2}\\mu_n C_{ox}\\frac{W}{L}(V_{GS}-V_{TH})^2(1 + \\lambda V_{DS}), \\qquad r_O \\approx \\frac{1}{\\lambda I_D}',
      },
      {
        title: '(b) 端口阻抗、共源级 R_out 求解步骤与增益-带宽权衡 [10 分]',
        detail:
          '• **定义与意义**：端口阻抗（$R_{in}, R_{out}$）是小信号激励电压与流入端口电流之比（$V_X / I_X$）。电压放大器要求 **高 $R_{in}$**（避免衰减前级信号源，即无负载效应）和 **适配的 $R_{out}$**（既要高以获高电压增益，又要足够低以驱动重负载，必要时加源随器缓冲）。\n• **CS 输出阻抗求解步骤**：① 将独立输入源置零（$v_{in}=0$ 交流接地），直流电源接地；② 在输出端口施加测试电压源 $V_X$，测量流入电流 $I_X$；③ 因 $v_{gs}=0 \\Rightarrow g_m v_{gs}=0$，直接求得 $R_{out} = V_X / I_X = R_D \\parallel r_O$。\n• **对增益与带宽的根本权衡**：增大 $R_{out}$ 可按 $A_v = -g_m R_{out}$ 线性提高直流增益，但同时将输出主极点 $\\omega_p = \\frac{1}{R_{out} C_L}$ 按反比拉低，缩小 $-3\\text{ dB}$ 带宽（但增益带宽积 $\\text{GBW} = |A_v|\\omega_p = g_m / C_L$ 保持不变！）。',
        latex: 'R_{out,\\text{CS}} = R_D \\parallel r_O, \\qquad |A_v| = g_m R_{out}, \\qquad \\omega_p = \\frac{1}{R_{out} C_L}',
      },
      {
        title: '(c) 带隙基准电压源 (Bandgap Voltage Reference: CTAT + PTAT) [5 分]',
        detail:
          '模拟/混合信号芯片需要不随温度、电源与工艺漂移的恒定参考电压。核心思想是将**负温度系数 (CTAT)** 与**正温度系数 (PTAT)** 电压加权求和以抵消温漂：\n• **CTAT 分量**：正向偏置二极管 / 双极型晶体管基射结电压 $V_{BE}$ 具有负温度系数（约 **$-1.5$ 至 $-2\\text{ mV/K}$**）；\n• **PTAT 分量**：两个工作在不同电流密度比 $n$ 下的晶体管基射结压差 $\\Delta V_{BE} = V_T \\ln n = \\frac{kT}{q}\\ln n$ 具有正温度系数（$+\\frac{k}{q}\\ln n$，其中 $\\frac{k}{q} \\approx +0.086\\text{ mV/K}$）；\n• **零温漂合成**：选定比例系数 $K$（常由电阻比设定，使 $K \\frac{k}{q}\\ln n \\approx +2\\text{ mV/K}$）相加，得到与硅带隙能量对应的恒定电压 **$V_{REF} \\approx 1.20\\text{–}1.25\\text{ V}$**！',
        latex: 'V_{REF} = V_{BE} + K\\,\\Delta V_{BE} = V_{BE} + K\\frac{kT}{q}\\ln n \\approx 1.2\\text{ V}, \\qquad \\left.\\frac{\\partial V_{REF}}{\\partial T}\\right|_{T_0} = 0',
      },
    ],
    finalAnswer: 'CLM: r_O≈1/(λI_D)，缓解靠增 L / Cascode / Gain-Boost；CS R_out=R_D∥r_O 权衡增益与带宽；Bandgap: V_REF = V_BE + K·V_T·ln(n) ≈ 1.2 V',
    relatedChapterId: 'a4-freq-opamp',
    relatedLabId: 'analog-amplifier',
  },

  // ===================== 2023-12 DISTINCT QUESTIONS =====================
  {
    id: 'eq-2023-q1',
    courseId: 'vlsi',
    source: '2023-12 真题 Q1 (b)–(e)',
    year: '2023',
    marks: 20,
    alsoAppeared: ['2025 Q1(a)/(e)'],
    part: 'digital',
    topic: 'Inverter Chain FO4, Stick-to-Cross-Section, Body Effect & Symmetry',
    priority: 'A',
    title: '【2023 真题 Q1 精选】输出 Pad 反相器链 FO4 优化、NAND2 棒图剖面、体效应与反相器对称性陷阱',
    prompt:
      '(b) 输出 Pad 反相器链首级 $C_{in}=20\\text{ fF}$ 驱动片外负载 $10\\text{ pF}$，求最优级数及最小延时（FO4 单位）[5]；(c) 读图 Q1(c) 棒图写逻辑函数并画 X–X\' 剖面图 [5]；(d) 什么是体效应及其对 $V_t$ 的影响 [5]；(e) CMOS 反相器 $\\mu_n C_{ox}=100, \\mu_p C_{ox}=220\\,\\mu\\text{A/V}^2$（2023 卷面原值！），$V_{T0,n}=0.6\\text{ V}, V_{T0,p}=-0.82\\text{ V}, V_{DD}=3.0\\text{ V}$，判能否完全对称并求 $V_{th}=1.3\\text{ V}$ 时的 $\\beta_n/\\beta_p$ 与 $W_p/W_n$ [5]。',
    hint: '(b) $H = 10\\text{ pF} / 20\\text{ fF} = 500$，试算 $N=4$ 与 $N=5$ 精确对比！(e) 2023 原卷把 $\\mu_n C_{ox}=100, \\mu_p C_{ox}=220$ 写反了，务必按卷面给定值代入计算！',
    steps: [
      {
        title: '(b) 输出 Pad 反相器链最佳级数与 FO4 延时 [5 分]',
        detail:
          '全反相器链 $G=1, B=1$，路径努力 $F = H = \\frac{10\\times 10^{-12}}{20\\times 10^{-15}} = 500$。按 $N^* \\approx \\log_4(500) = 4.48$，比较 $N=4$ 与 $N=5$（$1\\text{ FO4} = 5\\tau$）：',
        latex:
          'N=5: D = 5(500^{1/5}) + 5 = 22.33\\tau = 4.47\\text{ FO4} \\;(\\text{绝对最小}); \\qquad N=4: D = 4(500^{1/4}) + 4 = 22.91\\tau = 4.58\\text{ FO4} \\;(\\text{若需同相})',
      },
      {
        title: '(c) 棒图反推逻辑与 X–X\' 剖面图 [5 分]',
        detail:
          '• **逻辑函数**：图 Q1(c) 上方两根垂直 p+ 扩散分别经栅 A、B 并联在 VDD 与 Y 之间（PUN = `pA ∥ pB`）；下方左列 n+ 扩散依次被栅 A、B 串联在 Y 与 GND 之间（PDN = `nA − nB`），故为 **2 输入 NAND 门：$Y = \\overline{A\\cdot B}$**！\n• **X–X\' 纵剖面（自上而下 / 自左向右）**：`p-substrate` 底部铺开 → 左侧刻出 **`n-well`**（内含 `p+`(接 VDD) − 栅极 `A` − `p+`(接 Y)）→ 场氧 (FOX) 隔离 → 右侧 `p-substrate` 内含 `n+`(接 Y) − 栅极 `A` − 共享中间 `n+` − 栅极 `B` − `n+`(接 GND)。',
      },
      {
        title: '(d) 体效应 (Body Effect) 定义与公式 [5 分]',
        detail:
          '当源极与衬底（体端）之间存在反偏压 $V_{sb} > 0$（nMOS）时，衬底耗尽层变宽、耗尽电荷增加，需更高栅压才能形成反型沟道，导致阈值电压 $V_t$ 升高：',
        latex: 'V_t = V_{t0} + \\gamma\\left(\\sqrt{\\phi_s + V_{sb}} - \\sqrt{\\phi_s}\\right)',
      },
      {
        title: '(e) 完全对称性判别与 2023 原卷数值陷阱 [5 分]',
        detail:
          '• (i) **不能完全对称**！因为 $V_{T0,n} = 0.6\\text{ V} \\ne |V_{T0,p}| = 0.82\\text{ V}$（即使调 $\\beta$ 令 $V_{th}=V_{DD}/2$，高低噪声容限与截止转折点仍不对称）。\n• (ii) $\\beta_n / \\beta_p = (0.88 / 0.70)^2 = 1.580$。\n• (iii) 按 2023 原卷给定 $\\mu_n C_{ox}=100, \\mu_p C_{ox}=220$ 代入得 $W_p/W_n = \\frac{100/220}{1.580} = 0.288$（注：2025 卷已修正为 $\\mu_n=2.2\\mu_p \\Rightarrow W_p/W_n = 1.392$，考场务必忠实于卷面给定值！）。',
        latex: '\\frac{\\beta_n}{\\beta_p} = 1.580, \\qquad \\left.\\frac{W_p}{W_n}\\right|_{2023\\text{原数}} = \\frac{100/220}{1.580} = 0.288',
      },
    ],
    finalAnswer: '(b) N=5 时 4.47 FO4（N=4 时 4.58 FO4）；(c) Y = ¬(AB)；(d) V_sb>0 使 V_t 增大；(e) 不能对称，β_n/β_p=1.580，按 2023 原数 W_p/W_n=0.288',
    relatedChapterId: 'd3-mosfet-nonideal',
    relatedLabId: 'mosfet-physics',
  },
  {
    id: 'eq-2023-q3',
    courseId: 'vlsi',
    source: '2023-12 真题 Q3 (a)–(e)',
    year: '2023',
    marks: 25,
    alsoAppeared: ['2024 Q3(a)'],
    part: 'analog',
    topic: 'MOS Biasing, Push-Pull Small-Signal & Current Mirrors',
    priority: 'A',
    title: '【2023 真题 Q3 模拟大题】1 mA 电流源偏置、麦克风推挽小信号模型、Cascode 理想电流源与 50 μA 镜像',
    prompt:
      '(a) 饱和区 NMOS $W=5\\,\\mu\\text{m}, L=0.5\\,\\mu\\text{m}, V_T=0.5\\text{ V}, \\mu_n C_{ox}=100\\,\\mu\\text{A/V}^2$，设计 $I_D=1\\text{ mA}$ 电流源，求 $V_{GS}$、饱和 $V_{DS}$ 范围并画小信号模型 [8]；(b) 画图 Q3(b)（麦克风+$V_0$ 共驱动互补 $M_1, M_2$ 栅极、供电 $V_1$）的小信号模型 [4]；(c) 基于基本共源级设计更平坦的近似理想电流源对抗 CLM [5]；(d) 为何模拟电路常偏好自偏置共源级 [4]；(e) 从 $50\\,\\mu\\text{A}$ 基准电流源 $I_{REF}$ 精确复制一路电流源 [4]。',
    hint: '(a) 先算 $W/L = 10$，代入 $I_D = \\frac{1}{2}\\mu_n C_{ox}(W/L)(V_{GS}-V_T)^2$！(b) 直流源 $V_0, V_1$ 全部交流接地，因此 $M_1, M_2$ 小信号完全并联！',
    steps: [
      {
        title: '(a) 1 mA 饱和 NMOS 偏置计算与小信号模型 [8 分]',
        detail:
          '已知 $W/L = 5/0.5 = 10$，$I_D = 1000\\,\\mu\\text{A}$（忽略 $\\lambda$）：',
        latex:
          '1000 = \\frac{1}{2}(100)(10)(V_{GS}-0.5)^2 \\implies (V_{GS}-0.5)^2 = 2 \\implies V_{GS} = 0.5 + \\sqrt{2} \\approx 1.914\\text{ V}, \\qquad V_{DS} \\ge V_{GS}-V_T = 1.414\\text{ V}',
      },
      {
        title: '(b) 麦克风驱动互补推挽级小信号模型 [4 分]',
        detail:
          '直流电压源 $V_0$ 与 $V_1$ 在交流小信号下短路接地，麦克风等效为交流信号源 $v_{in}$ 同时驱动 $M_1$（NMOS，源接地）与 $M_2$（PMOS，源接 $V_1$ 即交流地）的栅极。两管漏极相连，故受控电流源与输出电阻并联叠加：总电流源 $(g_{m1}+g_{m2})v_{in}$ 与 $r_{O1}\\parallel r_{O2}$ 并联！',
      },
      {
        title: '(c)–(e) Cascode 电流源、自偏置优势与 50 μA 电流镜 [13 分]',
        detail:
          '• **(c) 抗 CLM 理想电流源**：在基本 CS 电流源 $M_1$ 上方堆叠共栅管 $M_2$（栅接恒定偏置 $V_b$）构成 **Cascode 电流源**，将输出电阻从 $r_{O1}$ 抬升至 $[1+(g_{m2}+g_{mb2})r_{O2}]r_{O1}+r_{O2} \\approx g_{m2}r_{O2}r_{O1}$，极大拉平 $I_D$–$V_{DS}$ 曲线！\n• **(d) 自偏置 (Self-Biased) 优势**：无需高精度外部偏置电压，自动随工艺/电压/温度 (PVT) 跟踪维持饱和偏置，显著提高电源抑制比并节省芯片面积与引脚。\n• **(e) 50 μA 精确复制**：搭建 **基本 NMOS 电流镜**（$I_{REF}=50\\,\\mu\\text{A}$ 注入漏栅短接的 $M_1$，共栅共源镜像到完全同尺寸 $(W/L)_2=(W/L)_1$ 的 $M_2$；为消除 CLM 导致的 $V_{DS}$ 失配误差，进阶可采用 Cascode 电流镜）。',
      },
    ],
    finalAnswer: '(a) V_GS = 1.914 V, V_DS ≥ 1.414 V；(b) (g_m1+g_m2)v_in 并联 r_O1∥r_O2；(c) Cascode 电流源；(e) 等宽长比电流镜',
    relatedChapterId: 'a3-mirrors-diffpair',
    relatedLabId: 'analog-amplifier',
  },
  {
    id: 'eq-2023-q4',
    courseId: 'vlsi',
    source: '2023-12 真题 Q4 (a)–(e)',
    year: '2023',
    marks: 25,
    alsoAppeared: ['2024 Q4(c)', '2022 Q3(c)/Q4(b)'],
    part: 'analog',
    topic: 'Telescopic Cascode, Gain Factors, Bandgap & Bode Rule',
    priority: 'A',
    title: '【2023 真题 Q4 模拟大题】理想负载差分对→套筒式 Cascode 升级、增益因素、带隙基准与 Bode 法则',
    prompt:
      '(a) 理想电流源负载的差分对计及 CLM ($r_O$)：(i) 写出电压增益 [4]；(ii) 什么电路配置能通过提高输出阻抗来提升增益？画图说明 [4]；(b) 如何用真实电流源替换理想源构造简化 Telescopic Cascode 放大器 [6]；(c) 列出影响 CMOS 放大器增益的因素 [2]；(d) 解释 Bandgap 基准源如何利用 CTAT 与 PTAT [5]；(e) 结合示意图说明 Bode 法则 [4]。',
    hint: '本题串起了 2022/2023/2024 三年的高频核心考点：差分对增益 $-g_m r_O$ → 插共栅管变套筒式 Cascode → 换真实 PMOS Cascode 负载！',
    steps: [
      {
        title: '(a) 理想负载差分对增益与 Cascode 提增益方案 [8 分]',
        detail:
          '• (i) 理想电流源负载内阻为 $\\infty$，故输出阻抗仅由输入管自身 $r_O$ 决定，差模增益为 **$A_v = -g_m r_O$**。\n• (ii) 采用 **Cascode（套筒式共源共栅差分对）**：在输入管 $M_1, M_2$ 漏极上方串联共栅管 $M_3, M_4$（栅接偏压 $V_b$），将下拉输出阻抗从 $r_{O1}$ 跃升至 $\\approx (g_{m3}+g_{mb3})r_{O3}r_{O1}$，增益跃升至 $\\sim -(g_m r_O)^2$ 量级！',
        latex: 'A_{v,\\text{basic}} = -g_m r_O \\;\\longrightarrow\\; A_{v,\\text{cascode}} \\approx -g_{m1}\\,(g_{m3}+g_{mb3})r_{O3}r_{O1}',
      },
      {
        title: '(b) 含真实 PMOS Cascode 负载的简化 Telescopic Cascode [6 分]',
        detail:
          '若直接用单管 PMOS 做真实负载，其内阻仅 $r_{Op}$ 会把总 $R_{out}$ 拉回 $r_{Op}$！因此必须将上方理想电流源替换为 **双管堆叠的 PMOS Cascode 电流源**（$M_5, M_6$ 与 $M_7, M_8$，栅接 $V_{b2}, V_{b3}$），下方接 NMOS 尾电流源 $M_{SS}$，使上下看去阻抗量级匹配：',
        latex: 'R_{out} \\approx (g_{m3}r_{O3}r_{O1}) \\parallel (g_{m5}r_{O5}r_{O7}), \\qquad A_v = -g_{m1} R_{out}',
      },
      {
        title: '(c)–(e) 增益因素、Bandgap 与 Bode 法则 [11 分]',
        detail:
          '• **(c) 增益影响因素**：跨导 $g_m$（取决于 $\\mu C_{ox}, W/L, I_D, T$）、输出阻抗 $R_{out}$（取决于负载、CLM 系数 $\\lambda \\propto 1/L$、是否采用 Cascode）、体效应 $g_{mb}$。\n• **(d) Bandgap 基准源**：将负温漂 CTAT ($V_{BE} \\approx -2\\text{ mV/K}$) 与正温漂 PTAT ($K\\Delta V_{BE} = K V_T \\ln n$) 相加抵消温漂，得 $V_{REF} \\approx 1.2\\text{ V}$（同 2024 Q4(c)）。\n• **(e) Bode 法则 (Bode\'s Rule)**：把传递函数分解为极点 $\\omega_{p,i}$ 与零点 $\\omega_{z,j}$ 的乘积，对数坐标下幅频与相频直接线性叠加：每个实极点使斜率降 **$-20\\text{ dB/dec}$**、相位在 $[0.1\\omega_p, 10\\omega_p]$ 降 **$-90^\\circ$**（$-45^\\circ/\\text{dec}$）；每个 LHP 零点使斜率升 **$+20\\text{ dB/dec}$**、相位升 **$+90^\\circ$**（RHP 零点升 $+20\\text{ dB/dec}$ 但相位降 $-90^\\circ$）。',
      },
    ],
    finalAnswer: 'A_v = -g_m r_O；加 PMOS Cascode 负载得 A_v = -g_m1[(g_m3 r_O3 r_O1)∥(g_m5 r_O5 r_O7)]；Bandgap ≈ 1.2 V；Bode 法则每极点 -20 dB/dec & -90°',
    relatedChapterId: 'a2-single-stage-amps',
    relatedLabId: 'analog-amplifier',
  },

  // ===================== 2022-12 FULL PAPER COVERAGE =====================
  {
    id: 'eq-2022-q1',
    courseId: 'vlsi',
    source: '2022-12 真题 Q1 (a)–(e)',
    year: '2022',
    marks: 25,
    part: 'digital',
    topic: 'f_T Proof, NAND3→NOR2, OAI31 Reverse Stick, Stacked NMOS & V_th',
    priority: 'A',
    title: '【2022 真题 Q1 全解】f_T 推导与 65 nm 缩放、NAND3→NOR2、棒图反推 OAI31、双串 NMOS 工作区与峰值电流',
    prompt:
      '(a) 写出饱和区 $C_{GS}$ 与 $g_m$，证明 $2\\pi f_T = \\frac{3\\mu_n}{2 L^2}(V_{GS}-V_{TH})$，并求 $L$ 从 $1\\,\\mu\\text{m}$ 缩到 $65\\text{ nm}$、$V_{ov}$ 从 $400\\text{ mV}$ 降到 $100\\text{ mV}$ 时 $f_T$ 增大倍数 [5]；(b) 6 输入 AND 路径 `NAND3 → NOR2` 求延时公式与 $H=1$ 值 [5]；(c) 反推图 Q1(c) 四输入棒图的电路图并按 $8\\lambda$ 估算面积 [5]；(d) 图 Q1(d) 两 NMOS $M_1$(下) 与 $M_2$(上) 串联且两栅与 $M_2$ 漏均接 $V_{DD}$、衬底接地，判 $V_{t1}$ 与 $V_{t2}$ 是否相等及 $M_1, M_2$ 各自工作区 [5]；(e) $\\mu_n C_{ox}=30, \\mu_p C_{ox}=15\\,\\mu\\text{A/V}^2, V_{T0,n}=0.7\\text{ V}, V_{T0,p}=-0.9\\text{ V}, V_{DD}=3.3\\text{ V}$，求令 $V_{th}=V_{DD}/2$ 的 $(W/L)_p/(W/L)_n$ 及最大电源电流对应的 $V_{in}$ [5]。',
    hint: '(c) 仔细数棒图触点：TOP 为 `(pA-pB-pC)∥pD`，BOTTOM 为 `(nA∥nB∥nC)-nD`，是 OAI31！(d) 上管 $M_2$ 漏栅短接必饱和、源极高于地故有体效应 $V_{t2}>V_{t1}$；下管 $M_1$ 必在线性区！',
    steps: [
      {
        title: '(a) 特征频率 f_T 推导与 65 nm 缩放倍数 [5 分]',
        detail:
          '饱和区 $C_{GS} = \\frac{2}{3}W L C_{ox}$，$g_m = \\mu_n C_{ox}\\frac{W}{L}(V_{GS}-V_{TH})$，相除消去 $W$ 与 $C_{ox}$：',
        latex:
          '2\\pi f_T \\approx \\frac{g_m}{C_{GS}} = \\frac{3\\mu_n}{2 L^2}(V_{GS}-V_{TH}), \\qquad \\frac{f_{T2}}{f_{T1}} = \\left(\\frac{1000}{65}\\right)^2\\cdot\\frac{100}{400} = 236.69\\times 0.25 = 59.2\\times',
      },
      {
        title: '(b) 6-input AND 路径 NAND3 → NOR2 (H=1) [5 分]',
        detail:
          '图 Q1(a) 右侧为两输入带泡与门（德摩根等价于 **NOR2**！），左为两颗 **NAND3**。查表 NAND3 $(5/3, 3)$，NOR2 $(5/3, 2)$，$N=2$：',
        latex:
          'G = \\frac{5}{3}\\cdot\\frac{5}{3} = \\frac{25}{9}, \\quad P = 3+2 = 5, \\quad D = 2\\sqrt{\\frac{25}{9}H} + 5 = \\frac{10}{3}\\sqrt{H} + 5 \\xrightarrow{H=1} 8.33\\tau',
      },
      {
        title: '(c) 棒图反推 OAI31 电路与面积估算 [5 分]',
        detail:
          '逐节点核验图 Q1(c)：\n• **上方 p+ (PMOS)**：`VDD − pA − pB − pC − Y − pD − VDD`，即 **`(pA − pB − pC) ∥ pD`**；\n• **下方 n+ (NMOS)**：`GND − nA − [M] − nB − GND − nC − [M] − nD − Y`（金属桥连两个 `[M]`），即 **`(nA ∥ nB ∥ nC) − nD`**！\n• 逻辑函数为 **OAI31：$Y = \\overline{(A+B+C)\\cdot D}$**，面积 `5 × 6 tracks = 30 × 64λ² = 1920 λ²`。',
      },
      {
        title: '(d) 串联双 NMOS (M1 下 / M2 上) 阈值与工作区严格证明 [5 分]',
        detail:
          '• (i) **阈值不相等**！$M_1$ 源接地 ($V_{SB1}=0 \\Rightarrow V_{t1}=V_{t0}$)；$M_2$ 源在中间节点 $V_X > 0$ 而衬底接地 ($V_{SB2}=V_X>0$)，受**体效应**影响 $V_{t2} > V_{t1}$。\n• (ii) **$M_1$ 工作在线性区 (Triode)**：因 $M_2$ 导通必满足 $V_{GS2} = V_{DD}-V_X > V_{t2} \\Rightarrow V_X < V_{DD}-V_{t2} < V_{DD}-V_{t1} = V_{GS1}-V_{t1}$，即 $V_{DS1} < V_{GS1}-V_{t1}$！\n• (iii) **$M_2$ 工作在饱和区 (Saturation)**：因 $M_2$ 漏栅短接 ($V_{DS2} = V_{GS2} = V_{DD}-V_X$)，导通时恒满足 $V_{DS2} > V_{GS2}-V_{t2}$！',
      },
      {
        title: '(e) V_th = V_DD/2 尺寸比与最大电源电流点 [5 分]',
        detail:
          '代入 $V_{DD}/2 = 1.65\\text{ V}$；最大短路电流出现在两管同时饱和的翻转点 $V_{in} = V_{th} = 1.65\\text{ V}$：',
        latex:
          '\\frac{(W/L)_p}{(W/L)_n} = \\frac{30}{15}\\left(\\frac{1.65-0.7}{1.65-0.9}\\right)^2 = 2\\left(\\frac{0.95}{0.75}\\right)^2 = 3.21, \\qquad V_{in,I_{\\max}} = V_{th} = 1.65\\text{ V}',
      },
    ],
    finalAnswer: '(a) 59.2×；(b) D=8.33 τ；(c) OAI31 Y=¬((A+B+C)D), 1920 λ²；(d) V_t2>V_t1, M1 线性, M2 饱和；(e) 3.21, V_in=1.65 V',
    relatedChapterId: 'd3-mosfet-nonideal',
    relatedLabId: 'mosfet-physics',
  },
  {
    id: 'eq-2022-q2',
    courseId: 'vlsi',
    source: '2022-12 真题 Q2',
    year: '2022',
    marks: 25,
    alsoAppeared: ['Review p14'],
    part: 'digital',
    topic: 'Compound CMOS Gate 4-Part Design',
    priority: 'A',
    title: '【2022 真题 Q2 压轴】Review p14 原题：Y = ¬(ab(c+d)) 四连问全解',
    prompt:
      '对 4 输入静态 CMOS 逻辑门 $Y = \\overline{ab(c+d)}$：(a) 画出最小管数原理图 [8]；(b) 画零断开 Stick Diagram [7]；(c) 按单位反相器 $W_{ni}=1, W_{pi}=2$ 完成 Sizing [5]；(d) 按 $8\\lambda$ 轨道估算面积 [5]。',
    promptLatex: 'Y = \\overline{a\\cdot b\\cdot(c + d)}',
    hint: '这就是 `EulerStickLab` 第 1 个预设 **Review p14** 的原题！特别注意 PUN 中 `pC − pD` 串联支路跨接在 VDD 与 OUT 之间！',
    steps: [
      {
        title: '(a)–(b) 原理图与零断开欧拉路径 A → B → C → D [15 分]',
        detail:
          '**PDN (4 NMOS)**：`nA − nB − (nC ∥ nD)`；**PUN (4 PMOS)**：`pA ∥ pB ∥ (pC − pD)`。公共零断开欧拉序列 `A → B → C → D`：\n• PUN：`[0:VDD]−(pA)−[1:OUT]−(pB)−[2:VDD]−(pC)−[3:mid]−(pD)−[4:OUT]`（0 金属桥！）；\n• PDN：`[0:OUT]−(nA)−[1:n1]−(nB)−[2:n2]−(nC)−[3:GND]−(nD)−[4:n2]`（1 条金属桥连 `2–4`）。',
      },
      {
        title: '(c)–(d) Sizing 与 8λ 轨道面积估算 [10 分]',
        detail:
          '• **PDN**：最坏 3 NMOS 串联 (`a−b−c` 或 `a−b−d`) → **4 颗 NMOS 均取 `3`**；\n• **PUN**：`pA = 2`、`pB = 2`（各自独立单管支路），`pC = pD = 4`（2 PMOS 串联支路）；\n• **面积**：`5 × 6 tracks × (8λ)² = 1920 λ²`。',
        latex: 'W_{nA}=W_{nB}=W_{nC}=W_{nD}=3; \\quad W_{pA}=W_{pB}=2,\\; W_{pC}=W_{pD}=4; \\quad \\text{Area} = 1920\\,\\lambda^2',
      },
    ],
    finalAnswer: '8 管；欧拉序 A→B→C→D；PDN 全 3，PUN(A=B=2, C=D=4)；面积 1920 λ²',
    relatedChapterId: 'd2-stick-sizing',
    relatedLabId: 'euler-stick',
  },
  {
    id: 'eq-2022-q3',
    courseId: 'vlsi',
    source: '2022-12 真题 Q3 (a)–(e)',
    year: '2022',
    marks: 25,
    alsoAppeared: ['2023 Q4(e)'],
    part: 'analog',
    topic: 'Capacitive Small-Signal, Miller CS & Cross-Drain Diff Pair',
    priority: 'A',
    title: '【2022 真题 Q3 模拟大题】含电容完整小信号、CS 密勒定理、Bode 法则与含交叉漏阻 R₁ 的 PMOS 差分对',
    prompt:
      '(a) 画出含全部寄生电容的完整 MOSFET 小信号模型 [5]；(b) 在共源级栅(P)–漏(Q) 间接电容 $C_F$：应用密勒定理求等效输入电容、画等效电路并指出求极点的方法 [6]；(c) 结合图解释 Bode 法则 [4]；(d) 如图 Q3(b) 为 PMOS 差分对，两漏极分别经 $R_D$ 接地，且**两漏极之间跨接电阻 $R_1$**，推导差模电压增益表达式 [7]；(e) 画增强型 PMOS 剖面图与符号并简述工作原理 [3]。',
    hint: '(d) 是 Razavi 经典巧妙题！纯差模激励下两输出 $v_{out1} = -v_{out2}$，因此跨接在两漏极之间的电阻 $R_1$ 的**几何中点必为交流虚地**，每半边电路并联 **$R_1 / 2$**！',
    steps: [
      {
        title: '(a)–(b) 完整高频小信号模型与 CS 密勒等效 [11 分]',
        detail:
          '• **(a)** 在低频模型 ($g_m v_{gs}, g_{mb} v_{bs}, r_O$) 基础上补全 4 个结/栅电容：$C_{GS}, C_{GD}, C_{SB}, C_{DB}$。\n• **(b)** CS 低频增益 $A_v = -g_m R_D$（计 CLM 为 $-g_m(R_D\\parallel r_O)$）。拆去浮地 $C_F$，在输入节点 `P` 对地接 **$C_{\\text{in},M} = C_F(1 - A_v) = C_F(1 + g_m R_D)$**，在输出节点 `Q` 对地接 **$C_{\\text{out},M} = C_F(1 + \\frac{1}{g_m R_D})$**。拆分后所有电容均接地，可用**节点关联法（逐节点 $\\omega_{p,i} = 1/(R_i C_i)$）** 直接读出极点！',
        latex: 'C_{\\text{in},M} = C_F(1 + g_m R_D), \\qquad C_{\\text{out},M} = C_F\\left(1 + \\frac{1}{g_m R_D}\\right)',
      },
      {
        title: '(d) 含跨接漏阻 R₁ 的 PMOS 差分对差模增益 [7 分]',
        detail:
          '纯差模下 $v_{out1} = -v_{out2}$，跨接电阻 $R_1$ 中点电位为 $0$（**交流虚地**），故 $R_1$ 等价于左右漏极各并联一个 **$R_1 / 2$** 到交流地！取左半电路（PMOS 公共源极也是虚地）：',
        latex:
          'R_{L,\\text{eff}} = R_D \\parallel \\frac{R_1}{2} = \\frac{R_D R_1}{2 R_D + R_1} \\implies A_{v,\\text{diff}} = -g_m\\left(R_D \\parallel \\frac{R_1}{2}\\right) \\;\\big(\\text{计 } r_O\\text{ 再并 } r_O\\big)',
      },
      {
        title: '(c) & (e) Bode 法则与增强型 PMOS 工作原理 [7 分]',
        detail:
          '• **(c) Bode 法则**：每实极点 $-20\\text{ dB/dec}$、$-90^\\circ$；每 LHP 零点 $+20\\text{ dB/dec}$、$+90^\\circ$。\n• **(e) 增强型 PMOS**：n-substrate / n-well 中植入两个 p+ 源漏区，上方薄 $SiO_2$ + 多晶硅栅。施加负栅压使 $V_{SG} > |V_{Tp}|$ 时排斥电子、吸引空穴形成 p 型反型沟道，当 $V_{SD} > V_{SG}-|V_{Tp}|$ 时漏端夹断进入饱和区。',
      },
    ],
    finalAnswer: '(b) C_in,M = C_F(1+g_m R_D)，节点关联法求极点；(d) A_v = -g_m (R_D ∥ R_1/2)（计 CLM 再并 r_O）',
    relatedChapterId: 'a3-mirrors-diffpair',
    relatedLabId: 'diff-pair',
  },
  {
    id: 'eq-2022-q4',
    courseId: 'vlsi',
    source: '2022-12 真题 Q4 (a)–(e)',
    year: '2022',
    marks: 25,
    part: 'analog',
    topic: 'Cascode Gain Scaling (I_D/2 & 2W), Source Follower & Parallel g_m',
    priority: 'A',
    title: '【2022 真题 Q4 模拟大题】Telescopic Cascode 电流减半/宽度加倍的增益精确缩放、源随器缓冲与并联跨导',
    prompt:
      '(a) 画 NMOS 与 PMOS 的小信号模型 [6]；(b) 影响 CMOS 放大器增益的因素 [3]；(c) 源极跟随器作为缓冲器的目的 [3]；(d) 如图 Q4(a) 为 NMOS Cascode ($M_2$ 输入、$M_1$ 共栅) 接 PMOS Cascode 电流源负载 ($M_3, M_4$)，用数学公式严格证明：(i) **偏置电流 $I_D$ 减半**时增益如何变化 [5]；(ii) **$M_1, M_2$ 宽度同时加倍**时增益如何变化 [5]；(e) 两颗 MOS 管并联时总跨导怎么变 [3]。',
    hint: '关键标度律：$g_m \\propto \\sqrt{W I_D}$，而 $r_O = \\frac{1}{\\lambda I_D} \\propto I_D^{-1}$！因此 Cascode 输出阻抗 $g_m r_O^2 \\propto I_D^{-3/2}$，再乘 $g_{m2} \\propto I_D^{1/2}$ 得到惊人结论：**$|A_v| \\propto 1/I_D$**！',
    steps: [
      {
        title: '(d) 先写 Telescopic Cascode 总电压增益表达式',
        detail:
          '向下看 NMOS Cascode 阻抗 $R_{out,n} \\approx g_{m1} r_{O1} r_{O2}$，向上看 PMOS Cascode 负载阻抗 $R_{out,p} \\approx g_{m4} r_{O4} r_{O3}$（可含 $g_{mb}$ 同标度）：',
        latex: '|A_v| = g_{m2}\\left(R_{out,n} \\parallel R_{out,p}\\right) \\approx g_{m2}\\left[(g_{m1} r_{O1} r_{O2}) \\parallel (g_{m4} r_{O4} r_{O3})\\right]',
      },
      {
        title: '(d)(i) 偏置电流 I_D 减半 → 总增益严格翻倍 (2×)！[5 分]',
        detail:
          '当 $I_D \\to I_D / 2$ 时，所有四管跨导 $g_{mi} \\propto \\sqrt{I_D}$ 均变为 **$1/\\sqrt{2}$ 倍**，而所有四管输出电阻 $r_{Oi} = 1/(\\lambda I_D)$ 均变为 **$2$ 倍**！\n因此 $R_{out,n}$ 和 $R_{out,p}$ 均变为 $(1/\\sqrt{2})(2)(2) = 2\\sqrt{2}$ 倍，并联后总 $R_{out}$ 也变为 $2\\sqrt{2}$ 倍！',
        latex: '|A_v\'| = \\left(\\frac{g_{m2}}{\\sqrt{2}}\\right)\\cdot\\left(2\\sqrt{2}\\,R_{out}\\right) = 2\\,|A_v| \\quad (\\text{增益翻倍，因 } |A_v| \\propto I_D^{-1})',
      },
      {
        title: '(d)(ii) M1 与 M2 宽度同时加倍（I_D 与 PMOS 负载不变）[5 分]',
        detail:
          '$W_1, W_2$ 加倍使 $g_{m1}, g_{m2}$ 各增为 **$\\sqrt{2}$ 倍**，而 $r_{O1}, r_{O2}$ 及 $R_{out,p}$ 保持不变，故 $R_{out,n}\' = \\sqrt{2}\\,R_{out,n}$：',
        latex:
          '|A_v\'| = \\sqrt{2}\\,g_{m2}\\left(\\sqrt{2}\\,R_{out,n} \\parallel R_{out,p}\\right) \\implies \\begin{cases} 2|A_v|, & R_{out,p}\\gg R_{out,n}\\;(\\text{理想负载极限}) \\\\ 4(\\sqrt{2}-1)|A_v| \\approx 1.66|A_v|, & R_{out,n}=R_{out,p}\\;(\\text{对称负载}) \\\\ \\sqrt{2}|A_v|, & R_{out,p}\\ll R_{out,n} \\end{cases}',
      },
      {
        title: '(a)–(c) & (e) 小信号模型、源随器缓冲与并联跨导 [15 分]',
        detail:
          '• **(a)** NMOS 与 PMOS 小信号模型拓扑**完全一致**（$g_m v_{gs}$、$r_O$，不翻转电流源）。\n• **(c) 源随器 (CD) 缓冲目的**：极高输入阻抗避免给前级高阻放大器带来负载衰减；极低输出阻抗 $R_{out}\\approx 1/(g_m+g_{mb})$ 可直接驱动重阻性/容性负载且电压增益 $\\approx 1$。\n• **(e) 两管并联跨导**：共栅共源共漏，总电流相加 $I_{tot}=I_1+I_2$，故**跨导直接相加 $g_{m,\\text{tot}} = g_{m1} + g_{m2}$**（两同管并联相当于宽度加倍、固定 $V_{GS}$ 下 $g_m$ 翻倍）。',
      },
    ],
    finalAnswer: '(d)(i) 增益严格翻倍 (2×)；(d)(ii) |A_v\'| = √2·g_m2·(√2 R_out,n ∥ R_out,p)（对称负载增至 1.66×，理想负载增至 2×）；(e) g_m,tot = g_m1 + g_m2',
    relatedChapterId: 'a2-single-stage-amps',
    relatedLabId: 'analog-amplifier',
  },

  // ===================== 2018-12 DISTINCT QUESTIONS =====================
  {
    id: 'eq-2018-digital',
    courseId: 'vlsi',
    source: '2018-12 真题 Section A (Q1–Q3)',
    year: '2018',
    marks: 50,
    alsoAppeared: ['Review Q1-3 / Q2-2'],
    part: 'digital',
    topic: 'Chip Power, 5-VTC Ranking, 12-6-9 LE, CLA & μ_n=3μ_p Gate',
    priority: 'A',
    title: '【2018 真题 Digital 精华】芯片动态功耗、5 曲线 VTC 排序、12-6-9 路径优化与 μ_n=3μ_p 复合门延时',
    prompt:
      '汇总 2018-12（2019.01 考）Section A 全部核心题：Q1(a) $\\alpha=0.1, 450\\text{ pF/mm}^2, 70\\text{ mm}^2, 500\\text{ MHz}, V_{DD}=1\\text{ V}$ 芯片功耗 [4]；Q1(c) 五种尺寸反相器 ($\\mu_n=2\\mu_p$) 与 5 条 VTC 曲线对应 [4]；Q1(e) 3 级路径各努力 $12, 6, 9$，求最佳级数与改进方案 [4]；Q2 CLA 进位门 $\\overline{G}$ [15]；Q3 已知 $\\tau=3 R_n C_g, R_p=3 R_n$（$\\mu_n=3\\mu_p$），对 $out = \\overline{a(bc+d)}$ 做 Sizing 及驱动 $20 C_g$ 的单位管最坏上升/下降延时 [15]。',
    hint: '注意 Q3 中迁移率比改为 $\\mu_n = 3\\mu_p$（单位反相器 $W_n=1, W_p=3$），且 $\\tau = 3 R_n C_g$！读题务必看清题干给出的 $r$ 与 $\\tau$ 定义！',
    steps: [
      {
        title: 'Q1(a) 芯片级动态功耗估算 [4 分]',
        detail: '总开关电容 $C_{\\text{tot}} = 450\\text{ pF/mm}^2 \\times 70\\text{ mm}^2 = 31.5\\text{ nF}$：',
        latex: 'P_{\\text{dyn}} = \\alpha C_{\\text{tot}} V_{DD}^2 f = 0.1\\times 31.5\\times 10^{-9}\\times 1.0^2\\times 500\\times 10^6 = 1.575\\text{ W}',
      },
      {
        title: 'Q1(c) 五种尺寸反相器 VTC 曲线排序 [4 分]',
        detail:
          '计算 $\\beta_p/\\beta_n = \\frac{1}{2}\\frac{(W/L)_p}{(W/L)_n}$，比值越大 $V_{inv}$ 越大、曲线越靠右：(D) $0.10$ < (C) $0.25$ < (A) $0.50$ < (B) $1.00$ < (E) $2.50$，故严格单调对应 **`(1)→D, (2)→C, (3)→A, (4)→B, (5)→E`**！',
      },
      {
        title: 'Q1(e) 努力为 12, 6, 9 的 3 级路径优化 [4 分]',
        detail:
          '路径总努力 $F = 12\\times 6\\times 9 = 648$，原努力延时 $12+6+9=27$。不仅各努力不均（均分仅降到 $3\\cdot 648^{1/3}=25.96$），而且单级努力 $8.65 \\gg 4$！最佳级数 $N^* \\approx \\log_4(648) = 4.67 \\Rightarrow \\mathbf{N^* = 5}$ **级**！建议末端增加 **2 级反相器**并重算尺寸使 5 级均摊努力 $\\hat{f} = 648^{1/5} = 3.65$（净延时再降约 $5.7\\tau$）。',
      },
      {
        title: 'Q3 复合门 out = ¬(a(bc+d)) 在 μ_n = 3μ_p 下的 Sizing 与延时 [15 分]',
        detail:
          '• **原理图 (8 管)**：PDN = `nA − ((nB−nC) ∥ nD)`；PUN = `pA ∥ ((pB∥pC) − pD)`。\n• **Sizing ($W_{ni}=1, W_{pi}=3$)**：PUN 中 `pA = 3`（单支路），`pB = pC = pD = 6`（2 串 PMOS）；PDN 中 `nA = nB = nC = 3, nD = 1.5`（或 `nA=nD=2, nB=nC=4`）。\n• **单位管驱动 $20 C_g$ 延时（$\\tau = 3 R_n C_g$）**：PUN 最坏 2 PMOS 串联 $R_{\\text{up}} = 2 R_p = 6 R_n$；PDN 最坏 3 NMOS 串联 $R_{\\text{dn}} = 3 R_n$：',
        latex:
          't_r = 6 R_n (20 C_g) = 120 R_n C_g = 40\\tau, \\qquad t_f = 3 R_n (20 C_g) = 60 R_n C_g = 20\\tau',
      },
    ],
    finalAnswer: 'Q1(a) 1.575 W；Q1(c) 1→D,2→C,3→A,4→B,5→E；Q1(e) N*=5 加 2 反相器；Q3 t_r=40τ, t_f=20τ',
    relatedChapterId: 'd5-logical-effort',
    relatedLabId: 'inverter-vtc',
  },
  {
    id: 'eq-2018-q4q5',
    courseId: 'vlsi',
    source: '2018-12 真题 Q4 & Q5',
    year: '2018',
    marks: 30,
    part: 'analog',
    topic: 'Capacitor Ratio Matching Layout & Source Follower Miller',
    priority: 'B',
    title: '【2018 真题 Q4 & Q5 模拟】C₁/C₂ = 10/2 精密电容版图匹配原则 & 源极跟随器密勒自举降容推导',
    prompt:
      'Q4 [10]：如图 Q4 反相电容反馈运放标称增益为 $C_1/C_2 = 10/2$，应如何布局 $C_1, C_2$ 以确保增益比例高度精确？\nQ5 [20]：(a) 识别图 Q5 电路（源极接 $1/g_{mb}$ 与 $C_L$、栅源跨接 $C_{GS}$、栅端施测试源 $V_X$）[5]；(b) 当 $C_L = 0$ 时对该电路应用**密勒近似**求等效输入/输出电容并分析其物理意义 [15]。',
    hint: 'Q4 必答三大模拟版图匹配铁律：**单位电容阵列 (Unit Capacitors) + 共质心 (Common-Centroid) + 周围虚拟单元 (Dummy Ring)**！Q5 是 Razavi Ch.6 经典例题：源随器同相增益 $A_v = \\frac{g_m}{g_m+g_{mb}} \\approx 1$ 反而使输入电容大幅**缩小**！',
    steps: [
      {
        title: 'Q4 精密电容比 C₁/C₂ = 10/2 的四大匹配版图规则 [10 分]',
        detail:
          '① **单位电容阵列 (Unit Capacitors)**：将 $C_1$ 拆分为 10 颗完全相同的单位电容 $C_u$，$C_2$ 拆分为 2 颗相同的 $C_u$（确保面积周长比完全一致，使边缘刻蚀误差等比例缩放而不改变比值）；\n② **共质心排布 (Common-Centroid)**：将 12 颗单位电容排成对称 $3\\times 4$ 阵列，把 2 颗 $C_2$ 置于几何中心、10 颗 $C_1$ 对称环绕其外，使芯片一阶氧化层厚度/工艺梯度误差完全抵消；\n③ **Dummy 保护环**：在阵列最外圈围满一圈虚拟 (Dummy) 单位电容（接交流地），使每颗有效电容的侧壁刻蚀与边缘场环境完全相同；\n④ **底板寄生处理**：电容底板对衬底寄生电容大，应将底板连至低阻节点（$V_{in}$ 与运放输出 $V_{out}$），顶板连至高敏虚地反相输入端（$-$）。',
      },
      {
        title: 'Q5(a) 电路识别 [5 分]',
        detail:
          '图 Q5 为**源极跟随器（共漏放大器 Source Follower / Common-Drain）的小信号输入阻抗测试电路**（电阻 $1/g_{mb}$ 代表体效应电导，测试电压源 $V_X$ 驱动栅极，栅源电容 $C_{GS}$ 跨接在输入 $V_X$ 与输出 $V_{out}$ 之间）。',
      },
      {
        title: 'Q5(b) C_L = 0 时应用密勒近似 [15 分]',
        detail:
          '先求 $C_L = 0$ 时源随器的低频电压增益（由 $g_m(V_X - V_{out}) = g_{mb} V_{out}$）：',
        latex: 'A_v = \\frac{V_{out}}{V_X} = \\frac{g_m}{g_m + g_{mb}} \\;\\; (< 1)',
      },
      {
        title: 'Q5(b) 续：代入密勒电容公式与负输出电容讨论',
        detail:
          '将 $A_v$ 代入密勒拆分公式 $C_{in} = C_{GS}(1 - A_v)$ 与 $C_{out} = C_{GS}(1 - 1/A_v)$：\n• 输入等效电容被大幅**自举压缩**（当 $g_{mb}\\to 0$ 时 $A_v\\to 1$，$C_{in}\\to 0$！）；\n• 输出密勒等效电容呈现**负值** $-C_{GS}\\frac{g_{mb}}{g_m}$，这反映了密勒近似在高频/正增益电路输出端的局限性（精确小信号导纳为 $Y_{in} = \\frac{s C_{GS} g_{mb}}{g_m + g_{mb} + s C_{GS}}$，在低频下与密勒 $C_{in}$ 完全一致！）。',
        latex:
          'C_{in} = C_{GS}\\left(1 - \\frac{g_m}{g_m + g_{mb}}\\right) = C_{GS}\\frac{g_{mb}}{g_m + g_{mb}}, \\qquad C_{out} = C_{GS}\\left(1 - \\frac{g_m+g_{mb}}{g_m}\\right) = -C_{GS}\\frac{g_{mb}}{g_m}',
      },
    ],
    finalAnswer: 'Q4: 10+2 单位电容 + 3×4 共质心 + Dummy 环 + 顶板接虚地；Q5: 源随器，A_v = g_m/(g_m+g_mb)，C_in = C_GS·g_mb/(g_m+g_mb)',
    relatedChapterId: 'a4-freq-opamp',
    relatedLabId: 'frequency-opamp',
  },
  {
    id: 'eq-2018-q6',
    courseId: 'vlsi',
    source: '2018-12 真题 Q6',
    year: '2018',
    marks: 20,
    part: 'analog',
    topic: 'Folded-Cascode Op-Amp Identification & Analog Stick Layout',
    priority: 'B',
    title: '【2018 真题 Q6 模拟压轴】折叠共源共栅运放 (Folded-Cascode Op-Amp) 拓扑识别与单层金属匹配版图',
    prompt:
      '识别图 Q6 的模拟电路拓扑（含 $M_1, M_2$ ($W=80$)、$M_3, M_4$ ($W=30$)、$M_5, M_6$ ($W=60$)、$M_7, M_8$ ($W=38$)、$M_9, M_{10}$ ($W=25$) 及偏置镜 $MP, MN, M_{11}$），并给出单层金属棒图布局的匹配设计要点 [20]。',
    hint: '看信号流向：NMOS 差分对 $M_1, M_2$ 漏极接到 PMOS 偏置源 $M_3, M_4$ 与 PMOS 共栅管 $M_5, M_6$ 的源极交汇点，小信号电流被“折叠”向下送入 NMOS Cascode 电流镜 $M_7$–$M_{10}$ 转为单端输出！',
    steps: [
      {
        title: '电路拓扑识别与逐管功能拆解',
        detail:
          '该电路为 **单端输出 CMOS 折叠共源共栅运算放大器 (Folded-Cascode Op-Amp)**：\n• **$M_1, M_2$ ($W=80$)**：NMOS 差分输入对；**$MN, M_{11}$ ($W=16$)**：尾电流镜；\n• **$MP (20) \\to M_3, M_4 (30)$**：PMOS 折叠直流偏置电流源；\n• **$M_5, M_6$ ($W=60$)**：PMOS 共栅 (CG) 折叠级（将 $M_1, M_2$ 的交流信号电流向下折叠传导）；\n• **$M_7, M_8 (38)$ 与 $M_9, M_{10} (25)$**：堆叠 NMOS **Cascode 电流镜有源负载**（将双端差分电流高效合并为高输出阻抗的单端输出）。',
      },
      {
        title: '单层金属模拟版图布局核心规则',
        detail:
          '① **上下分阱分区**：所有 PMOS ($MP, M_3, M_4, M_5, M_6$) 置于上方同一 n-well 区域，所有 NMOS ($MN, M_{11}, M_1, M_2, M_7$–$M_{10}$) 置于下方 p-substrate 区域；\n② **多指叉指 (Interdigitation) / 共质心对称匹配**：大宽管（如 $W=80$ 的 $M_1, M_2$ 与 $W=60$ 的 $M_5, M_6$）拆成多指并联并按 `A-B-B-A` 对称摆放以抑制失调电压；\n③ **单层金属跳线技巧**：仅用 Metal 1 走电源、地和主信号线，必须交叉处可短距离借用 Polysilicon 或扩散区桥接，保持左右对称寄生一致。',
      },
    ],
    finalAnswer: 'Folded-Cascode Op-Amp (折叠共源共栅运放)；布局遵循 PMOS/NMOS 分区 + 对称叉指匹配 + 单金属/多晶桥交叉',
    relatedChapterId: 'a4-freq-opamp',
    relatedLabId: 'frequency-opamp',
  },

  // ===================== REVIEW & LECTURE CLASSICS =====================
  {
    id: 'eq-mosfet-pmos',
    courseId: 'vlsi',
    source: 'Final Review p7–10',
    year: 'Review',
    part: 'digital',
    topic: 'MOSFET Equations & Bias',
    priority: 'A',
    title: 'PMOS 工作区判别与直流电流求解',
    prompt:
      '已知某 MOSFET：$V_S = 4\\text{ V}, V_G = 2\\text{ V}, V_D = 1\\text{ V}$，$V_T = -0.8\\text{ V}, \\lambda = 0, K_p = 100\\,\\mu\\text{A/V}^2$，$W = 10\\,\\mu\\text{m}, L = 2\\,\\mu\\text{m}$。求管型、工作区与 $I_{DS}$。',
    hint: '看阈值电压符号 $V_T < 0$ 且 $V_S > V_D$ 即可确认是 PMOS，算出正值 $V_{SG}$ 与 $V_{SD}$ 后比较 $V_{SD}$ 与 $V_{SG}-|V_T|$！',
    steps: [
      {
        title: '判断管型并计算正值端口电压',
        detail:
          '因 $V_T = -0.8\\text{ V} < 0$ 且源极电位高于漏极，为 **p-channel MOSFET (PMOS)**。计算 $V_{SG} = V_S - V_G = 4 - 2 = 2\\text{ V}$，$V_{SD} = V_S - V_D = 4 - 1 = 3\\text{ V}$。',
      },
      {
        title: '判别工作区',
        detail:
          '先验证导通：$V_{SG} = 2\\text{ V} > |V_T| = 0.8\\text{ V}$；再判饱和：$V_{SD} = 3\\text{ V} > V_{SG} - |V_T| = 1.2\\text{ V}$，因此工作在 **Saturation（饱和区）**。',
      },
      {
        title: '代入饱和区平方律方程求电流',
        detail: '注意 $I_{DS} = -I_{SD}$ 的方向符号！',
        latex:
          'I_{SD} = \\frac{1}{2}K_p\\frac{W}{L}(V_{SG}-|V_T|)^2 = \\frac{100\\mu}{2}\\cdot\\frac{10}{2}\\cdot(2 - 0.8)^2 = 360\\,\\mu\\text{A} \\implies I_{DS} = -360\\,\\mu\\text{A}',
      },
    ],
    finalAnswer: 'PMOS · Saturation · I_SD = 360 μA (I_DS = -360 μA)',
    relatedChapterId: 'd3-mosfet-nonideal',
    relatedLabId: 'mosfet-physics',
  },
  {
    id: 'eq-complex-gate-delay',
    courseId: 'vlsi',
    source: 'Final Review p11–13',
    year: 'Review',
    part: 'digital',
    topic: 'Complex CMOS Gate & RC Delay',
    priority: 'A',
    title: '复杂 CMOS 门原理图与最坏上升/下降延时 (τ 单位)',
    prompt:
      '定义 $\\tau = 2 R_N C_g$，单位 PMOS 电阻 $R_P = 2 R_N$。对于复合门 $X = \\overline{((A+B)\\cdot C + D\\cdot E\\cdot F)(G\\cdot H + I)}$，所有管子均为单位尺寸且忽略内部扩散电容，驱动 $20 C_g$ 负载：(a) 写出 PUN/PDN 串并联结构；(b) 求最坏上升延时 $T_r$ 与最坏下降延时 $T_f$（以 $\\tau$ 为单位）。',
    promptLatex: 'X = \\overline{\\big((A+B)\\cdot C + D\\cdot E\\cdot F\\big)\\cdot(G\\cdot H + I)}',
    hint: 'PDN 看最长串联管数（决定最大等效电阻），PUN 按对偶转换后同样找最长串联 PMOS 管数！',
    steps: [
      {
        title: '构造 PDN (NMOS) 与 PUN (PMOS)',
        detail:
          'PDN 按原式括号直接构造：`[(A || B) - C  ||  (D - E - F)]  -  [(G - H) || I]`。PUN 严格对偶（串并互换）：`[(A - B) || C] - (D || E || F)  ||  [(G || H) - I]`。',
      },
      {
        title: '数出 PUN 最坏串联支路（最坏上升电阻）',
        detail:
          'PUN 中左大支路最大串联数为 `(A - B)` 串联 `(D || E || F)` = **3 个 PMOS 串联**；右大支路 `(G || H) - I` = 2 个 PMOS 串联。取最大为 $3 R_P$！',
        latex: 'T_r = 3 R_P \\times 20 C_g = 3(2 R_N)(20 C_g) = 120 R_N C_g = 60\\tau',
      },
      {
        title: '数出 PDN 最坏串联支路（最坏下降电阻）',
        detail:
          'PDN 上半部分最长串联是 `D - E - F`（3 管），下半部分最长串联是 `G - H`（2 管），两者串联总计最坏 **3 + 2 = 5 个 NMOS 串联**，电阻 $5 R_N$！',
        latex: 'T_f = 5 R_N \\times 20 C_g = 100 R_N C_g = 50\\tau',
      },
    ],
    finalAnswer: 'T_r = 60 τ ，T_f = 50 τ',
    relatedChapterId: 'd1-fabrication-cmos',
    relatedLabId: 'pass-and-gate',
  },
  {
    id: 'eq-sizing-q21',
    courseId: 'vlsi',
    source: 'Final Review p16–18 & Q2-1',
    year: 'Review',
    part: 'digital',
    topic: 'Transistor Sizing',
    priority: 'A',
    title: '复合门 OUT = ¬((A + B·C)·D) 等效反相器 Sizing',
    prompt:
      '设计 $OUT = \\overline{(A + B\\cdot C)\\cdot D}$，使 PUN 与 PDN 最坏电阻分别等于最小反相器（已知 $\\mu_n = r\\mu_p$，分 $r=2$ 与 $r=2.5, W_{\\min}=90\\text{ nm}$ 两种考法）。求每颗晶体管宽度倍数。',
    hint: '分别找出 PUN 和 PDN 的所有导通路径，确保每条路径的串联电阻之和 ≤ R_unit（注意共享管子 D 可以取 2x 或 3x 两种合理分法）。',
    steps: [
      {
        title: '画出 PDN 与 PUN',
        detail: 'PDN = `D - (A || (B - C))`；PUN = `D || (A - (B || C))`。',
      },
      {
        title: 'Sizing PUN (PMOS，单位电阻为 r·R_n)',
        detail:
          '左侧单管 `pD` 独自导通 → 需宽 **$r\\times$**（$r=2$ 取 `2x`，$r=2.5$ 取 `2.5x = 225nm`）；右侧 `pA - (pB || pC)` 最坏 2 管串联 → `pA, pB, pC` 均取 **$2r\\times$**（$r=2$ 取 `4x`，$r=2.5$ 取 `5x = 450nm`）。',
      },
      {
        title: 'Sizing PDN (NMOS，两种等效方案)',
        detail:
          '方案一（Review p17 & Q2-1）：令 `nD = 2x`、`nA = 2x`（满足 $1/2 + 1/2 = 1$）；因 `nD` 已占 $R/2$，串联 `nB - nC` 总阻须 $\\le R/2$，故 `nB = nC = 4x`。方案二（Review p18 更省面积）：令 `nD = nB = nC = 3x`（$1/3+1/3+1/3=1$），则 `nA` 只需 $1/W_A \\le 1 - 1/3 = 2/3 \\Rightarrow W_{nA} \\ge 1.5\\times$！',
      },
    ],
    finalAnswer: 'r=2 时：PUN (D=2x, A=B=C=4x)；PDN (D=A=2x, B=C=4x 或 D=B=C=3x, A≥1.5x)',
    relatedChapterId: 'd2-stick-sizing',
    relatedLabId: 'pass-and-gate',
  },
  {
    id: 'eq-le-q24',
    courseId: 'vlsi',
    source: 'Final Review Q2-4 (Ex 4.13) & HW Q13',
    year: 'Review',
    part: 'digital',
    topic: 'Logical Effort',
    priority: 'A',
    title: '16-bit 条件输出比较器逻辑努力压轴大题',
    prompt:
      '用门级电路实现 16-bit 总线运算 `if (a == b) y = a; else y = 0;`。输入和输出电容各限制为 10 单位。使用逻辑努力设计最快电路，估算最小延时（以 FO4 为单位）并反推各级电容尺寸 $x, y, z$。',
    hint: '4 级经典方案（Review p67–68）：`XNOR2 (g=4,p=4) → NOR4 (9/3,4) → NAND4 (6/3,4) → NOR2 (5/3,2)`，末端驱动 16 个输出门故分支努力 $B = 16$！',
    steps: [
      {
        title: '构建 4 级反相树并确定 G, B, H, P',
        detail:
          '逐位用 XNOR/XOR 判等，用 4 个 4 输入 NOR + 1 个 4 输入 NAND 汇总 16 位全等标志，再用 16 个 2 输入门（按 Bubble-pushing 等价于 NOR2）控制输出 `Y[0..15]`。',
        latex:
          'G = 4 \\times \\frac{9}{3} \\times \\frac{6}{3} \\times \\frac{5}{3} = 40, \\quad B = 16, \\quad H = \\frac{10}{10} = 1, \\quad P = 4+4+4+2 = 14',
      },
      {
        title: '求路径努力 F、单级努力 f̂ 与总延时 D',
        detail: '4 级路径 $N=4$：',
        latex:
          'F = G B H = 40 \\times 16 \\times 1 = 640, \\quad \\hat{f} = 640^{1/4} = 5.03, \\quad D = 4(5.03) + 14 = 34.12\\tau = 6.82\\text{ FO4}',
      },
      {
        title: '从输出反向逐级求解最优输入电容 z, y, x',
        detail: '注意第 3 级输出有 $B=16$ 个并联分支，求 $y$ 时别忘乘以 16！',
        latex:
          'z = \\frac{10 \\times (5/3)}{5.03} = 3.31, \\quad y = \\frac{16 \\times z \\times (6/3)}{5.03} = 21.1, \\quad x = \\frac{y \\times (9/3)}{5.03} = 12.6',
      },
    ],
    finalAnswer: 'D = 34.12 τ ≈ 6.8 FO4；z = 3.3, y = 21.1, x = 12.6（HW Q13 的 5 级优化版 D = 6.56 FO4）',
    relatedChapterId: 'd5-logical-effort',
    relatedLabId: 'logical-effort',
  },
  {
    id: 'eq-analog-cascode',
    courseId: 'vlsi',
    source: 'Analog Lect 13–14',
    year: 'Review',
    part: 'analog',
    topic: 'Cascode Amplifier',
    priority: 'A',
    title: '共源共栅 (Cascode) 输出阻抗、小信号增益与最小电压裕度数值计算',
    prompt:
      '某 NMOS Telescopic Cascode 放大器由 $M_1, M_2$ 构成，接对称 PMOS Cascode 负载。已知两管相同：$g_m = 2\\text{ mS}, g_{mb} = 0.4\\text{ mS}, r_O = 50\\text{ k}\\Omega, V_{ov} = 0.2\\text{ V}, V_{TH} = 0.5\\text{ V}$。求：(a) 向下看的输出阻抗 $R_{out,n}$；(b) 总增益 $A_v$；(c) $V_b$ 最小值与输出节点最低允许电压 $V_{out,\\min}$。',
    hint: '向下看把 $M_1$ 视作 $M_2$ 的源极退化电阻 $r_{O1}$；两对称 Cascode 并联总阻抗为 $R_{out,n}/2$！',
    steps: [
      {
        title: '(a) 计算 NMOS Cascode 输出阻抗 R_out,n',
        detail: '代入源极退化精确公式（$R_S = r_{O1} = 50\\text{ k}\\Omega$）：',
        latex:
          'R_{\\text{out},n} = \\left[1 + (g_m + g_{mb})r_{O2}\\right]r_{O1} + r_{O2} = [1 + (2.4\\text{ mS})(50\\text{ k}\\Omega)]\\cdot 50\\text{ k}\\Omega + 50\\text{ k}\\Omega = 6.10\\text{ M}\\Omega',
      },
      {
        title: '(b) 计算总电压增益 A_v',
        detail: '对称 PMOS Cascode 负载阻抗同样为 $6.10\\text{ M}\\Omega$，并联得 $R_{out} = 3.05\\text{ M}\\Omega$：',
        latex: 'A_v = -g_{m1} R_{\\text{out}} = -(2\\text{ mS})(3.05\\text{ M}\\Omega) = -6100\\text{ V/V} \\;\\; (75.7\\text{ dB})',
      },
      {
        title: '(c) 饱和偏置裕度条件',
        detail: '保证 $M_1$ 饱和需 $V_X \\ge V_{ov1} = 0.2\\text{ V}$，保证 $M_2$ 饱和需 $V_{out} - V_X \\ge V_{ov2} = 0.2\\text{ V}$：',
        latex: 'V_{b,\\min} = V_{ov1} + V_{ov2} + V_{TH2} = 0.9\\text{ V}, \\qquad V_{out,\\min} = V_{ov1} + V_{ov2} = 0.4\\text{ V}',
      },
    ],
    finalAnswer: 'R_out,n = 6.10 MΩ ；A_v = -6100 (75.7 dB) ；V_b,min = 0.9 V, V_out,min = 0.4 V',
    relatedChapterId: 'a2-single-stage-amps',
    relatedLabId: 'analog-amplifier',
  },
  {
    id: 'eq-analog-diffpair',
    courseId: 'vlsi',
    source: 'Analog Lect 17–18',
    year: 'Review',
    part: 'analog',
    topic: 'Differential Pair & CMRR',
    priority: 'A',
    title: '差分放大器大信号全转向电压、差模/共模增益与 CMRR 数值计算',
    prompt:
      '某 NMOS 差分对尾电流 $I_{SS} = 0.8\\text{ mA}$，尾电流源输出阻抗 $R_{SS} = 100\\text{ k}\\Omega$，负载电阻 $R_D = 4\\text{ k}\\Omega$，输入管 $\\mu_n C_{ox}(W/L) = 10\\text{ mA/V}^2$（忽略 $r_O$）。求：(a) 尾电流完全转向一侧所需 $\\Delta V_{in1}$；(b) 平衡点跨导 $g_m$ 与差模增益 $A_{DM}$；(c) 单端输出共模增益 $A_{CM}$ 及 CMRR (dB)。',
    hint: '平衡态每条支路电流是 $I_{SS}/2 = 0.4\\text{ mA}$！算 $g_m$ 别误代成全电流 $I_{SS}$！',
    steps: [
      {
        title: '(a) 全转向输入电压 ΔV_in1',
        detail: '直接代入大信号全转向公式：',
        latex: '\\Delta V_{in1} = \\sqrt{\\frac{2 I_{SS}}{\\mu_n C_{ox}(W/L)}} = \\sqrt{\\frac{2 \\times 0.8}{10}} = 0.40\\text{ V}',
      },
      {
        title: '(b) 平衡点跨导 g_m 与差模增益 A_DM',
        detail: '平衡态每管电流 $I_D = I_{SS}/2 = 0.4\\text{ mA}$，用虚地半电路求 $A_{DM}$：',
        latex:
          'g_m = \\sqrt{2\\mu_n C_{ox}(W/L) I_D} = \\sqrt{2\\times 10\\times 0.4} = 2.83\\text{ mS}, \\qquad |A_{DM}| = g_m R_D = 11.3\\text{ V/V}',
      },
      {
        title: '(c) 共模半电路求 A_CM 与 CMRR',
        detail: '共模半电路源极串联 $2 R_{SS} = 200\\text{ k}\\Omega$：',
        latex:
          '|A_{CM}| = \\frac{R_D}{1/g_m + 2R_{SS}} = \\frac{4}{0.353 + 200} \\approx 0.020, \\quad \\text{CMRR} = 1 + 2g_m R_{SS} = 567 \\; (55.1\\text{ dB})',
      },
    ],
    finalAnswer: 'ΔV_in1 = 0.40 V ；|A_DM| = 11.3 ；|A_CM| = 0.020 ；CMRR = 55.1 dB',
    relatedChapterId: 'a3-mirrors-diffpair',
    relatedLabId: 'diff-pair',
  },
  {
    id: 'eq-analog-miller',
    courseId: 'vlsi',
    source: 'Analog Lect 19',
    year: 'Review',
    part: 'analog',
    topic: 'Miller Effect & Frequency Response',
    priority: 'A',
    title: '共源级密勒电容倍增、主极点与右半平面零点计算',
    prompt:
      '某共源放大器源内阻 $R_S = 1\\text{ k}\\Omega$，负载电阻 $R_D = 10\\text{ k}\\Omega$，晶体管 $g_m = 3\\text{ mS}$，$C_{GS} = 80\\text{ fF}, C_{GD} = 20\\text{ fF}, C_{DB} = 50\\text{ fF}$（忽略 $r_O$）。用密勒近似求输入主极点 $f_{p1}$、输出极点 $f_{p2}$，并用直接分析写出右半平面零点 $f_z$。',
    hint: '低频增益 $|A_v| = g_m R_D = 30$！$C_{GD}$ 折算到输入端会乘以 $(1 + 30) = 31$ 倍！',
    steps: [
      {
        title: '计算低频增益与密勒等效电容',
        detail: '$|A_v| = g_m R_D = 3\\text{ mS} \\times 10\\text{ k}\\Omega = 30$：',
        latex:
          'C_{\\text{in},M} = C_{GD}(1 + 30) = 620\\text{ fF}, \\qquad C_{\\text{out},M} = C_{GD}\\left(1 + \\frac{1}{30}\\right) \\approx 20.7\\text{ fF}',
      },
      {
        title: '计算输入主极点 f_p1 与输出次极点 f_p2',
        detail: '输入总电容 $C_{in} = C_{GS} + C_{in,M} = 700\\text{ fF}$，输出总电容 $C_{out} = C_{DB} + C_{out,M} = 70.7\\text{ fF}$：',
        latex:
          'f_{p1} = \\frac{1}{2\\pi R_S C_{in}} = \\frac{1}{2\\pi(1\\text{k}\\Omega)(700\\text{fF})} = 227\\text{ MHz}, \\quad f_{p2} = \\frac{1}{2\\pi R_D C_{out}} = 225\\text{ MHz}',
      },
      {
        title: '计算右半平面零点 f_z',
        detail: '直接分析前馈电容 $C_{GD}$ 与主跨导 $g_m$ 抵消点：',
        latex: 'f_z = \\frac{g_m}{2\\pi C_{GD}} = \\frac{3\\times 10^{-3}}{2\\pi \\times 20\\times 10^{-15}} = 23.9\\text{ GHz} \\;\\text{ (RHP Zero)}',
      },
    ],
    finalAnswer: 'C_in,M = 620 fF ；f_p1 ≈ 227 MHz ；f_p2 ≈ 225 MHz ；f_z = +23.9 GHz (RHP)',
    relatedChapterId: 'a4-freq-opamp',
    relatedLabId: 'frequency-opamp',
  },
  {
    id: 'eq-analog-opamp',
    courseId: 'vlsi',
    source: 'Analog Lect 20 Ex 9.1 & Architecture',
    year: 'Review',
    part: 'analog',
    topic: 'Op-Amp Gain Error & Topologies',
    priority: 'B',
    title: '闭环运放精度要求与 Gain-Boosting 架构设计',
    prompt:
      '某非反相闭环运放标称闭环增益为 $10$（即 $1 + R_1/R_2 = 10$）。(a) 若要求闭环增益误差不超过 $0.5\\%$，开环直流增益 $A_0$ 至少需要多少 dB？(b) 若采用单级 Telescopic Cascode 达不到该增益，如何在不牺牲输出摆幅的前提下将增益再提升 40 dB？',
    hint: '反馈系数 $\\beta = 1/10 = 0.1$，闭环增益误差 $\\approx 1/(\\beta A_0)$！',
    steps: [
      {
        title: '(a) 计算所需最小开环增益 A_0',
        detail: '标称闭环增益 $1/\\beta = 10 \\Rightarrow \\beta = 0.1$。令误差 $\\frac{1}{\\beta A_0} \\le 0.005$：',
        latex: 'A_0 \\ge \\frac{1}{0.1 \\times 0.005} = 2000 \\implies A_{0,\\text{dB}} = 20\\log_{10}(2000) \\approx 66.0\\text{ dB}',
      },
      {
        title: '(b) 不损摆幅的增益抬升方案',
        detail:
          '采用 **Gain-Boosting（增益自举 / 稳压共源共栅）**：为 Cascode 管的栅极接入增益 $A_1 = 100$ (40 dB) 的辅助负反馈放大器，在不增加主通路堆叠管层数的情况下将输出阻抗放大 $(A_1+1)\\approx 100$ 倍，增益顺势提升 40 dB 且摆幅几乎零损失！',
      },
    ],
    finalAnswer: 'A_0 ≥ 2000 (66 dB)；采用辅助增益 A_1=100 的 Gain-Boosting Cascode',
    relatedChapterId: 'a4-freq-opamp',
    relatedLabId: 'frequency-opamp',
  },
];
