<!-- generated: kipory-skills references · source: the content hashes every generated reference page was built from · regenerated on every publish, so an edit here is overwritten -->

# Reference versions

Every page under `references/api/`, `references/functions/` and `references/packs/` across these skills, and `references/refusal-codes.md` in this one, was generated from the sources below. The deployment serves each hash live; `scripts/sync.mjs` in this skill compares them and, from the per-item hashes in `manifest.json` beside this file, names the packs, functions, routes and pages to read live instead. **When they differ, the deployment wins.**

| Source | Version | Served live as |
| --- | --- | --- |
| packs | `c30eab011ad9` | `version` on `GET /v1/capability-packs` |
| functions | `3b99517e2b170f1491ee74827da55a1039b2696456fb66263858d1caa11ed73e` | `version` on `GET /v1/functions` |
| api | `2a957dddd577` | `info["x-kipory-surface-version"]` on `GET /v1/openapi.json` |
| codes | `4462928edb78` | `info["x-kipory-refusal-codes-version"]` on `GET /v1/openapi.json` |

Function pages: 117 customer functions, key set `f3f95a9f2036`; platform-only, listed live and not documented: `description.brief`, `description.plan`, `description.write`, `explaining.brief`, `explaining.plan`, `explaining.write`, `placing.brief`, `placing.plan`, `placing.write`, `term.threshold-gate`.

Kipory's seeded abilities: 59 rows, set `500ff0f05515`; their pages say `Origin: ability`.

Document format: `14` — the `kipory:` version these skills write. The deployment serves the one it reads as `documentFormat.version` on `GET /v1/platform-status`; when they differ, every document in this bundle's format is refused with `DOCUMENT_VERSION_UNSUPPORTED`.
