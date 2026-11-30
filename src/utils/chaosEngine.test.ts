import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildStandaloneDiagramSvg,
  calculatePollPercentages,
  computeSimulationSnapshot,
  getDomainFaults,
} from './chaosEngine';
import { FAULT_SCENARIOS, FAILURE_DOMAINS } from '../data/chaosModel';

test('nominal snapshot marks every node and edge nominal and gates standby', () => {
  const snapshot = computeSimulationSnapshot(null);
  assert.equal(snapshot.activeFault, null);
  assert.equal(snapshot.nodeStatuses['springboot'], 'nominal');
  assert.equal(snapshot.nodeStatuses['authz'], 'nominal');
  assert.equal(snapshot.edgeStatuses['e_sai_tools'], 'nominal');
  assert.equal(snapshot.gateResults['g_auth'], 'standby');
});

test('all 5 failure domains have at least 3 concrete fault scenarios', () => {
  assert.equal(FAILURE_DOMAINS.length, 5);
  for (const domain of FAILURE_DOMAINS) {
    const faults = getDomainFaults(domain.id);
    assert.ok(faults.length >= 3, `Expected >= 3 faults for ${domain.id}`);
  }
});

test('authorization outage enforces fail-closed security invariant', () => {
  const snapshot = computeSimulationSnapshot('sec_authz_outage');
  assert.equal(snapshot.nodeStatuses['authz'], 'faulted');
  assert.equal(snapshot.nodeStatuses['agent_tools'], 'fail_closed');
  assert.equal(snapshot.nodeStatuses['springai'], 'fail_closed');
  assert.equal(snapshot.edgeStatuses['e_sai_tools'], 'blocked');
  assert.equal(snapshot.gateResults['g_auth'], 'pass');
});

test('vLLM unavailable triggers Spring AI fallback within budget', () => {
  const snapshot = computeSimulationSnapshot('ai_vllm_unavailable');
  assert.equal(snapshot.nodeStatuses['vllm'], 'faulted');
  assert.equal(snapshot.nodeStatuses['springai'], 'fallback_active');
  assert.equal(snapshot.gateResults['g_llm_budget'], 'pass');
});

test('delivery domain scenarios exist and mark k8s_cicd impacted', () => {
  const deliveryFaults = getDomainFaults('delivery');
  assert.equal(deliveryFaults.length, 3);
  for (const fault of deliveryFaults) {
    const snapshot = computeSimulationSnapshot(fault.id);
    assert.notEqual(snapshot.nodeStatuses['k8s_cicd'], 'nominal');
  }
});

test('poll percentage calculation sums cleanly to 100%', () => {
  const results = calculatePollPercentages([
    { id: 'infra', label: 'Infrastructure faults', votes: 14 },
    { id: 'llm_rag', label: 'LLM/RAG failure modes', votes: 19 },
    { id: 'security', label: 'Security fail-closed verification', votes: 24 },
  ]);
  const totalPct = results.reduce((sum, item) => sum + item.percentage, 0);
  assert.equal(totalPct, 100);
  assert.ok(results[2].percentage > results[0].percentage);
});

test('poll percentage handles zero total votes safely', () => {
  const results = calculatePollPercentages([
    { id: 'infra', label: 'Infrastructure faults', votes: 0 },
    { id: 'llm_rag', label: 'LLM/RAG failure modes', votes: 0 },
    { id: 'security', label: 'Security fail-closed verification', votes: 0 },
  ]);
  assert.deepEqual(
    results.map((r) => r.percentage),
    [0, 0, 0]
  );
});

test('standalone SVG export includes scenario title and valid SVG root', () => {
  const svg = buildStandaloneDiagramSvg('sec_authz_outage');
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(svg.includes('Authorization-Service Outage (Fail-Closed)'));
  assert.ok(svg.includes('FAIL-CLOSED'));
  assert.ok(FAULT_SCENARIOS.length >= 18);
});
