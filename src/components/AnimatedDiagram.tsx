import { useState } from 'react';
import { Play, Square } from 'lucide-react';

interface AnimatedDiagramProps {
  id: string;
  label: string;
  alt: string;
  animation: string;
  gif: string;
  preview: string;
  width: number;
  height: number;
  loopLabel: string;
}

export function AnimatedDiagram({
  id,
  label,
  alt,
  animation,
  gif,
  preview,
  width,
  height,
  loopLabel,
}: AnimatedDiagramProps) {
  const [isPlaying, setIsPlaying] = useState(
    () => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [animationLoaded, setAnimationLoaded] = useState(false);
  const mediaPath = `${import.meta.env?.BASE_URL ?? '/'}media/`;

  return (
    <figure className="mt-6 overflow-hidden rounded-xl border border-rule bg-paper">
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className="overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand"
      >
        <div id={id} className="relative min-w-2xl">
          <img
            src={`${mediaPath}${preview}`}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            className="block h-auto w-full"
          />
          {isPlaying && (
            <img
              src={`${mediaPath}${animation}`}
              alt=""
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
              onLoad={() => setAnimationLoaded(true)}
              onError={() => setIsPlaying(false)}
              className={`absolute inset-0 block h-auto w-full ${animationLoaded ? '' : 'opacity-0'}`}
            />
          )}
        </div>
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-rule bg-surface px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-controls={id}
            onClick={() => {
              setAnimationLoaded(false);
              setIsPlaying((playing) => !playing);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-action px-3 py-2 text-sm font-semibold text-on-action hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer"
          >
            {isPlaying ? <Square className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
            {isPlaying ? 'Stop animation' : 'Play animation'}
          </button>
          <a
            href={`${mediaPath}${gif}`}
            className="rounded-sm text-sm font-medium text-ink hover:text-ink hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Open full-size GIF
          </a>
        </div>
        <span className="text-sm text-muted">{loopLabel}</span>
      </figcaption>
    </figure>
  );
}
