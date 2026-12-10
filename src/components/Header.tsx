import React from 'react';
import { ArrowLeft, Download, Github } from 'lucide-react';

interface HeaderProps {
  onExportSvg: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onExportSvg }) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-40 focus:top-2 focus:left-2 focus:bg-white focus:p-2">Skip to main content</a>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 flex flex-wrap items-center justify-between gap-x-2 lg:flex-nowrap lg:gap-4 xl:gap-8">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <a
            href="https://amazen33.dev/"
            aria-label="Back to portfolio"
            title="Back to portfolio"
            className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-800 transition-colors hover:border-blue-300 hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to portfolio</span>
          </a>
          <a
            href="#top"
            className="min-w-0 text-sm font-bold leading-tight tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 sm:text-lg"
          >
            ChaosAI Architecture
          </a>
        </div>

        <nav
          aria-label="Primary Navigation"
          className="order-last flex w-full items-center gap-4 overflow-x-auto border-t border-slate-100 py-2 text-xs font-medium text-slate-600 lg:order-none lg:w-auto lg:overflow-visible lg:border-0 lg:py-0 lg:text-sm xl:gap-7"
        >
          <a
            href="#failure-diagram"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Failure Diagram
          </a>
          <a
            href="#agentic-architecture"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Agentic AI
          </a>
          <a
            href="#agent-assurance"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Agent Assurance
          </a>
          <a
            href="#attested-enclave"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Confidential AI
          </a>
          <a
            href="#lifecycle-gates"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Lifecycle &amp; Gates
          </a>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <a
            href="https://github.com/amazen33/enterprise-ai-chaos-engineering"
            aria-label="GitHub source repository"
            className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-2 text-xs font-semibold text-slate-700 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <button
            type="button"
            onClick={onExportSvg}
            className="inline-flex items-center gap-2 px-2.5 sm:px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 active:bg-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span><span className="hidden sm:inline">Export Diagram </span><span className="sr-only sm:hidden">Export Diagram </span>SVG</span>
          </button>
        </div>
      </div>
    </header>
  );
};
