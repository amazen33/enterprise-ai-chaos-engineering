import {
  ARCHITECTURE_EDGES,
  ARCHITECTURE_NODES,
  ARCHITECTURE_PLANES,
  FAULT_SCENARIOS,
  RESILIENCE_GATES,
  type ArchNode,
  type DomainId,
  type EdgeStatus,
  type FaultScenario,
  type GateId,
  type NodeStatus,
} from '../data/chaosModel';

export type GateExpectation = 'expected_pass' | 'not_evaluated';

export interface SimulationSnapshot {
  selectedScenario: FaultScenario | null;
  unknownScenario: boolean;
  nodeStatuses: Record<string, NodeStatus>;
  edgeStatuses: Record<string, EdgeStatus>;
  gateExpectations: Record<GateId, GateExpectation>;
}

export function getDomainFaults(domainId: DomainId): FaultScenario[] {
  return FAULT_SCENARIOS.filter((fault) => fault.domainId === domainId);
}

// The catalog describes direct and downstream impacts explicitly. This function
// projects those annotations onto the reference topology without running an experiment.
export function computeSimulationSnapshot(scenarioId: string | null): SimulationSnapshot {
  const selectedScenario = FAULT_SCENARIOS.find((scenario) => scenario.id === scenarioId) ?? null;
  const nodeStatuses = Object.fromEntries<NodeStatus>(
    ARCHITECTURE_NODES.map((node) => [node.id, 'nominal'])
  );
  const edgeStatuses = Object.fromEntries<EdgeStatus>(
    ARCHITECTURE_EDGES.map((edge) => [edge.id, 'nominal'])
  );

  for (const impact of selectedScenario?.blastRadiusNodes ?? []) {
    nodeStatuses[impact.nodeId] = impact.status;
  }
  for (const impact of selectedScenario?.affectedEdges ?? []) {
    edgeStatuses[impact.edgeId] = impact.status;
  }

  const gateExpectations = Object.fromEntries<GateExpectation>(
    RESILIENCE_GATES.map(({ id }) => [
      id,
      selectedScenario?.expectedPassGateIds.includes(id) ? 'expected_pass' : 'not_evaluated',
    ])
  ) as Record<GateId, GateExpectation>;

  return {
    selectedScenario,
    unknownScenario: scenarioId !== null && selectedScenario === null,
    nodeStatuses,
    edgeStatuses,
    gateExpectations,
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

export const DIAGRAM_WIDTH = 1160;
export const DIAGRAM_HEIGHT = 612;

export const NODE_STYLE_BY_STATUS: Record<
  NodeStatus,
  { fill: string; stroke: string; labelColor: string; stateText: string; badgeFill: string }
> = {
  nominal: { fill: '#111827', stroke: '#334155', labelColor: '#F8FAFC', stateText: 'NOMINAL', badgeFill: '#94A3B8' },
  faulted: { fill: '#450A0A', stroke: '#EF4444', labelColor: '#FEF2F2', stateText: 'FAULTED', badgeFill: '#F87171' },
  degraded: { fill: '#451A03', stroke: '#F59E0B', labelColor: '#FFFBEB', stateText: 'DEGRADED', badgeFill: '#FBBF24' },
  fallback_active: { fill: '#052E16', stroke: '#22C55E', labelColor: '#F0FDF4', stateText: 'FALLBACK ACTIVE', badgeFill: '#4ADE80' },
  fail_closed: { fill: '#172554', stroke: '#3B82F6', labelColor: '#EFF6FF', stateText: 'FAIL-CLOSED DENY', badgeFill: '#60A5FA' },
};

export const EDGE_STYLE_BY_STATUS: Record<
  EdgeStatus,
  { stroke: string; width: number; dash?: string }
> = {
  nominal: { stroke: '#64748B', width: 1.5 },
  disrupted: { stroke: '#EF4444', width: 2.5, dash: '6 4' },
  rerouted: { stroke: '#F59E0B', width: 2.5 },
  blocked: { stroke: '#60A5FA', width: 2.5, dash: '3 4' },
};

export function getEdgeCoordinates(from: ArchNode, to: ArchNode) {
  const fromX = from.x + from.w / 2;
  const fromY = from.y + from.h / 2;
  const toX = to.x + to.w / 2;
  const toY = to.y + to.h / 2;
  const dx = toX - fromX;
  const dy = toY - fromY;
  const fromScale = 1 / Math.max(Math.abs(dx) / (from.w / 2), Math.abs(dy) / (from.h / 2));
  const toScale = 1 / Math.max(Math.abs(dx) / (to.w / 2), Math.abs(dy) / (to.h / 2));

  return {
    x1: fromX + dx * fromScale,
    y1: fromY + dy * fromScale,
    x2: toX - dx * toScale,
    y2: toY - dy * toScale,
  };
}

export function buildStandaloneDiagramSvg(scenarioId: string | null): string {
  const snapshot = computeSimulationSnapshot(scenarioId);
  const titleText = snapshot.selectedScenario
    ? `Selected Failure Scenario: ${snapshot.selectedScenario.title}`
    : 'Enterprise AI Architecture: Nominal Model State';
  const subtitleText = snapshot.unknownScenario
    ? 'Simulation only. Unknown scenario ID, so no modeled fault is shown.'
    : 'Simulation only. Diagram shows modeled dependencies and scenario effects.';
  const nodeMap = new Map(ARCHITECTURE_NODES.map((node) => [node.id, node]));

  const markers = Object.entries(EDGE_STYLE_BY_STATUS).map(([status, { stroke }]) =>
    `<marker id="arrow-${status}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="${stroke}" /></marker>`
  ).join('\n    ');

  const planes = ARCHITECTURE_PLANES.map(({ label, x, y, w, h }) => `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#0F172A" stroke="#1E293B" />
    <text x="${x + 12}" y="${y + 18}" fill="#94A3B8" font-family="monospace" font-size="10" font-weight="600">${escapeXml(label)}</text>
  </g>`).join('\n  ');

  const edges = ARCHITECTURE_EDGES.map((edge) => {
    const from = nodeMap.get(edge.from);
    const to = nodeMap.get(edge.to);
    if (!from || !to) return '';

    const { x1, y1, x2, y2 } = getEdgeCoordinates(from, to);
    const status = snapshot.edgeStatuses[edge.id];
    const { stroke, width, dash } = EDGE_STYLE_BY_STATUS[status];
    const dashArray = dash ? ` stroke-dasharray="${dash}"` : '';
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}"${dashArray} marker-end="url(#arrow-${status})"><title>${escapeXml(edge.label)} (${status})</title></line>`;
  }).join('\n  ');

  const nodes = ARCHITECTURE_NODES.map((node) => {
    const palette = NODE_STYLE_BY_STATUS[snapshot.nodeStatuses[node.id]];
    return `<g>
    <rect x="${node.x}" y="${node.y}" width="${node.w}" height="${node.h}" rx="8" fill="${palette.fill}" stroke="${palette.stroke}" stroke-width="1.5" />
    <text x="${node.x + 12}" y="${node.y + 24}" fill="${palette.labelColor}" font-family="system-ui, sans-serif" font-size="12" font-weight="600">${escapeXml(node.label)}</text>
    <text x="${node.x + 12}" y="${node.y + 42}" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="10.5">${escapeXml(node.sublabel)}</text>
    <text x="${node.x + 12}" y="${node.y + node.h - 10}" fill="${palette.badgeFill}" font-family="monospace" font-size="9.5" font-weight="600">${palette.stateText}</text>
  </g>`;
  }).join('\n  ');

  const height = DIAGRAM_HEIGHT + 60;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${DIAGRAM_WIDTH} ${height}" width="${DIAGRAM_WIDTH}" height="${height}" role="img" aria-labelledby="diagram-title diagram-description">
  <title id="diagram-title">${escapeXml(titleText)}</title>
  <desc id="diagram-description">${escapeXml(subtitleText)}</desc>
  <defs>
    ${markers}
  </defs>
  <rect width="${DIAGRAM_WIDTH}" height="${height}" fill="#0B1120" />
  <text x="36" y="30" fill="#F8FAFC" font-family="system-ui, sans-serif" font-size="17" font-weight="700">${escapeXml(titleText)}</text>
  <text x="36" y="50" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="12">${escapeXml(subtitleText)}</text>
  <g transform="translate(0, 60)">
  ${planes}
  ${edges}
  ${nodes}
  </g>
</svg>`;
}
