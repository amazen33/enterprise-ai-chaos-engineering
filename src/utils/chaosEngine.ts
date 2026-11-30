import {
  ARCHITECTURE_EDGES,
  ARCHITECTURE_NODES,
  EdgeStatus,
  FAULT_SCENARIOS,
  FaultScenario,
  NodeStatus,
  RESILIENCE_GATES,
  type DomainId,
} from '../data/chaosModel';

export interface SimulationSnapshot {
  activeFault: FaultScenario | null;
  nodeStatuses: Record<string, NodeStatus>;
  nodeReasons: Record<string, string>;
  edgeStatuses: Record<string, EdgeStatus>;
  gateResults: Record<string, 'pass' | 'guarded' | 'standby'>;
}

export function getDomainFaults(domainId: DomainId | 'all'): FaultScenario[] {
  if (domainId === 'all') {
    return FAULT_SCENARIOS;
  }
  return FAULT_SCENARIOS.filter((fault) => fault.domainId === domainId);
}

export function computeSimulationSnapshot(faultId: string | null): SimulationSnapshot {
  const nodeStatuses: Record<string, NodeStatus> = {};
  const nodeReasons: Record<string, string> = {};
  const edgeStatuses: Record<string, EdgeStatus> = {};
  const gateResults: Record<string, 'pass' | 'guarded' | 'standby'> = {};

  for (const node of ARCHITECTURE_NODES) {
    nodeStatuses[node.id] = 'nominal';
    nodeReasons[node.id] = 'Operating within steady-state baseline';
  }

  for (const edge of ARCHITECTURE_EDGES) {
    edgeStatuses[edge.id] = 'nominal';
  }

  const activeFault = faultId
    ? FAULT_SCENARIOS.find((item) => item.id === faultId) ?? null
    : null;

  if (!activeFault) {
    for (const gate of RESILIENCE_GATES) {
      gateResults[gate.id] = 'standby';
    }
    return {
      activeFault: null,
      nodeStatuses,
      nodeReasons,
      edgeStatuses,
      gateResults,
    };
  }

  for (const impact of activeFault.blastRadiusNodes) {
    nodeStatuses[impact.nodeId] = impact.status;
    nodeReasons[impact.nodeId] = impact.reason;
  }

  for (const edgeImpact of activeFault.affectedEdges) {
    edgeStatuses[edgeImpact.edgeId] = edgeImpact.status;
  }

  for (const gate of RESILIENCE_GATES) {
    gateResults[gate.id] = activeFault.gateIdsPassed.includes(gate.id)
      ? 'pass'
      : 'guarded';
  }

  return {
    activeFault,
    nodeStatuses,
    nodeReasons,
    edgeStatuses,
    gateResults,
  };
}

export interface PollOption {
  id: 'infra' | 'llm_rag' | 'security';
  label: string;
  votes: number;
}

export function calculatePollPercentages(
  options: PollOption[]
): Array<PollOption & { percentage: number }> {
  const total = options.reduce((sum, option) => sum + Math.max(0, option.votes), 0);
  if (total === 0) {
    return options.map((option) => ({ ...option, percentage: 0 }));
  }

  const raw = options.map((option) => (Math.max(0, option.votes) / total) * 100);
  const floored = raw.map((val) => Math.floor(val));
  let remainder = 100 - floored.reduce((a, b) => a + b, 0);

  const rankedIndices = raw
    .map((val, idx) => ({ idx, frac: val - Math.floor(val) }))
    .sort((a, b) => b.frac - a.frac)
    .map((entry) => entry.idx);

  for (let i = 0; i < rankedIndices.length && remainder > 0; i++) {
    floored[rankedIndices[i]] += 1;
    remainder -= 1;
  }

  return options.map((option, index) => ({
    ...option,
    percentage: floored[index],
  }));
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

const NODE_COLOR_MAP: Record<
  NodeStatus,
  { fill: string; stroke: string; text: string; badge: string }
> = {
  nominal: { fill: '#111827', stroke: '#334155', text: '#F8FAFC', badge: 'NOMINAL' },
  faulted: { fill: '#450A0A', stroke: '#EF4444', text: '#FEF2F2', badge: 'FAULTED' },
  degraded: { fill: '#451A03', stroke: '#F59E0B', text: '#FFFBEB', badge: 'DEGRADED' },
  fallback_active: {
    fill: '#052E16',
    stroke: '#22C55E',
    text: '#F0FDF4',
    badge: 'FALLBACK ACTIVE',
  },
  fail_closed: {
    fill: '#172554',
    stroke: '#3B82F6',
    text: '#EFF6FF',
    badge: 'FAIL-CLOSED',
  },
};

const EDGE_STROKE_MAP: Record<EdgeStatus, string> = {
  nominal: '#475569',
  disrupted: '#EF4444',
  rerouted: '#F59E0B',
  blocked: '#3B82F6',
};

export function buildStandaloneDiagramSvg(faultId: string | null): string {
  const snapshot = computeSimulationSnapshot(faultId);
  const titleText = snapshot.activeFault
    ? `Enterprise AI Failure-Mode Diagram — ${snapshot.activeFault.title}`
    : 'Enterprise AI Architecture — Steady-State & Failure-Mode Map';

  const subtitleText = snapshot.activeFault
    ? `${snapshot.activeFault.injectionTool} | Expected: ${snapshot.activeFault.expectedMechanism}`
    : '5 Chaos Domains · Fail-Closed Zero-Trust Policy · OpenTelemetry + Prometheus + Grafana';

  const nodeMap = new Map(ARCHITECTURE_NODES.map((n) => [n.id, n]));

  const edgesMarkup = ARCHITECTURE_EDGES.map((edge) => {
    const from = nodeMap.get(edge.from);
    const to = nodeMap.get(edge.to);
    if (!from || !to) return '';

    const x1 = from.x + from.w / 2;
    const y1 = from.y + from.h / 2;
    const x2 = to.x + to.w / 2;
    const y2 = to.y + to.h / 2;
    const status = snapshot.edgeStatuses[edge.id];
    const stroke = EDGE_STROKE_MAP[status];
    const dash = status === 'disrupted' || status === 'blocked' ? ' stroke-dasharray="6 4"' : '';

    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="2"${dash} />`;
  }).join('\n  ');

  const nodesMarkup = ARCHITECTURE_NODES.map((node) => {
    const status = snapshot.nodeStatuses[node.id];
    const palette = NODE_COLOR_MAP[status];
    return `<g>
    <rect x="${node.x}" y="${node.y}" width="${node.w}" height="${node.h}" rx="8" fill="${palette.fill}" stroke="${palette.stroke}" stroke-width="1.75" />
    <text x="${node.x + 12}" y="${node.y + 24}" fill="${palette.text}" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="13" font-weight="600">${escapeXml(node.label)}</text>
    <text x="${node.x + 12}" y="${node.y + 42}" fill="#94A3B8" font-family="Public Sans, system-ui, sans-serif" font-size="10.5">${escapeXml(node.sublabel)}</text>
    <text x="${node.x + 12}" y="${node.y + node.h - 10}" fill="${palette.stroke}" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">${palette.badge}</text>
  </g>`;
  }).join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1160 660" width="1160" height="660">
  <rect width="1160" height="660" fill="#0B1120" />
  <text x="36" y="34" fill="#F8FAFC" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="17" font-weight="700">${escapeXml(titleText)}</text>
  <text x="36" y="54" fill="#94A3B8" font-family="Public Sans, system-ui, sans-serif" font-size="11.5">${escapeXml(subtitleText)}</text>
  <g transform="translate(0, 46)">
  ${edgesMarkup}
  ${nodesMarkup}
  </g>
</svg>`;
}
