<!-- generated: kipory-skills references · source: the content hashes every generated reference page was built from · regenerated on every publish, so an edit here is overwritten -->

# Reference versions

Every page under `references/api/`, `references/functions/` and `references/packs/` across these skills, and `references/refusal-codes.md` in this one, was generated from the sources below. The deployment serves each hash live; `scripts/sync.mjs` in this skill compares them and, from the per-item hashes in `manifest.json` beside this file, names the packs, functions, routes and pages to read live instead. **When they differ, the deployment wins.**

| Source | Version | Served live as |
| --- | --- | --- |
| packs | `d918a6478e6d` | `version` on `GET /v1/capability-packs` |
| functions | `d504654a7b9323a3fc9ae56bc216942a7a83f155c30b5a4f9cbc0caeef948d1d` | `version` on `GET /v1/functions` |
| api | `6de6cc57998b` | `info["x-kipory-surface-version"]` on `GET /v1/openapi.json` |
| codes | `586969c04a33` | `info["x-kipory-refusal-codes-version"]` on `GET /v1/openapi.json` |

Function pages: 118 customer functions, key set `eef7295d0285`; platform-only, listed live and not documented: `description.brief`, `description.plan`, `description.write`, `explaining.brief`, `explaining.plan`, `explaining.write`, `placing.brief`, `placing.plan`, `placing.write`, `term.threshold-gate`.

Kipory's seeded abilities: 59 rows, set `500ff0f05515`; their pages say `Origin: ability`.

Document format: `14` — the `kipory:` version these skills write. The deployment serves the one it reads as `documentFormat.version` on `GET /v1/platform-status`; when they differ, every document in this bundle's format is refused with `DOCUMENT_VERSION_UNSUPPORTED`.
