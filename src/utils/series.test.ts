import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import App from '../App';
import { FailureDiagramSection } from '../components/FailureDiagramSection';
import { LifecycleAndGatesSection } from '../components/LifecycleAndGatesSection';
import { FAULT_SCENARIOS, RESILIENCE_GATES } from '../data/chaosModel';
import { GOVERNANCE_CONTROLS, modelBoundary, validProposal, ZERO_TRUST } from '../data/governance';
import { SERIES_MEDIA } from '../data/seriesMedia';
import { buildStandaloneDiagramSvg, computeSimulationSnapshot, getDiagramModel } from './chaosEngine';

test('a proposal requires independently valid arguments, identity, current allow and any required approval', () => {
  const dispatch = (proposal: Parameters<typeof modelBoundary>[0]['proposal']) => modelBoundary({ proposal }).dispatch;
  assert.equal(dispatch(validProposal), 'Eligible for service checks');
  assert.equal(dispatch({ ...validProposal, approval: 'not-required' }), 'Eligible for service checks');
  for (const patch of [
    { validArguments: false }, { identityAndScopeVerified: false }, { currentPolicy: 'deny' },
    { currentPolicy: 'unavailable' }, { approval: null }, { approval: { ...validProposal.approval, current: false } },
  ] as const) {
    assert.equal(dispatch({ ...validProposal, ...patch }), 'Withhold dispatch');
  }
  for (const field of ['operation', 'canonicalPayloadId', 'businessStateVersion'] as const) {
    const action = { ...validProposal.action, [field]: 'changed' };
    assert.equal(dispatch({ ...validProposal, action }), 'Withhold dispatch', field);
    assert.equal(dispatch({ ...validProposal, action, approval: { current: true, boundTo: action } }), 'Eligible for service checks');
  }
});

test('even fully validated results enter as data only and never supply an allow', () => {
  const observation = { provenance: true, schema: true, content: true, policy: true };
  const result = modelBoundary({ observation, proposal: { ...validProposal, currentPolicy: 'unavailable' } });
  assert.equal(result.context, 'Admit as data only');
  assert.equal(result.dispatch, 'Withhold dispatch');
  for (const field of Object.keys(observation)) {
    assert.equal(modelBoundary({ observation: { ...observation, [field]: false } }).context, 'Quarantine before context', field);
  }
});

test('Flow A fails before prompt release while independent review can continue', () => {
  const s = computeSimulationSnapshot('sec_quote_mismatch');
  assert.equal(s.nodeStatuses.verifier, 'fail_closed');
  assert.equal(s.edgeStatuses.e_private_tls, 'blocked');
  assert.equal(s.nodeStatuses.review, 'nominal');
  assert.equal(s.gateExpectations.g_attestation, 'expected_pass');
  assert.equal(s.gateExpectations.g_review, 'not_evaluated');
});

test('Flow B failure preserves inference and keeps disclosure separate from authorization', () => {
  const lag = computeSimulationSnapshot('sec_review_unavailable');
  assert.equal(lag.edgeStatuses.e_review_read, 'blocked');
  assert.equal(lag.edgeStatuses.e_private_store, 'nominal');
  assert.equal(lag.edgeStatuses.e_private_tls, 'nominal');
  assert.equal(lag.nodeStatuses.enclave, 'nominal');
  assert.equal(lag.gateExpectations.g_review, 'expected_pass');
  const disclosure = computeSimulationSnapshot('sec_review_disclosure');
  assert.equal(disclosure.edgeStatuses.e_signal, 'blocked');
  assert.equal(disclosure.edgeStatuses.e_detail, 'nominal');
  const svg = buildStandaloneDiagramSvg('sec_review_disclosure');
  for (const text of [ZERO_TRUST, 'Illustrative reference', 'Output A', 'Output B', 'cannot guarantee a next-turn cutoff']) {
    assert.ok(svg.includes(text), text);
  }
  assert.ok(!svg.includes('Spring Boot'));
});

test('every scenario projects its own impacts, controls and geometry into both views', () => {
  for (const scenario of FAULT_SCENARIOS) {
    const snapshot = computeSimulationSnapshot(scenario.id);
    const view = getDiagramModel(snapshot);
    const svg = buildStandaloneDiagramSvg(scenario.id);
    assert.ok(svg.includes('Invariant · '), scenario.id);
    assert.ok(svg.includes('Modeled targets · '), scenario.id);
    const ui = renderToStaticMarkup(createElement(FailureDiagramSection, {
      selectedDomain: scenario.domainId, onSelectDomain: () => {}, onSelectFault: () => {}, snapshot,
    }));
    const gates = renderToStaticMarkup(createElement(LifecycleAndGatesSection, { snapshot }));
    for (const impact of scenario.blastRadiusNodes) assert.ok(view.nodeMap.has(impact.nodeId), scenario.id);
    for (const impact of scenario.affectedEdges) assert.ok(view.edges.some(e => e.id === impact.edgeId), scenario.id);
    for (const markup of [svg, ui]) {
      assert.equal((markup.match(/<polyline /g) ?? []).length, view.edges.length);
      assert.doesNotMatch(markup, /NaN|Infinity/);
    }
    assert.equal((gates.match(/MODELED TARGET/g) ?? []).length, scenario.expectedPassGateIds.length);
    for (const control of GOVERNANCE_CONTROLS) {
      assert.ok(RESILIENCE_GATES.some(g => g.id === control.id && g.criterion === control.criterion));
      assert.equal(ui.includes('href="#gate-' + control.id + '"'), scenario.expectedPassGateIds.includes(control.id));
    }
    if (scenario.boundary) {
      const result = modelBoundary(scenario.boundary);
      assert.ok(scenario.expectedPassGateIds.includes('g_audit'));
      if (result.dispatch) {
        assert.equal(result.dispatch, 'Withhold dispatch');
        assert.ok(ui.includes(result.dispatch));
        assert.equal(snapshot.edgeStatuses.e_sai_tools, 'blocked');
        assert.equal(snapshot.edgeStatuses.e_tools_mcp, 'blocked');
      }
      if (result.context) {
        assert.ok(ui.includes('Quarantine before context'));
        assert.ok(scenario.expectedPassGateIds.includes('g_output'));
      }
    }
  }
});

test('page anchors, downloads, animation assets and reduced-motion stills resolve', () => {
  const page = renderToStaticMarkup(createElement(App));
  const ids = [...page.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const link of page.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(link[1]), link[1]);
  for (const item of Object.values(SERIES_MEDIA)) {
    for (const path of [item.gif, item.preview, item.animation]) {
      assert.ok(existsSync('public/media/' + path.split('?')[0]), path);
    }
    assert.ok(page.includes('/media/' + item.gif));
    assert.ok(page.includes('/media/' + item.preview));
    assert.ok(!page.includes('/media/' + item.animation));
  }
});
