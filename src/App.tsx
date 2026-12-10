import { useEffect, useMemo, useState } from 'react';
import { FAULT_SCENARIOS, type DomainId } from './data/chaosModel';
import {
  buildStandaloneDiagramSvg,
  computeSimulationSnapshot,
} from './utils/chaosEngine';
import { AgentAssuranceSection } from './components/AgentAssuranceSection';
import { Header } from './components/Header';
import { FailureDiagramSection } from './components/FailureDiagramSection';
import { AgenticArchitectureSection } from './components/AgenticArchitectureSection';
import { AttestedEnclaveSection } from './components/AttestedEnclaveSection';
import { LifecycleAndGatesSection } from './components/LifecycleAndGatesSection';

export default function App() {
  const [selectedDomain, setSelectedDomain] = useState<DomainId>('security');
  const [selectedFaultId, setSelectedFaultId] = useState<string | null>(null);

  useEffect(() => {
    const sectionId = window.location.hash.slice(1);
    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant' });
    }
  }, []);

  const snapshot = useMemo(
    () => computeSimulationSnapshot(selectedFaultId),
    [selectedFaultId]
  );

  const handleExploreScenario = (id: string) => {
    const scenario = FAULT_SCENARIOS.find((fault) => fault.id === id);
    if (scenario) {
      setSelectedDomain(scenario.domainId);
      setSelectedFaultId(scenario.id);
    }
  };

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
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div id="top" className="lab-shell min-h-screen flex flex-col bg-paper text-ink">
      <Header onExportSvg={handleExportSvg} />

      <main id="main-content" className="flex-1">
        <FailureDiagramSection
          selectedDomain={selectedDomain}
          onSelectDomain={setSelectedDomain}
          onSelectFault={setSelectedFaultId}
          snapshot={snapshot}
        />

        <AgenticArchitectureSection onExploreScenario={handleExploreScenario} />

        <AgentAssuranceSection onExploreScenario={handleExploreScenario} />

        <AttestedEnclaveSection onExploreScenario={handleExploreScenario} />

        <LifecycleAndGatesSection snapshot={snapshot} />
      </main>

      <footer className="border-t border-rule bg-paper py-8">
        <div className="lab-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <span>ChaosAI Architecture · Enterprise AI Failure-Mode Model</span>
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2">
            <a href="#failure-diagram" className="hover:text-ink transition-colors">
              Failure Diagram
            </a>
            <a href="#agentic-architecture" className="hover:text-ink transition-colors">
              Agentic AI
            </a>
            <a href="#attested-enclave" className="hover:text-ink transition-colors">
              Confidential AI
            </a>
            <a href="#agent-assurance" className="hover:text-ink transition-colors">
              Agent Assurance
            </a>
            <a href="#lifecycle-gates" className="hover:text-ink transition-colors">
              Lifecycle &amp; Gates
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
