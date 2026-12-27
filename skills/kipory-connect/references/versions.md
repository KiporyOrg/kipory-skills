<!-- generated: kipory-skills references · source: the content hashes every generated reference page was built from · regenerated on every publish, so an edit here is overwritten -->

# Reference versions

Every page under `references/api/`, `references/functions/` and `references/packs/` across these skills, and `references/refusal-codes.md` in this one, was generated from the sources below. The deployment serves each hash live; `scripts/sync.mjs` in this skill compares them and, from the per-item hashes in `manifest.json` beside this file, names the packs, functions, routes and pages to read live instead. **When they differ, the deployment wins.**

| Source | Version | Served live as |
| --- | --- | --- |
| packs | `88d910d37c2f` | `version` on `GET /v1/capability-packs` |
| functions | `024a47ca75d1808e50a438189d20e4ac32b36223f6b96d239592b931fe192d1e` | `version` on `GET /v1/functions` |
| api | `e823aab9d1fa` | `info["x-kipory-surface-version"]` on `GET /v1/openapi.json` |
| codes | `4359656ac505` | `info["x-kipory-refusal-codes-version"]` on `GET /v1/openapi.json` |

Function pages: 122 customer functions, key set `760447de6e57`; platform-only, listed live and not documented: `description.brief`, `description.brief-flow`, `description.plan`, `description.write`, `description.write-flow`, `explaining.brief`, `explaining.plan`, `explaining.write`, `placing.brief`, `placing.plan`, `placing.write`.

Kipory's seeded abilities: 60 rows, set `f9c9235c0bc8`; their pages say `Origin: ability`.

Document format: `14` — the `kipory:` version these skills write. The deployment serves the one it reads as `documentFormat.version` on `GET /v1/platform-status`; when they differ, every document in this bundle's format is refused with `DOCUMENT_VERSION_UNSUPPORTED`.
