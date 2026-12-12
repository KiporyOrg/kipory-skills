<!-- generated: kipory-skills references · source: the content hashes every generated reference page was built from · regenerated on every publish, so an edit here is overwritten -->

# Reference versions

Every page under `references/api/`, `references/functions/` and `references/packs/` across these skills, and `references/refusal-codes.md` in this one, was generated from the sources below. The deployment serves each hash live; `scripts/sync.mjs` in this skill compares them and, from the per-item hashes in `manifest.json` beside this file, names the packs, functions, routes and pages to read live instead. **When they differ, the deployment wins.**

| Source | Version | Served live as |
| --- | --- | --- |
| packs | `f83da8ce15ad` | `version` on `GET /v1/capability-packs` |
| functions | `276153bbe7c8cc0478cb74269c5516c8d00bf293fee3d2469fade5ac311e8049` | `version` on `GET /v1/functions` |
| api | `afa751532971` | `info["x-kipory-surface-version"]` on `GET /v1/openapi.json` |
| codes | `1f10f53bea48` | `info["x-kipory-refusal-codes-version"]` on `GET /v1/openapi.json` |

Function pages: 116 customer functions, key set `d483db525bf3`; platform-only, listed live and not documented: `description.brief`, `description.plan`, `description.write`, `term.threshold-gate`.

Kipory's seeded abilities: 59 rows, set `4b9a74417e2d`; their pages say `Origin: ability`.

Document format: `13` — the `kipory:` version these skills write. The deployment serves the one it reads as `documentFormat.version` on `GET /v1/platform-status`; when they differ, every document in this bundle's format is refused with `DOCUMENT_VERSION_UNSUPPORTED`.
