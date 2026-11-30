import React from 'react';
import { CheckCircle2, Shield } from 'lucide-react';
import {
  LIFECYCLE_STEPS,
  RESILIENCE_GATES,
  TOOLING_ECOSYSTEM,
} from '../data/chaosModel';
import { SimulationSnapshot } from '../utils/chaosEngine';

interface LifecycleAndGatesSectionProps {
  snapshot: SimulationSnapshot;
}

export const LifecycleAndGatesSection: React.FC<LifecycleAndGatesSectionProps> = ({
  snapshot,
}) => {
  return (
    <section id="lifecycle-gates" className="py-16 border-b border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* 7-Step Disciplined Lifecycle */}
        <div>
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-medium text-slate-500 mb-2">
              7-Step Experiment Methodology
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              From Controlled Experiments to Engineering Gates
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Every chaos test follows all seven steps—preserving Step 6 (verifying business and
              security invariants) before promoting checks into CI/CD pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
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
                </div>
                <p className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] font-mono text-slate-500">
                  {item.artifact}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Automated CI/CD Resilience Gates + Tooling Ecosystem */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 6 Automated Resilience Gates */}
          <div className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
              <h3 className="text-lg font-bold text-slate-900 whitespace-nowrap shrink-0">
                Automated CI/CD Resilience Gates
              </h3>
              <span className="text-xs font-mono text-slate-500 truncate">
                {snapshot.activeFault
                  ? `Evaluated for: ${snapshot.activeFault.title}`
                  : 'Steady-State Standby'}
              </span>
            </div>

            <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-mono text-slate-500 uppercase">
                    <th className="py-3 px-4 font-semibold">Gate Invariant</th>
                    <th className="py-3 px-4 font-semibold">Target</th>
                    <th className="py-3 px-4 font-semibold">Telemetry Source</th>
                    <th className="py-3 px-4 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {RESILIENCE_GATES.map((gate) => {
                    const status = snapshot.gateResults[gate.id];
                    return (
                      <tr key={gate.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3 px-4 font-medium text-slate-900">{gate.criterion}</td>
                        <td className="py-3 px-4 font-mono tabular-nums text-slate-700 whitespace-nowrap">
                          {gate.threshold}
                        </td>
                        <td className="py-3 px-4 text-slate-500">{gate.verificationSource}</td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          {status === 'pass' ? (
                            <span className="inline-flex items-center gap-1 font-mono font-semibold text-emerald-700">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              VERIFIED
                            </span>
                          ) : status === 'guarded' ? (
                            <span className="inline-flex items-center gap-1 font-mono font-semibold text-blue-700">
                              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                              UNAFFECTED
                            </span>
                          ) : (
                            <span className="font-mono text-slate-500">STANDBY</span>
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
          <div className="lg:col-span-5">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              Permissive Open-Source Stack
            </h3>
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {TOOLING_ECOSYSTEM.map((tool) => (
                <div key={tool.name} className="p-4">
                  <div className="flex items-center justify-between gap-2">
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
      </div>
    </section>
  );
};
