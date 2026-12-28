<!-- generated: kipory-skills references · source: the content hashes every generated reference page was built from · regenerated on every publish, so an edit here is overwritten -->

# Reference versions

Every page under `references/api/`, `references/functions/` and `references/packs/` across these skills, and `references/refusal-codes.md` in this one, was generated from the sources below. The deployment serves each hash live; `scripts/sync.mjs` in this skill compares them and, from the per-item hashes in `manifest.json` beside this file, names the packs, functions, routes and pages to read live instead. **When they differ, the deployment wins.**

| Source | Version | Served live as |
| --- | --- | --- |
| packs | `208be9ebc4b2` | `version` on `GET /v1/capability-packs` |
| functions | `9b0d3515cd470af5b5001c90be5e4462d29762a9dcfee81764c7cdccae88ab7f` | `version` on `GET /v1/functions` |
| api | `fae13af3d9a6` | `info["x-kipory-surface-version"]` on `GET /v1/openapi.json` |
| codes | `77ed50dee760` | `info["x-kipory-refusal-codes-version"]` on `GET /v1/openapi.json` |

Function pages: 127 customer functions, key set `11e339d3300c`; platform-only, listed live and not documented: `description.brief`, `description.brief-flow`, `description.plan`, `description.write`, `description.write-flow`, `explaining.brief`, `explaining.plan`, `explaining.write`, `placing.brief`, `placing.plan`, `placing.write`.

Kipory's seeded abilities: 60 rows, set `f9c9235c0bc8`; their pages say `Origin: ability`.

Document format: `14` — the `kipory:` version these skills write. The deployment serves the one it reads as `documentFormat.version` on `GET /v1/platform-status`; when they differ, every document in this bundle's format is refused with `DOCUMENT_VERSION_UNSUPPORTED`.
