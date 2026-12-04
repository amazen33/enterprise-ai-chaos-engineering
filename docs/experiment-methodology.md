# Experiment methodology

The prototype helps choose a hypothesis and identify affected components, expected behavior, example thresholds, and independent business and security invariants. Run each experiment in a separately provisioned and instrumented environment before assessing a gate.

## Preparation and limits

- Use disposable workloads and synthetic data in a dedicated lab or test namespace. Confirm ownership, scope, and authorization for the experiment.
- Record workload versions, request mix, baseline window, measurement queries, test identities, target operations, and expected outcome. Confirm baseline health and instrumentation before starting.
- Bound the target link, workload, tenant, affected traffic, and maximum duration. Identify the person or controller responsible for abort and cleanup, including a path that does not depend on the experiment runner.
- Agree measurable abort conditions before starting. Abort on a policy bypass, duplicate or partial write, unexpected scope expansion, loss of observability or cleanup connectivity, or an agreed availability or latency threshold breach.

## Evidence and recovery

| Step | Required record |
| --- | --- |
| 1. Baseline | Timestamped service indicators, traffic mix, error rates, and baseline control decisions. |
| 2. Hypothesis | Target, proposed fault, predicted impact, SLO and its window, RTO start and stop conditions, and independent pass criteria. |
| 3. Fault | Confirmed scope, actual start and stop timestamps, injected duration, and any abort reason. |
| 4. Impact | Correlated request, trace, metric, policy decision, and deployment evidence during the test window. |
| 5. Recovery | Time to restore the defined service capability. Report fallback activation and primary restoration separately where both matter. |
| 6. Invariants | Reconcile ledger, outbox, and tool records against attempted requests. Check zero unauthorized dispatches or state changes and no duplicate effects. |
| 7. Cleanup | Remove or expire the fault, restore known-good routing and configuration, verify traffic and state recovery, and record the outcome and follow-ups. |

An expected result can guide the experiment. Publish a measured pass only when evidence meets the predefined criterion. If the necessary evidence is missing, record the gate as unevaluated. Capture the service-level objective (SLO) window and its denominator, especially when calculating a percentage from a small sample. Define the recovery time objective (RTO) for the specific capability being restored.

## Architecture checks for future experiments

Use the [four governance controls and two protection flows](architecture.md#bidirectional-trust) when the corresponding boundary is exercised. Correlate the identity decision, exact approval binding, validation result and service effects. A denial requires evidence of zero protected dispatches. Compare rejected observations with actual context admissions. Keep raw protected content out of evidence.

For Flow A, match verifier failures to zero protected prompt bytes. For Flow B, track lag, independent key grants, allowed plaintext fields and encrypted return receipts. A late review cannot substitute for a synchronous decision. The browser illustrates these checks and collects no execution evidence.

## First integration targets

1. **Toxiproxy application lab.** Start with one isolated Spring Boot write path and PostgreSQL. Introduce bounded latency on the proxy link. Measure errors and recovery with OpenTelemetry. Independently reconcile attempts and retries against committed rows and outbox records. An HTTP status fixture requires an application-layer stub. [Toxiproxy](https://github.com/Shopify/toxiproxy)
2. **Chaos Mesh Kubernetes lab.** Start with one tagged workload and one explicitly scoped experiment. Add pod or network experiments only after baseline and recovery checks work. Verify the fault disappears and workload health returns even when the runner exits. Duration is one safeguard. Recovery also depends on a reachable and functioning experiment controller. [Chaos Mesh network faults](https://chaos-mesh.org/docs/simulate-network-chaos-on-kubernetes/)

The repository's ordinary build workflow runs deterministic code tests. Keep live experiments in a separate workflow with explicit triggers and scoped access. Use [LitmusChaos](https://litmuschaos.io/) as an alternative reference for Kubernetes experiment orchestration.
