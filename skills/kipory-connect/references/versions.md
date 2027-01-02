<!-- generated: kipory-skills references · source: the content hashes every generated reference page was built from · regenerated on every publish, so an edit here is overwritten -->

# Reference versions

Every page under `references/api/`, `references/functions/` and `references/packs/` across these skills, and `references/refusal-codes.md` in this one, was generated from the sources below. The deployment serves each hash live; `scripts/sync.mjs` in this skill compares them and, from the per-item hashes in `manifest.json` beside this file, names the packs, functions, routes and pages to read live instead. **When they differ, the deployment wins.**

| Source | Version | Served live as |
| --- | --- | --- |
| packs | `b6d32ed88f07` | `version` on `GET /v1/capability-packs` |
| functions | `70ef71a050eb29d2d919399957a47c59665847c42d6b93e3f159bb97abe93e55` | `version` on `GET /v1/functions` |
| api | `597310c22291` | `info["x-kipory-surface-version"]` on `GET /v1/openapi.json` |
| codes | `ca1defd358b6` | `info["x-kipory-refusal-codes-version"]` on `GET /v1/openapi.json` |

Function pages: 147 customer functions, key set `3a1097d5c72c`; platform-only, listed live and not documented: `changing.brief`, `changing.check`, `description.brief`, `description.brief-flow`, `description.check-flow`, `description.plan`, `description.repair-flow`, `description.write`, `description.write-flow`, `diagnosing.brief`, `diagnosing.check`, `explaining.brief`, `explaining.plan`, `explaining.write`, `making.brief`, `making.check`, `making.write`, `placing.brief`, `placing.plan`, `placing.write`, `story.ask`, `story.plan`, `story.write`, `suggesting.brief`, `suggesting.write`.

Kipory's seeded abilities: 61 rows, set `36f467b26ac5`; their pages say `Origin: ability`.

Document format: `14` — the `kipory:` version these skills write. The deployment serves the one it reads as `documentFormat.version` on `GET /v1/platform-status`; when they differ, every document in this bundle's format is refused with `DOCUMENT_VERSION_UNSUPPORTED`.
