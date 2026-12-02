import { AnimatedDiagram } from './AnimatedDiagram';

interface AgenticArchitectureSectionProps {
  onExploreScenario: (id: string) => void;
}

const scenarioLinkClass = 'font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700';

export function AgenticArchitectureSection({ onExploreScenario }: AgenticArchitectureSectionProps) {
  return (
    <section
      id="agentic-architecture"
      aria-labelledby="agentic-architecture-title"
      className="scroll-mt-28 border-b border-slate-200 bg-slate-50 py-12 sm:py-16 lg:scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="agentic-architecture-title" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Agentic AI Architecture
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Follow a request from the AI host to enterprise services, then trace how the harness handles
          proposed actions and tool results. Open a modeled scenario to inspect its blast radius and the
          invariant you would verify in a real experiment.
        </p>
        <a href="#inference-harness-governance" className={`mt-3 inline-block text-sm ${scenarioLinkClass}`}>
          Jump to the inference, harness, and governance diagram
        </a>

        <div className="mt-8 space-y-10">
          <article id="mcp-and-enterprise-apis" aria-labelledby="mcp-and-enterprise-apis-title" className="scroll-mt-28 lg:scroll-mt-20">
            <h3 id="mcp-and-enterprise-apis-title" className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              MCP and enterprise APIs
            </h3>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Enterprise services expose business capabilities through REST, GraphQL, gRPC, and event-driven
              interfaces. The Model Context Protocol (MCP) gives AI applications a standard way to discover and
              use tools, resources, and prompts. The host orchestrates the request, its MCP client handles protocol
              communication, and the MCP server can delegate work to existing enterprise services.
            </p>

            <AnimatedDiagram
              id="mcp-and-enterprise-apis-diagram"
              label="Scrollable MCP and enterprise APIs diagram"
              alt="An AI host uses an MCP client to reach a server that exposes tools, resources, and prompts backed by enterprise services. Identity, validation, audit, and approvals span the boundaries."
              animation="post-1-mcp-apis-architecture.webp"
              gif="post-1-mcp-apis-architecture.gif"
              preview="post-1-mcp-apis-architecture-preview.webp"
              width={1600}
              height={900}
              loopLabel="4.2-second loop"
            />

            <div className="mt-5 max-w-4xl space-y-3 text-sm leading-relaxed text-slate-700">
              <p>
                A banking assistant can retrieve the customer’s last five transactions through an MCP tool
                and send permitted records to a fraud-analysis service. The backend verifies the caller’s
                delegated access and account ownership. Sensitive writes also require transaction checks and
                any required action-bound approval. Durable idempotency prevents duplicate effects on retry.
              </p>
              <p>
                The July 28, 2026 MCP revision removed protocol sessions and the MCP initialization handshake.
                Streamable HTTP uses per-request metadata and routing headers such as <code>Mcp-Method</code> and{' '}
                <code>Mcp-Name</code> where applicable. Applications still manage workflow state,
                identity propagation, and request correlation.{' '}
                <a href="https://blog.modelcontextprotocol.io/posts/2026-07-28/" className={scenarioLinkClass}>
                  MCP release notes
                </a>
              </p>
              <p>
                At the integration boundary, scope delegated credentials to the intended service and operation.
                Validate capability definitions, tool metadata, arguments, and results. Apply rate limits,
                timeouts, bounded retries, and correlated traces and audit records across the full call path.
              </p>
            </div>
            <div className="mt-5 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm leading-relaxed text-slate-700">
              <h4 className="font-semibold text-slate-900">Verify the authorization boundary</h4>
              <p className="mt-1">
                A protected tool needs an explicit allow from policy. In a real test, correlate the policy decision
                with the tool-dispatch trace and independently confirm zero protected state changes when authorization is unavailable.
              </p>
              <p className="mt-2">
                <a href="#failure-diagram" onClick={() => onExploreScenario('sec_authz_outage')} className={scenarioLinkClass}>
                  Model an authorization outage
                </a>
              </p>
            </div>
          </article>

          <article id="inference-harness-governance" aria-labelledby="inference-harness-governance-title" className="scroll-mt-28 border-t border-slate-200 pt-10 lg:scroll-mt-20">
            <h3 id="inference-harness-governance-title" className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              Inference, harness, and governance
            </h3>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Inference executes the model and generates text or a proposed tool call. The harness
              assembles context, maintains task state, and coordinates execution and recovery.
              Governance evaluates each sensitive action against the authenticated identity, delegated
              permissions, resource policy, and any required approval before dispatch. Enterprise services
              execute the business operation and enforce domain rules and transaction integrity.
            </p>

            <AnimatedDiagram
              id="inference-harness-governance-diagram"
              label="Scrollable inference, harness, and governance diagram"
              alt="The model proposes actions and the harness coordinates execution. Enterprise governance spans both layers and enforces identity-bound authorization, action-bound approval, validation of untrusted tool outputs, and continuous authorization and audit."
              animation="inference-harness-governance-v2.webp"
              gif="inference-harness-governance-v2.gif"
              preview="inference-harness-governance-v2-preview.webp"
              width={1600}
              height={900}
              loopLabel="4.2-second loop"
            />

            <div className="mt-6 max-w-4xl text-sm leading-relaxed text-slate-700">
              <h4 className="font-semibold text-slate-900">The agent execution loop</h4>
              <ol className="mt-2 list-decimal space-y-1 pl-5">
                <li>The harness assembles instructions, state, and available tools, then calls inference.</li>
                <li>The model generates a response or proposes a tool invocation.</li>
                <li>Governance evaluates the proposed action. The harness dispatches an authorized invocation to the service.</li>
                <li>The harness validates returned data before adding it to context. It repeats the loop until the task finishes or reaches a stopping condition.</li>
              </ol>
            </div>

            <div className="mt-5 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm leading-relaxed text-slate-700">
              <h4 className="font-semibold text-slate-900">Verify both directions of the tool boundary</h4>
              <p className="mt-1">
                Bind human approval to the exact tool invocation and canonical payload, such as the destination
                account, currency, and amount of a payment. A material change to the action or relevant business
                state invalidates approval. Reauthorize before dispatch and obtain renewed approval when policy requires it.
              </p>
              <p className="mt-2">
                Reevaluate identity, delegated permissions, resource ownership, and policy before every sensitive action
                and audit the decision. Validate the provenance, schema, and content of tool outputs before using
                them as context. If a write is interrupted, reconcile its durable outcome before retrying.
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2" aria-label="Related harness failure scenarios">
                <li>
                  <a href="#failure-diagram" onClick={() => onExploreScenario('ai_vllm_unavailable')} className={scenarioLinkClass}>
                    vLLM inference outage
                  </a>
                </li>
                <li>
                  <a href="#failure-diagram" onClick={() => onExploreScenario('ai_malformed_llm')} className={scenarioLinkClass}>
                    Invalid model output
                  </a>
                </li>
                <li>
                  <a href="#failure-diagram" onClick={() => onExploreScenario('ai_interrupt_tool')} className={scenarioLinkClass}>
                    Interrupted tool execution
                  </a>
                </li>
                <li>
                  <a href="#failure-diagram" onClick={() => onExploreScenario('sec_malicious_observation')} className={scenarioLinkClass}>
                    Untrusted tool observation
                  </a>
                </li>
              </ul>
            </div>

            <details className="mt-5 rounded-lg border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700">
              <summary className="cursor-pointer font-semibold text-slate-900">Java-to-AI mapping</summary>
              <dl className="mt-2 space-y-2">
                <div>
                  <dt className="inline font-semibold">Application artifacts and configuration</dt>{' '}
                  <dd className="inline">correspond to model architecture, weights, and configuration.</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">JVM / HotSpot</dt>{' '}
                  <dd className="inline">is analogous to inference runtime responsibilities such as decoding, KV-cache, and GPU memory management. vLLM and SGLang are examples of inference stacks.</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">JDK ecosystem</dt>{' '}
                  <dd className="inline">maps to the broader stack of tokenizers, serving APIs, runtime libraries, and telemetry.</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">Spring Boot with a workflow engine</dt>{' '}
                  <dd className="inline">resembles the harness layer for orchestration, state, tool routing, checkpointing, and sandbox boundaries.</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">IAM, Spring Security, and policy engines</dt>{' '}
                  <dd className="inline">map to identity, authorization, and audit controls across inference, orchestration, and enterprise services.</dd>
                </div>
              </dl>
              <p className="mt-2">
                The JVM follows defined execution semantics. Model decoding can sample token probabilities.
                Deterministic decoding can produce repeatable outputs under controlled runtime conditions.
              </p>
            </details>
          </article>
        </div>
      </div>
    </section>
  );
}
