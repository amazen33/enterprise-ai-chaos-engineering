import { useEffect, useState } from 'react';

type Palette = 'gold' | 'ivory';
const palettes = [{id:'gold',label:'Navy + Gold'},{id:'ivory',label:'Light Navy'}] as const;

export function PaletteSwitch() {
  const [palette, setPalette] = useState<Palette>(() => typeof document !== 'undefined' && document.documentElement.dataset.accent === 'ivory' ? 'ivory' : 'gold');
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.accent = palette;
    root.dataset.theme = palette === 'ivory' ? 'light' : 'dark';
    root.classList.toggle('dark', palette !== 'ivory');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',palette === 'ivory' ? '#FAF8F3' : '#071124');
    try { localStorage.setItem('portfolio-palette', palette); } catch { /* Palette switching also works without storage. */ }
  }, [palette]);
  return <div className="palette-switch" role="group" aria-label="Lab palette">{palettes.map(option => <button key={option.id} type="button" aria-pressed={palette === option.id} onClick={() => setPalette(option.id)}>{option.label}</button>)}</div>;
}
