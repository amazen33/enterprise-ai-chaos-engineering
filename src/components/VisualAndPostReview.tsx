import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Download, ImageOff } from 'lucide-react';
import {
  GENERATED_COVER_IMAGE_PATH,
  INFOGRAPHIC_REVIEW_FINDINGS,
  POST_COPY_REVIEW,
  UPLOADED_INFOGRAPHIC_PATH,
} from '../data/chaosModel';

export const VisualAndPostReview: React.FC = () => {
  const [origFailed, setOrigFailed] = useState(false);
  const [genFailed, setGenFailed] = useState(false);

  const handleDownloadGenerated = () => {
    const link = document.createElement('a');
    link.href = GENERATED_COVER_IMAGE_PATH;
    link.download = 'chaos_engineering_ai_post_cover.jpg';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <section id="visual-review" className="py-16 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-10">
          <p className="text-xs font-medium text-slate-500 mb-2">
            Visual Asset Audit · Side-by-Side Comparison
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            Review of Original Infographic &amp; Generated Post Cover
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
            Evaluating the attached graphic against your post content revealed text distortion,
            omitted delivery resilience, and flattened architecture layers. Below is the audited
            comparison alongside a clean editorial cover image generated for the post.
          </p>
        </div>

        {/* Side-by-Side Visual Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch pb-12 border-b border-slate-200">
          {/* Original Uploaded Graphic */}
          <div className="flex flex-col justify-between border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
            <div className="p-5 border-b border-slate-200 bg-white flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Original Uploaded Infographic
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Attached Draft · Contains typography &amp; scope gaps
                </p>
              </div>
              <span className="text-xs font-mono font-semibold text-red-700 whitespace-nowrap shrink-0">
                5 Issues Found
              </span>
            </div>

            <div className="aspect-video bg-slate-950 relative overflow-hidden">
              {!origFailed ? (
                <img
                  src={UPLOADED_INFOGRAPHIC_PATH}
                  alt="Original uploaded Chaos Engineering for AI Resilience infographic with domino typo and 4-card experiment layout"
                  referrerPolicy="no-referrer"
                  onError={() => setOrigFailed(true)}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                  <ImageOff className="w-6 h-6 mb-2" aria-hidden="true" />
                  <p className="text-xs">Original infographic preview unavailable</p>
                </div>
              )}
            </div>

            <div className="p-5 text-xs text-slate-600 leading-relaxed">
              Key catches: domino spelling error (<span className="font-mono text-red-700">FAILUIEE</span>),
              missing Section 5 (Delivery &amp; Deployment), 6-step lifecycle instead of 7, and
              missing Authorization Engine node in the architecture stack.
            </div>
          </div>

          {/* Newly Generated Post Cover */}
          <div className="flex flex-col justify-between border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
            <div className="p-5 border-b border-slate-200 bg-white flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Generated Editorial Post Cover (16:9)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Clean visual hook · Zero AI text artifacts
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadGenerated}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Cover</span>
              </button>
            </div>

            <div className="aspect-video bg-slate-950 relative overflow-hidden">
              {!genFailed ? (
                <img
                  src={GENERATED_COVER_IMAGE_PATH}
                  alt="Generated architectural illustration showing distributed AI server modules and an amber protective shield isolating a crimson fault pulse"
                  referrerPolicy="no-referrer"
                  onError={() => setGenFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                  <ImageOff className="w-6 h-6 mb-2" aria-hidden="true" />
                  <p className="text-xs">Generated post cover preview unavailable</p>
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
