import { ExamQuestion } from '../../types/course';

export const DIP_EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'deq-hw21-tx',
    courseId: 'dip',
    source: 'DIP Homework 2.1',
    part: 'part1',
    topic: 'Sampling & Bit Rate',
    priority: 'B',
    title: '图像数据量与串行传输时间计算',
    prompt:
      '传输 500 幅 $1024 \\times 1024$、256 灰度的图像。每个字节在异步串行传输时需附加 1 个起始位和 1 个停止位。求在 $3\\text{ Mbps}$ 与 $30\\text{ Gbps}$ 信道下的总传输时间。',
    hint: '256 灰度 = 8 bit/pixel，加上起止位后每像素占 **10 bits**！',
    steps: [
      {
        title: '计算单像素与总传输比特数',
        detail: '256 灰度需 $\\log_2 256 = 8\\text{ bit}$，加上 1 起始位 + 1 停止位 = **10 bits/pixel**。',
        latex: 'B_{\\text{total}} = 500 \\times 1024^2 \\times 10 = 5{,}242{,}880{,}000\\text{ bits}',
      },
      {
        title: '除以两种信道带宽求传输时间',
        detail: '注意 $3\\text{ M} = 3\\times 10^6\\text{ bps}$，$30\\text{ G} = 30\\times 10^9\\text{ bps}$：',
        latex: 't_{3\\text{M}} = \\frac{5.24288\\times 10^9}{3\\times 10^6} = 1747.63\\text{ s} \\approx 29.13\\text{ min}, \\qquad t_{30\\text{G}} = 0.1748\\text{ s}',
      },
    ],
    finalAnswer: '3 Mbps 需 1747.63 s (约 29.13 min)；30 Gbps 需 0.1748 s',
    relatedChapterId: 'dip-c1-foundations',
    relatedLabId: 'dip-color-sampling',
  },
  {
    id: 'deq-hw23-paths',
    courseId: 'dip',
    source: 'DIP Homework 2.3',
    part: 'part1',
    topic: '4/8/m-Adjacency & Shortest Paths',
    priority: 'A',
    title: '4-通路、8-通路与 m-通路最短路径求解',
    prompt:
      '给定 $4\\times 4$ 图像矩阵 $A$，起点 $p=(4,1)$（左下角），终点 $q=(1,4)$（右上角）。分别在 (a) $V=\\{0,1\\}$ 与 (b) $V=\\{1,2\\}$ 下求最短 4-通路、8-通路与 m-通路长度（以边数计）。',
    promptLatex: 'A = \\begin{bmatrix}3&1&2&1\\\\2&2&0&2\\\\1&2&1&1\\\\1&0&1&2\\end{bmatrix}',
    hint: '每次走 m-邻接对角线之前，必须检查该步两个公共 4-邻域像素是否都不在 $V$ 中！',
    steps: [
      {
        title: '(a) V = {0, 1} 时的三种最短通路',
        detail:
          '右上角 $q=(1,4)$ 的两个 4-邻域 $(1,3)=2, (2,4)=2$ 都不在 $V$ 中，故 **4-通路不存在 ($\\ell_4 = \\infty$)**。8-通路：`p(4,1)→(4,2)→(3,3)→(2,3)→q(1,4)`，长 **4**。m-通路中 `(4,2)→(3,3)` 因公共 4-邻域 `(4,3)=1∈V` 被禁止，必须改走 `(4,2)→(4,3)→(3,3)→(2,3)→q`，最后一步公共邻域均为 2 允许斜跳，总长 **5**！',
      },
      {
        title: '(b) V = {1, 2} 时的三种最短通路',
        detail:
          '最短 4-通路：`p(4,1)→(3,1)→(2,1)→(2,2)→(1,2)→(1,3)→q(1,4)`，长 **6**。最短 8-通路：`p(4,1)→(3,1)→(2,2)→(1,3)→q(1,4)`，长 **4**。检验 m-邻接：对角 `(3,1)→(2,2)` 的公共 4-邻域 `(3,2)=2∈V` 非法，所有捷径对角均被封锁，故最短 m-通路退化为 4-通路，长 **6**！',
      },
    ],
    finalAnswer: '(a) l4=∞, l8=4, lm=5 ；(b) l4=6, l8=4, lm=6',
    relatedChapterId: 'dip-c1-foundations',
    relatedLabId: 'dip-color-sampling',
  },
  {
    id: 'deq-hw33-he',
    courseId: 'dip',
    source: 'DIP Homework 3.3 (Textbook Ex 3.5)',
    part: 'part1',
    topic: 'Histogram Equalization',
    priority: 'A',
    title: '3-bit 图像离散直方图均衡化完整计算',
    prompt:
      '一幅 $64\\times 64$（$MN=4096$）的 3-bit 图像（$L=8$），各灰度 $r_0\\sim r_7$ 的像素数依次为 $(790, 1023, 850, 656, 329, 245, 122, 81)$。计算每个 $r_k$ 均衡化后的输出灰度 $s_k$ 及新的像素分布 $n\'_k$。',
    hint: '累计和 $C_k = \\sum_{j\\le k} n_j$，再用 $s_k = \\operatorname{round}(7 \\cdot C_k / 4096)$ 映射！',
    steps: [
      {
        title: '逐级求累计频数 C_k 与累计概率 C_k / 4096',
        detail:
          '$C_0=790\\,(0.193)$, $C_1=1813\\,(0.443)$, $C_2=2663\\,(0.650)$, $C_3=3319\\,(0.810)$, $C_4=3648\\,(0.891)$, $C_5=3893\\,(0.950)$, $C_6=4015\\,(0.980)$, $C_7=4096\\,(1.000)$。',
      },
      {
        title: '乘以 (L - 1) = 7 并四舍五入得 s_k',
        detail: '注意 $r_3, r_4$ 均映射到 6，$r_5, r_6, r_7$ 均映射到 7：',
        latex: '(s_0,s_1,s_2,s_3,s_4,s_5,s_6,s_7) = (1,\\, 3,\\, 5,\\, 6,\\, 6,\\, 7,\\, 7,\\, 7)',
      },
      {
        title: '合并同输出灰度的像素数',
        detail:
          '$n\'_1 = 790$，$n\'_3 = 1023$，$n\'_5 = 850$，$n\'_6 = 656+329 = 985$，$n\'_7 = 245+122+81 = 448$；其余灰度 $0, 2, 4$ 为空槽（像素数为 0）。',
      },
    ],
    finalAnswer: '映射 (1,3,5,6,6,7,7,7)；输出非零分布 n\'1=790, n\'3=1023, n\'5=850, n\'6=985, n\'7=448',
    relatedChapterId: 'dip-c2-intensity-hist',
    relatedLabId: 'dip-histogram',
  },
  {
    id: 'deq-hw34-hm',
    courseId: 'dip',
    source: 'DIP Homework 3.4',
    part: 'part1',
    topic: 'Continuous Histogram Specification',
    priority: 'A',
    title: '连续直方图规定化（匹配）解析变换求解',
    prompt:
      '已知连续输入图像灰度 $r\\in[0,1]$ 的概率密度为 $p_r(r) = 2(1-r)$，希望变换为目标密度 $p_z(z) = 2z$（$z\\in[0,1]$）。求将 $r$ 映射到 $z$ 的单值解析变换公式 $z = f(r)$。',
    hint: '分别对 $p_r(r)$ 与 $p_z(z)$ 从 0 积分求 CDF $T(r)$ 和 $G(z)$，然后令 $G(z) = T(r)$ 反解 $z$！',
    steps: [
      {
        title: '分别求解输入与目标 CDF',
        detail: '在 $[0,1]$ 区间直接积分：',
        latex: 'T(r) = \\int_0^r 2(1-w)\\,dw = 2r - r^2, \\qquad G(z) = \\int_0^z 2t\\,dt = z^2',
      },
      {
        title: '令 G(z) = T(r) 并反解 z',
        detail: '由于 $z \\ge 0$ 取正平方根：',
        latex: 'z^2 = 2r - r^2 \\implies z = G^{-1}(T(r)) = \\sqrt{2r - r^2}, \\quad 0 \\le r \\le 1',
      },
    ],
    finalAnswer: 'z = √(2r - r²) ，0 ≤ r ≤ 1',
    relatedChapterId: 'dip-c2-intensity-hist',
    relatedLabId: 'dip-histogram',
  },
  {
    id: 'deq-hw35-conv',
    courseId: 'dip',
    source: 'DIP Homework 3.5',
    part: 'part1',
    topic: '2D Convolution & Correlation',
    priority: 'A',
    title: '二维空域卷积与相关矩阵手算（含相等条件）',
    prompt:
      '给定 $3\\times 3$ 滤波器核 $w = \\begin{bmatrix}1&2&1\\\\2&4&2\\\\1&2&1\\end{bmatrix}$ 与仅中心竖列三像素为 1 的 $5\\times 5$ 图像 $f$（零填充边界）。求同尺寸卷积 $\\operatorname{conv}(w,f)$ 与相关 $\\operatorname{corr}(w,f)$，并说明两者何时相等。',
    hint: '先检查核旋转 $180^\\circ$ 后是否变化——$w$ 中心对称故 $\\tilde{w} = w$，卷积与相关完全一致！',
    steps: [
      {
        title: '检查核旋转对称性',
        detail: '将 $w$ 绕中心旋转 $180^\\circ$ 得 $\\tilde{w} = w$，因为满足中心对称 $w(x,y) = w(-x,-y)$，所以 $\\operatorname{corr}(w,f) = \\operatorname{conv}(w,f)$。',
      },
      {
        title: '逐行滑窗乘加（零填充）',
        detail: '例如在中心 $(3,3)$ 处覆盖竖列三个 1，权重为 $2+4+2 = 8$；在 $(2,3)$ 处覆盖两个 1，权重为 $4+2 = 6$：',
        latex: '\\operatorname{conv}(w,f) = \\operatorname{corr}(w,f) = \\begin{bmatrix}0&1&2&1&0\\\\0&3&6&3&0\\\\0&4&8&4&0\\\\0&3&6&3&0\\\\0&1&2&1&0\\end{bmatrix}',
      },
    ],
    finalAnswer: 'conv = corr（中心对称核相等），中心列为 [2, 6, 8, 6, 2]ᵀ，左右邻列为 [1, 3, 4, 3, 1]ᵀ',
    relatedChapterId: 'dip-c3-spatial-filtering',
    relatedLabId: 'dip-spatial-filter',
  },
  {
    id: 'deq-hw41-dftconj',
    courseId: 'dip',
    source: 'DIP Homework 4.1 & 4.2',
    part: 'part1',
    topic: '2D DFT Properties & Transfer Function',
    priority: 'A',
    title: '2D DFT 共轭旋转证明 & 四邻域均值频域传递函数推导',
    prompt:
      '(a) 证明：对实图像乘 $(-1)^{x+y}$ 做 DFT 得 $G(u,v)$，取共轭 $G^*(u,v)$ 做 IDFT 后再乘 $(-1)^{x+y}$，结果为原图旋转 $180^\\circ$；(b) 求四邻域平均核 $h[m,n] = \\frac{1}{4}(\\delta[m\\pm 1,n] + \\delta[m,n\\pm 1])$ 的频域传递函数 $H(u,v)$ 并证明它是低通滤波器。',
    hint: '(a) 利用实函数 $\\mathcal{F}^{-1}\\{G^*\\}(x,y) = g(-x,-y)$；(b) 直接代入 DFT 定义并用欧拉公式合并成余弦！',
    steps: [
      {
        title: '(a) 证明频谱共轭等价于 180° 旋转',
        detail: '设 $g(x,y) = (-1)^{x+y}f(x,y)$，因 $g$ 为实函数，有 $\\mathcal{F}^{-1}\\{G^*\\}(x,y) = g((-x)\\bmod M, (-y)\\bmod N)$。最后再乘 $(-1)^{x+y}$：',
        latex: 'h(x,y) = (-1)^{x+y}\\,g(-x,-y) = (-1)^{x+y}(-1)^{-x-y}f(-x,-y) = f((-x)\\bmod M,\\,(-y)\\bmod N)',
      },
      {
        title: '(b) 推导四邻域平均滤波器的频域传递函数',
        detail: '将四个冲激代入 2D DFT 定义并应用 $e^{j\\theta}+e^{-j\\theta} = 2\\cos\\theta$：',
        latex: 'H(u,v) = \\frac{1}{4}\\left(e^{-j2\\pi u/M}+e^{j2\\pi u/M}+e^{-j2\\pi v/N}+e^{j2\\pi v/N}\\right) = \\frac{1}{2}\\left[\\cos\\!\\left(\\frac{2\\pi u}{M}\\right)+\\cos\\!\\left(\\frac{2\\pi v}{N}\\right)\\right]',
      },
      {
        title: '验证低通特性',
        detail: '直流处 $H(0,0)=1$，低频泰勒展开 $H(u,v) \\approx 1 - \\pi^2(u^2/M^2 + v^2/N^2)$，低频无损通过、高频逐渐衰减，故具有低通平滑特性。',
      },
    ],
    finalAnswer: '(a) h(x,y) = f(-x,-y) (旋转180°)；(b) H(u,v) = 1/2[cos(2πu/M) + cos(2πv/N)]',
    relatedChapterId: 'dip-c4-frequency-domain',
    relatedLabId: 'dip-frequency-filter',
  },
  {
    id: 'deq-hw51-notch',
    courseId: 'dip',
    source: 'DIP Homework 5.1 & 5.2',
    part: 'part2',
    topic: 'Periodic Noise & Notch Filter',
    priority: 'A',
    title: '对角正弦周期噪声建模、共轭陷波滤波与 1D/2D DFT 辨析',
    prompt:
      '一幅 $M\\times N$ 图像叠有沿 $x+y=\\text{const}$ 方向等相位的周期正弦条纹（在两坐标轴方向周期均为 $2L$）。(a) 写出噪声空域表达式与 2D DFT 频谱峰值位置；(b) 设计实用高斯陷波带阻滤波器；(c) 能否仅使用一次 1D DFT 去除该噪声？',
    hint: '沿 $x+y$ 方向周期为 $2L$，角频率为 $2\\pi/(2L) = \\pi/L$！',
    steps: [
      {
        title: '(a) 噪声空域建模与 2D 频谱共轭峰',
        detail: '空域模型 $n(x,y) = A\\sin(\\frac{\\pi}{L}(x+y) + \\phi)$，对应的离散频谱峰值坐标为：',
        latex: '(u_0, v_0) = \\left(\\frac{M}{2L},\\; \\frac{N}{2L}\\right) \\quad\\text{与共轭对}\\quad (-u_0, -v_0)',
      },
      {
        title: '(b) 设计高斯共轭陷波带阻滤波器 (GNR)',
        detail: '在两个对称峰值位置构造乘积型高斯陷波器以消除振铃：',
        latex: 'H_{\\text{GNR}}(u,v) = \\prod_{\\epsilon=\\pm 1}\\left[1 - \\exp\\!\\left(-\\frac{(u-\\epsilon u_0)^2 + (v-\\epsilon v_0)^2}{2\\sigma^2}\\right)\\right]',
      },
      {
        title: '(c) 1D DFT 适用性辨析',
        detail:
          '只有当条纹纯沿单一坐标轴（如 $n(x,y)=A\\sin(2\\pi x/P)$ 竖条纹）时才可逐行用 1D DFT 去除；本例对角斜条纹在 $x, y$ 方向同时变化，具有真正的二维频率对 $(u_0,v_0)$，**必须使用 2D DFT（或先后行+列两次可分离 1D DFT）**。',
      },
    ],
    finalAnswer: '峰值 (±M/2L, ±N/2L)；用共轭高斯陷波带阻；斜条纹不可仅用单次 1D DFT',
    relatedChapterId: 'dip-c5-restoration',
    relatedLabId: 'dip-restoration',
  },
  {
    id: 'deq-huffman-calc',
    courseId: 'dip',
    source: 'Lecture 13 · Classic Exam Problem',
    part: 'part2',
    topic: 'Huffman Coding & Entropy',
    priority: 'A',
    title: '6 符号霍夫曼编码构造、香农熵与压缩效率全算',
    prompt:
      '某图像信源有 6 个灰度符号，概率为 $a_2:0.4, a_6:0.3, a_1:0.1, a_4:0.1, a_3:0.06, a_5:0.04$。(a) 构造最优霍夫曼二进制前缀码；(b) 计算平均码长 $L_{\\text{avg}}$、香农熵 $H$ 与编码效率 $\\eta$；(c) 相对 3-bit 定长编码的压缩比 $C$ 与冗余度 $R$。',
    hint: '每次挑概率最小的两个节点合并，重复到只剩 2 项后从右向左回溯分配 0 和 1！',
    steps: [
      {
        title: '(a) 自底向上合并与分配码字',
        detail:
          '合并轨迹：`0.06+0.04=0.10` → `0.10+0.10=0.20` → `0.20+0.10=0.30` → `0.30+0.30=0.60` → `0.60+0.40=1.0`。回溯分配得码字：`a2=1(1bit)`, `a6=00(2bit)`, `a1=011(3bit)`, `a4=0100(4bit)`, `a3=01010(5bit)`, `a5=01011(5bit)`（0/1 对调亦等价）。',
      },
      {
        title: '(b) 计算平均码长 L_avg、信源熵 H 与效率 η',
        detail: '按码长加权求和并与香农熵对比：',
        latex: 'L_{\\text{avg}} = 0.4(1)+0.3(2)+0.1(3)+0.1(4)+0.06(5)+0.04(5) = 2.20\\text{ bits/sym}',
      },
      {
        title: '计算 H、η、压缩比 C 与相对冗余 R',
        detail: '香农熵 $H = -\\sum p_k\\log_2 p_k = 2.138\\text{ bits/sym}$：',
        latex: '\\eta = \\frac{2.138}{2.20} = 97.2\\%, \\qquad C = \\frac{3}{2.20} = 1.364, \\qquad R = 1 - \\frac{1}{1.364} = 26.7\\%',
      },
    ],
    finalAnswer: 'L_avg = 2.20 bit/sym ；H = 2.138 bit ；η = 97.2% ；C = 1.364 (R = 26.7%)',
    relatedChapterId: 'dip-c7-compression',
    relatedLabId: 'dip-compression',
  },
  {
    id: 'deq-canny-hough-otsu',
    courseId: 'dip',
    source: 'Lectures 14–16 · Segmentation Core',
    part: 'part2',
    topic: 'Canny, Hough & Otsu Segmentation',
    priority: 'A',
    title: 'Canny / Hough / Otsu 图像分割综合大题',
    prompt:
      '(a) 某 3×3 梯度中心像素幅值为 85、方向为 $0^\\circ$（水平），其左右像素幅值为 70 与 92，上下为 30 与 40，经 Canny 非极大值抑制 (NMS) 后中心值变多少？(b) 已知图像中有三点 $(0,2), (1,1), (2,0)$，写出它们在极坐标霍夫空间中的共同交点 $(\\theta^*, \\rho^*)$；(c) 简述 Otsu 阈值与基本全局迭代阈值的区别。',
    hint: '(a) NMS 是沿着**梯度方向**（垂直于边缘方向）比较前后两邻域！$0^\\circ$ 梯度看左右，不是看上下！(b) 三点在直线 $x + y = 2$ 上！',
    steps: [
      {
        title: '(a) Canny NMS 沿梯度方向 0° (左右) 比较',
        detail:
          '梯度方向为水平 $0^\\circ$，故将中心 85 与左右邻居 70、92 比较。因为 $85 < 92$（不是局部极大值），中心像素被**直接抑制置 0**！',
      },
      {
        title: '(b) 极坐标霍夫空间交点求解',
        detail:
          '三点共线满足 $x + y = 2$，两边同除以 $\\sqrt{2}$ 化为法线式 $x\\cos 45^\\circ + y\\sin 45^\\circ = \\sqrt{2}$：',
        latex: '\\theta^* = 45^\\circ, \\qquad \\rho^* = \\sqrt{2} \\approx 1.414',
      },
      {
        title: '(c) Otsu vs 基本全局迭代阈值',
        detail:
          '基本全局迭代阈值反复令 $T_{\\text{new}} = \\frac{1}{2}(m_1 + m_2)$ 收敛到两类中点（假定两类方差与占比相近）；Otsu 直接遍历所有灰度级以**最大化类间方差 $\\sigma_B^2(k) = P_1 P_2(m_1-m_2)^2$**，无需初始值、对类占比不等的双峰直方图更具统计最优性！',
      },
    ],
    finalAnswer: '(a) 被 NMS 置 0；(b) θ*=45°, ρ*=√2；(c) Otsu 无需初值且最大化类间方差 σ_B²',
    relatedChapterId: 'dip-c8-segmentation',
    relatedLabId: 'dip-segmentation',
  },
];
