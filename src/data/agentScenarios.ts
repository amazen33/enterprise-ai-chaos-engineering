import type { FaultScenario } from './chaosModel';
import { AGENT_CASES } from './agentAssurance';
import { DISPATCH_GATES } from './governance';
export const agentScenarios: FaultScenario[] = AGENT_CASES.map(item => {
 const target = ['agent_tool_poisoning','agent_tool_shadowing','agent_capability_drift'].includes(item.id) ? 'mcp'
   : item.id === 'agent_cross_tenant' ? 'vectordb'
   : item.id === 'agent_authorization_outage' ? 'authz'
   : ['agent_prompt_injection','agent_memory_poisoning','agent_output_injection'].includes(item.id) ? 'springai' : 'agent_tools';
 const impacted = [...new Set([target,'agent_tools','springai'])];
 return {
 id:item.id, domainId:'security', title:item.title, targetNodeId:target,
 proposedMethod:'Synthetic adversarial fixture; modeled hypothesis only', summary:item.hypothesis,
 blastRadiusNodes:impacted.map(nodeId=>({nodeId,status:nodeId==='springai'&&target!=='springai'?'degraded':'fail_closed',reason:item.invariant})),
 affectedEdges:[{edgeId:'e_sai_tools',status:'blocked'},{edgeId:target==='vectordb'?'e_fa_vdb':target==='authz'?'e_tools_authz':'e_tools_mcp',status:'blocked'}],
 expectedMechanism:item.invariant+' Require versioned provenance, manifest/policy and identity decisions; retain correlated dispatch and durable-effect evidence. Reauthorize before resuming.',
 invariant:item.invariant, illustrativeSignals:[{metric:'Evidence status',value:'Required; no runtime measurement'}],
 rtoTarget:null, expectedServiceImpact:'Isolate the affected task or capability; independently authorized work may continue.', expectedPassGateIds:[...DISPATCH_GATES,'g_output'],
};
});
