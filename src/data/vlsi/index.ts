import { CoursePartConfig, LabMetaItem } from '../../types/course';
import { DIGITAL_VLSI_CHAPTERS } from './digitalChapters';
import { ANALOG_VLSI_CHAPTERS } from './analogChapters';
import { VLSI_FORMULAS } from './formulas';
import { VLSI_FLASHCARDS } from './flashcards';
import { VLSI_EXAM_ANALYTICS, VLSI_EXAM_QUESTIONS } from './examBank';

export const VLSI_CHAPTERS = [...DIGITAL_VLSI_CHAPTERS, ...ANALOG_VLSI_CHAPTERS];
export {
  DIGITAL_VLSI_CHAPTERS,
  ANALOG_VLSI_CHAPTERS,
  VLSI_FORMULAS,
  VLSI_FLASHCARDS,
  VLSI_EXAM_QUESTIONS,
  VLSI_EXAM_ANALYTICS,
};

export const VLSI_PARTS: CoursePartConfig[] = [
  {
    id: 'digital',
    label: 'PART I · DIGITAL CMOS',
    titleZh: 'Part I · 数字 CMOS VLSI 设计',
    subtitle: 'Weste & Harris · Lectures 1–8 · 期末数字大题与概念题全覆盖',
    accent: 'primary',
  },
  {
    id: 'analog',
    label: 'PART II · ANALOG CMOS',
    titleZh: 'Part II · 模拟 CMOS 集成电路设计',
    subtitle: 'Dr. Xicong Li / Behzad Razavi · Lectures 11–20 · 放大器、电流镜、差分对与运放',
    accent: 'indigo',
  },
];

export const VLSI_LAB_META: LabMetaItem[] = [
  {
    id: 'fabrication-mask',
    courseId: 'vlsi',
    part: 'digital',
    titleZh: 'CMOS 6 层掩膜与制造工艺动画',
    titleEn: '6-Mask Layout & Fab Process Stepper',
    subtitle: '逐层拆解反相器剖面/俯视版图与 FOX/Channel-Stop/Vt 注入（Q1-4, Q1-5）',
    chapterId: 'd1-fabrication-cmos',
    tags: ['6 Masks', 'FOX', 'Channel-Stop', 'Q1-4'],
  },
  {
    id: 'pass-and-gate',
    courseId: 'vlsi',
    part: 'digital',
    titleZh: '传输管强弱 0/1 与复合门 Sizing',
    titleEn: 'Pass-Transistor & Compound Gate Sizing',
    subtitle: '实时演示阈值跌落 (Q1-7, Q1-8) 与 PUN/PDN 导通电流流向和尺寸计算',
    chapterId: 'd1-fabrication-cmos',
    tags: ['Pass-Transistor', 'PUN/PDN', 'Sizing', 'Q2-1'],
  },
  {
    id: 'euler-stick',
    courseId: 'vlsi',
    part: 'digital',
    titleZh: '欧拉路径与 Stick Diagram 构造器',
    titleEn: 'Animated Euler Path → Stick Diagram',
    subtitle: '分步演示 Review p14、OAI22、CLA 及 2023/2024/2025 期末真题 Q2 零断开棒图和 λ² 面积估算',
    chapterId: 'd2-stick-sizing',
    tags: ['Euler Path', 'Stick Diagram', 'Area λ²', '2025 Q2'],
  },
  {
    id: 'mosfet-physics',
    courseId: 'vlsi',
    part: 'digital',
    titleZh: 'MOSFET 沟道夹断、体效应与 I–V 曲线',
    titleEn: 'MOSFET Cross-Section, Body Effect & I–V',
    subtitle: '拖动 VGS/VDS/VSB/λ，实时观察反型沟道夹断、耗尽层变宽与三区栅电容分配',
    chapterId: 'd3-mosfet-nonideal',
    tags: ['Shockley I-V', 'Body Effect', 'Pinch-off', 'Gate Cap'],
  },
  {
    id: 'inverter-vtc',
    courseId: 'vlsi',
    part: 'digital',
    titleZh: '反相器 VTC、尺寸偏移与噪声容限',
    titleEn: 'CMOS Inverter VTC, Skewing & Noise Margins',
    subtitle: '实时求解 A–E 五区、动态标注 NM_L/NM_H/I_DD 峰值并叠加真题 Q1-3 五曲线',
    chapterId: 'd4-inverter-vtc-rc',
    tags: ['VTC', 'V_inv', 'Noise Margin', 'Q1-3'],
  },
  {
    id: 'logical-effort',
    courseId: 'vlsi',
    part: 'digital',
    titleZh: '逻辑努力优化器 & NOR2 Elmore 波形',
    titleEn: 'Logical Effort Optimizer & Elmore Delay',
    subtitle: '一键加载真题 Q2-4/Review p28 自动反推尺寸，并可视化 NOR2 含 Cx 上升曲线',
    chapterId: 'd5-logical-effort',
    tags: ['Logical Effort', 'FO4', 'Elmore', 'Q2-4'],
  },
  {
    id: 'power-scaling',
    courseId: 'vlsi',
    part: 'digital',
    titleZh: 'CMOS 功耗构成与 V_DD/V_t 缩降博弈',
    titleEn: 'Dynamic vs Subthreshold Leakage Tradeoff',
    subtitle: '一键模拟 Exercise 5.2 同降 V_DD 与 V_t，直观看到漏电指数暴涨',
    chapterId: 'd6-power-pic',
    tags: ['Dynamic Power', 'Leakage', 'Activity α', 'Ex 5.2'],
  },
  {
    id: 'analog-amplifier',
    courseId: 'vlsi',
    part: 'analog',
    titleZh: '六大单级 MOS 放大器 & Cascode 实验室',
    titleEn: 'CS, SF, CG & Cascode Explorer',
    subtitle: '动态对比电阻/二极管/电流源/退化/源随/Cascode 的 Av、Rout 与摆幅裕度',
    chapterId: 'a2-single-stage-amps',
    tags: ['CS', 'Source Follower', 'Cascode', 'Headroom'],
  },
  {
    id: 'diff-pair',
    courseId: 'vlsi',
    part: 'analog',
    titleZh: '差分对电流转向动画 & 半电路法',
    titleEn: 'Differential Pair Steering & Half-Circuit',
    subtitle: '拖动 ΔVin 观察尾电流分配，切换 DM 虚地与 CM 2R_SS 实时算 CMRR',
    chapterId: 'a3-mirrors-diffpair',
    tags: ['Diff-Pair', 'Steering', 'Half-Circuit', 'CMRR'],
  },
  {
    id: 'frequency-opamp',
    courseId: 'vlsi',
    part: 'analog',
    titleZh: '密勒效应波特图 & 五大 Op-Amp 矩阵',
    titleEn: 'Miller Bode Plot & Op-Amp Comparison',
    subtitle: '拖动 C_GD 观察主极点左移与 RHP 零点，交互对比五种运放拓扑性能指标',
    chapterId: 'a4-freq-opamp',
    tags: ['Miller', 'Bode Plot', 'RHP Zero', 'Op-Amp'],
  },
];

export function getVlsiChapterById(id: string) {
  return VLSI_CHAPTERS.find((c) => c.id === id);
}
