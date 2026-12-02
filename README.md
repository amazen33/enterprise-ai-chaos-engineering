# Enterprise AI Chaos Engineering

**Architecture Blueprint & Resilience Lab** is an interactive reference architecture for designing and discussing failure scenarios in distributed AI platforms. The initial release, **v0.1.0**, is a browser-based modeling prototype.

[Open the live lab](https://chaos.amazen33.dev/)

Select a scenario to inspect the affected nodes and dependency paths, proposed experiment method, resilience mechanism, invariant, and illustrative metrics. The diagram starts in the nominal model state and can be downloaded as a standalone SVG.

The [agentic AI architecture diagrams](https://chaos.amazen33.dev/#agentic-architecture) connect MCP, enterprise APIs, inference, and governance to modeled authorization, tool execution, and recovery scenarios.

The [attested enclave sequence](https://chaos.amazen33.dev/#attested-enclave) illustrates quote-bound TLS, customer-controlled encrypted storage, and a separate attested review workload with two governed outputs. The section lists evidence to collect from a real deployment.

## Implementation scope

The React and TypeScript app projects pre-authored scenario data onto a reference topology. Selecting a scenario runs no experiment, deploys no infrastructure, and sends no requests to an AI API. Metrics, recovery times, and targets are illustrative. An **EXPECTED PASS** records an authored hypothesis. **NOT EVALUATED** means the model makes no pass claim for that gate. Runtime evidence is unavailable in this release.

## Reference architecture and failure domains

The [architecture guide](docs/architecture.md) describes six planes: edge and ingress, application and orchestration, security and governance, AI inference and data, transactions and events, and infrastructure, delivery, and observability. The reference stack includes Java 21 with Spring Boot, Spring Cloud Gateway, Spring AI, Python services (FastAPI or Django), vLLM, PostgreSQL, Redis, Kafka, a vector database, Kubernetes, and OpenTelemetry with Prometheus, Grafana, Loki, and Tempo. The implemented stack is React, TypeScript, Vite, Tailwind CSS, and Node's test runner through tsx.

| Failure domain | Modeled examples |
| --- | --- |
| Application | Spring Boot pod loss, FastAPI worker loss, PostgreSQL connectivity and connection pool exhaustion |
| Distributed systems | Discovery failure, network delay and packet loss, Kafka partition, retry budgets and durable outbox |
| AI infrastructure and RAG | vLLM outage and fallback, GPU pressure, embedding failure, vector store loss, malformed responses, interrupted tool calls |
| AI security and governance | Denied tool requests, untrusted tool observations, authorization-service outage |
| Delivery and deployment | Interrupted delivery job, rejected canary and rollback, runner loss and independent cleanup |

## Experiment lifecycle

1. Establish a measured steady-state baseline.
2. Define a measurable resilience hypothesis.
3. Inject a controlled, bounded failure.
4. Measure impact with observability.
5. Validate recovery against the SLO and RTO.
6. Independently verify business and security invariants.
7. Remove the fault, verify cleanup, and document the experiment.

The app supports hypothesis design and illustrates the evidence to collect. The [experiment methodology](docs/experiment-methodology.md) explains prerequisites, blast-radius boundaries, abort criteria, rollback, and cleanup for a future isolated lab.

## Get started

Use Node.js 24 and the npm version bundled with it. No cloud account, API key, or environment file is needed.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Vite listens locally by default. The AI Studio preview can optionally set the `DISABLE_HMR=true` process variable. See [.env.example](.env.example).

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

The production build writes to `dist/` and supports static hosting at the root or a subpath. `npm run preview` serves the built app locally. Type checking uses TypeScript strict mode. There is no separate linter configured.

The [validation workflow](.github/workflows/ci.yml) runs on pull requests and pushes to `main`. It uses Node 24, the npm lockfile and npm cache, a read-only repository token, and no configured secrets. The workflow installs dependencies, type-checks, tests, and builds the prototype. Any future experiment workflow will have its own approval, permissions, targets, and cleanup.

## Security

Protected operations must fail closed when an explicit, applicable authorization decision is unavailable. Agent proposals and tool observations carry no authority. Tool dispatch and application policy checks belong outside the model and must preserve tenant scope and authorization on fallback and retry. See [SECURITY.md](SECURITY.md) for the implementation boundary and reporting guidance.

## Repository map

| Path | Purpose |
| --- | --- |
| `src/data/chaosModel.ts` | Reference topology, scenario catalog, lifecycle, and gate definitions |
| `src/utils/` | Deterministic scenario projection, SVG export, and tests |
| `src/components/` | Diagram, scenario inspector, lifecycle, and resilience gates |
| `docs/`, `.github/workflows/` | Design and methodology guides, routine CI |

## Roadmap and contributions

1. Build an isolated, instrumented application lab and validate scoped TCP delay and disconnections with [Toxiproxy](https://github.com/Shopify/toxiproxy). Record baseline, fault window, recovery, and business and security evidence.
2. Add a separately triggered Kubernetes lab using [Chaos Mesh](https://chaos-mesh.org/) after application experiments and cleanup checks are repeatable.
3. Add measured experiment evidence as a separate results format, then assess which checks can become release gates.

Live execution, telemetry collection, real authorization enforcement, and automated production resilience checks remain outside this prototype. For contributions see [CONTRIBUTING.md](CONTRIBUTING.md).

## License and artwork

The project source and documentation are available under the [Apache License 2.0](LICENSE). See [artwork provenance](docs/artwork-provenance.md) for the illustrations included in v0.1.0. Third-party dependencies and reference technologies retain their own licenses. The lockfile records dependency licenses, including MPL-2.0 for Lightning CSS and its native packages.
