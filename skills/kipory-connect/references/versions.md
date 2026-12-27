<!-- generated: kipory-skills references · source: the content hashes every generated reference page was built from · regenerated on every publish, so an edit here is overwritten -->

# Reference versions

Every page under `references/api/`, `references/functions/` and `references/packs/` across these skills, and `references/refusal-codes.md` in this one, was generated from the sources below. The deployment serves each hash live; `scripts/sync.mjs` in this skill compares them and, from the per-item hashes in `manifest.json` beside this file, names the packs, functions, routes and pages to read live instead. **When they differ, the deployment wins.**

| Source | Version | Served live as |
| --- | --- | --- |
| packs | `a4361be5dc28` | `version` on `GET /v1/capability-packs` |
| functions | `0ea67c90814ad1a8b396da8cea5a8adbe2e5a486070fd789477bdf7a6467804c` | `version` on `GET /v1/functions` |
| api | `708730e80b98` | `info["x-kipory-surface-version"]` on `GET /v1/openapi.json` |
| codes | `c98fdf1b5fd5` | `info["x-kipory-refusal-codes-version"]` on `GET /v1/openapi.json` |

Function pages: 123 customer functions, key set `8105f7227124`; platform-only, listed live and not documented: `description.brief`, `description.brief-flow`, `description.plan`, `description.write`, `description.write-flow`, `explaining.brief`, `explaining.plan`, `explaining.write`, `placing.brief`, `placing.plan`, `placing.write`.

Kipory's seeded abilities: 60 rows, set `f9c9235c0bc8`; their pages say `Origin: ability`.

Document format: `14` — the `kipory:` version these skills write. The deployment serves the one it reads as `documentFormat.version` on `GET /v1/platform-status`; when they differ, every document in this bundle's format is refused with `DOCUMENT_VERSION_UNSUPPORTED`.
