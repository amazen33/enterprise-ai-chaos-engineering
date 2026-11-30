import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Download, ImageOff } from 'lucide-react';
import {
  INFOGRAPHIC_REVIEW_FINDINGS,
  POST_COPY_REVIEW,
} from '../data/chaosModel';
import cover from '../assets/images/chaos-ai-cover.jpg';

const infographic = `${import.meta.env.BASE_URL}assets/reference/illustrative-infographic.svg`;

export const VisualAndPostReview: React.FC = () => {
  const [infographicFailed, setInfographicFailed] = useState(false);
  const [coverFailed, setCoverFailed] = useState(false);

  return (
    <section id="visual-review" className="py-16 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-10">
          <p className="text-xs font-medium text-slate-500 mb-2">
            Visual Asset Audit · Side-by-Side Comparison
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            Infographic Review &amp; Editorial Cover
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
            Compare a deliberately incomplete infographic with an editorial cover. The review below
            explains the architecture and lifecycle details to preserve in a finished diagram.
          </p>
        </div>

        {/* Side-by-Side Visual Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch pb-12 border-b border-slate-200">
          {/* Illustrative Review Draft */}
          <div className="flex flex-col justify-between border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
            <div className="p-5 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Illustrative Infographic
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Original review exercise with intentional gaps
                </p>
              </div>
              <span className="text-xs font-mono font-semibold text-red-700 whitespace-nowrap shrink-0">
                {INFOGRAPHIC_REVIEW_FINDINGS.length} Issues Found
              </span>
            </div>

            <div className="aspect-video bg-slate-950 relative overflow-hidden">
              {!infographicFailed ? (
                <img
                  src={infographic}
                  alt="Deliberately incomplete infographic showing a misspelled title, four failure domains, a simplified system overview, and six lifecycle stages"
                  loading="lazy"
                  decoding="async"
                  onError={() => setInfographicFailed(true)}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                  <ImageOff className="w-6 h-6 mb-2" aria-hidden="true" />
                  <p className="text-xs">Infographic preview unavailable</p>
                </div>
              )}
            </div>

            <div className="p-5 text-xs text-slate-600 leading-relaxed">
              Key catches: title typo (<span className="font-mono text-red-700">FAILRE</span>),
              missing Section 5 (Delivery &amp; Deployment), 6-step lifecycle instead of 7, and
              missing Authorization Engine node in the architecture stack.
            </div>
          </div>

          {/* Editorial Cover */}
          <div className="flex flex-col justify-between border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
            <div className="p-5 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Editorial Post Cover (16:9)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Original illustration of a contained failure
                </p>
              </div>
              <a
                href={cover}
                download="chaos_engineering_ai_post_cover.jpg"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Cover</span>
              </a>
            </div>

            <div className="aspect-video bg-slate-950 relative overflow-hidden">
              {!coverFailed ? (
                <img
                  src={cover}
                  alt="Architectural illustration of an amber shield between a red fault pulse and two blue service modules"
                  loading="lazy"
                  decoding="async"
                  onError={() => setCoverFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                  <ImageOff className="w-6 h-6 mb-2" aria-hidden="true" />
                  <p className="text-xs">Post cover preview unavailable</p>
                </div>
              )}
            </div>

            <div className="p-5 text-xs text-slate-600 leading-relaxed">
              Recommended LinkedIn pairing: use this crisp visual as Slide 1 to stop scroll without
              text clutter, and pair it with the exported vector Failure-Mode Diagram as Slide 2.
            </div>
          </div>
        </div>

        {/* Itemized Infographic & Post Copy Review */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              Detailed Infographic Audit
            </h3>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
              {INFOGRAPHIC_REVIEW_FINDINGS.map((item) => (
                <div key={item.id} className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-slate-900">{item.area}</span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-mono font-semibold whitespace-nowrap shrink-0 ${
                        item.severity === 'Critical'
                          ? 'text-red-700'
                          : item.severity === 'Architectural'
                          ? 'text-amber-700'
                          : 'text-slate-600'
                      }`}
                    >
                      <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.severity}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-700 leading-relaxed">{item.finding}</p>
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                    Fix: {item.recommendation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              Post Content Editorial Review
            </h3>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50">
              {POST_COPY_REVIEW.map((entry) => (
                <div key={entry.aspect} className="p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>{entry.aspect}</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {entry.assessment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
