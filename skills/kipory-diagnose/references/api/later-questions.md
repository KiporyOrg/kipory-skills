<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Questions a run left for later

Where each question a run's `text.generate-later` steps left stands, from the instant the run commits: waiting, at the AI provider, late, or taken by a run (`startedRunId`). The asking run succeeds when it leaves its question; the answer comes within a day and starts the flow the step names, so this is where a question with no answer yet, or one no run could take, shows. A question can be stopped, alone or with its run's others. Kept with the run's history; editors only.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/later-questions`](#get-v1-later-questions) |  |
| `POST` | [`/v1/later-questions/stop`](#post-v1-later-questions-stop) |  |

### `GET /v1/later-questions`

List the questions one project's runs left with `text.generate-later` (`?project=<nodeId>`), newest first by when the run committed. Each row says where the question stands, when it counts as late, and the run that took its answer (`startedRunId`). A question is listed from the instant its run commits, as `waiting`; a run that failed left none, and a preview leaves none. Filter by `run` (whose `GET /v1/runs/{runId}` `laterQuestions` counts these rows) and `status`. Walk with `after`. Stop one, or a run's, at `POST /v1/later-questions/stop`. Needs an editor of the project.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose questions to list. Required. |
| `run` | `string` | no | Only the questions this run left: a run id. |
| `status` | `"waiting" \| "sent" \| "answered" \| "late" \| "ready" \| "passed" \| "failed" \| "stopped"` | no | Only questions in this status. |
| `limit` | `integer` | no | Rows per page, newest first. Defaults to 50, up to 100. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `questions` | `object[]` | yes | Questions, newest first by `createdAt`, then id. |
| `paging` | `null` | yes | Always null: no page count is given. Walk with `after`/`before`. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |

Each item of `questions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The question's id, as the step's output named it (`questionId`). |
| `runId` | `string` | yes | The run that left it. |
| `flowId` | `string \| null` | yes | The flow that holds the asking step, by its id; with `stepKey` it names one step. Null when the run did not record it. |
| `stepKey` | `string` | yes | The key of the step that left it. |
| `model` | `string` | yes | The AI model asked, by its catalog id. |
| `startFlowId` | `string` | yes | The flow its answer starts, by its id, as named when asked. |
| `status` | `"waiting" \| "sent" \| "answered" \| "late" \| "ready" \| "passed" \| "failed" \| "stopped"` | yes | Where the question stands. `waiting`: not sent yet: it is collected with others, or held until there is credit. `sent`: at the AI provider. `answered`: its answer came and is about to be read. `late`: no answer came within a day; it is asked at once, at the ordinary price, or given up, as the step's `ifLate` says. `ready`: its answer, or the reason there is none, is about to start its run. `passed`: a run took it (`startedRunId`). `failed`: no run could take it (`problem`). `stopped`: someone stopped it. The last three are final. |
| `problem` | `"late" \| "no-credit" \| "refused" \| "wrong-shape" \| "not-answered" \| "flow-gone" \| "flow-refused" \| null` | yes | Why there is no answer, as the started run's problem input gets it: `late` (none within a day, and the step gives up on a late one), `no-credit` (not enough credit to send it within a day), `refused` (the AI provider refused the question), `wrong-shape` (two answers did not fit the step's type) or `not-answered` (asked at once after being late, and no answer came). Or why no run took it, when `failed`: `flow-gone` (the flow was deleted or switched off) or `flow-refused` (the flow no longer takes these inputs). Null otherwise. |
| `answer` | `object \| null` | yes | The answer, while no run holds it: `ready`, or `failed` because no run could take it. Null otherwise; read a `passed` one on the run it started. |
| `stopAsked` | `boolean` | yes | True when it was asked to stop after it was sent: no run starts from it, and it becomes `stopped` once the provider is done with it. |
| `startedRunId` | `string \| null` | yes | The run that took the answer. Null until `passed`. |
| `createdAt` | `string` | yes | When the run that left it committed, RFC 3339. |
| `dueAt` | `string` | yes | When it counts as late, RFC 3339: a day after `createdAt`. |
| `answeredAt` | `string \| null` | yes | When its answer came, RFC 3339. Null before. |
| `endedAt` | `string \| null` | yes | When it became `passed`, `failed` or `stopped`, RFC 3339. Null before. |

### `POST /v1/later-questions/stop`

Stop questions that wait for an answer: one (`question`), or every open one a run left (`run`). A question not sent yet ends at once and costs nothing (`stopped`). One already sent or answered starts no run and ends when the AI provider is done with it (`stopping`); if it was answered, that answer is charged. Repeating it changes nothing. A question that already ended, or one the project does not have, is in neither count. Needs an editor of the project.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose questions to stop. |
| `question` | `string` | no | Stop this one question. Send this or `run`. |
| `run` | `string` | no | Stop every open question this run left. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `stopped` | `integer` | yes | Questions ended now: they were not sent, and cost nothing. |
| `stopping` | `integer` | yes | Questions already sent or answered. No run starts from them; one the AI provider answers all the same is charged. |
