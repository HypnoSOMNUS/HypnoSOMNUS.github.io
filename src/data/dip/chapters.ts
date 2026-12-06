import { ChapterData } from '../../types/course';

export const DIP_CHAPTERS: ChapterData[] = [
  {
    id: 'dip-c1-foundations',
    courseId: 'dip',
    part: 'part1',
    partLabel: 'Part I · Foundations & Enhancement',
    number: 'C1',
    titleZh: '视觉感知、色彩模型 (RGB/CMY/HSI) 与采样量化/邻接关系',
    titleEn: 'Visual Perception, Color Models, Sampling & Pixel Relationships',
    lectures: 'Lectures 1–4 · HW 2.1, 2.2, 2.3',
    examWeight: 'High',
    estimatedMinutes: 14,
    summary:
      '掌握人眼亮度适应与马赫带/同时对比度错觉、RGB↔HSI 色彩解耦转换、采样量化与伪轮廓效应，以及考试必算的 4-/8-/m-邻接判定与最短路径距离（HW 2.1–2.3）。',
    objectives: [
      '熟记马赫带效应、同时对比度、韦伯比 $\\Delta I_c / I$ 及视锥/视杆细胞分工',
      '精通 RGB → HSI（$I, S, \\theta, H$ 分段判断 $B \\le G$ vs $B > G$）与 CMY 换算',
      '秒判 4-邻接、8-邻接与 m-邻接（无歧义对角规则），精准计算 $D_e, D_4, D_8$ 距离与最短路径（HW 2.2 & 2.3）',
    ],
    sections: [
      {
        id: 'perception-color',
        title: '1. 视觉感知机制与 RGB / CMY / HSI 色彩空间',
        subtitle: 'Lectures 2–3 · 视觉错觉与色彩解耦',
        paragraphs: [
          '人眼视网膜包含**视锥细胞 (Cones，明视觉/辨色/高分辨，集中在中央凹)** 与 **视杆细胞 (Rods，暗视觉/无色/广分布)**。人眼对亮度并非线性感知：**马赫带 (Mach Band)** 说明人眼在灰度跳变边界会产生过冲/下冲错觉；**同时对比度 (Simultaneous Contrast)** 说明同一灰度在不同背景亮度下看起来深浅截然不同。',
          '面向显示硬件采用加色模型 **RGB**，面向打印油墨采用减色模型 **CMY** ($C=1-R, M=1-G, Y=1-B$)，而面向图像增强处理首选 **HSI（色相 Hue、饱和度 Saturation、亮度 Intensity）**：它将亮度 $I$ 与色彩 $(H, S)$ 完全解耦，允许直接对 $I$ 分量做灰度均衡或锐化而不破坏原本色彩！',
        ],
        formulas: [
          {
            label: 'RGB → HSI 精确转换公式（归一化 R, G, B ∈ [0, 1]）',
            latex: 'I = \\frac{R+G+B}{3}, \\qquad S = 1 - \\frac{3}{R+G+B}\\min(R,G,B)',
          },
          {
            label: '色相角 H 的分段判定公式（必背！）',
            latex: '\\theta = \\arccos\\!\\left(\\frac{\\frac{1}{2}[(R-G)+(R-B)]}{\\sqrt{(R-G)^2+(R-B)(G-B)}}\\right), \\qquad H = \\begin{cases} \\theta, & B \\le G \\\\ 360^\\circ - \\theta, & B > G \\end{cases}',
          },
        ],
        labId: 'dip-color-sampling',
        labCaption: '拖动 RGB 观察 HSI 矢量实时变化，切换至「伪轮廓」与「HW 2.3 最短路径」交互实验！',
      },
      {
        id: 'sampling-adjacency',
        title: '2. 采样量化与像素邻接/距离度量',
        subtitle: 'Lecture 4 & HW 2.1–2.3 核心计算',
        paragraphs: [
          '数字化包含**空间采样 (Sampling)**（决定空间分辨率 $M \\times N$，不足产生锯齿/混叠）与**幅度量化 (Quantization)**（决定灰度级数 $L = 2^k$，比特数 $k$ 过低会在平滑过渡区出现阶梯状**伪轮廓 False Contouring**）。一幅 $M\\times N$、$k$-bit 图像占存储空间 $b = M \\times N \\times k$ bits（若带异步串口起止位，则每字节需额外加 2 bit 帧开销，如 HW 2.1）。',
        ],
        table: {
          caption: '像素邻接规则与三种距离度量（给定灰度集合 V）',
          headers: ['概念', '数学定义', '核心要点 / 避坑'],
          rows: [
            ['4-邻接', 'q ∈ N_4(p) 且 p, q ∈ V', '仅限上下左右四个直接相邻像素'],
            ['8-邻接', 'q ∈ N_8(p) 且 p, q ∈ V', '允许对角线相连，但可能产生“多重路径歧义”'],
            ['m-邻接（混合）', 'q ∈ N_4(p)，或 [q ∈ N_D(p) 且 N_4(p)∩N_4(q)∩V = ∅]', '消除 8-邻接歧义！走对角前提：两公共 4-邻域都不在 V 中'],
            ['城市街区距离 D_4', '|x - s| + |y - t|', '等距轮廓为菱形（菱形半径 = D_4）'],
            ['棋盘距离 D_8', 'max(|x - s|, |y - t|)', '等距轮廓为正方形；D_e = √((x-s)²+(y-t)²)'],
          ],
        },
        microCheck: {
          question: '对于 HW 2.3 矩阵，当集合 $V = \\{0, 1\\}$ 时，从左下角 $p=(4,1)$ 到右上角 $q=(1,4)$ 的最短 4-通路、8-通路与 m-通路长度分别是？',
          options: [
            '$\\ell_4 = 6,\\; \\ell_8 = 4,\\; \\ell_m = 6$',
            '$\\ell_4 = \\infty,\\; \\ell_8 = 4,\\; \\ell_m = 5$',
            '$\\ell_4 = \\infty,\\; \\ell_8 = 5,\\; \\ell_m = 5$',
            '$\\ell_4 = 5,\\; \\ell_8 = 4,\\; \\ell_m = 4$',
          ],
          correctIndex: 1,
          explanation:
            '$V=\\{0,1\\}$ 时右上角被值为 2 的像素挡死，故 4-通路不存在 ($\\infty$)；8-通路可斜跳两次长度为 4；m-通路中 $(4,2)\\to(3,3)$ 因公共 4-邻域 $(4,3)=1\\in V$ 被禁，绕行一步得总长 5！',
        },
      },
    ],
  },
  {
    id: 'dip-c2-intensity-hist',
    courseId: 'dip',
    part: 'part1',
    partLabel: 'Part I · Foundations & Enhancement',
    number: 'C2',
    titleZh: '灰度点变换、位平面切片与直方图均衡/规定化',
    titleEn: 'Intensity Transformations, Bit-Planes & Histogram Processing',
    lectures: 'Lecture 5 · HW 3.1, 3.2, 3.3, 3.4',
    examWeight: 'Core',
    estimatedMinutes: 15,
    summary:
      '攻克期末最经典的“手算填表与积分推导题”：Gamma/Log 灰度变换、位平面提取（HW 3.1）、直方图均衡化 (HE) 连续证明与离散填表（HW 3.2–3.3），以及连续/离散直方图规定化（HW 3.4）。',
    objectives: [
      '掌握反色、对数（压缩大动态范围，如傅里叶频谱显示）与幂律 Gamma 校正（$\\gamma<1$ 提亮暗图，$\\gamma>1$ 压暗亮图）',
      '会手算位平面 $B_k$（HW 3.1）并能清晰解释为什么离散直方图均衡化结果一般不平坦（HW 3.2）',
      '熟练执行离散 HE 填表（Example 3.5 / HW 3.3）与连续直方图规定化 $z = G^{-1}(T(r))$（HW 3.4）',
    ],
    sections: [
      {
        id: 'point-and-he',
        title: '1. 点处理变换与直方图均衡化 (Histogram Equalization)',
        subtitle: 'Lecture 5 & HW 3.1–3.4',
        paragraphs: [
          '点处理仅依赖单像素自身灰度 $s = T(r)$。**对数变换 $s = c\\log(1+r)$** 将窄的低灰度区大幅拉伸，常用于显示动态范围横跨数个数量级的傅里叶幅值谱；**幂律（Gamma）变换 $s = c r^\\gamma$** 可灵活校正显示器非线性或增强过暗 ($\\gamma<1$)/过曝 ($\\gamma>1$) 图像。',
          '**直方图均衡化 (HE)** 用输入灰度的累计分布函数 (CDF) 作为变换函数：在连续域下可严格证明输出概率密度 $p_s(s) = 1/(L-1)$ 呈完美均匀分布；但在**离散图像中结果通常不平坦**（HW 3.2 必考简答），因为离散 CDF 是阶梯函数，取整量化会把多个输入灰度合并到同一输出灰度，同时留下若干空灰度槽！',
        ],
        formulas: [
          {
            label: '离散直方图均衡化映射公式（HW 3.3 Ex 3.5）',
            latex: 's_k = \\operatorname{round}\\!\\left((L-1)\\sum_{j=0}^{k}\\frac{n_j}{MN}\\right), \\qquad k = 0, 1, \\dots, L-1',
          },
          {
            label: '连续直方图规定化 / 匹配 (Histogram Specification · HW 3.4)',
            latex: 's = T(r) = \\int_0^r p_r(w)\\,dw, \\quad G(z) = \\int_0^z p_z(t)\\,dt \\implies z = G^{-1}\\big(T(r)\\big)',
            note: '例如 HW 3.4：p_r(r)=2(1-r) 得 T(r)=2r-r²，p_z(z)=2z 得 G(z)=z²，反解得 z = √(2r - r²)！',
          },
        ],
        labId: 'dip-histogram',
        labCaption: '亲自体验 Ex 3.5 均衡化合并过程、调节 Gamma 曲线或切到 HW 3.1 位平面 B_0~B_3！',
        callouts: [
          {
            variant: 'exam',
            title: '直方图均衡化的两大特性（选择/判断高频）',
            body: '① **幂等性**：连续域均衡化后再做一次均衡化结果不变（但离散域若再次执行，因已有合并槽一般也基本不再改变）；② **全局性局限**：对大背景中包含局部暗区细节的图像，全局 HE 效果差，需改用**局部直方图统计增强**（根据局部均值 $m_{S_{xy}}$ 与方差 $\\sigma_{S_{xy}}$ 判定是否放大暗部细节）。',
          },
        ],
        microCheck: {
          question: '已知一幅 3-bit 图像（$L=8$）的累计概率分布 $C_3 / (MN) = 0.8103$，直方图均衡化后灰度 $r_3 = 3$ 应映射到哪个输出灰度 $s_3$？（HW 3.3 原题）',
          options: ['$s_3 = 5$', '$s_3 = 6$', '$s_3 = 7$', '$s_3 = 4$'],
          correctIndex: 1,
          explanation:
            '$s_3 = \\operatorname{round}((8-1)\\times 0.8103) = \\operatorname{round}(5.6721) = 6$！记住系数是 $L-1=7$ 而不是 $L=8$！',
        },
      },
    ],
  },
  {
    id: 'dip-c3-spatial-filtering',
    courseId: 'dip',
    part: 'part1',
    partLabel: 'Part I · Foundations & Enhancement',
    number: 'C3',
    titleZh: '空域滤波：卷积与相关、平滑去噪与拉普拉斯/梯度锐化',
    titleEn: 'Spatial Filtering: Convolution, Smoothing, Median & Sharpening',
    lectures: 'Lecture 6 · HW 3.5',
    examWeight: 'Core',
    estimatedMinutes: 14,
    summary:
      '分清相关 (Correlation) 与卷积 (Convolution) 的 180° 旋转本质（HW 3.5），对比线性高斯平滑与非线性中值滤波的抗噪保边差异，掌握拉普拉斯锐化、非锐化掩蔽 (Unsharp Masking) 与 Sobel 一阶梯度。',
    objectives: [
      '能手算 2D 零填充卷积/相关矩阵，并说出两者完全相等的充要条件（核中心对称 $w(x,y)=w(-x,-y)$）',
      '解释为什么中值滤波能完美去除椒盐噪声且比均值滤波更好保护边缘',
      '熟背拉普拉斯 4/8 邻域模板、中心系数正负号对应的加减法则及高提升滤波 $k>1$',
    ],
    sections: [
      {
        id: 'conv-smoothing-sharpening',
        title: '1. 相关 vs 卷积、平滑滤波与微分锐化算子',
        subtitle: 'Lecture 6 & HW 3.5 核心矩阵运算',
        paragraphs: [
          '**相关 (Correlation)** 是将模板 $w$ 直接在图像上滑动乘加；**卷积 (Convolution)** 则需先将模板**旋转 $180^\\circ$**（即 $w(s,t) \\to w(-s,-t)$）再滑动乘加。当且仅当滤波器核关于中心对称时，两者结果完全一致（HW 3.5）。卷积的一个关键性质是：**核与单位冲激 $\\delta$ 卷积会得到核自身的 $180^\\circ$ 翻转版本**。',
          '**平滑 vs 锐化**：平滑等价于积分/低通（模板系数全为正且归一化和为 1）；锐化等价于微分/高通（模板系数之和为 0，在恒定灰度区输出 0）。其中**一阶导数 (Sobel 梯度)** 对灰阶斜坡产生较粗边缘，而**二阶导数 (Laplacian)** 对细线、孤立点和突变细节响应更强烈！',
        ],
        formulas: [
          {
            label: '拉普拉斯锐化叠加法则（务必看清中心系数 c 的符号！）',
            latex: 'g(x,y) = f(x,y) + c\\,\\nabla^2 f(x,y), \\qquad c = \\begin{cases} -1, & \\text{核中心为负 } (-4\\text{ 或 }-8) \\\\ +1, & \\text{核中心为正 } (+4\\text{ 或 }+8) \\end{cases}',
            note: '避坑口诀：中心为 -4 用减法 (f - ∇²f)，中心为 +4 用加法 (f + ∇²f)，最终合并模板中心都是 +5 或 +9！',
          },
          {
            label: '非锐化掩蔽 (Unsharp Masking) 与高提升滤波 (Highboost)',
            latex: 'g_{\\text{mask}}(x,y) = f(x,y) - \\bar{f}(x,y), \\qquad g(x,y) = f(x,y) + k\\cdot g_{\\text{mask}}(x,y)',
            note: 'k = 1 为标准非锐化掩蔽；k > 1 为高提升滤波 (Highboost Filtering)。',
          },
        ],
        labId: 'dip-spatial-filter',
        labCaption: '点击任意像素或启动滑窗扫描，亲手验证 HW 3.5 卷积矩阵、中值去椒盐与 Sobel 180° 翻转差异！',
        microCheck: {
          question: '若使用拉普拉斯模板 $w = \\begin{bmatrix}0&1&0\\\\1&-4&1\\\\0&1&0\\end{bmatrix}$ 对图像 $f$ 进行锐化增强，正确的叠加公式是？',
          options: [
            '$g = f + \\nabla^2 f$',
            '$g = f - \\nabla^2 f$',
            '$g = \\nabla^2 f - f$',
            '$g = f \\cdot \\nabla^2 f$',
          ],
          correctIndex: 1,
          explanation:
            '该模板中心系数为负（$-4$），代入 $g = f - \\nabla^2 f$ 合并后的等效单步锐化模板中心为 $1 - (-4) = +5$、四周为 $-1$，才能增强边缘对比度！',
        },
      },
    ],
  },
  {
    id: 'dip-c4-frequency-domain',
    courseId: 'dip',
    part: 'part1',
    partLabel: 'Part I · Foundations & Enhancement',
    number: 'C4',
    titleZh: '二维离散傅里叶变换 (2D DFT) 与频域滤波（含同态滤波）',
    titleEn: '2D Fourier Transform, Frequency Filters & Homomorphic Filtering',
    lectures: 'Lectures 7–8 · HW 4.1, 4.2',
    examWeight: 'Core',
    estimatedMinutes: 16,
    summary:
      '打通空域与频域的桥梁：掌握 2D DFT 可分离性、中心化 $(-1)^{x+y}$ 与共轭旋转 180° 性质（HW 4.1）、四邻域均值频响推导（HW 4.2），并深刻区分理想/巴特沃斯/高斯滤波器的振铃特性与同态滤波流水线。',
    objectives: [
      '熟记 2D DFT 中心化、共轭性质（HW 4.1 证明频谱取共轭等价于空域旋转 $180^\\circ$）与卷积定理',
      '能将空域离散核化为频域传递函数 $H(u,v)$（如 HW 4.2 四邻域均值推导）',
      '精准对比 Ideal / Butterworth / Gaussian 三类低高通滤波器的表达式与振铃 (Ringing) 物理成因，熟背同态滤波五步流程',
    ],
    sections: [
      {
        id: 'dft-properties',
        title: '1. 2D DFT 核心性质：可分离性、中心化与共轭',
        subtitle: 'Lecture 7 & HW 4.1–4.2',
        paragraphs: [
          '直接计算 $M\\times N$ 的 2D DFT 复杂度高达 $O(M^2 N^2)$；利用**可分离性 (Separability)** 先对每行做 1D DFT、再对每列做 1D DFT（配合 FFT），复杂度剧降至 $O(MN\\log(MN))$。',
          '频域滤波标准步骤中，先给输入图像乘以 **$(-1)^{x+y}$**，即可把频谱零频直流点 $F(0,0)$ 搬移到图像正中心 $(M/2, N/2)$；反变换后再乘一次 $(-1)^{x+y}$ 还原。注意 **HW 4.1 的经典性质**：对中心化后的实图像频谱取复共轭 $G^*(u,v)$ 再反变换，得到的不是原图而是**空域旋转 $180^\\circ$ 的倒像 $f(-x, -y)$**！',
        ],
        formulas: [
          {
            label: '2D DFT 与中心化平移定理',
            latex: 'F(u,v) = \\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1} f(x,y)\\,e^{-j2\\pi(ux/M + vy/N)}, \\qquad \\mathcal{F}\\{(-1)^{x+y}f(x,y)\\} = F(u - M/2,\\, v - N/2)',
          },
          {
            label: '三类经典频域低通滤波器 (高通仅需 H_HP = 1 - H_LP)',
            latex: 'H_{\\text{BLPF}}(u,v) = \\frac{1}{1 + [D(u,v)/D_0]^{2n}}, \\qquad H_{\\text{GLPF}}(u,v) = e^{-D^2(u,v)/(2D_0^2)}',
            note: '在截止半径 D(u,v)=D_0 处：BLPF 衰减至 0.5；GLPF 衰减至 e^(-1/2) ≈ 0.607。理想滤波器 ILPF 阶跃截断会产生剧烈振铃效应 (Ringing)，GLPF 绝对无振铃！',
          },
        ],
        labId: 'dip-frequency-filter',
        labCaption: '调节截止半径 D₀ 与巴特沃斯阶数 n，同屏对比 Ideal / Butterworth / Gaussian 与同态滤波曲线！',
        callouts: [
          {
            variant: 'exam',
            title: '为什么零填充 (Zero Padding) 对频域卷积必不可少？',
            body: 'DFT 隐含周期延拓，若直接对 $M\\times N$ 图像做频域相乘，空域等价于**循环卷积**，会产生边缘卷绕混叠误差 (Wraparound Error)。将图像和核均零填充至 $P \\ge 2M-1,\\; Q \\ge 2N-1$（常取 $2M \\times 2N$），即可消除卷绕误差使循环卷积等价于线性卷积！',
          },
        ],
        microCheck: {
          question: '将实图像先乘以 $(-1)^{x+y}$ 做 2D DFT 得到 $G(u,v)$，然后对 $G(u,v)$ 取复共轭 $G^*(u,v)$，做反变换后再乘以 $(-1)^{x+y}$，输出图像会变成什么？（HW 4.1 原题）',
          options: [
            '完全不变，等于原图 $f(x,y)$',
            '图像反色 $L-1-f(x,y)$',
            '图像旋转 $180^\\circ$（即 $f((-x)\\bmod M, (-y)\\bmod N)$）',
            '仅水平镜像翻转',
          ],
          correctIndex: 2,
          explanation:
            '对实函数 $g$ 的 DFT 取共轭并反变换得到空域反转 $g(-x,-y)$；末尾再乘 $(-1)^{x+y}$ 恰好与 $(-1)^{-x-y}$ 抵消为 1，最终得 $f(-x,-y)$，即原图旋转 $180^\\circ$！',
        },
      },
    ],
  },
  {
    id: 'dip-c5-restoration',
    courseId: 'dip',
    part: 'part2',
    partLabel: 'Part II · Restoration, Morphology, Compression & Seg',
    number: 'C5',
    titleZh: '图像复原：噪声滤波、陷波去周期噪与维纳退化复原',
    titleEn: 'Image Restoration: Noise Models, Notch, Inverse & Wiener Filters',
    lectures: 'Lecture 9 · HW 5.1, 5.2',
    examWeight: 'Core',
    estimatedMinutes: 15,
    summary:
      '区分主观增强与客观复原模型 $g = h*f + \\eta$，掌握各均值滤波器（尤其是逆谐波 $Q$ 正负法则）、频域共轭陷波器去除周期条纹（HW 5.1–5.2），以及直接逆滤波为何崩溃与维纳滤波 (Wiener) 抗噪去模糊原理。',
    objectives: [
      '熟背算术/几何/谐波/逆谐波均值及中值/中点/Alpha-Trimmed 滤波器各自擅长的噪声类型',
      '能写出对角正弦周期噪声的共轭冲激频谱并设计理想/高斯陷波带阻滤波器（HW 5.1 & 5.2）',
      '深刻理解直接逆滤波的零点噪声放大缺陷，熟记维纳滤波 (MMSE) 与约束最小二乘 (CLS) 公式',
    ],
    sections: [
      {
        id: 'noise-and-spatial-restoration',
        title: '1. 退化模型、空域噪声滤波器与频域陷波 (Notch)',
        subtitle: 'Lecture 9 & HW 5.1–5.2',
        table: {
          caption: '高频考表：常见空域去噪滤波器与适用噪声精准配对',
          headers: ['滤波器', '核心公式 / 机制', '最擅长的噪声类型（必背！）'],
          rows: [
            ['算术均值 (Q=0)', '窗口算术平均', '高斯噪声、均匀噪声（代价：边缘模糊）'],
            ['几何均值', '(∏ g(s,t))^(1/mn)', '高斯噪声（比算术均值更好保留细节，但遇 0 变黑）'],
            ['谐波均值 (Q=-1)', 'mn / ∑(1/g)', '盐粒噪声 (Salt=255) 与高斯噪声；不能去胡椒 (0)!'],
            ['逆谐波均值', '∑ g^(Q+1) / ∑ g^Q', 'Q > 0 去胡椒 (Pepper=0)；Q < 0 去盐粒 (Salt=255)！'],
            ['中值滤波', '排序取中位数', '单极/双极椒盐噪声 (Salt & Pepper) 最佳，保边极好！'],
            ['中点滤波', '(max + min) / 2', '随机分布的高斯与均匀噪声'],
            ['Alpha-Trimmed 均值', '删去最高/最低各 d/2 个再均值', '混合噪声（如高斯 + 椒盐同时存在！）'],
          ],
        },
        formulas: [
          {
            label: '直接逆滤波 vs 维纳滤波 (Wiener MMSE) vs 约束最小二乘 (CLS)',
            latex: '\\hat{F}_{\\text{Wiener}}(u,v) = \\left[\\frac{1}{H(u,v)}\\cdot\\frac{|H(u,v)|^2}{|H(u,v)|^2 + K}\\right] G(u,v), \\qquad K \\approx \\frac{S_\\eta(u,v)}{S_f(u,v)}',
            note: '当无噪声 K=0 时维纳滤波退化为直接逆滤波 G/H；当 H→0 时分母中的常数 K 防止除以零导致噪声爆炸！',
          },
          {
            label: '图像质量客观评价：MSE 与峰值信噪比 PSNR',
            latex: '\\text{MSE} = \\frac{1}{MN}\\sum_{x,y}[f(x,y)-\\hat{f}(x,y)]^2, \\qquad \\text{PSNR} = 10\\log_{10}\\frac{(L-1)^2}{\\text{MSE}}\\text{ (dB)}',
          },
        ],
        labId: 'dip-restoration',
        labCaption: '调节逆谐波 Q 正负号看灾难性反效果、拖动维纳 K 对比 1/H 噪声爆炸，以及查看 HW 5.1 陷波频谱！',
        microCheck: {
          question: '一幅图像同时受到**高斯噪声 + 椒盐脉冲噪声**的混合污染，以下哪种空域滤波器最合适？',
          options: ['谐波均值滤波器', '逆谐波均值滤波器 ($Q=+1.5$)', '修正阿尔法均值滤波器 (Alpha-Trimmed Mean)', '中点滤波器'],
          correctIndex: 2,
          explanation:
            'Alpha-Trimmed 均值先截掉窗口内最高和最低的极端脉冲值（去除椒盐），再对剩余中间像素求均值（平滑高斯噪声），是混合噪声的标准解法！',
        },
      },
    ],
  },
  {
    id: 'dip-c6-morphology',
    courseId: 'dip',
    part: 'part2',
    partLabel: 'Part II · Restoration, Morphology, Compression & Seg',
    number: 'C6',
    titleZh: '形态学图像处理：腐蚀、膨胀、开闭运算与边界提取',
    titleEn: 'Morphological Image Processing: Erosion, Dilation, Opening & Closing',
    lectures: 'Lecture 12',
    examWeight: 'High',
    estimatedMinutes: 11,
    summary:
      '基于集合论直观掌握腐蚀与膨胀的几何语义及对偶性，分清开运算（先蚀后胀：去毛刺断细桥）与闭运算（先胀后蚀：填孔洞连窄缝）的幂等性质，以及边界提取公式 $\\beta(A) = A - (A \\ominus B)$。',
    objectives: [
      '熟记腐蚀、膨胀、开运算、闭运算与边界提取的集合定义与物理直觉',
      '牢记两对对偶关系：$(A \\ominus B)^c = A^c \\oplus \\hat{B}$ 与 $(A \\circ B)^c = A^c \\bullet \\hat{B}$',
      '会按实际任务（去孤立白点、填内部黑孔、提取 1px 轮廓）精准组合形态学算子序列',
    ],
    sections: [
      {
        id: 'morph-operators',
        title: '1. 四大核心形态学算子、对偶性与边界提取',
        subtitle: 'Lecture 12 · 集合论形式化与直觉记忆',
        formulas: [
          {
            label: '腐蚀 (Erosion) 与膨胀 (Dilation) 定义及对偶性',
            latex: 'A \\ominus B = \\{z \\mid (B)_z \\subseteq A\\}, \\qquad A \\oplus B = \\{z \\mid (\\hat{B})_z \\cap A \\ne \\emptyset\\}, \\qquad (A \\ominus B)^c = A^c \\oplus \\hat{B}',
          },
          {
            label: '开运算 (Opening)、闭运算 (Closing) 与边界提取',
            latex: 'A \\circ B = (A \\ominus B) \\oplus B, \\qquad A \\bullet B = (A \\oplus B) \\ominus B, \\qquad \\beta(A) = A - (A \\ominus B)',
            note: '开闭运算均满足幂等性：(A∘B)∘B = A∘B，(A•B)•B = A•B，重复做多次效果不变！且 A∘B ⊆ A ⊆ A•B。',
          },
        ],
        labId: 'dip-morphology',
        labCaption: '在 9×9 二值画布上自由涂画，一键切换腐蚀 / 膨胀 / 开运算 / 闭运算 / 边界提取！',
        callouts: [
          {
            variant: 'intuition',
            title: '一秒分清 Opening 与 Closing 的记忆法',
            body: '**开运算 (Open = 先蚀后胀)** 像“把结构元小球放进图形内部滚一圈”→ 滚不到的细桥和外部孤立小毛刺全被切掉（**去外部白噪**）；**闭运算 (Close = 先胀后蚀)** 像“把结构元小球贴着图形外部滚一圈”→ 滚不进去的内部小孔和窄缝全被填平（**填内部黑洞**）！',
          },
        ],
        microCheck: {
          question: '一幅二值指纹图像既存在背景上的**孤立小白点噪声**，又存在指纹纹线内部的**微小断裂缝隙**。应依次使用哪种形态学组合？',
          options: [
            '仅做两次腐蚀',
            '先开运算（去外部白噪），再闭运算（填内部断裂）',
            '仅做边界提取 $\\beta(A)$',
            '先取补集再做两次膨胀',
          ],
          correctIndex: 1,
          explanation:
            '教材经典指纹形态学滤波案例正是“先 Opening 去除背景孤立亮点与毛刺，再 Closing 桥接指纹内部的细小断裂与空洞”！',
        },
      },
    ],
  },
  {
    id: 'dip-c7-compression',
    courseId: 'dip',
    part: 'part2',
    partLabel: 'Part II · Restoration, Morphology, Compression & Seg',
    number: 'C7',
    titleZh: '图像压缩：三大冗余、霍夫曼/算术/LZW 编码与 JPEG 流水线',
    titleEn: 'Image Compression: Entropy, Huffman, LZW, RLE & JPEG DCT',
    lectures: 'Lecture 13 (80 slides)',
    examWeight: 'Core',
    estimatedMinutes: 15,
    summary:
      '系统梳理图像压缩三大冗余与香农信息熵理论极限，手把手掌握霍夫曼编码树构造与效率计算、算术编码与 LZW 字典原理，以及 JPEG 8×8 DCT + 量化 + Zig-Zag 有损压缩全流程。',
    objectives: [
      '能准确区分编码冗余、空间/时间冗余与不相关（心理视觉）信息，并计算压缩比 $C$、相对冗余 $R$ 与信源熵 $H$',
      '能手工构造霍夫曼最优前缀码并计算平均码长 $L_{\\text{avg}}$ 与编码效率 $\\eta = H/L_{\\text{avg}}$',
      '熟记算术编码如何打破 1 bit/符号下界、LZW 无须传输字典的原因及 JPEG 五步流水线',
    ],
    sections: [
      {
        id: 'redundancy-coding',
        title: '1. 三大冗余、香农熵与主流无损/有损编码对比',
        subtitle: 'Lecture 13 核心理论与计算',
        formulas: [
          {
            label: '压缩比 C、相对数据冗余 R 与香农一阶信源熵 H',
            latex: 'C = \\frac{b}{b\'}, \\qquad R = 1 - \\frac{1}{C}, \\qquad H = -\\sum_{k=0}^{L-1} p_r(r_k)\\log_2 p_r(r_k)\\;\\text{ (bits/pixel)}',
            note: '根据香农第一定理，任何无损编码的平均码长 L_avg ≥ H！平均码长 L_avg = ∑ p_k · l_k，效率 η = H / L_avg。',
          },
        ],
        table: {
          caption: 'Lecture 13 六大图像压缩编码方法速览对比',
          headers: ['编码方法', '消除的冗余', '核心特点 / 考试要点'],
          rows: [
            ['Huffman 霍夫曼编码', '编码冗余 (无损)', '高频符号短码、低频长码；最优单符号逐字前缀码（无逗号即时解码）'],
            ['Arithmetic 算术编码', '编码冗余 (无损)', '将整个符号序列映射到 [0,1) 内唯一浮点子区间；可打破每符号≥1 bit 限制'],
            ['LZW 字典编码', '空间冗余 (无损)', '动态在线构建字符串字典表（GIF/TIFF），解码端同步重建无需传字典！'],
            ['Run-Length (RLE)', '空间冗余 (无损)', '用 (灰度值, 连续重复次数) 表示长连串相同像素（传真/二值图极高效）'],
            ['Predictive (DPCM)', '空间冗余 (无/有损)', '只对“实际像素与预测像素的残差 e_n”编码，残差直方图高度集中在 0 附近'],
            ['JPEG (8×8 DCT)', '空间 + 心理视觉 (有损)', '8×8 块减 128 → 2D DCT → 量化表(有损核心) → Zig-Zag → RLE + 霍夫曼'],
          ],
        },
        labId: 'dip-compression',
        labCaption: '切换预设自动生成霍夫曼编码树与香农熵，或拖动 JPEG 质量滑块观察高频 DCT 系数归零！',
        microCheck: {
          question: '某编码器将一幅原始占 100 KB 的图像无损压缩到 25 KB，其压缩比 $C$ 与相对数据冗余 $R$ 分别是多少？',
          options: [
            '$C = 4,\\; R = 75\\%$',
            '$C = 0.25,\\; R = 75\\%$',
            '$C = 4,\\; R = 25\\%$',
            '$C = 75,\\; R = 4\\%$',
          ],
          correctIndex: 0,
          explanation:
            '$C = b / b\' = 100 / 25 = 4$（压缩比 4:1）；$R = 1 - 1/C = 1 - 0.25 = 0.75 = 75\\%$，说明原始数据中 75% 属于冗余数据。',
        },
      },
    ],
  },
  {
    id: 'dip-c8-segmentation',
    courseId: 'dip',
    part: 'part2',
    partLabel: 'Part II · Restoration, Morphology, Compression & Seg',
    number: 'C8',
    titleZh: '图像分割：边缘检测 (LoG / Canny)、霍夫变换与 Otsu/区域分割',
    titleEn: 'Segmentation: Sobel, Marr-Hildreth, Canny, Hough & Otsu',
    lectures: 'Lectures 14–16',
    examWeight: 'Core',
    estimatedMinutes: 16,
    summary:
      '全面攻克期末压轴分割三大讲：一阶/二阶导数边缘特性对比、Marr-Hildreth (LoG 零交叉)、Canny 五步最优边缘检测（NMS + 双阈值滞后连接）、极坐标霍夫变换防无穷斜率原理，以及 Otsu 最大类间方差与区域生长/分裂合并。',
    objectives: [
      '对比一阶导数 (Sobel)、二阶导数 (Laplacian) 与 LoG (墨西哥草帽) 在边缘定位与抗噪上的本质差异',
      '完整默写 Canny 边缘检测五步骤及非极大值抑制 (NMS) 和双阈值滞后连接的作用',
      '解释霍夫变换为何改用极坐标 $\\rho = x\\cos\\theta + y\\sin\\theta$，并掌握 Otsu 类间方差公式与四叉树分裂合并',
    ],
    sections: [
      {
        id: 'edges-canny-hough',
        title: '1. 边缘检测算子、Canny 五步法与极坐标霍夫变换',
        subtitle: 'Lectures 14–15 核心算法',
        paragraphs: [
          '边缘检测基于灰度不连续性：**一阶导数（Sobel / Prewitt 梯度）** 幅值 $M = \\sqrt{g_x^2 + g_y^2}$ 在整个灰度斜坡上都非零（导致边缘偏粗），方向 $\\alpha = \\arctan(g_y/g_x)$ 垂直于边缘走向；**二阶导数（Laplacian）** 对噪声极度敏感，且在边缘两侧产生正负双峰，其**零交叉点 (Zero-Crossing)** 恰好精准定位边缘中心！',
          '**Marr-Hildreth 算子**先高斯平滑再求拉普拉斯得到 **LoG（墨西哥草帽核）** 后找零交叉；而现代工业界绝对霸主 **Canny 边缘检测器** 以“低错误率、精确定位、单像素响应”三大准则设计，通过**高斯平滑 → 梯度计算 → 非极大值抑制 (NMS) → 双阈值分割 → 滞后边缘连接**实现最优效果！',
        ],
        formulas: [
          {
            label: 'Marr-Hildreth LoG 算子与极坐标霍夫变换 (Hough Transform)',
            latex: '\\nabla^2 G(x,y) = \\left[\\frac{x^2 + y^2 - 2\\sigma^2}{\\sigma^4}\\right] e^{-\\frac{x^2+y^2}{2\\sigma^2}}, \\qquad \\rho = x\\cos\\theta + y\\sin\\theta',
            note: '霍夫变换中：图像空间的一个点 ↔ 参数空间的一条正弦曲线；图像空间共线的 N 个点 ↔ 参数空间交于同一峰值 (ρ*, θ*) 的 N 条正弦曲线！',
          },
          {
            label: 'Otsu 全局最优阈值：最大化类间方差 σ_B²(k)',
            latex: '\\sigma_B^2(k) = P_1(k)P_2(k)\\big[m_1(k) - m_2(k)\\big]^2 = \\frac{\\big[m_G P_1(k) - m(k)\\big]^2}{P_1(k)\\big[1 - P_1(k)\\big]}',
            note: '其中 P₁(k)=∑_{i≤k} p_i，m_G 为全局均值，遍历 k 找到使 σ_B²(k) 最大的 k* 即最优阈值（MATLAB graythresh 算法）。',
          },
        ],
        labId: 'dip-segmentation',
        labCaption: '点击网格体验霍夫变换共线正弦交汇（试试垂直线！），或切换到 Canny 五步法与 Otsu 类间方差曲线！',
        bullets: [
          '**区域生长 (Region Growing)**：从种子点出发，将满足相似性谓词 $Q$（如灰度差 $|f(x,y)-m| \\le T$）的 8-邻域像素不断并入，直到无新像素满足条件。',
          '**区域分裂与合并 (Split & Merge)**：借助**四叉树 (Quadtree)** 递归把不满足一致性谓词 $Q(R_i)=\\text{FALSE}$ 的区域一分为四，再合并满足 $Q(R_j \\cup R_k)=\\text{TRUE}$ 的相邻块。',
        ],
        microCheck: {
          question: '在 Canny 边缘检测算法中，**非极大值抑制 (NMS)** 与 **双阈值滞后连接 (Hysteresis)** 分别解决什么问题？',
          options: [
            'NMS 用于去噪，滞后连接用于计算梯度方向',
            'NMS 把粗梯度带细化为单像素边缘；双阈值滞后连接用强边缘救活连通弱边缘并抑制孤立噪点',
            'NMS 用于检测直线，滞后连接用于求 Otsu 阈值',
            '两者功能完全相同，都是为了加速计算',
          ],
          correctIndex: 1,
          explanation:
            'NMS 保证“单边缘单像素响应（细化）”，双阈值滞后连接兼顾“高阈值防误报 + 低阈值防断裂”，这正是 Canny 成为最经典边缘检测器的两大核心杀手锏！',
        },
      },
    ],
  },
];
