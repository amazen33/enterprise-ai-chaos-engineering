# Security model

The shipped prototype is a static browser app that displays local scenario data and exports SVG. It has no Gemini request path, backend, credential requirement, agent execution, or external authorization integration. AI Studio metadata remains for the preview. The Google Fonts stylesheet supplies typography, with local font fallbacks if that request is unavailable.

## Project controls

- Keep credentials out of source, builds, and logs. Git ignores local `.env*` files except the credential-free template. A future server-side integration should obtain `GEMINI_API_KEY` through a server secret store and avoid Vite client environment variables and build-time substitution for credentials.
- The build workflow uses dependency integrity data from the npm lockfile, pinned GitHub Actions, and a read-only repository token. It provides no application credentials to pull-request code. Review dependency advisories and third-party notices before release.
- Application text is rendered as React text. SVG export escapes text fields and embeds no scripts, event handlers, external resources, or untrusted markup.

## Required invariants for a future execution environment

- **Fail closed.** If the policy service is down, times out, or returns an invalid or indeterminate result, a protected operation must not execute. Each protected dispatch requires a valid, applicable allow for the caller, tenant, action, and resource. Retries and fallbacks preserve this boundary.
- Enforce policy in the application and at tool dispatch. Treat model proposals, retrieved content, and tool outputs as untrusted data. Validate structured arguments and scope the tool identity. Agent content cannot grant itself permissions.
- Apply the [four governance controls](docs/architecture.md#bidirectional-trust) at every relevant boundary. Validate provenance, schema, content and policy for tool, RAG and MCP data, including annotations, before context admission.
- Bind required approval to the exact action, canonical payload and relevant business state. Invalidate approval on material change and obtain a fresh decision. Deduplicate business mutations using durable state, and stop retries when a prior commit cannot be reconciled.
- Record security decisions, correlation IDs, and outcome categories. Exclude raw credentials, sensitive payloads, and unnecessary personal data. Validate control behavior with independent audit and business evidence.

Report sensitive findings privately through GitHub's security reporting feature if enabled, or request a private channel from the maintainer before sharing details. Use public issues for non-sensitive defects.
