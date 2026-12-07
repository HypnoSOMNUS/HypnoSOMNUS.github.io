import React from 'react';
import { FlaskConical } from 'lucide-react';
import { AnyLabId } from '../types/course';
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
import { ColorAndSamplingLab } from '../labs/dip/ColorAndSamplingLab';
import { HistogramLab } from '../labs/dip/HistogramLab';
import { SpatialFilterLab } from '../labs/dip/SpatialFilterLab';
import { FrequencyFilterLab } from '../labs/dip/FrequencyFilterLab';
import { RestorationLab } from '../labs/dip/RestorationLab';
import { MorphologyLab } from '../labs/dip/MorphologyLab';
import { CompressionLab } from '../labs/dip/CompressionLab';
import { SegmentationLab } from '../labs/dip/SegmentationLab';

interface LabRendererProps {
  labId: AnyLabId;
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
      case 'dip-color-sampling':
        return <ColorAndSamplingLab />;
      case 'dip-histogram':
        return <HistogramLab />;
      case 'dip-spatial-filter':
        return <SpatialFilterLab />;
      case 'dip-frequency-filter':
        return <FrequencyFilterLab />;
      case 'dip-restoration':
        return <RestorationLab />;
      case 'dip-morphology':
        return <MorphologyLab />;
      case 'dip-compression':
        return <CompressionLab />;
      case 'dip-segmentation':
        return <SegmentationLab />;
    }
  };

  return (
    <div className="my-6 studio-card rounded-2xl overflow-hidden border border-[var(--border-strong)]/60">
      <div className="px-4 py-2.5 bg-[var(--bg-subtle)]/80 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono-tech font-semibold uppercase tracking-wider text-[var(--accent-copper)] shrink-0 whitespace-nowrap">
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
