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
    <section id="failure-diagram" tabIndex={-1} className="scroll-mt-28 pt-7 pb-12 border-b border-rule bg-paper lg:scroll-mt-20">
      <div className="lab-container">
        <p className="lab-eyebrow mb-4">Ahmed Mazen · Architecture &amp; engineering lab</p>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-6">
          <div className="max-w-3xl">
            <h1
              className="font-bold tracking-tight text-ink leading-[1.12] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.875rem, 3.1vw, 2.75rem)' }}
            >
              Enterprise AI Failure-Mode Modeling &amp; <em className="editorial">Resilience Engineering</em>
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
              Explore {FAULT_SCENARIOS.length} modeled failure scenarios grouped into {FAILURE_DOMAINS.length}{' '}
              resilience domains. Trace expected effects across {ARCHITECTURE_PLANES.length} enterprise planes or select a confidential AI scenario to compare two independent protection flows.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectFault(null)}
              disabled={!activeFault}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-rule bg-surface text-ink hover:bg-inset disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset to Nominal</span>
            </button>
          </div>
        </div>

        <div className="mb-4 rounded-lg border border-brand-outline bg-inset px-4 py-2.5 text-sm leading-relaxed text-ink">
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

        <details className="mb-4 rounded-lg border border-rule bg-surface px-4 py-2.5 text-sm leading-relaxed text-ink">
          <summary className="cursor-pointer font-semibold text-ink">Architecture coverage</summary>
          <dl className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-ink">Enterprise application architecture</dt>
              <dd>Java 21, Spring Boot, Spring Cloud Gateway, and distributed microservices.</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">AI infrastructure and orchestration</dt>
              <dd>Spring AI, Python services using FastAPI or Django, vLLM, and retrieval-augmented generation.</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Distributed systems</dt>
              <dd>PostgreSQL, Redis, Kafka, vector databases, service discovery, and network dependencies.</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">AI security and governance</dt>
              <dd>
                Identity-bound authorization, action-bound approval, and fail-closed dispatch. Bidirectional
                trust checks cover model proposals and data returned by tools, MCP servers, and retrieval.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Cloud-native resilience</dt>
              <dd>Kubernetes, delivery pipelines, observability, and proposed resilience gates.</dd>
            </div>
          </dl>
        </details>

        {/* Domain Filter Bar */}
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div
            role="group"
            aria-label="Chaos Failure Domains"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-inset/75 rounded-lg"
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
                      ? 'bg-surface text-ink shadow-sm'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {domain.index}. {domain.shortName}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-muted max-w-md">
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
                    ? 'bg-action border-action text-on-action'
                    : 'bg-surface border-rule text-ink hover:border-rule'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold leading-snug">{fault.title}</span>
                  <Zap
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isSelected ? 'text-on-action' : 'text-muted'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p
                  className={`mt-1 text-xs font-mono ${
                    isSelected ? 'text-on-action/80' : 'text-muted'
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
            className="min-w-0 xl:col-span-4 bg-surface border border-rule rounded-xl p-6 flex flex-col justify-between"
          >
            {activeFault ? (
              <div className="space-y-5">
                <div className="pb-4 border-b border-rule">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted">
                    <span>Proposed: {activeFault.proposedMethod}</span>
                    {activeFault.rtoTarget && (
                      <span className="tabular-nums font-semibold text-ink">
                        Example RTO {activeFault.rtoTarget}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-ink leading-snug">
                    {activeFault.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {activeFault.summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-ink uppercase tracking-wider">
                    Modeled Blast Radius &amp; Node Responses
                  </h4>
                  <ul className="mt-2.5 space-y-2.5">
                    {activeFault.blastRadiusNodes.map((impact) => {
                      const targetNode = nodeMap.get(impact.nodeId);
                      const statusLabel = NODE_STYLE_BY_STATUS[impact.status].stateText;
                      return (
                        <li
                          key={impact.nodeId}
                          className="text-xs border border-rule rounded-lg p-3 bg-paper"
                        >
                          <div className="flex items-center justify-between gap-2 font-semibold text-ink">
                            <span>{targetNode?.label ?? impact.nodeId}</span>
                            <span
                              className={`font-mono ${
                                impact.status === 'faulted'
                                  ? 'text-status-fault'
                                  : impact.status === 'fail_closed'
                                  ? 'text-status-contained'
                                  : impact.status === 'fallback_active'
                                  ? 'text-status-fallback'
                                  : 'text-status-caution'
                              }`}
                            >
                              {statusLabel}
                            </span>
                          </div>
                          <p className="mt-1 text-muted leading-relaxed">{impact.reason}</p>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="pt-4 border-t border-rule space-y-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <CheckCircle2 className="w-3.5 h-3.5 text-status-fallback" aria-hidden="true" />
                      <span>Expected Resilience Mechanism</span>
                    </div>
                    <p className="mt-1 text-xs text-muted leading-relaxed">
                      {activeFault.expectedMechanism}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-inset border border-brand-outline">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <ShieldAlert className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                      <span>Security &amp; Business Invariant</span>
                    </div>
                    <p className="mt-1 text-xs text-ink leading-relaxed">
                      {activeFault.invariant}
                    </p>
                    {boundary && (
                      <div className="mt-2 text-xs text-ink">
                        <strong>Modeled decision</strong>
                        {boundary.dispatch && <p>{boundary.dispatch}</p>}
                        {boundary.context && <p>{boundary.context}</p>}
                        <p className="mt-1">{boundary.audit}</p>
                      </div>
                    )}
                    {checks.length > 0 && (
                      <div className="mt-3 border-t border-brand-outline pt-2 text-xs text-ink">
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
                    <h4 className="text-xs font-semibold text-ink mb-2">
                      Illustrative Scenario Metrics
                    </h4>
                    <p className="text-xs text-muted mb-2">
                      Example values for a future experiment. No measurements were collected.
                    </p>
                    <div className="space-y-1.5">
                      {activeFault.illustrativeSignals.map((sig) => (
                        <div
                          key={sig.metric}
                          className="flex items-start justify-between gap-3 text-xs py-1.5 border-b border-rule last:border-b-0"
                        >
                          <span className="text-muted">{sig.metric}</span>
                          <span className="font-mono tabular-nums font-medium text-ink text-right">
                            {sig.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-ink">Expected Service Impact</h4>
                    <p className="mt-1 text-xs text-muted">{activeFault.expectedServiceImpact}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-status-fallback text-xs font-semibold">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Nominal Model State</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-ink">
                    No modeled fault selected
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {snapshot.unknownScenario
                      ? 'The requested scenario is unknown. The diagram shows the reference topology.'
                      : 'The diagram shows the reference topology. Infrastructure health and SLO compliance require a measured baseline.'}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-paper border border-rule space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <AlertTriangle className="w-3.5 h-3.5 text-status-caution" aria-hidden="true" />
                    <span>Fail-closed authorization</span>
                  </div>
                  <p className="text-xs text-muted leading-relaxed">
                    Protected operations require an explicit synchronous allow. Deny dispatch when authorization
                    is unavailable. Asynchronous safety review and telemetry inform audit and response.
                  </p>
                  <a href="#inference-harness-governance" className="inline-block text-xs font-semibold text-brand underline underline-offset-2">
                    Review approval and trust boundaries
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onSelectDomain('security');
                    onSelectFault('sec_authz_outage');
                  }}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-on-action bg-action rounded-lg hover:bg-action-hover transition-colors cursor-pointer"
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
