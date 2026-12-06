import { CoursePartConfig, LabMetaItem } from '../../types/course';
import { DIP_CHAPTERS } from './chapters';
import { DIP_FORMULAS } from './formulas';
import { DIP_FLASHCARDS } from './flashcards';
import { DIP_EXAM_QUESTIONS } from './examBank';

export const DIP_PARTS: CoursePartConfig[] = [
  {
    id: 'part1',
    label: 'PART I · ENHANCEMENT & FREQUENCY',
    titleZh: 'Part I · 视觉基础、空域增强与频域变换',
    subtitle: 'Lectures 1–8 · 视觉感知、HSI 色彩、邻接距离、直方图处理、2D 卷积与傅里叶滤波',
    accent: 'copper',
  },
  {
    id: 'part2',
    label: 'PART II · RESTORATION, MORPHOLOGY & SEG',
    titleZh: 'Part II · 图像复原、形态学、压缩编码与图像分割',
    subtitle: 'Lectures 9–16 · 噪声与维纳复原、开闭运算、霍夫曼/JPEG 压缩与 Canny/Hough/Otsu',
    accent: 'indigo',
  },
];

export const DIP_LAB_META: LabMetaItem[] = [
  {
    id: 'dip-color-sampling',
    courseId: 'dip',
    part: 'part1',
    titleZh: 'RGB↔HSI 色彩空间、量化伪轮廓与 m-邻接路径',
    titleEn: 'Color Space, False Contouring & HW 2.3 Shortest Path',
    subtitle: '实时 RGB→HSI/CMY 矢量盘、位深伪轮廓/同时对比度演示与 HW 2.3 最短路径高亮',
    chapterId: 'dip-c1-foundations',
    tags: ['HSI', 'False Contouring', 'm-Adjacency', 'HW 2.3'],
  },
  {
    id: 'dip-histogram',
    courseId: 'dip',
    part: 'part1',
    titleZh: '直方图均衡化 (Ex 3.5)、Gamma 曲线与位平面切片',
    titleEn: 'Histogram Equalization Table, Gamma & Bit-Plane Slicing',
    subtitle: '动态演算 Ex 3.5 均衡化合并表、拖动 γ 体验暗/亮图校正并查看 HW 3.1 四位平面',
    chapterId: 'dip-c2-intensity-hist',
    tags: ['HE', 'Gamma', 'Bit-Plane', 'HW 3.1/3.3'],
  },
  {
    id: 'dip-spatial-filter',
    courseId: 'dip',
    part: 'part1',
    titleZh: '3×3 空域卷积滑窗、中值去椒盐与拉普拉斯锐化',
    titleEn: 'Animated 2D Convolution, Median & Sharpening Lab',
    subtitle: '逐像素自动滑窗验证 HW 3.5 卷积矩阵、中值滤波除椒盐与非对称 Sobel 180° 旋转',
    chapterId: 'dip-c3-spatial-filtering',
    tags: ['Convolution', 'Median', 'Laplacian', 'HW 3.5'],
  },
  {
    id: 'dip-frequency-filter',
    courseId: 'dip',
    part: 'part1',
    titleZh: '频域低/高通滤波器 (振铃对比) 与同态滤波',
    titleEn: 'Ideal vs Butterworth vs Gaussian & Homomorphic Filter',
    subtitle: '调节 D₀ 与阶数 n 对比三类低高通曲线、同态滤波 γL/γH 及 HW 4.2 四邻域频响',
    chapterId: 'dip-c4-frequency-domain',
    tags: ['Ideal/Butter/Gauss', 'Ringing', 'Homomorphic', 'HW 4.2'],
  },
  {
    id: 'dip-restoration',
    courseId: 'dip',
    part: 'part2',
    titleZh: '逆谐波 Q 法则、维纳抗噪去模糊与共轭陷波器',
    titleEn: 'Contraharmonic Mean, Wiener Deblurring & Notch Filter',
    subtitle: '验证 Q 正去椒/负去盐、拖动维纳 K 化解 1/H 零点爆炸并可视化 HW 5.1 周期陷波',
    chapterId: 'dip-c5-restoration',
    tags: ['Contraharmonic', 'Wiener', 'Notch', 'HW 5.1'],
  },
  {
    id: 'dip-morphology',
    courseId: 'dip',
    part: 'part2',
    titleZh: '二值形态学交互画板：腐蚀/膨胀/开闭/边界提取',
    titleEn: 'Interactive Binary Morphology Sandbox',
    subtitle: '自由点击 9×9 二值像素画布，红绿差分直观显示开去白噪、闭填黑洞与边界提取',
    chapterId: 'dip-c6-morphology',
    tags: ['Erosion', 'Dilation', 'Opening/Closing', 'Boundary'],
  },
  {
    id: 'dip-compression',
    courseId: 'dip',
    part: 'part2',
    titleZh: '霍夫曼编码树/香农熵计算器 & JPEG 8×8 DCT 量化',
    titleEn: 'Huffman Coding Builder & JPEG 8×8 Quantization Lab',
    subtitle: '一键演算 Gonzalez 6 符号霍夫曼树与编码效率，并拖动 JPEG 质量观察高频系数归零',
    chapterId: 'dip-c7-compression',
    tags: ['Huffman', 'Entropy', 'JPEG DCT', 'Zig-Zag'],
  },
  {
    id: 'dip-segmentation',
    courseId: 'dip',
    part: 'part2',
    titleZh: '霍夫变换对偶空间、Canny 五步法与 Otsu 类间方差',
    titleEn: 'Hough Dual-Space, Canny Pipeline & Otsu Thresholding',
    subtitle: '点击共线点看极坐标正弦交汇（含垂直线）、分步浏览 Canny 及实时求 Otsu 最优 T*',
    chapterId: 'dip-c8-segmentation',
    tags: ['Hough', 'Canny NMS', 'Otsu', 'Segmentation'],
  },
];

export { DIP_CHAPTERS, DIP_FORMULAS, DIP_FLASHCARDS, DIP_EXAM_QUESTIONS };
