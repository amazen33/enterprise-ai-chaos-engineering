import React from 'react';
import { TRUST_RULES } from '../data/governance';
import {
  LIFECYCLE_STEPS,
  RESILIENCE_GATES,
  TOOLING_ECOSYSTEM,
} from '../data/chaosModel';
import type { SimulationSnapshot } from '../utils/chaosEngine';

interface LifecycleAndGatesSectionProps {
  snapshot: SimulationSnapshot;
}

export const LifecycleAndGatesSection: React.FC<LifecycleAndGatesSectionProps> = ({
  snapshot,
}) => {
  return (
    <section id="lifecycle-gates" className="scroll-mt-28 border-b border-rule bg-paper py-16 lg:scroll-mt-20">
      <div className="lab-container space-y-14">
        {/* 7-Step Disciplined Lifecycle */}
        <div>
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-medium text-muted mb-2">
              {LIFECYCLE_STEPS.length}-Step Experiment Methodology
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink [text-wrap:balance]">
              From Controlled Experiments to Engineering Gates
            </h2>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              The lab describes hypotheses and expected outcomes. In a controlled experiment, measure
              service recovery, reconcile business records for transaction integrity, and independently
              verify security invariants such as zero unauthorized tool dispatches.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
            {LIFECYCLE_STEPS.map((item) => (
              <div
                key={item.step}
                className={`p-4 rounded-xl border flex flex-col justify-between ${
                  item.step === 6
                    ? 'bg-inset/70 border-brand-outline'
                    : 'bg-surface border-rule'
                }`}
              >
                <div>
                  <span className="text-xs font-mono font-semibold text-muted tabular-nums">
                    0{item.step}
                  </span>
                  <h3 className="mt-1.5 text-sm font-semibold text-ink leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">{item.detail}</p>
                  <p className="mt-2 text-[11px] font-semibold text-brand">{item.modelCoverage}</p>
                </div>
                <p className="mt-4 pt-3 border-t border-rule/80 text-[11px] font-mono text-muted">
                  {item.artifact}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Proposed Resilience Gates + Tooling Ecosystem */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Scenario gate expectations */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-ink">
                Proposed Resilience Gates
              </h3>
              <p className="mt-1 text-sm text-muted">
                Each target is a hypothesis. A future experiment must supply independent evidence for any pass. Untargeted controls still apply wherever the operation requires them.
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">{TRUST_RULES.join(' · ')}</p>
              <p aria-live="polite" className="mt-2 text-sm text-ink">{snapshot.selectedScenario?.title ?? 'Select a modeled fault to see the relevant targets.'}</p>
            </div>

            <div className="overflow-x-auto bg-surface border border-rule rounded-xl" role="region" aria-label="Proposed resilience gates" tabIndex={0}>
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">
                  {snapshot.selectedScenario
                    ? `Gate expectations for ${snapshot.selectedScenario.title}`
                    : 'No modeled fault selected'}
                </caption>
                <thead>
                  <tr className="border-b border-rule text-[11px] font-mono text-muted uppercase">
                    <th className="py-3 px-4 font-semibold">Gate Criterion</th>
                    <th className="py-3 px-4 font-semibold">Example Target</th>
                    <th className="py-3 px-4 font-semibold">Proposed Evidence</th>
                    <th className="py-3 px-4 font-semibold text-right">Model Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule text-xs">
                  {RESILIENCE_GATES.map((gate) => {
                    const status = snapshot.gateExpectations[gate.id];
                    const target = gate.id === 'g_rto' && snapshot.selectedScenario
                      ? snapshot.selectedScenario.rtoTarget ?? 'Not applicable'
                      : gate.threshold;
                    return (
                      <tr key={gate.id} id={`gate-${gate.id}`} className="scroll-mt-32 target:bg-inset hover:bg-paper transition-colors">
                        <td className="py-3 px-4 font-medium text-ink">{gate.criterion}</td>
                        <td className="py-3 px-4 font-mono tabular-nums text-ink">
                          {target}
                        </td>
                        <td className="py-3 px-4 text-muted">{gate.verificationSource}</td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          {status === 'expected_pass' ? (
                            <span className="inline-flex items-center gap-1 font-mono font-semibold text-brand">
                              MODELED TARGET
                            </span>
                          ) : (
                            <span className="font-mono text-muted">NOT EVALUATED</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Open-Source Tooling Stack */}
          <div className="min-w-0 lg:col-span-5">
            <h3 className="text-lg font-bold text-ink mb-4">
              Reference Open-Source Tooling
            </h3>
            <div className="bg-surface border border-rule rounded-xl divide-y divide-rule">
              {TOOLING_ECOSYSTEM.map((tool) => (
                <div key={tool.name} className="p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-ink">{tool.name}</span>
                    <span className="text-xs font-mono text-muted">
                      {tool.license} · {tool.layer}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">{tool.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section
          id="experiment-roadmap"
          aria-labelledby="experiment-roadmap-title"
          tabIndex={-1}
          className="scroll-mt-28 lg:scroll-mt-20"
        >
          <h3 id="experiment-roadmap-title" className="text-lg font-bold text-ink">
            From modeled failures to measured experiments
          </h3>
          <ol className="mt-3 max-w-4xl list-decimal space-y-3 pl-5 text-sm leading-relaxed text-ink">
            <li>
              <strong className="text-ink">Measure an isolated write path.</strong>{' '}
              Introduce bounded network latency with Toxiproxy between a Spring Boot service and PostgreSQL.
              Use OpenTelemetry to measure errors, latency, and time to recover against a baseline.
              Independently reconcile committed records with attempted writes and retries to verify
              zero duplicate or partial writes.
            </li>
            <li>
              <strong className="text-ink">Repeat at the Kubernetes layer.</strong>{' '}
              Use Chaos Mesh for scoped experiments after recovery and cleanup are repeatable in the application lab.
            </li>
            <li>
              <strong className="text-ink">Gate delivery with measured evidence.</strong>{' '}
              Use reproducible recovery and invariant results to decide which checks can become automated CI/CD gates.
            </li>
          </ol>
          <a
            href="https://github.com/amazen33/enterprise-ai-chaos-engineering/blob/main/docs/experiment-methodology.md"
            className="mt-3 inline-block text-sm font-semibold text-brand underline underline-offset-2"
          >
            Experiment design and evidence requirements
          </a>
        </section>
      </div>
    </section>
  );
};
