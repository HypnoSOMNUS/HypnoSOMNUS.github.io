import React from 'react';
import { FlaskConical } from 'lucide-react';
import { VlsiLabId } from '../types/course';
import { FabricationMaskLab } from '../labs/vlsi/FabricationMaskLab';
import { MosfetPhysicsLab } from '../labs/vlsi/MosfetPhysicsLab';
import { PassTransistorAndGateLab } from '../labs/vlsi/PassTransistorAndGateLab';
import { EulerStickLab } from '../labs/vlsi/EulerStickLab';
import { InverterVtcLab } from '../labs/vlsi/InverterVtcLab';
import { LogicalEffortLab } from '../labs/vlsi/LogicalEffortLab';
import { PowerScalingLab } from '../labs/vlsi/PowerScalingLab';
import { AnalogAmplifierLab } from '../labs/vlsi/AnalogAmplifierLab';
import { DiffPairLab } from '../labs/vlsi/DiffPairLab';
import { FrequencyOpAmpLab } from '../labs/vlsi/FrequencyOpAmpLab';

interface LabRendererProps {
  labId: VlsiLabId;
  caption?: string;
}

export const LabRenderer: React.FC<LabRendererProps> = ({ labId, caption }) => {
  const renderLab = () => {
    switch (labId) {
      case 'fabrication-mask':
        return <FabricationMaskLab />;
      case 'mosfet-physics':
        return <MosfetPhysicsLab />;
      case 'pass-and-gate':
        return <PassTransistorAndGateLab />;
      case 'euler-stick':
        return <EulerStickLab />;
      case 'inverter-vtc':
        return <InverterVtcLab />;
      case 'logical-effort':
        return <LogicalEffortLab />;
      case 'power-scaling':
        return <PowerScalingLab />;
      case 'analog-amplifier':
        return <AnalogAmplifierLab />;
      case 'diff-pair':
        return <DiffPairLab />;
      case 'frequency-opamp':
        return <FrequencyOpAmpLab />;
    }
  };

  return (
    <div className="my-6 studio-card rounded-2xl overflow-hidden border border-[var(--border-strong)]/60">
      <div className="px-4 py-2.5 bg-[var(--bg-subtle)]/80 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono-tech font-semibold uppercase tracking-wider text-[var(--accent-copper)]">
          <FlaskConical className="w-3.5 h-3.5" />
          <span>Interactive Simulation Lab</span>
        </div>
        {caption && (
          <span className="text-xs text-[var(--text-muted)] truncate">{caption}</span>
        )}
      </div>
      <div className="p-4 sm:p-5">{renderLab()}</div>
    </div>
  );
};
