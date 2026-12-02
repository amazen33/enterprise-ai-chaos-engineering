import { AnimatedDiagram } from './AnimatedDiagram';

export function AttestedEnclaveSection() {
  return (
    <section
      id="attested-enclave"
      aria-labelledby="attested-enclave-title"
      className="scroll-mt-28 border-b border-slate-200 bg-white py-12 sm:py-16 lg:scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="attested-enclave-title" className="max-w-3xl text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          Attested inference and asynchronous safety review
        </h2>
        <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          The client verifies the enclave before sending a prompt over a TLS connection that terminates
          inside it. Selected interaction records take a separate encrypted path to an independently
          attested safety review runtime. This sequence is a reference design for the lab.
        </p>

        <AnimatedDiagram
          id="attested-enclave-diagram"
          label="Scrollable attested enclave diagram"
          alt="The client verifies a key-bound enclave quote and streams over TLS through an untrusted relay. Selected records pass through encrypted customer-controlled storage for separate attested safety review, which emits bounded signals and returns encrypted detailed results."
          animation="post-3-attested-ai-loop.webp"
          gif="post-3-attested-ai-loop.gif"
          preview="post-3-attested-ai-loop-preview.webp"
          width={1600}
          height={900}
          loopLabel="6-second loop"
        />

        <ol className="mt-6 grid list-decimal gap-x-9 gap-y-4 pl-5 text-sm leading-relaxed text-slate-600 marker:font-semibold marker:text-slate-800 sm:grid-cols-2 lg:grid-cols-3">
          <li>
            <strong className="block font-semibold text-slate-900">Challenge the enclave</strong>
            The routing edge relays a fresh client nonce to the enclave.
          </li>
          <li>
            <strong className="block font-semibold text-slate-900">Verify the quote and key</strong>
            The verifier checks the attestation chain, nonce freshness, approved measurements, and binding
            to the enclave’s short-lived TLS authentication key.
          </li>
          <li>
            <strong className="block font-semibold text-slate-900">Stream over TLS 1.3</strong>
            The client confirms that the TLS endpoint proves possession of the bound key before sending
            protected data. The relay can still observe traffic timing and size.
          </li>
          <li>
            <strong className="block font-semibold text-slate-900">Store selected records</strong>
            The enclave encrypts selected records for customer-controlled storage. Selection, retention,
            and key access follow customer policy.
          </li>
          <li>
            <strong className="block font-semibold text-slate-900">Review in a separate attested runtime</strong>
            Release decryption capability only to the authorized, attested review workload. Track review
            lag and failures independently from inference availability.
          </li>
          <li>
            <strong className="block font-semibold text-slate-900">Constrain both outputs</strong>
            Output A releases only allowlisted safety signals and operational metadata. Output B returns
            detailed findings encrypted to customer-controlled storage.
          </li>
        </ol>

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
