<!-- generated: kipory-skills references · source: the content hashes every generated reference page was built from · regenerated on every publish, so an edit here is overwritten -->

# Reference versions

Every page under `references/api/`, `references/functions/` and `references/packs/` across these skills, and `references/refusal-codes.md` in this one, was generated from the sources below. The deployment serves each hash live; `scripts/sync.mjs` in this skill compares them and, from the per-item hashes in `manifest.json` beside this file, names the packs, functions, routes and pages to read live instead. **When they differ, the deployment wins.**

| Source | Version | Served live as |
| --- | --- | --- |
| packs | `0e533afec143` | `version` on `GET /v1/capability-packs` |
| functions | `45f02b4d94588ff13b4386cf7cc0070744c03ec34091203821e1e13496de2a01` | `version` on `GET /v1/functions` |
| api | `d46366a38b02` | `info["x-kipory-surface-version"]` on `GET /v1/openapi.json` |
| codes | `d64038f7a4ca` | `info["x-kipory-refusal-codes-version"]` on `GET /v1/openapi.json` |

Function pages: 126 customer functions, key set `7002b70078ef`; platform-only, listed live and not documented: `description.brief`, `description.brief-flow`, `description.plan`, `description.write`, `description.write-flow`, `explaining.brief`, `explaining.plan`, `explaining.write`, `placing.brief`, `placing.plan`, `placing.write`.

Kipory's seeded abilities: 60 rows, set `f9c9235c0bc8`; their pages say `Origin: ability`.

Document format: `14` — the `kipory:` version these skills write. The deployment serves the one it reads as `documentFormat.version` on `GET /v1/platform-status`; when they differ, every document in this bundle's format is refused with `DOCUMENT_VERSION_UNSUPPORTED`.
