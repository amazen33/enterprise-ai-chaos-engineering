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
  orchestrator -->|Proposed action| sandbox[Tool sandbox]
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

## How the model represents failures

A scenario declares its directly affected component and the downstream responses and links to show. The engine applies those annotations over the nominal topology. The topology does not infer cascading failures, model time, or calculate SLOs from sample values. A node or link left nominal has no impact annotated for the selection. An omitted gate is **NOT EVALUATED**.

- A lost pod and graceful termination are separate cases. Recovery depends on healthy replicas, endpoint convergence, and safe replay.
- Database loss constrains writes. A read cache may preserve some eligible requests. It cannot commit an outbox while the database is unavailable.
- Kafka loss may leave synchronous operations available if the database still commits business and outbox records atomically. Delivery and deduplication still need validation.
- Whole-pool vLLM loss may activate a permitted fallback for eligible traffic. A partial stream needs an explicit abort or restart, and recovery of the primary pool is a separate measurement.
- A failed policy lookup blocks protected actions. A successfully delivered denial is distinct from a broken policy link.
- Interrupting delivery does not stop a Kubernetes controller from reconciling. A stalled Deployment reports status. Automatic rollback is an explicit responsibility of the configured release controller. [Kubernetes Deployment documentation](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#failed-deployment)

References: [Spring Boot](https://spring.io/projects/spring-boot), [Spring Cloud Gateway](https://spring.io/projects/spring-cloud-gateway), [Spring AI](https://spring.io/projects/spring-ai), [vLLM](https://docs.vllm.ai/), and [OpenTelemetry](https://opentelemetry.io/docs/).
