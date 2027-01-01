<!-- generated: kipory-skills references · source: the content hashes every generated reference page was built from · regenerated on every publish, so an edit here is overwritten -->

# Reference versions

Every page under `references/api/`, `references/functions/` and `references/packs/` across these skills, and `references/refusal-codes.md` in this one, was generated from the sources below. The deployment serves each hash live; `scripts/sync.mjs` in this skill compares them and, from the per-item hashes in `manifest.json` beside this file, names the packs, functions, routes and pages to read live instead. **When they differ, the deployment wins.**

| Source | Version | Served live as |
| --- | --- | --- |
| packs | `1d96492a4da7` | `version` on `GET /v1/capability-packs` |
| functions | `fef7f1d7e2ecb635f7ab6ccfe47967d214ae824ad14d46917fc177b8322b8b8b` | `version` on `GET /v1/functions` |
| api | `ab7008d9060f` | `info["x-kipory-surface-version"]` on `GET /v1/openapi.json` |
| codes | `40e6dbee88a5` | `info["x-kipory-refusal-codes-version"]` on `GET /v1/openapi.json` |

Function pages: 142 customer functions, key set `88c49c4e5a1e`; platform-only, listed live and not documented: `changing.brief`, `changing.check`, `description.brief`, `description.brief-flow`, `description.check-flow`, `description.plan`, `description.repair-flow`, `description.write`, `description.write-flow`, `explaining.brief`, `explaining.plan`, `explaining.write`, `placing.brief`, `placing.plan`, `placing.write`, `story.ask`, `story.plan`, `story.write`, `suggesting.brief`, `suggesting.write`.

Kipory's seeded abilities: 60 rows, set `f9c9235c0bc8`; their pages say `Origin: ability`.

Document format: `14` — the `kipory:` version these skills write. The deployment serves the one it reads as `documentFormat.version` on `GET /v1/platform-status`; when they differ, every document in this bundle's format is refused with `DOCUMENT_VERSION_UNSUPPORTED`.
