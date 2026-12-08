import { ExamAnalyticsData, ExamQuestion } from '../../types/course';

// NOTE: All worked hints, step-by-step derivations, final answers, and all Analog exam questions
// are encrypted inside ./analogVault.enc.ts (AES-256-GCM) and decrypted dynamically on unlock.
export const VLSI_EXAM_ANALYTICS: ExamAnalyticsData = {
  "yearsCovered": [
    "2025",
    "2024",
    "2023",
    "2022",
    "2018"
  ],
  "formatSummary": "自 2022 年起连续 4 年锁定为 4 大题 × 25 分 = 100 分（2 小时）：Q1–Q2 为 Digital（50 分，Q1 为 5×5 分短题，Q2 必为复合 CMOS 门四连问），Q3–Q4 为 Analog（50 分，已 AES-256-GCM 加密，解锁后显示完整考情与解析）。",
  "attachmentNote": "考卷附表仅提供 Digital 逻辑努力表 (g/p)、MOSFET I–V 方程，以及近年补充的 V_inv / R_n / R_p 公式；Analog 核心公式及全部详细解析均已加密，输入密码即可解锁浏览！",
  "topics": [
    {
      "id": "tf-compound-q2",
      "part": "digital",
      "topic": "复合 CMOS 门四连问（原理图 + 棒图 + Sizing + 8λ 面积）",
      "years": [
        "2025",
        "2024",
        "2023",
        "2022",
        "2018"
      ],
      "avgMarks": "25 分",
      "priority": "A",
      "keyPattern": "连续 5 届必考 Q2！固定套路：先布尔化简(2024) → 最小管数原理图[8] → 零断开欧拉路径棒图[7] → 对齐单位反相器(Wni=1, Wpi=2) Sizing[5] → 8λ 轨道面积估算[5]。",
      "relatedChapterId": "d2-stick-sizing"
    },
    {
      "id": "tf-logical-effort",
      "part": "digital",
      "topic": "Logical Effort 多级路径延时与最优级数",
      "years": [
        "2025",
        "2024",
        "2023",
        "2022",
        "2018"
      ],
      "avgMarks": "5 分",
      "priority": "A",
      "keyPattern": "5 届全勤！重点考 6-input AND 三种分解路径（2022 NAND3→NOR2、2024 NAND2→NOR3、2025 NAND3→INV→NAND2→INV），以及反相器链最佳级数 N*≈log₄F 与 FO4=5τ 换算(2023/2018)。",
      "relatedChapterId": "d5-logical-effort"
    },
    {
      "id": "tf-inverter-vtc",
      "part": "digital",
      "topic": "CMOS 反相器 V_th、β_n/β_p 尺寸比、对称性与 RC 延时",
      "years": [
        "2025",
        "2024",
        "2023",
        "2022",
        "2018"
      ],
      "avgMarks": "5 分",
      "priority": "A",
      "keyPattern": "5 届全勤！由给定 V_th 反推 β_n/β_p 与 W_p/W_n(2022/2023/2025)、判别能否完全对称(需 V_tn=|V_tp|)、峰值电流点在 V_in=V_th、最小反相器 R_n/R_p/t_LH/t_HL(2024)。",
      "relatedChapterId": "d4-inverter-vtc-rc"
    },
    {
      "id": "tf-pass-transistor",
      "part": "digital",
      "topic": "传输管链阈值跌落 (NMOS / PMOS Pass Chain)",
      "years": [
        "2025",
        "2024",
        "2023",
        "2018"
      ],
      "avgMarks": "5 分",
      "priority": "A",
      "keyPattern": "4/5 届高频原题！两串联 NMOS（栅接 VDD）仅丢一次 V_tn(2023 & 2025 原题重现)；PMOS 输出接 NMOS 栅级联逐级传递(2024 Q1a)。",
      "relatedChapterId": "d1-fabrication-cmos"
    },
    {
      "id": "tf-layout-reverse",
      "part": "digital",
      "topic": "棒图反推逻辑 / 剖面图 / 4 输入 NAND 尺寸与 g",
      "years": [
        "2024",
        "2023",
        "2022",
        "2018"
      ],
      "avgMarks": "5 分",
      "priority": "A",
      "keyPattern": "从棒图反推门电路（2023 NAND2 + X–X' 剖面图；2022 OAI31 + 面积）以及 4-input NAND 尺寸(Wn=4,Wp=2)与逻辑努力 g=2（2018 & 2024 原题重现）。",
      "relatedChapterId": "d2-stick-sizing"
    },
    {
      "id": "tf-power-activity",
      "part": "digital",
      "topic": "CMOS 活动因子 α、动态功耗与静态漏电占比",
      "years": [
        "2025",
        "2024",
        "2018"
      ],
      "avgMarks": "5 分",
      "priority": "A",
      "keyPattern": "2024 考 NOR2(α=0.1875)，2025 考 XOR2(α=0.25)，套路完全一致：α=p₀p₁ → P_dyn=αCV²f → P_stat=I_q V_DD → 求百分比。",
      "relatedChapterId": "d6-power-pic"
    },
    {
      "id": "tf-body-elmore-ft",
      "part": "digital",
      "topic": "体效应 / 串联双管工作区 / NOR2 Elmore / f_T 证明",
      "years": [
        "2025",
        "2023",
        "2022"
      ],
      "avgMarks": "5 分",
      "priority": "B",
      "keyPattern": "Q1 轮换压轴小题：2025 考 NOR2 含 C_x 最坏上升时间；2023 考体效应；2022 考双串 NMOS 工作区判别及 f_T 推导。",
      "relatedChapterId": "d3-mosfet-nonideal"
    }
  ]
};

export const VLSI_EXAM_QUESTIONS: ExamQuestion[] = [
  {
    "id": "eq-2025-q1",
    "courseId": "vlsi",
    "source": "2025-12 真题 Q1 (a)–(e)",
    "year": "2025",
    "marks": 25,
    "alsoAppeared": [
      "2023 Q1(a)/(e)",
      "Review p26/p32"
    ],
    "part": "digital",
    "topic": "Digital Short Problems (Pass / LE / Power / Elmore / V_th)",
    "priority": "A",
    "title": "【2025 真题 Q1 全解】传输管链、6 输入 AND 路径、XOR 功耗、NOR2 Elmore 与反相器 V_th",
    "prompt": "(a) 两串联 NMOS 传输管（两栅均接 $V_{DD}=2.5\\text{ V}, V_{tn}=0.5\\text{ V}$，忽略体效应），求 $V_{in}=0, 1.1, 2.2\\text{ V}$ 时的 $V_x, V_{out}$ [5]；(b) 6 输入 AND 路径 `NAND3 → INV → NAND2 → INV`，推导延时表达式并求 $H=20$ 时的延时 [5]；(c) 2 输入 XOR 门求 $\\alpha$、$C=12\\text{ fF}, f=100\\text{ MHz}, V_{DD}=2\\text{ V}$ 动态功耗，及 $I_q=4\\text{ nA}$ 时动态占比 [5]；(d) 2 输入 NOR 门 $R_n=1\\text{ k}\\Omega, R_p=2\\text{ k}\\Omega, C_{out}=8\\text{ fF}, C_x=2\\text{ fF}$，画出电路并求最坏上升时间 $t_r$ [5]；(e) CMOS 反相器 $V_{tn}=0.6\\text{ V}, V_{tp}=-0.82\\text{ V}, \\mu_n=2.2\\mu_p, V_{DD}=3.0\\text{ V}$，求令 $V_{th}=1.3\\text{ V}$ 的 $\\beta_n/\\beta_p$ 与 $W_p/W_n$ [5]。",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d5-logical-effort",
    "relatedLabId": "logical-effort"
  },
  {
    "id": "eq-2025-q2",
    "courseId": "vlsi",
    "source": "2025-12 真题 Q2",
    "year": "2025",
    "marks": 25,
    "part": "digital",
    "topic": "Compound CMOS Gate 4-Part Design",
    "priority": "A",
    "title": "【2025 真题 Q2 压轴】5 输入复合 CMOS 门 Y = ¬(A(B+C) + DE) 四连问全解",
    "prompt": "针对 5 输入静态 CMOS 逻辑门 $Y = \\overline{A(B+C) + DE}$：(a) 画出最少晶体管数的 CMOS 原理图 [8]；(b) 画出含合并扩散区与衬底/阱连接的 Stick Diagram [7]；(c) 按单位反相器 $W_{ni}=1, W_{pi}=2$ 对每颗管子进行 Sizing [5]；(d) 假设轨道间距 $8\\lambda$，估算版图面积 [5]。",
    "promptLatex": "Y = \\overline{A(B+C) + DE}",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d2-stick-sizing",
    "relatedLabId": "euler-stick"
  },
  {
    "id": "eq-2024-q1",
    "courseId": "vlsi",
    "source": "2024-12 真题 Q1 (a)–(e)",
    "year": "2024",
    "marks": 25,
    "alsoAppeared": [
      "2018 Q1(d)",
      "Review Q1-8 / p23"
    ],
    "part": "digital",
    "topic": "Pass Chain, LE, NOR2 Power, NAND4 Sizing & Min Inverter",
    "priority": "A",
    "title": "【2024 真题 Q1 全解】PMOS→NMOS 级联、NAND2→NOR3 路径、NOR2 功耗、NAND4 与最小反相器",
    "prompt": "(a) 栅接地 PMOS ($V_{i1}$) 输出 $V_{g2}$ 接第二级 NMOS 栅（输入 $V_{i2}$），$V_{DD}=2.5\\text{ V}, V_{tn}=|V_{tp}|=0.5\\text{ V}$，求 $(V_{i1}, V_{i2}) = (0,0), (2,2), (2.5,2.5), (0,1)\\text{ V}$ 时的 $V_{g2}, V_o$ [5]；(b) 6 输入 AND 路径 `NAND2 → NOR3` 推导延时并求 $H=5$ 值 [5]；(c) 2 输入 **NOR** 门求 $\\alpha$、动态功耗 ($12\\text{ fF}, 100\\text{ MHz}, 2\\text{ V}$) 与 $I_q=4\\text{ nA}$ 时动态占比 [5]；(d) 4 输入 NAND 门按单位反相器 Sizing 并求逻辑努力 $g$ [5]；(e) 最小反相器 $\\beta_n=0.2, \\beta_p=0.1\\text{ mA/V}^2, V_{tn}=|V_{tp}|=0.6\\text{ V}, V_{DD}=3.3\\text{ V}, C_{par}=9\\text{ fF}, C_L=25\\text{ fF}$，求 $V_{th}, R_n, R_p, t_{LH}, t_{HL}$ [5]。",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d4-inverter-vtc-rc",
    "relatedLabId": "pass-and-gate"
  },
  {
    "id": "eq-2024-q2",
    "courseId": "vlsi",
    "source": "2024-12 真题 Q2",
    "year": "2024",
    "marks": 25,
    "alsoAppeared": [
      "2023 Q2 (AOI31)",
      "Review p19"
    ],
    "part": "digital",
    "topic": "Boolean Simplification + AOI31 4-Part Design",
    "priority": "A",
    "title": "【2024 真题 Q2 压轴】先布尔化简再设计的 AOI31：F = ¬((X+YZ)(W+X))",
    "prompt": "已知函数 $F = \\overline{(X + YZ)\\cdot(W + X)}$：先证明 $F = \\overline{X + WYZ}$，再完成 4 输入静态 CMOS 门四连问：(a) 最小管数原理图 [8]；(b) 零断开 Stick Diagram [7]；(c) 对齐单位反相器 ($W_{ni}=1, W_{pi}=2$) 的 Sizing [5]；(d) $8\\lambda$ 轨道面积估算 [5]。",
    "promptLatex": "F = \\overline{(X + YZ)(W + X)} = \\overline{X + WYZ}",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d2-stick-sizing",
    "relatedLabId": "euler-stick"
  },
  {
    "id": "eq-2023-q1",
    "courseId": "vlsi",
    "source": "2023-12 真题 Q1 (a)–(e)",
    "year": "2023",
    "marks": 25,
    "alsoAppeared": [
      "2025 Q1(a)/(e)"
    ],
    "part": "digital",
    "topic": "Pass Chain, Inverter Chain FO4, Stick Cross-Section, Body Effect & V_th",
    "priority": "A",
    "title": "【2023 真题 Q1 全解】双 NMOS 传输管、输出 Pad 反相器链 FO4、NAND2 棒图剖面、体效应与反相器对称性",
    "prompt": "(a) 两串联 NMOS 传输管（两栅均接 $V_{DD}=2.5\\text{ V}, V_{tn}=0.5\\text{ V}$，忽略体效应），求 $V_{in}=0, 1.1, 2.2\\text{ V}$ 时的 $V_x, V_{out}$ [5]；(b) 输出 Pad 反相器链首级 $C_{in}=20\\text{ fF}$ 驱动片外负载 $10\\text{ pF}$，求最优级数及最小延时（FO4 单位）[5]；(c) 读图 Q1(c) 棒图写逻辑函数并画 X–X' 剖面图 [5]；(d) 什么是体效应及其对 $V_t$ 的影响 [5]；(e) CMOS 反相器 $\\mu_n C_{ox}=100, \\mu_p C_{ox}=220\\,\\mu\\text{A/V}^2$（2023 卷面原值！），$V_{T0,n}=0.6\\text{ V}, V_{T0,p}=-0.82\\text{ V}, V_{DD}=3.0\\text{ V}$，判能否完全对称并求 $V_{th}=1.3\\text{ V}$ 时的 $\\beta_n/\\beta_p$ 与 $W_p/W_n$ [5]。",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d3-mosfet-nonideal",
    "relatedLabId": "mosfet-physics"
  },
  {
    "id": "eq-2023-q2",
    "courseId": "vlsi",
    "source": "2023-12 真题 Q2",
    "year": "2023",
    "marks": 25,
    "alsoAppeared": [
      "2024 Q2 (AOI31)",
      "Review p19"
    ],
    "part": "digital",
    "topic": "Compound CMOS Gate 4-Part Design (AOI31)",
    "priority": "A",
    "title": "【2023 真题 Q2 压轴】4 输入静态 CMOS AOI31 门 Z = ¬(ABC + D) 四连问全解",
    "prompt": "针对 4 输入静态 CMOS 逻辑门 $Z = \\overline{ABC + D}$：(a) 用最少晶体管数画出晶体管级原理图 [8]；(b) 画出包含合并有源区与衬底/阱连接的 Stick Diagram 并清晰标注各层 [7]；(c) 对齐单位反相器（$W_{ni}=1, W_{pi}=2$）进行每颗晶体管的 Sizing [5]；(d) 假设轨道间距为 $8\\lambda$，估算该版图面积 [5]。",
    "promptLatex": "Z = \\overline{A\\cdot B\\cdot C + D}",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d2-stick-sizing",
    "relatedLabId": "euler-stick"
  },
  {
    "id": "eq-2022-q1",
    "courseId": "vlsi",
    "source": "2022-12 真题 Q1 (a)–(e)",
    "year": "2022",
    "marks": 25,
    "part": "digital",
    "topic": "f_T Proof, NAND3→NOR2, OAI31 Reverse Stick, Stacked NMOS & V_th",
    "priority": "A",
    "title": "【2022 真题 Q1 全解】f_T 推导与 65 nm 缩放、NAND3→NOR2、棒图反推 OAI31、双串 NMOS 工作区与峰值电流",
    "prompt": "(a) 写出饱和区 $C_{GS}$ 与 $g_m$，证明 $2\\pi f_T = \\frac{3\\mu_n}{2 L^2}(V_{GS}-V_{TH})$，并求 $L$ 从 $1\\,\\mu\\text{m}$ 缩到 $65\\text{ nm}$、$V_{ov}$ 从 $400\\text{ mV}$ 降到 $100\\text{ mV}$ 时 $f_T$ 增大倍数 [5]；(b) 6 输入 AND 路径 `NAND3 → NOR2` 求延时公式与 $H=1$ 值 [5]；(c) 反推图 Q1(c) 四输入棒图的电路图并按 $8\\lambda$ 估算面积 [5]；(d) 图 Q1(d) 两 NMOS $M_1$(下) 与 $M_2$(上) 串联且两栅与 $M_2$ 漏均接 $V_{DD}$、衬底接地，判 $V_{t1}$ 与 $V_{t2}$ 是否相等及 $M_1, M_2$ 各自工作区 [5]；(e) $\\mu_n C_{ox}=30, \\mu_p C_{ox}=15\\,\\mu\\text{A/V}^2, V_{T0,n}=0.7\\text{ V}, V_{T0,p}=-0.9\\text{ V}, V_{DD}=3.3\\text{ V}$，求令 $V_{th}=V_{DD}/2$ 的 $(W/L)_p/(W/L)_n$ 及最大电源电流对应的 $V_{in}$ [5]。",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d3-mosfet-nonideal",
    "relatedLabId": "mosfet-physics"
  },
  {
    "id": "eq-2022-q2",
    "courseId": "vlsi",
    "source": "2022-12 真题 Q2",
    "year": "2022",
    "marks": 25,
    "alsoAppeared": [
      "Review p14"
    ],
    "part": "digital",
    "topic": "Compound CMOS Gate 4-Part Design",
    "priority": "A",
    "title": "【2022 真题 Q2 压轴】Review p14 原题：Y = ¬(ab(c+d)) 四连问全解",
    "prompt": "对 4 输入静态 CMOS 逻辑门 $Y = \\overline{ab(c+d)}$：(a) 画出最小管数原理图 [8]；(b) 画零断开 Stick Diagram [7]；(c) 按单位反相器 $W_{ni}=1, W_{pi}=2$ 完成 Sizing [5]；(d) 按 $8\\lambda$ 轨道估算面积 [5]。",
    "promptLatex": "Y = \\overline{a\\cdot b\\cdot(c + d)}",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d2-stick-sizing",
    "relatedLabId": "euler-stick"
  },
  {
    "id": "eq-2018-q1",
    "courseId": "vlsi",
    "source": "2018-12 真题 Q1 (a)–(e)",
    "year": "2018",
    "marks": 20,
    "alsoAppeared": [
      "2024 Q1(d)",
      "Review Q1-3"
    ],
    "part": "digital",
    "topic": "Chip Power, Single Pass, 5-VTC Ranking, NAND4 & 12-6-9 LE",
    "priority": "A",
    "title": "【2018 真题 Q1 全解】芯片动态功耗、单管传输、5 曲线 VTC 排序、4 输入 NAND 与 12-6-9 路径优化",
    "prompt": "(a) 随机逻辑芯片 $\\alpha=0.1$，开关电容 $450\\text{ pF/mm}^2$，面积 $70\\text{ mm}^2$，$500\\text{ MHz}$，$V_{DD}=1.0\\text{ V}$，估算动态功耗 [4]；(b) 单颗 NMOS 传输管（栅接 $V_{DD}=1.0\\text{ V}, V_t=0.4\\text{ V}$，忽略体效应），求 $V_{in}=0, 0.5, 0.8, 1.0\\text{ V}$ 时的 $V_{out}$ [4]；(c) 五种尺寸反相器 `(A)–(E)`（$\\mu_n=2\\mu_p$）与图 1(c) 五条 VTC 曲线 `(1)–(5)` 对应关系 [4]；(d) 按单位反相器（$\\mu_n=2\\mu_p$）画 4 输入 NAND 门并计算逻辑努力 $g$ [4]；(e) 某 3 级路径各级努力为 $12, 6, 9$，能否改进？最佳级数是多少？给出修改建议 [4]。",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d5-logical-effort",
    "relatedLabId": "inverter-vtc"
  },
  {
    "id": "eq-2018-q2",
    "courseId": "vlsi",
    "source": "2018-12 真题 Q2",
    "year": "2018",
    "marks": 15,
    "alsoAppeared": [
      "Review Q2-2 (p59–60)",
      "HW Q3"
    ],
    "part": "digital",
    "topic": "4-bit CLA Carry-Generate Compound Gate",
    "priority": "A",
    "title": "【2018 真题 Q2 全解】4-bit 超前进位加法器进位门 ¬G 原理图、零断开欧拉棒图与面积估算",
    "prompt": "超前进位加法器 (CLA) 计算 $G = G_3 + P_3\\big(G_2 + P_2(G_1 + P_1 G_0)\\big)$。设计单个静态 CMOS 复合门输出 $\\overline{G}$：(a) 画出晶体管级原理图 [6]；(b) 画出 Stick Diagram [6]；(c) 根据 Stick Diagram 估算面积 [3]。",
    "promptLatex": "\\overline{G} = \\overline{G_3 + P_3\\big(G_2 + P_2(G_1 + P_1 G_0)\\big)}",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d2-stick-sizing",
    "relatedLabId": "euler-stick"
  },
  {
    "id": "eq-2018-q3",
    "courseId": "vlsi",
    "source": "2018-12 真题 Q3",
    "year": "2018",
    "marks": 15,
    "part": "digital",
    "topic": "Complex Gate Sizing (μ_n=3μ_p) & Worst-Case RC Delay",
    "priority": "A",
    "title": "【2018 真题 Q3 全解】μ_n = 3μ_p 工艺下复合门 out = ¬(a(bc+d)) 设计、Sizing 与 20 C_g 最坏延时",
    "prompt": "定义 $\\tau = 3 R_n C_g$，单位 PMOS 电阻 $R_p = 3 R_n$（$\\mu_n = 3\\mu_p$）。对复合门 $\\text{out} = \\overline{a\\cdot(bc + d)}$：(a) 用最少管数画出 PMOS/NMOS 原理图 [6]；(b) 对齐单位反相器上升/下降电阻完成 Sizing [6]；(c) 若所有管均为单位尺寸 ($W/L=90\\text{ nm}/60\\text{ nm}$)、忽略内部扩散电容、驱动 $20 C_g$ 负载，求最坏上升与下降延时（以 $\\tau$ 为单位）[3]。",
    "promptLatex": "\\text{out} = \\overline{a\\cdot(b\\cdot c + d)}, \\qquad \\tau = 3 R_n C_g, \\quad R_p = 3 R_n",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d2-stick-sizing",
    "relatedLabId": "pass-and-gate"
  },
  {
    "id": "eq-hw-q1-q3",
    "courseId": "vlsi",
    "source": "VLSI Digital HW Q1–Q3",
    "year": "Review",
    "part": "digital",
    "topic": "HW Q1–Q3 · Decoder, Priority Encoder, OAI22 & CLA",
    "priority": "A",
    "title": "【数字作业 Q1–Q3 全解】2:4 译码器、3:2 优先编码器、OAI22 与 4-bit CLA 进位门",
    "prompt": "Q1：假定原码和反码输入均可用，画出 (a) 2:4 译码器 $Y_0=\\overline{A_0}\\overline{A_1}, Y_1=A_0\\overline{A_1}, Y_2=\\overline{A_0}A_1, Y_3=A_0 A_1$ 与 (b) 3:2 优先编码器 $Y_0 = \\overline{A_0}(A_1+\\overline{A_2}),\\; Y_1 = \\overline{A_0}\\overline{A_1}$ 的晶体管级原理图。\nQ2：设计 OAI22 复合门 $F = \\overline{(A+B)(C+D)}$ 的原理图、Stick Diagram 与 $8\\lambda$ 面积估算。\nQ3：设计 4-bit CLA 进位生成门 $\\overline{G} = \\overline{G_3 + P_3(G_2 + P_2(G_1 + P_1 G_0))}$ 的原理图、零断开欧拉棒图与面积估算。",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d2-stick-sizing",
    "relatedLabId": "euler-stick"
  },
  {
    "id": "eq-hw-q4-q6",
    "courseId": "vlsi",
    "source": "VLSI Digital HW Q4–Q6",
    "year": "Review",
    "part": "digital",
    "topic": "HW Q4–Q6 · Analytic VTC Regions B/D & Exact Noise Margins",
    "priority": "A",
    "title": "【数字作业 Q4–Q6 全解】非理想反相器噪声容限、B/D 区解析 VTC 推导与精确单位增益噪声容限",
    "prompt": "Q4：某新型反相器 VTC 高平台 $1.20\\text{ V}$（$V_{in}\\le 0.30\\text{ V}$）、低平台 $0.15\\text{ V}$（$V_{in}\\ge 1.05\\text{ V}$），中间线性斜率 $-1.4$，求 $V_{IL}, V_{IH}, V_{OL}, V_{OH}, NM_L, NM_H$。\nQ5：对称 CMOS 反相器（$|V_{tp}|=V_{tn}=t,\\; \\beta_n=\\beta_p,\\; V_{DD}=S$），推导 B 区与 D 区的解析函数 $V_{out}(V_{in})$。\nQ6：利用 Q5 结果，求 $V_{DD}=1.0\\text{ V}, V_{tn}=|V_{tp}|=0.35\\text{ V}, \\beta_n=\\beta_p$ 时的噪声容限（对比精确 $V_{OH}/V_{OL}$ 与理想轨到轨两种口径）。",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d4-inverter-vtc-rc",
    "relatedLabId": "inverter-vtc"
  },
  {
    "id": "eq-hw-q7-q9",
    "courseId": "vlsi",
    "source": "VLSI Digital HW Q7–Q9",
    "year": "Review",
    "part": "digital",
    "topic": "HW Q7–Q9 · Pass Networks (2|V_tp| Trap) & SUBM λ-Rule Cell Pitch",
    "priority": "A",
    "title": "【数字作业 Q7–Q9 全解】四大传输管网络（含 2|V_tp| 栅级联陷阱）、单管阈值钳位与 SUBM 反相器最小高度",
    "prompt": "Q7：求图 Q7 四个传输管网络稳态输出（忽略体效应）：(a) 两栅接 $V_{DD}$ 的串联 NMOS 传 0；(b) 左栅接地 PMOS 传 0，**其输出接右 PMOS 的栅极**（右 PMOS 输入也接 0）；(c) 栅接地 PMOS 传 0 后接栅接 $V_{DD}$ 的 NMOS；(d) 栅接地 PMOS 传 $V_{DD}$ 后接栅接 $V_{DD}$ 的 NMOS。\nQ8：单颗 NMOS（栅接 $V_{DD}=1.2\\text{ V}, V_t=0.4\\text{ V}$）求 $V_{in}=0, 0.6, 0.9, 1.2\\text{ V}$ 的输出。\nQ9：用 SUBM $\\lambda$ 设计规则计算反相器最小 n-to-p pitch、单元总高度（含/不含栅多晶接触孔），以及 SOI 工艺（n-p 间距降至 $2\\lambda$）下的新间距。",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d1-fabrication-cmos",
    "relatedLabId": "pass-and-gate"
  },
  {
    "id": "eq-hw-q11-q12",
    "courseId": "vlsi",
    "source": "VLSI Digital HW Q11 & Q12",
    "year": "Review",
    "part": "digital",
    "topic": "HW Q11–Q12 · 2-in & 6-in AND Logical Effort Master Comparison",
    "priority": "A",
    "title": "【数字作业 Q11–Q12 全解】2 输入 AND 两方案对比 & 6 输入 AND 四大方案全负荷速查表",
    "prompt": "Q11：比较驱动 $6C$ 负载（输入电容 $C$）的两种 2 输入 AND 实现：(a) `NAND2 → INV`（中间电容 $x$）；(b) `INV → NOR2`（带泡输入与门，中间电容 $y$）。求各自 $F, \\hat{f}, D$ 及最优中间电容 $x, y$。\nQ12：推导四种 6 输入 AND 方案（(a) `NAND6→INV`；(b) `NAND3→NOR2`；(c) `NAND2→NOR3`；(d) `NAND3→INV→NAND2→INV`）的最小延时表达式 $D(H)$，并比较 $H=1, 5, 20$ 时谁最快及物理解释。",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d5-logical-effort",
    "relatedLabId": "logical-effort"
  },
  {
    "id": "eq-hw-q14-q16",
    "courseId": "vlsi",
    "source": "VLSI Digital HW Q14–Q16",
    "year": "Review",
    "part": "digital",
    "topic": "HW Q14–Q16 · Dynamic Power, V_DD/V_t Scaling & Waveform α",
    "priority": "A",
    "title": "【数字作业 Q14–Q16 全解】芯片动态功耗、同降 V_DD 与 V_t 漏电博弈及 1 GHz 波形活动因子",
    "prompt": "Q14：随机逻辑芯片 $\\alpha=0.1$，平均开关电容 $450\\text{ pF/mm}^2$，面积 $70\\text{ mm}^2$，时钟 $450\\text{ MHz}$，$V_{DD}=0.9\\text{ V}$，估算动态功耗。\nQ15：为省电降低 $V_{DD}$，同时等比例降低 $V_t$ 以维持速度性能，动态功耗与静态功耗分别上升还是下降？请用公式解释。\nQ16：已知时钟频率 $1\\text{ GHz}$，某信号在 $0\\sim 10\\text{ ns}$ 窗口内出现 2 个上升沿（1 ns 与 4 ns）和 2 个下降沿（2 ns 与 8 ns），求活动因子 $\\alpha$。",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d6-power-pic",
    "relatedLabId": "power-scaling"
  },
  {
    "id": "eq-mosfet-pmos",
    "courseId": "vlsi",
    "source": "Final Review p7–10",
    "year": "Review",
    "part": "digital",
    "topic": "MOSFET Equations & Bias",
    "priority": "A",
    "title": "PMOS 工作区判别与直流电流求解",
    "prompt": "已知某 MOSFET：$V_S = 4\\text{ V}, V_G = 2\\text{ V}, V_D = 1\\text{ V}$，$V_T = -0.8\\text{ V}, \\lambda = 0, K_p = 100\\,\\mu\\text{A/V}^2$，$W = 10\\,\\mu\\text{m}, L = 2\\,\\mu\\text{m}$。求管型、工作区与 $I_{DS}$。",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d3-mosfet-nonideal",
    "relatedLabId": "mosfet-physics"
  },
  {
    "id": "eq-complex-gate-delay",
    "courseId": "vlsi",
    "source": "Final Review p11–13",
    "year": "Review",
    "part": "digital",
    "topic": "Complex CMOS Gate & RC Delay",
    "priority": "A",
    "title": "复杂 CMOS 门原理图与最坏上升/下降延时 (τ 单位)",
    "prompt": "定义 $\\tau = 2 R_N C_g$，单位 PMOS 电阻 $R_P = 2 R_N$。对于复合门 $X = \\overline{((A+B)\\cdot C + D\\cdot E\\cdot F)(G\\cdot H + I)}$，所有管子均为单位尺寸且忽略内部扩散电容，驱动 $20 C_g$ 负载：(a) 写出 PUN/PDN 串并联结构；(b) 求最坏上升延时 $T_r$ 与最坏下降延时 $T_f$（以 $\\tau$ 为单位）。",
    "promptLatex": "X = \\overline{\\big((A+B)\\cdot C + D\\cdot E\\cdot F\\big)\\cdot(G\\cdot H + I)}",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d1-fabrication-cmos",
    "relatedLabId": "pass-and-gate"
  },
  {
    "id": "eq-sizing-q21",
    "courseId": "vlsi",
    "source": "Final Review p16–18 & Q2-1",
    "year": "Review",
    "part": "digital",
    "topic": "Transistor Sizing",
    "priority": "A",
    "title": "复合门 OUT = ¬((A + B·C)·D) 等效反相器 Sizing",
    "prompt": "设计 $OUT = \\overline{(A + B\\cdot C)\\cdot D}$，使 PUN 与 PDN 最坏电阻分别等于最小反相器（已知 $\\mu_n = r\\mu_p$，分 $r=2$ 与 $r=2.5, W_{\\min}=90\\text{ nm}$ 两种考法）。求每颗晶体管宽度倍数与具体纳米宽度。",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d2-stick-sizing",
    "relatedLabId": "pass-and-gate"
  },
  {
    "id": "eq-le-q24",
    "courseId": "vlsi",
    "source": "Final Review Q2-4 (Ex 4.13) & HW Q13",
    "year": "Review",
    "part": "digital",
    "topic": "Logical Effort",
    "priority": "A",
    "title": "16-bit 条件输出比较器逻辑努力压轴大题（4 级教材法 & 5 级最优法双解）",
    "prompt": "用门级电路实现 16-bit 总线运算 `if (a == b) y = a; else y = 0;`。输入和输出电容各限制为 10 单位。使用逻辑努力设计最快电路，估算最小延时（以 FO4 为单位）并反推各级电容尺寸 $x, y, z$。",
    "hint": "",
    "steps": [],
    "finalAnswer": "",
    "relatedChapterId": "d5-logical-effort",
    "relatedLabId": "logical-effort"
  }
];
