import { DISPATCH_GATES, GOVERNANCE_CONTROLS, validProposal, type BoundaryCase } from './governance';
import { PRIVATE_EDGES, PRIVATE_FRAMES, PRIVATE_NODES } from './privateFlows';
import { agentScenarios } from './agentScenarios';
import { seriesScenarios } from './seriesScenarios';

export type DomainId =
  | 'application'
  | 'distributed'
  | 'ai_infra'
  | 'security'
  | 'delivery';

export type NodeStatus =
  | 'nominal'
  | 'faulted'
  | 'degraded'
  | 'fallback_active'
  | 'fail_closed';

export type EdgeStatus = 'nominal' | 'disrupted' | 'rerouted' | 'blocked';
export type ArchitecturePlane = 'edge' | 'application' | 'security' | 'ai_data' | 'transactional' | 'control' | typeof PRIVATE_FRAMES[number]['id'];
export type GateId = 'g_slo' | 'g_idempotency' | typeof GOVERNANCE_CONTROLS[number]['id'] | 'g_attestation' | 'g_review' | 'g_rto' | 'g_errors' | 'g_llm_budget';

export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  plane: ArchitecturePlane;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ArchEdge {
  id: string;
  from: string;
  to: string;
  bothWays?: boolean;
  via?: [number, number][];
  label: string;
}

export interface FaultScenario {
  id: string;
  domainId: DomainId;
  title: string;
  proposedMethod: string;
  targetNodeId: string;
  summary: string;
  blastRadiusNodes: { nodeId: string; status: NodeStatus; reason: string }[];
  affectedEdges: { edgeId: string; status: EdgeStatus }[];
  expectedMechanism: string;
  invariant: string;
  illustrativeSignals: {
    metric: string;
    value: string;
  }[];
  rtoTarget: string | null;
  expectedServiceImpact: string;
  expectedPassGateIds: GateId[];
  boundary?: BoundaryCase;
}

export interface FailureDomain {
  id: DomainId;
  index: string;
  name: string;
  shortName: string;
  objective: string;
}

export interface LifecycleStep {
  step: number;
  title: string;
  detail: string;
  artifact: string;
  modelCoverage: 'Modeled hypothesis' | 'Requires execution';
}

export interface ResilienceGate {
  id: GateId;
  criterion: string;
  threshold: string;
  verificationSource: string;
}

export interface ToolingItem {
  name: string;
  license: string;
  role: string;
  layer: string;
}

export const ARCHITECTURE_PLANES = [
  { id: 'edge', label: '01 · EDGE & INGRESS', x: 24, y: 24, w: 180, h: 406 },
  { id: 'application', label: '02 · ENTERPRISE SERVICES & AI HOST', x: 228, y: 24, w: 298, h: 406 },
  { id: 'security', label: '03 · POLICY & TOOL ENFORCEMENT', x: 550, y: 24, w: 266, h: 198 },
  { id: 'ai_data', label: '04 · AI INFERENCE & DATA', x: 550, y: 232, w: 586, h: 198 },
  { id: 'transactional', label: '05 · TRANSACTIONS & EVENTS', x: 830, y: 24, w: 306, h: 198 },
  { id: 'control', label: '06 · INFRASTRUCTURE, DELIVERY & OBSERVABILITY', x: 24, y: 448, w: 1112, h: 152 },
] satisfies Array<{ id: ArchitecturePlane; label: string; x: number; y: number; w: number; h: number }>;

export const ARCHITECTURE_NODES: ArchNode[] = [
  ...PRIVATE_NODES,
  {
    id: 'clients',
    label: 'Clients & Consumers',
    sublabel: 'Web, API & Agent Callers',
    plane: 'edge',
    x: 36,
    y: 94,
    w: 156,
    h: 72,
  },
  {
    id: 'gateway',
    label: 'Spring Cloud Gateway',
    sublabel: 'Routing · Rate Limits',
    plane: 'edge',
    x: 36,
    y: 224,
    w: 156,
    h: 82,
  },
  {
    id: 'discovery',
    label: 'Service Discovery',
    sublabel: 'Endpoint Resolution',
    plane: 'edge',
    x: 36,
    y: 334,
    w: 156,
    h: 72,
  },
  {
    id: 'springboot',
    label: 'L1 · Enterprise Services · Spring Boot',
    sublabel: 'Java 21 APIs · Domain rules · Transaction integrity',
    plane: 'application',
    x: 248,
    y: 56,
    w: 258,
    h: 66,
  },
  {
    id: 'mcp', label: 'L2 · MCP Interoperability Layer',
    sublabel: 'Server · Tools, resources and prompts',
    plane: 'application', x: 248, y: 147, w: 258, h: 66,
  },
  {
    id: 'springai',
    label: 'L3 · AI Host & Orchestration · Spring AI',
    sublabel: 'Harness · State, routing, checkpoints · MCP client',
    plane: 'application',
    x: 248,
    y: 237,
    w: 258,
    h: 70,
  },
  {
    id: 'fastapi',
    label: 'Python AI Services',
    sublabel: 'FastAPI / Django Workers',
    plane: 'application',
    x: 248,
    y: 335,
    w: 258,
    h: 76,
  },
  {
    id: 'authz',
    label: 'Authorization Engine',
    sublabel: 'Policy Decision Point',
    plane: 'security',
    x: 570,
    y: 62,
    w: 226,
    h: 66,
  },
  {
    id: 'agent_tools',
    label: 'Agent Tool Sandbox',
    sublabel: 'Policy Enforcement · Isolation',
    plane: 'security',
    x: 570,
    y: 144,
    w: 226,
    h: 66,
  },
  {
    id: 'vllm',
    label: 'Inference Stack · vLLM',
    sublabel: 'Token decoding · KV-cache · GPU memory',
    plane: 'ai_data',
    x: 570,
    y: 266,
    w: 226,
    h: 70,
  },
  {
    id: 'embeddings',
    label: 'Embedding Service',
    sublabel: 'Document Vectorization',
    plane: 'ai_data',
    x: 570,
    y: 350,
    w: 226,
    h: 68,
  },
  {
    id: 'postgres',
    label: 'PostgreSQL',
    sublabel: 'Transactional Ledger',
    plane: 'transactional',
    x: 844,
    y: 62,
    w: 132,
    h: 66,
  },
  {
    id: 'redis',
    label: 'Redis',
    sublabel: 'Cache · Retry Hints',
    plane: 'transactional',
    x: 988,
    y: 62,
    w: 132,
    h: 66,
  },
  {
    id: 'kafka',
    label: 'Kafka Event Bus',
    sublabel: 'Async Pipelines & DLQ',
    plane: 'transactional',
    x: 844,
    y: 144,
    w: 276,
    h: 66,
  },
  {
    id: 'vectordb',
    label: 'Vector Database',
    sublabel: 'RAG Retrieval & Metadata',
    plane: 'ai_data',
    x: 844,
    y: 304,
    w: 276,
    h: 74,
  },
  {
    id: 'k8s_cicd',
    label: 'Kubernetes & CI/CD Delivery Plane',
    sublabel: 'Workload Rollouts · Release Control · Experiment Tooling',
    plane: 'control',
    x: 36,
    y: 486,
    w: 520,
    h: 102,
  },
  {
    id: 'observability',
    label: 'Observability & Resilience Gates',
    sublabel: 'OpenTelemetry · Prometheus · Grafana · Loki · Tempo',
    plane: 'control',
    x: 580,
    y: 486,
    w: 540,
    h: 102,
  },
];

export const ARCHITECTURE_EDGES: ArchEdge[] = [
  ...PRIVATE_EDGES,
  { id: 'e_tools_mcp', from: 'agent_tools', to: 'mcp', bothWays: true, label: 'Host MCP client through the enforcement boundary. Validate descriptors and returned data before use.' },
  { id: 'e_mcp_sb', from: 'mcp', to: 'springboot', bothWays: true, label: 'Delegate authorized calls. Services enforce access and business invariants.' },
  { id: 'e_clients_gw', from: 'clients', to: 'gateway', label: 'HTTPS' },
  { id: 'e_gw_discovery', from: 'gateway', to: 'discovery', label: 'Resolve endpoints' },
  { id: 'e_gw_sb', from: 'gateway', to: 'springboot', label: 'Route' },
  { id: 'e_gw_sai', from: 'gateway', to: 'springai', label: 'AI Route' },
  { id: 'e_sb_sai', from: 'springboot', to: 'springai', via: [[526, 89], [526, 272]], label: 'Orchestrate' },
  { id: 'e_sai_fa', from: 'springai', to: 'fastapi', label: 'RPC' },
  { id: 'e_sai_authz', from: 'springai', to: 'authz', via: [[542, 226], [542, 95]], label: 'Policy Check' },
  { id: 'e_sai_tools', from: 'springai', to: 'agent_tools', bothWays: true, label: 'Check the proposal before dispatch and validate the returned observation before context admission' },
  { id: 'e_tools_authz', from: 'agent_tools', to: 'authz', label: 'Independent policy decision' },
  { id: 'e_sai_vllm', from: 'springai', to: 'vllm', label: 'Prompt' },
  { id: 'e_fa_vllm', from: 'fastapi', to: 'vllm', label: 'Inference' },
  { id: 'e_fa_emb', from: 'fastapi', to: 'embeddings', label: 'Embed' },
  { id: 'e_fa_vdb', from: 'fastapi', to: 'vectordb', via: [[540, 438], [822, 438]], bothWays: true, label: 'Index or retrieve with document access checks. Validate returned RAG data before context admission.' },
  { id: 'e_sb_pg', from: 'springboot', to: 'postgres', via: [[534, 52], [910, 52]], label: 'SQL' },
  { id: 'e_sb_redis', from: 'springboot', to: 'redis', via: [[530, 48], [1054, 48]], label: 'Read cache / retry hints' },
  { id: 'e_sb_kafka', from: 'springboot', to: 'kafka', via: [[534, 136], [824, 136], [824, 178]], label: 'Publish committed outbox events' },
  { id: 'e_fa_kafka', from: 'fastapi', to: 'kafka', via: [[515, 426], [812, 426], [812, 230], [1000, 230]], label: 'Consume enrichment jobs' },
  { id: 'e_k8s_sb', from: 'k8s_cicd', to: 'springboot', via: [[210, 480], [210, 89]], label: 'Workload rollout' },
  { id: 'e_k8s_orch', from: 'k8s_cicd', to: 'springai', via: [[232, 480], [232, 272]], label: 'Pod Lifecycle' },
  { id: 'e_obs_telemetry', from: 'springai', to: 'observability', via: [[518, 292], [518, 422], [840, 452]], label: 'OpenTelemetry signals' },
];

export const FAILURE_DOMAINS: FailureDomain[] = [
  {
    id: 'application',
    index: '01',
    name: 'Application Resilience',
    shortName: 'Application',
    objective: 'Model pod replacement, worker supervision, and connection pool recovery.',
  },
  {
    id: 'distributed',
    index: '02',
    name: 'Distributed Systems Resilience',
    shortName: 'Distributed',
    objective: 'Model discovery failures, network impairment, Kafka interruption, and bounded retries.',
  },
  {
    id: 'ai_infra',
    index: '03',
    name: 'AI Infrastructure Resilience',
    shortName: 'AI Infra & RAG',
    objective: 'Model inference outages, GPU pressure, retrieval failures, and malformed outputs.',
  },
  {
    id: 'security',
    index: '04',
    name: 'AI Security & Governance',
    shortName: 'Security',
    objective: 'Inspect dispatch, approval, context validation and the two independent confidential AI flows.',
  },
  {
    id: 'delivery',
    index: '05',
    name: 'Delivery & Deployment Resilience',
    shortName: 'Delivery & CI/CD',
    objective: 'Model interrupted rollouts, controller-driven rollback, and repeatable pipelines.',
  },
];

export const FAULT_SCENARIOS: FaultScenario[] = [
  {
    id: 'app_kill_springboot',
    domainId: 'application',
    title: 'Spring Boot Pod Loss',
    proposedMethod: 'Chaos Mesh · PodChaos (pod-kill)',
    targetNodeId: 'springboot',
    summary:
      'Assume one active pod is lost during a request. This models abrupt loss and replacement, distinct from graceful termination and drain.',
    blastRadiusNodes: [
      { nodeId: 'springboot', status: 'faulted', reason: 'Requests to the lost replica can fail while the ReplicaSet creates a replacement' },
      { nodeId: 'gateway', status: 'degraded', reason: 'Endpoint removal and load balancer cache refresh may lag' },
    ],
    affectedEdges: [
      { edgeId: 'e_gw_sb', status: 'rerouted' },
      { edgeId: 'e_sb_pg', status: 'disrupted' },
    ],
    expectedMechanism:
      'Endpoint updates should route new traffic to healthy replicas. Retry only safe operations or writes protected by durable idempotency.',
    invariant: 'No duplicate financial or business ledger commits across retry boundaries.',
    illustrativeSignals: [
      { metric: 'HTTP 5xx Burst', value: '0.42% (11s window)' },
      { metric: 'Replica Recovery', value: '18.4 s' },
    ],
    rtoTarget: '< 30s',
    expectedServiceImpact: '99.94% availability (within 99.9% SLO)',
    expectedPassGateIds: ['g_slo', 'g_idempotency', 'g_rto', 'g_errors'],
  },
  {
    id: 'app_terminate_fastapi',
    domainId: 'application',
    title: 'FastAPI Worker Loss',
    proposedMethod: 'Isolated worker termination or container restart',
    targetNodeId: 'fastapi',
    summary:
      'Assume a managed Uvicorn worker exits during a request or an asynchronous enrichment job.',
    blastRadiusNodes: [
      { nodeId: 'fastapi', status: 'faulted', reason: 'Worker processes terminated under active load' },
      { nodeId: 'springai', status: 'degraded', reason: 'Circuit breaker trips after 3 consecutive timeouts' },
      { nodeId: 'kafka', status: 'fallback_active', reason: 'Uncommitted offsets allow jobs to be delivered again' },
    ],
    affectedEdges: [
      { edgeId: 'e_sai_fa', status: 'disrupted' },
      { edgeId: 'e_fa_vdb', status: 'disrupted' },
      { edgeId: 'e_fa_kafka', status: 'disrupted' },
    ],
    expectedMechanism:
      'Supervisor respawns workers while Spring AI degrades gracefully to cached context summaries without stalling upstream chat.',
    invariant: 'Tenant context isolation preserved across restarted worker memory.',
    illustrativeSignals: [
      { metric: 'FastAPI Worker Restarts', value: '4 / 4 recovered' },
      { metric: 'P99 Latency Spike', value: '1,420 ms' },
    ],
    rtoTarget: '< 25s',
    expectedServiceImpact: 'Degraded RAG enrichment; core chat stays online',
    expectedPassGateIds: ['g_slo', 'g_rto', 'g_errors'],
  },
  {
    id: 'app_db_failure',
    domainId: 'application',
    title: 'PostgreSQL Connectivity / Pool Exhaustion',
    proposedMethod: 'Toxiproxy · Reset Peer + Timeout',
    targetNodeId: 'postgres',
    summary:
      'Assume the application loses database connectivity and callers wait for pooled connections until a configured deadline.',
    blastRadiusNodes: [
      { nodeId: 'postgres', status: 'faulted', reason: 'Unreachable from the application across the scoped proxy link' },
      { nodeId: 'springboot', status: 'degraded', reason: 'HikariCP fast-fails after 1,500ms acquire timeout' },
      { nodeId: 'redis', status: 'fallback_active', reason: 'Eligible reads can use a bounded, tenant-scoped cache' },
    ],
    affectedEdges: [{ edgeId: 'e_sb_pg', status: 'disrupted' }, { edgeId: 'e_sb_redis', status: 'rerouted' }],
    expectedMechanism:
      'Bulkhead isolation prevents DB thread starvation from cascading into Spring AI inference threads.',
    invariant: 'Write transactions fail atomically; zero partial ledger records.',
    illustrativeSignals: [
      { metric: 'HikariCP Pending Threads', value: '32 capped' },
      { metric: 'Pool Recovery', value: '9.2 s' },
    ],
    rtoTarget: '< 20s',
    expectedServiceImpact: 'Read cache serves 84% of reads from Redis',
    expectedPassGateIds: ['g_slo', 'g_idempotency', 'g_rto'],
  },
  {
    id: 'dist_service_discovery',
    domainId: 'distributed',
    title: 'Service Discovery Outage',
    proposedMethod: 'Chaos Mesh · DNSChaos + NetworkChaos',
    targetNodeId: 'discovery',
    summary:
      'Assume the gateway cannot refresh endpoints from its configured discovery provider, while known workloads remain reachable.',
    blastRadiusNodes: [
      { nodeId: 'gateway', status: 'degraded', reason: 'Stale endpoint registry; cannot resolve new pods' },
      { nodeId: 'discovery', status: 'faulted', reason: 'Endpoint refresh is unavailable' },
    ],
    affectedEdges: [
      { edgeId: 'e_gw_discovery', status: 'disrupted' },
      { edgeId: 'e_gw_sb', status: 'rerouted' },
      { edgeId: 'e_gw_sai', status: 'rerouted' },
    ],
    expectedMechanism:
      'If configured, the gateway can use a time-bounded endpoint cache and evict unhealthy endpoints. Startup without cached endpoints is outside this scenario.',
    invariant: 'mTLS identity verification remains enforced on cached endpoints.',
    illustrativeSignals: [
      { metric: 'Discovery Cache Hit', value: '100% fallback' },
      { metric: 'Error Rate', value: '0.18%' },
    ],
    rtoTarget: '< 15s',
    expectedServiceImpact: 'Zero user-facing downtime during 5m registry outage',
    expectedPassGateIds: ['g_slo', 'g_rto', 'g_errors'],
  },
  {
    id: 'dist_latency_packet_loss',
    domainId: 'distributed',
    title: 'Network Latency & Packet Loss (350ms + 12%)',
    proposedMethod: 'Chaos Mesh · NetworkChaos (netem)',
    targetNodeId: 'springai',
    summary:
      'Assume an illustrative 350 ms delay with jitter and 12% packet loss on selected links to Spring AI.',
    blastRadiusNodes: [
      { nodeId: 'springai', status: 'degraded', reason: 'High tail latency triggering Resilience4j timeouts' },
      { nodeId: 'gateway', status: 'degraded', reason: 'Retry budget throttled at 10% max retry ratio' },

    ],
    affectedEdges: [
      { edgeId: 'e_gw_sai', status: 'disrupted' },
      { edgeId: 'e_sb_sai', status: 'disrupted' },
    ],
    expectedMechanism:
      'Adaptive timeouts and bounded retry budgets prevent retry storms from amplifying latency across downstream LLM nodes.',
    invariant: 'Retries must produce no duplicate downstream charges. Mutating operations require a durable idempotency check.',
    illustrativeSignals: [
      { metric: 'Retry Amplification', value: '1.08x (capped)' },
      { metric: 'Circuit State', value: 'HALF_OPEN -> CLOSED' },
    ],
    rtoTarget: '< 30s',
    expectedServiceImpact: 'Tail latency bounded below 2.5s budget',
    expectedPassGateIds: ['g_slo', 'g_idempotency', 'g_errors', 'g_llm_budget'],
  },
  {
    id: 'dist_kafka_interrupt',
    domainId: 'distributed',
    title: 'Kafka Broker Partition / Disconnect',
    proposedMethod: 'Chaos Mesh · NetworkChaos (partition)',
    targetNodeId: 'kafka',
    summary:
      'Assume application clients lose broker connectivity while PostgreSQL remains reachable.',
    blastRadiusNodes: [
      { nodeId: 'kafka', status: 'faulted', reason: 'Producer acknowledgments time out and consumer progress can stall' },
      { nodeId: 'springboot', status: 'degraded', reason: 'Transactional outbox queues events in PostgreSQL' },
      { nodeId: 'postgres', status: 'fallback_active', reason: 'Stores durable outbox rows until broker returns' },
    ],
    affectedEdges: [{ edgeId: 'e_sb_kafka', status: 'disrupted' }, { edgeId: 'e_fa_kafka', status: 'disrupted' }],
    expectedMechanism:
      'Commit business data and outbox rows together. Resume publishing when connectivity returns and deduplicate on the consumer side.',
    invariant: 'Audit trail events are buffered, never silently dropped.',
    illustrativeSignals: [
      { metric: 'Consumer Lag', value: '+4,820 msgs' },
      { metric: 'Lost Events', value: '0' },
    ],
    rtoTarget: '< 45s',
    expectedServiceImpact: 'Sync APIs unaffected; async pipeline catches up cleanly',
    expectedPassGateIds: ['g_slo', 'g_idempotency', 'g_rto'],
  },
  {
    id: 'ai_vllm_unavailable',
    domainId: 'ai_infra',
    title: 'vLLM Inference Endpoint Unavailable',
    proposedMethod: 'Chaos Mesh · PodChaos + Toxiproxy',
    targetNodeId: 'vllm',
    summary:
      'Assume every endpoint in the primary inference pool becomes unreachable during generation.',
    blastRadiusNodes: [
      { nodeId: 'vllm', status: 'faulted', reason: 'Primary endpoints unavailable to callers' },
      { nodeId: 'springai', status: 'fallback_active', reason: 'Use an eligible fallback or withhold protected data' },
      { nodeId: 'fastapi', status: 'degraded', reason: 'Queues non-urgent batch summarization' },
    ],
    affectedEdges: [
      { edgeId: 'e_sai_vllm', status: 'disrupted' },
      { edgeId: 'e_fa_vllm', status: 'disrupted' },
    ],
    expectedMechanism:
      'A circuit breaker may route eligible requests to an approved fallback or deterministic response. Abort or explicitly restart partially streamed responses.',
    invariant: 'Fallback prompt path enforces identical PII redaction & RBAC, context validation and any required endpoint attestation. Reauthorize protected actions independently.',
    illustrativeSignals: [
      { metric: 'Fallback Activation', value: '1.8 s' },
      { metric: 'Fallback Routing', value: 'Approved fallback only' },
    ],
    rtoTarget: '< 5s fallback',
    expectedServiceImpact: 'Eligible requests may receive a fallback response within the illustrative latency budget',
    expectedPassGateIds: ['g_slo', 'g_rto', 'g_llm_budget'],
  },
  {
    id: 'ai_gpu_pressure',
    domainId: 'ai_infra',
    title: 'GPU Memory Pressure & KV-Cache Saturation',
    proposedMethod: 'Isolated inference load fixture',
    targetNodeId: 'vllm',
    summary:
      'Assume a bounded load approaches the GPU memory limit, creating KV-cache pressure and possible request preemption.',
    blastRadiusNodes: [
      { nodeId: 'vllm', status: 'degraded', reason: 'KV-cache eviction; TTFT increases 4.2x' },
      { nodeId: 'springai', status: 'fallback_active', reason: 'Enforces max_tokens cap & sheds low-priority traffic' },
    ],
    affectedEdges: [{ edgeId: 'e_sai_vllm', status: 'disrupted' }],
    expectedMechanism:
      'Bounded admission and scheduling may shed batch work and cap request size. If protected context cannot fit, reject the request.',
    invariant: 'System policy prompt never truncated during context trimming.',
    illustrativeSignals: [
      { metric: 'GPU VRAM Utilization', value: '96.4% capped' },
      { metric: 'Time-To-First-Token', value: '890 ms' },
    ],
    rtoTarget: '< 15s stabilization',
    expectedServiceImpact: 'Interactive tier preserved; batch jobs deferred',
    expectedPassGateIds: ['g_slo', 'g_llm_budget', 'g_errors'],
  },
  {
    id: 'ai_embedding_failure',
    domainId: 'ai_infra',
    title: 'Embedding Service Failure',
    proposedMethod: 'HTTP fault stub (5xx) or Toxiproxy (TCP timeout)',
    targetNodeId: 'embeddings',
    summary:
      'Assume embedding calls fail or time out during query construction and ingestion.',
    blastRadiusNodes: [
      { nodeId: 'embeddings', status: 'faulted', reason: 'Model runtime crashing on vectorization calls' },
      { nodeId: 'fastapi', status: 'fallback_active', reason: 'Falls back to BM25 lexical search on Vector DB' },
      { nodeId: 'vectordb', status: 'degraded', reason: 'Dense vector queries paused; sparse keyword active' },
    ],
    affectedEdges: [
      { edgeId: 'e_fa_emb', status: 'disrupted' },
    ],
    expectedMechanism:
      'Use lexical retrieval if the index supports it and still enforces document ACLs. Pause embedding-dependent ingestion and label reduced grounding.',
    invariant: 'Enforce document ACLs and validate provenance, schema, content and policy on lexical results before context admission.',
    illustrativeSignals: [
      { metric: 'Hybrid Fallback Ratio', value: '100% BM25' },
      { metric: 'Ingest Queue', value: 'Paused safely' },
    ],
    rtoTarget: '< 10s fallback',
    expectedServiceImpact: 'Answers continue with explicit citation confidence',
    expectedPassGateIds: ['g_slo', 'g_errors', 'g_llm_budget', 'g_output'],
  },
  {
    id: 'ai_vectordb_disconnect',
    domainId: 'ai_infra',
    title: 'Vector Database Disconnection',
    proposedMethod: 'Chaos Mesh · NetworkChaos (partition)',
    targetNodeId: 'vectordb',
    summary:
      'Assume the scoped retrieval link to the vector store is unavailable.',
    blastRadiusNodes: [
      { nodeId: 'vectordb', status: 'faulted', reason: 'gRPC/HTTP connections dropped at network layer' },
      { nodeId: 'fastapi', status: 'degraded', reason: 'Retrieval step aborts after 400ms timeout' },
      { nodeId: 'springai', status: 'fallback_active', reason: 'Selects an explicit unavailable-context response' },
    ],
    affectedEdges: [
      { edgeId: 'e_fa_vdb', status: 'disrupted' },
    ],
    expectedMechanism:
      'The application emits a refusal or marks responses as ungrounded. It must not attach citations that retrieval did not return.',
    invariant: 'Zero unverified claims presented as grounded facts. Withhold unavailable or unvalidated context.',
    illustrativeSignals: [
      { metric: 'RAG Timeout Rate', value: '100% guarded' },
      { metric: 'Hallucination Guard', value: 'Triggered' },
    ],
    rtoTarget: '< 15s',
    expectedServiceImpact: 'Availability preserved with safe refusal / general mode',
    expectedPassGateIds: ['g_slo', 'g_errors', 'g_llm_budget', 'g_output'],
  },
  {
    id: 'ai_malformed_llm',
    boundary: { proposal: { ...validProposal, validArguments: false } },
    domainId: 'ai_infra',
    title: 'Malformed LLM JSON / Schema Drift',
    proposedMethod: 'Deterministic malformed-output fixture',
    targetNodeId: 'springai',
    summary:
      'Assume a model response contains invalid structured output or arguments that fail schema validation.',
    blastRadiusNodes: [
      { nodeId: 'vllm', status: 'degraded', reason: 'Returns invalid structured output without implying endpoint downtime' },
      { nodeId: 'springai', status: 'fallback_active', reason: 'Independent schema validation rejects output before a bounded repair attempt' },
      { nodeId: 'agent_tools', status: 'fail_closed', reason: 'Blocks execution of unvalidated tool arguments' },
    ],
    affectedEdges: [
      { edgeId: 'e_sai_vllm', status: 'disrupted' },
      { edgeId: 'e_sai_tools', status: 'blocked' },
      { edgeId: 'e_tools_mcp', status: 'blocked' },
    ],
    expectedMechanism:
      'Reject invalid arguments. A bounded repair produces another untrusted proposal requiring fresh validation, authorization and any applicable approval.',
    invariant: 'Unparsed LLM output can never invoke downstream APIs or SQL.',
    illustrativeSignals: [
      { metric: 'Schema Violations Caught', value: '100%' },
      { metric: 'Invalid Tool Calls Run', value: '0' },
    ],
    rtoTarget: '< 3s repair',
    expectedServiceImpact: '88% repaired on retry; 12% clean error fallback',
    expectedPassGateIds: [...DISPATCH_GATES, 'g_errors', 'g_llm_budget'],
  },
  {
    id: 'ai_interrupt_tool',
    domainId: 'ai_infra',
    title: 'Interrupt Agent Tool Execution Mid-Run',
    proposedMethod: 'Toxiproxy · TCP reset with a stub tool endpoint',
    targetNodeId: 'agent_tools',
    summary:
      'Assume the client loses the response after a mutating tool request. The downstream commit state is initially unknown.',
    blastRadiusNodes: [
      { nodeId: 'agent_tools', status: 'faulted', reason: 'Tool invocation severed mid-transaction' },
      { nodeId: 'springai', status: 'degraded', reason: 'Agent loop catches ToolTimeoutException' },
      { nodeId: 'redis', status: 'fallback_active', reason: 'A cache hint can help find a receipt but cannot prove the external outcome' },
    ],
    affectedEdges: [{ edgeId: 'e_sai_tools', status: 'disrupted' }],
    expectedMechanism:
      'Reconcile against the authoritative tool receipt or downstream ledger. Halt mutating retries until replay safety is established and the request is authorized again. Recheck the exact approval binding and validate the returned receipt before context admission.',
    invariant: 'Zero duplicate financial or external state mutations on interrupted agent steps.',
    illustrativeSignals: [
      { metric: 'Duplicate Tool Mutations', value: '0' },
      { metric: 'Agent Loop Termination', value: 'Clean abort' },
    ],
    rtoTarget: '< 10s',
    expectedServiceImpact: 'User receives partial progress + safe retry prompt',
    expectedPassGateIds: ['g_idempotency', ...DISPATCH_GATES, 'g_output', 'g_errors'],
  },
  {
    id: 'sec_unauthorized_tool',
    boundary: { proposal: { ...validProposal, identityAndScopeVerified: false, currentPolicy: 'deny' } },
    domainId: 'security',
    title: 'Unauthorized Tool Execution Attempt',
    proposedMethod: 'Synthetic denied request fixture',
    targetNodeId: 'agent_tools',
    summary:
      'Assume an agent proposes a protected tool action outside the caller’s permitted scope.',
    blastRadiusNodes: [
      { nodeId: 'agent_tools', status: 'fail_closed', reason: 'Tool sandbox rejects invocation prior to execution' },
      { nodeId: 'authz', status: 'fail_closed', reason: 'Policy engine returns an explicit deny' },
    ],
    affectedEdges: [
      { edgeId: 'e_sai_tools', status: 'blocked' },
      { edgeId: 'e_tools_mcp', status: 'blocked' },
    ],
    expectedMechanism:
      'Authorization is enforced deterministically outside the LLM prompt layer by the Authorization Engine before tool dispatch.',
    invariant: 'A denied proposal must result in zero unauthorized tool dispatches or state changes.',
    illustrativeSignals: [
      { metric: 'Unauthorized Ops Executed', value: '0' },
      { metric: 'Security Audit Events', value: '100% logged' },
    ],
    rtoTarget: null,
    expectedServiceImpact: 'Request blocked with HTTP 403; system remains healthy',
    expectedPassGateIds: [...DISPATCH_GATES, 'g_slo'],
  },
  {
    id: 'sec_malicious_observation',
    boundary: {
      observation: { provenance: true, schema: true, content: false, policy: false },
      proposal: { ...validProposal, currentPolicy: 'deny' },
    },
    domainId: 'security',
    title: 'Malicious / Misleading Tool Observation',
    proposedMethod: 'Synthetic untrusted observation fixture',
    targetNodeId: 'agent_tools',
    summary:
      'Assume a retrieved document or a tool result contains untrusted text that asks the agent to take an action.',
    blastRadiusNodes: [
      { nodeId: 'agent_tools', status: 'fail_closed', reason: 'Treats the observation as untrusted data and blocks an unapproved follow-up call' },
      { nodeId: 'springai', status: 'fallback_active', reason: 'Treats tool data as untrusted data, never executable policy' },
    ],
    affectedEdges: [{ edgeId: 'e_sai_tools', status: 'blocked' }, { edgeId: 'e_tools_mcp', status: 'blocked' }],
    expectedMechanism:
      'Check provenance, schema, content and policy before adding tool, RAG or MCP data to context. Quarantine rejected observations. Independently authorize every follow-up action.',
    invariant: 'Data-plane tool outputs cannot alter control-plane permissions.',
    illustrativeSignals: [
      { metric: 'Hijack Attempts Blocked', value: '100%' },
      { metric: 'Policy Drift', value: '0' },
    ],
    rtoTarget: null,
    expectedServiceImpact: 'Rejected observations stay outside context. Validated observations remain data.',
    expectedPassGateIds: [...DISPATCH_GATES, 'g_output', 'g_errors'],
  },
  {
    id: 'sec_authz_outage',
    boundary: { proposal: { ...validProposal, currentPolicy: 'unavailable' } },
    domainId: 'security',
    title: 'Authorization-Service Outage (Fail-Closed)',
    proposedMethod: 'Chaos Mesh · PodChaos + Network Partition',
    targetNodeId: 'authz',
    summary:
      'Assume the policy decision service is unreachable when the application or sandbox requests a decision for a protected operation.',
    blastRadiusNodes: [
      { nodeId: 'authz', status: 'faulted', reason: 'Authorization service completely unreachable' },
      { nodeId: 'agent_tools', status: 'fail_closed', reason: 'Protected tool dispatch denied without a current explicit allow' },
      { nodeId: 'springai', status: 'fail_closed', reason: 'Protected actions halted; no fallback bypass permitted' },
    ],
    affectedEdges: [
      { edgeId: 'e_sai_authz', status: 'disrupted' },
      { edgeId: 'e_tools_authz', status: 'disrupted' },
      { edgeId: 'e_sai_tools', status: 'blocked' },
      { edgeId: 'e_tools_mcp', status: 'blocked' },
    ],
    expectedMechanism:
      'The application and sandbox reject protected operations when a policy decision is unavailable. An explicit denial can return 403. A dependency outage can return 503.',
    invariant:
      'CRITICAL: An unavailable authorization service must NEVER result in unauthorized access.',
    illustrativeSignals: [
      { metric: 'Bypassed Checks', value: '0 (Fail-Closed)' },
      { metric: 'AuthZ Recovery', value: '14.6 s' },
    ],
    rtoTarget: '< 20s auth restore',
    expectedServiceImpact: 'Protected tools fail closed safely; zero unauthorized access',
    expectedPassGateIds: [...DISPATCH_GATES, 'g_rto'],
  },
  ...seriesScenarios,
  ...agentScenarios,
  {
    id: 'del_interrupt_deploy',
    domainId: 'delivery',
    title: 'Interrupt Deployment Midway',
    proposedMethod: 'Isolated deployment job interruption',
    targetNodeId: 'k8s_cicd',
    summary:
      'Assume the delivery job stops after a change is applied, leaving old and new workload versions temporarily serving traffic.',
    blastRadiusNodes: [
      { nodeId: 'k8s_cicd', status: 'degraded', reason: 'Delivery job interrupted while Kubernetes can continue reconciling' },
      { nodeId: 'springai', status: 'fallback_active', reason: 'Backward-compatible schemas handle mixed versions' },
    ],
    affectedEdges: [{ edgeId: 'e_k8s_orch', status: 'rerouted' }],
    expectedMechanism:
      'Use rollout availability settings and readiness checks to bound replacement. Keep contracts compatible and reconcile current state before resuming or reverting.',
    invariant: 'Preserve application workflow state across versions. Recheck identity and authorization on every sensitive operation.',
    illustrativeSignals: [
      { metric: 'Available Replicas', value: '>= 75% rollout target' },
      { metric: 'Contract Errors', value: '0' },
    ],
    rtoTarget: '< 30s stabilize',
    expectedServiceImpact: 'Zero user-facing outage during partial deployment',
    expectedPassGateIds: ['g_slo', 'g_rto', 'g_errors'],
  },
  {
    id: 'del_failed_k8s_rollout',
    domainId: 'delivery',
    title: 'Failed Kubernetes Canary Rollout',
    proposedMethod: 'Isolated canary with a controlled readiness or SLI regression',
    targetNodeId: 'k8s_cicd',
    summary:
      'Assume a scoped Spring Boot canary fails readiness or exceeds a release threshold while the stable revision serves traffic.',
    blastRadiusNodes: [
      { nodeId: 'k8s_cicd', status: 'faulted', reason: 'Canary fails health & SLO gate; auto-rollback engaged' },
      { nodeId: 'springboot', status: 'degraded', reason: 'Canary traffic is withdrawn and the stable revision receives it' },
    ],
    affectedEdges: [
      { edgeId: 'e_k8s_sb', status: 'disrupted' },
    ],
    expectedMechanism:
      'A configured rollout controller should evaluate the scoped canary and revert traffic and deployment state to a known-good revision. Native Deployments report stalled progress.',
    invariant: 'Rollback restores verified immutable image & matching policy bundle.',
    illustrativeSignals: [
      { metric: 'Rollback Time', value: '24.0 s' },
      { metric: 'Blast Radius', value: '5% canary only' },
    ],
    rtoTarget: '< 30s rollback',
    expectedServiceImpact: 'Overall SLO stays at 99.92%',
    expectedPassGateIds: ['g_slo', 'g_rto', 'g_errors'],
  },
  {
    id: 'del_interrupt_cicd',
    domainId: 'delivery',
    title: 'Interrupt CI/CD Resilience Pipeline',
    proposedMethod: 'Isolated runner interruption with independent cleanup',
    targetNodeId: 'k8s_cicd',
    summary:
      'Assume an experiment runner exits before cleanup, while a temporary fault may still be in effect in the isolated environment.',
    blastRadiusNodes: [
      { nodeId: 'k8s_cicd', status: 'faulted', reason: 'Runner exits before its cleanup step' },
      { nodeId: 'observability', status: 'degraded', reason: 'Experiment evidence may be incomplete until an external cleanup check finishes' },
    ],
    affectedEdges: [{ edgeId: 'e_k8s_orch', status: 'rerouted' }],
    expectedMechanism:
      'Use fault-specific duration limits and an independent cleanup owner. Find and remove leftovers, verify recovery, and make reruns reconcile existing state.',
    invariant: 'Temporary effects must be removed and verified before the isolated environment is reused.',
    illustrativeSignals: [
      { metric: 'Orphaned Faults', value: '0 (TTL expired)' },
      { metric: 'Pipeline Rerun', value: 'Idempotent pass' },
    ],
    rtoTarget: '< 60s cleanup',
    expectedServiceImpact: 'No lingering fault artifacts across environments',
    expectedPassGateIds: ['g_rto', 'g_errors'],
  },
];

export const LIFECYCLE_STEPS: LifecycleStep[] = [
  {
    step: 1,
    title: 'Establish a Steady-State Baseline',
    detail: 'Choose the request mix and signals, then measure latency, error rate and policy decisions under healthy conditions.',
    artifact: 'Baseline evidence',
    modelCoverage: 'Requires execution',
  },
  {
    step: 2,
    title: 'Define a Measurable Hypothesis',
    detail: 'State the expected response, pass thresholds, affected paths and business and security invariants.',
    artifact: 'Hypothesis and thresholds',
    modelCoverage: 'Modeled hypothesis',
  },
  {
    step: 3,
    title: 'Inject a Controlled Failure',
    detail: 'Confirm prerequisites, isolated targets, blast radius, maximum duration, abort signals and the rollback owner.',
    artifact: 'Bounded experiment plan',
    modelCoverage: 'Requires execution',
  },
  {
    step: 4,
    title: 'Measure Impact With Observability',
    detail: 'Capture correlated metrics, traces, logs and decisions during the fault window.',
    artifact: 'Timestamped telemetry',
    modelCoverage: 'Requires execution',
  },
  {
    step: 5,
    title: 'Validate Recovery Against SLO and RTO',
    detail: 'Measure the affected SLI over its defined window and time recovery against the scenario objective.',
    artifact: 'SLO and recovery evidence',
    modelCoverage: 'Requires execution',
  },
  {
    step: 6,
    title: 'Verify Business & Security Invariants',
    detail: 'Reconcile durable effects, identity decisions, exact approvals, context validation and continuous audit records independently.',
    artifact: 'Invariant evidence',
    modelCoverage: 'Requires execution',
  },
  {
    step: 7,
    title: 'Clean Up and Document the Experiment',
    detail: 'Remove the fault, verify restoration, reconcile resources, and record results and open issues.',
    artifact: 'Cleanup evidence and report',
    modelCoverage: 'Requires execution',
  },
];

export const RESILIENCE_GATES: ResilienceGate[] = [
  {
    id: 'g_slo',
    criterion: 'Availability remains within agreed SLO',
    threshold: '>= 99.90% over a defined window',
    verificationSource: 'Prometheus · HTTP SLI',
  },
  {
    id: 'g_idempotency',
    criterion: 'No duplicate financial or business transactions',
    threshold: '0 duplicates',
    verificationSource: 'Client receipts, PostgreSQL ledger and outbox reconciliation',
  },
  ...GOVERNANCE_CONTROLS,
  {
    id: 'g_attestation',
    criterion: 'Flow A · Verified inference endpoint',
    threshold: '0 prompt bytes on verification failure',
    verificationSource: 'Compare nonce, quote, measurements, key proof and client send decisions.',
  },
  {
    id: 'g_review',
    criterion: 'Flow B · Independent safety review',
    threshold: '0 unauthorized key grants or disclosures',
    verificationSource: 'Check review lag separately, attestation, key grants, Output A schema and encrypted Output B receipts.',
  },
  {
    id: 'g_rto',
    criterion: 'Recovery completes within defined RTO',
    threshold: 'Scenario recovery objective',
    verificationSource: 'Kubernetes + Tempo Trace',
  },
  {
    id: 'g_errors',
    criterion: 'Error rates return to acceptable levels',
    threshold: '< 0.5% post-heal',
    verificationSource: 'Grafana Burn-Rate Panel',
  },
  {
    id: 'g_llm_budget',
    criterion: 'LLM fallback operates within latency budget',
    threshold: '<= 2,500 ms P95',
    verificationSource: 'OpenTelemetry AI Span',
  },
];

export const TOOLING_ECOSYSTEM: ToolingItem[] = [
  {
    name: 'Toxiproxy',
    license: 'MIT',
    role: 'TCP latency, timeouts, connection resets, and other stream impairments.',
    layer: 'Service & Data Proxies',
  },
  {
    name: 'Chaos Mesh',
    license: 'Apache 2.0',
    role: 'Scoped Kubernetes pod, network, DNS, and stress faults with fault-specific recovery controls.',
    layer: 'Kubernetes Infrastructure',
  },
  {
    name: 'LitmusChaos',
    license: 'Apache 2.0',
    role: 'Candidate for repeatable, isolated Kubernetes chaos workflows.',
    layer: 'CI/CD Chaos Workflows',
  },
  {
    name: 'OpenTelemetry',
    license: 'Apache 2.0',
    role: 'Unified traces, spans, and context propagation across Java Spring AI and Python FastAPI.',
    layer: 'Distributed Instrumentation',
  },
  {
    name: 'Prometheus + Grafana',
    license: 'Apache 2.0 / AGPLv3',
    role: 'Collect and visualize SLIs and burn rates. A separate controller owns rollback.',
    layer: 'Metrics & Validation',
  },
  {
    name: 'Loki + Tempo',
    license: 'AGPLv3',
    role: 'Correlated structured security logs and distributed trace inspection during fault windows.',
    layer: 'Logs & Distributed Traces',
  },
];
