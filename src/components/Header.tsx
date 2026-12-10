import { ArrowLeft, Download, Github } from 'lucide-react';
import { PaletteSwitch } from './PaletteSwitch';

const navigation = [
  ['#failure-diagram', 'Failure Diagram'], ['#agentic-architecture', 'Agentic AI'],
  ['#agent-assurance', 'Agent Assurance'], ['#attested-enclave', 'Confidential AI'],
  ['#lifecycle-gates', 'Lifecycle & Gates'],
] as const;

export function Header({ onExportSvg }: { onExportSvg: () => void }) {
  return <>
    <div className="lab-workspace"><div className="lab-container"><a href="https://amazen33.dev/">Ahmed Mazen · Independent Enterprise Consultant</a><PaletteSwitch /></div></div>
    <header className="lab-header">
      <a href="#main-content" className="lab-skip">Skip to main content</a>
      <div className="lab-container lab-header-inner">
        <div className="lab-brand"><a href="https://amazen33.dev/" className="lab-back" aria-label="Back to portfolio" title="Back to portfolio"><ArrowLeft size={14} aria-hidden="true" /></a><a href="#top">ChaosAI Architecture</a></div>
        <nav className="lab-nav" aria-label="Primary Navigation">{navigation.map(([href,label])=><a key={href} href={href}>{label}</a>)}</nav>
        <div className="lab-actions"><a href="https://github.com/amazen33/enterprise-ai-chaos-engineering" className="lab-button" aria-label="GitHub source repository"><Github size={14} aria-hidden="true" /><span className="hidden sm:inline">GitHub</span></a><button type="button" className="lab-button lab-button-primary" onClick={onExportSvg} aria-label="Export Diagram SVG"><Download size={14} aria-hidden="true" /><span><span className="hidden sm:inline">Export Diagram </span>SVG</span></button></div>
      </div>
    </header>
  </>;
}
