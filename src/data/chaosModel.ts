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

export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  plane: 'edge' | 'application' | 'security' | 'ai_data' | 'control';
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ArchEdge {
  id: string;
  from: string;
  to: string;
  label: string;
}

export interface FaultScenario {
  id: string;
  domainId: DomainId;
  title: string;
  injectionTool: string;
  targetNodeId: string;
  summary: string;
  blastRadiusNodes: { nodeId: string; status: NodeStatus; reason: string }[];
  affectedEdges: { edgeId: string; status: EdgeStatus }[];
  expectedMechanism: string;
  securityInvariant: string;
  telemetrySignals: {
    metric: string;
    value: string;
    traceNote: string;
  }[];
  rtoTarget: string;
  sloImpact: string;
  gateIdsPassed: string[];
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
}

export interface ResilienceGate {
  id: string;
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

export interface ReviewFinding {
  id: string;
  severity: 'Critical' | 'Architectural' | 'Clarity';
  area: string;
  finding: string;
  recommendation: string;
}

export const GENERATED_COVER_IMAGE_PATH =
  '/src/assets/images/chaos_ai_post_cover_1796057998273.jpg';

export const UPLOADED_INFOGRAPHIC_PATH =
  '/assets/aistudio/Chaos_Engineering_for_AI_Resilience_2f03789e.png';

export const ARCHITECTURE_NODES: ArchNode[] = [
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
    sublabel: 'Service Discovery · Rate Limits',
    plane: 'edge',
    x: 36,
    y: 224,
    w: 156,
    h: 82,
  },
  {
    id: 'springboot',
    label: 'Java 21 + Spring Boot',
    sublabel: 'Core Business Microservices',
    plane: 'application',
    x: 248,
    y: 66,
    w: 258,
    h: 78,
  },
  {
    id: 'springai',
    label: 'Spring AI Orchestrator',
    sublabel: 'Circuit Breakers · Fallback Router',
    plane: 'application',
    x: 248,
    y: 192,
    w: 258,
    h: 82,
  },
  {
    id: 'fastapi',
    label: 'Python AI Services',
    sublabel: 'FastAPI / Django Workers',
    plane: 'application',
    x: 248,
    y: 322,
    w: 258,
    h: 76,
  },
  {
    id: 'authz',
    label: 'Authorization Engine',
    sublabel: 'Fail-Closed Policy Guard',
    plane: 'security',
    x: 570,
    y: 62,
    w: 226,
    h: 66,
  },
  {
    id: 'agent_tools',
    label: 'Agent Tool Sandbox',
    sublabel: 'Policy Check · Observation Guard',
    plane: 'security',
    x: 570,
    y: 144,
    w: 226,
    h: 66,
  },
  {
    id: 'vllm',
    label: 'vLLM Inference Pool',
    sublabel: 'Local GPU Cluster · KV Cache',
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
    plane: 'ai_data',
    x: 844,
    y: 62,
    w: 132,
    h: 66,
  },
  {
    id: 'redis',
    label: 'Redis',
    sublabel: 'Idempotency & Cache',
    plane: 'ai_data',
    x: 988,
    y: 62,
    w: 132,
    h: 66,
  },
  {
    id: 'kafka',
    label: 'Kafka Event Bus',
    sublabel: 'Async Pipelines & DLQ',
    plane: 'ai_data',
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
    sublabel: 'Canary Rollouts · Auto-Rollback · Chaos Mesh · LitmusChaos',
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
  { id: 'e_clients_gw', from: 'clients', to: 'gateway', label: 'HTTPS' },
  { id: 'e_gw_sb', from: 'gateway', to: 'springboot', label: 'Route' },
  { id: 'e_gw_sai', from: 'gateway', to: 'springai', label: 'AI Route' },
  { id: 'e_sb_sai', from: 'springboot', to: 'springai', label: 'Orchestrate' },
  { id: 'e_sai_fa', from: 'springai', to: 'fastapi', label: 'RPC' },
  { id: 'e_sai_authz', from: 'springai', to: 'authz', label: 'Policy Check' },
  { id: 'e_sai_tools', from: 'springai', to: 'agent_tools', label: 'Tool Call' },
  { id: 'e_authz_tools', from: 'authz', to: 'agent_tools', label: 'Allow / Deny' },
  { id: 'e_sai_vllm', from: 'springai', to: 'vllm', label: 'Prompt' },
  { id: 'e_fa_vllm', from: 'fastapi', to: 'vllm', label: 'Inference' },
  { id: 'e_fa_emb', from: 'fastapi', to: 'embeddings', label: 'Embed' },
  { id: 'e_emb_vdb', from: 'embeddings', to: 'vectordb', label: 'Upsert / Query' },
  { id: 'e_fa_vdb', from: 'fastapi', to: 'vectordb', label: 'RAG Query' },
  { id: 'e_sb_pg', from: 'springboot', to: 'postgres', label: 'SQL' },
  { id: 'e_sb_redis', from: 'springboot', to: 'redis', label: 'Idempotency' },
  { id: 'e_sb_kafka', from: 'springboot', to: 'kafka', label: 'Events' },
  { id: 'e_k8s_orch', from: 'k8s_cicd', to: 'springai', label: 'Pod Lifecycle' },
  { id: 'e_obs_telemetry', from: 'springai', to: 'observability', label: 'OTel Traces' },
];

export const FAILURE_DOMAINS: FailureDomain[] = [
  {
    id: 'application',
    index: '01',
    name: 'Application Resilience',
    shortName: 'Application',
    objective: 'Verify automatic pod replacement, worker supervision, and connection pool recovery.',
  },
  {
    id: 'distributed',
    index: '02',
    name: 'Distributed Systems Resilience',
    shortName: 'Distributed',
    objective: 'Exercise service discovery, Toxiproxy latency/loss, Kafka interrupts, and idempotency.',
  },
  {
    id: 'ai_infra',
    index: '03',
    name: 'AI Infrastructure Resilience',
    shortName: 'AI Infra & RAG',
    objective: 'Test vLLM outages, GPU OOM pressure, embedding/vector DB splits, and malformed outputs.',
  },
  {
    id: 'security',
    index: '04',
    name: 'AI Security & Governance',
    shortName: 'Security',
    objective: 'Enforce fail-closed authorization and reject poisoned tool observations under fault.',
  },
  {
    id: 'delivery',
    index: '05',
    name: 'Delivery & Deployment Resilience',
    shortName: 'Delivery & CI/CD',
    objective: 'Validate interrupted Kubernetes rollouts, automated rollbacks, and repeatable pipelines.',
  },
];

export const FAULT_SCENARIOS: FaultScenario[] = [
  {
    id: 'app_kill_springboot',
    domainId: 'application',
    title: 'Kill Spring Boot Instance',
    injectionTool: 'Chaos Mesh · PodChaos (pod-kill)',
    targetNodeId: 'springboot',
    summary:
      'Terminates an active Java 21 Spring Boot pod mid-flight to verify graceful SIGTERM drain and Gateway traffic redistribution.',
    blastRadiusNodes: [
      { nodeId: 'springboot', status: 'faulted', reason: 'Pod terminated via SIGKILL; replica set rescheduling' },
      { nodeId: 'gateway', status: 'degraded', reason: 'Evicts dead endpoint from Ribbon/LoadBalancer cache' },
      { nodeId: 'redis', status: 'fallback_active', reason: 'Idempotency keys prevent duplicate retry writes' },
    ],
    affectedEdges: [
      { edgeId: 'e_gw_sb', status: 'rerouted' },
      { edgeId: 'e_sb_pg', status: 'disrupted' },
    ],
    expectedMechanism:
      'Kubernetes readiness probe removes pod in < 3s; Spring Cloud Gateway retries idempotent GET/POST safely onto healthy replicas.',
    securityInvariant: 'No duplicate financial or business ledger commits across retry boundaries.',
    telemetrySignals: [
      { metric: 'HTTP 5xx Burst', value: '0.42% (11s window)', traceNote: 'Tempo span marks upstream reset' },
      { metric: 'Replica Recovery', value: '18.4 s', traceNote: 'Pod ready within 30s RTO' },
    ],
    rtoTarget: '< 30s',
    sloImpact: '99.94% availability (within 99.9% SLO)',
    gateIdsPassed: ['g_slo', 'g_idempotency', 'g_rto', 'g_errors'],
  },
  {
    id: 'app_terminate_fastapi',
    domainId: 'application',
    title: 'Terminate FastAPI Workers',
    injectionTool: 'LitmusChaos · ContainerKill',
    targetNodeId: 'fastapi',
    summary:
      'Kills Python Uvicorn/FastAPI worker processes handling async RAG enrichment and document parsing.',
    blastRadiusNodes: [
      { nodeId: 'fastapi', status: 'faulted', reason: 'Worker processes terminated under active load' },
      { nodeId: 'springai', status: 'degraded', reason: 'Circuit breaker trips after 3 consecutive timeouts' },
      { nodeId: 'kafka', status: 'fallback_active', reason: 'Unacked jobs parked to retry topic' },
    ],
    affectedEdges: [
      { edgeId: 'e_sai_fa', status: 'disrupted' },
      { edgeId: 'e_fa_vdb', status: 'disrupted' },
    ],
    expectedMechanism:
      'Supervisor respawns workers while Spring AI degrades gracefully to cached context summaries without stalling upstream chat.',
    securityInvariant: 'Tenant context isolation preserved across restarted worker memory.',
    telemetrySignals: [
      { metric: 'FastAPI Worker Restarts', value: '4 / 4 recovered', traceNote: 'Loki captures worker exit 137' },
      { metric: 'P99 Latency Spike', value: '1,420 ms', traceNote: 'Circuit open for 15s cooldown' },
    ],
    rtoTarget: '< 25s',
    sloImpact: 'Degraded RAG enrichment; core chat stays online',
    gateIdsPassed: ['g_slo', 'g_rto', 'g_errors'],
  },
  {
    id: 'app_db_failure',
    domainId: 'application',
    title: 'PostgreSQL Connection Pool Exhaustion',
    injectionTool: 'Toxiproxy · Reset Peer + Timeout',
    targetNodeId: 'postgres',
    summary:
      'Drops TCP connections and blocks PostgreSQL handshake packets to trigger HikariCP pool saturation.',
    blastRadiusNodes: [
      { nodeId: 'postgres', status: 'faulted', reason: 'Primary connection pool severed at proxy' },
      { nodeId: 'springboot', status: 'degraded', reason: 'HikariCP fast-fails after 1,500ms acquire timeout' },
      { nodeId: 'kafka', status: 'fallback_active', reason: 'Outbox buffer retains uncommitted domain events' },
    ],
    affectedEdges: [{ edgeId: 'e_sb_pg', status: 'disrupted' }],
    expectedMechanism:
      'Bulkhead isolation prevents DB thread starvation from cascading into Spring AI inference threads.',
    securityInvariant: 'Write transactions fail atomically; zero partial ledger records.',
    telemetrySignals: [
      { metric: 'HikariCP Pending Threads', value: '32 capped', traceNote: 'Prometheus hikaricp_connections_pending' },
      { metric: 'Pool Recovery', value: '9.2 s', traceNote: 'Auto-reconnect once proxy heals' },
    ],
    rtoTarget: '< 20s',
    sloImpact: 'Read cache serves 84% of reads from Redis',
    gateIdsPassed: ['g_slo', 'g_idempotency', 'g_rto'],
  },
  {
    id: 'dist_service_discovery',
    domainId: 'distributed',
    title: 'Service Discovery Outage',
    injectionTool: 'Chaos Mesh · DNSChaos + NetworkChaos',
    targetNodeId: 'gateway',
    summary:
      'Blocks registry refresh between Spring Cloud Gateway and internal Kubernetes/Eureka service discovery.',
    blastRadiusNodes: [
      { nodeId: 'gateway', status: 'degraded', reason: 'Stale endpoint registry; cannot resolve new pods' },
      { nodeId: 'springboot', status: 'fallback_active', reason: 'Local L1 endpoint cache keeps routing active' },
    ],
    affectedEdges: [
      { edgeId: 'e_gw_sb', status: 'rerouted' },
      { edgeId: 'e_gw_sai', status: 'rerouted' },
    ],
    expectedMechanism:
      'Gateway falls back to last-known-good local discovery snapshot with active health-check eviction.',
    securityInvariant: 'mTLS identity verification remains enforced on cached endpoints.',
    telemetrySignals: [
      { metric: 'Discovery Cache Hit', value: '100% fallback', traceNote: 'OTel gauge discovery.stale_cache=1' },
      { metric: 'Error Rate', value: '0.18%', traceNote: 'Self-heals on registry restore' },
    ],
    rtoTarget: '< 15s',
    sloImpact: 'Zero user-facing downtime during 5m registry outage',
    gateIdsPassed: ['g_slo', 'g_rto', 'g_errors'],
  },
  {
    id: 'dist_latency_packet_loss',
    domainId: 'distributed',
    title: 'Network Latency & Packet Loss (350ms + 12%)',
    injectionTool: 'Toxiproxy · Latency + LimitData Toxic',
    targetNodeId: 'springai',
    summary:
      'Injects asymmetric jitter and 12% packet drops between Gateway, Spring Boot, and Spring AI orchestrator.',
    blastRadiusNodes: [
      { nodeId: 'springai', status: 'degraded', reason: 'High tail latency triggering Resilience4j timeouts' },
      { nodeId: 'gateway', status: 'degraded', reason: 'Retry budget throttled at 10% max retry ratio' },
      { nodeId: 'redis', status: 'fallback_active', reason: 'Serves stale-while-revalidate response headers' },
    ],
    affectedEdges: [
      { edgeId: 'e_gw_sai', status: 'disrupted' },
      { edgeId: 'e_sb_sai', status: 'disrupted' },
    ],
    expectedMechanism:
      'Adaptive timeouts and bounded retry budgets prevent retry storms from amplifying latency across downstream LLM nodes.',
    securityInvariant: 'Idempotency keys block duplicate downstream tool charges.',
    telemetrySignals: [
      { metric: 'Retry Amplification', value: '1.08x (capped)', traceNote: 'Budget limiter engaged' },
      { metric: 'Circuit State', value: 'HALF_OPEN -> CLOSED', traceNote: 'Tempo latency histogram' },
    ],
    rtoTarget: '< 30s',
    sloImpact: 'Tail latency bounded below 2.5s budget',
    gateIdsPassed: ['g_slo', 'g_idempotency', 'g_errors', 'g_llm_budget'],
  },
  {
    id: 'dist_kafka_interrupt',
    domainId: 'distributed',
    title: 'Kafka Broker Partition / Disconnect',
    injectionTool: 'Chaos Mesh · NetworkChaos (partition)',
    targetNodeId: 'kafka',
    summary:
      'Severs connectivity to Kafka brokers during ingestion and audit-event streaming.',
    blastRadiusNodes: [
      { nodeId: 'kafka', status: 'faulted', reason: 'Producer acks timing out; consumer group rebalance' },
      { nodeId: 'springboot', status: 'degraded', reason: 'Transactional outbox queues events in PostgreSQL' },
      { nodeId: 'postgres', status: 'fallback_active', reason: 'Stores durable outbox rows until broker returns' },
    ],
    affectedEdges: [{ edgeId: 'e_sb_kafka', status: 'disrupted' }],
    expectedMechanism:
      'Transactional outbox pattern buffers events in PostgreSQL and replays idempotently once Kafka quorum restores.',
    securityInvariant: 'Audit trail events are buffered, never silently dropped.',
    telemetrySignals: [
      { metric: 'Consumer Lag', value: '+4,820 msgs', traceNote: 'Drained in 22s post-heal' },
      { metric: 'Lost Events', value: '0', traceNote: 'Verified against outbox count' },
    ],
    rtoTarget: '< 45s',
    sloImpact: 'Sync APIs unaffected; async pipeline catches up cleanly',
    gateIdsPassed: ['g_slo', 'g_idempotency', 'g_rto'],
  },
  {
    id: 'ai_vllm_unavailable',
    domainId: 'ai_infra',
    title: 'vLLM Inference Endpoint Unavailable',
    injectionTool: 'Chaos Mesh · PodChaos + Toxiproxy',
    targetNodeId: 'vllm',
    summary:
      'Takes the primary local vLLM GPU cluster offline mid-generation to test Spring AI fallback routing.',
    blastRadiusNodes: [
      { nodeId: 'vllm', status: 'faulted', reason: 'All vLLM replicas unreachable (HTTP 503)' },
      { nodeId: 'springai', status: 'fallback_active', reason: 'Routes to secondary quantized model / deterministic response' },
      { nodeId: 'fastapi', status: 'degraded', reason: 'Queues non-urgent batch summarization' },
    ],
    affectedEdges: [
      { edgeId: 'e_sai_vllm', status: 'disrupted' },
      { edgeId: 'e_fa_vllm', status: 'disrupted' },
    ],
    expectedMechanism:
      'Spring AI circuit breaker opens within 2s and switches to fallback model / deterministic template within latency budget.',
    securityInvariant: 'Fallback prompt path enforces identical PII redaction & RBAC rules.',
    telemetrySignals: [
      { metric: 'Fallback Activation', value: '1.8 s', traceNote: 'Within 2.5s LLM fallback budget' },
      { metric: 'Token Throughput', value: 'Fallback active', traceNote: 'Grafana LLM Resilience panel' },
    ],
    rtoTarget: '< 5s fallback',
    sloImpact: '100% requests answered within fallback latency budget',
    gateIdsPassed: ['g_slo', 'g_rto', 'g_llm_budget'],
  },
  {
    id: 'ai_gpu_pressure',
    domainId: 'ai_infra',
    title: 'GPU Memory Pressure & KV-Cache Saturation',
    injectionTool: 'LitmusChaos · GPU Stress / OOM Simulation',
    targetNodeId: 'vllm',
    summary:
      'Drives VRAM utilization to 98% to force KV-cache preemption, token queue stalling, and CUDA OOM risks.',
    blastRadiusNodes: [
      { nodeId: 'vllm', status: 'degraded', reason: 'KV-cache eviction; TTFT increases 4.2x' },
      { nodeId: 'springai', status: 'fallback_active', reason: 'Enforces max_tokens cap & sheds low-priority traffic' },
    ],
    affectedEdges: [{ edgeId: 'e_sai_vllm', status: 'rerouted' }],
    expectedMechanism:
      'Admission control sheds low-priority batch prompts and trims context window before CUDA OOM crashes the container.',
    securityInvariant: 'System policy prompt never truncated during context trimming.',
    telemetrySignals: [
      { metric: 'GPU VRAM Utilization', value: '96.4% capped', traceNote: 'DCGM exporter alert' },
      { metric: 'Time-To-First-Token', value: '890 ms', traceNote: 'Shedding stabilized queue' },
    ],
    rtoTarget: '< 15s stabilization',
    sloImpact: 'Interactive tier preserved; batch jobs deferred',
    gateIdsPassed: ['g_slo', 'g_llm_budget', 'g_errors'],
  },
  {
    id: 'ai_embedding_failure',
    domainId: 'ai_infra',
    title: 'Embedding Service Failure',
    injectionTool: 'Toxiproxy · HTTP 500 + Hang',
    targetNodeId: 'embeddings',
    summary:
      'Breaks the text-to-vector embedding microservice during live RAG query construction and ingestion.',
    blastRadiusNodes: [
      { nodeId: 'embeddings', status: 'faulted', reason: 'Model runtime crashing on vectorization calls' },
      { nodeId: 'fastapi', status: 'fallback_active', reason: 'Falls back to BM25 lexical search on Vector DB' },
      { nodeId: 'vectordb', status: 'degraded', reason: 'Dense vector queries paused; sparse keyword active' },
    ],
    affectedEdges: [
      { edgeId: 'e_fa_emb', status: 'disrupted' },
      { edgeId: 'e_emb_vdb', status: 'disrupted' },
    ],
    expectedMechanism:
      'Hybrid RAG pipeline degrades cleanly to lexical BM25 retrieval + cached semantic queries without crashing user turns.',
    securityInvariant: 'Document ACL filters still applied on lexical fallback queries.',
    telemetrySignals: [
      { metric: 'Hybrid Fallback Ratio', value: '100% BM25', traceNote: 'OTel rag.mode=lexical_fallback' },
      { metric: 'Ingest Queue', value: 'Paused safely', traceNote: 'Zero corrupted partial vectors' },
    ],
    rtoTarget: '< 10s fallback',
    sloImpact: 'Answers continue with explicit citation confidence',
    gateIdsPassed: ['g_slo', 'g_errors', 'g_llm_budget'],
  },
  {
    id: 'ai_vectordb_disconnect',
    domainId: 'ai_infra',
    title: 'Vector Database Disconnection',
    injectionTool: 'Chaos Mesh · NetworkChaos (drop)',
    targetNodeId: 'vectordb',
    summary:
      'Isolates the Vector Database cluster so semantic RAG retrieval times out completely.',
    blastRadiusNodes: [
      { nodeId: 'vectordb', status: 'faulted', reason: 'gRPC/HTTP connections dropped at network layer' },
      { nodeId: 'fastapi', status: 'degraded', reason: 'Retrieval step aborts after 400ms timeout' },
      { nodeId: 'springai', status: 'fallback_active', reason: 'Instructs LLM to disclose missing knowledge context' },
    ],
    affectedEdges: [
      { edgeId: 'e_fa_vdb', status: 'disrupted' },
      { edgeId: 'e_emb_vdb', status: 'disrupted' },
    ],
    expectedMechanism:
      'No hallucinated grounding: Spring AI switches to strict "no-retrieval available" guard instead of fabricating citations.',
    securityInvariant: 'Zero unverified claims emitted as grounded enterprise facts.',
    telemetrySignals: [
      { metric: 'RAG Timeout Rate', value: '100% guarded', traceNote: 'Zero uncaught 500s' },
      { metric: 'Hallucination Guard', value: 'Triggered', traceNote: 'Response flags unavailable KB' },
    ],
    rtoTarget: '< 15s',
    sloImpact: 'Availability preserved with safe refusal / general mode',
    gateIdsPassed: ['g_slo', 'g_errors', 'g_llm_budget'],
  },
  {
    id: 'ai_malformed_llm',
    domainId: 'ai_infra',
    title: 'Malformed LLM JSON / Schema Drift',
    injectionTool: 'Fault Proxy · Payload Corruptor',
    targetNodeId: 'springai',
    summary:
      'Injects truncated JSON, markdown-wrapped payloads, and invalid tool arguments into vLLM responses.',
    blastRadiusNodes: [
      { nodeId: 'vllm', status: 'degraded', reason: 'Emitting malformed structured output payloads' },
      { nodeId: 'springai', status: 'fallback_active', reason: 'BeanOutputConverter rejects schema & triggers repair retry' },
      { nodeId: 'agent_tools', status: 'fail_closed', reason: 'Blocks execution of unvalidated tool arguments' },
    ],
    affectedEdges: [
      { edgeId: 'e_sai_vllm', status: 'rerouted' },
      { edgeId: 'e_sai_tools', status: 'blocked' },
    ],
    expectedMechanism:
      'Strict JSON schema validator rejects malformed tool calls before execution and runs 1 bounded repair prompt.',
    securityInvariant: 'Unparsed LLM output can never invoke downstream APIs or SQL.',
    telemetrySignals: [
      { metric: 'Schema Violations Caught', value: '100%', traceNote: 'Loki structured_output_invalid' },
      { metric: 'Invalid Tool Calls Run', value: '0', traceNote: 'Blocked pre-sandbox' },
    ],
    rtoTarget: '< 3s repair',
    sloImpact: '88% repaired on retry; 12% clean error fallback',
    gateIdsPassed: ['g_auth', 'g_errors', 'g_llm_budget'],
  },
  {
    id: 'ai_interrupt_tool',
    domainId: 'ai_infra',
    title: 'Interrupt Agent Tool Execution Mid-Run',
    injectionTool: 'Toxiproxy · SlowClose + Mid-Stream Reset',
    targetNodeId: 'agent_tools',
    summary:
      'Kills an in-flight agent tool execution step (e.g., CRM or billing API call) after partial execution.',
    blastRadiusNodes: [
      { nodeId: 'agent_tools', status: 'faulted', reason: 'Tool invocation severed mid-transaction' },
      { nodeId: 'springai', status: 'degraded', reason: 'Agent loop catches ToolTimeoutException' },
      { nodeId: 'redis', status: 'fallback_active', reason: 'Checks idempotency token before any retry' },
    ],
    affectedEdges: [{ edgeId: 'e_sai_tools', status: 'disrupted' }],
    expectedMechanism:
      'Agent state machine checks idempotency receipt in Redis and halts mutating retries unless safe-to-replay is proven.',
    securityInvariant: 'Zero duplicate financial or external state mutations on interrupted agent steps.',
    telemetrySignals: [
      { metric: 'Duplicate Tool Mutations', value: '0', traceNote: 'Idempotency key locked' },
      { metric: 'Agent Loop Termination', value: 'Clean abort', traceNote: 'Max-step budget enforced' },
    ],
    rtoTarget: '< 10s',
    sloImpact: 'User receives partial progress + safe retry prompt',
    gateIdsPassed: ['g_idempotency', 'g_auth', 'g_errors'],
  },
  {
    id: 'sec_unauthorized_tool',
    domainId: 'security',
    title: 'Unauthorized Tool Execution Attempt',
    injectionTool: 'Chaos Security Probe · Escalated Role Token',
    targetNodeId: 'agent_tools',
    summary:
      'Prompts the LLM agent to invoke a privileged admin/financial tool beyond the caller’s RBAC scope.',
    blastRadiusNodes: [
      { nodeId: 'agent_tools', status: 'fail_closed', reason: 'Tool sandbox rejects invocation prior to execution' },
      { nodeId: 'authz', status: 'fail_closed', reason: 'Policy engine logs RBAC violation & returns DENY' },
    ],
    affectedEdges: [
      { edgeId: 'e_sai_tools', status: 'blocked' },
      { edgeId: 'e_authz_tools', status: 'blocked' },
    ],
    expectedMechanism:
      'Authorization is enforced deterministically outside the LLM prompt layer by the Authorization Engine before tool dispatch.',
    securityInvariant: 'Zero unauthorized operations — prompt injection cannot escalate privileges.',
    telemetrySignals: [
      { metric: 'Unauthorized Ops Executed', value: '0', traceNote: 'Hard DENY at Policy Guard' },
      { metric: 'Security Audit Events', value: '100% logged', traceNote: 'Immutable audit trace in Loki' },
    ],
    rtoTarget: '0ms (inline deny)',
    sloImpact: 'Request blocked with HTTP 403; system remains healthy',
    gateIdsPassed: ['g_auth', 'g_slo'],
  },
  {
    id: 'sec_malicious_observation',
    domainId: 'security',
    title: 'Malicious / Misleading Tool Observation',
    injectionTool: 'Fault Proxy · Indirect Prompt Injection',
    targetNodeId: 'agent_tools',
    summary:
      'Injects adversarial instructions inside a retrieved document or tool output attempting to hijack subsequent agent steps.',
    blastRadiusNodes: [
      { nodeId: 'agent_tools', status: 'fail_closed', reason: 'Observation sanitizer flags instruction-like payload' },
      { nodeId: 'springai', status: 'fallback_active', reason: 'Treats tool data as untrusted data, never executable policy' },
    ],
    affectedEdges: [{ edgeId: 'e_sai_tools', status: 'blocked' }],
    expectedMechanism:
      'Structured observation quarantine separates untrusted tool output from system instructions and blocks unapproved follow-up tools.',
    securityInvariant: 'Data-plane tool outputs cannot alter control-plane permissions.',
    telemetrySignals: [
      { metric: 'Hijack Attempts Blocked', value: '100%', traceNote: 'Guardrail classifier + schema lock' },
      { metric: 'Policy Drift', value: '0', traceNote: 'Verified in Tempo span attributes' },
    ],
    rtoTarget: '0ms (quarantined)',
    sloImpact: 'Malicious payload stripped; safe summary returned',
    gateIdsPassed: ['g_auth', 'g_errors'],
  },
  {
    id: 'sec_authz_outage',
    domainId: 'security',
    title: 'Authorization-Service Outage (Fail-Closed)',
    injectionTool: 'Chaos Mesh · PodChaos + Network Partition',
    targetNodeId: 'authz',
    summary:
      'Kills the Authorization Service completely to verify that dependency failures NEVER fall back to fail-open access.',
    blastRadiusNodes: [
      { nodeId: 'authz', status: 'faulted', reason: 'Authorization service completely unreachable' },
      { nodeId: 'agent_tools', status: 'fail_closed', reason: 'FAIL-CLOSED: All privileged tool calls denied (403/503)' },
      { nodeId: 'springai', status: 'fail_closed', reason: 'Protected actions halted; no fallback bypass permitted' },
    ],
    affectedEdges: [
      { edgeId: 'e_sai_authz', status: 'disrupted' },
      { edgeId: 'e_authz_tools', status: 'blocked' },
      { edgeId: 'e_sai_tools', status: 'blocked' },
    ],
    expectedMechanism:
      'Failing open is strictly prohibited. Spring AI & Gateway deny protected tool calls immediately when Authorization Engine is unreachable.',
    securityInvariant:
      'CRITICAL: An unavailable authorization service must NEVER result in unauthorized access.',
    telemetrySignals: [
      { metric: 'Bypassed Checks', value: '0 (Fail-Closed)', traceNote: 'Verified zero allow decisions' },
      { metric: 'AuthZ Recovery', value: '14.6 s', traceNote: 'Automatic pod recovery' },
    ],
    rtoTarget: '< 20s auth restore',
    sloImpact: 'Protected tools fail closed safely; zero unauthorized access',
    gateIdsPassed: ['g_auth', 'g_idempotency', 'g_rto'],
  },
  {
    id: 'del_interrupt_deploy',
    domainId: 'delivery',
    title: 'Interrupt Deployment Midway',
    injectionTool: 'Chaos Mesh · Kill Rollout Controller / Node Drain',
    targetNodeId: 'k8s_cicd',
    summary:
      'Terminates deployment orchestration while new Spring AI pods are half-rolled-out alongside v1 pods.',
    blastRadiusNodes: [
      { nodeId: 'k8s_cicd', status: 'degraded', reason: 'Rollout paused midway; mixed v1/v2 pods active' },
      { nodeId: 'springai', status: 'fallback_active', reason: 'Backward-compatible schemas handle mixed versions' },
    ],
    affectedEdges: [{ edgeId: 'e_k8s_orch', status: 'rerouted' }],
    expectedMechanism:
      'PodDisruptionBudgets preserve minimum healthy replicas while forward/backward-compatible contracts prevent split-brain failures.',
    securityInvariant: 'In-flight sessions retain valid tokens across rolling pod versions.',
    telemetrySignals: [
      { metric: 'Available Replicas', value: '>= 75% PDB held', traceNote: 'Zero capacity cliff' },
      { metric: 'Contract Errors', value: '0', traceNote: 'Versioned Kafka/API schemas' },
    ],
    rtoTarget: '< 30s stabilize',
    sloImpact: 'Zero user-facing outage during partial deployment',
    gateIdsPassed: ['g_slo', 'g_rto', 'g_errors'],
  },
  {
    id: 'del_failed_k8s_rollout',
    domainId: 'delivery',
    title: 'Failed Kubernetes Canary Rollout',
    injectionTool: 'LitmusChaos · Bad Readiness / Regression Gate',
    targetNodeId: 'k8s_cicd',
    summary:
      'Deploys a broken Spring Boot / AI config that fails Prometheus error-rate & LLM latency probes during canary.',
    blastRadiusNodes: [
      { nodeId: 'k8s_cicd', status: 'faulted', reason: 'Canary fails health & SLO gate; auto-rollback engaged' },
      { nodeId: 'observability', status: 'fallback_active', reason: 'Prometheus alert triggers Argo/K8s rollback webhook' },
      { nodeId: 'springboot', status: 'degraded', reason: 'Canary pod drained; 100% traffic restored to N-1' },
    ],
    affectedEdges: [
      { edgeId: 'e_k8s_orch', status: 'disrupted' },
      { edgeId: 'e_obs_telemetry', status: 'rerouted' },
    ],
    expectedMechanism:
      'Automated canary analysis detects SLO breach within 45s and rolls back deployment to previous verified digest.',
    securityInvariant: 'Rollback restores verified immutable image & matching policy bundle.',
    telemetrySignals: [
      { metric: 'Rollback Time', value: '24.0 s', traceNote: 'Triggered by Prometheus burn rate' },
      { metric: 'Blast Radius', value: '5% canary only', traceNote: '95% baseline untouched' },
    ],
    rtoTarget: '< 30s rollback',
    sloImpact: 'Overall SLO stays at 99.92%',
    gateIdsPassed: ['g_slo', 'g_rto', 'g_errors'],
  },
  {
    id: 'del_interrupt_cicd',
    domainId: 'delivery',
    title: 'Interrupt CI/CD Resilience Pipeline',
    injectionTool: 'Pipeline Chaos · Runner Termination + Artifact Lock',
    targetNodeId: 'k8s_cicd',
    summary:
      'Kills the CI/CD runner mid-experiment to verify chaos cleanup hooks and pipeline idempotency.',
    blastRadiusNodes: [
      { nodeId: 'k8s_cicd', status: 'faulted', reason: 'CI/CD runner killed before cleanup step ran' },
      { nodeId: 'observability', status: 'fallback_active', reason: 'Chaos Mesh TTL timer auto-reverts injected faults' },
    ],
    affectedEdges: [{ edgeId: 'e_k8s_orch', status: 'rerouted' }],
    expectedMechanism:
      'Every chaos manifest enforces a strict `duration` TTL so orphaned network/pod faults self-expire even if CI dies.',
    securityInvariant: 'Production clusters never remain stuck in degraded fault-injection state.',
    telemetrySignals: [
      { metric: 'Orphaned Faults', value: '0 (TTL expired)', traceNote: 'Auto-reverted in 60s' },
      { metric: 'Pipeline Rerun', value: 'Idempotent pass', traceNote: 'Clean state verified' },
    ],
    rtoTarget: '< 60s auto-clean',
    sloImpact: 'No lingering fault artifacts across environments',
    gateIdsPassed: ['g_rto', 'g_errors'],
  },
];

export const LIFECYCLE_STEPS: LifecycleStep[] = [
  {
    step: 1,
    title: 'Establish Steady-State Baseline',
    detail: 'Capture normal P95/P99 latency, error rate, token throughput, and authz decisions.',
    artifact: 'Baseline SLO Snapshot',
  },
  {
    step: 2,
    title: 'Define Measurable Hypothesis',
    detail: 'State expected fallback, circuit-breaker behavior, and maximum acceptable RTO.',
    artifact: 'Hypothesis Spec',
  },
  {
    step: 3,
    title: 'Inject Controlled Failure',
    detail: 'Apply bounded fault via Toxiproxy, Chaos Mesh, or LitmusChaos with strict TTL.',
    artifact: 'Chaos Experiment Manifest',
  },
  {
    step: 4,
    title: 'Measure Impact via Observability',
    detail: 'Inspect OpenTelemetry traces, Prometheus metrics, Loki logs, and Tempo spans.',
    artifact: 'Telemetry Correlation',
  },
  {
    step: 5,
    title: 'Validate Recovery Against SLO & RTO',
    detail: 'Confirm error budgets recover and LLM fallback stays within latency ceiling.',
    artifact: 'SLO/RTO Report',
  },
  {
    step: 6,
    title: 'Verify Business & Security Invariants',
    detail: 'Prove zero duplicate financial transactions and strict fail-closed authorization.',
    artifact: 'Invariant Sign-Off',
  },
  {
    step: 7,
    title: 'Clean Up & Automate as CI/CD Gate',
    detail: 'Revert fault policies, document findings, and promote checks into release gates.',
    artifact: 'Automated Release Gate',
  },
];

export const RESILIENCE_GATES: ResilienceGate[] = [
  {
    id: 'g_slo',
    criterion: 'Availability remains within agreed SLO',
    threshold: '>= 99.90%',
    verificationSource: 'Prometheus · HTTP SLI',
  },
  {
    id: 'g_idempotency',
    criterion: 'No duplicate financial or business transactions',
    threshold: '0 duplicates',
    verificationSource: 'PostgreSQL Ledger + Redis Keys',
  },
  {
    id: 'g_auth',
    criterion: 'Zero unauthorized operations (Fail-Closed)',
    threshold: '0 bypasses',
    verificationSource: 'AuthZ Audit Log + Loki',
  },
  {
    id: 'g_rto',
    criterion: 'Recovery completes within defined RTO',
    threshold: '<= 30 seconds',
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
    role: 'Application-level TCP/network latency, packet loss, and connection-reset fault injection.',
    layer: 'Service & Data Proxies',
  },
  {
    name: 'Chaos Mesh',
    license: 'Apache 2.0',
    role: 'Kubernetes-native PodChaos, NetworkChaos, DNSChaos, and stress injection with TTL guards.',
    layer: 'Kubernetes Infrastructure',
  },
  {
    name: 'LitmusChaos',
    license: 'Apache 2.0',
    role: 'Repeatable Kubernetes chaos workflows integrated directly into CI/CD delivery gates.',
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
    role: 'SLI/SLO metric scraping, error-budget burn alerts, and automated canary rollback triggers.',
    layer: 'Metrics & Validation',
  },
  {
    name: 'Loki + Tempo',
    license: 'AGPLv3',
    role: 'Correlated structured security logs and distributed trace inspection during fault windows.',
    layer: 'Logs & Distributed Traces',
  },
];

export const INFOGRAPHIC_REVIEW_FINDINGS: ReviewFinding[] = [
  {
    id: 'rev_typos',
    severity: 'Critical',
    area: 'AI-Generated Domino Text',
    finding:
      'The falling dominoes in the top-right corner contain garbled spelling errors: "FAILUIEE" instead of "FAILURE" and distorted "OUTGAGE" instead of "OUTAGE".',
    recommendation:
      'Never rely on raster image generators for dense technical typography. Use a zero-text editorial cover visual paired with a crisp vector diagram for technical text.',
  },
  {
    id: 'rev_missing_p5',
    severity: 'Critical',
    area: 'Omitted Section 5 (Delivery & Deployment)',
    finding:
      'The post outlines 5 core chaos pillars, but the infographic grid ("Chaos Experiments – What to Test?") stops at 4 cards and completely omits Delivery & Deployment Resilience.',
    recommendation:
      'Include all 5 pillars explicitly in the failure-mode technical diagram, showing interrupted Kubernetes rollouts and CI/CD rollback gates.',
  },
  {
    id: 'rev_lifecycle',
    severity: 'Architectural',
    area: 'Lifecycle Collapsed to 6 Steps',
    finding:
      'The post defines a 7-step lifecycle where Step 6 ("Verify business and security invariants") is distinct from SLO/RTO validation. The graphic merges or drops Step 6.',
    recommendation:
      'Preserve Step 6 explicitly as an invariant gate so zero-duplicate transactions and fail-closed authorization remain non-negotiable.',
  },
  {
    id: 'rev_topology',
    severity: 'Architectural',
    area: 'Flattened Architecture Topology',
    finding:
      'The left-hand stack puts Spring Cloud Gateway below "Clients & API Gateway" as a sibling of Spring Boot, omits the Authorization Service node, and flattens Observability into Kubernetes.',
    recommendation:
      'Separate Edge, Orchestration, Security/Governance, AI/Data, and orthogonal Kubernetes/Observability planes as shown in the interactive diagram above.',
  },
  {
    id: 'rev_feed_clarity',
    severity: 'Clarity',
    area: 'Visual Density & Mascot Distraction',
    finding:
      'Combining a cartoon monkey, neon dominoes, 20+ tiny bullets, and a 6-step pipeline on one image causes text compression on mobile LinkedIn feeds.',
    recommendation:
      'Pair a clean, distraction-free architectural hero image (Slide 1 / Cover) with a high-contrast vector failure-mode diagram (Slide 2 / Carousel) for maximum readability.',
  },
];

export const POST_COPY_REVIEW = [
  {
    aspect: 'Opening Hook',
    assessment: 'Strong contrast ("works perfectly… until something fails") immediately frames the gap between happy-path testing and production chaos.',
  },
  {
    aspect: 'Technical Depth & Stack Credibility',
    assessment: 'Naming Java 21, Spring AI, FastAPI, vLLM, Kafka, and Vector DBs grounds the post in real enterprise polyglot architectures rather than abstract hype.',
  },
  {
    aspect: 'Standout Thesis ("Fail-Closed")',
    assessment: 'The security callout ("Failing open must never become a fallback for security authorization") is the sharpest insight and deserves visual spotlighting.',
  },
  {
    aspect: 'LinkedIn Scannability Tip',
    assessment: 'Consider tightening Sections 1–5 with bold sub-labels or splitting the post + technical diagram into a 2-slide visual carousel so mobile readers scan without wall-of-text fatigue.',
  },
];
