import React, { useState, useMemo } from 'react';

type MorphOp = 'orig' | 'erode' | 'dilate' | 'open' | 'close' | 'boundary';
type SeType = 'cross' | 'square';

// 9x9 binary shape containing: main solid block with 1-pixel hole, a 1-pixel thin bridge, and an isolated 1-pixel noise speck!
const INITIAL_GRID: number[][] = [
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 1, 1, 0, 0, 0, 1, 0],
  [0, 1, 0, 1, 0, 0, 0, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 1, 1, 0, 1, 1, 1, 0],
  [0, 1, 1, 1, 0, 1, 1, 1, 0],
  [0, 0, 0, 0, 0, 1, 1, 1, 0],
  [0, 0, 1, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
];

const SE_OFFSETS: Record<SeType, [number, number][]> = {
  cross: [
    [0, 0],
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ],
  square: [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],  [0, 0],  [0, 1],
    [1, -1],  [1, 0],  [1, 1],
  ],
};

function erode(g: number[][], offsets: [number, number][]) {
  const H = g.length;
  const W = g[0].length;
  return Array.from({ length: H }, (_, r) =>
    Array.from({ length: W }, (_, c) => {
      for (const [dr, dc] of offsets) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nr >= H || nc < 0 || nc >= W || g[nr][nc] === 0) return 0;
      }
      return 1;
    }),
  );
}

function dilate(g: number[][], offsets: [number, number][]) {
  const H = g.length;
  const W = g[0].length;
  return Array.from({ length: H }, (_, r) =>
    Array.from({ length: W }, (_, c) => {
      for (const [dr, dc] of offsets) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < H && nc >= 0 && nc < W && g[nr][nc] === 1) return 1;
      }
      return 0;
    }),
  );
}

const OP_META: Record<MorphOp, { name: string; sym: string; desc: string }> = {
  orig: { name: '原图 A', sym: 'A', desc: '点击任意像素可自由绘制！默认图案包含：左上空洞、中间细桥、右上/左下孤立噪声点。' },
  erode: { name: '腐蚀 Erosion', sym: 'A ⊖ B', desc: '只有当结构元 B 完整包含在 A 中时中心才保留为 1 → 整体瘦身、彻底消除细小噪声点与细桥！' },
  dilate: { name: '膨胀 Dilation', sym: 'A ⊕ B', desc: '只要反射结构元与 A 有任意交集中心即置 1 → 整体变胖、填平内部小孔与细小裂缝！' },
  open: { name: '开运算 Opening', sym: 'A ∘ B = (A⊖B)⊕B', desc: '先腐蚀后膨胀：保留主体尺寸不变，同时消除外部孤立噪点、切断细桥、平滑凸出毛刺！' },
  close: { name: '闭运算 Closing', sym: 'A • B = (A⊕B)⊖B', desc: '先膨胀后腐蚀：保留主体尺寸不变，同时填补内部小孔洞、桥接狭窄缝隙！' },
  boundary: { name: '边界提取 Boundary', sym: 'β(A) = A − (A⊖B)', desc: '用原图减去腐蚀后的内部核，精准剥离出 1 像素宽的物体外/内边界！' },
};

export const MorphologyLab: React.FC = () => {
  const [grid, setGrid] = useState<number[][]>(INITIAL_GRID);
  const [op, setOp] = useState<MorphOp>('open');
  const [se, setSe] = useState<SeType>('cross');

  const offsets = SE_OFFSETS[se];

  const result = useMemo(() => {
    switch (op) {
      case 'orig':
        return grid;
      case 'erode':
        return erode(grid, offsets);
      case 'dilate':
        return dilate(grid, offsets);
      case 'open':
        return dilate(erode(grid, offsets), offsets);
      case 'close':
        return erode(dilate(grid, offsets), offsets);
      case 'boundary': {
        const er = erode(grid, offsets);
        return grid.map((row, r) => row.map((v, c) => (v === 1 && er[r][c] === 0 ? 1 : 0)));
      }
    }
  }, [grid, op, offsets]);

  const toggleCell = (r: number, c: number) => {
    setGrid((prev) =>
      prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? (v ? 0 : 1) : v)) : row)),
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(OP_META) as MorphOp[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setOp(k)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-all ${
                op === k
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-bold'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
              }`}
            >
              {OP_META[k].name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {(['cross', 'square'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSe(s)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono-tech border cursor-pointer ${
                se === s
                  ? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--accent-copper)] font-bold'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
              }`}
            >
              SE: {s === 'cross' ? '3×3 十字' : '3×3 方块'}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setGrid(INITIAL_GRID)}
            className="px-2 py-1 rounded-lg text-[11px] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            重置图形
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Editable Original Grid */}
        <div className="md:col-span-5 p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mb-2 text-center">
            原图 A（点击像素自由涂画 / 擦除）
          </div>
          <div className="grid grid-cols-9 gap-1 max-w-[260px] mx-auto">
            {grid.map((row, r) =>
              row.map((v, c) => (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => toggleCell(r, c)}
                  className={`aspect-square rounded-sm border cursor-pointer transition-colors ${
                    v
                      ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)]'
                      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                />
              )),
            )}
          </div>
        </div>

        {/* Structuring Element visual */}
        <div className="md:col-span-2 flex flex-col items-center gap-1.5">
          <div className="text-[11px] font-mono-tech font-bold text-[var(--accent-copper)]">
            {OP_META[op].sym}
          </div>
          <div className="grid grid-cols-3 gap-1 p-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)]">
            {[-1, 0, 1].map((dr) =>
              [-1, 0, 1].map((dc) => {
                const on = offsets.some(([r, c]) => r === dr && c === dc);
                return (
                  <div
                    key={`${dr}-${dc}`}
                    className={`w-5 h-5 rounded-xs flex items-center justify-center text-[9px] font-mono-tech font-bold ${
                      on ? 'bg-[var(--accent-copper)] text-white' : 'bg-[var(--bg-surface)] opacity-35'
                    }`}
                  >
                    {dr === 0 && dc === 0 ? '●' : on ? '1' : ''}
                  </div>
                );
              }),
            )}
          </div>
          <span className="text-[10px] font-mono-tech text-[var(--text-muted)]">结构元 B</span>
        </div>

        {/* Diff-Highlighted Output Grid */}
        <div className="md:col-span-5 p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mb-2 text-center">
            运算结果（红虚=被删 · 绿亮=新增 · 青=保留）
          </div>
          <div className="grid grid-cols-9 gap-1 max-w-[260px] mx-auto">
            {result.map((row, r) =>
              row.map((v, c) => {
                const orig = grid[r][c];
                const removed = orig === 1 && v === 0;
                const added = orig === 0 && v === 1;
                return (
                  <div
                    key={`${r}-${c}`}
                    className={`aspect-square rounded-sm border transition-all ${
                      added
                        ? 'bg-emerald-500 border-emerald-400'
                        : v === 1
                          ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)]'
                          : removed
                            ? 'bg-rose-500/20 border-rose-500/60 border-dashed'
                            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)]'
                    }`}
                  />
                );
              }),
            )}
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] leading-relaxed">
        <strong className="text-[var(--accent-primary)]">{OP_META[op].name} ({OP_META[op].sym})：</strong>
        {OP_META[op].desc}
      </div>
    </div>
  );
};
