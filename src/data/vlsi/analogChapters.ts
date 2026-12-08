import { ChapterData } from '../../types/course';

export const ANALOG_VLSI_CHAPTERS: ChapterData[] = [
  {
    id: 'a1-analog-mos-small-signal',
    courseId: 'vlsi',
    part: 'analog',
    partLabel: 'Part II · Analog CMOS',
    number: 'A1',
    titleZh: '模拟 MOS 物理特性、跨导与完整小信号模型',
    titleEn: 'Analog MOS Device Physics, Transconductance & Small-Signal Model',
    lectures: 'Analog Lect 11–12 (Dr. Xicong Li / Razavi Ch.2)',
    examWeight: 'Core',
    estimatedMinutes: 12,
    summary:
      '打通模拟 IC 分析的底层地基：熟练切换跨导 $g_m$ 的三种等价形式，掌握由体效应引入的背栅跨导 $g_{mb}$、由沟道长度调制引入的输出电阻 $r_O$、本征增益 $g_m r_O$ 及低频/高频小信号等效电路。',
    objectives: [
      '根据题目固定变量（固定 $W/L$、固定 $I_D$ 或固定 $V_{ov}$）瞬间选对最合适的 $g_m$ 表达式',
      '准确画出含体效应受控源 $g_{mb} v_{bs}$ 与 $r_O$ 的 NMOS/PMOS 完整小信号 $\\pi$ 模型',
      '理解二极管连接 MOS 管的等效阻抗 $1/(g_m + g_{mb}) \\parallel r_O$ 与高频寄生电容分布',
    ],
    sections: [
      {
        id: 'gm-three-forms',
        title: '1. 跨导 $g_m$ 三大表达形式与本征增益',
        subtitle: 'Razavi Ch.2 模拟设计第一核心工具',
        paragraphs: [
          '在模拟集成电路中，MOSFET 工作在**饱和区**作为压控电流源。小信号跨导 $g_m = \\partial I_D / \\partial V_{GS}$ 刻画了输入栅压微小变化转化为漏极电流变化的能力。掌握它的**三种等价形式**至关重要，因为不同设计约束下 $g_m$ 随 $W/L$ 或 $I_D$ 的变化趋势完全不同！',
        ],
        formulas: [
          {
            label: '饱和区跨导 g_m 的三种等价形式（必背！）',
            latex: 'g_m = \\mu_n C_{ox}\\frac{W}{L}(V_{GS}-V_{TH}) = \\sqrt{2\\mu_n C_{ox}\\frac{W}{L}I_D} = \\frac{2 I_D}{V_{GS}-V_{TH}}',
            note: '固定 V_ov → g_m ∝ W/L；固定 I_D → g_m ∝ √(W/L)；固定 W/L → g_m ∝ √I_D。第三式 g_m/I_D = 2/V_ov 是低功耗设计黄金比！',
          },
          {
            label: '输出电阻 r_O、体跨导 g_mb 与单管本征增益',
            latex: 'r_O = \\left(\\frac{\\partial I_D}{\\partial V_{DS}}\\right)^{-1} \\approx \\frac{1}{\\lambda I_D}, \\qquad g_{mb} = \\eta g_m = \\frac{\\gamma}{2\\sqrt{2\\Phi_F + V_{SB}}} g_m, \\qquad A_{\\text{intrinsic}} = g_m r_O = \\frac{2}{\\lambda V_{ov}}',
            note: '由于 λ ∝ 1/L，增大沟道长度 L 可显著提高 r_O 与本征增益 g_m r_O（代价是寄生电容变大、速度变慢）。',
          },
        ],
        callouts: [
          {
            variant: 'pitfall',
            title: 'PMOS 的小信号模型方向怎么画？',
            body: '记住 Razavi 的极简口诀：**PMOS 与 NMOS 的小信号等效电路拓扑完全一模一样！** 无需翻转任何电流源方向或改变符号——因为交流小信号叠加后，栅压升高 $v_g > 0$ 使 PMOS 的 $V_{SG}$ 减小、向下的漏电流减小（等价于向上的小信号电流或从漏流向源的 $g_m v_{gs}$），与 NMOS 数学形式完全一致！',
          },
          {
            variant: 'exam',
            title: '近 3 年真题高频：互补推挽小信号互推、CLM 与端口阻抗（2023 Q3b / 2024 Q3a & Q4a-b）',
            body: '① **互补推挽 CMOS 反相器共源级**：NMOS $M_1$（源接地）与 PMOS $M_2$（源接 $V_{DD}$）共栅接 $V_{in}$、共漏接 $V_{out}$，交流下两管完全并联，总跨导叠加得 $A_v = -(g_{m1}+g_{m2})(r_{O1}\\parallel r_{O2})$（2023 Q3b 考顺推、2024 Q3a 考逆推！）。② **CLM 缓解三大招**：增大沟道长度 $L$（$\\lambda \\propto 1/L$）、Cascode 屏蔽漏压波动、Gain-Boosting。③ **端口阻抗测量三步法**：独立输入置零（交流接地）→ 输出施测试源 $V_X$ 求 $R_{out} = V_X/I_X$；对 CS 级 $R_{out}=R_D\\parallel r_O$，增大 $R_{out}$ 虽提高增益 $|A_v|=g_m R_{out}$，却同比例拉低输出极点 $\\omega_p = 1/(R_{out}C_L)$（增益-带宽权衡！）。',
          },
        ],
        microCheck: {
          question: '在保持偏置电流 $I_D$ 不变的条件下，将饱和区 MOSFET 的沟道宽度 $W$ 增大为原来的 4 倍（$L$ 不变），其跨导 $g_m$ 与过驱动电压 $V_{ov}$ 如何变化？',
          options: [
            '$g_m$ 变为 4 倍，$V_{ov}$ 不变',
            '$g_m$ 变为 2 倍，$V_{ov}$ 变为 $1/2$',
            '$g_m$ 变为 2 倍，$V_{ov}$ 变为 $1/4$',
            '$g_m$ 不变，$V_{ov}$ 变为 $1/2$',
          ],
          correctIndex: 1,
          explanation:
            '因 $I_D$ 固定，选用第二式 $g_m = \\sqrt{2\\mu C_{ox}(W/L)I_D}$ 可知 $W \\times 4 \\Rightarrow g_m \\times 2$；再由 $g_m = 2I_D / V_{ov}$ 可得 $V_{ov}$ 减半！',
        },
      },
    ],
  },
  {
    id: 'a2-single-stage-amps',
    courseId: 'vlsi',
    part: 'analog',
    partLabel: 'Part II · Analog CMOS',
    number: 'A2',
    titleZh: '单级 MOS 放大器：共源 (CS)、源随 (SF)、共栅 (CG) 与共源共栅 (Cascode)',
    titleEn: 'Single-Stage Amplifiers: CS, Source Follower, CG & Cascode',
    lectures: 'Analog Lect 13–14 (Razavi Ch.3)',
    examWeight: 'Core',
    estimatedMinutes: 18,
    summary:
      '模拟期末计算题重头戏！用统一引理 $A_v = -G_m R_{out}$ 串起六种单级放大拓扑，直观掌握源极负反馈如何放大输出阻抗、源随器的低阻缓冲特性，以及 Cascode 用额外 1 个 $V_{ov}$ 摆幅换取 $g_m r_O^2$ 超高增益的权衡。',
    objectives: [
      '能用 $A_v = -G_m R_{out}$ 速算各种负载（电阻、二极管、电流源、源极退化）下的共源级增益与阻抗',
      '记住源随器增益 $<1$、输出阻抗 $\\approx 1/(g_m+g_{mb})$ 以及共栅级低输入阻抗、同相放大的特性',
      '精通 Cascode 级联阻抗公式 $R_{out} \\approx (g_{m2}+g_{mb2})r_{O2}r_{O1}$ 及其直流偏置裕度条件',
    ],
    sections: [
      {
        id: 'cs-sf-cg-cascode',
        title: '1. 统一小信号公式表与互动拓扑实验室',
        subtitle: '万能引理：Av = -Gm · Rout（线性电路小信号电压增益）',
        paragraphs: [
          '分析复杂单级放大器不必每次硬解 KCL 方程，直接应用 **Razavi 核心引理 $A_v = -G_m R_{out}$**：先将输出端交流接地求出短路跨导 $G_m = i_{out}/v_{in}$，再将输入端交流接地求出输出节点总阻抗 $R_{out}$，相乘即得精确增益！',
        ],
        table: {
          caption: '四大基本单级放大拓扑及 Cascode 关键小信号参数速查',
          headers: ['拓扑结构', '输入阻抗 R_in', '输出阻抗 R_out', '电压增益 A_v', '核心优缺点'],
          rows: [
            ['CS + 电阻负载 R_D', '∞', 'R_D ∥ r_O', '-g_m (R_D ∥ r_O)', '最基础；增益与直流压降/摆幅冲突'],
            ['CS + 二极管负载 M2', '∞', '(1/(g_m2+g_mb2)) ∥ r_O1 ∥ r_O2', '≈ -√[(W/L)1/(W/L)2] / (1+η)', '线性度高、工艺无关；增益低且损 V_TH'],
            ['CS + 源极退化 R_S', '∞', '[1 + (g_m+g_mb)r_O]R_S + r_O', '-g_m R_D / (1 + g_m R_S) (λ=0)', '牺牲增益换高线性度与超高 R_out'],
            ['Source Follower (CD)', '∞', '1 / (g_m + g_mb + 1/r_O)', 'g_m R_L / [1 + (g_m+g_mb)R_L] < 1', '极低 R_out 作缓冲器；体效应致非线性'],
            ['Common-Gate (CG)', '(r_O + R_D) / [1+(g_m+g_mb)r_O] ≈ 1/(g_m+g_mb)', '[1+(g_m+g_mb)r_O]R_S + r_O', '+(g_m+g_mb)R_D (λ=0)', '同相放大、低输入阻抗、无密勒效应'],
            ['Cascode (CS + CG)', '∞', '≈ (g_m2 + g_mb2) r_O2 r_O1', '≈ -g_m1 · [(g_m2+g_mb2)r_O2 r_O1 ∥ R_load]', '输出阻抗提升 g_m r_O 倍；损失额外 V_ov 摆幅'],
          ],
        },
        labId: 'analog-amplifier',
        labCaption: '切换 6 种单级放大拓扑，调节 gm / rO / RD / η，实时对比增益、输出阻抗与电压裕度！',
        callouts: [
          {
            variant: 'intuition',
            title: '为什么 Cascode 既能飙升增益又能抑制密勒效应？',
            body: '上管 $M_2$（共栅管）的源极阻抗极低（$\\approx 1/g_{m2}$），把下管 $M_1$ 漏极节点 $X$ 的电压摆幅牢牢“屏蔽”在极小范围内（$A_{v,X} = -g_{m1}/g_{m2} \\approx -1$）！因此：① 从输出端往里看，$v_{out}$ 的波动几乎传不到 $M_1$ 漏极，故 $R_{out}$ 暴增 $(g_{m2} r_{O2})$ 倍；② $M_1$ 的 $C_{GD1}$ 两端增益仅为 $-1$，密勒电容从 $(1+|A_v|)C_{GD}$ 锐减为 $2 C_{GD}$，高频带宽大增！',
          },
          {
            variant: 'exam',
            title: 'Cascode 直流偏置最小压降条件',
            body: '为保证 $M_1$ 与 $M_2$ 同时处于饱和区，需满足 $V_X \\ge V_{ov1}$ 且 $V_{out} \\ge V_{ov1} + V_{ov2}$。因此栅偏压 $V_b = V_X + V_{GS2} \\ge V_{ov1} + V_{ov2} + V_{TH2}$。每增加一层堆叠管，最小输出下限抬高一个 $V_{ov}$。',
          },
        ],
        microCheck: {
          question: '将源极退化电阻 $R_S$ 换成一个处于饱和区的 NMOS 管 $M_1$（输出电阻 $r_{O1}$），从上方共栅管 $M_2$ 漏极向下看去的小信号输出阻抗约等于？',
          options: [
            '$r_{O1} + r_{O2}$',
            '$r_{O1} \\parallel r_{O2}$',
            '$(g_{m2} + g_{mb2}) r_{O2} r_{O1}$',
            '$1 / (g_{m2} + g_{mb2})$',
          ],
          correctIndex: 2,
          explanation:
            '这正是 Cascode 结构的核心推导！将源极退化公式 $R_{out} = [1 + (g_{m2}+g_{mb2})r_{O2}]R_S + r_{O2}$ 中的 $R_S$ 代换为 $r_{O1}$，立即得到 $R_{out} \\approx (g_{m2}+g_{mb2})r_{O2}r_{O1}$。',
        },
      },
    ],
  },
  {
    id: 'a3-mirrors-diffpair',
    courseId: 'vlsi',
    part: 'analog',
    partLabel: 'Part II · Analog CMOS',
    number: 'A3',
    titleZh: '电流镜 (Current Mirrors) 与差分放大器 (Differential Amplifiers)',
    titleEn: 'Current Mirrors, Active Loads (5T OTA) & Differential Pairs',
    lectures: 'Analog Lect 15 & Lect 17–18 (Razavi Ch.4–5)',
    examWeight: 'Core',
    estimatedMinutes: 16,
    summary:
      '理解模拟集成电路的“供血系统”（基本电流镜、低电压宽摆幅 Cascode 电流镜）与核心输入级（差分对大信号尾电流转向、半电路法求解差模/共模增益、CMRR 及五管有源电流镜 OTA）。',
    objectives: [
      '掌握电流镜比例复制公式、CLM 失配误差消除法（Cascode 电流镜）及宽摆幅 $V_b$ 偏置技巧',
      '熟练分析差分对大信号完全转向电压 $\\Delta V_{in1}$ 及输入共模范围 $V_{in,CM}$ 上下界',
      '能运用半电路法 (Half-Circuit) 迅速计算差模增益 $A_{DM}$、共模增益 $A_{CM}$、CMRR 与 5T OTA 单端输出增益',
    ],
    sections: [
      {
        id: 'current-mirrors',
        title: '1. 基本电流镜、Cascode 电流镜与 5T 有源负载 OTA',
        subtitle: 'Analog Lect 15 核心要点',
        paragraphs: [
          '基本电流镜利用两管共栅共源 ($V_{GS1}=V_{GS2}$) 且沟道长度 $L$ 相同，实现电流精确按宽度比例复制 $I_{out} = I_{REF}\\frac{(W/L)_2}{(W/L)_1}$。但受沟道长度调制影响，若 $V_{DS2} \\ne V_{DS1}$，会产生误差 $\\frac{1+\\lambda V_{DS2}}{1+\\lambda V_{DS1}}$。',
          '为消除 $V_{DS}$ 差异并大幅提高电流源内阻，引入 **Cascode 电流镜**：用上管钳位下管漏极电位，但传统自偏置 Cascode 会浪费一个 $V_{TH}$ 裕度（最小输出压降达 $V_{TH}+2V_{ov}$）。采用**低电压宽摆幅偏置（将 $V_b$ 设为 $V_{TH} + 2V_{ov}$）** 可把最小输出电压压缩到理论极限 **$2V_{ov}$**！',
        ],
        formulas: [
          {
            label: '电流镜比例复制 & 5T OTA（有源电流镜差分对）小信号增益',
            latex: '\\frac{I_{out}}{I_{REF}} = \\frac{(W/L)_2}{(W/L)_1} \\cdot \\frac{1 + \\lambda V_{DS2}}{1 + \\lambda V_{DS1}}, \\qquad A_{v,\\text{5T-OTA}} = g_{mN}(r_{ON} \\parallel r_{OP})',
            note: '有源电流镜把双端差分电流精准镜像叠加到单端输出节点，增益与双端输出完全相同，没有损失一半增益！',
          },
        ],
      },
      {
        id: 'diff-pair-analysis',
        title: '2. 差分对大信号转向、半电路法与共模抑制比 (CMRR)',
        subtitle: 'Analog Lect 17–18 核心推导',
        paragraphs: [
          '相比单端电路，差分架构拥有**极强的环境/电源共模噪声抑制能力**、**翻倍的输出峰值摆幅**以及**更简化的级间偏置**。通过尾电流源 $I_{SS}$ 约束 $I_{D1} + I_{D2} = I_{SS}$，输入共模电平在一定范围内变化时两管电流保持恒定。',
          '小信号分析的杀手锏是**对称半电路法 (Half-Circuit Concept)**：施加纯差模信号 ($+v_{id}/2, -v_{id}/2$) 时，公共尾节点 P 电位恒定不动，成为**交流虚地 (Virtual Ground)**；施加纯共模信号 ($v_{icm}, v_{icm}$) 时，尾电流源内阻 $R_{SS}$ 沿对称轴劈开成两个并联的 **$2 R_{SS}$**，化为两个带源极负反馈的共源半电路！',
        ],
        formulas: [
          {
            label: '差分对全转向输入电压 ΔV_in1 与差模增益',
            latex: '\\Delta V_{in1} = \\sqrt{\\frac{2 I_{SS}}{\\mu_n C_{ox}(W/L)}} = \\sqrt{2}\\,V_{ov,\\text{eq}}, \\qquad A_{DM} = -g_m (R_D \\parallel r_O)',
            note: '当 |V_in1 - V_in2| ≥ ΔV_in1 时，一侧管子彻底关断，全部尾电流 I_SS 流向另一侧。',
          },
          {
            label: '有限尾阻与失配时的共模增益与 CMRR',
            latex: 'A_{CM,\\text{single}} = -\\frac{R_D}{\\frac{1}{g_m} + 2 R_{SS}}, \\qquad A_{CM\\to DM} \\approx -\\frac{\\Delta g_m \\cdot R_D}{1 + 2 g_m R_{SS}}, \\qquad \\text{CMRR} = \\left|\\frac{A_{DM}}{A_{CM}}\\right|',
          },
        ],
        labId: 'diff-pair',
        labCaption: '拖动 ΔV_in 观察尾电流左右转向动画，或切换到半电路法直观对比 DM 虚地与 CM 2R_SS！',
        callouts: [
          {
            variant: 'exam',
            title: '差分对输入共模电压范围 (ICMR) 边界公式',
            body: '下限保证尾电流源 $M_{SS}$ 与输入管 $M_{1,2}$ 饱和：$V_{in,CM,\\min} = V_{GS1} + V_{ov,SS} = V_{TH1} + V_{ov1} + V_{ov,SS}$；上限保证输入管 $M_{1,2}$ 不掉入线性区：$V_{in,CM,\\max} = V_{DD} - \\frac{I_{SS}}{2} R_D + V_{TH1}$。',
          },
          {
            variant: 'exam',
            title: '2022–2025 连年真题压轴：差分对与 Cascode 设计改动灵敏度速查',
            body: '① **仅加倍 $W$（$I_{SS}$ 恒定）**：$g_m = \\sqrt{\\mu C_{ox}(W/L)I_{SS}} \\propto \\sqrt{W}$ 增为 $\\sqrt{2}\\times$，$|A_v|$ 增为 $\\sqrt{2}\\times$（2024 Q3c / 2025 Q3a）。② **同时加倍 $W$ 与 $I_{SS}$**：$g_m \\propto \\sqrt{W I_{SS}}$ 翻倍 ($2\\times$)，$|A_v|$ 翻倍（注意 $R_d$ 直流压降翻倍挤压裕度）。③ **升高温度 $T$（$R_d$ 恒定）**：硅载流子迁移率 $\\mu \\propto T^{-3/2}$ 下降，致 $g_m$ 与增益均**下降**！④ **两漏极跨接电阻 $R_1$（2022 Q3d）**：差模中点虚地，半电路负载变为 $R_D \\parallel (R_1/2)$！⑤ **Telescopic Cascode 电流减半（2022 Q4d）**：$g_m \\propto I_D^{1/2}$ 且 $r_O \\propto I_D^{-1}$，故 $|A_v| \\propto g_m^2 r_O^2 \\propto 1/I_D$，**$I_D$ 减半反而让增益严格翻倍 ($2\\times$)**！',
          },
        ],
        microCheck: {
          question: '对于理想完全对称的电阻负载差分放大器，当尾电流源具有有限输出电阻 $R_{SS}$ 且取**单端输出**时，共模半电路中每个输入管源极等效串联的负反馈电阻为？',
          options: ['$0$（交流虚地）', '$R_{SS} / 2$', '$R_{SS}$', '$2 R_{SS}$'],
          correctIndex: 3,
          explanation:
            '两个并联的 $2 R_{SS}$ 等效为 $R_{SS}$。共模输入时两支路完全对称、无横向电流，故可沿对称面切开，每半边电路的源极各串联一个 $2 R_{SS}$！',
        },
      },
    ],
  },
  {
    id: 'a4-freq-opamp',
    courseId: 'vlsi',
    part: 'analog',
    partLabel: 'Part II · Analog CMOS',
    number: 'A4',
    titleZh: '放大器频率响应、密勒效应与 CMOS 运算放大器架构',
    titleEn: 'Frequency Response, Miller Effect & Operational Amplifiers',
    lectures: 'Analog Lect 19 & Lect 20 (Razavi Ch.6 & Ch.9)',
    examWeight: 'High',
    estimatedMinutes: 16,
    summary:
      '吃透高频小信号分析（节点关联法、密勒定理与密勒倍增、共源级右半平面零点 $\\omega_z = +g_m/C_{GD}$），并全面对比单级、套筒式、折叠式、两级运放与增益自举 (Gain-Boosting) 五大 Op-Amp 架构的性能权衡。',
    objectives: [
      '熟练使用密勒定理拆分跨接电容 $C_F$ 并准确写出共源级主极点、次极点与 RHP 零点公式',
      '对比 CS、CG、Source Follower 与 Cascode 各自的高频带宽优势（为何 Cascode 削弱密勒效应）',
      '能在考试大题中熟练计算套筒式/折叠式/两级运放的直流增益、输出摆幅并比较五大运放拓扑优劣',
    ],
    sections: [
      {
        id: 'miller-and-bode',
        title: '1. 密勒定理 (Miller Theorem) 与共源级高频极零点',
        subtitle: 'Analog Lect 19 重点',
        paragraphs: [
          '如果电路中所有电容都一端接地，每个节点独立贡献一个极点 $\\omega_{p,j} = 1/(R_j C_j)$。但共源放大器的栅漏电容 $C_{GD}$ 跨接在输入与反相输出端之间（浮地电容），借助**密勒定理**可将其拆分为输入与输出对地电容——输入端被放大了 **$(1 + |A_v|)$ 倍**，称为**密勒倍增效应 (Miller Multiplication)**，往往把输入极点拉得很低而限制带宽！',
          '需要特别注意：**密勒近似会遗漏高频零点！** 直接列写 CS 级小信号传递函数会发现存在一个位于复平面右半边的 **RHP Zero $\\omega_z = +g_m / C_{GD}$**（源于信号经 $C_{GD}$ 直接前馈到输出端，与主反相放大路径在高频相消）。',
        ],
        formulas: [
          {
            label: '密勒等效电容拆分（反相放大器 A_v < 0）',
            latex: 'C_{\\text{in},M} = C_F(1 - A_v) = C_F(1 + |A_v|), \\qquad C_{\\text{out},M} = C_F\\left(1 - \\frac{1}{A_v}\\right) = C_F\\left(1 + \\frac{1}{|A_v|}\\right)',
          },
          {
            label: '共源级直接分析主极点、次极点与右半平面零点',
            latex: '\\omega_{p1} \\approx \\frac{1}{R_S\\left[C_{GS} + (1 + g_m R_D)C_{GD}\\right] + R_D(C_{GD}+C_{DB})}, \\qquad \\omega_z = +\\frac{g_m}{C_{GD}}',
            note: '一阶单极点系统增益带宽积 GBW = |A_v0| · f_3dB = f_u；主极点近似要求 ω_p1 ≪ ω_p2。',
          },
        ],
        labId: 'frequency-opamp',
        labCaption: '调节 C_GD 观察密勒倍增把波特图主极点向左拉动，或切换至 Op-Amp 架构权衡矩阵！',
        callouts: [
          {
            variant: 'exam',
            title: '2025 Q4 (25 分压轴) & 2024 Q3b：两级级联共源波特图、-3 dB vs -6 dB 带宽与稳定性',
            body: '两级完全相同共源级级联：$H(s) = \\frac{(g_m R_d)^2}{(1+s R_d C_L)^2}$，在单级极点 $\\omega_p = 1/(R_d C_L)$ 处每级各降 $-3\\text{ dB}$，总增益降 **$-6\\text{ dB}$**！因此真正的总 $-3\\text{ dB}$ 带宽缩窄为 $\\omega_{-3\\text{dB}} = \\sqrt{\\sqrt{2}-1}\\,\\omega_p \\approx 0.6436\\,\\omega_p$。闭环稳定性由**增益交越 $\\omega_{GX}$**（$|H|=1$）与**相位交越 $\\omega_{PX}$**（$\\angle H=-180^\\circ$）决定：须满足 $\\omega_{GX} < \\omega_{PX}$，相位裕度 $\\text{PM} = 180^\\circ + \\angle H(j\\omega_{GX}) > 0$（工程推荐 $\\ge 60^\\circ$）。另注意源随器用密勒定理得输入电容自举缩小为 $C_{in} = C_{GS}\\frac{g_{mb}}{g_m+g_{mb}}$（2018 Q5）。',
            formula: '\\omega_{-6\\text{dB}} = \\omega_p = \\frac{1}{R_d C_L}, \\qquad \\omega_{-3\\text{dB}} = \\sqrt{\\sqrt{2}-1}\\,\\omega_p \\approx 0.6436\\,\\omega_p, \\qquad \\text{PM} = 180^\\circ + \\angle H(j\\omega_{GX})',
          },
        ],
      },
      {
        id: 'opamp-architectures',
        title: '2. 五大 CMOS 运放架构、增益自举、带隙基准与精密匹配版图',
        subtitle: 'Analog Lect 20 + 2023/2024 真题必考 Bandgap Reference',
        paragraphs: [
          '现代模拟设计的核心矛盾在于 **Gain（精度）× Bandwidth（速度）× Swing（摆幅）× Power（功耗）** 的四方博弈。单级 5T OTA 摆幅好、速度快但增益太低；套筒式 Cascode 用最低功耗实现高增益但 5 管堆叠严重挤压摆幅；折叠式 Cascode 解放了输入共模与一定摆幅但多消耗一条支路电流；两级运放靠第二级 CS 实现轨到轨大摆幅，但必须密勒补偿稳定；**增益自举 (Gain-Boosting)** 用辅助运放 $A_1$ 负反馈提升 Cascode 管跨导 $g_m \\to (A_1+1)g_m$，在不增加堆叠层数的前提下让输出阻抗飙升至 $(A_1+1)g_m r_O^2$！',
          '**2023 Q4(d) & 2024 Q4(c) 连续重现 · 带隙基准电压源 (Bandgap Voltage Reference)**：利用正偏 PN 结电压 $V_{BE}$ 的**负温度系数 (CTAT，约 $-1.5$ 至 $-2\\text{ mV/K}$)** 与两不同电流密度结压差 $\\Delta V_{BE} = V_T \\ln n = \\frac{kT}{q}\\ln n$ 的**正温度系数 (PTAT)** 加权抵消，在室温处满足 $\\partial V_{REF}/\\partial T = 0$，合成极其稳定的 **$V_{REF} \\approx 1.2\\text{ V}$**！而在模拟版图匹配（如 2018 Q4 精密电容比 $C_1/C_2=10/2$）中，务必遵循**单位单元阵列 (Unit Cells) + 共质心对称 (Common-Centroid) + 外围虚拟保护环 (Dummy Ring)** 三大铁律。',
        ],
        formulas: [
          {
            label: '增益自举 Cascode 输出阻抗 & 闭环增益误差关系 (Lect 20 Ex 9.1)',
            latex: 'R_{\\text{out,GB}} \\approx (A_1 + 1)\\,g_{m2} r_{O2} r_{O1}, \\qquad \\frac{V_{out}}{V_{in}} = \\frac{1}{\\beta}\\cdot\\frac{1}{1 + \\frac{1}{\\beta A_0}} \\implies \\text{Gain Error} \\approx \\frac{1}{\\beta A_0}',
            note: '要让闭环标称增益 10 (β=0.1) 的精度误差小于 1%，需开环直流增益 A_0 > 1/(0.1×0.01) = 1000 (60 dB)！',
          },
          {
            label: '带隙基准电压源零温漂合成公式（2023 Q4d & 2024 Q4c 原题！）',
            latex: 'V_{REF} = V_{BE}\\;(\\text{CTAT}) + K\\frac{kT}{q}\\ln n\\;(\\text{PTAT}) \\approx 1.20\\text{–}1.25\\text{ V}',
            note: 'CTAT 温漂约 -2 mV/K，PTAT 中 k/q ≈ +0.086 mV/K，选取 K·ln(n) ≈ 23 即可实现一阶零温漂！',
          },
        ],
        microCheck: {
          question: '若系统同时要求**超高直流增益 (>80 dB)** 与 **最大输出电压摆幅（接近轨到轨）**，应优先选用哪种 CMOS 运放架构？',
          options: [
            '单级 5-Transistor OTA',
            'Telescopic Cascode（套筒式）',
            'Two-Stage Op-Amp（两级运放，第二级为共源级）',
            '单级源极跟随器',
          ],
          correctIndex: 2,
          explanation:
            '两级运放把“高增益”分配给两级级联（$A_{v1}\\cdot A_{v2}$），而把输出级做成仅两管堆叠的普通共源级，从而获得高达 $V_{DD} - 2V_{ov}$ 的最大输出摆幅！代价是需要密勒补偿电容来确保闭环稳定。',
        },
      },
    ],
  },
];
