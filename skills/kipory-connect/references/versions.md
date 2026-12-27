<!-- generated: kipory-skills references · source: the content hashes every generated reference page was built from · regenerated on every publish, so an edit here is overwritten -->

# Reference versions

Every page under `references/api/`, `references/functions/` and `references/packs/` across these skills, and `references/refusal-codes.md` in this one, was generated from the sources below. The deployment serves each hash live; `scripts/sync.mjs` in this skill compares them and, from the per-item hashes in `manifest.json` beside this file, names the packs, functions, routes and pages to read live instead. **When they differ, the deployment wins.**

| Source | Version | Served live as |
| --- | --- | --- |
| packs | `5a385099b1d6` | `version` on `GET /v1/capability-packs` |
| functions | `e9b33ef08f1e62de5a17355b56dc42d61da1c30e323f1ef8439f14e3678da699` | `version` on `GET /v1/functions` |
| api | `9bd753ec3e00` | `info["x-kipory-surface-version"]` on `GET /v1/openapi.json` |
| codes | `ed0cd197b45c` | `info["x-kipory-refusal-codes-version"]` on `GET /v1/openapi.json` |

Function pages: 123 customer functions, key set `8105f7227124`; platform-only, listed live and not documented: `description.brief`, `description.brief-flow`, `description.plan`, `description.write`, `description.write-flow`, `explaining.brief`, `explaining.plan`, `explaining.write`, `placing.brief`, `placing.plan`, `placing.write`.

Kipory's seeded abilities: 60 rows, set `f9c9235c0bc8`; their pages say `Origin: ability`.

Document format: `14` — the `kipory:` version these skills write. The deployment serves the one it reads as `documentFormat.version` on `GET /v1/platform-status`; when they differ, every document in this bundle's format is refused with `DOCUMENT_VERSION_UNSUPPORTED`.
