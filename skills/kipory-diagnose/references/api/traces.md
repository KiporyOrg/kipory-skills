<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Flow traces

What a run received, produced, and held in each output slot. Sampled per project, dropped on a TTL, and the list carries no payloads. `recent-records` names the records a flow ran on lately, from its traces and its run log together. `step-runs` says, per step, how each of the flow's newest runs went for it, its typical time and charge, and its last value. `step-counts` says in how many of the runs of a period each step started and failed.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/flows/{id}/recent-records`](#get-v1-flows-id-recent-records) |  |
| `GET` | [`/v1/flows/{id}/step-counts`](#get-v1-flows-id-step-counts) |  |
| `GET` | [`/v1/flows/{id}/step-runs`](#get-v1-flows-id-step-runs) |  |
| `GET` | [`/v1/flows/{id}/traces`](#get-v1-flows-id-traces) |  |
| `GET` | [`/v1/flows/{id}/traces/{traceId}`](#get-v1-flows-id-traces-traceid) |  |

### `GET /v1/flows/{id}/recent-records`

The records this flow ran on lately, named, newest first — what a preview's record picker offers before anything is typed. A capped sample, not a page. Run the flow on one with `POST /v1/flows/{id}/preview` (`input: {kind: "record", recordId}`); search every record of the project with `POST /v1/projects/{nodeId}/records/query`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The flow's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `limit` | `integer` | no | How many records to return, most recently run first, up to 50. A CAP, not a page: there is no cursor, and records deleted since their run are dropped, so fewer may come back. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `records` | `object[]` | yes | Distinct records, most recently run first. Empty for a flow no record has run through lately — and always for a PLATFORM flow. |

Each item of `records`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `recordId` | `string` | yes | The record's id. |
| `table` | `string` | yes | The record's own type — which, for a flow bound to several types, says which binding the run came through. |
| `identity` | `object` | yes | What to call the record — its natural key, or a fragment of its content when it has none. The same identity every records surface draws. |
| `lastRanAt` | `string` | yes | When this flow last ran on the record — its latest trace or run opener, whichever is newer. ⚠️ A floor, not a fact about every run: traces are sampled and expire, and the run log is scanned over a bounded recent window. |

### `GET /v1/flows/{id}/step-counts`

In how many of this flow's runs since `since` each of its steps ran and failed, and the flow's usual (median) time. Counts the runs `GET /v1/runs?flowKey=` lists: a sub-flow's calls and previews too. What each step cost is `GET /v1/projects/{nodeId}/usage?by=step&flowId=`; why runs failed, `GET /v1/runs?causes=1`; the newest runs step by step, `GET /v1/flows/{id}/step-runs`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The flow's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `since` | `string` | yes | Only runs started at or after this instant. A runs list read with a `window` answers its own as `since`. |
| `until` | `string` | no | Only runs started before this instant. Omit it for up to now. Refused (422) at or before `since`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flowId` | `string` | yes | The flow read. |
| `measured` | `boolean` | yes | False when the runs could not be counted in time, or their older steps could not be read: `steps` is then empty, which does not mean nothing ran. Ask for a shorter range. |
| `usualMs` | `integer \| null` | yes | The median time from start to end of the runs this flow started, waits included; null when none has ended. |
| `steps` | `object[]` | yes | Each step that started in any of these runs, by key. A block or a `return` keeps no record of its own and is absent unless it failed. |

Each item of `steps`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `stepKey` | `string` | yes | The step, by key in this flow. |
| `runs` | `integer` | yes | Runs in which it started. |
| `failedRuns` | `integer` | yes | Of those, the ones it failed in, in their last attempt. |

### `GET /v1/flows/{id}/step-runs`

What each step of this flow did across its newest runs (`limit`, default 20, up to 50; previews and sub-flow calls count): per step, how each run ended for it (`ran`, `failed`, `stopped`, `skipped`, `not-reached`, `running`), its typical (median) and longest time, its mean charge per run where one was recorded, and its newest value with the run and trace it came from. Statuses come from the step log every run writes; values from traces, which are sampled and expire, so a step can have runs and no `lastValue`. One run's steps are `GET /v1/runs/{runId}/timeline`; its values `GET /v1/runs/{runId}/trace`; its cost by step `GET /v1/runs/{runId}/spend`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The flow's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `limit` | `integer` | no | How many of the flow's newest runs to read, up to 50. A cap, not a page: there is no cursor. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flowId` | `string` | yes | The flow read. |
| `runs` | `object[]` | yes | The flow's newest runs, newest first: the runs it started and the runs that called it as a sub-flow. Every kind of start counts, previews too. |
| `measured` | `boolean` | yes | False when the step log could not be read in time: `runs` is empty and every step's `runs` with it. Not the same as a flow that never ran. |
| `steps` | `object[]` | yes | Each step of this flow the log or the traces name in these runs, by key. A step absent here was not reached in any of `runs`; a step that is no longer in the flow can still be listed. |

Each item of `runs`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The run; read it at `GET /v1/runs/{runId}`. |
| `startedAt` | `string` | yes | When the run started. |
| `outcome` | `string \| null` | yes | How its latest attempt closed, in the runs list's words (`succeeded`, `warned`, `failed`, `stopped`, `partial`, `other`); null while it is going. |

Each item of `steps`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `stepKey` | `string` | yes | The step, by key in this flow. |
| `logged` | `boolean` | yes | False for a step the run log keeps no rows for — a block, a `return` or a `fail`, named here only by its last value: its `runs` is empty and its `counts` are all 0. |
| `counts` | `object` | yes | How many of `runs` ended each way for this step; they sum to the number of runs. |
| `runs` | `object[]` | yes | The step in each of `runs`, in the same order. |
| `typicalMs` | `integer \| null` | yes | The median of the step's times over the runs that timed it; null when none did. |
| `longestMs` | `integer \| null` | yes | The longest of those times; null when none. |
| `creditsPerRun` | `integer \| null` | yes | The step's mean charge beyond the run's compute over the runs it ran or failed in, in credits (micro-USD); null when no such charge was recorded for it in any run (a step that only took time, or nothing measured). |
| `lastValue` | `object \| null` | yes | The step's newest value among the flow's 10 newest traces. Traces are sampled and expire (7 days by default), so null does not mean it never ran. |

### `GET /v1/flows/{id}/traces`

A flow's traces — the VALUES half of its runs: inputs, outputs and each step's value, sampled in production and kept 7 days — newest first, walked on `after`/`before`; filter by `source` and `recordId`. Each carries the `runId` of its run. Every run, with no values, is `GET /v1/runs?project=`; one run's trace by run id is `GET /v1/runs/{runId}/trace`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The flow's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `limit` | `integer` | no | Rows per page, newest first, up to 100. Walk older pages with `after`. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |
| `source` | `"production" \| "eval" \| "manual"` | no | Narrow to one origin. `production` is usually what a diagnosis wants — the other two are runs someone provoked on purpose. |
| `recordId` | `string` | no | Narrow to runs that processed one particular record. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `traces` | `object[]` | yes | The flow's runs, newest first by `createdAt`, then id, WITHOUT their payloads — read one trace to get those. ⚠️ An absent run is not evidence it did not happen: traces expire, and writing them is sampled. |
| `sampling` | `object` | yes | How much of this project's traffic is traced at all. ⚠️ WITHOUT THIS THE LIST IS UNINTERPRETABLE — 'three traces' means one thing at a rate of 1 and something very different at 0.05. Null means the deployment default is in force, which is NOT zero. A record or asynchronous run in which a step failed is traced whatever the rate (unless it is 0), so failures lift the count above it. |
| `paging` | `null` | yes | Always null: no count and no `page` jump are offered — walk with `after` / `before`. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |

Each item of `traces`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The trace's id. |
| `subject` | `string` | yes | What kind of thing the flow was invoked for: `request` when it ran with an input bag (an endpoint or a search), `record` when it ran to process one record. Those are the only two values. |
| `source` | `string` | yes | Where the run came from: `production` is real traffic, while `eval` and `manual` are runs someone deliberately provoked. |
| `tag` | `string \| null` | yes | A label attached to the run, or null. |
| `platformFlowRun` | `boolean` | yes | True when the flow that ran is a platform flow, run by one of this project's eval suites: the trace is filed under this project, which ran it, but the flow is not one of the project's own. |
| `flowId` | `string \| null` | yes | The flow that ran. |
| `recordId` | `string \| null` | yes | The record being processed, when `subject` is `record`. Null otherwise. |
| `runId` | `string \| null` | yes | The run that wrote this trace — its timeline, change set and spend answer under `/v1/runs/{runId}`. Null for a trace written without one. |
| `durationMs` | `integer \| null` | yes | How long the run took, in milliseconds. ⚠️ NULL MEANS UNTIMED, not instant — an old row, or a run that crashed before it got going. Render the difference. |
| `createdAt` | `string` | yes | When the run happened. |
| `expiresAt` | `string` | yes | When this trace will be deleted. Reading it after this point returns 404 by design, not because the reference is broken. |

### `GET /v1/flows/{id}/traces/{traceId}`

One trace of this flow in full, with its `runId`. The same trace by its run is `GET /v1/runs/{runId}/trace`; the run's execution record (steps, no values) is `GET /v1/runs/{runId}/timeline`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The flow that produced the trace. Traces are read UNDER their flow, never by id alone. |
| `traceId` | `string` | yes | The trace to read. A 404 here is expected once it has expired. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The trace's id. |
| `subject` | `string` | yes | What kind of thing the flow was invoked for: `request` when it ran with an input bag (an endpoint or a search), `record` when it ran to process one record. Those are the only two values. |
| `source` | `string` | yes | Where the run came from: `production` is real traffic, while `eval` and `manual` are runs someone deliberately provoked. |
| `tag` | `string \| null` | yes | A label attached to the run, or null. |
| `platformFlowRun` | `boolean` | yes | True when the flow that ran is a platform flow, run by one of this project's eval suites: the trace is filed under this project, which ran it, but the flow is not one of the project's own. |
| `flowId` | `string \| null` | yes | The flow that ran. |
| `recordId` | `string \| null` | yes | The record being processed, when `subject` is `record`. Null otherwise. |
| `runId` | `string \| null` | yes | The run that wrote this trace — its timeline, change set and spend answer under `/v1/runs/{runId}`. Null for a trace written without one. |
| `inputs` | `unknown` | no | What the run received. |
| `output` | `unknown` | no | What the run produced. There is no status field on a trace — a failure shows up HERE and in `slotOutputs`, not as a verdict. |
| `slotOutputs` | `object` | yes | What the run wrote, keyed by OUTPUT SLOT — one level, not nested by step. The payload that matters for a diagnosis: it separates a slot that was written from one that was not. Truncated when it was written. A step whose output slot is empty contributes no key. |
| `stepOutputs` | `object \| null` | yes | What each STEP wrote, for the writes a slot name cannot name. Null only when the stored value does not read as step writes. |
| `durationMs` | `integer \| null` | yes | How long the run took, in milliseconds. ⚠️ NULL MEANS UNTIMED, not instant — an old row, or a run that crashed before it got going. Render the difference. |
| `createdAt` | `string` | yes | When the run happened. |
| `expiresAt` | `string` | yes | When this trace will be deleted. Reading it after this point returns 404 by design, not because the reference is broken. |
