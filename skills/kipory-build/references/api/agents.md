<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# What agents remember and are told

What a project's agents remember, and people's conversations with them, for the people who run the project. An agent itself is written in the project document. Only what its person was told is shared is read here: a note in a file with `team: true`, a conversation begun while `conversations.team` was on.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/agent-chats`](#get-v1-agent-chats) |  |
| `GET` | [`/v1/agent-chats/{id}`](#get-v1-agent-chats-id) |  |
| `GET` | [`/v1/agent-notes`](#get-v1-agent-notes) |  |
| `POST` | [`/v1/agent-notes`](#post-v1-agent-notes) |  |
| `DELETE` | [`/v1/agent-notes/{id}`](#delete-v1-agent-notes-id) |  |
| `POST` | [`/v1/agent-notes/{id}/decide`](#post-v1-agent-notes-id-decide) |  |

### `GET /v1/agent-chats`

People's conversations with one agent of a project (`?project=<nodeId>&agent=<key>`) that you may read: those that started while `conversations.team` was on. Newest first.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |
| `limit` | `integer` | no | Conversations in one answer. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `chats` | `object[]` | yes | The conversations you may read, newest first. |
| `paging` | `null` | yes | Always null: this list walks by cursor and is not counted. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |

Each item of `chats`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The conversation. |
| `title` | `string` | yes | Its first words. |
| `userId` | `string \| null` | yes | Whose it is. |
| `lastActiveAt` | `string` | yes | When something was last said in it. |
| `asking` | `boolean` | yes | It waits for the person's answer. |

### `GET /v1/agent-chats/{id}`

Read one of those conversations as its person reads it: its newest lines, or those before a place.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The conversation's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `before` | `integer` | no | Lines before this place; left out, the newest. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The conversation. |
| `state` | `"idle" \| "working" \| "asking"` | yes | `asking` waits for the person's answer to `question`. |
| `endedBy` | `"model-calls" \| "tool-calls" \| "time" \| "same-call" \| "credits" \| "person-limit" \| "no-access" \| "answer-cut" \| "empty-answer" \| "model-unavailable" \| "interrupted" \| "person" \| "no-reply" \| "turn-credits" \| null` | yes | What cut the last answer short, when something did. |
| `question` | `object \| null` | yes | What waits for the person's yes. |
| `items` | `object[]` | yes | The lines, oldest first. |
| `through` | `integer` | yes | The last place read. Pass it to the stream as `after`. |
| `title` | `string` | yes | Its first words. |
| `team` | `boolean` | yes | The people who run this project can read it too. |
| `earlier` | `boolean` | yes | There are older lines: ask with `before` the first one here. |

Each item of `items`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `seq` | `integer` | yes | Its place. |
| `at` | `string` | yes | When. |
| `kind` | `"person"` | yes | What the person wrote. |
| `text` | `string` | yes | The message. |
| `page` | `string \| null` | no | The page they wrote it on. |
| `files` | `string[]` | no | The names of its files. |
| `how` | `"done" \| "failed" \| "refused"` | no | How it ended; `refused` when the person said no. |
| `note` | `object \| null` | no | A note the assistant kept about the person. |

### `GET /v1/agent-notes`

What one agent of a project remembers (`?project=<nodeId>&agent=<key>`), as far as you may read it: its files for the whole project, with notes that wait for your yes, and people's notes that were kept while their file was shared with you.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `files` | `object[]` | yes | The files the agent keeps notes in. |
| `notes` | `object[]` | yes | The notes, newest first. |

Each item of `files`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `name` | `string` | yes | The file's name. |
| `of` | `"person" \| "project"` | yes | One for each person, or one for the project. |
| `remember` | `string` | yes | What belongs in it. |
| `team` | `boolean` | yes | Whether you may read it. |

Each item of `notes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The note. |
| `file` | `string` | yes | The memory file it is in, by its name. |
| `text` | `string` | yes | What it says. |
| `at` | `string` | yes | When it was kept. |
| `said` | `boolean` | yes | The person said it themselves. |
| `from` | `string \| null` | yes | The page they were on. |
| `proposed` | `boolean` | yes | It waits for your yes; the agent does not read it before. |
| `userId` | `string \| null` | yes | Whom it is about; null in a file for the whole project. |

### `POST /v1/agent-notes`

Add a note of your own to one of an agent's files for the whole project.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |
| `file` | `string` | yes | A file of the whole project. |
| `text` | `string` | yes | One fact, in one sentence. |

**Response `201`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The note. |

### `DELETE /v1/agent-notes/{id}`

Delete a note you may read, for good.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The note's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |

### `POST /v1/agent-notes/{id}/decide`

Decide on a note an agent proposed. With `keep: true` the agent knows it in every conversation from then on; with `keep: false` it is gone. A note that waits for nobody is 404: an admin deletes one that is kept.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The note's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |
| `keep` | `boolean` | yes | `true` takes the note in; `false` throws it away. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The note. |
| `kept` | `boolean` | yes | Whether the agent knows it from now on. |
