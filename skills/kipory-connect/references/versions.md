<!-- generated: kipory-skills references · source: the content hashes every generated reference page was built from · regenerated on every publish, so an edit here is overwritten -->

# Reference versions

Every page under `references/api/`, `references/functions/` and `references/packs/` across these skills, and `references/refusal-codes.md` in this one, was generated from the sources below. The deployment serves each hash live; `scripts/sync.mjs` in this skill compares them and, from the per-item hashes in `manifest.json` beside this file, names the packs, functions, routes and pages to read live instead. **When they differ, the deployment wins.**

| Source | Version | Served live as |
| --- | --- | --- |
| packs | `24f5f518f0c0` | `version` on `GET /v1/capability-packs` |
| functions | `e5946cab744cbfe64969cf6f739604e1d47804edeff15ffd738aa41685129720` | `version` on `GET /v1/functions` |
| api | `9507f0e9c471` | `info["x-kipory-surface-version"]` on `GET /v1/openapi.json` |
| codes | `f55021ccccf0` | `info["x-kipory-refusal-codes-version"]` on `GET /v1/openapi.json` |

Function pages: 122 customer functions, key set `760447de6e57`; platform-only, listed live and not documented: `description.brief`, `description.plan`, `description.write`, `explaining.brief`, `explaining.plan`, `explaining.write`, `placing.brief`, `placing.plan`, `placing.write`.

Kipory's seeded abilities: 59 rows, set `500ff0f05515`; their pages say `Origin: ability`.

Document format: `14` — the `kipory:` version these skills write. The deployment serves the one it reads as `documentFormat.version` on `GET /v1/platform-status`; when they differ, every document in this bundle's format is refused with `DOCUMENT_VERSION_UNSUPPORTED`.
