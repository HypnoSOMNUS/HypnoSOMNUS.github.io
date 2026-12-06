import { CourseMeta } from '../types/course';

export const COURSES: CourseMeta[] = [
  {
    id: 'vlsi',
    code: 'UESTC · EEE · VLSI',
    titleEn: 'CMOS VLSI Design',
    titleZh: '超大规模集成电路设计',
    term: '2026–2027 · Final Review',
    status: 'active',
    accent: 'teal',
    tagline:
      '涵盖数字 CMOS 工艺/版图/静态与瞬态分析/逻辑努力/功耗优化，以及模拟 MOS 放大器/电流镜/差分对/频率响应与运算放大器全套交互仿真实验室。',
    overviewSubtitle:
      '完整覆盖 Digital Part（Weste & Harris 4th Ed. · Lect 1–8 + Review + HW）与 Analog Part（Dr. Xicong Li / Razavi · Lect 11–20）。建议配合 10 个交互电路实验与背诵遮罩墙冲刺复习。',
    textbooks: [
      'Weste & Harris · CMOS VLSI Design (4th Ed.)',
      'Behzad Razavi · Design of Analog CMOS ICs',
    ],
    tags: ['Digital CMOS', 'Analog IC', '10 Interactive Labs', 'Past Exams & HW'],
    moduleCount: 10,
    labCount: 10,
  },
  {
    id: 'dip',
    code: 'UESTC · EEE · DIP',
    titleEn: 'Digital Image Processing',
    titleZh: '数字图像处理',
    term: '2026–2027 · Final Review',
    status: 'active',
    accent: 'copper',
    tagline:
      '涵盖视觉感知/RGB↔HSI 色彩/邻接距离、灰度变换与直方图均衡、2D 卷积与中值锐化、频域滤波/同态/陷波与维纳复原、形态学、Huffman/JPEG 压缩以及 Canny/Hough/Otsu 分割交互实验室。',
    overviewSubtitle:
      '严格对齐朱崇进老师 Lectures 1–16（Gonzalez & Woods 3rd Ed.）与第 2–5 章完整作业题解。内置 8 个实时可视化图像处理实验，边拖参数边记核心算法！',
    textbooks: ['Gonzalez & Woods · Digital Image Processing (3rd Ed.)'],
    tags: ['Spatial & FFT', 'Restoration', 'Morphology & JPEG', '8 Interactive Labs'],
    moduleCount: 8,
    labCount: 8,
  },
  {
    id: 'is',
    code: 'UESTC · EEE · IS',
    titleEn: 'Information Security & Blockchain',
    titleZh: '信息安全与区块链技术',
    term: '2026–2027 · Planned',
    status: 'coming-soon',
    accent: 'indigo',
    tagline:
      '古典密码、DES/AES 分组加密动画、RSA/公钥签名、PKI 安全协议与分布式账本共识机制交互演示（框架已预留，后续接入）。',
    overviewSubtitle: '信息安全与区块链课程模块即将接入。',
    textbooks: ['Lectures 1–20 · InfoSec & DLT Systems'],
    tags: ['DES / AES', 'PKI & Signatures', 'Blockchain Consensus', 'Coming Next'],
    moduleCount: 8,
    labCount: 5,
  },
];

export function getCourseById(id: string): CourseMeta | undefined {
  return COURSES.find((c) => c.id === id);
}
