import assert from 'node:assert/strict';
import test from 'node:test';
import { AGENT_CASES, AGENT_PROFILES } from '../data/agentAssurance';
import { computeSimulationSnapshot, buildStandaloneDiagramSvg } from './chaosEngine';

test('all adversarial hypotheses reach the topology and export with blocked dispatch, without runtime evidence',()=>{
 assert.equal(AGENT_CASES.length,12);
 assert.equal(new Set(AGENT_CASES.map(c=>c.id)).size,12);
 assert.deepEqual(AGENT_PROFILES.map(c=>c.id),['PSAF-AI-003','PSAF-AI-004','PSAF-AI-005','PSAF-AI-006','PSAF-AI-007','PSAF-AI-008']);
 for(const item of AGENT_CASES){
  const snapshot=computeSimulationSnapshot(item.id);
  assert.equal(snapshot.unknownScenario,false);
  assert.equal(snapshot.edgeStatuses.e_sai_tools,'blocked');
  assert.equal(snapshot.nodeStatuses.agent_tools,'fail_closed');
  assert.ok(buildStandaloneDiagramSvg(item.id).includes(item.title.replaceAll('&','&amp;')));
  assert.ok(snapshot.selectedScenario?.illustrativeSignals.some(s=>s.value.includes('no runtime measurement')));
 }
 assert.equal(computeSimulationSnapshot('agent_cross_tenant').selectedScenario?.targetNodeId,'vectordb');
 assert.equal(computeSimulationSnapshot('agent_capability_drift').selectedScenario?.targetNodeId,'mcp');
});
