import { GOVERNANCE_CONTROLS, REFERENCE_NOTICE, REVIEW_LIMIT, TRUST_RULES, ZERO_TRUST } from '../data/governance';
import { PRIVATE_FRAMES } from '../data/privateFlows';
import {
  ARCHITECTURE_EDGES,
  ARCHITECTURE_NODES,
  ARCHITECTURE_PLANES,
  FAULT_SCENARIOS,
  RESILIENCE_GATES,
  type ArchNode,
  type ArchEdge,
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

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const DIAGRAM_WIDTH = 1160;

// Leave space for the two rollout paths into the application plane.
export function frameLabelX(frame: { id: string; x: number }) {
  return frame.id === 'control' ? 360 : frame.x + 12;
}

export function getDiagramModel(snapshot: SimulationSnapshot) {
  const target = ARCHITECTURE_NODES.find(node => node.id === snapshot.selectedScenario?.targetNodeId);
  const privateView = PRIVATE_FRAMES.some(frame => frame.id === target?.plane);
  const frames = privateView ? PRIVATE_FRAMES : ARCHITECTURE_PLANES;
  const nodes = ARCHITECTURE_NODES.filter(node => frames.some(frame => frame.id === node.plane));
  const nodeMap = new Map(nodes.map(node => [node.id, node]));
  const edges = ARCHITECTURE_EDGES.filter(edge => nodeMap.has(edge.from) && nodeMap.has(edge.to));
  const notes: [number, number, string][] = privateView ? [
    [44, 193, 'Verify the quote and endpoint key before sending any protected prompt.'],
    [980, 193, 'Async encrypted write'],
    [44, 404, 'Independent review key release and disclosure policy'],
    [44, 429, 'Track review lag separately from private inference.'],
    [36, 502, 'ZERO TRUST   /   ' + ZERO_TRUST],
    [36, 528, REVIEW_LIMIT],
    [36, 554, REFERENCE_NOTICE],
  ] : [
    [36, 631, 'ENTERPRISE GOVERNANCE   /   Across inference, harness, interoperability and enterprise services'],
    [36, 655, GOVERNANCE_CONTROLS.map(control => control.criterion).join('     ·     ')],
    [36, 679, TRUST_RULES.join('     /     ')],
  ];
  return { privateView, frames, nodes, edges, nodeMap, notes, height: privateView ? 578 : 700 };
}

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

function center(node: ArchNode): [number, number] {
  return [node.x + node.w / 2, node.y + node.h / 2];
}

function border(node: ArchNode, [x, y]: [number, number]): [number, number] {
  const [cx, cy] = center(node);
  const dx = x - cx, dy = y - cy;
  const scale = 1 / Math.max(Math.abs(dx) / (node.w / 2), Math.abs(dy) / (node.h / 2));
  return [cx + dx * scale, cy + dy * scale];
}

// The UI and SVG export share the same clipped endpoints and optional bends.
export function edgePoints(edge: ArchEdge, from: ArchNode, to: ArchNode): string {
  const via = edge.via ?? [];
  const start = border(from, via[0] ?? center(to));
  const end = border(to, via.at(-1) ?? center(from));
  return [start, ...via, end].map(pair => pair.join(',')).join(' ');
}

export function buildStandaloneDiagramSvg(scenarioId: string | null): string {
  const snapshot = computeSimulationSnapshot(scenarioId);
  const titleText = snapshot.selectedScenario
    ? `Selected Failure Scenario: ${snapshot.selectedScenario.title}`
    : 'Enterprise AI Architecture: Nominal Model State';
  const subtitleText = snapshot.unknownScenario
    ? 'Simulation only. Unknown scenario ID, so no modeled fault is shown.'
    : 'Simulation only. Dependencies and expected effects are modeled. No runtime measurements.';
  const diagram = getDiagramModel(snapshot);
  const { nodeMap } = diagram;

  const markers = Object.entries(EDGE_STYLE_BY_STATUS).map(([status, { stroke }]) =>
    `<marker id="arrow-${status}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="${stroke}" /></marker>`
  ).join('\n    ');

  const planes = diagram.frames.map(({ id, label, x, y, w, h }) => `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#0F172A" stroke="#1E293B" />
    <text x="${frameLabelX({ id, x })}" y="${y + 18}" fill="#94A3B8" font-family="monospace" font-size="10" font-weight="600">${escapeXml(label)}</text>
  </g>`).join('\n  ');

  const edges = diagram.edges.map((edge) => {
    const from = nodeMap.get(edge.from);
    const to = nodeMap.get(edge.to);
    if (!from || !to) return '';


    const status = snapshot.edgeStatuses[edge.id];
    const { stroke, width, dash } = EDGE_STYLE_BY_STATUS[status];
    const dashArray = dash ? ` stroke-dasharray="${dash}"` : '';
    const start = edge.bothWays ? ` marker-start="url(#arrow-${status})"` : '';
    return `<polyline points="${edgePoints(edge, from, to)}" fill="none"${start} stroke="${stroke}" stroke-width="${width}"${dashArray} marker-end="url(#arrow-${status})"><title>${escapeXml(edge.label)} (${status})</title></polyline>`;
  }).join('\n  ');

  const nodes = diagram.nodes.map((node) => {
    const palette = NODE_STYLE_BY_STATUS[snapshot.nodeStatuses[node.id]];
    return `<g>
    <rect x="${node.x}" y="${node.y}" width="${node.w}" height="${node.h}" rx="8" fill="${palette.fill}" stroke="${palette.stroke}" stroke-width="1.5" />
    <text x="${node.x + 12}" y="${node.y + 24}" fill="${palette.labelColor}" font-family="system-ui, sans-serif" font-size="12" font-weight="600">${escapeXml(node.label)}</text>
    <text x="${node.x + 12}" y="${node.y + 42}" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="10.5">${escapeXml(node.sublabel)}</text>
    <text x="${node.x + 12}" y="${node.y + node.h - 10}" fill="${palette.badgeFill}" font-family="monospace" font-size="9.5" font-weight="600">${palette.stateText}</text>
  </g>`;
  }).join('\n  ');

  const notes = diagram.notes.map(([x, y, line]) =>
    `<text x="${x}" y="${y}" fill="#BAE6FD" font-family="system-ui, sans-serif" font-size="13">${escapeXml(line)}</text>`
  ).join('\n  ');
  const scenario = snapshot.selectedScenario;
  const evidence = scenario ? [
    'Invariant · ' + scenario.invariant,
    'Modeled targets · ' + RESILIENCE_GATES.filter(gate => scenario.expectedPassGateIds.includes(gate.id))
      .map(gate => gate.criterion).join(' / '),
  ].flatMap(line => line.match(/.{1,124}(?:\s+|$)/g) ?? []) : [];
  const footer = evidence.map((line, index) =>
    `<text x="36" y="${diagram.height + 15 + index * 22}" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="13">${escapeXml(line.trim())}</text>`
  ).join('\n  ');
  const height = diagram.height + 60 + evidence.length * 22 + (evidence.length ? 16 : 0);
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
  ${notes}
  ${footer}
  </g>
</svg>`;
}
