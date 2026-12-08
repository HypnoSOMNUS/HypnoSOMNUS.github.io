import { ExamAnalyticsData, ExamQuestion } from '../../types/course';

export const VLSI_EXAM_ANALYTICS: ExamAnalyticsData = {
  yearsCovered: ['2025', '2024', '2023', '2022', '2018'],
  formatSummary:
    '自 2022 年起连续 4 年锁定为 4 大题 × 25 分 = 100 分（2 小时）：Q1–Q2 为 Digital（50 分，Q1 为 5×5 分短题，Q2 必为复合 CMOS 门四连问），Q3–Q4 为 Analog（50 分，已 AES-256-GCM 加密，解锁后显示完整考情与解析）。',
  attachmentNote:
    '考卷附表仅提供 Digital 逻辑努力表 (g/p)、MOSFET I–V 方程，以及近年补充的 V_inv / R_n / R_p 公式；Analog 部分核心公式均不在附表上，解锁 Analog 专区后可查看完整速查墙与真题解析！',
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
];
