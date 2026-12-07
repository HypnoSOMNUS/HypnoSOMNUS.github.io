import React, { useState } from 'react';

type PassScenario = 'nmos-1' | 'nmos-0' | 'pmos-1' | 'pmos-0' | 'chain-q18';

export const PassTransistorAndGateLab: React.FC = () => {
  const [tab, setTab] = useState<'pass' | 'sizing'>('pass');

  // Pass transistor state
  const [scenario, setScenario] = useState<PassScenario>('nmos-1');
  const [vdd, setVdd] = useState(2.5);
  const [vt, setVt] = useState(0.5);
  const [vi1, setVi1] = useState(2.5);
  const [vi2, setVi2] = useState(2.2);

  // Compound gate & sizing state: OUT = !((A + B*C) * D)
  const [inputs, setInputs] = useState({ A: 0, B: 1, C: 1, D: 1 });
  const [mobRatio, setMobRatio] = useState(2.5); // r = mu_n / mu_p (2.0 or 2.5)
  const [minWnm, setMinWnm] = useState(90);

  const toggleIn = (k: 'A' | 'B' | 'C' | 'D') =>
    setInputs((p) => ({ ...p, [k]: p[k] ? 0 : 1 }));

  // Pass transistor calculation
  const getPassResult = () => {
    switch (scenario) {
      case 'nmos-1':
        return {
          title: 'NMOS 传输逻辑 “1” (Weak 1)',
          vout: Math.max(0, vdd - vt),
          ideal: vdd,
          strong: false,
          explain: `栅极接 VDD=${vdd.toFixed(1)}V。随着输出电容充电升高，V_GS = VDD - V_out 不断缩小；当 V_out 达到 VDD - V_tn = ${(vdd - vt).toFixed(2)}V 时，V_GS = V_tn，NMOS 截止！因此 NMOS 只能传弱 “1”。`,
        };
      case 'nmos-0':
        return {
          title: 'NMOS 传输逻辑 “0” (Strong 0)',
          vout: 0,
          ideal: 0,
          strong: true,
          explain: `源端接地 (0V)，栅极接 VDD=${vdd.toFixed(1)}V，整个放电过程中 V_GS 恒定为 VDD > V_tn，NMOS 保持强导通直至 V_out 完全放至 0V！因此 PDN 用 NMOS。`,
        };
      case 'pmos-1':
        return {
          title: 'PMOS 传输逻辑 “1” (Strong 1)',
          vout: vdd,
          ideal: vdd,
          strong: true,
          explain: `源端接 VDD=${vdd.toFixed(1)}V，栅极接地 (0V)，V_SG 恒定为 VDD > |V_tp|，PMOS 始终强导通直至 V_out 充至满幅度 VDD！因此 PUN 用 PMOS。`,
        };
      case 'pmos-0':
        return {
          title: 'PMOS 传输逻辑 “0” (Weak 0)',
          vout: Math.min(vdd, vt),
          ideal: 0,
          strong: false,
          explain: `栅极接地 (0V)，当输出电容向下放电至 V_out = |V_tp| = ${vt.toFixed(2)}V 时，V_SG = V_out - 0 = |V_tp|，PMOS 截止，无法再往下拉！因此 PMOS 只能传弱 “0”。`,
        };
      case 'chain-q18': {
        // Exam Q1-8: PMOS (gate=0, in=Vi1 -> Vg2) driving NMOS gate (in=Vi2 -> Vo)
        const vg2 = vi1 > vt ? vi1 : vt;
        const vo = vg2 - vi2 >= vt ? vi2 : Math.max(0, vg2 - vt);
        return {
          title: '期末真题 Q1-8：PMOS→NMOS 级联传输',
          vout: vo,
          vg2,
          ideal: vi2,
          strong: vo === vi2,
          explain: `第 1 级 PMOS (栅接地): 若 Vi1=${vi1.toFixed(1)}V < |Vtp|=${vt.toFixed(1)}V 则传弱 0 得 Vg2 = ${vg2.toFixed(2)}V，否则传强信号 Vg2 = ${vg2.toFixed(2)}V。第 2 级 NMOS (栅=Vg2): 最高只能传到 Vg2 - Vtn = ${(vg2 - vt).toFixed(2)}V，故 Vo = min(Vi2, Vg2 - Vtn) = ${vo.toFixed(2)}V。`,
        };
      }
    }
  };

  const passRes = getPassResult();

  // Compound gate logic: OUT = !((A + B*C) * D)
  const pdnA = inputs.A === 1;
  const pdnBC = inputs.B === 1 && inputs.C === 1;
  const pdnD = inputs.D === 1;
  const pdnConducts = pdnD && (pdnA || pdnBC);

  const punD = inputs.D === 0;
  const punA = inputs.A === 0;
  const punB = inputs.B === 0;
  const punC = inputs.C === 0;
  const punRightConducts = punA && (punB || punC);
  const punConducts = punD || punRightConducts;
  const outVal = punConducts && !pdnConducts ? 1 : 0;

  // Sizing (Scheme 1 matching Review p17: D on top of PDN: D=2x, A=2x, B=4x, C=4x; PUN: D=r, A=2r, B=2r, C=2r)
  const sizes = {
    pD: mobRatio,
    pA: 2 * mobRatio,
    pB: 2 * mobRatio,
    pC: 2 * mobRatio,
    nD: 2,
    nA: 2,
    nB: 4,
    nC: 4,
  };

  return (
    <div className="space-y-4">
      <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => setTab('pass')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
            tab === 'pass'
              ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          传输管强弱 0/1 仿真 (Q1-1 / Q1-7 / Q1-8)
        </button>
        <button
          type="button"
          onClick={() => setTab('sizing')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
            tab === 'sizing'
              ? 'bg-[var(--bg-surface)] text-[var(--accent-copper)] shadow-xs'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          复合门导通路径 & 晶体管尺寸设计 (Q2-1)
        </button>
      </div>

      {tab === 'pass' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['nmos-1', 'NMOS 传 1 (弱)'],
                ['nmos-0', 'NMOS 传 0 (强)'],
                ['pmos-1', 'PMOS 传 1 (强)'],
                ['pmos-0', 'PMOS 传 0 (弱)'],
                ['chain-q18', '真题 Q1-8 级联'],
              ] as [PassScenario, string][]
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setScenario(k)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-all ${
                  scenario === k
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-7 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
              <svg viewBox="0 0 420 175" className="w-full h-auto select-none">
                {scenario !== 'chain-q18' ? (
                  <>
                    {/* Input Rail */}
                    <text x="16" y="88" fill="var(--text-primary)" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">
                      {scenario.endsWith('1') ? `VDD (${vdd.toFixed(1)}V)` : 'GND (0V)'}
                    </text>
                    <line x1="108" y1="84" x2="170" y2="84" stroke="var(--accent-primary)" strokeWidth="3" className="animate-current-flow" />

                    {/* MOSFET Switch Symbol */}
                    <rect x="170" y="62" width="60" height="44" rx="8" fill="var(--bg-surface)" stroke={scenario.startsWith('nmos') ? '#10b981' : '#f97316'} strokeWidth="2.5" />
                    <text x="180" y="88" fill={scenario.startsWith('nmos') ? '#10b981' : '#f97316'} fontSize="12" fontWeight="700" fontFamily="JetBrains Mono">
                      {scenario.startsWith('nmos') ? 'NMOS' : 'PMOS'}
                    </text>
                    {/* Gate terminal */}
                    <line x1="200" y1="30" x2="200" y2="62" stroke="var(--text-secondary)" strokeWidth="2" />
                    {scenario.startsWith('pmos') && <circle cx="200" cy="56" r="4.5" fill="var(--bg-surface)" stroke="#f97316" strokeWidth="2" />}
                    <text x="174" y="22" fill="var(--text-secondary)" fontSize="11" fontFamily="JetBrains Mono">
                      Gate = {scenario.startsWith('nmos') ? `VDD` : `0V`}
                    </text>

                    {/* Output wire to CL */}
                    <line x1="230" y1="84" x2="310" y2="84" stroke={passRes.strong ? '#10b981' : '#f59e0b'} strokeWidth="3" className="animate-current-flow" />
                    {/* Capacitor */}
                    <line x1="310" y1="84" x2="310" y2="112" stroke="var(--text-secondary)" strokeWidth="2" />
                    <line x1="292" y1="112" x2="328" y2="112" stroke="var(--text-primary)" strokeWidth="3" />
                    <line x1="292" y1="122" x2="328" y2="122" stroke="var(--text-primary)" strokeWidth="3" />
                    <line x1="310" y1="122" x2="310" y2="148" stroke="var(--text-secondary)" strokeWidth="2" />
                    <line x1="298" y1="148" x2="322" y2="148" stroke="var(--text-secondary)" strokeWidth="2" />
                    <text x="334" y="122" fill="var(--text-muted)" fontSize="11" fontFamily="JetBrains Mono">C_L</text>

                    {/* Voltage Level Gauge */}
                    <rect x="358" y="34" width="30" height="114" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                    {(() => {
                      const ratio = Math.max(0, Math.min(1, passRes.vout / Math.max(0.1, vdd)));
                      const barH = Math.max(4, ratio * 108);
                      const barY = 145 - barH;
                      return (
                        <rect
                          x="361"
                          y={barY}
                          width="24"
                          height={barH}
                          rx="4"
                          fill={passRes.strong ? '#10b981' : '#f59e0b'}
                          style={{ transition: 'y 0.28s ease, height 0.28s ease, fill 0.25s ease' }}
                        />
                      );
                    })()}
                    <text x="373" y="25" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono">
                      {passRes.vout.toFixed(2)}V
                    </text>
                    <text x="373" y="162" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono">
                      0~{vdd.toFixed(1)}V
                    </text>
                    {!passRes.strong && (
                      <text x="292" y="64" textAnchor="middle" fill="#f59e0b" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">
                        损失一个 |Vt|!
                      </text>
                    )}
                  </>
                ) : (
                  /* Q1-8 Two-transistor chain */
                  <>
                    <text x="14" y="54" fill="var(--text-primary)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono">
                      Vi1={vi1.toFixed(1)}V
                    </text>
                    <line x1="82" y1="50" x2="122" y2="50" stroke="#f97316" strokeWidth="2.5" />
                    <rect x="122" y="34" width="56" height="32" rx="6" fill="var(--bg-surface)" stroke="#f97316" strokeWidth="2" />
                    <text x="133" y="54" fill="#f97316" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">PMOS</text>
                    <line x1="150" y1="16" x2="150" y2="34" stroke="var(--text-secondary)" strokeWidth="2" />
                    <circle cx="150" cy="30" r="3.5" fill="var(--bg-surface)" stroke="#f97316" strokeWidth="1.8" />
                    <text x="128" y="12" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">Gate=0V</text>

                    {/* Node Vg2 routing down to NMOS gate */}
                    <path d="M 178 50 L 265 50 L 265 104" fill="none" stroke="var(--accent-primary)" strokeWidth="2.5" className="animate-current-flow" />
                    <circle cx="265" cy="50" r="4" fill="var(--accent-primary)" />
                    <text x="276" y="54" fill="var(--accent-primary)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono">
                      Vg2 = {(passRes.vg2 ?? 0).toFixed(2)}V
                    </text>

                    {/* Second NMOS */}
                    <text x="335" y="126" fill="var(--text-primary)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono">
                      Vi2={vi2.toFixed(1)}V
                    </text>
                    <line x1="295" y1="122" x2="332" y2="122" stroke="#10b981" strokeWidth="2.5" />
                    <rect x="235" y="106" width="60" height="32" rx="6" fill="var(--bg-surface)" stroke="#10b981" strokeWidth="2" />
                    <text x="247" y="126" fill="#10b981" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">NMOS</text>
                    <line x1="175" y1="122" x2="235" y2="122" stroke="var(--accent-copper)" strokeWidth="2.5" />
                    <circle cx="172" cy="122" r="4.5" fill="var(--accent-copper)" />
                    <text x="90" y="126" fill="var(--accent-copper)" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono">
                      Vo = {passRes.vout.toFixed(2)}V
                    </text>
                  </>
                )}
              </svg>
            </div>

            <div className="md:col-span-5 space-y-3">
              <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                <div className="text-sm font-bold text-[var(--text-primary)]">{passRes.title}</div>
                <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed mb-0">
                  {passRes.explain}
                </p>
              </div>

              <div className="space-y-2 p-3 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)]">
                {scenario !== 'chain-q18' ? (
                  <>
                    <label className="block">
                      <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                        <span>V_DD</span>
                        <span className="text-[var(--accent-primary)] font-semibold">{vdd.toFixed(1)} V</span>
                      </div>
                      <input type="range" min={1.0} max={5.0} step={0.1} value={vdd} onChange={(e) => setVdd(Number(e.target.value))} className="w-full studio-slider" />
                    </label>
                    <label className="block">
                      <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                        <span>|V_t|</span>
                        <span className="text-[var(--accent-copper)] font-semibold">{vt.toFixed(2)} V</span>
                      </div>
                      <input type="range" min={0.2} max={1.0} step={0.05} value={vt} onChange={(e) => setVt(Number(e.target.value))} className="w-full studio-slider" />
                    </label>
                  </>
                ) : (
                  <>
                    <div className="flex gap-1.5 mb-1">
                      <button
                        type="button"
                        onClick={() => { setVi1(0); setVi2(0); setVt(0.5); }}
                        className="text-[10px] font-mono-tech px-2 py-1 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] cursor-pointer"
                      >
                        Q1-8(i): 0V, 0V
                      </button>
                      <button
                        type="button"
                        onClick={() => { setVi1(2.5); setVi2(2.2); setVt(0.5); }}
                        className="text-[10px] font-mono-tech px-2 py-1 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] cursor-pointer"
                      >
                        Q1-8(ii): 2.5V, 2.2V
                      </button>
                    </div>
                    <label className="block">
                      <div className="flex justify-between text-[11px] font-mono-tech">
                        <span>Vi1</span><span>{vi1.toFixed(1)} V</span>
                      </div>
                      <input type="range" min={0} max={2.5} step={0.1} value={vi1} onChange={(e) => setVi1(Number(e.target.value))} className="w-full studio-slider" />
                    </label>
                    <label className="block">
                      <div className="flex justify-between text-[11px] font-mono-tech">
                        <span>Vi2</span><span>{vi2.toFixed(1)} V</span>
                      </div>
                      <input type="range" min={0} max={2.5} step={0.1} value={vi2} onChange={(e) => setVi2(Number(e.target.value))} className="w-full studio-slider" />
                    </label>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Interactive Compound Gate & Transistor Sizing Lab */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5">
            <div className="flex items-center justify-between text-xs font-mono-tech mb-2">
              <span className="font-bold text-[var(--text-primary)]">OUT = ¬((A + B·C) · D)</span>
              <span className={`px-2 py-0.5 rounded font-bold ${outVal ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'}`}>
                OUT = {outVal} ({outVal ? 'PUN 拉高到 VDD' : 'PDN 拉低到 GND'})
              </span>
            </div>

            <svg viewBox="0 0 430 285" className="w-full h-auto select-none">
              {/* VDD Rail */}
              <line x1="60" y1="16" x2="340" y2="16" stroke="#3b82f6" strokeWidth="3" />
              <text x="184" y="12" fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">VDD</text>

              {/* PUN Left branch: pD */}
              <line x1="105" y1="16" x2="105" y2="142" stroke={punD ? '#10b981' : 'var(--border-strong)'} strokeWidth={punD ? 3 : 1.8} className={punD ? 'animate-current-flow' : ''} />
              <rect x="81" y="55" width="48" height="36" rx="6" fill="var(--bg-surface)" stroke={punD ? '#10b981' : '#f97316'} strokeWidth="2" />
              <text x="90" y="72" fill="var(--text-primary)" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">pD</text>
              <text x="87" y="85" fill="#f97316" fontSize="9.5" fontFamily="JetBrains Mono">{sizes.pD.toFixed(1)}x</text>

              {/* PUN Right branch: (pB || pC) in series with pA */}
              <line x1="255" y1="16" x2="255" y2="28" stroke={punRightConducts ? '#10b981' : 'var(--border-strong)'} strokeWidth="2" />
              <line x1="210" y1="28" x2="300" y2="28" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1="210" y1="28" x2="210" y2="82" stroke={punB && punA ? '#10b981' : 'var(--border-strong)'} strokeWidth={punB && punA ? 3 : 1.8} className={punB && punA ? 'animate-current-flow' : ''} />
              <line x1="300" y1="28" x2="300" y2="82" stroke={punC && punA ? '#10b981' : 'var(--border-strong)'} strokeWidth={punC && punA ? 3 : 1.8} className={punC && punA ? 'animate-current-flow' : ''} />
              <line x1="210" y1="82" x2="300" y2="82" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1="255" y1="82" x2="255" y2="142" stroke={punRightConducts ? '#10b981' : 'var(--border-strong)'} strokeWidth={punRightConducts ? 3 : 1.8} className={punRightConducts ? 'animate-current-flow' : ''} />

              {/* pB, pC, pA boxes */}
              {[
                { x: 186, y: 38, id: 'pB', on: punB, w: sizes.pB },
                { x: 276, y: 38, id: 'pC', on: punC, w: sizes.pC },
                { x: 231, y: 94, id: 'pA', on: punA, w: sizes.pA },
              ].map((t) => (
                <g key={t.id}>
                  <rect x={t.x} y={t.y} width="48" height="34" rx="6" fill="var(--bg-surface)" stroke={t.on ? '#10b981' : '#f97316'} strokeWidth="2" />
                  <text x={t.x + 11} y={t.y + 15} fill="var(--text-primary)" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">{t.id}</text>
                  <text x={t.x + 8} y={t.y + 28} fill="#f97316" fontSize="9.5" fontFamily="JetBrains Mono">{t.w.toFixed(1)}x</text>
                </g>
              ))}

              {/* Output rail */}
              <line x1="105" y1="142" x2="380" y2="142" stroke={outVal ? '#10b981' : '#ef4444'} strokeWidth="3" />
              <circle cx="380" cy="142" r="5" fill={outVal ? '#10b981' : '#ef4444'} />
              <text x="390" y="146" fill="var(--text-primary)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono">OUT</text>

              {/* PDN: nD in series with (nA || (nB - nC)) */}
              <line x1="215" y1="142" x2="215" y2="195" stroke={pdnConducts ? '#ef4444' : 'var(--border-strong)'} strokeWidth={pdnConducts ? 3 : 1.8} className={pdnConducts ? 'animate-current-flow' : ''} />
              <rect x="191" y="152" width="48" height="32" rx="6" fill="var(--bg-surface)" stroke={pdnD ? '#ef4444' : '#0ea5e9'} strokeWidth="2" />
              <text x="202" y="167" fill="var(--text-primary)" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">nD</text>
              <text x="202" y="179" fill="#0ea5e9" fontSize="9.5" fontFamily="JetBrains Mono">{sizes.nD}x</text>

              <line x1="145" y1="195" x2="285" y2="195" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1="145" y1="195" x2="145" y2="270" stroke={pdnD && pdnA ? '#ef4444' : 'var(--border-strong)'} strokeWidth={pdnD && pdnA ? 3 : 1.8} className={pdnD && pdnA ? 'animate-current-flow' : ''} />
              <line x1="285" y1="195" x2="285" y2="270" stroke={pdnD && pdnBC ? '#ef4444' : 'var(--border-strong)'} strokeWidth={pdnD && pdnBC ? 3 : 1.8} className={pdnD && pdnBC ? 'animate-current-flow' : ''} />

              {[
                { x: 121, y: 218, id: 'nA', on: pdnA, w: sizes.nA },
                { x: 261, y: 202, id: 'nB', on: inputs.B === 1, w: sizes.nB },
                { x: 261, y: 236, id: 'nC', on: inputs.C === 1, w: sizes.nC },
              ].map((t) => (
                <g key={t.id}>
                  <rect x={t.x} y={t.y} width="48" height="30" rx="6" fill="var(--bg-surface)" stroke={t.on ? '#ef4444' : '#0ea5e9'} strokeWidth="2" />
                  <text x={t.x + 11} y={t.y + 13} fill="var(--text-primary)" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">{t.id}</text>
                  <text x={t.x + 11} y={t.y + 25} fill="#0ea5e9" fontSize="9.5" fontFamily="JetBrains Mono">{t.w}x</text>
                </g>
              ))}

              {/* GND Rail */}
              <line x1="115" y1="270" x2="315" y2="270" stroke="var(--text-secondary)" strokeWidth="3" />
              <text x="202" y="283" fill="var(--text-secondary)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">GND</text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3">
            {/* Input toggle switches */}
            <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div className="text-xs font-semibold text-[var(--text-primary)] mb-2">
                点击切换输入电平（观察 PUN/PDN 互补导通）
              </div>
              <div className="grid grid-cols-4 gap-2">
                {(['A', 'B', 'C', 'D'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => toggleIn(k)}
                    className={`py-2 rounded-xl border font-mono-tech text-xs font-bold transition-all cursor-pointer ${
                      inputs[k]
                        ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {k} = {inputs[k]}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizing controls */}
            <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2.5">
              <div className="text-xs font-semibold text-[var(--text-primary)]">
                最坏路径等效电阻 Sizing 计算器 (Review p16–18 & Q2-1)
              </div>
              <div className="flex gap-2">
                {[2.0, 2.5].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setMobRatio(r)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-mono-tech border cursor-pointer ${
                      mobRatio === r
                        ? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--accent-copper)] font-bold'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    }`}
                  >
                    r = μn/μp = {r}
                  </button>
                ))}
              </div>
              <label className="block">
                <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                  <span>最小宽度 W_min (60nm工艺=90nm)</span>
                  <span className="font-semibold text-[var(--accent-primary)]">{minWnm} nm</span>
                </div>
                <input type="range" min={60} max={180} step={10} value={minWnm} onChange={(e) => setMinWnm(Number(e.target.value))} className="w-full studio-slider" />
              </label>

              <div className="text-[11px] font-mono-tech space-y-1 pt-1 border-t border-[var(--border-subtle)] text-[var(--text-secondary)]">
                <div>• PDN 最坏路径 `D-A`: 2 管串联 → `W_nD = W_nA = 2×` ({2 * minWnm}nm)</div>
                <div>• PDN 分支 `D-B-C`: 因 D 已取 2× (R/2)，B,C 需各分担 R/4 → `W_nB = W_nC = 4×` ({4 * minWnm}nm)</div>
                <div>• PUN 支路 `D`: 单管 → `{mobRatio}×` ({Math.round(mobRatio * minWnm)}nm)</div>
                <div>• PUN 支路 `A-(B||C)`: 2 管串联 → `2×{mobRatio} = {2 * mobRatio}×` ({Math.round(2 * mobRatio * minWnm)}nm)</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
