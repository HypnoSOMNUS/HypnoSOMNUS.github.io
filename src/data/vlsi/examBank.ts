import { ExamQuestion } from '../../types/course';

export const VLSI_EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'eq-mosfet-pmos',
    courseId: 'vlsi',
    source: 'Final Review p7–10',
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
        detail: '因 $V_T = -0.8\\text{ V} < 0$ 且源极电位高于漏极，为 **p-channel MOSFET (PMOS)**。计算 $V_{SG} = V_S - V_G = 4 - 2 = 2\\text{ V}$，$V_{SD} = V_S - V_D = 4 - 1 = 3\\text{ V}$。',
      },
      {
        title: '判别工作区',
        detail: '先验证导通：$V_{SG} = 2\\text{ V} > |V_T| = 0.8\\text{ V}$；再判饱和：$V_{SD} = 3\\text{ V} > V_{SG} - |V_T| = 1.2\\text{ V}$，因此工作在 **Saturation（饱和区）**。',
      },
      {
        title: '代入饱和区平方律方程求电流',
        detail: '注意 $I_{DS} = -I_{SD}$ 的方向符号！',
        latex: 'I_{SD} = \\frac{1}{2}K_p\\frac{W}{L}(V_{SG}-|V_T|)^2 = \\frac{100\\mu}{2}\\cdot\\frac{10}{2}\\cdot(2 - 0.8)^2 = 360\\,\\mu\\text{A} \\implies I_{DS} = -360\\,\\mu\\text{A}',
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
    id: 'eq-inverter-calc',
    courseId: 'vlsi',
    source: 'Final Review p21–24',
    part: 'digital',
    topic: 'Inverter VTC & Delay',
    priority: 'A',
    title: 'CMOS 反相器翻转阈值、有效电阻与传播延时全套计算',
    prompt:
      '某最小尺寸 CMOS 反相器 $\\beta_n = 0.2\\text{ mA/V}^2, \\beta_p = 0.1\\text{ mA/V}^2, V_{tn} = |V_{tp}| = 0.6\\text{ V}, V_{DD} = 3.3\\text{ V}$。求：(i) 翻转阈值 $V_{th}$；(ii) 饱和有效电阻 $R_n, R_p$；(iii) 输出寄生电容 $9\\text{ fF}$、负载电容 $25\\text{ fF}$ 时的上升/下降传播延时 $t_{LH}, t_{HL}$。',
    hint: '总输出电容 $C_{out} = 9 + 25 = 34\\text{ fF}$！注意是传播延时，要乘 $\\ln(2)$！',
    steps: [
      {
        title: '(i) 计算翻转阈值 V_th',
        detail: '先算 $\\sqrt{\\beta_n / \\beta_p} = \\sqrt{0.2 / 0.1} = \\sqrt{2} \\approx 1.414$，代入公式：',
        latex: 'V_{th} = \\frac{V_{DD} - |V_{tp}| + V_{tn}\\sqrt{\\beta_n/\\beta_p}}{1 + \\sqrt{\\beta_n/\\beta_p}} = \\frac{3.3 - 0.6 + 0.6\\sqrt{2}}{1 + \\sqrt{2}} = 1.47\\text{ V}',
      },
      {
        title: '(ii) 计算饱和有效电阻 R_n, R_p',
        detail: '注意单位换算：$\\text{mA/V}^2 \\cdot \\text{V}$ 的倒数为 $\\text{k}\\Omega$！',
        latex: 'R_n = \\frac{1}{0.2(3.3-0.6)} = 1.85\\text{ k}\\Omega, \\qquad R_p = \\frac{1}{0.1(3.3-0.6)} = 3.70\\text{ k}\\Omega',
      },
      {
        title: '(iii) 计算上升与下降传播延时',
        detail: '总电容 $C_{out} = 9\\text{ fF} + 25\\text{ fF} = 34\\text{ fF}$，且 $\\text{k}\\Omega \\times \\text{fF} = \\text{ps}$：',
        latex: 't_{LH} = \\ln(2) R_p C_{out} = 0.693 \\times 3.70 \\times 34 = 87.3\\text{ ps}, \\qquad t_{HL} = \\ln(2) R_n C_{out} = 43.6\\text{ ps}',
      },
    ],
    finalAnswer: 'V_th = 1.47 V；R_n = 1.85 kΩ, R_p = 3.7 kΩ；t_LH = 87.3 ps, t_HL = 43.6 ps',
    relatedChapterId: 'd4-inverter-vtc-rc',
    relatedLabId: 'inverter-vtc',
  },
  {
    id: 'eq-nor2-elmore',
    courseId: 'vlsi',
    source: 'Final Review p26–27',
    part: 'digital',
    topic: 'RC & Elmore Delay',
    priority: 'A',
    title: '2 输入 CMOS NOR 门含内部节点电容 C_x 的最坏上升时间',
    prompt:
      '2 输入 NOR 门已知 $R_n = 1\\text{ k}\\Omega, R_p = 2\\text{ k}\\Omega$，输出电容 $C_{out} = 8\\text{ fF}$，两串联 PMOS 之间的内部节点电容 $C_x = 2\\text{ fF}$。画出标明 $C_{out}, C_x$ 的电路并求最坏情况上升时间 $t_r$。',
    hint: 'NOR 门上拉是两个 PMOS 串联！$C_x$ 位于两 PMOS 之间（电阻 $R_p$），$C_{out}$ 位于输出端（电阻 $2R_p$），上升时间系数为 $2.2$！',
    steps: [
      {
        title: '画出 2 输入 NOR 门与电容标注',
        detail: 'PUN 为 $p_A, p_B$ 串联（中间节点挂 $C_x$ 到地），PDN 为 $n_A, n_B$ 并联，输出端 $Y$ 挂 $C_{out}$ 到地。',
      },
      {
        title: '应用 Elmore 延时公式计算最坏上升时间',
        detail: '两输入由高变低，两串联 PMOS 同时导通为 $C_x$ 和 $C_{out}$ 充电：',
        latex: 't_r = 2.2\\left(2 R_p C_{out} + R_p C_x\\right) = 2.2\\,(2\\times 2\\times 8 + 2\\times 2) = 2.2 \\times 36 = 79.2\\text{ ps}',
      },
    ],
    finalAnswer: 't_r = 79.2 ps',
    relatedChapterId: 'd4-inverter-vtc-rc',
    relatedLabId: 'logical-effort',
  },
  {
    id: 'eq-le-q24',
    courseId: 'vlsi',
    source: 'Final Review Q2-4 (Ex 4.13) & HW Q13',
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
        latex: 'G = 4 \\times \\frac{9}{3} \\times \\frac{6}{3} \\times \\frac{5}{3} = 40, \\quad B = 16, \\quad H = \\frac{10}{10} = 1, \\quad P = 4+4+4+2 = 14',
      },
      {
        title: '求路径努力 F、单级努力 f̂ 与总延时 D',
        detail: '4 级路径 $N=4$：',
        latex: 'F = G B H = 40 \\times 16 \\times 1 = 640, \\quad \\hat{f} = 640^{1/4} = 5.03, \\quad D = 4(5.03) + 14 = 34.12\\tau = 6.82\\text{ FO4}',
      },
      {
        title: '从输出反向逐级求解最优输入电容 z, y, x',
        detail: '注意第 3 级输出有 $B=16$ 个并联分支，求 $y$ 时别忘乘以 16！',
        latex: 'z = \\frac{10 \\times (5/3)}{5.03} = 3.31, \\quad y = \\frac{16 \\times z \\times (6/3)}{5.03} = 21.1, \\quad x = \\frac{y \\times (9/3)}{5.03} = 12.6',
      },
    ],
    finalAnswer: 'D = 34.12 τ ≈ 6.8 FO4；z = 3.3, y = 21.1, x = 12.6（另见 HW Q13 的 5 级优化版 D = 6.56 FO4）',
    relatedChapterId: 'd5-logical-effort',
    relatedLabId: 'logical-effort',
  },
  {
    id: 'eq-pass-q18',
    courseId: 'vlsi',
    source: 'Final Review Q1-8',
    part: 'digital',
    topic: 'Pass Transistor Network',
    priority: 'A',
    title: 'PMOS 驱动 NMOS 栅极的双传输管节点电压分析',
    prompt:
      '栅极接地的 PMOS 输入 $V_{i1}$，其输出 $V_{g2}$ 接到第二级 NMOS 的栅极；NMOS 一端接 $V_{i2}$，另一端为输出 $V_o$。已知 $V_{DD}=2.5\\text{ V}, V_{tn}=|V_{tp}|=0.5\\text{ V}$（忽略体效应），求：(i) $V_{i1}=0, V_{i2}=0$；(ii) $V_{i1}=2.5\\text{ V}, V_{i2}=2.2\\text{ V}$ 时的 $V_{g2}$ 和 $V_o$。',
    hint: '分步先求 $V_{g2} = \\max(V_{i1}, 0 + |V_{tp}|)$，再把它当作第二级 NMOS 的栅极电压，套用 $V_o = \\min(V_{i2}, V_{g2} - V_{tn})$！',
    steps: [
      {
        title: '情况 (i): Vi1 = 0 V, Vi2 = 0 V',
        detail:
          'PMOS 栅接地 ($V_{g1}=0$)，传 0 时最多拉低到 $|V_{tp}| = 0.5\\text{ V}$，故 $V_{g2} = 0.5\\text{ V}$。第二级 NMOS 栅压为 $0.5\\text{ V}$，传 $V_{i2}=0\\text{ V}$ 属于传强 “0”，故 $V_o = 0\\text{ V}$！',
      },
      {
        title: '情况 (ii): Vi1 = 2.5 V, Vi2 = 2.2 V',
        detail:
          'PMOS 传 $2.5\\text{ V}$ 属于传强 “1”，无损通过得 $V_{g2} = 2.5\\text{ V}$。第二级 NMOS 栅压 $2.5\\text{ V}$，最高只能传到 $V_{g2} - V_{tn} = 2.5 - 0.5 = 2.0\\text{ V}$；因 $V_{i2}=2.2\\text{ V} > 2.0\\text{ V}$，输出被钳位在 $V_o = 2.0\\text{ V}$！',
      },
    ],
    finalAnswer: '(i) V_g2 = 0.5 V, V_o = 0 V ；(ii) V_g2 = 2.5 V, V_o = 2.0 V',
    relatedChapterId: 'd1-fabrication-cmos',
    relatedLabId: 'pass-and-gate',
  },
  {
    id: 'eq-power-xor',
    courseId: 'vlsi',
    source: 'Final Review p32–34 & Q1-6',
    part: 'digital',
    topic: 'CMOS Power',
    priority: 'A',
    title: 'XOR 门活动因子、动态功耗与静态功耗占比计算',
    prompt:
      '(i) 求 2 输入 CMOS XOR 门活动因子 $\\alpha$；(ii) 若驱动 $12\\text{ fF}$ 负载、工作频率 $100\\text{ MHz}$、$V_{DD}=2\\text{ V}$，求动态功耗；(iii) 若静态漏电流 $I_q = 4\\text{ nA}$，动态功耗占总功耗的百分比是多少？',
    hint: 'XOR 真值表输出两个 0、两个 1，故 $p_0=p_1=0.5$；静态功耗别忘了乘以 $V_{DD}$！',
    steps: [
      {
        title: '(i) 活动因子 α',
        detail: '2 输入 XOR 等概率输入下 $p_0 = 0.5, p_1 = 0.5$：',
        latex: '\\alpha = p_0 \\cdot p_1 = 0.5 \\times 0.5 = 0.25',
      },
      {
        title: '(ii) 动态功耗 P_dyn',
        detail: '统一换算到国际单位制（fF = $10^{-15}$, MHz = $10^6$）：',
        latex: 'P_{\\text{dyn}} = \\alpha C_{out} V_{DD}^2 f = 0.25 \\times 12\\times 10^{-15} \\times 2^2 \\times 100\\times 10^6 = 1200\\text{ nW} = 1.2\\,\\mu\\text{W}',
      },
      {
        title: '(iii) 静态功耗与动态占比',
        detail: '静态功耗 $P_{\\text{static}} = I_q V_{DD} = 4\\text{ nA} \\times 2\\text{ V} = 8\\text{ nW}$：',
        latex: '\\frac{P_{\\text{dyn}}}{P_{\\text{dyn}} + P_{\\text{static}}} = \\frac{1200}{1200 + 8} = 99.34\\%',
      },
    ],
    finalAnswer: 'α = 0.25 ；P_dyn = 1.2 μW ；动态功耗占比 = 99.34%',
    relatedChapterId: 'd6-power-pic',
    relatedLabId: 'power-scaling',
  },
  {
    id: 'eq-analog-cascode',
    courseId: 'vlsi',
    source: 'Analog Lect 13–14',
    part: 'analog',
    topic: 'Cascode Amplifier',
    priority: 'A',
    title: '共源共栅 (Cascode) 输出阻抗、小信号增益与最小电压裕度',
    prompt:
      '某 NMOS Telescopic Cascode 放大器由 $M_1, M_2$ 构成，接理想电流源负载 $I_{bias}$（或 PMOS Cascode 负载）。已知两管相同：$g_m = 2\\text{ mS}, g_{mb} = 0.4\\text{ mS}, r_O = 50\\text{ k}\\Omega, V_{ov} = 0.2\\text{ V}, V_{TH} = 0.5\\text{ V}$。求：(a) 向下看的输出阻抗 $R_{out,n}$；(b) 若上方接完全对称的 PMOS Cascode 负载，求总增益 $A_v$；(c) 求 $V_b$ 最小值与输出节点最低允许电压 $V_{out,\\min}$。',
    hint: '向下看把 $M_1$ 视作 $M_2$ 的源极退化电阻 $r_{O1}$；两对称 Cascode 并联总阻抗为 $R_{out,n}/2$！',
    steps: [
      {
        title: '(a) 计算 NMOS Cascode 输出阻抗 R_out,n',
        detail: '代入源极退化精确公式（$R_S = r_{O1} = 50\\text{ k}\\Omega$）：',
        latex: 'R_{\\text{out},n} = \\left[1 + (g_m + g_{mb})r_{O2}\\right]r_{O1} + r_{O2} = [1 + (2.4\\text{ mS})(50\\text{ k}\\Omega)]\\cdot 50\\text{ k}\\Omega + 50\\text{ k}\\Omega = 6.10\\text{ M}\\Omega',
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
    part: 'analog',
    topic: 'Differential Pair & CMRR',
    priority: 'A',
    title: '差分放大器大信号全转向电压、差模/共模增益与 CMRR 计算',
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
        latex: 'g_m = \\sqrt{2\\mu_n C_{ox}(W/L) I_D} = \\sqrt{2\\times 10\\times 0.4} = 2.83\\text{ mS}, \\qquad |A_{DM}| = g_m R_D = 11.3\\text{ V/V}',
      },
      {
        title: '(c) 共模半电路求 A_CM 与 CMRR',
        detail: '共模半电路源极串联 $2 R_{SS} = 200\\text{ k}\\Omega$：',
        latex: '|A_{CM}| = \\frac{R_D}{1/g_m + 2R_{SS}} = \\frac{4}{0.353 + 200} \\approx 0.020, \\quad \\text{CMRR} = 1 + 2g_m R_{SS} = 567 \\; (55.1\\text{ dB})',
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
        latex: 'C_{\\text{in},M} = C_{GD}(1 + 30) = 620\\text{ fF}, \\qquad C_{\\text{out},M} = C_{GD}\\left(1 + \\frac{1}{30}\\right) \\approx 20.7\\text{ fF}',
      },
      {
        title: '计算输入主极点 f_p1 与输出次极点 f_p2',
        detail: '输入总电容 $C_{in} = C_{GS} + C_{in,M} = 700\\text{ fF}$，输出总电容 $C_{out} = C_{DB} + C_{out,M} = 70.7\\text{ fF}$：',
        latex: 'f_{p1} = \\frac{1}{2\\pi R_S C_{in}} = \\frac{1}{2\\pi(1\\text{k}\\Omega)(700\\text{fF})} = 227\\text{ MHz}, \\quad f_{p2} = \\frac{1}{2\\pi R_D C_{out}} = 225\\text{ MHz}',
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
