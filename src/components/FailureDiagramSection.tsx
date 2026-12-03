import React from 'react';
import { GOVERNANCE_CONTROLS, TRUST_RULES, modelBoundary } from '../data/governance';
import {
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  ARCHITECTURE_PLANES,
  type DomainId,
  FAILURE_DOMAINS,
  FAULT_SCENARIOS,
} from '../data/chaosModel';
import {
  getDiagramModel,
  frameLabelX,
  DIAGRAM_WIDTH,
  EDGE_STYLE_BY_STATUS,
  getDomainFaults,
  edgePoints,
  NODE_STYLE_BY_STATUS,
  type SimulationSnapshot,
} from '../utils/chaosEngine';

interface FailureDiagramSectionProps {
  selectedDomain: DomainId;
  onSelectDomain: (domainId: DomainId) => void;
  onSelectFault: (faultId: string | null) => void;
  snapshot: SimulationSnapshot;
}

export const FailureDiagramSection: React.FC<FailureDiagramSectionProps> = ({
  selectedDomain,
  onSelectDomain,
  onSelectFault,
  snapshot,
}) => {
  const [enlarged, setEnlarged] = React.useState(false);
  const domainFaults = getDomainFaults(selectedDomain);
  const activeDomainMeta = FAILURE_DOMAINS.find((d) => d.id === selectedDomain)!;
  const activeFault = snapshot.selectedScenario;
  const diagram = getDiagramModel(snapshot);
  const { nodeMap } = diagram;
  const boundary = activeFault?.boundary && modelBoundary(activeFault.boundary);
  const checks = GOVERNANCE_CONTROLS.filter(control => snapshot.gateExpectations[control.id] === 'expected_pass');

  const handleNodeClick = (nodeId: string) => {
    if (activeFault?.targetNodeId === nodeId) return;
    const matchingFault = FAULT_SCENARIOS.find((f) => f.targetNodeId === nodeId);
    if (matchingFault) {
      onSelectDomain(matchingFault.domainId);
      onSelectFault(matchingFault.id);
    }
  };

  return (
    <section id="failure-diagram" tabIndex={-1} className="scroll-mt-28 pt-7 pb-12 border-b border-slate-200 bg-slate-50 lg:scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-6">
          <div className="max-w-3xl">
            <h1
              className="font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.875rem, 3.1vw, 2.75rem)' }}
            >
              Enterprise AI Failure-Mode Modeling &amp; Resilience Engineering
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Explore {FAULT_SCENARIOS.length} modeled failure scenarios grouped into {FAILURE_DOMAINS.length}{' '}
              resilience domains. Trace expected effects across {ARCHITECTURE_PLANES.length} enterprise planes or select a confidential AI scenario to compare two independent protection flows.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectFault(null)}
              disabled={!activeFault}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset to Nominal</span>
            </button>
          </div>
        </div>

        <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm leading-relaxed text-blue-950">
          <p>
            <strong>Modeling prototype.</strong> The browser lab builds on the v0.1.0 release. It renders
            predefined scenarios and illustrative metrics. Infrastructure fault injection and runtime telemetry
            are planned for isolated experiments.
          </p>
          <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
            <a href="#mcp-and-enterprise-apis" className="font-semibold underline underline-offset-2">MCP + APIs</a>
            <a href="#inference-harness-governance" className="font-semibold underline underline-offset-2">Inference, Harness &amp; Governance</a>
            <a href="#attested-enclave" className="font-semibold underline underline-offset-2">Confidential AI</a>
            <a href="#lifecycle-gates" className="font-semibold underline underline-offset-2">
              Experiment methodology
            </a>
            <a href="#experiment-roadmap" className="font-semibold underline underline-offset-2">
              Experiment roadmap
            </a>
          </div>
        </div>

        <details className="mb-4 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm leading-relaxed text-slate-700">
          <summary className="cursor-pointer font-semibold text-slate-900">Architecture coverage</summary>
          <dl className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-slate-900">Enterprise application architecture</dt>
              <dd>Java 21, Spring Boot, Spring Cloud Gateway, and distributed microservices.</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">AI infrastructure and orchestration</dt>
              <dd>Spring AI, Python services using FastAPI or Django, vLLM, and retrieval-augmented generation.</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Distributed systems</dt>
              <dd>PostgreSQL, Redis, Kafka, vector databases, service discovery, and network dependencies.</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">AI security and governance</dt>
              <dd>
                Identity-bound authorization, action-bound approval, and fail-closed dispatch. Bidirectional
                trust checks cover model proposals and data returned by tools, MCP servers, and retrieval.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Cloud-native resilience</dt>
              <dd>Kubernetes, delivery pipelines, observability, and proposed resilience gates.</dd>
            </div>
          </dl>
        </details>

        {/* Domain Filter Bar */}
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div
            role="group"
            aria-label="Chaos Failure Domains"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/75 rounded-lg"
          >
            {FAILURE_DOMAINS.map((domain) => {
              const isActive = domain.id === selectedDomain;
              return (
                <button
                  key={domain.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    onSelectDomain(domain.id);
                    const firstFault = getDomainFaults(domain.id)[0];
                    if (firstFault) {
                      onSelectFault(firstFault.id);
                    }
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {domain.index}. {domain.shortName}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-600 max-w-md">
            {activeDomainMeta.objective}
          </p>
        </div>

        {/* Fault Selector Strip */}
        <div className="mb-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          {domainFaults.map((fault) => {
            const isSelected = fault.id === activeFault?.id;
            return (
              <button
                key={fault.id}
                type="button"
                onClick={() => onSelectFault(isSelected ? null : fault.id)}
                aria-pressed={isSelected}
                className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold leading-snug">{fault.title}</span>
                  <Zap
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isSelected ? 'text-amber-400' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p
                  className={`mt-1 text-xs font-mono ${
                    isSelected ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  Proposed: {fault.proposedMethod}
                  {fault.rtoTarget && ` · Example RTO ${fault.rtoTarget}`}
                </p>
              </button>
            );
          })}
        </div>

        {/* Main Technical Diagram and Scenario Inspector */}
        <div id="scenario-view" tabIndex={-1} className="scroll-mt-32 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Vector Architecture Blueprint Canvas */}
          <div className="min-w-0 xl:col-span-8 bg-[#0B1120] border border-slate-800 rounded-xl p-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
              <div>
                <h2 className="text-sm font-semibold text-slate-100" aria-live="polite">
                  {activeFault
                    ? `Selected Failure Scenario: ${activeFault.title}`
                    : 'Nominal Model State'}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Select a scenario or node. Nominal means no impact is modeled for this selection.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-red-500 inline-block" aria-hidden="true" />
                  Faulted
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-amber-500 inline-block" aria-hidden="true" />
                  Degraded
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500 inline-block" aria-hidden="true" />
                  Fallback
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-blue-500 inline-block" aria-hidden="true" />
                  Fail-Closed
                </span>
              </div>
            </div>

            <button type="button" aria-pressed={enlarged} aria-controls="topology-scroll"
              onClick={() => setEnlarged(value => !value)}
              className="self-start rounded border border-slate-600 px-3 py-1.5 text-sm font-semibold text-slate-100 hover:bg-slate-800">
              {enlarged ? 'Fit diagram' : 'Enlarge diagram'}
            </button>
            <div id="topology-scroll" className="w-full overflow-x-auto" role="region" aria-label="Scrollable architecture diagram" tabIndex={0}>
              <svg
                data-testid="failure-mode-diagram"
                viewBox={`0 0 ${DIAGRAM_WIDTH} ${diagram.height}`}
                className={`w-full h-auto block select-none ${enlarged ? 'min-w-[1450px]' : 'min-w-[960px] xl:min-w-0'}`}
                role="group"
                aria-label={diagram.privateView ? 'Confidential AI protection flows' : 'Enterprise AI failure-mode architecture diagram'}
              >
                <defs>
                  {Object.entries(EDGE_STYLE_BY_STATUS).map(([status, { stroke }]) => (
                    <marker key={status} id={`arrow-${status}`} viewBox="0 0 10 10" refX="9" refY="5"
                      markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={stroke} />
                    </marker>
                  ))}
                </defs>

                {/* Subtle Blueprint Grid */}
                <rect x="0" y="0" width={DIAGRAM_WIDTH} height={diagram.height} rx="8" fill="#0B1120" />

                {/* Plane Containers */}
                {diagram.frames.map((frame) => (
                  <g key={frame.id}>
                    <rect
                      x={frame.x}
                      y={frame.y}
                      width={frame.w}
                      height={frame.h}
                      rx="8"
                      fill="#0F172A"
                      fillOpacity="0.55"
                      stroke="#1E293B"
                      strokeWidth="1"
                    />
                    <text
                      x={frameLabelX(frame)}
                      y={frame.y + 18}
                      fill="#94A3B8"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {frame.label}
                    </text>
                  </g>
                ))}

                {/* Directed Dependency Edges */}
                {diagram.edges.map((edge) => {
                  const from = nodeMap.get(edge.from);
                  const to = nodeMap.get(edge.to);
                  if (!from || !to) return null;

                  const edgeStatus = snapshot.edgeStatuses[edge.id];
                  const style = EDGE_STYLE_BY_STATUS[edgeStatus];

                  return (
                    <g key={edge.id}>
                      <polyline
                        points={edgePoints(edge, from, to)}
                        fill="none"
                        markerStart={edge.bothWays ? `url(#arrow-${edgeStatus})` : undefined}
                        stroke={style.stroke}
                        strokeWidth={style.width}
                        strokeDasharray={style.dash}
                        markerEnd={`url(#arrow-${edgeStatus})`}
                        pointerEvents="stroke"
                      >
                        <title>{`${from.label} → ${to.label}: ${edge.label} (${edgeStatus})`}</title>
                      </polyline>
                    </g>
                  );
                })}

                {/* Architecture Nodes */}
                {diagram.nodes.map((node) => {
                  const status = snapshot.nodeStatuses[node.id];
                  const palette = NODE_STYLE_BY_STATUS[status];
                  const isTarget = activeFault?.targetNodeId === node.id;
                  const hasScenarios = FAULT_SCENARIOS.some((scenario) => scenario.targetNodeId === node.id);

                  return (
                    <g
                      key={node.id}
                      onClick={hasScenarios ? () => handleNodeClick(node.id) : undefined}
                      onKeyDown={(e) => {
                        if (hasScenarios && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          handleNodeClick(node.id);
                        }
                      }}
                      role={hasScenarios ? 'button' : undefined}
                      tabIndex={hasScenarios ? 0 : undefined}
                      aria-label={hasScenarios ? `Inspect scenarios targeting ${node.label} (${palette.stateText})` : undefined}
                      className={hasScenarios ? 'group cursor-pointer' : undefined}
                    >
                      <rect
                        x={node.x}
                        y={node.y}
                        width={node.w}
                        height={node.h}
                        rx="8"
                        fill={palette.fill}
                        stroke={palette.stroke}
                        strokeWidth={isTarget ? 2.5 : 1.5}
                        className="group-focus-visible:stroke-white"
                      />
                      <text
                        x={node.x + 12}
                        y={node.y + 24}
                        fill={palette.labelColor}
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {node.label}
                      </text>
                      <text
                        x={node.x + 12}
                        y={node.y + 42}
                        fill="#94A3B8"
                        fontSize="10.5"
                        fontFamily="Public Sans, sans-serif"
                      >
                        {node.sublabel}
                      </text>
                      <text
                        x={node.x + 12}
                        y={node.y + node.h - 10}
                        fill={palette.badgeFill}
                        fontSize="9.5"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {palette.stateText}
                      </text>
                    </g>
                  );
                })}
                {diagram.notes.map(([x, y, line]) => (
                  <text key={line} x={x} y={y} fill="#BAE6FD" fontSize="13" fontFamily="system-ui, sans-serif">{line}</text>
                ))}
              </svg>
            </div>
          </div>

          {/* Scenario Inspector Panel */}
          <aside
            aria-label="Failure scenario details"
            className="min-w-0 xl:col-span-4 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
          >
            {activeFault ? (
              <div className="space-y-5">
                <div className="pb-4 border-b border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-600">
                    <span>Proposed: {activeFault.proposedMethod}</span>
                    {activeFault.rtoTarget && (
                      <span className="tabular-nums font-semibold text-slate-900">
                        Example RTO {activeFault.rtoTarget}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900 leading-snug">
                    {activeFault.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {activeFault.summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">
                    Modeled Blast Radius &amp; Node Responses
                  </h4>
                  <ul className="mt-2.5 space-y-2.5">
                    {activeFault.blastRadiusNodes.map((impact) => {
                      const targetNode = nodeMap.get(impact.nodeId);
                      const statusLabel = NODE_STYLE_BY_STATUS[impact.status].stateText;
                      return (
                        <li
                          key={impact.nodeId}
                          className="text-xs border border-slate-200 rounded-lg p-3 bg-slate-50"
                        >
                          <div className="flex items-center justify-between gap-2 font-semibold text-slate-900">
                            <span>{targetNode?.label ?? impact.nodeId}</span>
                            <span
                              className={`font-mono ${
                                impact.status === 'faulted'
                                  ? 'text-red-700'
                                  : impact.status === 'fail_closed'
                                  ? 'text-blue-800'
                                  : impact.status === 'fallback_active'
                                  ? 'text-emerald-700'
                                  : 'text-amber-700'
                              }`}
                            >
                              {statusLabel}
                            </span>
                          </div>
                          <p className="mt-1 text-slate-600 leading-relaxed">{impact.reason}</p>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Expected Resilience Mechanism</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {activeFault.expectedMechanism}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-blue-50 border border-blue-200">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-950">
                      <ShieldAlert className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                      <span>Security &amp; Business Invariant</span>
                    </div>
                    <p className="mt-1 text-xs text-blue-900 leading-relaxed">
                      {activeFault.invariant}
                    </p>
                    {boundary && (
                      <div className="mt-2 text-xs text-blue-950">
                        <strong>Modeled decision</strong>
                        {boundary.dispatch && <p>{boundary.dispatch}</p>}
                        {boundary.context && <p>{boundary.context}</p>}
                        <p className="mt-1">{boundary.audit}</p>
                      </div>
                    )}
                    {checks.length > 0 && (
                      <div className="mt-3 border-t border-blue-200 pt-2 text-xs text-blue-950">
                        <h4 className="font-semibold">Governance checks to verify</h4>
                        {!diagram.privateView && <p className="mt-1">{TRUST_RULES.join(' · ')}</p>}
                        <ul className="mt-2 space-y-1">
                          {checks.map(control => (
                            <li key={control.id}>
                              <a href={`#gate-${control.id}`} className="font-semibold underline underline-offset-2">{control.criterion}</a>
                              <span className="block">{control.threshold}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {diagram.privateView && <a className="mt-2 block text-xs font-semibold underline" href="#attested-enclave">Trace both protection flows</a>}
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-slate-900 mb-2">
                      Illustrative Scenario Metrics
                    </h4>
                    <p className="text-xs text-slate-600 mb-2">
                      Example values for a future experiment. No measurements were collected.
                    </p>
                    <div className="space-y-1.5">
                      {activeFault.illustrativeSignals.map((sig) => (
                        <div
                          key={sig.metric}
                          className="flex items-start justify-between gap-3 text-xs py-1.5 border-b border-slate-100 last:border-b-0"
                        >
                          <span className="text-slate-600">{sig.metric}</span>
                          <span className="font-mono tabular-nums font-medium text-slate-900 text-right">
                            {sig.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-900">Expected Service Impact</h4>
                    <p className="mt-1 text-xs text-slate-600">{activeFault.expectedServiceImpact}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Nominal Model State</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">
                    No modeled fault selected
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {snapshot.unknownScenario
                      ? 'The requested scenario is unknown. The diagram shows the reference topology.'
                      : 'The diagram shows the reference topology. Infrastructure health and SLO compliance require a measured baseline.'}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                    <span>Fail-closed authorization</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Protected operations require an explicit synchronous allow. Deny dispatch when authorization
                    is unavailable. Asynchronous safety review and telemetry inform audit and response.
                  </p>
                  <a href="#inference-harness-governance" className="inline-block text-xs font-semibold text-blue-700 underline underline-offset-2">
                    Review approval and trust boundaries
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onSelectDomain('security');
                    onSelectFault('sec_authz_outage');
                  }}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  View Authorization Outage Scenario
                </button>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};
