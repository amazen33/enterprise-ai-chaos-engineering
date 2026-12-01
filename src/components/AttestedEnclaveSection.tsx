import { useState } from 'react';
import { Play, Square } from 'lucide-react';

const sequenceUrl = `${import.meta.env.BASE_URL}media/attested-ai-loop-hd.gif`;
const previewUrl = `${import.meta.env.BASE_URL}media/attested-ai-loop-preview.png`;

export function AttestedEnclaveSection() {
  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  return (
    <section
      id="attested-enclave"
      aria-labelledby="attested-enclave-title"
      className="scroll-mt-20 border-b border-slate-200 bg-white py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="attested-enclave-title" className="max-w-3xl text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          Attested Enclave &amp; Separate Safety Boundary Sequence
        </h2>
        <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          See how hardware attestation binds an ephemeral TLS public key to an enclave, how prompts
          and responses stay encrypted across an untrusted routing edge, and how telemetry redacted
          inside the trusted execution environment (TEE) reaches a separate asynchronous safety pipeline.
        </p>

        <figure className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <div
            role="region"
            aria-label="Scrollable attested enclave diagram"
            tabIndex={0}
            className="overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700"
          >
            <img
              id="attested-enclave-diagram"
              src={isPlaying ? sequenceUrl : previewUrl}
              alt="Sequence diagram showing a nonce challenge, a hardware quote bound to the TLS key, an encrypted prompt and response, and redacted telemetry sent to an asynchronous safety pipeline."
              width={1920}
              height={1080}
              loading="lazy"
              className="block h-auto w-full min-w-2xl"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                aria-controls="attested-enclave-diagram"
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
            <span className="text-sm text-slate-600">6-second loop</span>
          </figcaption>
        </figure>

        <ol className="mt-6 grid list-decimal gap-x-9 gap-y-4 pl-5 text-sm leading-relaxed text-slate-600 marker:font-semibold marker:text-slate-800 sm:grid-cols-2 lg:grid-cols-4">
          <li>
            <strong className="block font-semibold text-slate-900">Challenge the enclave</strong>
            The routing edge relays a fresh client nonce to the enclave.
          </li>
          <li>
            <strong className="block font-semibold text-slate-900">Verify the quote and key</strong>
            The client verifies the quote against a trusted attestation root and checks the nonce, expected
            enclave measurement, and ephemeral TLS public key binding.
          </li>
          <li>
            <strong className="block font-semibold text-slate-900">Stream over TLS 1.3</strong>
            The enclave proves possession of the bound key during the handshake. The edge relays
            encrypted prompts and responses and can observe traffic timing and size.
          </li>
          <li>
            <strong className="block font-semibold text-slate-900">Evaluate redacted telemetry</strong>
            The safety pipeline evaluates scoped telemetry in parallel with streaming. Its audit can
            inform a best-effort next-turn cutoff.
          </li>
        </ol>

        <p className="mt-6 border-l-2 border-blue-300 pl-3 text-sm leading-relaxed text-slate-600">
          This is a proposed architecture. The policy result shown in the diagram is illustrative.
        </p>
      </div>
    </section>
  );
}
