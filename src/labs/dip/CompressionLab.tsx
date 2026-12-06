import React, { useState, useMemo } from 'react';

interface HuffSym {
  sym: string;
  prob: number;
}

const GONZALEZ_EX: HuffSym[] = [
  { sym: 'a2', prob: 0.4 },
  { sym: 'a6', prob: 0.3 },
  { sym: 'a1', prob: 0.1 },
  { sym: 'a4', prob: 0.1 },
  { sym: 'a3', prob: 0.06 },
  { sym: 'a5', prob: 0.04 },
];

const UNIFORM_EX: HuffSym[] = [
  { sym: 's1', prob: 0.25 },
  { sym: 's2', prob: 0.25 },
  { sym: 's3', prob: 0.25 },
  { sym: 's4', prob: 0.25 },
];

const SKEWED_EX: HuffSym[] = [
  { sym: 'bg', prob: 0.72 },
  { sym: 'e1', prob: 0.14 },
  { sym: 'e2', prob: 0.08 },
  { sym: 'e3', prob: 0.04 },
  { sym: 'e4', prob: 0.02 },
];

// Typical 8x8 DCT magnitude block (upper-left DC/low freq, bottom-right high freq)
const SAMPLE_DCT_8X8 = [
  [120, -28, 12, -5, 2, -1, 0, 0],
  [-22, 18, -9, 4, -2, 1, 0, 0],
  [11, -8, 6, -3, 1, 0, 0, 0],
  [-6, 5, -3, 2, -1, 0, 0, 0],
  [3, -2, 1, -1, 0, 0, 0, 0],
  [-1, 1, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];

const STD_JPEG_Q = [
  [16, 11, 10, 16, 24, 40, 51, 61],
  [12, 12, 14, 19, 26, 58, 60, 55],
  [14, 13, 16, 24, 40, 57, 69, 56],
  [14, 17, 22, 29, 51, 87, 80, 62],
  [18, 22, 37, 56, 68, 109, 103, 77],
  [24, 35, 55, 64, 81, 104, 113, 92],
  [49, 64, 78, 87, 103, 121, 120, 101],
  [72, 92, 95, 98, 112, 100, 103, 99],
];

interface Node {
  prob: number;
  sym?: string;
  left?: Node;
  right?: Node;
}

function buildHuffman(items: HuffSym[]) {
  const sum = items.reduce((a, b) => a + b.prob, 0) || 1;
  const norm = items.map((it) => ({ sym: it.sym, prob: it.prob / sum }));
  const queue: Node[] = norm.map((it) => ({ sym: it.sym, prob: it.prob }));
  const merges: string[] = [];

  while (queue.length > 1) {
    queue.sort((a, b) => a.prob - b.prob);
    const low1 = queue.shift()!;
    const low2 = queue.shift()!;
    merges.push(`合并 ${low2.prob.toFixed(2)} + ${low1.prob.toFixed(2)} = ${(low1.prob + low2.prob).toFixed(2)}`);
    queue.push({ prob: low1.prob + low2.prob, left: low2, right: low1 });
  }

  const codes: Record<string, string> = {};
  const traverse = (n: Node | undefined, prefix: string) => {
    if (!n) return;
    if (n.sym) {
      codes[n.sym] = prefix || '0';
      return;
    }
    traverse(n.left, prefix + '0');
    traverse(n.right, prefix + '1');
  };
  traverse(queue[0], '');

  const rows = norm
    .map((it) => ({ ...it, code: codes[it.sym], len: codes[it.sym].length }))
    .sort((a, b) => b.prob - a.prob);

  const entropy = rows.reduce((acc, r) => acc - (r.prob > 0 ? r.prob * Math.log2(r.prob) : 0), 0);
  const lAvg = rows.reduce((acc, r) => acc + r.prob * r.len, 0);
  const fixedBits = Math.ceil(Math.log2(Math.max(2, rows.length)));
  const efficiency = (entropy / Math.max(1e-6, lAvg)) * 100;
  const cr = fixedBits / Math.max(1e-6, lAvg);
  const rd = (1 - 1 / cr) * 100;

  return { rows, merges, entropy, lAvg, fixedBits, efficiency, cr, rd };
}

export const CompressionLab: React.FC = () => {
  const [tab, setTab] = useState<'huffman' | 'jpeg'>('huffman');
  const [symbols, setSymbols] = useState<HuffSym[]>(GONZALEZ_EX);
  const [quality, setQuality] = useState(50);

  const huff = useMemo(() => buildHuffman(symbols), [symbols]);

  // JPEG quantization scaling
  const qScale = quality < 50 ? 50 / Math.max(5, quality) : (100 - quality) / 50;
  const quantBlock = useMemo(() => {
    let nonZero = 0;
    const mat = SAMPLE_DCT_8X8.map((row, r) =>
      row.map((val, c) => {
        const step = Math.max(1, Math.round(STD_JPEG_Q[r][c] * Math.max(0.15, qScale * 0.45)));
        const q = Math.round(val / step);
        if (q !== 0) nonZero++;
        return q;
      }),
    );
    return { mat, nonZero, zeroPct: ((64 - nonZero) / 64) * 100 };
  }, [qScale]);

  return (
    <div className="space-y-4">
      <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => setTab('huffman')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
            tab === 'huffman'
              ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          霍夫曼编码树 & 香农熵计算器 (Lec 13)
        </button>
        <button
          type="button"
          onClick={() => setTab('jpeg')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
            tab === 'jpeg'
              ? 'bg-[var(--bg-surface)] text-[var(--accent-copper)] shadow-xs'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          JPEG 8×8 DCT 量化与高频归零实验室
        </button>
      </div>

      {tab === 'huffman' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {[
              { lbl: '教材 Gonzalez 经典 6 符号例题', data: GONZALEZ_EX },
              { lbl: '高偏斜概率 (高压缩率)', data: SKEWED_EX },
              { lbl: '等概率 4 符号 (零冗余)', data: UNIFORM_EX },
            ].map((p) => (
              <button
                key={p.lbl}
                type="button"
                onClick={() => setSymbols(p.data)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--accent-primary)] text-[var(--text-secondary)] cursor-pointer"
              >
                {p.lbl}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-7 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <table className="w-full text-xs font-mono-tech text-left border-collapse">
                <thead>
                  <tr className="bg-[var(--bg-subtle)]/70 border-b border-[var(--border-subtle)]">
                    <th className="px-3 py-2">符号</th>
                    <th className="px-3 py-2">概率 p_k</th>
                    <th className="px-3 py-2 text-[var(--accent-primary)]">最优前缀码</th>
                    <th className="px-3 py-2">码长 l_k</th>
                    <th className="px-3 py-2">贡献 p_k·l_k</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]/60">
                  {huff.rows.map((r) => (
                    <tr key={r.sym}>
                      <td className="px-3 py-2 font-bold">{r.sym}</td>
                      <td className="px-3 py-2">{r.prob.toFixed(2)}</td>
                      <td className="px-3 py-2 font-bold text-[var(--accent-primary)]">{r.code}</td>
                      <td className="px-3 py-2">{r.len} bit</td>
                      <td className="px-3 py-2">{(r.prob * r.len).toFixed(3)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="grid grid-cols-2 gap-2 font-mono-tech text-center">
                <div className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <div className="text-[10px] text-[var(--text-muted)]">信源熵 H</div>
                  <div className="text-base font-bold text-[var(--accent-primary)]">{huff.entropy.toFixed(3)} bit</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <div className="text-[10px] text-[var(--text-muted)]">平均码长 L_avg</div>
                  <div className="text-base font-bold text-[var(--accent-copper)]">{huff.lAvg.toFixed(3)} bit</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <div className="text-[10px] text-[var(--text-muted)]">编码效率 η = H/L</div>
                  <div className="text-base font-bold text-emerald-600 dark:text-emerald-400">{huff.efficiency.toFixed(1)}%</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <div className="text-[10px] text-[var(--text-muted)]">压缩比 C ({huff.fixedBits}bit→L)</div>
                  <div className="text-base font-bold text-[var(--accent-indigo)]">{huff.cr.toFixed(2)}:1</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-mono-tech space-y-1 text-[var(--text-secondary)]">
                <div className="font-bold text-[var(--text-primary)]">自底向上合并轨迹：</div>
                {huff.merges.map((m, i) => (
                  <div key={i}>Step {i + 1}: {m}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* JPEG 8x8 Quantization Matrix */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
            <div className="flex justify-between text-[11px] font-mono-tech text-[var(--text-muted)] mb-2">
              <span>量化后 8×8 DCT 系数块（左上=DC低频，右下=高频）</span>
              <span className="font-bold text-[var(--accent-copper)]">零系数占比 {quantBlock.zeroPct.toFixed(0)}%</span>
            </div>
            <div className="grid grid-cols-8 gap-1">
              {quantBlock.mat.map((row, r) =>
                row.map((v, c) => (
                  <div
                    key={`${r}-${c}`}
                    className={`h-8 rounded flex items-center justify-center font-mono-tech text-[11px] font-bold border ${
                      r === 0 && c === 0
                        ? 'bg-[var(--accent-copper)] text-white border-[var(--accent-copper)]'
                        : v !== 0
                          ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] border-[var(--accent-primary)]/40'
                          : 'bg-[var(--bg-surface)] text-[var(--text-muted)]/55 border-[var(--border-subtle)]'
                    }`}
                  >
                    {v}
                  </div>
                )),
              )}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2">
              <label className="block">
                <div className="flex justify-between text-xs font-mono-tech mb-1">
                  <span>JPEG 质量因子 Quality</span>
                  <span className="font-bold text-[var(--accent-copper)]">{quality}% (非零仅 {quantBlock.nonZero}/64 项)</span>
                </div>
                <input type="range" min={10} max={95} step={5} value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="w-full studio-slider" />
              </label>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs leading-relaxed text-[var(--text-secondary)] space-y-1.5">
              <div className="font-bold text-[var(--accent-primary)]">JPEG 压缩五步核心流水线</div>
              <div className="font-mono-tech text-[11px] text-[var(--text-primary)]">
                8×8 分块 (-128) → 2D DCT → 量化表(唯一有损步!) → Zig-Zag 扫描 → RLE + 霍夫曼编码
              </div>
              <p className="m-0">
                人眼对高频细节不敏感（心理视觉冗余），量化表把右下角高频系数除成大片连续的 0，随后 Zig-Zag 蛇形扫描把这些 0 聚成超长零游程（EOB 结束符一笔带过），实现超高压缩比！
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
