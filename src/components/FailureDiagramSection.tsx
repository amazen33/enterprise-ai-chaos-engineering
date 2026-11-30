import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  ARCHITECTURE_EDGES,
  ARCHITECTURE_NODES,
  DomainId,
  EdgeStatus,
  FAILURE_DOMAINS,
  FAULT_SCENARIOS,
  NodeStatus,
} from '../data/chaosModel';
import { getDomainFaults, SimulationSnapshot } from '../utils/chaosEngine';

interface FailureDiagramSectionProps {
  selectedDomain: DomainId;
  onSelectDomain: (domainId: DomainId) => void;
  selectedFaultId: string | null;
  onSelectFault: (faultId: string | null) => void;
  snapshot: SimulationSnapshot;
}

const NODE_STYLE_BY_STATUS: Record<
  NodeStatus,
  { fill: string; stroke: string; labelColor: string; stateText: string; badgeFill: string }
> = {
  nominal: {
    fill: '#111827',
    stroke: '#334155',
    labelColor: '#F8FAFC',
    stateText: 'NOMINAL',
    badgeFill: '#64748B',
  },
  faulted: {
    fill: '#450A0A',
    stroke: '#EF4444',
    labelColor: '#FEF2F2',
    stateText: 'FAULTED',
    badgeFill: '#F87171',
  },
  degraded: {
    fill: '#451A03',
    stroke: '#F59E0B',
    labelColor: '#FFFBEB',
    stateText: 'DEGRADED',
    badgeFill: '#FBBF24',
  },
  fallback_active: {
    fill: '#052E16',
    stroke: '#22C55E',
    labelColor: '#F0FDF4',
    stateText: 'FALLBACK ACTIVE',
    badgeFill: '#4ADE80',
  },
  fail_closed: {
    fill: '#172554',
    stroke: '#3B82F6',
    labelColor: '#EFF6FF',
    stateText: 'FAIL-CLOSED DENY',
    badgeFill: '#60A5FA',
  },
};

const EDGE_STYLE_BY_STATUS: Record<
  EdgeStatus,
  { stroke: string; width: number; dash?: string }
> = {
  nominal: { stroke: '#475569', width: 1.5 },
  disrupted: { stroke: '#EF4444', width: 2.5, dash: '6 4' },
  rerouted: { stroke: '#F59E0B', width: 2.5 },
  blocked: { stroke: '#60A5FA', width: 2.5, dash: '3 4' },
};

const PLANE_FRAMES = [
  { label: '01 · EDGE & INGRESS', x: 24, y: 24, w: 180, h: 406 },
  { label: '02 · APPLICATION & ORCHESTRATION', x: 228, y: 24, w: 298, h: 406 },
  { label: '03 · SECURITY & GOVERNANCE', x: 550, y: 24, w: 266, h: 198 },
  { label: '04 · AI INFERENCE & DATA BACKBONE', x: 550, y: 232, w: 586, h: 198 },
  { label: '05 · DATA & EVENT STORES', x: 830, y: 24, w: 306, h: 198 },
  { label: '06 · DELIVERY, ORCHESTRATION & OBSERVABILITY PLANES', x: 24, y: 448, w: 1112, h: 152 },
];

export const FailureDiagramSection: React.FC<FailureDiagramSectionProps> = ({
  selectedDomain,
  onSelectDomain,
  selectedFaultId,
  onSelectFault,
  snapshot,
}) => {
  const domainFaults = getDomainFaults(selectedDomain);
  const activeDomainMeta = FAILURE_DOMAINS.find((d) => d.id === selectedDomain)!;
  const activeFault = snapshot.activeFault;
  const nodeMap = new Map(ARCHITECTURE_NODES.map((n) => [n.id, n]));

  const handleNodeClick = (nodeId: string) => {
    const matchingFault = FAULT_SCENARIOS.find((f) => f.targetNodeId === nodeId);
    if (matchingFault) {
      onSelectDomain(matchingFault.domainId);
      onSelectFault(matchingFault.id);
    }
  };

  return (
    <section id="failure-diagram" className="pt-7 pb-12 border-b border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Hero Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-slate-500 mb-2">
              Enterprise AI Architecture · 5 Failure Domains · Interactive Chaos Blueprint
            </p>
            <h1
              className="font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.875rem, 3.1vw, 2.75rem)' }}
            >
              Failure-Mode Architecture Diagram &amp; Post Review
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Simulate real-world faults across Java 21, Spring AI, FastAPI, vLLM, vector stores,
              fail-closed authorization, and Kubernetes rollouts to inspect blast radius and CI/CD
              resilience gates.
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

        {/* Domain Filter Bar */}
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div
            role="tablist"
            aria-label="Chaos Failure Domains"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/75 rounded-lg"
          >
            {FAILURE_DOMAINS.map((domain) => {
              const isActive = domain.id === selectedDomain;
              return (
                <button
                  key={domain.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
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
            const isSelected = fault.id === selectedFaultId;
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
                  {fault.injectionTool} · RTO {fault.rtoTarget}
                </p>
              </button>
            );
          })}
        </div>

        {/* Main Technical Diagram + Live Fault Inspector */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Vector Architecture Blueprint Canvas */}
          <div className="xl:col-span-8 bg-[#0B1120] border border-slate-800 rounded-xl p-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
              <div>
                <h2 className="text-sm font-semibold text-slate-100">
                  {activeFault
                    ? `Active Fault Injection: ${activeFault.title}`
                    : 'Steady-State Enterprise AI Topology'}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Click any architecture node or select a scenario above to trace failure propagation.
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

            <div className="w-full overflow-x-auto">
              <svg
                data-testid="failure-mode-diagram"
                viewBox="0 0 1160 612"
                className="w-full min-w-[760px] h-auto block select-none"
                role="img"
                aria-label="Enterprise AI failure-mode architecture diagram"
              >
                <defs>
                  <marker
                    id="arrow-nominal"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#475569" />
                  </marker>
                  <marker
                    id="arrow-disrupted"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#EF4444" />
                  </marker>
                  <marker
                    id="arrow-rerouted"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#F59E0B" />
                  </marker>
                  <marker
                    id="arrow-blocked"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#60A5FA" />
                  </marker>
                </defs>

                {/* Subtle Blueprint Grid */}
                <rect x="0" y="0" width="1160" height="612" rx="8" fill="#0B1120" />

                {/* Plane Containers */}
                {PLANE_FRAMES.map((frame) => (
                  <g key={frame.label}>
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
                      x={frame.x + 12}
                      y={frame.y + 18}
                      fill="#64748B"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {frame.label}
                    </text>
                  </g>
                ))}

                {/* Directed Dependency Edges */}
                {ARCHITECTURE_EDGES.map((edge) => {
                  const from = nodeMap.get(edge.from);
                  const to = nodeMap.get(edge.to);
                  if (!from || !to) return null;

                  const x1 = from.x + from.w / 2;
                  const y1 = from.y + from.h / 2;
                  const x2 = to.x + to.w / 2;
                  const y2 = to.y + to.h / 2;

                  const dx = x2 - x1;
                  const dy = y2 - y1;
                  const dist = Math.hypot(dx, dy) || 1;
                  const startOffset = 22;
                  const endOffset = 26;
                  const sx = x1 + (dx / dist) * startOffset;
                  const sy = y1 + (dy / dist) * startOffset;
                  const ex = x2 - (dx / dist) * endOffset;
                  const ey = y2 - (dy / dist) * endOffset;

                  const edgeStatus = snapshot.edgeStatuses[edge.id];
                  const style = EDGE_STYLE_BY_STATUS[edgeStatus];

                  return (
                    <g key={edge.id}>
                      <line
                        x1={sx}
                        y1={sy}
                        x2={ex}
                        y2={ey}
                        stroke={style.stroke}
                        strokeWidth={style.width}
                        strokeDasharray={style.dash}
                        markerEnd={`url(#arrow-${edgeStatus})`}
                      />
                    </g>
                  );
                })}

                {/* Architecture Nodes */}
                {ARCHITECTURE_NODES.map((node) => {
                  const status = snapshot.nodeStatuses[node.id];
                  const palette = NODE_STYLE_BY_STATUS[status];
                  const isTarget = activeFault?.targetNodeId === node.id;

                  return (
                    <g
                      key={node.id}
                      onClick={() => handleNodeClick(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleNodeClick(node.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect faults targeting ${node.label} (status: ${palette.stateText})`}
                      className="cursor-pointer focus:outline-none"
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
                      />
                      <text
                        x={node.x + 12}
                        y={node.y + 24}
                        fill={palette.labelColor}
                        fontSize="13"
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
              </svg>
            </div>
          </div>

          {/* Live Fault Inspector Panel */}
          <aside
            aria-label="Fault Injection Inspector"
            className="xl:col-span-4 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
          >
            {activeFault ? (
              <div className="space-y-5">
                <div className="pb-4 border-b border-slate-200">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
                    <span>{activeFault.injectionTool}</span>
                    <span className="tabular-nums font-semibold text-slate-900">
                      RTO {activeFault.rtoTarget}
                    </span>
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
                    Blast Radius &amp; Node Responses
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
                      {activeFault.securityInvariant}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-slate-900 mb-2">
                      Observability Telemetry
                    </h4>
                    <div className="space-y-1.5">
                      {activeFault.telemetrySignals.map((sig) => (
                        <div
                          key={sig.metric}
                          className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 last:border-b-0"
                        >
                          <span className="text-slate-600">{sig.metric}</span>
                          <span className="font-mono tabular-nums font-medium text-slate-900">
                            {sig.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Steady-State Baseline Active</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">
                    No Controlled Fault Active
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    All 15 enterprise AI components across Spring Boot, Spring AI, FastAPI, vLLM,
                    Vector DB, Kafka, and Fail-Closed Authorization are operating within steady-state
                    SLOs.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                    <span>Critical Security Principle</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Failing open must never become a fallback for security authorization. Select
                    Domain 04 (Authorization-Service Outage) to verify fail-closed enforcement.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onSelectDomain('security');
                    onSelectFault('sec_authz_outage');
                  }}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Simulate Authorization Outage (Fail-Closed)
                </button>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};
