import { useMemo, useState } from 'react';
import { DomainId } from './data/chaosModel';
import {
  buildStandaloneDiagramSvg,
  computeSimulationSnapshot,
} from './utils/chaosEngine';
import { Header } from './components/Header';
import { FailureDiagramSection } from './components/FailureDiagramSection';
import { VisualAndPostReview } from './components/VisualAndPostReview';
import { LifecycleAndGatesSection } from './components/LifecycleAndGatesSection';
import { PostDraftAndPoll } from './components/PostDraftAndPoll';

export default function App() {
  const [selectedDomain, setSelectedDomain] = useState<DomainId>('security');
  const [selectedFaultId, setSelectedFaultId] = useState<string | null>('sec_authz_outage');

  const snapshot = useMemo(
    () => computeSimulationSnapshot(selectedFaultId),
    [selectedFaultId]
  );

  const handleExportSvg = () => {
    const svgContent = buildStandaloneDiagramSvg(selectedFaultId);
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = selectedFaultId
      ? `chaos-diagram-${selectedFaultId}.svg`
      : 'chaos-diagram-nominal.svg';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header onExportSvg={handleExportSvg} />

      <main className="flex-1">
        <FailureDiagramSection
          selectedDomain={selectedDomain}
          onSelectDomain={setSelectedDomain}
          selectedFaultId={selectedFaultId}
          onSelectFault={setSelectedFaultId}
          snapshot={snapshot}
        />

        <VisualAndPostReview />

        <LifecycleAndGatesSection snapshot={snapshot} />

        <PostDraftAndPoll />
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>ChaosAI Architecture · Enterprise AI Failure-Mode Blueprint</span>
          <div className="flex items-center gap-6">
            <a href="#failure-diagram" className="hover:text-slate-900 transition-colors">
              Failure Diagram
            </a>
            <a href="#visual-review" className="hover:text-slate-900 transition-colors">
              Visual Review
            </a>
            <a href="#lifecycle-gates" className="hover:text-slate-900 transition-colors">
              Lifecycle &amp; Gates
            </a>
            <a href="#post-draft" className="hover:text-slate-900 transition-colors">
              Post Draft
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
