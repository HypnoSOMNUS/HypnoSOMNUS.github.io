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
    term: '2026–2027 · Planned',
    status: 'coming-soon',
    accent: 'copper',
    tagline:
      '空域增强、二维傅里叶频域滤波、图像复原、形态学处理、图像压缩以及 Canny / Hough 边缘分割交互实验（框架已预留，后续按同样模块接入）。',
    textbooks: ['Gonzalez & Woods · Digital Image Processing'],
    tags: ['Spatial & FFT Filters', 'Morphology', 'Segmentation', 'Coming Next'],
    moduleCount: 8,
    labCount: 6,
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
    textbooks: ['Lectures 1–20 · InfoSec & DLT Systems'],
    tags: ['DES / AES', 'PKI & Signatures', 'Blockchain Consensus', 'Coming Next'],
    moduleCount: 8,
    labCount: 5,
  },
];

export function getCourseById(id: string): CourseMeta | undefined {
  return COURSES.find((c) => c.id === id);
}
