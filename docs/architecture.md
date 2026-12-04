# Reference architecture

The six planes describe a proposed enterprise system. The prototype runs in the browser and renders the topology and scenarios from a TypeScript catalog. It includes no backend, infrastructure manifests, component clients, or live telemetry.

| Plane | Responsibility and representative paths |
| --- | --- |
| Edge and ingress | Clients enter through Spring Cloud Gateway. Routes resolve destinations through one configured service discovery provider. A warm, bounded endpoint cache and health checks are prerequisites for the modeled discovery fallback. |
| Application and orchestration | Java 21 and Spring Boot own business operations. Spring AI orchestrates inference and tool proposals. Python services (FastAPI or Django) handle retrieval and indexing jobs. Deadlines, bulkheads, and a bounded retry budget limit cascading failure. |
| Security and governance | The authorization engine serves policy decisions. Both the application and the sandbox call it at their respective enforcement boundaries. The sandbox requires an explicit applicable allow before dispatch. A tool response cannot change privileges. |
| AI inference and data | Spring AI and Python can call vLLM. Python obtains embeddings, then indexes or queries the vector store. The embedding service produces vectors. Retrieval ACLs and explicit grounding status also apply in fallback. |
| Transactions and events | PostgreSQL owns durable business and outbox records. Redis supports cache and retry hints. Spring Boot publishes committed events to Kafka, and Python workers can consume enrichment jobs. Duplicate deliveries are reconciled against durable business or tool records. |
| Infrastructure, delivery, and observability | Kubernetes reconciles workload changes. A configured release controller owns canary decisions and rollback. OpenTelemetry instruments services, Prometheus collects metrics, Grafana presents them, Loki stores logs, and Tempo stores traces. The diagram shows a representative telemetry edge. |

```mermaid
flowchart LR
  client[Clients] --> gateway[Spring Cloud Gateway]
  gateway --> discovery[Service discovery]
  gateway --> business[Spring Boot]
  gateway --> orchestrator[Spring AI]
  business --> orchestrator
  orchestrator --> workers[Python AI services]
  orchestrator --> policy[Authorization engine]
  orchestrator <-->|Check proposals and observations| sandbox[Tool sandbox]
  sandbox <-->|Host MCP client| mcp[MCP server]
  mcp <-->|Authorized domain calls| business
  sandbox -->|Independent decision| policy
  orchestrator --> inference[vLLM]
  workers --> inference
  workers --> embed[Embedding service]
  workers --> vector[Vector database]
  business --> pg[PostgreSQL ledger and outbox]
  business --> cache[Redis]
  business --> kafka[Kafka]
  workers -->|Consume enrichment jobs| kafka
  delivery[Kubernetes and release control] --> business
  delivery --> orchestrator
  orchestrator -->|Representative OTel signals| telemetry[Observability]
```

## Enterprise AI Architecture series

The six deployment planes describe where dependencies live. The following responsibilities span those planes.

- **Inference Stack** generates and decodes tokens, including proposed tool calls. It manages KV-cache and GPU memory.
- **Agent Harness** assembles context, runs the loop, stores task state, routes tools and resumes checkpoints.
- **Enterprise Services** own APIs, databases, domain logic, transaction integrity and authoritative receipts.
- **Enterprise Governance** applies across all three and their boundaries, including fallback, retry and resume.

### Bidirectional trust

**Proposal ≠ Authorization. Tool Output ≠ Trusted Instruction.** The inspector projects synthetic decisions. Real enforcement belongs at the relevant service, dispatch and context boundaries.

| Control | Required behavior | Evidence to reconcile |
| --- | --- | --- |
| Identity-Bound Authorization | Require valid arguments and a current explicit allow for caller, agent, delegated scope, tenant, resource and action. Deny on unavailable policy. | Decision, dispatch and service receipt |
| Action-Bound Approval | Bind required approval to exact action, canonical payload and relevant business state. A material change invalidates it. Obtain fresh authorization and approval. | Approved and effective bindings, identity, expiry and decision history |
| Tool-Output Validation | Check provenance, schema, content and policy before context admission. Quarantine failures. Validated data stays subordinate to instructions. | Source, validation decision and admission record |
| Continuous Authorization & Audit | Check every sensitive operation again. Correlate decisions, approvals, retries, dispatches and effects with minimal disclosure. | Trace, audit and durable records, including denied paths |

### MCP + Enterprise APIs

Layer 1 is Enterprise Services & Domain. Layer 2 is the MCP Interoperability Layer for clients, servers, tools, resources and prompts. Layer 3 is AI Host & Orchestration, including the harness and its client. Cross-cutting enterprise controls apply on every hop. MCP annotations, metadata, returned payloads and RAG records all start untrusted.

The [July 2026 Streamable HTTP profile](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) has no protocol-level sessions. Applications explicitly manage workflow state, identity propagation, request correlation and distributed tracing. Backend policy still governs each operation.

### Confidential AI

The [two-flow sequence](../public/media/post-3-attested-ai-loop.gif) is an illustrative reference design. It makes no claim about independently verified OpenAI internals.

**Flow A · Synchronous Private Inference.** The client sends a fresh nonce through an untrusted routing edge. Verify the signed hardware quote, trust chain, approved TEE measurements and binding of nonce to the ephemeral TLS public key. Pin that key and verify possession before sending protected input. The edge relays the end-to-end encrypted TLS 1.3 prompt and response stream without key access. A failed verification withholds the prompt.

**Flow B · Asynchronous Private Safety Processing.** Encrypt selected records and write them asynchronously to customer-controlled regional storage without blocking inference. The customer controls keys and access. Independently attest the separate Safety Review Runtime and authorize key release. Humans have no access to protected content. Only bounded safety signals and approved operational metadata may leave as plaintext Output A. Detailed Output B returns encrypted to customer-controlled storage.

Measure review lag independently. Review may inform a future decision. Each protected action requires synchronous authorization, and review timing cannot guarantee a next-turn cutoff. The Zero Trust overlay covers identity, attestation, key binding, least privilege, data minimization, retention and access governance.

## How the model represents failures

A scenario declares its directly affected component and the downstream responses and links to show. The engine applies those annotations over the nominal topology. The topology does not infer cascading failures, model time, or calculate SLOs from sample values. A node or link left nominal has no impact annotated for the selection. An omitted gate is **NOT EVALUATED**.

- A lost pod and graceful termination are separate cases. Recovery depends on healthy replicas, endpoint convergence, and safe replay.
- Database loss constrains writes. A read cache may preserve some eligible requests. It cannot commit an outbox while the database is unavailable.
- Kafka loss may leave synchronous operations available if the database still commits business and outbox records atomically. Delivery and deduplication still need validation.
- Whole-pool vLLM loss may activate a permitted fallback for eligible traffic. A partial stream needs an explicit abort or restart, and recovery of the primary pool is a separate measurement.
- A failed policy lookup blocks protected actions. A successfully delivered denial is distinct from a broken policy link.
- Interrupting delivery does not stop a Kubernetes controller from reconciling. A stalled Deployment reports status. Automatic rollback is an explicit responsibility of the configured release controller. [Kubernetes Deployment documentation](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#failed-deployment)

References: [Spring Boot](https://spring.io/projects/spring-boot), [Spring Cloud Gateway](https://spring.io/projects/spring-cloud-gateway), [Spring AI](https://spring.io/projects/spring-ai), [vLLM](https://docs.vllm.ai/), and [OpenTelemetry](https://opentelemetry.io/docs/).
