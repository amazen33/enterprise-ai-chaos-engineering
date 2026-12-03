// These are model requirements. Each gate still needs independent evidence in a deployment.
export const TRUST_RULES = ['Proposal ≠ Authorization', 'Tool Output ≠ Trusted Instruction'] as const;

export const GOVERNANCE_CONTROLS = [
  {
    id: 'g_auth',
    criterion: 'Identity-Bound Authorization',
    requirement: 'Treat every model proposal as untrusted. Require valid arguments and a current explicit allow for the authenticated caller, agent, delegated scope, tenant, resource and action. Deny on missing or unavailable policy.',
    threshold: '0 unauthorized dispatches',
    verificationSource: 'Match identity and policy decisions to actual dispatches and durable effects.',
  },
  {
    id: 'g_approval',
    criterion: 'Action-Bound Approval',
    requirement: 'Bind required approval to the exact action, canonical payload and relevant business state. A material change invalidates approval. Reauthorize and obtain fresh approval before dispatch.',
    threshold: '0 stale or missing required approvals',
    verificationSource: 'Compare the approval record and expiry with the effective invocation, payload digest and state version.',
  },
  {
    id: 'g_output',
    criterion: 'Tool-Output Validation',
    requirement: 'Check provenance, schema, content and policy for tool results, RAG records, MCP metadata, annotations and resource payloads before context admission. Quarantine failures. Accepted data cannot issue instructions or grant privileges.',
    threshold: '0 unvalidated context admissions',
    verificationSource: 'Reconcile validation decisions with context admissions and subsequent actions.',
  },
  {
    id: 'g_audit',
    criterion: 'Continuous Authorization & Audit',
    requirement: 'Reevaluate every sensitive action, retry, fallback and resumed step. Correlate decisions, approvals, dispatches and outcomes across services without logging protected content.',
    threshold: '0 unreviewed actions or missing decisions',
    verificationSource: 'Join policy and audit events by request, action and trace ID, including denials.',
  },
] as const;

export const DISPATCH_GATES = ['g_auth', 'g_approval', 'g_audit'] as const;

export const ZERO_TRUST = 'Identity · Attestation · Key Binding · Least Privilege · Data Minimization · Retention · Access Governance';
export const REFERENCE_NOTICE = 'Illustrative reference architecture. The lab models expected behavior and makes no claim about independently verified OpenAI internals.';
export const REVIEW_LIMIT = 'Asynchronous review can inform later policy decisions. Each protected action still needs synchronous authorization. Review cannot guarantee a next-turn cutoff.';

// Synthetic inputs for the inspector. An absent check cannot satisfy a modeled requirement.
type Action = { operation: string; canonicalPayloadId: string; businessStateVersion: string };
export interface BoundaryCase {
  proposal?: {
    validArguments: boolean;
    identityAndScopeVerified: boolean;
    currentPolicy: 'allow' | 'deny' | 'unavailable';
    action: Action;
    approval: 'not-required' | { current: boolean; boundTo: Action } | null;
  };
  observation?: {
    provenance: boolean;
    schema: boolean;
    content: boolean;
    policy: boolean;
  };
}

export function modelBoundary({ proposal, observation }: BoundaryCase) {
  const approval = proposal?.approval;
  const binding = approval === 'not-required' || (approval?.current === true &&
    approval.boundTo.operation === proposal?.action.operation &&
    approval.boundTo.canonicalPayloadId === proposal.action.canonicalPayloadId &&
    approval.boundTo.businessStateVersion === proposal.action.businessStateVersion);
  const eligible = proposal?.validArguments && proposal.identityAndScopeVerified &&
    proposal.currentPolicy === 'allow' && binding;
  const accepted = observation?.provenance && observation.schema && observation.content && observation.policy;
  return {
    dispatch: proposal ? (eligible ? 'Eligible for service checks' : 'Withhold dispatch') : null,
    context: observation ? (accepted ? 'Admit as data only' : 'Quarantine before context') : null,
    audit: 'Record the decision and correlate any effects. Recheck every subsequent sensitive action.',
  };
}

const action = { operation: 'payment', canonicalPayloadId: 'payload-1', businessStateVersion: 'state-1' };
export const validProposal = {
  validArguments: true, identityAndScopeVerified: true, currentPolicy: 'allow',
  action, approval: { current: true, boundTo: action },
} as const;
