import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export const MosfetPhysicsLab: React.FC = () => {
  const [mosType, setMosType] = useState<'nmos' | 'pmos'>('nmos');
  const [vgs, setVgs] = useState(2.2); // magnitude |Vgs| (Vgs for NMOS, Vsg for PMOS)
  const [vds, setVds] = useState(1.8); // magnitude |Vds| (Vds for NMOS, Vsd for PMOS)
  const [vsb, setVsb] = useState(0.0); // body bias magnitude
  const [lambda, setLambda] = useState(0.05);
  const [wlRatio, setWlRatio] = useState(5);

  const vt0 = 0.7;
  const gamma = 0.45;
  const phiS = 0.6;
  const kp = mosType === 'nmos' ? 200 : 100; // uA/V^2

  // Body effect threshold shift
  const vt = vt0 + gamma * (Math.sqrt(phiS + vsb) - Math.sqrt(phiS));
  const vov = Math.max(0, vgs - vt);

  const region: 'cutoff' | 'linear' | 'saturation' =
    vgs <= vt ? 'cutoff' : vds < vov ? 'linear' : 'saturation';

  const calcId = (g: number, d: number, vth: number) => {
    if (g <= vth) return 0;
    const ov = g - vth;
    const clm = 1 + lambda * d;
    if (d < ov) {
      return kp * wlRatio * (ov * d - 0.5 * d * d) * clm; // uA
    }
    return 0.5 * kp * wlRatio * ov * ov * clm; // uA
  };

  const idMicroA = calcId(vgs, vds, vt);
  const idMilliA = idMicroA / 1000;

  // Gate capacitance partition
  const capPartition = useMemo(() => {
    if (region === 'cutoff') return { cgb: '100% (Cox·W·L)', cgs: '0', cgd: '0' };
    if (region === 'linear') return { cgb: '0', cgs: '1/2 Cox·W·L', cgd: '1/2 Cox·W·L' };
    return { cgb: '0', cgs: '2/3 Cox·W·L', cgd: '≈ 0 (Pinch-off)' };
  }, [region]);

  // Plot geometry for I-V curves
  const W = 360;
  const H = 220;
  const padL = 42;
  const padB = 30;
  const padT = 16;
  const padR = 18;
  const maxV = 3.3;
  const maxI = Math.max(0.5, calcId(3.3, 3.3, vt0) / 1000) * 1.08;

  const toX = (v: number) => padL + (v / maxV) * (W - padL - padR);
  const toY = (iMa: number) => H - padB - (Math.min(iMa, maxI) / maxI) * (H - padT - padB);

  const familyVgs = [1.2, 1.8, 2.4, 3.0];

  const makeCurve = (vg: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const vd = (i / 40) * maxV;
      const val = calcId(vg, vd, vt) / 1000;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(vd).toFixed(1)} ${toY(val).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const satBoundaryPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 35; i++) {
      const ov = (i / 35) * (maxV - vt);
      const vd = ov;
      const val = (0.5 * kp * wlRatio * ov * ov * (1 + lambda * vd)) / 1000;
      if (val <= maxI) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toX(vd).toFixed(1)} ${toY(val).toFixed(1)}`);
      }
    }
    return pts.join(' ');
  }, [vt, kp, wlRatio, lambda, maxI]);

  // Channel shape parameters for cross-section animation
  const channelLeftH = region === 'cutoff' ? 0 : Math.min(26, 6 + vov * 9);
  const pinchRatio = region === 'cutoff' ? 0 : region === 'saturation' ? 0 : Math.max(0.15, 1 - vds / Math.max(0.01, vov));
  const channelRightH = channelLeftH * pinchRatio;
  const channelLengthPx = region === 'saturation' ? Math.max(66, 130 - (vds - vov) * 16) : 130;
  const depletionDepth = 16 + vsb * 12;

  const regionBadge = {
    cutoff: { label: 'CUTOFF 截止区', color: 'bg-slate-500/15 text-slate-600 dark:text-slate-300 border-slate-500/30' },
    linear: { label: 'LINEAR / TRIODE 线性区', color: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35' },
    saturation: { label: 'SATURATION 饱和区', color: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35' },
  }[region];

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
          {(['nmos', 'pmos'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setMosType(t)}
              className={`px-3 py-1 rounded-lg text-xs font-mono-tech font-semibold uppercase transition-all cursor-pointer ${
                mosType === t
                  ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {t === 'nmos' ? 'nMOS (电子沟道)' : 'pMOS (空穴沟道)'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-mono-tech font-semibold border ${regionBadge.color}`}>
            {regionBadge.label}
          </span>
          <span className="px-2.5 py-1 rounded-lg text-xs font-mono-tech bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
            {mosType === 'nmos' ? 'I_DS' : 'I_SD'} = <strong>{idMilliA.toFixed(3)} mA</strong>
          </span>
        </div>
      </div>

      {/* Main Split Visuals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Animated Physical Cross-section */}
        <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5">
          <div className="flex items-center justify-between text-[11px] font-mono-tech text-[var(--text-muted)] mb-2">
            <span>DEVICE CROSS-SECTION · 沟道反型与夹断动画</span>
            <span>V_t = {vt.toFixed(2)} V (ΔV_t = +{(vt - vt0).toFixed(2)} V)</span>
          </div>
          <svg viewBox="0 0 360 205" className="w-full h-auto select-none">
            {/* Substrate */}
            <rect
              x="20" y="75" width="320" height="115" rx="8"
              fill={mosType === 'nmos' ? 'rgba(59,130,246,0.08)' : 'rgba(234,179,8,0.12)'}
              stroke="var(--border-strong)" strokeWidth="1.5"
            />
            <text x="122" y="178" fill="var(--text-muted)" fontSize="11" fontFamily="JetBrains Mono">
              {mosType === 'nmos' ? 'p-substrate (Body)' : 'n-well (Body)'}
            </text>

            {/* Body-effect depletion zone */}
            <motion.rect
              x="85" y="75" width="190"
              height={Math.min(82, depletionDepth + channelLeftH + 14)}
              animate={{ height: Math.min(82, depletionDepth + channelLeftH + 14) }}
              transition={{ type: 'spring', stiffness: 180, damping: 22 }}
              rx="14"
              fill="rgba(148, 163, 184, 0.22)"
              stroke="rgba(148, 163, 184, 0.55)"
              strokeDasharray="4 3"
            />

            {/* Oxide */}
            <rect x="115" y="61" width="130" height="14" fill="#38bdf8" fillOpacity="0.35" stroke="#0ea5e9" strokeWidth="1" />
            {/* Gate Poly */}
            <rect x="115" y="34" width="130" height="27" rx="3" fill="#ef4444" />
            <text x="150" y="51" fill="#fff" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">
              GATE ({vgs.toFixed(1)}V)
            </text>

            {/* Source & Drain diffusions */}
            <rect x="40" y="75" width="75" height="36" rx="5" fill={mosType === 'nmos' ? '#10b981' : '#f97316'} />
            <text x="58" y="97" fill="#fff" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono">
              S ({mosType === 'nmos' ? 'n+' : 'p+'})
            </text>

            <rect x="245" y="75" width="75" height="36" rx="5" fill={mosType === 'nmos' ? '#10b981' : '#f97316'} />
            <text x="263" y="97" fill="#fff" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono">
              D ({mosType === 'nmos' ? 'n+' : 'p+'})
            </text>

            {/* Inversion channel wedge */}
            {region !== 'cutoff' && (
              <motion.polygon
                points={`115,75 ${115 + channelLengthPx},75 ${115 + channelLengthPx},${75 + channelRightH} 115,${75 + channelLeftH}`}
                animate={{
                  points: `115,75 ${115 + channelLengthPx},75 ${115 + channelLengthPx},${75 + channelRightH} 115,${75 + channelLeftH}`,
                }}
                transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                fill={mosType === 'nmos' ? '#0d9488' : '#ea580c'}
                fillOpacity="0.88"
              />
            )}

            {/* Animated carrier stream */}
            {region !== 'cutoff' && (
              <line
                x1="115" y1="84" x2="245" y2="84"
                stroke="#fff"
                strokeWidth={Math.min(4, 1.5 + idMilliA * 1.2)}
                className="animate-current-flow"
                strokeOpacity="0.9"
              />
            )}

            {/* Pinch-off marker */}
            {region === 'saturation' && (
              <g>
                <circle cx={115 + channelLengthPx} cy="77" r="4" fill="#facc15" stroke="#111" strokeWidth="1" />
                <text x={Math.min(220, 118 + channelLengthPx)} y="122" fill="#eab308" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">
                  Pinch-off (ΔL)
                </text>
              </g>
            )}

            {/* Terminal voltage callouts */}
            <text x="42" y="66" fill="var(--text-secondary)" fontSize="10" fontFamily="JetBrains Mono">
              V_SB={vsb.toFixed(1)}V
            </text>
            <text x="248" y="66" fill="var(--text-secondary)" fontSize="10" fontFamily="JetBrains Mono">
              {mosType === 'nmos' ? 'V_DS' : 'V_SD'}={vds.toFixed(1)}V
            </text>
          </svg>

          {/* Gate Capacitance Partition Live Readout */}
          <div className="grid grid-cols-3 gap-2 mt-2">
            {[
              { k: 'C_GB', v: capPartition.cgb },
              { k: 'C_GCS', v: capPartition.cgs },
              { k: 'C_GCD', v: capPartition.cgd },
            ].map((item) => (
              <div key={item.k} className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center">
                <div className="text-[10px] font-mono-tech text-[var(--text-muted)]">{item.k}</div>
                <div className="text-[11px] font-mono-tech font-semibold text-[var(--text-primary)] mt-0.5">
                  {item.v}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live I-V Curve Plot */}
        <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5">
          <div className="flex items-center justify-between text-[11px] font-mono-tech text-[var(--text-muted)] mb-2">
            <span>I–V CHARACTERISTICS · 实时工作点</span>
            <span>V_ov = {vov.toFixed(2)} V | λ = {lambda.toFixed(2)} V⁻¹</span>
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
            {/* Axes */}
            <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="var(--border-strong)" strokeWidth="1.5" />
            <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="var(--border-strong)" strokeWidth="1.5" />

            {/* Reference Vgs family curves */}
            {familyVgs.map((vg) => (
              <path
                key={vg}
                d={makeCurve(vg)}
                fill="none"
                stroke="var(--text-muted)"
                strokeWidth="1"
                strokeOpacity="0.32"
              />
            ))}

            {/* Saturation boundary parabola */}
            {satBoundaryPath && (
              <path
                d={satBoundaryPath}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            )}

            {/* Active Vgs curve */}
            <path
              d={makeCurve(vgs)}
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="2.6"
            />

            {/* Operating point drop lines + glowing dot */}
            <line
              x1={toX(vds)} y1={toY(idMilliA)} x2={toX(vds)} y2={H - padB}
              stroke="var(--accent-copper)" strokeWidth="1.2" strokeDasharray="3 3"
            />
            <line
              x1={padL} y1={toY(idMilliA)} x2={toX(vds)} y2={toY(idMilliA)}
              stroke="var(--accent-copper)" strokeWidth="1.2" strokeDasharray="3 3"
            />
            <motion.circle
              cx={toX(vds)}
              cy={toY(idMilliA)}
              animate={{ cx: toX(vds), cy: toY(idMilliA) }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              r="6"
              fill="var(--accent-copper)"
              stroke="#fff"
              strokeWidth="2"
            />

            {/* Labels */}
            <text x={W - 60} y={H - 8} fill="var(--text-secondary)" fontSize="10.5" fontFamily="JetBrains Mono">
              {mosType === 'nmos' ? 'V_DS (V)' : 'V_SD (V)'}
            </text>
            <text x="6" y="24" fill="var(--text-secondary)" fontSize="10.5" fontFamily="JetBrains Mono">
              I_D(mA)
            </text>
            <text x={padL + 10} y={padT + 14} fill="#f59e0b" fontSize="9.5" fontFamily="JetBrains Mono">
              虚线: V_DS = V_GS - V_t
            </text>
          </svg>

          <div className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">
            {vsb > 0 ? (
              <span>
                <strong className="text-[var(--accent-copper)]">Body Effect 生效：</strong>
                衬底反偏 <code className="font-mono-tech">V_SB = {vsb.toFixed(1)}V</code> 使耗尽层变宽，需要更大栅压才能反型，阈值从{' '}
                <code className="font-mono-tech">{vt0}V</code> 抬升至{' '}
                <code className="font-mono-tech">{vt.toFixed(2)}V</code>，导致饱和电流下降！
              </span>
            ) : (
              <span>
                拖动 <strong className="text-[var(--accent-primary)]">V_SB</strong> 体验体效应对阈值电压的抬升，或增大{' '}
                <strong className="text-[var(--accent-primary)]">λ</strong> 观察饱和区斜率（沟道长度调制）。
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)]">
        {[
          {
            label: mosType === 'nmos' ? 'V_GS (V)' : 'V_SG (V)',
            value: vgs,
            min: 0,
            max: 3.3,
            step: 0.1,
            onChange: setVgs,
            fmt: (v: number) => `${v.toFixed(1)} V`,
          },
          {
            label: mosType === 'nmos' ? 'V_DS (V)' : 'V_SD (V)',
            value: vds,
            min: 0,
            max: 3.3,
            step: 0.1,
            onChange: setVds,
            fmt: (v: number) => `${v.toFixed(1)} V`,
          },
          {
            label: 'Body Bias V_SB',
            value: vsb,
            min: 0,
            max: 2.0,
            step: 0.1,
            onChange: setVsb,
            fmt: (v: number) => `${v.toFixed(1)} V`,
          },
          {
            label: 'CLM λ (V⁻¹)',
            value: lambda,
            min: 0,
            max: 0.2,
            step: 0.01,
            onChange: setLambda,
            fmt: (v: number) => v.toFixed(2),
          },
          {
            label: '宽长比 W/L',
            value: wlRatio,
            min: 1,
            max: 15,
            step: 1,
            onChange: setWlRatio,
            fmt: (v: number) => `${v}`,
          },
        ].map((ctrl) => (
          <label key={ctrl.label} className="block space-y-1.5">
            <div className="flex justify-between text-[11px] font-mono-tech">
              <span className="text-[var(--text-secondary)]">{ctrl.label}</span>
              <span className="font-semibold text-[var(--accent-primary)]">{ctrl.fmt(ctrl.value)}</span>
            </div>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={ctrl.step}
              value={ctrl.value}
              onChange={(e) => ctrl.onChange(Number(e.target.value))}
              className="w-full studio-slider"
            />
          </label>
        ))}
      </div>
    </div>
  );
};
