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
      className="scroll-mt-20 border-b border-slate-200 bg-slate-50 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="agentic-architecture-title" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Agentic AI Architecture
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          These reference diagrams show how agent requests move through an enterprise platform.
          Use the linked failure scenarios to inspect the expected response to an outage or an untrusted tool result.
        </p>

        <div className="mt-8 space-y-10">
          <article id="mcp-and-enterprise-apis" aria-labelledby="mcp-and-enterprise-apis-title" className="scroll-mt-20">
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
              gif="mcp-and-enterprise-apis-hd.gif"
              preview="mcp-and-enterprise-apis-preview.png"
              width={2240}
              height={1323}
              loopLabel="4.2-second loop"
              autoPlay
            />

            <div className="mt-5 max-w-4xl space-y-3 text-sm leading-relaxed text-slate-700">
              <p>
                In the banking example, an MCP tool can call the transaction API for the last five
                transactions. Enterprise services enforce identity, permissions, input validation, and
                business rules. Sensitive operations can require approval, and retried writes need a
                way to prevent duplicate effects.
              </p>
              <p>
                The July 28, 2026 MCP revision removed protocol-level sessions from Streamable HTTP.
                Applications still manage workflow state, identity propagation, and request correlation.{' '}
                <a href="https://blog.modelcontextprotocol.io/posts/2026-07-28/" className={scenarioLinkClass}>
                  MCP release notes
                </a>
              </p>
              <p>
                <a href="#failure-diagram" onClick={() => onExploreScenario('sec_authz_outage')} className={scenarioLinkClass}>
                  Explore the fail-closed authorization outage
                </a>
                {' '}to see how the lab models tool dispatch when policy cannot supply an explicit allow.
              </p>
            </div>
          </article>

          <article id="inference-harness-governance" aria-labelledby="inference-harness-governance-title" className="scroll-mt-20 border-t border-slate-200 pt-10">
            <h3 id="inference-harness-governance-title" className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              Inference, harness, and governance
            </h3>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Inference executes the model and generates text or a proposed tool call. The harness
              assembles context, maintains task state, and coordinates execution and recovery.
              Governance evaluates each sensitive action against the authenticated identity, delegated
              permissions, and resource policy before the harness dispatches it.
            </p>

            <AnimatedDiagram
              id="inference-harness-governance-diagram"
              label="Scrollable inference, harness, and governance diagram"
              alt="The agent harness assembles context and invokes inference. The model proposes a tool call, the harness dispatches it after policy checks, and the result returns as an observation for the next step."
              gif="inference-harness-governance-hd.gif"
              preview="inference-harness-governance-preview.png"
              width={2240}
              height={1323}
              loopLabel="4.2-second loop"
              autoPlay
            />

            <div className="mt-5 max-w-4xl space-y-3 text-sm leading-relaxed text-slate-700">
              <p>
                Trust checks apply in both directions. Validate the tool request before execution.
                Treat tool observations as untrusted data. Check their provenance, schema, and content before
                admitting them to the model’s context. Re-evaluate access before subsequent sensitive actions.
              </p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Related harness failure scenarios">
                <li>
                  <a href="#failure-diagram" onClick={() => onExploreScenario('ai_vllm_unavailable')} className={scenarioLinkClass}>
                    vLLM inference outage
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
