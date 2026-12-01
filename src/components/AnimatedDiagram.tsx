import { useState } from 'react';
import { Play, Square } from 'lucide-react';

interface AnimatedDiagramProps {
  id: string;
  label: string;
  alt: string;
  gif: string;
  preview: string;
  width: number;
  height: number;
  loopLabel: string;
  autoPlay?: boolean;
}

export function AnimatedDiagram({
  id,
  label,
  alt,
  gif,
  preview,
  width,
  height,
  loopLabel,
  autoPlay = false,
}: AnimatedDiagramProps) {
  const [isPlaying, setIsPlaying] = useState(
    () => autoPlay && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const sequenceUrl = `${import.meta.env.BASE_URL}media/${gif}`;
  const previewUrl = `${import.meta.env.BASE_URL}media/${preview}`;

  return (
    <figure className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className="overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700"
      >
        <img
          id={id}
          src={isPlaying ? sequenceUrl : previewUrl}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className="block h-auto w-full min-w-2xl"
        />
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-controls={id}
            onClick={() => setIsPlaying((playing) => !playing)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 cursor-pointer"
          >
            {isPlaying ? <Square className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
            {isPlaying ? 'Stop animation' : 'Play animation'}
          </button>
          <a
            href={sequenceUrl}
            className="rounded-sm text-sm font-medium text-slate-700 hover:text-slate-900 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Open GIF
          </a>
        </div>
        <span className="text-sm text-slate-600">{loopLabel}</span>
      </figcaption>
    </figure>
  );
}
