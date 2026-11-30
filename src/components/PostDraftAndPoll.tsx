import React, { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { calculatePollPercentages, type PollOption } from '../utils/chaosEngine';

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
• OpenTelemetry, Prometheus, Grafana, Loki and Tempo for observability

This prototype models the scenarios below. Running them and measuring the outcomes requires a separate test environment.

5 Chaos Domains to test before production:
1. Application Resilience — kill Spring Boot instances, terminate FastAPI workers, break DB pools.
2. Distributed Systems Resilience — service discovery outages, TCP latency and cluster packet loss, Kafka interrupts.
3. AI Infrastructure Resilience — vLLM unavailable, GPU memory pressure, embedding & vector DB splits, malformed LLM responses, interrupted tool calls.
4. AI Security & Governance — unauthorized tool execution, malicious tool observations, authorization-service outages.
   Critical rule: Failing open must never become a fallback for security authorization.
5. Delivery & Deployment Resilience — interrupt deployments midway, failed Kubernetes rollouts, auto-rollback, interrupt CI/CD workflows.

Disciplined 7-step lifecycle:
1. Steady-state baseline → 2. Hypothesis → 3. Controlled failure → 4. Observability measurement → 5. SLO & RTO validation → 6. Verify business & security invariants → 7. Clean up and document the experiment.

Where would you start first: infrastructure faults, LLM/RAG failure modes, or security fail-closed verification?

#ChaosEngineering #AIArchitecture #AgenticAI #DistributedSystems #Java #SpringBoot #Kubernetes #Observability #ZeroTrust #LLMOps #SoftwareArchitecture`;

const POLISHED_POST_TEXT = `Your enterprise AI stack passes every integration test. Then vLLM hits GPU memory pressure—or your Authorization Service goes dark.

The reference lab models those failures and makes the expected behavior explicit. A separate, isolated experiment is needed to collect evidence.

Across a polyglot enterprise AI platform (Java 21 + Spring Boot, Spring Cloud Gateway, Spring AI, Python FastAPI, vLLM, PostgreSQL, Redis, Kafka, Vector DB, Kubernetes, OpenTelemetry), here are five failure domains to plan and validate in an isolated environment:

1. Application Resilience
Kill Spring Boot pods, terminate FastAPI workers, saturate DB pools, and verify zero duplicate writes.

2. Distributed Systems Resilience
Model TCP latency, cluster packet loss, and Kafka interruptions. Check bounded retry budgets in a separate experiment.

3. AI Infrastructure & RAG Resilience
Take vLLM offline, trigger GPU KV-cache pressure, disconnect Vector DBs, and feed malformed JSON into agent tool calls.

4. AI Security & Governance (Non-Negotiable)
Simulate authorization-service outages and poisoned tool observations.
Rule: Failing open must never become a fallback for security authorization.

5. Delivery & Deployment Resilience
Plan for interrupted deployments, canary rollback by a configured controller, and independent cleanup when a runner exits.

Reference open-source tooling: Toxiproxy (MIT) · Chaos Mesh & LitmusChaos (Apache 2.0) · OpenTelemetry · Prometheus + Grafana · Loki + Tempo.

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
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [votedId, setVotedId] = useState<PollOption['id'] | null>(null);

  const activeText = draftMode === 'polished' ? POLISHED_POST_TEXT : ORIGINAL_POST_TEXT;
  const pollOptions = INITIAL_POLL.map((option) => ({
    ...option,
    votes: option.votes + (votedId === option.id ? 1 : 0),
  }));
  const pollResults = calculatePollPercentages(pollOptions);
  const totalVotes = pollOptions.reduce((sum, item) => sum + item.votes, 0);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  };

  const selectDraft = (mode: 'polished' | 'original') => {
    setDraftMode(mode);
    setCopyStatus('idle');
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

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center p-1 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    aria-pressed={draftMode === 'polished'}
                    onClick={() => selectDraft('polished')}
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
                    aria-pressed={draftMode === 'original'}
                    onClick={() => selectDraft('original')}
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
                  {copyStatus === 'copied' ? (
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

            <p role="status" className={copyStatus === 'failed' ? 'mb-3 text-sm text-red-800' : 'sr-only'}>
              {copyStatus === 'failed' && 'Clipboard access failed. You can select and copy the draft text below.'}
              {copyStatus === 'copied' && 'Draft copied to clipboard.'}
            </p>
            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50">
              <pre className="whitespace-pre-wrap wrap-anywhere font-sans text-sm text-slate-800 leading-relaxed">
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
                    Sample Community Poll
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {totalVotes} sample responses. Your selection lasts until reload.
                  </p>
                </div>
                {votedId && (
                  <button
                    type="button"
                    onClick={() => setVotedId(null)}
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
                      onClick={() => setVotedId(option.id)}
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
