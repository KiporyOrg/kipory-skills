<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Runs that wait

What each run that stopped at a `flow.wait`, `person.ask` or `agent.ask` step waits for, from the instant its part of the run commits: a time, another flow's `flow.wake`, an agent's answer, with the agent and its job, or a person's, with the question, whom it went to and why its email could not go. Everything before the wait is saved, and what follows it is a run of its own (`nextRunId`). An open question can be answered here, except one asked of a named person; a waiting run can be stopped. Editors only.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/run-waits`](#get-v1-run-waits) |  |
| `POST` | [`/v1/run-waits/{id}/answer`](#post-v1-run-waits-id-answer) |  |
| `POST` | [`/v1/run-waits/stop`](#post-v1-run-waits-stop) |  |

### `GET /v1/run-waits`

List what one project's runs wait for (`?project=<nodeId>`), newest first by when each wait began: a time or another flow's call (`flow.wait`), an agent's answer (`agent.ask`) with the agent and its job, or a person's (`person.ask`) with the question, whom it went to and the answer. A run that waited is several runs in the runs list, one for each part; `rootRunId` is the first, the id its caller has. Filter by `run`, `kind`, `status`, `ending` and `mine` (questions for you); `openQuestions` counts those that wait for an answer. Walk with `after`. Answer one at `POST /v1/run-waits/{id}/answer`, stop one at `POST /v1/run-waits/stop`. Needs an editor of the project.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose waits to list. Required. |
| `run` | `string` | no | Only the waits of this run: the id of any of its parts. |
| `kind` | `"time" \| "wake" \| "person" \| "agent"` | no | Only waits of this kind. |
| `status` | `"waiting" \| "ready" \| "passed" \| "failed" \| "stopped"` | no | Only waits in this status. |
| `mine` | `"true" \| "false"` | no | `true`: only questions asked of the person who calls, by name or at their address. |
| `ending` | `"time" \| "woken" \| "answered"` | no | Only waits that ended this way. |
| `limit` | `integer` | no | Rows per page, newest first. Defaults to 50, up to 100. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `waits` | `object[]` | yes | Waits, newest first by `createdAt`, then id. |
| `openQuestions` | `object` | yes | The project's questions that wait for an answer, whatever the filters. |
| `paging` | `null` | yes | Always null: no page count is given. Walk with `after`/`before`. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |

Each item of `waits`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The wait's id. |
| `runId` | `string` | yes | The part of the run that waits. |
| `rootRunId` | `string` | yes | The run's first part: the id a caller was given. |
| `part` | `integer` | yes | Which part waits, from 1. |
| `nextRunId` | `string \| null` | yes | The part that went on after the wait. Null until `passed`. |
| `flowId` | `string` | yes | The run's flow, by its id. |
| `stepKey` | `string` | yes | The key of the step it waits at. |
| `kind` | `"time" \| "wake" \| "person" \| "agent"` | yes | What the run waits for. `time`: a moment (`flow.wait`). `wake`: another flow to call its `name` (`flow.wait` with a name, `flow.wake`). `person`: a person's answer (`person.ask`). `agent`: the answer of one of the project's agents (`agent.ask`). |
| `name` | `string \| null` | yes | The name `flow.wake` calls when `kind` is `wake`, the agent's key when it is `agent`. Null otherwise. |
| `jobId` | `string \| null` | yes | The agent's job, which is its conversation on the agent's page too. Null unless `kind` is `agent`. |
| `status` | `"waiting" \| "ready" \| "passed" \| "failed" \| "stopped"` | yes | Where it stands. `waiting`: nothing has happened yet. `ready`: the wait is over and the run is about to go on. `passed`: the run went on (`nextRunId`). `failed`: it could not go on (`problem`). `stopped`: someone stopped it. The last three are final. |
| `ending` | `"time" \| "woken" \| "answered" \| null` | yes | How the wait ended: `time` (its time was over; nobody answered, or the agent was not done), `woken` or `answered`. Null while it waits, and when it was stopped. |
| `problem` | `"flow-gone" \| "person-gone" \| "flow-refused" \| "no-credit" \| null` | yes | Why the run could not go on: `flow-gone` (its flow was deleted), `person-gone` (the person asked has no account any more), `no-credit` (no credits for two days) or `flow-refused` (it kept failing to start). Null otherwise. |
| `question` | `object \| null` | yes | The question. Null unless `kind` is `person`. |
| `toUserId` | `string \| null` | yes | The person asked, when it is one of the project's people. |
| `toEmail` | `string \| null` | yes | The address the question went to. |
| `canAnswer` | `boolean` | yes | Whether the caller may answer it now: it waits, and it is for them or for no person in particular. |
| `mailProblem` | `string \| null` | yes | Why the last email about the question was not sent, as a sent message's `reason` says it. Null when it was. |
| `answer` | `object \| null` | yes | The answer. Null until someone answers. |
| `answeredBy` | `string \| null` | yes | Who answered: an email address, or `API key`. |
| `createdAt` | `string` | yes | When the wait began, RFC 3339. |
| `dueAt` | `string` | yes | When it ends by itself, RFC 3339. |
| `toldAt` | `string \| null` | yes | When the person was first told, RFC 3339. Null before. |
| `answeredAt` | `string \| null` | yes | When it was answered or woken, RFC 3339. Null before. |
| `endedAt` | `string \| null` | yes | When it became `passed`, `failed` or `stopped`, RFC 3339. Null before. |

### `POST /v1/run-waits/{id}/answer`

Answer a question a run asks a person (`person.ask`). The first answer counts and the run goes on with it; one answered before, stopped, or whose time is over is 409 `CONFLICT`, reason `QUESTION_CLOSED`. An answer that is not one of its buttons, lacks a required note or corrects another value is 422, reason `ANSWER_DOES_NOT_FIT`. A question for one of the project's people (`toUserId`) takes only that person's answer, signed in: 403, reason `NOT_THE_PERSON_ASKED`. The flow reads who answered as `answeredBy`, `API key` for a key. Needs an editor of the project, or the person it is asked of.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The wait's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `choice` | `string` | yes | The key of the button chosen. |
| `note` | `string` | no | The note, where the question takes one. |
| `corrected` | `object` | no | The values changed, by name. Leave out those that stay. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The wait's id. |
| `runId` | `string` | yes | The part of the run that waits. |
| `rootRunId` | `string` | yes | The run's first part: the id a caller was given. |
| `part` | `integer` | yes | Which part waits, from 1. |
| `nextRunId` | `string \| null` | yes | The part that went on after the wait. Null until `passed`. |
| `flowId` | `string` | yes | The run's flow, by its id. |
| `stepKey` | `string` | yes | The key of the step it waits at. |
| `kind` | `"time" \| "wake" \| "person" \| "agent"` | yes | What the run waits for. `time`: a moment (`flow.wait`). `wake`: another flow to call its `name` (`flow.wait` with a name, `flow.wake`). `person`: a person's answer (`person.ask`). `agent`: the answer of one of the project's agents (`agent.ask`). |
| `name` | `string \| null` | yes | The name `flow.wake` calls when `kind` is `wake`, the agent's key when it is `agent`. Null otherwise. |
| `jobId` | `string \| null` | yes | The agent's job, which is its conversation on the agent's page too. Null unless `kind` is `agent`. |
| `status` | `"waiting" \| "ready" \| "passed" \| "failed" \| "stopped"` | yes | Where it stands. `waiting`: nothing has happened yet. `ready`: the wait is over and the run is about to go on. `passed`: the run went on (`nextRunId`). `failed`: it could not go on (`problem`). `stopped`: someone stopped it. The last three are final. |
| `ending` | `"time" \| "woken" \| "answered" \| null` | yes | How the wait ended: `time` (its time was over; nobody answered, or the agent was not done), `woken` or `answered`. Null while it waits, and when it was stopped. |
| `problem` | `"flow-gone" \| "person-gone" \| "flow-refused" \| "no-credit" \| null` | yes | Why the run could not go on: `flow-gone` (its flow was deleted), `person-gone` (the person asked has no account any more), `no-credit` (no credits for two days) or `flow-refused` (it kept failing to start). Null otherwise. |
| `question` | `object \| null` | yes | The question. Null unless `kind` is `person`. |
| `toUserId` | `string \| null` | yes | The person asked, when it is one of the project's people. |
| `toEmail` | `string \| null` | yes | The address the question went to. |
| `canAnswer` | `boolean` | yes | Whether the caller may answer it now: it waits, and it is for them or for no person in particular. |
| `mailProblem` | `string \| null` | yes | Why the last email about the question was not sent, as a sent message's `reason` says it. Null when it was. |
| `answer` | `object \| null` | yes | The answer. Null until someone answers. |
| `answeredBy` | `string \| null` | yes | Who answered: an email address, or `API key`. |
| `createdAt` | `string` | yes | When the wait began, RFC 3339. |
| `dueAt` | `string` | yes | When it ends by itself, RFC 3339. |
| `toldAt` | `string \| null` | yes | When the person was first told, RFC 3339. Null before. |
| `answeredAt` | `string \| null` | yes | When it was answered or woken, RFC 3339. Null before. |
| `endedAt` | `string \| null` | yes | When it became `passed`, `failed` or `stopped`, RFC 3339. Null before. |

### `POST /v1/run-waits/stop`

Stop runs that wait: one wait (`wait`), or a run by its first part's id (`run`). The run goes no further and keeps what it already did; the page of a stopped question says that it is no longer asked, and an agent the run waited for is stopped. A wait that is over, or that the project does not have, is not counted. Needs an editor of the project.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose runs to stop. |
| `wait` | `string` | no | Stop this one wait. Send this or `run`. |
| `run` | `string` | no | Stop this run, by the id of its first part (`rootRunId`). |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `stopped` | `integer` | yes | Waits ended now. Their runs go no further. |
