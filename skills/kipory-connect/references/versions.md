<!-- generated: kipory-skills references · source: the content hashes every generated reference page was built from · regenerated on every publish, so an edit here is overwritten -->

# Reference versions

Every page under `references/api/`, `references/functions/` and `references/packs/` across these skills, and `references/refusal-codes.md` in this one, was generated from the sources below. The deployment serves each hash live; `scripts/sync.mjs` in this skill compares them and, from the per-item hashes in `manifest.json` beside this file, names the packs, functions, routes and pages to read live instead. **When they differ, the deployment wins.**

| Source | Version | Served live as |
| --- | --- | --- |
| packs | `a2dbadeea953` | `version` on `GET /v1/capability-packs` |
| functions | `b60917495a9832bc7857db51789b552ba25240bfb7db86c8203df5405a89e871` | `version` on `GET /v1/functions` |
| api | `d833a86b0479` | `info["x-kipory-surface-version"]` on `GET /v1/openapi.json` |
| codes | `7a4a50f6ebec` | `info["x-kipory-refusal-codes-version"]` on `GET /v1/openapi.json` |

Function pages: 122 customer functions, key set `760447de6e57`; platform-only, listed live and not documented: `description.brief`, `description.plan`, `description.write`, `explaining.brief`, `explaining.plan`, `explaining.write`, `placing.brief`, `placing.plan`, `placing.write`.

Kipory's seeded abilities: 59 rows, set `500ff0f05515`; their pages say `Origin: ability`.

Document format: `14` — the `kipory:` version these skills write. The deployment serves the one it reads as `documentFormat.version` on `GET /v1/platform-status`; when they differ, every document in this bundle's format is refused with `DOCUMENT_VERSION_UNSUPPORTED`.
