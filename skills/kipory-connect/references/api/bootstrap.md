<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Bootstrap

One read for a project's whole authored configuration, versioned, plus a stream that says when it moves. The first call to make after connecting to a project that already exists.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/bootstrap`](#get-v1-bootstrap) |  |
| `GET` | [`/v1/bootstrap/stream`](#get-v1-bootstrap-stream) |  |

### `GET /v1/bootstrap`

A project's whole configuration addressed by id — flows, steps, tables, endpoints, schedules, triggers and the rest — plus the caller's slice of the tenancy tree, as one snapshot. Each section carries the structure version it last changed at; narrow the answer with `sections`, or with `since` to get only what changed after a version you hold. A full answer carries an ETag, and `If-None-Match` returns 304 while it still holds.
To edit the configuration and send it back, read `GET /v1/projects/{nodeId}/document` instead: the same configuration addressed by key, in the format that `POST /v1/projects/{nodeId}/document/plan` and `POST /v1/projects/{nodeId}/document` take. To hear when this snapshot changes, hold `GET /v1/bootstrap/stream` open. For one row, its own read is simpler (`GET /v1/flows/{id}`, …).
**VIEWER** on the project.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project to snapshot. Required. |
| `sections` | `string` | no | Comma-separated section names to return: `project`, `schema`, `relations`, `events`, `flows`, `endpoints`, `tools`, `agents`, `triggers`, `schedules`, `sources`, `evals`, `tenancy`; omit for all. A name that is not a section is refused with 422. |
| `since` | `string` | no | Return only the sections that changed after this version — pass back the `structureVersion` you already hold. A value equal to the current one returns no section content and is not an error. A value ABOVE it returns everything: the version moved backwards (a restore or rollback). Digits only; anything else is a 422. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `structureVersion` | `string` | yes | Version of the project's configuration that this snapshot describes exactly. A string because the number can exceed a JavaScript integer. |
| `tenancyVersion` | `string` | yes | Separate version for the `tenancy` section: a digest, not a counter, and it differs by caller. |
| `capturedAt` | `string` | yes | When this snapshot was taken (ISO-8601). |
| `sections` | `object` | yes | The current version of every section, including ones this response did not return. |
| `project` | `object` | no | Project-level settings, route enablement, model bindings and the project's search profiles. Absent when unchanged since `?since=` or not requested. |
| `schema` | `object` | no | Tables, types and vocabulary definitions. Absent when unchanged or not requested. |
| `relations` | `object` | no | Relations and the table pairs each may connect. Absent when unchanged or not requested. |
| `events` | `object` | no | Event types, each carrying its namespace (`categoryKey`). Absent when unchanged or not requested. |
| `flows` | `object` | no | Flows and their steps. Absent when unchanged or not requested. |
| `endpoints` | `object` | no | The project's endpoints, and those that could not be read. Absent when unchanged or not requested. |
| `tools` | `object` | no | The project's tools: flows it offers to AI apps. Absent when unchanged or not requested. |
| `agents` | `object` | no | The project's agents, with its own harnesses and skills, by name. Absent when unchanged or not requested. |
| `triggers` | `object` | no | The project's triggers. Absent when unchanged or not requested. |
| `schedules` | `object` | no | The project's schedules. Absent when unchanged or not requested. |
| `sources` | `object` | no | The project's sources: what its triggers and records hold. Absent when unchanged or not requested. |
| `evals` | `object` | no | Eval suites and cases. Absent when unchanged or not requested. |
| `tenancy` | `object` | no | The project's identity and your slice of the ownership tree. Versioned separately by `tenancyVersion`. Absent when unchanged or not requested. |

### `GET /v1/bootstrap/stream`

Server-Sent Events. Emits `open` with the project's current structure version, `changed` when that version advances, and `bye` with a reason before closing. Frames carry a version and section names only — never configuration. Answer a frame with `GET /v1/bootstrap?since=<version>`.

**Streams.** The success response is `text/event-stream`, not JSON. Event names: `open`, `changed`, `close`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project to snapshot. Required. |

**Response `200`** (first frame shape, when declared)

One of 3 shapes:

Shape 1, with `project`, `version`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `type` | `"open"` | yes | Always `open` — the first frame on every connection. ⚠️ ACT ON IT, not only on `changed`: configuration moves while you are disconnected, and every deploy closes every connection, so a client that ignores this is silently stale after each release. |
| `project` | `string` | yes | The project's NODE id — what you passed as `?project=`, and what to pass back when refetching. Not the project's own id, which is a different value. |
| `version` | `string` | yes | The configuration version in force right now. Compare it with the one you hold to decide whether to refetch. |

Shape 2, with `project`, `version`, `sections`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `type` | `"changed"` | yes | Always `changed`. One frame per version advance, no matter how many sections moved. |
| `project` | `string` | yes | The project's node id, as on the `open` frame. |
| `version` | `string` | yes | The version this change advanced to. |
| `sections` | `string[]` | yes | Which sections moved, as `?sections=` names them. Refetch naming only these. |

Shape 3, with `reason`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `type` | `"close"` | yes | Always `close`. The server is ending the stream deliberately — this is an orderly goodbye, not a fault. |
| `reason` | `"lifetime" \| "transport-unavailable" \| "revoked" \| "terminal" \| "too-slow"` | yes | Why the stream is ending. ⚠️ If you do not recognise the value, treat it as `lifetime` and reconnect with jitter. |
