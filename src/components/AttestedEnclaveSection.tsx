import { REFERENCE_NOTICE, REVIEW_LIMIT, ZERO_TRUST } from '../data/governance';
import { SERIES_MEDIA } from '../data/seriesMedia';
import { AnimatedDiagram } from './AnimatedDiagram';

export function AttestedEnclaveSection({ onExploreScenario }: { onExploreScenario: (id: string) => void }) {
  return (
    <section
      id="attested-enclave"
      aria-labelledby="attested-enclave-title"
      className="scroll-mt-28 border-b border-slate-200 bg-white py-12 sm:py-16 lg:scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="attested-enclave-title" className="max-w-3xl text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          Confidential AI · Two independent protection flows
        </h2>
        <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          The client verifies the enclave before sending a prompt over a TLS connection that terminates
          inside it. Selected interaction records take a separate encrypted path to an independently
          attested safety review runtime.
        </p>

        <p className="mt-2 text-sm text-slate-600">{REFERENCE_NOTICE}</p>
        <AnimatedDiagram
          id="attested-enclave-diagram"
          label="Scrollable attested enclave diagram"
          alt="The client verifies a key-bound enclave quote and streams over TLS through an untrusted relay. Selected records pass through encrypted customer-controlled storage for separate attested safety review, which emits bounded signals and returns encrypted detailed results."
          {...SERIES_MEDIA.confidential}
        />

        <div className="mt-6 grid gap-6 text-sm leading-relaxed text-slate-700 lg:grid-cols-2">
          <article>
            <h3 className="text-lg font-semibold text-slate-900">Flow A · Synchronous Private Inference</h3>
            <ol className="mt-2 list-decimal space-y-2 pl-5">
              <li>The client challenges the hardware TEE with a fresh nonce through an untrusted routing edge. The signed hardware quote binds the nonce and the enclave’s ephemeral TLS public key.</li>
              <li>Verify the quote chain, nonce, approved workload measurements and key binding. Require proof of key possession during the TLS handshake. Withhold protected inputs if verification fails.</li>
              <li>Use key-pinned TLS 1.3 for the end-to-end encrypted prompt and response stream. The routing edge relays ciphertext without key access. Traffic size and timing may remain visible.</li>
            </ol>
            <a href="#scenario-view" onClick={() => onExploreScenario('sec_quote_mismatch')} className="mt-3 inline-block font-semibold text-blue-700 underline underline-offset-2">Model a quote or key mismatch</a>
          </article>
          <article>
            <h3 className="text-lg font-semibold text-slate-900">Flow B · Asynchronous Private Safety Processing</h3>
            <ol className="mt-2 list-decimal space-y-2 pl-5">
              <li>Encrypt selected interaction records and write them asynchronously to customer-controlled regional storage. The customer governs keys, access and retention. Inference can proceed without waiting for review.</li>
              <li>Authorize key access independently inside a separate attested safety boundary. Only the approved hardware-attested Safety Review Runtime processes protected content. Humans have no access to that content.</li>
              <li><strong>Output A</strong> permits only bounded safety signals and approved operational metadata in plaintext. <strong>Output B</strong> returns encrypted detailed safety results to customer-controlled storage.</li>
            </ol>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 font-semibold text-blue-700">
              <a href="#scenario-view" onClick={() => onExploreScenario('sec_review_unavailable')} className="underline underline-offset-2">Model delayed review</a>
              <a href="#scenario-view" onClick={() => onExploreScenario('sec_review_disclosure')} className="underline underline-offset-2">Model blocked disclosure</a>
            </p>
          </article>
        </div>
        <div className="mt-6 rounded-xl bg-slate-900 p-5 text-sm leading-relaxed text-slate-100">
          <h3 className="font-semibold text-teal-200">Zero Trust Overlay</h3>
          <p className="mt-1">{ZERO_TRUST}</p>
          <p className="mt-2">{REVIEW_LIMIT}</p>
          <a href="https://csrc.nist.gov/pubs/sp/800/207/final" className="mt-2 inline-block underline underline-offset-2">NIST SP 800-207</a>
        </div>

        <div className="mt-5 max-w-4xl text-sm leading-relaxed text-slate-700">
          <h3 className="font-semibold text-slate-900">OpenAI Zero Data Retention and Private Safety Processing</h3>
          <p className="mt-1">
            Check eligibility, endpoint exceptions and retention settings in the provider documentation.
            Review the data controls, private inference and safety processing commitments separately.{' '}
            <a href="https://openai.com/business/private-intelligence/" className="font-semibold text-blue-700 underline underline-offset-2">
              OpenAI Private Intelligence
            </a>
          </p>
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
            <a href="https://developers.openai.com/api/docs/guides/your-data" className="font-semibold text-blue-700 underline underline-offset-2">
              OpenAI API data controls
            </a>
            <a href="https://developers.openai.com/api/docs/guides/private-safety-processing" className="font-semibold text-blue-700 underline underline-offset-2">
              OpenAI Private Safety Processing
            </a>
          </p>
        </div>

        <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm leading-relaxed text-slate-700">
          <h3 className="font-semibold text-slate-900">Evidence to collect in an implementation</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Record verifier decisions for stale quotes and mismatched keys. Confirm the client sends zero prompt bytes in both cases.</li>
            <li>Measure inference latency and review lag separately during a review outage. Confirm allowed inference stays available and pending reviews remain visible.</li>
            <li>Audit review key grants and verify Output A against its exact disclosure schema. Confirm detailed results remain ciphertext outside authorized boundaries.</li>
          </ul>
          <p className="mt-3">
            Asynchronous review may finish after the response has streamed. Any control that must act
            before release belongs in the synchronous path. These checks require an attested deployment.
          </p>
        </div>

        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a href="https://www.rfc-editor.org/rfc/rfc9334.html" className="font-semibold text-blue-700 underline underline-offset-2">
            IETF remote attestation architecture
          </a>
          <a href="https://www.rfc-editor.org/rfc/rfc8446.html" className="font-semibold text-blue-700 underline underline-offset-2">
            TLS 1.3 specification
          </a>
        </p>
      </div>
    </section>
  );
}
