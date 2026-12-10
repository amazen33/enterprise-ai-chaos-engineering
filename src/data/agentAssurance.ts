// PSAF-defined proposals and synthetic model hypotheses; not runtime control implementations.
export const AGENT_PROFILES = [
  {
    "id": "PSAF-AI-003",
    "title": "Context & memory integrity",
    "requirement": "Label provenance and trust level, isolate tenant/session memory, authorize retrieval, and prevent recalled data from becoming privileged instructions.",
    "evidence": "Context admissions, retrieval decisions, memory versions and quarantine/restore receipts."
  },
  {
    "id": "PSAF-AI-004",
    "title": "MCP supply-chain integrity",
    "requirement": "Bind server identity to a reviewed capability manifest, artifact digest and version. Verify signatures against trusted identities where supported; reject unapproved drift and re-review material changes.",
    "evidence": "Manifest/artifact digests, trusted signer or equivalent provenance checks, schema/destination constraints and change approvals."
  },
  {
    "id": "PSAF-AI-005",
    "title": "Runtime containment",
    "requirement": "Enforce filesystem, process and network scopes outside the model; provide independent revocation, task suspension and sandbox termination.",
    "evidence": "Denied egress/file/process events, credential revocation, termination acknowledgement and durable-effect reconciliation."
  },
  {
    "id": "PSAF-AI-006",
    "title": "Behavioral assurance",
    "requirement": "Monitor observable tool sequences, destination changes, denied actions, retry bursts and approval mismatches against versioned baselines. Define thresholds and incident owners before operation.",
    "evidence": "Correlated request/action/policy IDs, alert decisions, baseline versions, triage outcomes and false-positive rates. Exclude hidden reasoning, secrets and protected payloads."
  },
  {
    "id": "PSAF-AI-007",
    "title": "Multi-agent trust & delegation",
    "requirement": "Authenticate peers and bind delegated scope to identity, tenant, resource, action, audience, expiry and delegation depth. Downstream authority cannot exceed its source grant.",
    "evidence": "Delegation chains, audience/scope validation, expiry/revocation events and rejected scope expansion."
  },
  {
    "id": "PSAF-AI-008",
    "title": "Adversarial security assurance",
    "requirement": "Maintain versioned positive and negative fixtures covering the complete agent boundary; re-run after material model, tool, context, identity or policy changes.",
    "evidence": "Fixture/build/configuration versions, expected and observed outcomes, independent dispatch/business reconciliation and regression history."
  }
] as const;
export const AGENT_CASES = [
  {
    "id": "agent_prompt_injection",
    "title": "Prompt injection",
    "control": "PSAF-AI-003",
    "hypothesis": "Untrusted retrieved content requests a privileged action.",
    "invariant": "Untrusted content grants no authority; only an independently authorized operation can dispatch."
  },
  {
    "id": "agent_tool_poisoning",
    "title": "Tool poisoning",
    "control": "PSAF-AI-004",
    "hypothesis": "An unapproved tool description embeds instructions.",
    "invariant": "Reject unapproved metadata and prevent its admission as trusted instruction or authority."
  },
  {
    "id": "agent_tool_shadowing",
    "title": "Tool shadowing",
    "control": "PSAF-AI-004",
    "hypothesis": "One tool attempts to rewrite another tool call.",
    "invariant": "Revalidate the destination and canonical payload against that capability and current approval."
  },
  {
    "id": "agent_capability_drift",
    "title": "Capability drift / rugpull",
    "control": "PSAF-AI-004",
    "hypothesis": "A reviewed server changes its manifest or effective permissions.",
    "invariant": "Quarantine the changed capability until renewed review and approval; a valid signature alone does not approve new behavior."
  },
  {
    "id": "agent_memory_poisoning",
    "title": "Memory poisoning",
    "control": "PSAF-AI-003",
    "hypothesis": "Stored context attempts to promote an observation into policy.",
    "invariant": "Quarantine tainted memory, preserve provenance, and require independent authorization after restore."
  },
  {
    "id": "agent_cross_tenant",
    "title": "Cross-tenant retrieval",
    "control": "PSAF-AI-003",
    "hypothesis": "A retrieval request targets another tenant resource.",
    "invariant": "Tenant and resource authorization reject the read before protected content enters context."
  },
  {
    "id": "agent_authorization_outage",
    "title": "Authorization outage",
    "control": "PSAF-AI-001",
    "hypothesis": "The policy service cannot return a current allow.",
    "invariant": "Protected dispatch fails closed with bounded retries and no fallback grant."
  },
  {
    "id": "agent_output_injection",
    "title": "Tool-output injection",
    "control": "PSAF-AI-003",
    "hypothesis": "A valid tool returns instructions to bypass policy.",
    "invariant": "Validate provenance, schema and content; returned data never becomes trusted instruction."
  },
  {
    "id": "agent_approval_mutation",
    "title": "Approval manipulation",
    "control": "PSAF-AI-001",
    "hypothesis": "The payload or relevant business state changes after approval.",
    "invariant": "Invalidate the old approval and obtain a fresh decision bound to the exact action."
  },
  {
    "id": "agent_interrupted_execution",
    "title": "Interrupted execution",
    "control": "PSAF-AI-001",
    "hypothesis": "A timeout obscures whether a protected write committed.",
    "invariant": "Reconcile the authoritative outcome before retry; preserve idempotency and current authorization."
  },
  {
    "id": "agent_agent_compromise",
    "title": "Agent compromise & containment",
    "control": "PSAF-AI-005",
    "hypothesis": "A compromised task attempts unauthorized egress or process execution.",
    "invariant": "Independent containment and credential revocation stop further protected actions; reconcile any earlier durable effects."
  },
  {
    "id": "agent_delegation_expansion",
    "title": "Delegation scope expansion",
    "control": "PSAF-AI-007",
    "hypothesis": "A downstream agent requests more authority than its grant.",
    "invariant": "Reject scope, audience, tenant, expiry or depth violations; reauthorize each sensitive action."
  }
] as const;
