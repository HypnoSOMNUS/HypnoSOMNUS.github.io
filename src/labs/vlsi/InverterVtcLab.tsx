import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

function solveVtcPoint(vin: number, vdd: number, vtn: number, vtpMag: number, betaRatio: number): {
  vout: number;
  region: 'A' | 'B' | 'C' | 'D' | 'E';
  nState: string;
  pState: string;
  iddNorm: number;
} {
  // betaRatio = beta_p / beta_n
  const r = Math.sqrt(1 / betaRatio); // sqrt(beta_n / beta_p)
  const vinv = (vdd - vtpMag + vtn * r) / (1 + r);

  if (vin <= vtn) {
    return { vout: vdd, region: 'A', nState: 'Cutoff', pState: 'Linear', iddNorm: 0 };
  }
  if (vin >= vdd - vtpMag) {
    return { vout: 0, region: 'E', nState: 'Linear', pState: 'Cutoff', iddNorm: 0 };
  }

  // Sharp region C around vinv
  if (Math.abs(vin - vinv) < 0.015) {
    const idPeak = Math.pow(vinv - vtn, 2);
    return { vout: vdd / 2, region: 'C', nState: 'Saturation', pState: 'Saturation', iddNorm: idPeak };
  }

  if (vin < vinv) {
    // Region B: NMOS Sat, PMOS Linear
    // beta_p * ((vdd - vin - vtpMag)*u - u^2/2) = (beta_n/2)*(vin - vtn)^2, u = vdd - vout
    const a = vdd - vin - vtpMag;
    const rhs = (1 / betaRatio) * 0.5 * Math.pow(vin - vtn, 2);
    const disc = Math.max(0, a * a - 2 * rhs);
    const u = a - Math.sqrt(disc);
    const vout = Math.max(0, Math.min(vdd, vdd - u));
    const iddNorm = Math.pow(vin - vtn, 2);
    return { vout, region: 'B', nState: 'Saturation', pState: 'Linear', iddNorm };
  } else {
    // Region D: NMOS Linear, PMOS Sat
    // beta_n * ((vin - vtn)*y - y^2/2) = (beta_p/2)*(vdd - vin - vtpMag)^2, y = vout
    const a = vin - vtn;
    const rhs = betaRatio * 0.5 * Math.pow(vdd - vin - vtpMag, 2);
    const disc = Math.max(0, a * a - 2 * rhs);
    const vout = Math.max(0, Math.min(vdd, a - Math.sqrt(disc)));
    const iddNorm = betaRatio * Math.pow(vdd - vin - vtpMag, 2);
    return { vout, region: 'D', nState: 'Linear', pState: 'Saturation', iddNorm };
  }
}

export const InverterVtcLab: React.FC = () => {
  const [vdd, setVdd] = useState(3.3);
  const [vtn, setVtn] = useState(0.6);
  const [vtpMag, setVtpMag] = useState(0.6);
  const [wlp, setWlp] = useState(10);
  const [wln, setWln] = useState(5);
  const [vinProbe, setVinProbe] = useState(1.65);
  const [showQ13, setShowQ13] = useState(false);

  // mu_n / mu_p = 2 => beta_p / beta_n = (wlp / wln) * 0.5
  const betaRatio = (wlp / wln) * 0.5;
  const r = Math.sqrt(1 / betaRatio);
  const vinv = (vdd - vtpMag + vtn * r) / (1 + r);

  const probe = solveVtcPoint(Math.min(vinProbe, vdd), vdd, vtn, vtpMag, betaRatio);

  // Sample curve and find numerical unity-gain points VIL and VIH
  const curveData = useMemo(() => {
    const N = 160;
    const pts: { vin: number; vout: number; idd: number }[] = [];
    let maxIdd = 0.001;
    for (let i = 0; i <= N; i++) {
      const x = (i / N) * vdd;
      const res = solveVtcPoint(x, vdd, vtn, vtpMag, betaRatio);
      pts.push({ vin: x, vout: res.vout, idd: res.iddNorm });
      if (res.iddNorm > maxIdd) maxIdd = res.iddNorm;
    }

    // Approximate VIL (slope crosses -1 from left) and VIH (slope returns above -1 on right)
    let vil = vtn;
    let vih = vdd - vtpMag;
    let voh = vdd;
    let vol = 0;
    for (let i = 1; i < N; i++) {
      const slope = (pts[i + 1].vout - pts[i - 1].vout) / (pts[i + 1].vin - pts[i - 1].vin);
      if (pts[i].vin < vinv && slope <= -1) {
        vil = pts[i].vin;
        voh = pts[i].vout;
        break;
      }
    }
    for (let i = N - 1; i > 1; i--) {
      const slope = (pts[i + 1].vout - pts[i - 1].vout) / (pts[i + 1].vin - pts[i - 1].vin);
      if (pts[i].vin > vinv && slope <= -1) {
        vih = pts[i].vin;
        vol = pts[i].vout;
        break;
      }
    }

    return {
      pts,
      maxIdd,
      vil,
      vih,
      voh,
      vol,
      nml: Math.max(0, vil - vol),
      nmh: Math.max(0, voh - vih),
    };
  }, [vdd, vtn, vtpMag, betaRatio, vinv]);

  const W = 380;
  const H = 250;
  const pL = 42;
  const pB = 32;
  const pT = 18;
  const pR = 20;
  const toX = (v: number) => pL + (v / vdd) * (W - pL - pR);
  const toY = (v: number) => H - pB - (v / vdd) * (H - pT - pB);

  const vtcPath = curveData.pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.vin).toFixed(1)} ${toY(p.vout).toFixed(1)}`)
    .join(' ');

  const iddPath = curveData.pts
    .map((p, i) => {
      const yVal = (p.idd / curveData.maxIdd) * vdd * 0.42;
      return `${i === 0 ? 'M' : 'L'} ${toX(p.vin).toFixed(1)} ${toY(yVal).toFixed(1)}`;
    })
    .join(' ');

  // Q1-3 five reference curves (W/L ratios)
  const q13Curves = [
    { id: '(1) → (D)', ratio: (2 / 10) * 0.5, label: 'n=10, p=2', color: '#ef4444' },
    { id: '(2) → (C)', ratio: (5 / 10) * 0.5, label: 'n=10, p=5', color: '#f97316' },
    { id: '(3) → (A)', ratio: (10 / 10) * 0.5, label: 'n=10, p=10', color: '#eab308' },
    { id: '(4) → (B)', ratio: (10 / 5) * 0.5, label: 'n=5, p=10', color: '#10b981' },
    { id: '(5) → (E)', ratio: (10 / 2) * 0.5, label: 'n=2, p=10', color: '#3b82f6' },
  ];

  const makeRefPath = (br: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const x = (i / 80) * vdd;
      const y = solveVtcPoint(x, vdd, vtn, vtpMag, br).vout;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono-tech">
          <span className="px-2.5 py-1 rounded-lg bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-bold">
            V_inv = {vinv.toFixed(2)} V
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] text-[var(--text-primary)]">
            β_p / β_n = {betaRatio.toFixed(2)}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/12 text-emerald-700 dark:text-emerald-300">
            NM_L={curveData.nml.toFixed(2)}V · NM_H={curveData.nmh.toFixed(2)}V
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowQ13((s) => !s)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-all ${
            showQ13
              ? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--accent-copper)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
          }`}
        >
          {showQ13 ? '隐藏真题 Q1-3 五曲线对照' : '叠加真题 Q1-3 五条曲线对照'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* VTC SVG Graph */}
        <div className="lg:col-span-7 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
            {/* Noise margin shaded bands */}
            <rect
              x={toX(0)} y={pT}
              width={Math.max(0, toX(curveData.vil) - toX(0))}
              height={H - pT - pB}
              fill="#10b981" fillOpacity="0.07"
            />
            <rect
              x={toX(curveData.vih)} y={pT}
              width={Math.max(0, toX(vdd) - toX(curveData.vih))}
              height={H - pT - pB}
              fill="#3b82f6" fillOpacity="0.07"
            />

            {/* Axes */}
            <line x1={pL} y1={pT} x2={pL} y2={H - pB} stroke="var(--border-strong)" strokeWidth="1.5" />
            <line x1={pL} y1={H - pB} x2={W - pR} y2={H - pB} stroke="var(--border-strong)" strokeWidth="1.5" />

            {/* Vout = Vin diagonal */}
            <line x1={toX(0)} y1={toY(0)} x2={toX(vdd)} y2={toY(vdd)} stroke="var(--text-muted)" strokeDasharray="4 4" strokeOpacity="0.4" />

            {/* Optional Q1-3 five curve overlay */}
            {showQ13 &&
              q13Curves.map((c) => (
                <path key={c.id} d={makeRefPath(c.ratio)} fill="none" stroke={c.color} strokeWidth="1.6" strokeOpacity="0.72" />
              ))}

            {/* Shoot-through current I_DD bell curve */}
            <path d={iddPath} fill="none" stroke="#f97316" strokeWidth="1.8" strokeDasharray="3 2" strokeOpacity="0.8" />

            {/* Main VTC curve */}
            <path d={vtcPath} fill="none" stroke="var(--accent-primary)" strokeWidth="3" />

            {/* Unity-gain markers VIL / VIH */}
            <circle cx={toX(curveData.vil)} cy={toY(curveData.voh)} r="4" fill="#10b981" />
            <circle cx={toX(curveData.vih)} cy={toY(curveData.vol)} r="4" fill="#3b82f6" />

            {/* Vinv marker */}
            <circle cx={toX(vinv)} cy={toY(vinv)} r="4.5" fill="#f59e0b" stroke="#fff" strokeWidth="1.5" />

            {/* Live Vin probe vertical line + dot */}
            <line
              x1={toX(Math.min(vinProbe, vdd))} y1={pT}
              x2={toX(Math.min(vinProbe, vdd))} y2={H - pB}
              stroke="var(--accent-copper)" strokeWidth="1.2" strokeDasharray="3 3"
            />
            <motion.circle
              cx={toX(Math.min(vinProbe, vdd))}
              cy={toY(probe.vout)}
              animate={{ cx: toX(Math.min(vinProbe, vdd)), cy: toY(probe.vout) }}
              transition={{ type: 'spring', stiffness: 280, damping: 25 }}
              r="6"
              fill="var(--accent-copper)"
              stroke="#fff"
              strokeWidth="2"
            />

            {/* Axis Labels */}
            <text x={W - 55} y={H - 8} fill="var(--text-secondary)" fontSize="10.5" fontFamily="JetBrains Mono">V_in (V)</text>
            <text x="6" y="22" fill="var(--text-secondary)" fontSize="10.5" fontFamily="JetBrains Mono">V_out</text>
            <text x={toX(vdd / 2) - 20} y={H - 12} fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono">VDD/2</text>
            <text x={pL + 8} y={pT + 14} fill="#10b981" fontSize="9.5" fontFamily="JetBrains Mono">NM_L</text>
            <text x={W - 60} y={pT + 14} fill="#3b82f6" fontSize="9.5" fontFamily="JetBrains Mono">NM_H</text>
            <text x={toX(vinv) + 6} y={toY(vdd * 0.42)} fill="#f97316" fontSize="9.5" fontFamily="JetBrains Mono">I_DD(短路峰值)</text>
          </svg>

          {showQ13 && (
            <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-mono-tech">
              {q13Curves.map((c) => (
                <span key={c.id} className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <strong>{c.id}</strong> ({c.label})
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Probe & Controls */}
        <div className="lg:col-span-5 space-y-3">
          {/* Live 5-region probe readout */}
          <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[var(--text-primary)]">
                当前探针工作区：Region <strong className="text-[var(--accent-copper)] text-sm">{probe.region}</strong>
              </span>
              <span className="font-mono-tech text-xs text-[var(--accent-primary)] font-bold">
                V_out = {probe.vout.toFixed(2)} V
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono-tech mb-2.5">
              <div className="p-2 rounded-lg bg-[var(--bg-subtle)]">
                <div className="text-[10px] text-[var(--text-muted)]">NMOS 状态</div>
                <div className="font-bold text-emerald-600 dark:text-emerald-400">{probe.nState}</div>
              </div>
              <div className="p-2 rounded-lg bg-[var(--bg-subtle)]">
                <div className="text-[10px] text-[var(--text-muted)]">PMOS 状态</div>
                <div className="font-bold text-amber-600 dark:text-amber-400">{probe.pState}</div>
              </div>
            </div>
            <label className="block">
              <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                <span>拖动扫描输入 V_in</span>
                <span className="font-semibold text-[var(--accent-copper)]">{Math.min(vinProbe, vdd).toFixed(2)} V</span>
              </div>
              <input type="range" min={0} max={vdd} step={0.05} value={Math.min(vinProbe, vdd)} onChange={(e) => setVinProbe(Number(e.target.value))} className="w-full studio-slider" />
            </label>
          </div>

          {/* Device Sizing Sliders */}
          <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2.5">
            <div className="text-xs font-semibold text-[var(--text-primary)]">
              调节 PMOS/NMOS 尺寸比（观察 VTC 左右平移！）
            </div>
            {[
              { label: '(W/L)_p (PMOS 强度 ↑ → 右移)', v: wlp, min: 2, max: 20, step: 1, set: setWlp, u: '' },
              { label: '(W/L)_n (NMOS 强度 ↑ → 左移)', v: wln, min: 2, max: 20, step: 1, set: setWln, u: '' },
              { label: 'V_DD', v: vdd, min: 1.0, max: 5.0, step: 0.1, set: setVdd, u: 'V' },
              { label: 'V_tn = |V_tp|', v: vtn, min: 0.2, max: 1.0, step: 0.05, set: (x: number) => { setVtn(x); setVtpMag(x); }, u: 'V' },
            ].map((s) => (
              <label key={s.label} className="block">
                <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                  <span className="text-[var(--text-secondary)]">{s.label}</span>
                  <span className="font-semibold text-[var(--accent-primary)]">{s.v.toFixed(s.u ? 2 : 0)}{s.u}</span>
                </div>
                <input type="range" min={s.min} max={s.max} step={s.step} value={s.v} onChange={(e) => s.set(Number(e.target.value))} className="w-full studio-slider" />
              </label>
            ))}
            <div className="text-[11px] text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]">
              口诀：<strong>PMOS 越强（βp/βn 越大）→ VTC 越靠右</strong>（需要更高的 Vin 才能把输出拉低）！
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
