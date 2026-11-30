import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ARCHITECTURE_EDGES,
  ARCHITECTURE_NODES,
  ARCHITECTURE_PLANES,
  FAILURE_DOMAINS,
  FAULT_SCENARIOS,
  LIFECYCLE_STEPS,
  RESILIENCE_GATES,
} from '../data/chaosModel';
import {
  buildStandaloneDiagramSvg,
  calculatePollPercentages,
  computeSimulationSnapshot,
  getDomainFaults,
  getEdgeCoordinates,
  type PollOption,
} from './chaosEngine';

test('nominal view shows the complete reference topology without evaluating gates', () => {
  const snapshot = computeSimulationSnapshot(null);
  assert.equal(snapshot.selectedScenario, null);
  assert.equal(snapshot.unknownScenario, false);
  assert.equal(Object.keys(snapshot.nodeStatuses).length, ARCHITECTURE_NODES.length);
  assert.equal(Object.keys(snapshot.edgeStatuses).length, ARCHITECTURE_EDGES.length);
  assert.ok(Object.values(snapshot.nodeStatuses).every((status) => status === 'nominal'));
  assert.ok(Object.values(snapshot.edgeStatuses).every((status) => status === 'nominal'));
  assert.equal(Object.keys(snapshot.gateExpectations).length, RESILIENCE_GATES.length);
  assert.ok(Object.values(snapshot.gateExpectations).every((status) => status === 'not_evaluated'));
});

test('invalid scenario IDs produce an explicitly unknown selection with no modeled impacts', () => {
  const nominal = computeSimulationSnapshot(null);
  for (const invalid of ['', 'missing-scenario', '__proto__']) {
    assert.deepEqual(computeSimulationSnapshot(invalid), { ...nominal, unknownScenario: true });
  }
});

test('the catalog has all five domains and valid, unique references throughout', () => {
  assert.deepEqual(FAILURE_DOMAINS.map(({ id }) => id), [
    'application', 'distributed', 'ai_infra', 'security', 'delivery',
  ]);
  assert.equal(ARCHITECTURE_PLANES.length, 6);
  for (const catalog of [ARCHITECTURE_NODES, ARCHITECTURE_EDGES, ARCHITECTURE_PLANES, RESILIENCE_GATES, FAULT_SCENARIOS]) {
    assert.equal(new Set(catalog.map(({ id }) => id)).size, catalog.length);
  }

  const nodes = new Map(ARCHITECTURE_NODES.map((node) => [node.id, node]));
  const edges = new Set(ARCHITECTURE_EDGES.map(({ id }) => id));
  const gates = new Set(RESILIENCE_GATES.map(({ id }) => id));
  for (const node of nodes.values()) {
    const plane = ARCHITECTURE_PLANES.find(({ id }) => id === node.plane);
    assert.ok(plane, node.id);
    assert.ok(node.x >= plane.x && node.x + node.w <= plane.x + plane.w, node.id);
    assert.ok(node.y >= plane.y && node.y + node.h <= plane.y + plane.h, node.id);
  }
  for (const edge of ARCHITECTURE_EDGES) {
    const from = nodes.get(edge.from);
    const to = nodes.get(edge.to);
    assert.ok(from && to, edge.id);
    assert.notEqual(from, to, edge.id);
    const { x1, y1, x2, y2 } = getEdgeCoordinates(from, to);
    assert.ok([x1, y1, x2, y2].every(Number.isFinite), edge.id);
    assert.ok(Math.abs(x1 - (from.x + from.w / 2)) >= from.w / 2 - 0.001 ||
      Math.abs(y1 - (from.y + from.h / 2)) >= from.h / 2 - 0.001, edge.id);
    assert.ok(Math.abs(x2 - (to.x + to.w / 2)) >= to.w / 2 - 0.001 ||
      Math.abs(y2 - (to.y + to.h / 2)) >= to.h / 2 - 0.001, edge.id);
  }
  for (const domain of FAILURE_DOMAINS) {
    assert.ok(getDomainFaults(domain.id).length >= 3, domain.id);
  }
  for (const scenario of FAULT_SCENARIOS) {
    assert.ok(FAILURE_DOMAINS.some(({ id }) => id === scenario.domainId), scenario.id);
    assert.ok(scenario.invariant.trim().length > 0, scenario.id);
    assert.ok(scenario.blastRadiusNodes.some(({ nodeId }) => nodeId === scenario.targetNodeId), scenario.id);
    assert.ok(scenario.blastRadiusNodes.every(({ nodeId }) => nodes.has(nodeId)), scenario.id);
    assert.ok(scenario.affectedEdges.every(({ edgeId }) => edges.has(edgeId)), scenario.id);
    assert.ok(scenario.expectedPassGateIds.every((id) => gates.has(id)), scenario.id);
    assert.ok(scenario.rtoTarget || !scenario.expectedPassGateIds.includes('g_rto'), scenario.id);
  }
});

test('database connectivity loss models a cache fallback without marking Kafka affected', () => {
  const snapshot = computeSimulationSnapshot('app_db_failure');
  assert.equal(snapshot.edgeStatuses.e_sb_pg, 'disrupted');
  assert.equal(snapshot.nodeStatuses.springboot, 'degraded');
  assert.equal(snapshot.nodeStatuses.redis, 'fallback_active');
  assert.equal(snapshot.nodeStatuses.kafka, 'nominal');
  assert.match(snapshot.selectedScenario?.invariant ?? '', /fail atomically/);
});

test('broker connectivity loss affects publisher and worker, while PostgreSQL holds the outbox', () => {
  const snapshot = computeSimulationSnapshot('dist_kafka_interrupt');
  assert.equal(snapshot.edgeStatuses.e_sb_kafka, 'disrupted');
  assert.equal(snapshot.edgeStatuses.e_fa_kafka, 'disrupted');
  assert.equal(snapshot.nodeStatuses.postgres, 'fallback_active');
  assert.equal(snapshot.nodeStatuses.authz, 'nominal');
  assert.match(snapshot.selectedScenario?.expectedMechanism ?? '', /outbox rows together/);
});

test('inference loss models fallback routing with unchanged privacy and access rules', () => {
  const snapshot = computeSimulationSnapshot('ai_vllm_unavailable');
  assert.equal(snapshot.nodeStatuses.vllm, 'faulted');
  assert.equal(snapshot.nodeStatuses.springai, 'fallback_active');
  assert.equal(snapshot.edgeStatuses.e_sai_vllm, 'disrupted');
  assert.equal(snapshot.edgeStatuses.e_fa_vllm, 'disrupted');
  assert.equal(snapshot.gateExpectations.g_llm_budget, 'expected_pass');
  assert.equal(snapshot.gateExpectations.g_auth, 'not_evaluated');
  assert.match(snapshot.selectedScenario?.invariant ?? '', /identical PII redaction & RBAC/);
});

test('authorization outage models no protected dispatch or bypass', () => {
  const snapshot = computeSimulationSnapshot('sec_authz_outage');
  assert.equal(snapshot.nodeStatuses.authz, 'faulted');
  assert.equal(snapshot.nodeStatuses.agent_tools, 'fail_closed');
  assert.equal(snapshot.nodeStatuses.springai, 'fail_closed');
  assert.equal(snapshot.edgeStatuses.e_sai_authz, 'disrupted');
  assert.equal(snapshot.edgeStatuses.e_tools_authz, 'disrupted');
  assert.equal(snapshot.edgeStatuses.e_sai_tools, 'blocked');
  assert.equal(snapshot.gateExpectations.g_auth, 'expected_pass');
  assert.equal(snapshot.gateExpectations.g_idempotency, 'not_evaluated');
});

test('an explicit policy denial leaves the decision service reachable', () => {
  const snapshot = computeSimulationSnapshot('sec_unauthorized_tool');
  assert.equal(snapshot.edgeStatuses.e_tools_authz, 'nominal');
  assert.equal(snapshot.edgeStatuses.e_sai_tools, 'blocked');
  assert.equal(snapshot.gateExpectations.g_rto, 'not_evaluated');
});

test('interrupted tools require authoritative reconciliation before replay', () => {
  const snapshot = computeSimulationSnapshot('ai_interrupt_tool');
  assert.equal(snapshot.edgeStatuses.e_sai_tools, 'disrupted');
  assert.match(snapshot.selectedScenario?.expectedMechanism ?? '', /authoritative tool receipt/);
  assert.match(snapshot.selectedScenario?.invariant ?? '', /Zero duplicate/);
  assert.equal(snapshot.gateExpectations.g_idempotency, 'expected_pass');
});

test('failed canary targets the Spring Boot rollout and leaves evidence collection available', () => {
  const snapshot = computeSimulationSnapshot('del_failed_k8s_rollout');
  assert.equal(snapshot.edgeStatuses.e_k8s_sb, 'disrupted');
  assert.equal(snapshot.edgeStatuses.e_k8s_orch, 'nominal');
  assert.equal(snapshot.edgeStatuses.e_obs_telemetry, 'nominal');
  assert.match(snapshot.selectedScenario?.expectedMechanism ?? '', /configured rollout controller/);
});

test('business and security validation has its own evidence stage', () => {
  assert.deepEqual(LIFECYCLE_STEPS.map(({ step }) => step), [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(LIFECYCLE_STEPS[5].title, 'Verify Business & Security Invariants');
  assert.equal(LIFECYCLE_STEPS[5].modelCoverage, 'Requires execution');
});

function poll(votes: [number, number, number]): PollOption[] {
  const options: PollOption['id'][] = ['infra', 'llm_rag', 'security'];
  return options.map((id, index) => ({ id, label: id, votes: votes[index] }));
}

test('poll percentages allocate rounding remainder deterministically and sum to 100', () => {
  assert.deepEqual(calculatePollPercentages(poll([1, 1, 1])).map(({ percentage }) => percentage), [34, 33, 33]);
  assert.deepEqual(calculatePollPercentages(poll([14, 19, 24])).map(({ percentage }) => percentage), [25, 33, 42]);
});

test('empty and zero-vote polls never divide by zero', () => {
  assert.deepEqual(calculatePollPercentages([]), []);
  assert.deepEqual(calculatePollPercentages(poll([0, 0, 0])).map(({ percentage }) => percentage), [0, 0, 0]);
});

test('standalone SVG carries scenario context, escaped labels, planes, and consistent edge status', () => {
  const svg = buildStandaloneDiagramSvg('sec_authz_outage');
  assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.match(svg, /Authorization-Service Outage \(Fail-Closed\)/);
  assert.match(svg, /Simulation only/);
  assert.match(svg, /FAIL-CLOSED DENY/);
  assert.match(svg, /CLIENTS|Clients &amp; Consumers/);
  assert.match(svg, /TRANSACTIONS &amp; EVENTS/);
  assert.match(svg, /marker-end="url\(#arrow-blocked\)"/);
  assert.equal((svg.match(/<line /g) ?? []).length, ARCHITECTURE_EDGES.length);
  assert.match(buildStandaloneDiagramSvg(null), /Nominal Model State/);
  const invalid = buildStandaloneDiagramSvg('<unknown>');
  assert.match(invalid, /Unknown scenario ID/);
  assert.ok(!invalid.includes('<unknown>'));
});
