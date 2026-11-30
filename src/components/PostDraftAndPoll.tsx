import React, { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { calculatePollPercentages, PollOption } from '../utils/chaosEngine';

const ORIGINAL_POST_TEXT = `Your AI system works perfectly… until something fails. Have you tested that?

In distributed systems, designing for failure is not enough. We must deliberately introduce failures and verify that our architecture responds as expected.

Consider an enterprise AI architecture combining:
• Java 21 + Spring Boot microservices
• Spring Cloud Gateway and service discovery
• Spring AI for LLM integration and orchestration
• Python AI services using FastAPI / Django
• vLLM for local LLM inference
• PostgreSQL, Redis, Kafka and vector databases
• Kubernetes for container orchestration
• OpenTelemetry, Prometheus and Grafana for observability

5 Chaos Domains to test before production:
1. Application Resilience — kill Spring Boot instances, terminate FastAPI workers, break DB pools.
2. Distributed Systems Resilience — service discovery outages, Toxiproxy latency/loss, Kafka interrupts.
3. AI Infrastructure Resilience — vLLM unavailable, GPU memory pressure, embedding & vector DB splits, malformed LLM responses, interrupted tool calls.
4. AI Security & Governance — unauthorized tool execution, malicious tool observations, authorization-service outages.
   Critical rule: Failing open must never become a fallback for security authorization.
5. Delivery & Deployment Resilience — interrupt deployments midway, failed Kubernetes rollouts, auto-rollback, interrupt CI/CD workflows.

Disciplined 7-step lifecycle:
1. Steady-state baseline → 2. Hypothesis → 3. Controlled failure → 4. Observability measurement → 5. SLO & RTO validation → 6. Verify business & security invariants → 7. Clean up & automate into CI/CD gates.

Where would you start first: infrastructure faults, LLM/RAG failure modes, or security fail-closed verification?

#ChaosEngineering #AIArchitecture #AgenticAI #DistributedSystems #Java #SpringBoot #Kubernetes #Observability #ZeroTrust #LLMOps #SoftwareArchitecture`;

const POLISHED_POST_TEXT = `Your enterprise AI stack passes every integration test. Then vLLM hits GPU memory pressure—or your Authorization Service goes dark.

Designing for failure isn’t enough. You have to inject it deliberately and measure what breaks.

Across a polyglot enterprise AI platform (Java 21 + Spring Boot, Spring Cloud Gateway, Spring AI, Python FastAPI, vLLM, PostgreSQL, Redis, Kafka, Vector DB, Kubernetes, OpenTelemetry), here are the 5 failure-mode domains every platform team should gate in CI/CD:

1. Application Resilience
Kill Spring Boot pods, terminate FastAPI workers, saturate DB pools, and verify zero duplicate writes.

2. Distributed Systems Resilience
Inject Toxiproxy latency/packet loss, sever Kafka connectivity, and test bounded retry budgets.

3. AI Infrastructure & RAG Resilience
Take vLLM offline, trigger GPU KV-cache pressure, disconnect Vector DBs, and feed malformed JSON into agent tool calls.

4. AI Security & Governance (Non-Negotiable)
Simulate authorization-service outages and poisoned tool observations.
Rule: Failing open must never become a fallback for security authorization.

5. Delivery & Deployment Resilience
Kill Kubernetes rollouts midway, validate automated canary rollbacks, and enforce chaos TTL cleanup when CI/CD runners crash.

Permissive OSS stack: Toxiproxy (MIT) · Chaos Mesh & LitmusChaos (Apache 2.0) · OpenTelemetry · Prometheus + Grafana · Loki + Tempo.

Slide 1: Architectural Resilience Concept · Slide 2: Full 5-Domain Failure-Mode Blueprint.

Where would you start first: infrastructure faults, LLM/RAG failure modes, or security fail-closed verification?

#ChaosEngineering #AIArchitecture #AgenticAI #DistributedSystems #SpringBoot #Kubernetes #ZeroTrust #LLMOps`;

const INITIAL_POLL: PollOption[] = [
  { id: 'infra', label: 'Infrastructure faults', votes: 18 },
  { id: 'llm_rag', label: 'LLM / RAG failure modes', votes: 27 },
  { id: 'security', label: 'Security fail-closed verification', votes: 34 },
];

export const PostDraftAndPoll: React.FC = () => {
  const [draftMode, setDraftMode] = useState<'polished' | 'original'>('polished');
  const [copied, setCopied] = useState(false);
  const [pollOptions, setPollOptions] = useState<PollOption[]>(INITIAL_POLL);
  const [votedId, setVotedId] = useState<PollOption['id'] | null>(null);

  const activeText = draftMode === 'polished' ? POLISHED_POST_TEXT : ORIGINAL_POST_TEXT;
  const pollResults = calculatePollPercentages(pollOptions);
  const totalVotes = pollOptions.reduce((sum, item) => sum + item.votes, 0);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleVote = (optionId: PollOption['id']) => {
    setPollOptions((prev) =>
      prev.map((opt) => {
        if (opt.id === optionId && votedId !== optionId) {
          return { ...opt, votes: opt.votes + 1 };
        }
        if (opt.id === votedId && votedId !== optionId) {
          return { ...opt, votes: Math.max(0, opt.votes - 1) };
        }
        return opt;
      })
    );
    setVotedId(optionId);
  };

  const handleResetPoll = () => {
    setPollOptions(INITIAL_POLL);
    setVotedId(null);
  };

  return (
    <section id="post-draft" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Post Copy Studio */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">LinkedIn Post Copy</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Compare the tightened carousel-ready cut with the concise summary.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center p-1 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setDraftMode('polished')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      draftMode === 'polished'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Tightened Polish
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraftMode('original')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      draftMode === 'original'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Structured Summary
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Post</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50">
              <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 leading-relaxed">
                {activeText}
              </pre>
            </div>
          </div>

          {/* Closing Question Poll Simulator */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Closing Community Poll
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {totalVotes} total responses
                  </p>
                </div>
                {votedId && (
                  <button
                    type="button"
                    onClick={handleResetPoll}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <p className="mt-4 text-sm font-medium text-slate-900 leading-snug">
                Where would you start first in your AI platform?
              </p>

              <div className="mt-4 space-y-3">
                {pollResults.map((option) => {
                  const isVoted = votedId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleVote(option.id)}
                      aria-pressed={isVoted}
                      className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        isVoted
                          ? 'border-blue-700 bg-blue-50/70'
                          : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-900">
                        <span>{option.label}</span>
                        <span className="font-mono tabular-nums text-slate-700">
                          {option.percentage}% ({option.votes})
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-200 ${
                            isVoted ? 'bg-blue-700' : 'bg-slate-600'
                          }`}
                          style={{ width: `${option.percentage}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
