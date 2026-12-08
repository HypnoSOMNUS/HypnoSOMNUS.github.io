import React, { Suspense } from 'react';
import { FlaskConical, Loader2 } from 'lucide-react';
import { AnyLabId } from '../types/course';
import { useStudy } from '../context/StudyContext';
import { AnalogLockCard } from './AnalogLockGate';
import { FabricationMaskLab } from '../labs/vlsi/FabricationMaskLab';
import { MosfetPhysicsLab } from '../labs/vlsi/MosfetPhysicsLab';
import { PassTransistorAndGateLab } from '../labs/vlsi/PassTransistorAndGateLab';
import { EulerStickLab } from '../labs/vlsi/EulerStickLab';
import { InverterVtcLab } from '../labs/vlsi/InverterVtcLab';
import { LogicalEffortLab } from '../labs/vlsi/LogicalEffortLab';
import { PowerScalingLab } from '../labs/vlsi/PowerScalingLab';
import { ColorAndSamplingLab } from '../labs/dip/ColorAndSamplingLab';
import { HistogramLab } from '../labs/dip/HistogramLab';
import { SpatialFilterLab } from '../labs/dip/SpatialFilterLab';
import { FrequencyFilterLab } from '../labs/dip/FrequencyFilterLab';
import { RestorationLab } from '../labs/dip/RestorationLab';
import { MorphologyLab } from '../labs/dip/MorphologyLab';
import { CompressionLab } from '../labs/dip/CompressionLab';
import { SegmentationLab } from '../labs/dip/SegmentationLab';

// Lazy-loaded Analog labs: separate JS chunk is NOT even fetched until unlocked
const AnalogAmplifierLab = React.lazy(() =>
  import('../labs/vlsi/AnalogAmplifierLab').then((m) => ({ default: m.AnalogAmplifierLab })),
);
const DiffPairLab = React.lazy(() =>
  import('../labs/vlsi/DiffPairLab').then((m) => ({ default: m.DiffPairLab })),
);
const FrequencyOpAmpLab = React.lazy(() =>
  import('../labs/vlsi/FrequencyOpAmpLab').then((m) => ({ default: m.FrequencyOpAmpLab })),
);

const ANALOG_LAB_IDS: ReadonlySet<AnyLabId> = new Set([
  'analog-amplifier',
  'diff-pair',
  'frequency-opamp',
]);

interface LabRendererProps {
  labId: AnyLabId;
  caption?: string;
}

export const LabRenderer: React.FC<LabRendererProps> = ({ labId, caption }) => {
  const { isAnalogUnlocked } = useStudy();

  if (ANALOG_LAB_IDS.has(labId) && !isAnalogUnlocked) {
    return (
      <div className="my-6">
        <AnalogLockCard
          compact
          title="Analog 交互仿真实验已加密锁定"
          subtitle="输入 VLSI Analog 专区密码解锁后，即可加载并操作该模拟电路交互实验室。"
        />
      </div>
    );
  }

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
        {caption && <span className="text-xs text-[var(--text-muted)] truncate">{caption}</span>}
      </div>
      <div className="p-4 sm:p-5">
        <Suspense
          fallback={
            <div className="py-12 flex items-center justify-center gap-2 text-xs font-mono-tech text-[var(--text-muted)]">
              <Loader2 className="w-4 h-4 animate-spin" />
              正在加载模拟电路交互实验室...
            </div>
          }
        >
          {renderLab()}
        </Suspense>
      </div>
    </div>
  );
};
