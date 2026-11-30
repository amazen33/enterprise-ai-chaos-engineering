# Contributing

Run `npm ci` with Node.js 24. Before submitting a change, run `npm run typecheck`, `npm test`, and `npm run build`. Recheck keyboard interaction and image and SVG downloads if the UI changes.

When changing a scenario, keep node, edge, and gate IDs consistent with the catalog. Distinguish proposed methods, modeled effects, example values, and measured evidence. Include an independently testable business or security invariant where relevant. Keep model tests deterministic and separate from infrastructure, accounts, and AI APIs.

Describe the reason for the change and the checks you ran. Refer to [SECURITY.md](SECURITY.md) for sensitive reports. The [project license](LICENSE) covers the release source and original artwork. Confirm rights and document provenance before submitting third-party assets.
