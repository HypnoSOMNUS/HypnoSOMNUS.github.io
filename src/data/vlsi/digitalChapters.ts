import { ChapterData } from '../../types/course';

export const DIGITAL_VLSI_CHAPTERS: ChapterData[] = [
  {
    id: 'd1-fabrication-cmos',
    courseId: 'vlsi',
    part: 'digital',
    partLabel: 'Part I · Digital CMOS',
    number: 'D1',
    titleZh: 'CMOS 制造工艺、六层掩膜与布尔逻辑门基础',
    titleEn: 'Fabrication, 6 Masks & Complementary CMOS Logic',
    lectures: 'Lectures 1–2 · Review Q1-1, Q1-4, Q1-5',
    examWeight: 'High',
    estimatedMinutes: 12,
    summary:
      '掌握反相器的 6 层标准掩膜映射、衬底/阱接触防正偏原理、FOX 场氧与 Channel-Stop / Threshold-Adjust 注入，以及为何 PUN 用 PMOS、PDN 用 NMOS 的底层传输特性。',
    objectives: [
      '能秒答 CMOS 反相器 6 层掩膜（N-well / Poly / n+ / p+ / Contact / Metal）与版图编号对应关系（Q1-4）',
      '能清晰写出 Field Oxide、Channel-Stop Implant 与 Threshold-Adjust Implant 的作用与注入元素（Q1-5）',
      '掌握强/弱 0 与 1 传递规则、常用布尔恒等式及复杂反相复合门的 PUN/PDN 串联/并联对偶综合',
    ],
    sections: [
      {
        id: 'masks-and-fab',
        title: '1. 反相器 6 层掩膜与核心注入工艺',
        subtitle: '对应期末复习 PPT Q1-4 & Q1-5',
        paragraphs: [
          '标准 N-well CMOS 工艺在轻掺杂 **p-substrate** 上直接制作 NMOS，在右侧注入形成的 **N-well** 内制作 PMOS。设计一个基本反相器最少需要 **6 张光刻掩膜**：**(1) N-well、 (2) Polysilicon、 (3) n+ diffusion、 (4) p+ diffusion、 (5) Contact、 (6) Metal 1**。',
          '为防止源/漏扩散区与衬底之间的寄生 PN 结正偏（甚至触发闩锁效应 Latch-up），必须通过重掺杂接触（Tap）将 **p-substrate 接最低电位 GND**（`p+` substrate tap），将 **n-well 接最高电位 VDD**（`n+` well tap）。',
        ],
        bullets: [
          '**Field Oxide (FOX)**：在相邻晶体管之间热生长的厚 $\\text{SiO}_2$ 隔离层，增大寄生场管阈值电压。',
          '**Channel-Stop Implant（沟道截止注入）**：在 FOX 下方注入同型杂质（NMOS 侧注 **Boron 硼**，PMOS 侧注 **Phosphorus 磷**），将场区寄生阈值电压抬高至超过 $V_{DD}$，防止上方金属线走高电平时在器件间误诱导出导电沟道。',
          '**Threshold-Adjust Implant（阈值调节注入）**：在薄栅氧生长后进行浅表面离子注入，把偏负的天然阈值（如 $V_{THN}\\approx 0\\text{ V}, V_{THP}\\approx -1\\text{ V}$）向正方向精准校准到目标设计值。',
        ],
        labId: 'fabrication-mask',
        labCaption: '切换 6 层掩膜观察剖面/俯视叠层，或播放 Q1-5 工艺步骤动画',
        callouts: [
          {
            variant: 'exam',
            title: '真题 Q1-4 必背映射顺序',
            body: '面对教材 Fig.1(d) 的 6 组掩膜图，记住识别特征：**(1) 仅覆盖右半区的方框 = N-well (D)**；**(2) 倒 U 型跨接两管栅极 = Polysilicon (F)**；**(3) 左侧两块 + 最右 tap = n+ diffusion (A)**；**(4) 最左 tap + 右侧两块 = p+ diffusion (B)**；**(5) 黑色小方块 = Contact (C)**；**(6) 左右大电源轨 + 中间 Y 线 = Metal (E)**。',
          },
        ],
      },
      {
        id: 'strong-weak-and-gates',
        title: '2. 强/弱电平传输与互补 CMOS 复合门综合',
        subtitle: '对应真题 Q1-1, Q1-7, Q1-8 与布尔恒等式',
        paragraphs: [
          '静态互补 CMOS 门由 **PMOS 上拉网络 (PUN)** 与 **NMOS 下拉网络 (PDN)** 组成。之所以“上 P 下 N”，核心物理原因是：**PMOS 能传强 “1” ($V_{DD}$) 但只能传弱 “0” ($|V_{tp}|$)；NMOS 能传强 “0” ($0\\text{ V}$) 但只能传弱 “1” ($V_{DD} - V_{tn}$)**。',
          '画任意反相布尔函数 $Y = \\overline{f(A,B,C,\\dots)}$ 的晶体管级原理图只需牢记**对偶法则 (Conduction Complement)**：**PDN（NMOS）按原式 $f$ 构建——“与 (`·`) 串联、或 (`+`) 并联”**；**PUN（PMOS）与 PDN 严格对偶——“串联变并联、并联变串联”**。注意单个静态 CMOS 门天然带取反，若题目要求非反相输出（如 CLA 的 $G$ 而非 $\\overline{G}$），必须在末端补一级反相器！',
        ],
        formulas: [
          {
            label: '德摩根定律 (De Morgan) 与高频布尔化简',
            latex: '\\overline{A \\cdot B} = \\overline{A} + \\overline{B}, \\qquad \\overline{A + B} = \\overline{A} \\cdot \\overline{B}, \\qquad A + \\overline{A}B = A + B',
            note: '真题常先给未化简表达式，利用吸收律与共识律 AB + ĀC + BC = AB + ĀC 可大幅减少管子数量。',
          },
          {
            label: '传输管单级输出饱和规则（忽略体效应）',
            latex: 'V_{\\text{out,NMOS}} = \\min(V_{\\text{in}},\\; V_G - V_{tn}), \\qquad V_{\\text{out,PMOS}} = \\max(V_{\\text{in}},\\; V_G + |V_{tp}|)',
          },
        ],
        labId: 'pass-and-gate',
        labCaption: '亲自体验强/弱 0、1 传输及真题 Q1-8 级联阈值跌落，并点击切换复合门输入',
        callouts: [
          {
            variant: 'pitfall',
            title: '串联两个相同传输管，阈值损失会叠加吗？',
            body: '**不会叠加！** 只要两管的栅极都接同一电位（如两个栅接 $V_{DD}$ 的 NMOS 串联传 1，或两个栅接地的 PMOS 串联传 0），第一级已经把信号退化到 $V_{DD}-V_{tn}$（或 $|V_{tp}|$），第二级只要 $V_{GS} \\ge V_{tn}$ 就能无损穿过该电平。**但如果是前级输出去驱动后级栅极（如真题 Q1-8 或两级 NMOS 栅极级联），则第二级栅压变低，会导致两次阈值损失！**',
          },
        ],
        microCheck: {
          question: '若 $V_{DD}=1.2\\text{ V}, V_{tn}=0.4\\text{ V}$，一个栅极固定接 $V_{DD}$ 的 NMOS 传输管输入 $V_{in}=0.9\\text{ V}$，稳态输出 $V_{out}$ 为多少？（忽略体效应）',
          options: ['$0.9\\text{ V}$', '$0.8\\text{ V}$', '$0.5\\text{ V}$', '$1.2\\text{ V}$'],
          correctIndex: 1,
          explanation:
            'NMOS 栅极接 $V_{DD}=1.2\\text{ V}$，最多只能传递到 $V_{DD}-V_{tn}=1.2-0.4=0.8\\text{ V}$。因为 $V_{in}=0.9\\text{ V} > 0.8\\text{ V}$，当输出升至 $0.8\\text{ V}$ 时 $V_{GS}=0.4\\text{ V}=V_{tn}$ 管子截止，故 $V_{out}=0.8\\text{ V}$（即 Review Q1-7 原题）。',
        },
      },
    ],
  },
  {
    id: 'd2-stick-sizing',
    courseId: 'vlsi',
    part: 'digital',
    partLabel: 'Part I · Digital CMOS',
    number: 'D2',
    titleZh: '棒图 (Stick Diagram)、欧拉路径与晶体管尺寸设计',
    titleEn: 'Euler Paths, Stick Diagrams & Linear Transistor Sizing',
    lectures: 'Stick Diagrams Deck · Review p14–19, Q2-1, Q2-2, Q2-3',
    examWeight: 'Core',
    estimatedMinutes: 14,
    summary:
      '系统掌握从复杂布尔函数到最紧凑棒图的“欧拉路径四步法”、基于 8λ 网格的面积估算，以及保证最坏上升/下降电阻匹配单位反相器的线性 Sizing 技巧。',
    objectives: [
      '能为任意 AOI/OAI 及 CLA 进位门找到 PUN 与 PDN 共享的欧拉路径，避免 diffusion break',
      '会按 $1\\text{ track} = 8\\lambda$（即 $64\\lambda^2/\\text{cell}$）快速准确估算棒图面积',
      '能按给定的电子/空穴迁移率比 $r = \\mu_n / \\mu_p$（2 或 2.5）与最小尺寸标注每颗晶体管的 $W/L$',
    ],
    sections: [
      {
        id: 'euler-stick-method',
        title: '1. 欧拉路径与 Stick Diagram 绘制四步法',
        subtitle: '零扩散断开 (No Diffusion Break) 的版图拓扑优化',
        paragraphs: [
          '在标准单元版图中，若能让 PUN 和 PDN 中晶体管的栅极排列顺序完全一致，就能用竖直贯通的多晶硅条同时驱动上下两管，且 p+ 与 n+ 扩散区无需断开，大幅压缩面积并减小内部寄生扩散电容。',
        ],
        bullets: [
          '**Step 1（建图寻欧拉路）**：将电路节点看作顶点、晶体管看作边，在 PUN 与 PDN 上找一条**经过所有晶体管恰好一次且输入顺序完全相同**的路径（如 `A → B → C → D`）。',
          '**Step 2（排栅极与扩散条）**：按欧拉路顺序自左向右画红色竖直 **Polysilicon** 栅极线；上方横画黄色/棕色 **p+ diffusion**，下方横画绿色 **n+ diffusion**。',
          '**Step 3（标 S/D 节点并金属互联）**：在每条扩散区被多晶硅分割出的区间内依次标出原电路节点名（如 VDD、OUT、中间节点 X、GND），用蓝色 **Metal 1** 和接触孔 (`×`) 连接同名节点与电源轨。',
          '**Step 4（估算轨道面积）**：通常每条水平/垂直 track 宽 **$8\\lambda$**（1 个网格 = $64\\lambda^2$）。若共有 $N$ 个无断开栅极，水平通常需 $N+1$ tracks（如 4 管为 5 tracks），垂直约 6 tracks（VDD、p-diff、路由、n-diff、GND 等），总面积 = $W_{\\text{tracks}} \\times H_{\\text{tracks}} \\times 64\\lambda^2$。',
        ],
        labId: 'euler-stick',
        labCaption: '分步播放三道期末复习原题的欧拉路径与 Stick Diagram 构造动画',
        callouts: [
          {
            variant: 'exam',
            title: 'CLA 进位生成门真题 (Q2-2 & Q2-3) 欧拉顺序记忆技巧',
            body: '遇到递归嵌套式 $G = G_3 + P_3(G_2 + P_2(G_1 + P_1 G_0))$，记住**从最内层交替往外剥洋葱**：`G0 → P1 → G1 → P2 → G2 → P3 → G3`（或带上 $C_{in}$ 时：`Cin → P0 → G0 → P1 → G1 → P2 → G2 → P3 → G3`）。',
          },
        ],
      },
      {
        id: 'transistor-sizing',
        title: '2. 线性晶体管尺寸设计 (Linear T-Sizing)',
        subtitle: '对应 Review p16–19, Q1-9, Q2-1',
        paragraphs: [
          '设单位最小 NMOS 宽为 $1$、等效沟道电阻为 $R_n$；因空穴迁移率较低 $\\mu_n = r \\cdot \\mu_p$（常见 $r=2$ 或 $2.5$），单位 PMOS 电阻为 $R_p = r R_n$。因此**单位对称反相器**的尺寸为 $W_{ni}=1, W_{pi}=r$，其上升与下降等效电阻均为 $R$。',
          '为使复杂 CMOS 门的最坏上升电阻和最坏下降电阻均等于单位反相器电阻 $R$：**若某条导通路径上有 $k$ 个同类管子串联，则需加宽管子，使各管等效电阻之和 $\\sum (R_{\\text{unit}} / W_i) \\le R$**；并联支路只按“最坏情况仅导通电阻最大的那一条支路”独立计算！',
        ],
        formulas: [
          {
            label: 'k 管串联等宽准则 & 不对称分支优化',
            latex: '\\text{NMOS 串联 } k \\text{ 管}: W_n = k, \\qquad \\text{PMOS 串联 } m \\text{ 管}: W_p = r \\cdot m',
            note: '当某分支为 D 串联 (A || (B-C)) 时，若设 D=2x、A=2x，则 D 已占 R/2，剩下 B-C 串联总电阻不能超过 R/2，故 B=C=4x；或者把 D 放最下并取 D=B=C=3x，A≥1.5x（总栅宽更省！见 Review p17–18）。',
          },
        ],
        table: {
          caption: '常见标准门在 r = μn/μp = 2 时的等效单位反相器 Sizing 与逻辑努力 g',
          headers: ['门类型', 'PDN (NMOS 宽)', 'PUN (PMOS 宽)', '单输入总栅宽', '逻辑努力 g = Cin/3'],
          rows: [
            ['Unit Inverter', '1', '2', '1 + 2 = 3', '3 / 3 = 1'],
            ['2-input NAND', '2 (2串联)', '2 (2并联)', '2 + 2 = 4', '4 / 3'],
            ['4-input NAND (Q1-9)', '4 (4串联)', '2 (4并联)', '4 + 2 = 6', '6 / 3 = 2'],
            ['2-input NOR', '1 (2并联)', '4 (2串联)', '1 + 4 = 5', '5 / 3'],
            ['n-input NAND / NOR', 'n / 1', '2 / 2n', 'n+2 / 2n+1', '(n+2)/3 与 (2n+1)/3'],
          ],
        },
        microCheck: {
          question: '已知单位反相器 $W_{ni}=1, W_{pi}=2$（$r=2$），对于 $Z = \\overline{A\\cdot B\\cdot C + D}$，为匹配单位反相器输出驱动能力，各管最小宽度应为？（Review p19 原题）',
          options: [
            'NMOS: A,B,C=3, D=1；PMOS: A,B,C=4, D=4',
            'NMOS: A,B,C=1, D=3；PMOS: A,B,C=2, D=2',
            'NMOS: A,B,C=3, D=3；PMOS: A,B,C=6, D=2',
            'NMOS: A,B,C=2, D=1；PMOS: A,B,C=4, D=2',
          ],
          correctIndex: 0,
          explanation:
            'PDN 为 (A-B-C) || D，左侧 3 管串联故 A,B,C 各取 3，右侧单管 D 取 1；PUN 为 (A||B||C) - D，任意上拉路径均为 2 个 PMOS 串联（D 串联 A/B/C 之一），因 $r=2$，2 串联各需 $2\\times 2 = 4$！',
        },
      },
    ],
  },
  {
    id: 'd3-mosfet-nonideal',
    courseId: 'vlsi',
    part: 'digital',
    partLabel: 'Part I · Digital CMOS',
    number: 'D3',
    titleZh: 'MOSFET 器件方程、栅极电容与非理想效应',
    titleEn: 'MOSFET I–V Theory, Gate Capacitance & Nonideal Effects',
    lectures: 'Lectures 3–4 · Review p4–10, p20, p29, Q1-2',
    examWeight: 'High',
    estimatedMinutes: 15,
    summary:
      '熟练判别 NMOS/PMOS 工作区并计算 SPICE Level-1 电流，掌握三区栅电容分配与特征频率 fT，透彻理解体效应 (Body Effect)、速度饱和、沟道长度调制及亚阈值漏电机制。',
    objectives: [
      '熟背 NMOS/PMOS 截止、线性、饱和三区条件与电流方程（含 λ 沟道长度调制），秒算二极管连接与电阻偏置电路',
      '记住截止/线性/饱和三种状态下 $C_{GB}, C_{GCS}, C_{GCD}$ 的分配比例及 $f_T$ 公式',
      '能用物理机理解释 Body Effect ($V_{SB}>0 \\Rightarrow V_t\\uparrow$)、Velocity Saturation、DIBL 与 PVT 工艺角',
    ],
    sections: [
      {
        id: 'shockley-iv',
        title: '1. MOSFET 一阶 I–V 方程与工作区判别',
        subtitle: 'SPICE Level-1 模型（Review p4–10 必考计算）',
        paragraphs: [
          '计算任何 MOSFET 直流电路的黄金三步法：**① 先确定源漏极与管型**（NMOS 电流从高电位漏极流向低电位源极；PMOS 用正值 $V_{SG}, V_{SD}, |V_T|$ 算 $I_{SD}$ 最不易出错）；**② 判工作区**（先看 $V_{GS} > V_T$ 是否导通，再比 $V_{DS}$ 与过驱动电压 $V_{ov}=V_{GS}-V_T$）；**③ 代方程求解并回头验证假设！**',
          '关键推论：**只要漏栅短接 ($V_D = V_G$，二极管连接 MOSFET) 且处于导通状态，由于 $V_{DS} = V_{GS} > V_{GS} - V_T$（增强型 $V_T > 0$），该管永远处于饱和区！**（Review p4, p8, p9 反复出现）。',
        ],
        formulas: [
          {
            label: 'nMOS 线性区 (Triode: V_GS > V_T 且 V_DS ≤ V_GS - V_T)',
            latex: 'I_{DS} = \\mu_n C_{ox}\\frac{W}{L}\\left[(V_{GS}-V_T)V_{DS} - \\frac{V_{DS}^2}{2}\\right](1 + \\lambda V_{DS})',
            note: 'C_ox = ε_ox / t_ox，K_P = μ_n C_ox（典型值 ~200 μA/V²）。',
          },
          {
            label: 'nMOS 饱和区 (Saturation: V_GS > V_T 且 V_DS > V_GS - V_T)',
            latex: 'I_{DS} = \\frac{1}{2}\\mu_n C_{ox}\\frac{W}{L}(V_{GS}-V_T)^2 (1 + \\lambda V_{DS})',
            note: 'pMOS 将 V_GS→V_SG、V_DS→V_SD、V_T→|V_T|、μ_n→μ_p 即可直接套用！',
          },
        ],
        labId: 'mosfet-physics',
        labCaption: '拖动 V_GS、V_DS、体偏压 V_SB 与 λ，实时观察沟道夹断、体效应耗尽层与三区栅电容分配',
      },
      {
        id: 'gate-cap-ft',
        title: '2. 栅极电容分配与特征频率 $f_T$',
        subtitle: '对应 Review p20 重点公式',
        table: {
          caption: '栅-沟道总电容 C_GC = C_ox · W · L 在三个工作区的分配（必背！）',
          headers: ['工作区', '物理状态', 'C_GB', 'C_GCS', 'C_GCD'],
          rows: [
            ['Cutoff 截止区', '无反型沟道，电容全指向衬底', 'C_ox · W · L', '0', '0'],
            ['Linear 线性区', '均匀沟道，源漏对称平分', '0', '1/2 · C_ox · W · L', '1/2 · C_ox · W · L'],
            ['Saturation 饱和区', '漏端夹断，沟道仅连通源极', '0', '2/3 · C_ox · W · L', '≈ 0 (仅有交叠电容)'],
          ],
        },
        formulas: [
          {
            label: '特征频率 / 单位电流增益频率 f_T (Transit Frequency)',
            latex: '2\\pi f_T \\approx \\frac{g_m}{C_{GS}} = \\frac{\\mu_n C_{ox}(W/L)(V_{GS}-V_{TH})}{\\frac{2}{3}C_{ox}WL} = \\frac{3}{2}\\frac{\\mu_n}{L^2}(V_{GS}-V_{TH})',
            note: '注意 f_T 与沟道长度的平方 L² 成反比！缩短特征尺寸 L 是提升晶体管高频速度的最核心手段。',
          },
        ],
      },
      {
        id: 'nonideal-body-effect',
        title: '3. 非理想效应、体效应 (Body Effect) 与工艺角',
        subtitle: '对应 Lecture 4 & Review p29, Q1-2',
        paragraphs: [
          '随着特征尺寸进入深亚微米/纳米尺度，理想平方律模型出现显著偏离：强垂直电场导致**迁移率退化 (Mobility Degradation)**，强横向电场导致载流子速度达到上限产生**速度饱和 (Velocity Saturation)**（使饱和电流从与 $(V_{GS}-V_t)^2$ 退化为近似线性关系 $\\alpha$-power model，$\\alpha \\approx 1.3\\sim 1.5$）。',
          '**体效应 (Body Effect)** 是期末必考简答与概念题（Q1-2）：MOSFET 实际是四端器件（Body 衬底是第四端）。当 NMOS 的源极电位高于衬底电位 ($V_{SB} > 0$) 时，耗尽层变宽、需要吸引更多反型电荷来抵消耗尽区固定电荷，因此**阈值电压 $V_t$ 增大**！在堆叠串联的 NMOS（如上管 $M_2$ 源极不接地）中，$M_2$ 会因体效应而拥有比下管 $M_1$ 更高的 $V_t$。',
        ],
        formulas: [
          {
            label: '体效应阈值电压公式 (Body Effect · Review p29 & Q1-2)',
            latex: 'V_t = V_{t0} + \\gamma\\left(\\sqrt{\\phi_s + V_{sb}} - \\sqrt{\\phi_s}\\right), \\qquad \\gamma = \\frac{\\sqrt{2q\\varepsilon_{si}N_A}}{C_{ox}}',
            note: '表面势 φ_s = 2 v_T ln(N_A / n_i)；当 V_sb = 0 时 V_t = V_t0；V_sb > 0 时 V_t 严格增大。',
          },
        ],
        bullets: [
          '**DIBL（漏致势垒降低）**：短沟道下漏极高电压的电场穿透到源端降低势垒，使 $V_t$ 随 $V_{DS}$ 增大而下降、亚阈值漏电剧增。',
          '**四大漏电来源**：① 亚阈值漏电 $I_{sub} \\propto e^{(V_{gs}-V_t)/(n v_T)}$（最主要）；② 栅氧化层隧穿漏电 $I_{gate}$；③ 源漏反偏 PN 结漏电 $I_{junct}$；④ GIDL（栅致漏极漏电）。',
          '**PVT 工艺角 (Process Corners)**：`TT`（典型）、`FF`（快 N 快 P，功耗/保持时间最严）、`SS`（慢 N 慢 P，建立时间/最大延时最严）、`FS / SF`（倾斜角，噪声容限最严）。',
        ],
        microCheck: {
          question: '两个串联的 NMOS 管，$M_1$ 源极接地，$M_2$ 源极接 $M_1$ 漏极，衬底均接地。两者阈值电压 $V_t$ 相同吗？（Review p29 原题）',
          options: [
            '相同，因为是同工艺制造的同型号 NMOS',
            '不同，$M_2$ 存在 $V_{SB} > 0$ 的体效应，故 $V_{t2} > V_{t1}$',
            '不同，$M_2$ 因体效应导致 $V_{t2} < V_{t1}$',
            '无法判断，仅与沟道宽度 W 有关',
          ],
          correctIndex: 1,
          explanation:
            '$M_1$ 源极与衬底同接 GND，$V_{SB1}=0$；而 $M_2$ 源极电位高于地电位，$V_{SB2}>0$，根据体效应公式 $V_t = V_{t0} + \\gamma(\\sqrt{\\phi_s+V_{sb}}-\\sqrt{\\phi_s})$，$M_2$ 阈值电压更高。',
        },
      },
    ],
  },
  {
    id: 'd4-inverter-vtc-rc',
    courseId: 'vlsi',
    part: 'digital',
    partLabel: 'Part I · Digital CMOS',
    number: 'D4',
    titleZh: 'CMOS 反相器直流传输特性 (VTC)、噪声容限与 RC 瞬态延时',
    titleEn: 'Inverter DC Transfer Curve, Noise Margins & RC / Elmore Delay',
    lectures: 'Lecture 5 · Review p21–27, Q1-3, Q1-11 · HW Q4–Q6',
    examWeight: 'Core',
    estimatedMinutes: 16,
    summary:
      '攻克期末最高频的大题板块：反相器五区工作状态与 $V_{inv}$ 精确计算、尺寸比对 VTC 平移的影响、单位增益点噪声容限，以及基于有效电阻 $R_n, R_p$ 与 Elmore 模型的上升/下降延时计算。',
    objectives: [
      '能精准求解反相器翻转阈值 $V_{inv}$ 及实现 $V_{inv} = V_{DD}/2$ 所需的 $(W/L)_p / (W/L)_n$（Review p21–25）',
      '秒判不同 $(W/L)_p, (W/L)_n$ 对应的 VTC 曲线左右位置关系（Q1-3）',
      '掌握 $NM_L, NM_H$ 定义（Q1-11 & HW Q4/Q6）与 $t_{pd}=\\ln(2)RC$、$t_r=2.2RC$ 及 NOR2 含 $C_x$ 的 Elmore 延时（Review p26–27）',
    ],
    sections: [
      {
        id: 'vtc-and-noise-margin',
        title: '1. 反相器五区 VTC、翻转阈值 $V_{inv}$ 与噪声容限',
        subtitle: '对应 Review p21–25, Q1-3, Q1-11 & HW Q5–Q6',
        paragraphs: [
          '当输入 $V_{in}$ 从 $0$ 扫到 $V_{DD}$ 时，CMOS 反相器依次经历五个工作区：**Region A**（N截止、P线性，$V_{out}=V_{DD}$）→ **Region B**（N饱和、P线性）→ **Region C**（N、P 同时饱和，斜率最陡，发生开关翻转 $V_{in}=V_{out}=V_{inv}$，短路电流 $I_{DD}$ 达峰值）→ **Region D**（N线性、P饱和）→ **Region E**（N线性、P截止，$V_{out}=0$）。',
          '令 Region C 中两管饱和电流相等 $I_{dn} = I_{dp}$，即可直接解出反相器开关阈值 $V_{inv}$。若想让反相器**完全对称**，不仅要 $\\beta_n = \\beta_p$，还必须满足 **$V_{T0,n} = |V_{T0,p}|$**！（Review p21(a) 经典概念问答题）。',
        ],
        formulas: [
          {
            label: 'CMOS 反相器翻转阈值 V_inv（必背！设 r = β_p / β_n）',
            latex: 'V_{\\text{inv}} = \\frac{V_{DD} - |V_{tp}| + V_{tn}\\sqrt{\\beta_n / \\beta_p}}{1 + \\sqrt{\\beta_n / \\beta_p}}, \\qquad \\frac{(W/L)_p}{(W/L)_n} = \\frac{\\mu_n}{\\mu_p}\\left(\\frac{V_{DD}/2 - V_{tn}}{V_{DD}/2 - |V_{tp}|}\\right)^2',
            note: '第二式为令 V_inv = V_DD/2 时所需宽长比公式（注意 Review p21 中 V_T0,p 带负号，故分母写成 V_DD/2 + V_T0,p 等价于 V_DD/2 - |V_tp|）。',
          },
          {
            label: '噪声容限 (Noise Margins · 单位增益点 dV_out/dV_in = -1)',
            latex: 'NM_L = V_{IL} - V_{OL}, \\qquad NM_H = V_{OH} - V_{IH}',
            note: '当 β_n=β_p 且 V_tn=|V_tp|=t 时（HW Q6）：V_IL = (3V_DD + 2t)/8，V_IH = (5V_DD - 2t)/8。',
          },
        ],
        labId: 'inverter-vtc',
        labCaption: '拖动 (W/L)_p 与 (W/L)_n 观察 VTC 平移，点击叠加真题 Q1-3 五条曲线对照！',
      },
      {
        id: 'rc-elmore-delay',
        title: '2. 有效电阻、传播延时与 Elmore 延时模型',
        subtitle: '对应 Review p11–13, p23–24, p26–27',
        paragraphs: [
          '手工求解非线性的瞬态微分方程过于复杂，数字 VLSI 统一采用 **开关级 RC 延时模型**：将导通的 MOSFET 等效为电阻 $R_n, R_p$，对负载电容 $C_{out}$ 充放电。',
          '务必区分题目问的是**50% 传播延时 ($t_{pd}$)** 还是 **10%–90% 上升/下降时间 ($t_r, t_f$)**！对于多级串联的复杂门（如 2 输入 NOR 的串联 PMOS，中间存在节点电容 $C_x$），使用 **Elmore 延时公式**：每个节点的电容乘以从电源/地到该节点的公共路径电阻，全部累加！',
        ],
        formulas: [
          {
            label: '饱和有效电阻（Review p23–24 考题公式）',
            latex: 'R_n = \\frac{1}{\\beta_n (V_{DD} - V_{tn})}, \\qquad R_p = \\frac{1}{\\beta_p (V_{DD} - |V_{tp}|)}',
          },
          {
            label: '传播延时 vs 10%–90% 翻转时间 vs Elmore 延时',
            latex: 't_{pd} = \\ln(2)\\,RC \\approx 0.69\\,RC, \\qquad t_r\\text{ (or }t_f\\text{)} = 2.2\\,RC, \\qquad \\tau_{\\text{Elmore}} = \\sum_i R_{i\\to\\text{src}} C_i',
            note: 'Review p26–27 NOR2 最坏上升时间：t_r = 2.2 (2R_p C_out + R_p C_x)！千万别漏掉中间节点 C_x 的 R_p C_x 项！',
          },
        ],
        callouts: [
          {
            variant: 'pitfall',
            title: '审题警报：0.69 (ln2) 还是 2.2 还是直接用 τ？',
            body: '① 若问 **propagation delay ($t_{LH}, t_{HL}, t_{pd}$)** → 乘以 $\\ln(2) \\approx 0.693$（Review p24）；② 若问 **rise time / fall time ($t_r, t_f$)** → 乘以 $2.2$（Review p27）；③ 若题目像 Review p11 那样先定义了 $\\tau = 2 R_N C_g$ 并要求用 $\\tau$ 单位表示最坏延时 → 直接算 $R_{\\text{worst}} \\cdot C_L$ 再除以 $2 R_N C_g$（例如 $3R_p \\cdot 20C_g = 120 R_N C_g = 60\\tau$）！',
          },
        ],
        microCheck: {
          question: '一 2 输入 CMOS NOR 门，已知 $R_p = 2\\text{ k}\\Omega$，输出电容 $C_{out}=8\\text{ fF}$，两串联 PMOS 之间的内部节点电容 $C_x=2\\text{ fF}$。其最坏情况上升时间 $t_r$ 是？（Review p26–27 原题）',
          options: ['$35.2\\text{ ps}$', '$70.4\\text{ ps}$', '$79.2\\text{ ps}$', '$24.9\\text{ ps}$'],
          correctIndex: 2,
          explanation:
            '最坏上升时两个串联 PMOS 全导通：$C_x$ 经过上方 1 个 PMOS 充电（电阻 $R_p$），$C_{out}$ 经过 2 个串联 PMOS 充电（电阻 $2R_p$）。Elmore 时间常数 $= 2R_p C_{out} + R_p C_x = 4\\times 8 + 2\\times 2 = 36\\text{ ps}$，故 $t_r = 2.2 \\times 36 = 79.2\\text{ ps}$！',
        },
      },
    ],
  },
  {
    id: 'd5-logical-effort',
    courseId: 'vlsi',
    part: 'digital',
    partLabel: 'Part I · Digital CMOS',
    number: 'D5',
    titleZh: '逻辑努力 (Logical Effort) 与多级路径最优尺寸设计',
    titleEn: 'Logical Effort, Path Delay Minimization & Optimal Stages',
    lectures: 'Lecture 6 · Review p28, p50–52, Q2-4, p69 · HW Q10–Q13',
    examWeight: 'Core',
    estimatedMinutes: 15,
    summary:
      '数字 VLSI 期末压轴计算核心！掌握逻辑努力 $g$、电气努力 $h$、分支努力 $b$ 的路径乘积法，学会反推最优每级尺寸并判断何时增减反相器级数以逼近最佳单级努力 $\\hat{f} \\approx 4$。',
    objectives: [
      '熟背常见门的 $(g, p)$ 表格（INV, NANDn, NORn, MUX, XOR2）与 FO4 = $5\\tau$ 换算',
      '能完整执行逻辑努力五步解题流：$G, B, H \\to F=GBH \\to \\hat{f}=F^{1/N} \\to D=N\\hat{f}+P \\to$ 反向求各级电容尺寸',
      '会评估已有电路是否均衡并计算最优级数 $N^* \\approx \\log_4 F$（Review Q1-10 & Q2-4）',
    ],
    sections: [
      {
        id: 'le-core-equations',
        title: '1. 单级与多级逻辑努力核心公式体系',
        subtitle: '工艺无关标准化延时单位 d = d_abs / τ（1 FO4 = 5τ）',
        paragraphs: [
          '逻辑努力的精髓在于将门延时归一化为工艺无关量 $d = f + p = g \\cdot h + p$：**$g$（逻辑努力）**只取决于门拓扑（同驱动力下输入电容是单位反相器的几倍），**$h = C_{out}/C_{in}$（电气努力）**取决于扇出负载比，**$p$（寄生延时）**来自自身漏极扩散电容。',
          '对于 $N$ 级串联路径，最小时延出现在**每一级承担完全相同的级努力 $\\hat{f} = F^{1/N}$** 时！这一结论（由均值不等式直接证明）让你无需微积分即可瞬间算出全局最优延时和每一级的精确输入电容。',
        ],
        formulas: [
          {
            label: '多级路径总努力、最优单级努力与最小总延时',
            latex: 'G = \\prod g_i, \\quad B = \\prod b_i, \\quad H = \\frac{C_{\\text{out(path)}}}{C_{\\text{in(path)}}}, \\quad F = G B H',
          },
          {
            label: '最优延时与反向逐级定尺寸公式（Backward Sizing）',
            latex: '\\hat{f} = F^{1/N}, \\qquad D_{\\min} = N F^{1/N} + \\sum_{i=1}^{N} p_i, \\qquad C_{\\text{in},i} = \\frac{g_i \\cdot C_{\\text{out},i}}{\\hat{f}}',
            note: '有分支节点时 C_out,i 需乘以局部 b_i，即 C_in,i = g_i · b_i · C_onpath,i+1 / f̂！1 个 FO4 反相器延时 = 1×4 + 1 = 5τ。',
          },
        ],
        table: {
          caption: '期末试卷 Attachment I & II：常用门逻辑努力 g 与寄生延时 p（务必烂熟于心！）',
          headers: ['门类型 Gate', 'n = 1', 'n = 2', 'n = 3', 'n = 4', '通用 n 输入', '寄生延时 p'],
          rows: [
            ['Inverter', '1', '—', '—', '—', '1', '1'],
            ['NAND', '—', '4/3', '5/3', '6/3 (=2)', '(n + 2) / 3', 'n'],
            ['NOR', '—', '5/3', '7/3', '9/3 (=3)', '(2n + 1) / 3', 'n'],
            ['Tristate / MUX', '2', '2', '2', '2', '2', '2n'],
            ['XOR / XNOR', '—', '4, 4', '6, 12, 6', '8, 16, 16, 8', '—', '4 (2-in)'],
          ],
        },
        labId: 'logical-effort',
        labCaption: '自由拼装逻辑链或一键载入真题 Q2-4 / Review p28，实时体验逻辑努力优化与 Elmore 波形！',
      },
      {
        id: 'best-stages',
        title: '2. 最佳级数选择与工程直觉',
        subtitle: '对应 Review Q1-10 (Exercise 4.7) 与 HW Q12',
        bullets: [
          '**黄金法则 $\\rho \\approx 3.59 \\approx 4$**：当单级努力 $\\hat{f} \\approx 4$ 时总延时最低，因此最佳级数近似为 $N^* \\approx \\log_4 F$。',
          '**延时对级数不敏感**：只要单级努力落在 $2.4 \\sim 6$ 区间内，总延时与理论最小值偏差不超过 15%，因此在逻辑功能允许时优先保证正确的反相极性（新增缓冲器通常成对添加 2 个反相器）。',
          '**为什么 NAND 比 NOR 快？** 相同输入数 $n$ 下两者寄生延时 $p=n$ 相同，但 NOR 把慢速 PMOS 放串联导致 $g_{\\text{NOR}} = (2n+1)/3$ 远大于 $g_{\\text{NAND}} = (n+2)/3$！这就是为什么 Review p28 中 `NAND2→INV` 完胜 `INV→NOR2`。',
        ],
        microCheck: {
          question: '某 3 级逻辑路径各级的努力分别为 $12, 6, 9$，其路径总努力 $F$ 及最优建议级数为？（Review Q1-10 原题）',
          options: [
            '$F=27$，最优 2 级',
            '$F=648$，最优 4 或 5 级（末端加两级反相器缓冲后每级 $\\hat{f}=3.65$）',
            '$F=648$，保持 3 级只需重调尺寸为每级 8.65',
            '$F=216$，最优 3 级',
          ],
          correctIndex: 1,
          explanation:
            '路径总努力是乘积而非求和：$F = 12\\times 6\\times 9 = 648$。$\\log_4(648) \\approx 4.67$，故最佳级数为 4 或 5 级。为保持输出极性不变，可在末端增加一个 2 级反相器缓冲使 $N=5$，每级努力降为 $648^{1/5}=3.65$，努力延时从 27 骤降至 $5\\times 3.65 = 18.25$！',
        },
      },
    ],
  },
  {
    id: 'd6-power-pic',
    courseId: 'vlsi',
    part: 'digital',
    partLabel: 'Part I · Digital CMOS',
    number: 'D6',
    titleZh: 'CMOS 功耗分析、低功耗优化与光子集成电路 (PIC) 概览',
    titleEn: 'CMOS Power Dissipation, Leakage Scaling & Intro to PIC',
    lectures: 'Lectures 7–8 · Review p30–35, Q1-6 · HW Q14–Q16',
    examWeight: 'High',
    estimatedMinutes: 12,
    summary:
      '全面掌握动态开关功耗、短路功耗与亚阈值静态漏电公式，熟练计算各类逻辑门的活动因子 α，深入理解降压降阈值的功耗博弈（Exercise 5.2），并速览 Lecture 8 光子集成电路要点。',
    objectives: [
      '熟记 CMOS 总功耗三项式及每项的物理来源与现代芯片占比',
      '会求 XOR、NOR、NAND 等门的开关活动因子 $\\alpha = p_0 \\cdot p_1$ 及芯片级动态功耗（Review p32–35, Q1-6）',
      '能清晰论述等比例降低 $V_{DD}$ 和 $V_t$ 时动态与静态功耗的相反变化趋势（Review p31 / HW Q15）',
    ],
    sections: [
      {
        id: 'power-equations',
        title: '1. CMOS 三大功耗分量与活动因子 $\\alpha$',
        subtitle: '对应 Lecture 7 & Review p30–35, Q1-6',
        paragraphs: [
          'CMOS 电路的总功耗由**动态开关功耗 ($P_{\\text{dyn}}$)**、**短路直通功耗 ($P_{\\text{sc}}$)** 与**静态漏电功耗 ($P_{\\text{static}}$)** 组成。其中给电容 $C_L$ 充电一次从电源吸取能量 $C_L V_{DD}^2$（一半存在电容，一半消耗在 PMOS 上；放电时电容中那一半消耗在 NMOS 上），仅 **0→1 上升翻转** 才从电源取电！',
        ],
        formulas: [
          {
            label: 'CMOS 总功耗完整公式（Review p30 必背）',
            latex: 'P_{\\text{total}} = \\underbrace{\\alpha C_L V_{DD}^2 f}_{\\text{Dynamic (}\\approx 40\\text{--}70\\%\\text{)}} + \\underbrace{V_{DD} I_{\\text{peak}}(P_{0\\to 1}+P_{1\\to 0})}_{\\text{Short-circuit (}\\approx 10\\%\\text{)}} + \\underbrace{V_{DD}(I_{\\text{sub}}+I_{\\text{gate}}+I_{\\text{junct}}+I_{\\text{cont}})}_{\\text{Static Leakage (}\\approx 20\\text{--}50\\%\\text{)}}',
          },
          {
            label: '活动因子 α（0→1 翻转概率）与亚阈值漏电',
            latex: '\\alpha = p_0 \\cdot p_1 = p_1 (1 - p_1), \\qquad I_{\\text{sub}} = I_{ds0} e^{\\frac{V_{gs}-V_t}{n v_T}}\\left(1 - e^{-V_{ds}/v_T}\\right)',
            note: 'XOR2: p0=0.5, p1=0.5 → α=0.25；NOR2/NAND2: p0=0.75, p1=0.25 → α=0.1875；时钟信号每周期必上升一次 → α=1。',
          },
        ],
        labId: 'power-scaling',
        labCaption: '点击 “Ex 5.2 等比例缩降” 按钮，亲眼观察动态功耗平方下降 vs 亚阈值漏电指数飙升！',
        callouts: [
          {
            variant: 'exam',
            title: '必考简答 (Review p31 / Textbook Ex 5.2)：同比例降低 V_DD 与 V_t 会怎样？',
            body: '① **动态功耗下降**：因为 $P_{\\text{dyn}} = \\alpha C V_{DD}^2 f$ 与 $V_{DD}^2$ 成平方正比；② **静态功耗上升**：因为亚阈值漏电电流 $I_{\\text{sub}} \\propto \\exp(-V_t / n v_T)$ 对阈值电压 $V_t$ 呈**指数级敏感**，$V_t$ 降低引发的指数级漏电暴涨远远压过 $V_{DD}$ 的线性下降！',
          },
          {
            variant: 'intuition',
            title: '主流低功耗技术速查清单',
            body: '降动态功耗：**Clock Gating（时钟门控，直接把空闲模块 α 归零）**、**DVFS（动态调压调频，利用 $V_{DD}^2$ 平方红利）**、减小开关电容。降静态漏电：**Multi-$V_t$（关键路径用低 $V_t$ 保速度，非关键路径用高 $V_t$ 抑漏电）**、**Stack Effect（串联两管关断大幅降漏电）**、**Power Gating（睡眠晶体管直接切断电源轨）**与反向体偏置 (Reverse Body Bias)。',
          },
        ],
      },
      {
        id: 'pic-overview',
        title: '2. 拓展速览：光子集成电路 (PIC · Lecture 8)',
        subtitle: 'From EIC to PIC · 概念了解',
        bullets: [
          '**为何引入 PIC？** 随着电互连面临 RC 延时、串扰与焦耳热瓶颈，光子集成电路利用光波导与波分复用 (WDM) 实现超宽带宽、超低传输损耗（1.55 μm C-band 光纤通信窗口）和极低电磁干扰。',
          '**材料对比**：**InP / GaAs（直接带隙材料）** 可单片集成激光器 (DFB/DBR)、调制器 (EAM)、放大器 (SOA) 和探测器；**Silicon Photonics（硅光子，间接带隙）** 兼容成熟 CMOS 晶圆厂低成本大尺寸量产，擅长无源波导、高速调制与光互连，但难以自身发光（常采用混合集成激光源）。',
          '**InP 有源/无源单片集成四大工艺**：Butt-Joint（对接再生长，性能最优但步骤多）、SAG（选区外延生长）、QWI（量子阱混杂，低成本低损耗）、ATG（非对称双波导）。',
        ],
        microCheck: {
          question: '一 2 输入 CMOS XOR 门驱动 $12\\text{ fF}$ 负载，工作在 $100\\text{ MHz}$、$V_{DD}=2\\text{ V}$，求其动态功耗？（Review p32–34 原题）',
          options: ['$0.9\\,\\mu\\text{W}$', '$1.2\\,\\mu\\text{W}$', '$2.4\\,\\mu\\text{W}$', '$4.8\\,\\mu\\text{W}$'],
          correctIndex: 1,
          explanation:
            'XOR 门输出为 0 和 1 的概率均为 $0.5$，故 $\\alpha = 0.5\\times 0.5 = 0.25$。代入 $P_{\\text{dyn}} = \\alpha C V_{DD}^2 f = 0.25 \\times 12\\times 10^{-15} \\times 2^2 \\times 100\\times 10^6 = 1.2\\,\\mu\\text{W}$。',
        },
      },
    ],
  },
];
