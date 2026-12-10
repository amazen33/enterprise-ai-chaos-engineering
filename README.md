# Enterprise AI Chaos Engineering

**ChaosAI Architecture** is an interactive reference architecture for designing and discussing failure scenarios in distributed AI platforms. The initial release, **v0.1.0**, is a browser-based modeling prototype.

[Open the live lab](https://chaos.amazen33.dev/)

The current lab builds on v0.1.0 with 35 modeled scenarios across five domains. Select a scenario to inspect the affected nodes and dependency paths, proposed experiment method, resilience mechanism, invariant, and illustrative metrics. The diagram starts in the nominal model state and can be downloaded as a standalone SVG.

## Enterprise AI Architecture series

| Interactive view | What to inspect | Finalized animation |
| --- | --- | --- |
| [MCP + Enterprise APIs](https://chaos.amazen33.dev/#mcp-and-enterprise-apis) | Follow a host request through MCP to a domain service. Reject invalid metadata and returned data. | [MCP GIF](public/media/post-1-mcp-apis-architecture.gif) |
| [Inference, Harness & Governance](https://chaos.amazen33.dev/#inference-harness-governance) | Compare model proposals, harness orchestration and authoritative business execution. Change an approval binding. | [Runtime GIF](public/media/post-2-inference-harness-governance.gif) |
| [Confidential AI](https://chaos.amazen33.dev/#attested-enclave) | Compare a failed endpoint check with delayed independent review and blocked disclosure. Export the selected flow diagram. | [Two-flow GIF](public/media/post-3-attested-ai-loop.gif) |

The confidential sequence is an illustrative design. It makes no claim about independently verified OpenAI internals.

## Implementation scope

The React and TypeScript app projects pre-authored scenario data onto a reference topology. Selecting a scenario runs no experiment, deploys no infrastructure, and sends no requests to an AI API. Metrics, recovery times, and targets are illustrative. A **MODELED TARGET** identifies an authored expectation to verify. **NOT EVALUATED** means the model makes no pass claim for that gate. Runtime evidence is unavailable in this release.

## Reference architecture and failure domains

The [architecture guide](docs/architecture.md) describes six planes: edge and ingress, application and orchestration, security and governance, AI inference and data, transactions and events, and infrastructure, delivery, and observability. The reference stack includes Java 21 with Spring Boot, Spring Cloud Gateway, Spring AI, Python services (FastAPI or Django), vLLM, PostgreSQL, Redis, Kafka, a vector database, Kubernetes, and OpenTelemetry with Prometheus, Grafana, Loki, and Tempo. The implemented stack is React, TypeScript, Vite, Tailwind CSS, and Node's test runner through tsx.

| Failure domain | Modeled examples |
| --- | --- |
| Application | Spring Boot pod loss, FastAPI worker loss, PostgreSQL connectivity and connection pool exhaustion |
| Distributed systems | Discovery failure, network delay and packet loss, Kafka partition, retry budgets and durable outbox |
| AI infrastructure and RAG | vLLM outage and fallback, GPU pressure, embedding failure, vector store loss, malformed responses, interrupted tool calls |
| AI security and governance | Denied or changed requests, invalid observations and MCP data, policy outage, failed attestation, delayed review and restricted disclosure |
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
| `src/data/agentAssurance.json` | Canonical agent/MCP profile and hypothesis data, exposed through typed TypeScript imports |
| `src/utils/` | Deterministic scenario projection, SVG export, and tests |
| `src/components/` | Diagram, scenario inspector, lifecycle, and resilience gates |
| `docs/`, `.github/workflows/` | Design and methodology guides, routine CI |

## Roadmap and contributions

1. Build an isolated, instrumented application lab and validate scoped TCP delay and disconnections with [Toxiproxy](https://github.com/Shopify/toxiproxy). Measure the baseline, fault window and recovery with OpenTelemetry. Reconcile business and security evidence independently.
2. Add a separately triggered Kubernetes lab using [Chaos Mesh](https://chaos-mesh.org/) after application experiments and cleanup checks are repeatable.
3. Add measured experiment evidence as a separate results format, then assess which checks can become release gates.

Live execution, telemetry collection, real authorization enforcement, and automated production resilience checks remain outside this prototype. For contributions see [CONTRIBUTING.md](CONTRIBUTING.md).

## License and artwork

The project source and documentation are available under the [Apache License 2.0](LICENSE). See [artwork provenance](docs/artwork-provenance.md) for the current series and the archived v0.1.0 illustrations. Third-party dependencies and reference technologies retain their own licenses. The lockfile records dependency licenses, including MPL-2.0 for Lightning CSS and its native packages.

## Agent assurance extension

The PSAF v0.5 extension adds 12 selectable modeled adversarial hypotheses and six proposed profiles (AI-003–008), retaining AI-001 dispatch and AI-002 financial integrity. The catalog now contains 35 modeled scenarios. Model projection and deterministic tests are not executed attacks, runtime controls or measured resilience. See [the interactive matrix](https://chaos.amazen33.dev/#agent-assurance) and [PSAF requirements](https://amazen33.dev/writing/psaf#agent-assurance). Source references are the public CrowdStrike tool-chain article and OWASP AI Agent Security guidance; no comparative effectiveness or vendor endorsement is claimed.

Each matrix card displays its case ID and primary PSAF control ID, with a link to the published control requirements. Behavioral assurance (AI-006) and adversarial security assurance (AI-008) apply across the matrix alongside the four governance controls. Primary mappings are not exhaustive control coverage.

## Portfolio design alignment

The shell follows the portfolio-v2 visual language used by amazen33.dev: Midnight Navy + Gold and warm-ivory Light Navy, Plus Jakarta Sans / Playfair Display / JetBrains Mono, compact navigation and shared semantic colors. The chosen palette persists on this origin when browser storage is available. The blueprint SVG, its fault-status colors, exported diagrams, scenario catalog and supplied GIF/WebP bytes retain their technical meaning. This styling change adds no runtime experiment or enforcement capability.
