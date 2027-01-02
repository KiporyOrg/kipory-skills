<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Runs

One id space for every run — an endpoint invocation, a record-processing attempt, a bare request. The timeline is never sampled; the change set is what the run wrote.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/activity/stream`](#get-v1-activity-stream) |  |
| `GET` | [`/v1/runs`](#get-v1-runs) |  |
| `GET` | [`/v1/runs/{runId}`](#get-v1-runs-runid) |  |
| `GET` | [`/v1/runs/{runId}/change-set`](#get-v1-runs-runid-change-set) |  |
| `POST` | [`/v1/runs/{runId}/explain`](#post-v1-runs-runid-explain) |  |
| `GET` | [`/v1/runs/{runId}/flow-snapshots`](#get-v1-runs-runid-flow-snapshots) |  |
| `POST` | [`/v1/runs/{runId}/retries`](#post-v1-runs-runid-retries) |  |
| `GET` | [`/v1/runs/{runId}/timeline`](#get-v1-runs-runid-timeline) |  |
| `GET` | [`/v1/runs/{runId}/timeline/stream`](#get-v1-runs-runid-timeline-stream) |  |
| `GET` | [`/v1/runs/{runId}/trace`](#get-v1-runs-runid-trace) |  |
| `POST` | [`/v1/runs/{runId}/undo`](#post-v1-runs-runid-undo) |  |

### `GET /v1/activity/stream`

Server-Sent Events. Emits `open` with the project's current activity counter, `changed` when that counter advances, and `close` with a reason before closing. Frames name which page-questions moved — `eval-runs`, `flow-runs`, `schedule-runs`, `endpoint-calls`, `record-ingestion`, `project-pause` — and carry no run, suite or record ids. Answer a frame by re-reading whatever you are showing.

**Streams.** The success response is `text/event-stream`, not JSON. Event names: `open`, `changed`, `close`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id — the same value `GET /v1/bootstrap` returns as `project.id`. |

**Response `200`** (first frame shape, when declared)

One of 3 shapes:

Shape 1, with `project`, `version`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `type` | `"open"` | yes | Always `open` — the first frame on every connection. ⚠️ ACT ON IT, not only on `changed`: runs start and finish while you are disconnected, and every deploy closes every connection. |
| `project` | `string` | yes | The project's NODE id — what you passed as `?project=`. Not the project's own id, which is a different value. |
| `version` | `string` | yes | The activity counter as it stands right now. Compare it with the one you hold to decide whether anything happened while you were away. |

Shape 2, with `project`, `version`, `sections`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `type` | `"changed"` | yes | Always `changed`. One frame per counter advance, no matter how many domains moved. |
| `project` | `string` | yes | The project's node id, as on the `open` frame. |
| `version` | `string` | yes | The counter this change advanced to. |
| `sections` | `string[]` | yes | Which page-questions moved — `eval-runs`, `flow-runs`, `schedule-runs`, `endpoint-calls`, `record-ingestion`, `project-pause` (an admin paused or continued it). Refetch only what you are showing. Treat an unrecognised word as a signal to refetch nothing, not as an error. |

Shape 3, with `reason`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `type` | `"close"` | yes | Always `close`. The server is ending the stream deliberately — this is an orderly goodbye, not a fault. |
| `reason` | `"lifetime" \| "transport-unavailable" \| "revoked" \| "terminal" \| "too-slow"` | yes | Why the stream is ending. ⚠️ If you do not recognise the value, treat it as `lifetime` and reconnect with jitter. |

### `GET /v1/runs`

One project's runs, in the order they started, walked on `after`/`before`; filter by `flowKey` (a sub-flow's runs included), `record` and a `window` or `since`/`until`. Every run, with no values: what started it, how it closed, its verdict. Narrow by how runs ended (`outcome`) or what started them (`source`), and ask the runs per outcome (`outcomes=1`), per slice (`tally`), per flow (`flows=1`) or per starter (`starters=1`): each needs a lower bound (`window` or `since`) and is refused 422 without one. A list narrowed by `outcome` or `source` reads any range, refused 400 only when it is too slow to read or holds over 5,000 runs still going, never closed or started again — narrow it. Asked only for `outcomes`, a range that could not be counted answers `outcomes: null` and still lists. One run is `GET /v1/runs/{runId}`; its timeline `…/timeline`; the values that flowed (sampled, 7 days) `…/trace`; what it wrote `…/change-set`; what it cost `…/spend`. A flow's sampled traces are `GET /v1/flows/{id}/traces`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project NODE whose runs to list (its node id). |
| `after` | `string` | no | Read the next page along `order` — pass the `nextCursor` you were given. Opaque: read it from a response, never build one. ⛔ A cursor carries the `order` it was minted under, and one that is malformed or replayed under the other `order` is refused (400). |
| `before` | `string` | no | Read the previous page along `order` — pass the `prevCursor` you were given. ⛔ NOT VALID WITH `after`: a request carrying both is answered 422 `VALIDATION_FAILED` naming both. |
| `limit` | `integer` | no | Rows per page. Defaults to 50, capped at 100. |
| `flowKey` | `string` | no | Only runs that ran the flow with this key — the flow's address, the same one `/{project}/flows/{key}` takes: runs whose own flow it is and runs that called it as a sub-flow, at any depth and on any attempt, and started at least one of its steps. A run is listed once, ranged by when it started; one that only called this flow is placed where it first called it. A key the project does not have is a 404, never an empty page. ⚠️ A run whose flow was since deleted matches nothing here. Filters inside the same ordered walk the page uses; it does not change the cursor. |
| `record` | `string` | no | Only the runs that processed this record (`source.kind: record`), its latest 500. A record this project does not hold, or one since deleted, lists nothing. Not valid with `tally`, `starters`, `causes` or `flows` (422). |
| `window` | `"24h" \| "7d" \| "30d"` | no | Narrow to runs STARTED in this window — the same values the calls, ingestion and usage surfaces take. ⚠️ IT FILTERS, IT DOES NOT ORDER: the page is still walked by `seq`. Counted in whole slices, as usage counts it: `24h` from the top of the hour 23 hours before the current one, `7d` and `30d` from 00:00 UTC that many days back counting today. ⛔ NOT VALID WITH `since` or `until` (422). |
| `since` | `string` | no | Only runs STARTED at or after this instant — the explicit form of `window`, for a range no preset names. Filters without changing the cursor. |
| `until` | `string` | no | Only runs started STRICTLY BEFORE this instant. Omit it for up to now. Refused (422) at or before `since`: that range is empty by construction. |
| `tally` | `"hour" \| "day"` | no | Also answer how many runs STARTED in each hour or day of the range, as `started`. ⛔ NEEDS A LOWER BOUND (`window` or `since`): refused (422) without one. Counted on the same instant and under the same `flowKey` as the list, but before `outcome` and `source`: the slices sum to every run in the range, which is `total` only when neither is sent. Not moved by the cursor. |
| `starters` | `"1" \| "endpoints"` | no | Also answer how many runs each starter began in the range, as `starters`: one row per schedule, trigger and endpoint, one for all records together and one for all eval cases together, each with its runs, how many failed and when it last began one. It is how one endpoint's calls are counted. `endpoints` answers only the rows of `request`, `endpoint` and `public`, much faster on a project with many runs. ⛔ NEEDS A LOWER BOUND (`window` or `since`), as `tally` does. Counted under the same range and `flowKey` as the list, before `outcome` and `source`. Not moved by the cursor. |
| `outcome` | `"running" \| "failed" \| "refused" \| "stopped" \| "partial" \| "warned" \| "succeeded" \| "other"` | no | Only runs that ended this way. ⛔ NEEDS A LOWER BOUND (`window` or `since`), as `tally` does. Any range is read, however many runs it holds; it is refused (400) only when it is too slow to read in its time budget, or holds over 5,000 runs still going, never closed or started again: narrow it. Pages with the same cursors as the unfiltered list. The words: `running`: known to be going — its `lifecycle` is `in-flight` — or waiting to be started again. `failed`: it failed. `refused`: the flow refused the call on purpose, which is its answer and not a failure (`closing.failure.authoredRefusal`). `stopped`: it was stopped from outside the flow — a closing of kind `run-aborted` whose failure is absent or of class `cancelled` — which `GET /v1/failed-runs` does not list either. `partial`: it finished having carried on past a failure: the `partial` verdict, or a success with a `step-failed-carried-past` warning. `warned`: succeeded with another warning that is not a note; `succeeded`: with none, or only notes. `other`: no end recorded and not known to be going — a call answered in the same request or a preview with no closing yet (`lifecycle: unknown`), a run that died or was reaped — or a status the platform does not translate. |
| `source` | `"schedule" \| "trigger" \| "endpoint" \| "record" \| "request" \| "public" \| "tool" \| "agent" \| "answer" \| "wait" \| "job" \| "preview" \| "eval" \| "vocabulary" \| "unknown"` | no | Only runs this kind of starter began, as each row's `source.kind` says, with one difference: `endpoint` also keeps a `request` run an endpoint answered (one whose `source.targetId` names the endpoint), and `request` keeps only the `request` runs no endpoint answered — so each matches what a reader calls an endpoint's runs. ⛔ NEEDS A LOWER BOUND, and is refused (400) only when `outcome` would be. |
| `lost` | `"1"` | no | Also answer the project's lost runs, as `lost`: record runs whose `lifecycle` is `lost` (no close for their latest start, not waiting to start again, no start opened and no heartbeat for two hours) — whatever the range, since a run lost before it is the one a reader most needs to see. |
| `causes` | `"1"` | no | Also answer why the range's runs failed, as `causes`, and the failed runs per slice in `started` when `tally` is sent. ⛔ NEEDS A LOWER BOUND. |
| `flows` | `"1"` | no | Also answer how many runs each flow had in the range and how many failed, as `flows`: every flow in one read. ⛔ NEEDS A LOWER BOUND (`window` or `since`), as `tally` does. Counted before `outcome` and `source`; under `flowKey`, that flow's row alone. Not moved by the cursor. |
| `outcomes` | `"1"` | no | Also answer how many runs in the range ended each way, as `outcomes`. ⛔ NEEDS A LOWER BOUND. Counted under `flowKey` and `source` but not `outcome`, so each count says what picking that outcome would list. Not moved by the cursor. |
| `order` | `"desc" \| "asc"` | no | Which way the list runs by start (insertion `seq`): `desc` (the default) is newest first, `asc` oldest first. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runs` | `object[]` | yes | The page, in `order` by `seq`. ⛔ Ordered by insertion, not by start time — see `startedAt`. |
| `order` | `"desc" \| "asc"` | yes | Which way the runs run by `seq` — the `order` sent, or `desc` (newest first). |
| `total` | `integer` | yes | Runs matching this query's `flowKey`, `record`, time range, `outcome` and `source`, across every page — not moved by the cursor. Bounded by the run log's retention. |
| `paging` | `null` | yes | Always `null`: this route pages by cursor alone and offers no page jump — `total` answers how many runs match. Not a missing field — the route's answer. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the next page along `order`. `null` means this was the last page. Independent of anything a row says about itself. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the previous page along `order`. `null` on page one. |
| `since` | `string \| null` | yes | The lower bound the list was read from — the instant `window` resolved to, or the `since` sent — or `null` when neither was asked. |
| `until` | `string \| null` | yes | The `until` sent, or `null` for up to now. |
| `started` | `object[] \| null` | yes | Runs started per slice of the range, oldest first, when `tally` was sent, counting every run in the range before `outcome` and `source`. Every slice is PRESENT, a quiet one with zero. `null` when `tally` was not sent — never an empty list for a range that was not counted. |
| `causes` | `object[] \| null` | yes | Why the range's runs failed, when `causes=1` was sent: the failed runs grouped by the step that failed and whose failure it was, the flow's own failures first, then by runs. A run counts when its latest attempt failed, as `outcomes` counts `failed`; one waiting to be started again does not. Counted under `flowKey` as the list is (the runs that flow started and those that called it; each cause names the flow that started its runs), but not `outcome` or `source`. `null` when not asked, or when the range could not be read in time — it never fails the page. |
| `starters` | `object[] \| null` | yes | Runs by what started them over the range, most runs first, when `starters` was sent, before `outcome` and `source`. A call to an endpoint is `request` (it answered in the same request), `endpoint` (it answers later) or `public` (no credential), each with the endpoint's key as `targetId`: sum the three for one endpoint's calls. Runs that processed a record are ONE row, `record` with `targetId: null`: which record is on the list's own rows; eval cases likewise, `eval` with `targetId: null`. Under `flowKey`, a failed run that only called the flow counts as failed when one of the flow's own steps failed in it. A starter that began no run in the range has NO row. `null` when `starters` was not sent, or when the count did not finish within its time budget — never an empty list for a range not counted. |
| `flows` | `object[] \| null` | yes | The range's runs per flow, most runs first, when `flows=1` was sent. A run that called another flow is in both flows' rows: leave out `calledRuns`, `calledTestRuns` and `failedCalledRuns` to sum over flows. Why they failed is `causes`. A flow with no run in the range has NO row, nor has one since deleted. `null` when not asked, or when the count did not finish in time — never an empty list for a range not counted. |
| `lost` | `object \| null` | yes | The project's lost runs, whatever the range — see the query's `lost`. `null` when it was not asked, or could not be counted. |
| `outcomes` | `object \| null` | yes | Runs in the range by how they ended (see `outcome`), when `outcomes=1` was sent. `null` when it was not sent, or when the range could not be counted — the cases `outcome` is refused in — never zeroes for a range not counted. |

Each item of `runs`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | Heterogeneous by construction — a record-processing attempt id, a flow run's request id, or an endpoint invocation id, depending on which surface ran the flow. The same id space every other `/v1/runs/{runId}/…` route takes. |
| `seq` | `string` | yes | The opening frame's sequence, and this row's paging cursor — on a `flowKey` list, for a run that only called the flow, the sequence of its first call instead. A STRING because it is a 64-bit key and JSON numbers are not. |
| `startedAt` | `string` | yes | When the opening frame was WRITTEN. ⚠️ Not exactly when the run started: insertion order and start order differ by up to one batch. The list is ordered by `seq`; sorting these timestamps client-side would reorder runs against the cursor that pages them. |
| `attempt` | `integer` | yes | The attempt of the opening record this row is built from: 1, the run's first. A run the platform started again is still one row; `attempts` says how many times it ran. |
| `attempts` | `integer` | yes | How many times this run was attempted — a COUNT, never an attempt NUMBER. More than 1 when the platform started the run again after one of its own failures; `closing.attempt` is the attempt that ended it. |
| `flowId` | `string \| null` | yes | The root flow, where named. |
| `flow` | `object \| null` | yes | The named flow as it stands NOW — a live read, not what the run saw. ⚠️ A flow relabelled since the run reports its NEW label here; `GET /v1/runs/{runId}/flow-snapshots` is the surface that answers what the graph looked like when it ran. ⛔ `null` means the flow is GONE, never that the run named none — `flowId` beside it is what separates the two. |
| `trigger` | `object \| null` | yes | What caused a run, in the stored vocabulary. |
| `source` | `object` | yes | What started a run, translated from the stored `trigger`. |
| `teamUserId` | `string \| null` | yes | Who started it, when a member of the project's team called an `auth: "team"` endpoint: their user id. Such a run acts for the project, not for the person, so it reaches every person's records. `null` on every other run, a key's included. |
| `mode` | `string \| null` | yes | `full` \| `from_cache`, where the surface distinguishes them. |
| `declaredSteps` | `integer \| null` | yes | How many switched-on function steps the root flow declared — the `y` of a run's `x / y`. ⛔ A FLOOR, NOT A TOTAL: an `each` runs its steps once PER ITEM and sub-flows are not counted, so `stepsStarted` can exceed it and a reader must degrade to a bare count where it does. `null` when the run ended before its flow was read. |
| `stepsStarted` | `integer` | yes | The `x`: how many steps the run's latest attempt has started. Counted from its recorded steps, so it is what HAPPENED — never a plan. A step in progress may be missing for its first 2 seconds. |
| `lifecycle` | `"in-flight" \| "settled" \| "lost" \| "unknown"` | yes | Whether the run is still going. ⛔ Read it here, not from the timeline: a run with no closing frame may be in flight, dead or reaped. `lost`: a record run whose latest start has no close, that is not waiting to start again, and that has given no sign of life for two hours — no start opened and no heartbeat from the worker holding its record — so its worker stopped and nothing closed it; it will not finish. A run that keeps beating is never lost, however long it runs. The platform closes a lost run once a later run holds its record or the record is no longer in progress. A synchronous call or a preview is `settled` once it has a closing frame (`closing` non-null) and `unknown` until then. ⚠️ `unknown` is ordinary rather than an error; a lifecycle state the platform has grown but this reader has not been taught resolves to it as well. It means `no outcome recorded`, never `finished`. |
| `closing` | `object \| null` | yes | How a run ended, where that has been observed. |
| `queued` | `object \| null` | yes | How long the latest attempt waited in the queue before it started, and why. Null on a run that records none (a synchronous call, a stream, a flow preview, a run started before this was recorded) and on one not yet started. |
| `waiting` | `object \| null` | yes | Set while the platform waits to start the run again after one of its own failures. Such a run is `in-flight` and has no `closing`: the attempt that failed was not the run's end. Null otherwise. |
| `rest` | `object \| null` | yes | Set on a run that stopped at a step that waits (`flow.wait`, `person.ask`, `agent.ask`). It is `settled` and its changes are saved; what follows the wait is a run of its own. Null otherwise. |

Each item of `started`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `at` | `string` | yes | The slice's first instant: the top of a UTC hour, or 00:00 UTC. |
| `runs` | `integer` | yes | Runs that started in this slice. |
| `failed` | `integer \| null` | yes | Of them, the runs that failed, counted as `outcomes` counts `failed` and as `causes` counts them, when the `causes` parameter was sent; `null` when it was not, or when the count did not finish within its time budget. |

Each item of `causes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `stepKey` | `string \| null` | yes | The step that failed, by its key; `null` when the run failed outside any step. |
| `flowKey` | `string \| null` | yes | The flow that started these runs, by its key. |
| `owner` | `string \| null` | yes | Whose failure it was: `customer` (the flow's own, to fix in the flow), `vendor`, `platform` or `caller`. |
| `failureClass` | `string \| null` | yes | The failure's class, as a run's closing says it. |
| `code` | `string \| null` | yes | Its code, or why the run's changes were refused. |
| `message` | `string \| null` | yes | What the latest run's failed step said, first line, at most 200 characters; null for a failure that is not the flow's own, or where no step failed. |
| `runs` | `integer` | yes | Failed runs in the range with this cause. |
| `testRuns` | `integer` | yes | Of them, the runs that tried the flow out: previews and eval cases. |
| `lastAt` | `string` | yes | When `lastRunId` started. |
| `lastRunId` | `string` | yes | The latest of them in real use, or the latest test when all were tests: `GET /v1/runs/{runId}`. |

Each item of `starters`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `source` | `object` | yes | What started a run, translated from the stored `trigger`. |
| `runs` | `integer` | yes | Runs this starter began in the range. A run retried under one run id is one run. |
| `calledRuns` | `integer` | yes | Of those, under `flowKey`, the runs of other flows that only called this one. 0 without `flowKey`. |
| `failedRuns` | `integer` | yes | Of those, the runs that finished and failed. A run still going or aborted is in `runs` and not here. |
| `lastStartedAt` | `string` | yes | When its newest run in the range began. |

Each item of `flows`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flowId` | `string` | yes | The flow, by its id. |
| `flowKey` | `string` | yes | The flow, by its key. |
| `runs` | `integer` | yes | Runs of this flow started in the range: what the list filtered by its `flowKey` totals. |
| `calledRuns` | `integer` | yes | Of `runs`, those of other flows that only called this one. |
| `testRuns` | `integer` | yes | Of `runs`, the previews and eval cases. |
| `calledTestRuns` | `integer` | yes | Of `testRuns`, those of `calledRuns`: the flow that started the run counts them too. |
| `failedRuns` | `integer` | yes | Of `runs`, those that failed, as `outcomes` counts. |
| `failedTestRuns` | `integer` | yes | Of `failedRuns`, the previews and eval cases. |
| `failedCalledRuns` | `integer` | yes | Of `failedRuns`, those of `calledRuns`: the flow that started the run counts them too. |

### `GET /v1/runs/{runId}`

Which run this is — the project it belongs to (`project`, its node id), the flow it ran, how it was triggered, how it closed, and its retry attempts. Each sibling answers one aspect: `…/timeline` (what executed, no values), `…/trace` (the values, when sampled), `…/change-set` (what it wrote), `…/flow-snapshots` (the flow as it ran), `…/spend` (what it cost). `failedInputs` is what each failed step of a record run received, kept whatever the sampling — unless the project's recording of record runs is off — and cleared after the keep time of recorded values (7 days by default). `messages` counts the messages the run committed to send and how many of them were refused, failed or bounced; a message's delivery never changes how the run closed. List them at `GET /v1/mail-messages?project=&run=`. 404 for an id you cannot see.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The run to describe. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string \| null` | yes | The project the run belongs to, as its node id. `null` when the project could not be resolved. |
| `run` | `object` | yes | The run, in the listing's own row shape, built from its EARLIEST opening frame. ⚠️ `seq` is still its paging cursor in the listing, and is published here so a caller can open the listing at this run rather than at the top. |
| `messages` | `object` | yes | The run's messages, counted. List them at `GET /v1/mail-messages?project=&run=`. |
| `requests` | `object` | yes | The run's requests, counted. List them at `GET /v1/outbound-requests?project=&run=`. |
| `laterQuestions` | `object` | yes | The run's questions that wait for an answer, counted. List them at `GET /v1/later-questions?project=&run=`. |
| `adjacent` | `object` | yes | The runs of the same root flow either side of this one, in the listing's order. Both `null` on a run that names no flow. |
| `failedInputs` | `object[]` | yes | What each failed step of a run that processed a record received, exactly as it ran — kept whatever the sampling, unlike `…/trace`, but recorded values all the same: not kept while the project's recording of record runs is turned off, and cleared once the run is older than recorded values are kept (7 days by default, as a trace), when this reads empty. Only the run's first 20 failures keep their inputs: a fan-out failing in every item does not list the rest. Empty for any run that did not process a record (a request, endpoint, schedule, trigger or preview run), for a step that failed before its function was called, and for a failure of the whole run rather than of one step (a timeout, a refusal at commit), which carries none. |

Each item of `failedInputs`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `stepKey` | `string` | yes | The step that failed. |
| `branchId` | `string \| null` | yes | The fan-out branch it failed in; `null` outside one. |
| `values` | `object` | yes | Each input the step read, by its name (the input's projection name, else the slot it read) → the value it received. Long values are cut. A field whose NAME contains key, token, secret, auth, password, credential, cookie, bearer, jwt, session or signature reads `[redacted]` at any depth, whatever it holds — so a `keywords` or `recordKey` field is masked too. `__omitted` counts fields dropped for size. |

### `GET /v1/runs/{runId}/change-set`

What a run CHANGED — every write it staged and how each resolved (applied, rejected, discarded, captured), never the values written. A step that wrote nothing is invisible here; read `GET /v1/runs/{runId}/timeline` for it.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The run whose recorded changes to read. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The run this set belongs to. Heterogeneous by construction — a record-processing attempt id, a flow run's request id, or an endpoint invocation id, depending on which surface ran the flow. |
| `state` | `"captured" \| "applied" \| "rejected" \| "discarded"` | yes | What became of the run's staged changes. `captured` — the writes went straight to the database and the set only recorded them (the pass-through mode, which no runner sets today); `applied` — the set was applied whole, inside one transaction; `rejected` — a precondition failed or the transaction was refused, and NOTHING was written; `discarded` — the run failed, so the set was dropped unapplied. |
| `effects` | `object[]` | yes | Every change the run staged, in `seq` order. |
| `bound` | `object` | yes | The run's effect cap and its usage. Exceeding the cap rejects the whole set rather than truncating it. |
| `rejection` | `object` | no | Present only when the change set was rejected. |
| `createdAt` | `string` | yes | When the set was resolved. |

Each item of `effects`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `seq` | `integer` | yes | Position within the change set, and the apply order. NOT an array index — a discarded fan-out branch leaves gaps. |
| `kind` | `string` | yes | What the effect does — `record.update`, `record.terms.set`, `event.publish`, and so on. |
| `tier` | `string` | yes | `transactional` for effects the database can roll back, `post-commit` for the ones it cannot (vectors, queue jobs, published events). |
| `target` | `object` | yes | What the effect acts on. Identifiers and configuration keys ONLY — never record contents. |
| `stepKey` | `string` | yes | The key of the step that produced the effect. |
| `flowId` | `string \| null` | yes | The flow that owns that step: a called flow's step and the root's step of the same key are told apart. Null when the effect named no flow. |
| `branchId` | `string \| null` | yes | The fan-out branch, or null at the trunk. |

### `POST /v1/runs/{runId}/explain`

Ask AI why a run failed, or ended with a warning, and what repairs it, in plain words: nothing is changed and the answer is not kept. The model reads only what Kipory recorded about the run, and each answer quotes the facts it rests on (`proof`); one the record rules out is not given. It usually takes 5 to 15 seconds, and closing the request ends the wait; the project is charged for the model's work either way, so it takes an ADMIN. `validateOnly: true` asks no model and answers what a request usually costs. A run still going, or one that ended well, is refused with 409. The recorded failure itself, free: `closing` on `GET /v1/runs/{runId}`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The run to explain. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `validateOnly` | `boolean` | no | `true` asks no model and charges nothing: it answers whether a run can be explained now (`available`) and what that usually costs (`credits.expected`), with `answer` null. What a request is refused for, it is refused for too. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `answer` | `object \| null` | yes | The explanation. A model wrote it from the run's record: read `proof` before acting on it. Null on a dry run, and when no answer the record supports was found. |
| `available` | `boolean` | yes | Whether a run can be explained now. False while Kipory's own AI account refuses calls; a project whose own AI key answers can still ask. |
| `credits` | `object` | yes | What the request costs: the usual price on a dry run, the real charge after. |

### `GET /v1/runs/{runId}/flow-snapshots`

What the flows a run executed LOOKED LIKE when it ran them — each step's function, settings and prompt, by content digest — even after the flow was edited. The current flow is `GET /v1/flows/{id}`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The run whose executed flow bodies to read. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The run these snapshots belong to. The same heterogeneous id space `GET /v1/runs/{runId}/timeline` and `/change-set` take — a record attempt id, a flow run's request id, or an endpoint invocation id. |
| `snapshots` | `object[]` | yes | One entry per flow the run loaded and stored, ordered by `flowId`. ⚠️ May be SHORTER than the run's `flowVersions` map, and the gap is meaningful: a system flow contributes a digest and no body, and a snapshot reaped past its window leaves the same shape. `missing` lists the difference. At most 200 flows are resolved per response; the rest of a larger map is named in `missing`. |
| `missing` | `string[]` | yes | Flow ids the run loaded that this response carries no body for: a platform-owned flow (its body is never stored here), a snapshot reaped past its window, a best-effort snapshot write that was dropped, a stored body that no longer parses, or a flow past the 200 one response resolves. Every run path's log names only the flows the run loaded — a sub-flow behind a step that did not fire is in neither list. ⛔ NOT an error and NOT an empty graph: a reader that silently drew only `snapshots` would report a run as having executed fewer flows than it did. |

Each item of `snapshots`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flowId` | `string` | yes | The flow this snapshot is of. A SOFT reference: a snapshot outlives the flow it describes, so this id may name a flow that no longer exists. |
| `digest` | `string` | yes | The content address — a digest over the flow's steps and its own signature (`inputs`, `outputs`). The flow's `version` moves on every write of either, so an edit to any of them is a new digest. Opaque: compare it, never parse it. ⭐ The same value `attempts[].flowVersions` on the run's timeline publishes. |
| `capturedAt` | `string` | yes | When this graph version was FIRST captured — NOT when the run being read executed it. ⚠️ A snapshot is shared by every run that used the same graph, so this is usually older than the run, and a reader must not present it as the run's own timestamp. |
| `label` | `string` | yes | The flow's display text as it was at capture. |
| `key` | `string` | yes | The flow's key as it was at capture. |
| `steps` | `object[]` | yes | The flow's steps as the run ran them, in written order — the same document `GET /v1/flows/{id}` answers. ⛔ This is the CONFIGURATION that ran — functions, their settings, prompts, blocks — and never anything the run PROCESSED. A caller wanting values reads the flow trace. |

### `POST /v1/runs/{runId}/retries`

Run an endpoint invocation again, as a NEW run with the same endpoint and inputs, owned by the caller; answers 202 with the new `runId`. ADMIN. 409 for a run that is not an endpoint invocation (re-process a record instead), one still going, or one that went on after a wait (run its first part again).

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The endpoint run to run again. |

**Response `202`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The NEW run's id — an invocation id, so `GET /v1/runs/{runId}` and its siblings answer for it once its opening frame is written. |

### `GET /v1/runs/{runId}/timeline`

A run's execution record — its attempts, and one entry per step (`applied`, `failed`, `not-run`…), in order, walked on `after`/`before` or `page`, with no slot values. Follow it live with `GET /v1/runs/{runId}/timeline/stream`; the values that flowed are `GET /v1/runs/{runId}/trace`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The run whose timeline to read. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `after` | `string` | no | The page LATER in the run than this step — pass back the `nextCursor` you were given. An unparseable cursor is treated as absent and returns the first page. |
| `before` | `string` | no | The page EARLIER in the run than this step — pass back the `prevCursor` you were given. Refused together with `after`. While the run goes on, an entry written again leaves its earlier page. |
| `page` | `integer` | no | Jump to this page, 1-based. Resolved as an offset, so pages hold still only once the run has closed. Past the last page it CLAMPS. Refused together with a cursor. |
| `limit` | `integer` | no | Rows per page, 1–5000. Defaults to 5000. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The run these entries belong to. Heterogeneous by construction — a record-processing attempt id, a flow run's request id, or an endpoint invocation id, depending on which surface ran the flow. The same id space `GET /v1/runs/{runId}/change-set` takes. |
| `attempts` | `object[]` | yes | Every attempt of the run, oldest first; the last is its latest. The same on every page. |
| `timeline` | `object[]` | yes | The run's steps, in `seq` order: one entry for each. |
| `olderStepsUnavailable` | `boolean` | yes | True when steps of an older run could not be read just now, so they are missing from `timeline` and from its counts. Ask again later. |
| `truncated` | `boolean` | yes | True when steps of the RUN ran that were never recorded at all: it exceeded the per-run step cap, or a write of them failed — the timeline is INCOMPLETE rather than short. ⛔ NOT a paging flag: it answers for the whole run and reads the same on every page. Whether more pages exist is `nextCursor`, and the two are independent. |
| `paging` | `object` | yes | Where this page sits in the recorded log: its size, its 1-based index, how many pages there are and how many rows were recorded. ⛔ `total` counts RECORDED rows — a run that outran the writer's cap has more that were never written, which is what `truncated` says. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the page LATER in the run. NULL means this was the last page. An entry seen `running` comes again when it ends, under the same `id`. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page EARLIER in the run. NULL means this is the first page, also on a page reached by a `page` jump. |

Each item of `attempts`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `attempt` | `integer` | yes | Which attempt within this run, from 1. A run the platform started again keeps its run id. A record processed again is a NEW run, whose attempts start from 1. |
| `startedAt` | `string` | yes | When this attempt started. |
| `trigger` | `object \| null` | yes | What caused this run. Identifiers and configuration keys. Null when nothing was recorded. |
| `mode` | `string \| null` | yes | `full` \| `from_cache`, or null. |
| `idempotentReplay` | `boolean` | yes | This run was served from an idempotency-key dedupe. |
| `declaredSteps` | `integer \| null` | yes | How many switched-on function steps the root flow declares. ⛔ A FLOOR, NOT A TOTAL: an `each` runs its steps once PER ITEM, and sub-flows are not counted. Null when the attempt ended before its flow was read. |
| `queued` | `object \| null` | yes | On a queued run: how long it waited before this attempt started, and why. Null otherwise. |
| `flowVersions` | `object` | yes | `{ flowId → digest }` for the graph this attempt executed. ⭐ The field that lets a run be read after its flow has moved on: the digest is over each flow's steps and signature. The root flow while the attempt runs, every flow it loaded once it has finished. |
| `effects` | `object \| null` | yes | The staged-write cap and usage, as a PAIR: `used` alone cannot say whether a run was near its limit. Null until the attempt has finished, and on an abort. |
| `closedAt` | `string \| null` | yes | When this attempt closed. Null while no close is recorded: it is still going, or its worker died and nothing has closed it yet. |
| `closing` | `object \| null` | yes | How this attempt closed, as `closing` on the run says it for the latest one. Null while `closedAt` is. |

Each item of `timeline`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The entry's own id. A step seen `running` comes again under the same id when it ends: replace the entry you hold. |
| `seq` | `string` | yes | The entry's place in the run's order, as a STRING: the column is a 64-bit sequence and JSON numbers lose precision above 2^53. Sort on it; do not do arithmetic with it. An entry written again takes a new, higher one. |
| `state` | `"running" \| "applied" \| "failed" \| "not-run" \| "warned"` | yes | Where this step stands. `running`: it started and has not ended. While its attempt is open it is still going; once the attempt has closed, the stop cut it short. `applied`: it ran (`detail.answeredNothing` when it gave nothing), which doesn't say that what it wrote was kept: a run that fails saves none of it (`GET /v1/runs/{runId}/change-set`). `failed`: it ran and failed, or could not run. `not-run`: it was reached and did not run; `detail.notRun` says why. `warned` is not a step's end but an entry of its own beside it, carrying a non-fatal warning: a step whose function was refused by its vendor still ends `applied`, and this entry is what says so. |
| `startedAt` | `string` | yes | When the step started; for a `not-run` or `warned` entry, when that was noted. NOT the order key: two steps can share a millisecond. |
| `durationMs` | `integer \| null` | yes | Engine-measured wall clock for the step. ⚠️ INCLUDES any time spent queuing for a rate-limit token: see `rateLimitWaitMs` in `detail`, which is a COMPONENT of this number and not a sibling of it. Always 0 on a `flow.invoke` step, whose entry is noted when the call ends: the called flow's steps have entries of their own. Null on a step that is running or did not run, and on a warning. |
| `attempt` | `integer` | yes | The attempt this happened in: one of `attempts`. |
| `flowId` | `string \| null` | yes | The flow this step belongs to. A `flow.invoke` runs a sub-flow's steps under the PARENT's run id. |
| `stepKey` | `string \| null` | yes | The step's key as it was when the run happened. Still there after the step is deleted. |
| `branchId` | `string \| null` | yes | The fan-out branch, or null at the trunk. |
| `detail` | `object \| null` | yes | Kind-specific extras: identifiers, configuration keys, counts and closed enums, never a slot bag or branch value. A `failed` entry names its `phase` and carries the step's error `message`, and a `warned` entry a function warning's `message`, each cut to 500 characters — function text that can quote what the step was processing. |

### `GET /v1/runs/{runId}/timeline/stream`

Server-Sent Events. Emits `timeline` with whatever the caller missed (empty when it is already current, which is also how it learns the run exists), then `timeline` again as steps start and end, then `close` with a reason. `close { terminal }` means the run finished or was aborted. Resume with `?after=<the last frame's through>`. The same entries, paged, are `GET /v1/runs/{runId}/timeline`; one that comes again under an `id` you hold replaces it.

**Streams.** The success response is `text/event-stream`, not JSON. Event names: `timeline`, `close`, `done`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The run whose timeline to follow. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `after` | `string` | no | The position the caller already holds — a `seq` from the paged endpoint or from a previous frame's `through`. Entries at or before it are not re-sent. ⭐ OMITTED MEANS FROM THE START of the recorded log; a page that has already rendered a timeline should always send it, or it pays for the whole backlog a second time. |

**Response `200`** (first frame shape, when declared)

One of 2 shapes:

Shape 1, with `runId`, `attempts`, `timeline`, `through`, `truncated`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The run these entries belong to. Heterogeneous by construction — an endpoint invocation id, a record-processing attempt id or a flow run's request id — exactly the id space `GET /v1/runs/{runId}/timeline` takes. |
| `attempts` | `object[]` | yes | Every attempt of the run as it stands now, oldest first. Replace the list you hold. The stream closes when the run has ended: its last attempt has `closing`, and the platform is not to start it again. |
| `timeline` | `object[]` | yes | Entries written since the position the client asked from, in `seq` order. An entry whose `id` you hold replaces it: a running step has ended. ⛔ MAY BE EMPTY, and an empty batch is not a defect: it is how a caller that is already current is told so at connect time, and how a change of `attempts` alone arrives. |
| `through` | `string` | yes | The `seq` of the last entry in this frame, or the client's own position when the frame is empty. Pass it back as `after` on a reconnect. ⚠️ A STRING because `seq` is a 64-bit sequence and JSON numbers lose precision above 2^53. Compare as a BigInt, never as a string: `"9" > "10"` holds for the first nine entries of a log and is wrong ever after. |
| `truncated` | `boolean` | yes | True once steps of the RUN ran that were never recorded at all: it outran the writer's per-run cap, or a write of them failed. ⛔ It does NOT end the stream and it is not a paging flag — the run continues and still finishes. Read it as: this timeline is INCOMPLETE rather than short. |

Each item of `attempts`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `attempt` | `integer` | yes | Which attempt within this run, from 1. A run the platform started again keeps its run id. A record processed again is a NEW run, whose attempts start from 1. |
| `startedAt` | `string` | yes | When this attempt started. |
| `trigger` | `object \| null` | yes | What caused this run. Identifiers and configuration keys. Null when nothing was recorded. |
| `mode` | `string \| null` | yes | `full` \| `from_cache`, or null. |
| `idempotentReplay` | `boolean` | yes | This run was served from an idempotency-key dedupe. |
| `declaredSteps` | `integer \| null` | yes | How many switched-on function steps the root flow declares. ⛔ A FLOOR, NOT A TOTAL: an `each` runs its steps once PER ITEM, and sub-flows are not counted. Null when the attempt ended before its flow was read. |
| `queued` | `object \| null` | yes | On a queued run: how long it waited before this attempt started, and why. Null otherwise. |
| `flowVersions` | `object` | yes | `{ flowId → digest }` for the graph this attempt executed. ⭐ The field that lets a run be read after its flow has moved on: the digest is over each flow's steps and signature. The root flow while the attempt runs, every flow it loaded once it has finished. |
| `effects` | `object \| null` | yes | The staged-write cap and usage, as a PAIR: `used` alone cannot say whether a run was near its limit. Null until the attempt has finished, and on an abort. |
| `closedAt` | `string \| null` | yes | When this attempt closed. Null while no close is recorded: it is still going, or its worker died and nothing has closed it yet. |
| `closing` | `object \| null` | yes | How this attempt closed, as `closing` on the run says it for the latest one. Null while `closedAt` is. |

Each item of `timeline`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The entry's own id. A step seen `running` comes again under the same id when it ends: replace the entry you hold. |
| `seq` | `string` | yes | The entry's place in the run's order, as a STRING: the column is a 64-bit sequence and JSON numbers lose precision above 2^53. Sort on it; do not do arithmetic with it. An entry written again takes a new, higher one. |
| `state` | `"running" \| "applied" \| "failed" \| "not-run" \| "warned"` | yes | Where this step stands. `running`: it started and has not ended. While its attempt is open it is still going; once the attempt has closed, the stop cut it short. `applied`: it ran (`detail.answeredNothing` when it gave nothing), which doesn't say that what it wrote was kept: a run that fails saves none of it (`GET /v1/runs/{runId}/change-set`). `failed`: it ran and failed, or could not run. `not-run`: it was reached and did not run; `detail.notRun` says why. `warned` is not a step's end but an entry of its own beside it, carrying a non-fatal warning: a step whose function was refused by its vendor still ends `applied`, and this entry is what says so. |
| `startedAt` | `string` | yes | When the step started; for a `not-run` or `warned` entry, when that was noted. NOT the order key: two steps can share a millisecond. |
| `durationMs` | `integer \| null` | yes | Engine-measured wall clock for the step. ⚠️ INCLUDES any time spent queuing for a rate-limit token: see `rateLimitWaitMs` in `detail`, which is a COMPONENT of this number and not a sibling of it. Always 0 on a `flow.invoke` step, whose entry is noted when the call ends: the called flow's steps have entries of their own. Null on a step that is running or did not run, and on a warning. |
| `attempt` | `integer` | yes | The attempt this happened in: one of `attempts`. |
| `flowId` | `string \| null` | yes | The flow this step belongs to. A `flow.invoke` runs a sub-flow's steps under the PARENT's run id. |
| `stepKey` | `string \| null` | yes | The step's key as it was when the run happened. Still there after the step is deleted. |
| `branchId` | `string \| null` | yes | The fan-out branch, or null at the trunk. |
| `detail` | `object \| null` | yes | Kind-specific extras: identifiers, configuration keys, counts and closed enums, never a slot bag or branch value. A `failed` entry names its `phase` and carries the step's error `message`, and a `warned` entry a function warning's `message`, each cut to 500 characters — function text that can quote what the step was processing. |

Shape 2, with `type`, `reason`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `type` | `"close"` | yes | Always `close`. The server is ending the stream deliberately — this is an orderly goodbye, not a fault. |
| `reason` | `"lifetime" \| "transport-unavailable" \| "revoked" \| "terminal" \| "too-slow"` | yes | Why the stream is ending. ⚠️ If you do not recognise the value, treat it as `lifetime` and reconnect with jitter. |

### `GET /v1/runs/{runId}/trace`

The VALUES half of one run — flow inputs and output, slot outputs and each step's output or error — when the run wrote a trace: production runs are sampled and traces expire (default 7 days), so 404 is an ordinary answer. The execution record every run has is `GET /v1/runs/{runId}/timeline`; a flow's traces are `GET /v1/flows/{id}/traces`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The run whose trace to read. |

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

### `POST /v1/runs/{runId}/undo`

Put back what one run wrote: each record, link and term it touched returns to its state before the run, if it is still as the run left it. A row changed since, a record later rows still name, or a row that conflicts with what is there now refuses the whole undo (409 `UNDO_ROWS_CHANGED_SINCE`, nothing written) unless `partial: true`; `validateOnly: true` answers 200 with the same refusals and writes nothing. What the run did outside the database — mail, requests, pushes, events, runs started, files — is not reversed and is counted in `notReversed`. History is kept `kept-for.row-history-days` (409 `UNDO_NOTHING_RECORDED` past it); at most `runs.undo-rows` rows (422 `UNDO_TOO_LARGE`). An undo that would put the project's records back into a table converted to person-owned since is refused whole (409 `RESTORE_CROSSES_OWNER_CONVERSION`). The undo is not a run: a rewind to just before it reverses it. ADMIN.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runId` | `string` | yes | The run to undo. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `partial` | `boolean` | no | Restore the rows that can go back and skip the rest. Off: one row that cannot go back refuses the whole undo and nothing is written. |
| `validateOnly` | `boolean` | no | Try the undo and roll it back: the answer counts exactly what it would refuse, `restored` is 0 and nothing is written. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `applied` | `boolean` | yes | Whether anything was written. False on `validateOnly`, and on an all-or-nothing undo that met a refusal (answered 409). |
| `planned` | `integer` | yes | Records, links and terms the run touched, each once, that history still holds. |
| `restored` | `integer` | yes | Rows put back. 0 on `validateOnly`. |
| `refused` | `integer` | yes | Rows that cannot go back, so left as they are. |
| `refusedRows` | `object[]` | yes | Up to 20 rows not put back, and why. |
| `notReversed` | `object` | yes | What the run did that no undo reverses, counted by kind: `mail.deliver`, `request.deliver`, `push.deliver`, `question.leave`, `wait.wake`, `event.publish`, `job.enqueue`, `run.start`, `record.files.attach`, `record.files.detach`, `record.stream.append`, `source.hold`, `source.release`, `record.grant.set`, `record.grant.remove` (effects), and `record.files.removed`, `record.references.removed`, `record.holds.removed`, `record.grants.removed` (a record's files, lifecycle references, source holds and shares the run removed, which a restored record comes back without). |

Each item of `refusedRows`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `row` | `string` | yes | The row, as `record:<id>`, `link:<id>` or `term:<recordId>\|<termId>`. |
| `why` | `"changed" \| "in-use" \| "conflict"` | yes | `changed`: changed since the run. `in-use`: a record the undo would delete that later links, terms, files, references, holds or stream events still name. `conflict`: putting it back collides with a row there now (a natural key, a link), or names a record or term that is gone. |
