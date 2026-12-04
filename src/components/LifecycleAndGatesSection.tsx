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
    <section id="lifecycle-gates" className="scroll-mt-28 border-b border-slate-200 bg-slate-50 py-16 lg:scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* 7-Step Disciplined Lifecycle */}
        <div>
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-medium text-slate-500 mb-2">
              {LIFECYCLE_STEPS.length}-Step Experiment Methodology
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              From Controlled Experiments to Engineering Gates
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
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
                    ? 'bg-blue-50/70 border-blue-200'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div>
                  <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
                    0{item.step}
                  </span>
                  <h3 className="mt-1.5 text-sm font-semibold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                  <p className="mt-2 text-[11px] font-semibold text-blue-800">{item.modelCoverage}</p>
                </div>
                <p className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] font-mono text-slate-500">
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
              <h3 className="text-lg font-bold text-slate-900">
                Proposed Resilience Gates
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Each target is a hypothesis. A future experiment must supply independent evidence for any pass. Untargeted controls still apply wherever the operation requires them.
              </p>
              <p className="mt-2 text-sm font-semibold text-blue-900">{TRUST_RULES.join(' · ')}</p>
              <p aria-live="polite" className="mt-2 text-sm text-slate-700">{snapshot.selectedScenario?.title ?? 'Select a modeled fault to see the relevant targets.'}</p>
            </div>

            <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl" role="region" aria-label="Proposed resilience gates" tabIndex={0}>
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">
                  {snapshot.selectedScenario
                    ? `Gate expectations for ${snapshot.selectedScenario.title}`
                    : 'No modeled fault selected'}
                </caption>
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-mono text-slate-500 uppercase">
                    <th className="py-3 px-4 font-semibold">Gate Criterion</th>
                    <th className="py-3 px-4 font-semibold">Example Target</th>
                    <th className="py-3 px-4 font-semibold">Proposed Evidence</th>
                    <th className="py-3 px-4 font-semibold text-right">Model Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {RESILIENCE_GATES.map((gate) => {
                    const status = snapshot.gateExpectations[gate.id];
                    const target = gate.id === 'g_rto' && snapshot.selectedScenario
                      ? snapshot.selectedScenario.rtoTarget ?? 'Not applicable'
                      : gate.threshold;
                    return (
                      <tr key={gate.id} id={`gate-${gate.id}`} className="scroll-mt-32 target:bg-blue-50 hover:bg-slate-50 transition-colors">
                        <td className="py-3 px-4 font-medium text-slate-900">{gate.criterion}</td>
                        <td className="py-3 px-4 font-mono tabular-nums text-slate-700">
                          {target}
                        </td>
                        <td className="py-3 px-4 text-slate-500">{gate.verificationSource}</td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          {status === 'expected_pass' ? (
                            <span className="inline-flex items-center gap-1 font-mono font-semibold text-blue-800">
                              MODELED TARGET
                            </span>
                          ) : (
                            <span className="font-mono text-slate-600">NOT EVALUATED</span>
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
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              Reference Open-Source Tooling
            </h3>
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {TOOLING_ECOSYSTEM.map((tool) => (
                <div key={tool.name} className="p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">{tool.name}</span>
                    <span className="text-xs font-mono text-slate-500">
                      {tool.license} · {tool.layer}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{tool.role}</p>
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
          <h3 id="experiment-roadmap-title" className="text-lg font-bold text-slate-900">
            From modeled failures to measured experiments
          </h3>
          <ol className="mt-3 max-w-4xl list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              <strong className="text-slate-900">Measure an isolated write path.</strong>{' '}
              Introduce bounded network latency with Toxiproxy between a Spring Boot service and PostgreSQL.
              Use OpenTelemetry to measure errors, latency, and time to recover against a baseline.
              Independently reconcile committed records with attempted writes and retries to verify
              zero duplicate or partial writes.
            </li>
            <li>
              <strong className="text-slate-900">Repeat at the Kubernetes layer.</strong>{' '}
              Use Chaos Mesh for scoped experiments after recovery and cleanup are repeatable in the application lab.
            </li>
            <li>
              <strong className="text-slate-900">Gate delivery with measured evidence.</strong>{' '}
              Use reproducible recovery and invariant results to decide which checks can become automated CI/CD gates.
            </li>
          </ol>
          <a
            href="https://github.com/amazen33/enterprise-ai-chaos-engineering/blob/main/docs/experiment-methodology.md"
            className="mt-3 inline-block text-sm font-semibold text-blue-700 underline underline-offset-2"
          >
            Experiment design and evidence requirements
          </a>
        </section>
      </div>
    </section>
  );
};
