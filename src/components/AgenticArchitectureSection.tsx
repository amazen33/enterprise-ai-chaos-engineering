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
              APIs define how systems access business capabilities. The Model Context Protocol (MCP)
              gives AI applications a standard way to discover and use tools, resources, and prompts.
              The host orchestrates the request, its MCP client handles protocol communication, and the
              MCP server can delegate a tool call to an existing enterprise API.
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
                In the banking example, the backend authorizes the read for the authenticated customer
                and enforces account ownership. Sensitive writes also need business checks and any
                required approval. A retried write needs durable idempotency at the service boundary.
              </p>
              <p>
                Each request under the July 2026 MCP core carries the context the server needs to interpret it.
                Applications still own workflow state, identity propagation, and request correlation.{' '}
                <a href="https://modelcontextprotocol.io/specification/2026-07-28/basic" className={scenarioLinkClass}>
                  MCP specification
                </a>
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
              permissions, resource policy, and any required approval for that action before the harness dispatches it.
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

            <div className="mt-5 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm leading-relaxed text-slate-700">
              <h4 className="font-semibold text-slate-900">Verify both directions of the tool boundary</h4>
              <p className="mt-1">
                Validate proposed tool arguments and authorize each sensitive action. Check the provenance, schema,
                and content of returned observations before admitting them as untrusted context. When a write is interrupted,
                reconcile its durable outcome before replaying it so recovery cannot duplicate the side effect.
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
          </article>
        </div>
      </div>
    </section>
  );
}
