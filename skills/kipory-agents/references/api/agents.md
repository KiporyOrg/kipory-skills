<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Agents: drafts, tries, tests, conversations and notes

Trying a project's agents, and reading their conversations, jobs and notes, for the people who run the project. An agent itself is written in the project document. Only what its person was told is shared is read here: a note in a file with `team: true`, a conversation begun while `conversations.team` was on.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/agent-chats`](#get-v1-agent-chats) |  |
| `GET` | [`/v1/agent-chats/{id}`](#get-v1-agent-chats-id) |  |
| `POST` | [`/v1/agent-chats/{id}/answer`](#post-v1-agent-chats-id-answer) |  |
| `POST` | [`/v1/agent-chats/{id}/stop`](#post-v1-agent-chats-id-stop) |  |
| `GET` | [`/v1/agent-drafts`](#get-v1-agent-drafts) |  |
| `PUT` | [`/v1/agent-drafts`](#put-v1-agent-drafts) |  |
| `POST` | [`/v1/agent-drafts/discard`](#post-v1-agent-drafts-discard) |  |
| `GET` | [`/v1/agent-figures`](#get-v1-agent-figures) |  |
| `GET` | [`/v1/agent-harnesses`](#get-v1-agent-harnesses) |  |
| `GET` | [`/v1/agent-notes`](#get-v1-agent-notes) |  |
| `POST` | [`/v1/agent-notes`](#post-v1-agent-notes) |  |
| `DELETE` | [`/v1/agent-notes/{id}`](#delete-v1-agent-notes-id) |  |
| `POST` | [`/v1/agent-notes/{id}/decide`](#post-v1-agent-notes-id-decide) |  |
| `GET` | [`/v1/agent-telegram/{key}`](#get-v1-agent-telegram-key) |  |
| `PUT` | [`/v1/agent-telegram/{key}`](#put-v1-agent-telegram-key) |  |
| `DELETE` | [`/v1/agent-telegram/{key}`](#delete-v1-agent-telegram-key) |  |
| `GET` | [`/v1/agent-tests`](#get-v1-agent-tests) |  |
| `POST` | [`/v1/agent-tests`](#post-v1-agent-tests) |  |
| `PATCH` | [`/v1/agent-tests/{id}`](#patch-v1-agent-tests-id) |  |
| `DELETE` | [`/v1/agent-tests/{id}`](#delete-v1-agent-tests-id) |  |
| `POST` | [`/v1/agent-tests/run`](#post-v1-agent-tests-run) |  |
| `POST` | [`/v1/agent-tries`](#post-v1-agent-tries) |  |
| `GET` | [`/v1/agent-tries/{id}`](#get-v1-agent-tries-id) |  |
| `POST` | [`/v1/agent-tries/{id}/stop`](#post-v1-agent-tries-id-stop) |  |
| `POST` | [`/v1/agent-tries/from`](#post-v1-agent-tries-from) |  |
| `GET` | [`/v1/agent-versions`](#get-v1-agent-versions) |  |
| `GET` | [`/v1/agent-versions/{number}`](#get-v1-agent-versions-number) |  |
| `GET` | [`/v1/ready-agents`](#get-v1-ready-agents) |  |

### `GET /v1/agent-chats`

People's conversations with one agent of a project (`?project=<nodeId>&agent=<key>`) and the jobs flows gave it, newest first. One that started while `conversations.team` was off stands here without its first words.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |
| `version` | `integer` | no | Only those that run by this version of the agent. |
| `skill` | `string` | no | Only those in which the agent opened this skill. |
| `passedOn` | `"true"` | no | Only those passed on to a person. |
| `jobs` | `"true"` | no | Only the jobs flows gave the agent. |
| `since` | `string` | no | Only those last used from then on. |
| `limit` | `integer` | no | Conversations in one answer. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `chats` | `object[]` | yes | The agent's conversations and jobs, newest first. |
| `paging` | `null` | yes | Always null: this list walks by cursor and is not counted. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |

Each item of `chats`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The conversation. |
| `title` | `string \| null` | yes | Its first words; null when you may not read them. |
| `words` | `boolean` | yes | Whether you may read its words. |
| `userId` | `string \| null` | yes | Whose it is. |
| `visitor` | `boolean` | yes | Whose it is was not signed in: a visitor. |
| `version` | `integer \| null` | yes | The agent's version it runs by. |
| `passedOn` | `boolean` | yes | It was passed on to a person. |
| `job` | `object \| null` | yes | The job a flow gave the agent; null for a person's. |
| `startedAt` | `string` | yes | When it began. |
| `lastActiveAt` | `string` | yes | When something was last said in it. |
| `status` | `"waiting" \| "running" \| "asking" \| "done" \| "stopped" \| "failed"` | yes | How its last turn stands. |
| `reason` | `"model-calls" \| "tool-calls" \| "time" \| "same-call" \| "credits" \| "person-limit" \| "no-access" \| "answer-cut" \| "empty-answer" \| "model-unavailable" \| "interrupted" \| "person" \| "no-reply" \| "turn-credits" \| "not-done" \| "visitors-limit" \| null` | yes | Which limit stopped that turn, or why it failed. |
| `turns` | `integer` | yes | How often the person wrote. |
| `steps` | `integer` | yes | How often the model was asked and a tool ran. |
| `credits` | `integer` | yes | What it cost. |

### `GET /v1/agent-chats/{id}`

Read one of those conversations step by step: what the person wrote, each model call and each tool, with its time and cost. Without `words` it says which tools ran and nothing of what was said.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The conversation's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `before` | `integer` | no | Steps before this place; left out, the newest. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The conversation. |
| `agent` | `string` | yes | The agent's key. |
| `version` | `integer \| null` | yes | The agent's version it runs by; null for a draft. |
| `title` | `string \| null` | yes | Its first words. Absent when you may not read the conversation's words. |
| `words` | `boolean` | yes | Whether you may read its words. |
| `userId` | `string \| null` | yes | Whose it is. |
| `visitor` | `boolean` | yes | Whose it is was not signed in: a visitor. |
| `job` | `object \| null` | yes | The job a flow gave the agent; null for a person's. |
| `helpers` | `object[]` | yes | The helpers it gave parts to, oldest first. |
| `helps` | `string \| null` | yes | The conversation this one, a helper's, worked for. |
| `startedAt` | `string` | yes | When it began. |
| `lastActiveAt` | `string` | yes | When something was last said in it. |
| `turns` | `object[]` | yes | One for each time the person wrote, oldest first. |
| `steps` | `object[]` | yes | What was done, oldest first. |
| `earlier` | `boolean` | yes | There are older steps: read them with `before`. |

Each item of `helpers`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The helper's own conversation: read it too. |
| `title` | `string \| null` | yes | The start of the part it was given. Absent when you may not read the conversation's words. |
| `status` | `"waiting" \| "running" \| "asking" \| "done" \| "stopped" \| "failed"` | yes | Where it stands. |
| `credits` | `integer \| null` | yes | What it cost; the conversation's cost holds it. |

Each item of `turns`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The turn. |
| `status` | `"waiting" \| "running" \| "asking" \| "done" \| "stopped" \| "failed"` | yes | Where it stands. |
| `reason` | `"model-calls" \| "tool-calls" \| "time" \| "same-call" \| "credits" \| "person-limit" \| "no-access" \| "answer-cut" \| "empty-answer" \| "model-unavailable" \| "interrupted" \| "person" \| "no-reply" \| "turn-credits" \| "not-done" \| "visitors-limit" \| null` | yes | Which limit stopped it, or why it failed. |
| `modelCalls` | `integer` | yes | How often the model was asked. |
| `toolCalls` | `integer` | yes | How many tools ran. |
| `credits` | `integer \| null` | yes | What it cost; null until it ended. |
| `startedAt` | `string \| null` | yes | When it began. |
| `endedAt` | `string \| null` | yes | When it ended. |

Each item of `steps`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"message"` | yes | What it did. |
| `seq` | `integer` | yes | Its place in the log. |
| `turnId` | `string` | yes | The turn it belongs to. |
| `at` | `string` | yes | When it was done. |
| `ms` | `integer` | yes | How long it took, without the wait for a person. |
| `credits` | `integer \| null` | yes | What it cost; null when nothing was charged for it. |
| `text` | `string` | no | What the person wrote. Absent when you may not read the conversation's words. |
| `page` | `string` | no | The page they were on. Absent when you may not read the conversation's words. |
| `files` | `string[]` | no | The files they attached. Absent when you may not read the conversation's words. |
| `calls` | `object[]` | no | The tools it asked for. |
| `promptTokens` | `integer` | no | Tokens it was sent. |
| `completionTokens` | `integer` | no | Tokens it wrote. |
| `aiCallId` | `string` | no | The AI call, with all the model was sent. Absent when you may not read the conversation's words. |
| `tool` | `string` | no | The tool. |
| `how` | `"done" \| "failed" \| "refused" \| "again"` | no | `refused` by a person; `again`: its saved result was given again. |
| `path` | `string` | no | The agent's own file or skill it opened. |
| `helper` | `string` | no | The conversation of the helper it gave a part to. |
| `input` | `unknown` | no | What it was given. Absent when you may not read the conversation's words. |
| `about` | `"limit-near" \| "answer-now" \| "flow"` | no | A limit is near, the turn has to end, or a flow of the project spoke. |
| `untrue` | `string[]` | no | Sentences of its done list that were not true. |
| `last` | `boolean` | no | No try was left to make them true. |
| `backed` | `boolean \| null` | no | Whether its steps show all that it claims; null when no model could tell. |
| `claims` | `string[]` | no | The sentences its steps don't show. Absent when you may not read the conversation's words. |
| `status` | `"open" \| "approved" \| "refused"` | no | Their answer. |
| `question` | `string` | no | In a job, answer it at `/v1/agent-chats/{id}/answer`. |

### `POST /v1/agent-chats/{id}/answer`

Answer what a job asks before it runs a tool that writes. The agent goes on by itself. Only a job: what an agent asks a person is that person's to answer.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The job's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `question` | `string` | yes | The open question's `question`. |
| `yes` | `boolean` | yes | `true` runs the tool; `false` refuses it. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `yes` | `boolean` | yes | What the agent was told. It goes on by itself. |

### `POST /v1/agent-chats/{id}/stop`

Stop a job and its helpers. It ends as `stopped`, and the flow its step names starts with what there is of its answer.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The job's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `stopped` | `boolean` | yes | False when it had ended. |

### `GET /v1/agent-drafts`

The drafts of a project's agents (`?project=<nodeId>`): what was changed and is not published.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `drafts` | `object[]` | yes | The project's drafts, by their agent's key. |

Each item of `drafts`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `agent` | `string` | yes | The agent's key. |
| `content` | `object` | yes | The agent as the project document writes it. |
| `version` | `integer` | yes | Send it back with your change. |
| `savedBy` | `object` | yes | Who saved it last. |
| `updatedAt` | `string` | yes | When. |

### `PUT /v1/agent-drafts`

Save an agent's draft whole, as the project document writes the agent. Nobody but its team sees it: publish it by applying the project's document with it. `version` is the one you read, null for a first draft.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |
| `content` | `object` | yes | The whole agent, as the project document writes it. It may name flows, skills and harnesses that are not there yet. |
| `version` | `integer \| null` | yes | The draft's version you read; null for a first draft. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `agent` | `string` | yes | The agent's key. |
| `content` | `object` | yes | The agent as the project document writes it. |
| `version` | `integer` | yes | Send it back with your change. |
| `savedBy` | `object` | yes | Who saved it last. |
| `updatedAt` | `string` | yes | When. |

### `POST /v1/agent-drafts/discard`

Throw an agent's draft away. The live version stays as it is.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `discarded` | `boolean` | yes | False when there was no draft. |

### `GET /v1/agent-figures`

What a project's agents did in the last 30 days (`?project=<nodeId>`): conversations, how many were passed on, their cost, and the tests that pass now. A try is not a conversation.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `since` | `string` | yes | They count from here to now: 30 days. |
| `agents` | `object[]` | yes | The project's agents and drafts, by key. |
| `skills` | `object[]` | yes | The skills that were opened in that time. |

Each item of `agents`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `agent` | `string` | yes | The agent's key. |
| `live` | `integer \| null` | yes | Its live version; null when it was never published. |
| `draft` | `boolean` | yes | It has changes that are not published. |
| `conversations` | `integer` | yes | Conversations last used in that time, jobs included. |
| `jobs` | `integer` | yes | How many of them are jobs a flow gave it. |
| `passedOn` | `integer` | yes | How many of them were passed on to a person. |
| `credits` | `integer` | yes | What they cost. |
| `tests` | `object` | yes | Its tests, whenever they were played. |
| `versions` | `object[]` | yes | Newest first. |

Each item of `skills`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `skill` | `string` | yes | The skill's key. |
| `conversations` | `integer` | yes | Conversations it was opened in. |

### `GET /v1/agent-harnesses`

The harnesses an agent of a project can build on (`?project=<nodeId>`): Kipory's templates and the project's own, each with every setting it gives. Change one in the project's document.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `harnesses` | `object[]` | yes | Kipory's templates first, then the project's own. |
| `texts` | `object` | yes | Kipory's sentences to the model by their key, for those `texts` leaves out. |

Each item of `harnesses`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | Its key, or the name of a template. |
| `template` | `string` | yes | The template of Kipory's it is, or builds on. |
| `own` | `boolean` | yes | The project's own; false for a template. |
| `settings` | `object` | yes | All its settings, with what the template sets. |
| `states` | `string[]` | yes | The settings it states itself, as `limits.seconds`. |
| `moments` | `object` | no | Flows of this project that decide at named moments. |
| `agents` | `string[]` | yes | The agents built on it. |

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
| `replaces` | `string \| null` | yes | What the note it would take the place of says; null when it is a new one. |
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

### `GET /v1/agent-telegram/{key}`

The Telegram bot an agent answers people with, and whether Telegram brings its messages. The bot's key is never shown. Connect one with `PUT /v1/agent-telegram/{key}`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The agent's key. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `state` | `"none" \| "connected" \| "broken"` | yes | `none`: no bot is connected. `connected`: Telegram brings its messages. `broken`: it doesn't, and `problem` says why. |
| `username` | `string \| null` | yes | The bot's name in Telegram, without the `@`: people find it at `https://t.me/<username>`. Null unless `connected`. |
| `problem` | `string \| null` | yes | What is wrong, or what failed within the last hour. |
| `open` | `boolean` | yes | Whether the published agent answers there: `visitors.telegram` is `on` and a daily limit is set. |

### `PUT /v1/agent-telegram/{key}`

Connect a Telegram bot to a published agent, or give it another key. Make the bot with Telegram's BotFather and send its key here: Kipory keeps it in the project's vault, asks Telegram to bring the bot's messages, and stops any other program that read them. The agent answers once its `visitors.telegram` is `on`. 422 `telegram-key-refused` when Telegram doesn't know the key.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The agent's key. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `token` | `string` | yes | The bot's key, as Telegram's BotFather gives it (`123456:ABC…`). Kept in the project's vault and never shown again. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `state` | `"none" \| "connected" \| "broken"` | yes | `none`: no bot is connected. `connected`: Telegram brings its messages. `broken`: it doesn't, and `problem` says why. |
| `username` | `string \| null` | yes | The bot's name in Telegram, without the `@`: people find it at `https://t.me/<username>`. Null unless `connected`. |
| `problem` | `string \| null` | yes | What is wrong, or what failed within the last hour. |
| `open` | `boolean` | yes | Whether the published agent answers there: `visitors.telegram` is `on` and a daily limit is set. |

### `DELETE /v1/agent-telegram/{key}`

Take an agent's Telegram bot away: its key is deleted, and Telegram brings its messages here no more. The bot itself stays yours in Telegram.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The agent's key. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |

### `GET /v1/agent-tests`

The tests of an agent (`?project=<nodeId>&agent=<key>`), each with its last play on a draft and on a published version.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `tests` | `object[]` | yes | Oldest first. |

Each item of `tests`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The test. |
| `agent` | `string` | yes | The agent's key. |
| `name` | `string` | yes | What it tests, in a few words. |
| `asks` | `object` | yes | What the person writes. |
| `checks` | `object[]` | yes | What must then be true. |
| `origin` | `"hand" \| "conversation" \| "try" \| "ready"` | yes | What it was made from; `ready` came with a ready agent. |
| `version` | `integer` | yes | Send it back with your change. |
| `draft` | `object \| null` | yes | Its last play on a draft. |
| `live` | `object \| null` | yes | Its last play on a published version. |

### `POST /v1/agent-tests`

Add a test to an agent: what a person writes, and what must then be true. A test plays as a try, so it changes nothing.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |
| `name` | `string` | yes | What it tests, in a few words. |
| `asks` | `object` | yes | What the person writes. |
| `checks` | `object[]` | yes | What must then be true. |
| `from` | `object` | no | Where its words come from. A test made from a person's conversation is deleted with their account. |

**Response `201`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The test. |
| `agent` | `string` | yes | The agent's key. |
| `name` | `string` | yes | What it tests, in a few words. |
| `asks` | `object` | yes | What the person writes. |
| `checks` | `object[]` | yes | What must then be true. |
| `origin` | `"hand" \| "conversation" \| "try" \| "ready"` | yes | What it was made from; `ready` came with a ready agent. |
| `version` | `integer` | yes | Send it back with your change. |
| `draft` | `object \| null` | yes | Its last play on a draft. |
| `live` | `object \| null` | yes | Its last play on a published version. |

Each item of `checks`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"called"` | yes | A tool was called. |
| `tool` | `string` | no | The tool, by the name the model calls it. |
| `that` | `string` | no | One sentence that must be true of what the agent said. |

### `PATCH /v1/agent-tests/{id}`

Change a test. Its earlier plays stay and count as out of date.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The test's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `name` | `string` | yes | What it tests, in a few words. |
| `asks` | `object` | yes | What the person writes. |
| `checks` | `object[]` | yes | What must then be true. |
| `version` | `integer` | yes | The test's version you read. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The test. |
| `agent` | `string` | yes | The agent's key. |
| `name` | `string` | yes | What it tests, in a few words. |
| `asks` | `object` | yes | What the person writes. |
| `checks` | `object[]` | yes | What must then be true. |
| `origin` | `"hand" \| "conversation" \| "try" \| "ready"` | yes | What it was made from; `ready` came with a ready agent. |
| `version` | `integer` | yes | Send it back with your change. |
| `draft` | `object \| null` | yes | Its last play on a draft. |
| `live` | `object \| null` | yes | Its last play on a published version. |

Each item of `checks`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"called"` | yes | A tool was called. |
| `tool` | `string` | no | The tool, by the name the model calls it. |
| `that` | `string` | no | One sentence that must be true of what the agent said. |

### `DELETE /v1/agent-tests/{id}`

Delete a test and its plays.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The test's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |

### `POST /v1/agent-tests/run`

Play an agent's tests on its draft or its live version. It costs credits; read the tests to see each play end.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |
| `on` | `"draft" \| "live"` | yes | What to play them on. |
| `tests` | `string[]` | no | Only these; left out, all of the agent's. |

**Response `202`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `started` | `integer` | yes | Plays that began. Read the tests to see them end. |

### `POST /v1/agent-tries`

Talk to an agent's draft, its live version or an earlier one. Tools that read run for real; tools that change something only say what they would do, and nothing is remembered. It costs credits, counts as no conversation and is kept for 7 days.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |
| `on` | `"draft" \| "live" \| integer` | yes | The draft, the live version, or a version by its number. |
| `text` | `string` | yes | What the person says. |
| `page` | `object` | no | The page they are on. |
| `told` | `string` | no | What the agent remembers of them from before. For a new try alone. |
| `try` | `string` | no | Your try to go on with. Left out, a new one begins. |

**Response `202`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The try. Read it to follow it. |
| `lacks` | `object` | yes | What the agent names and the project does not have. |

### `GET /v1/agent-tries/{id}`

Read a try of yours, or the play of a test, step by step.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The try's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `before` | `integer` | no | Steps before this place; left out, the newest. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The conversation. |
| `agent` | `string` | yes | The agent's key. |
| `version` | `integer \| null` | yes | The agent's version it runs by; null for a draft. |
| `title` | `string \| null` | yes | Its first words. Absent when you may not read the conversation's words. |
| `words` | `boolean` | yes | Whether you may read its words. |
| `userId` | `string \| null` | yes | Whose it is. |
| `visitor` | `boolean` | yes | Whose it is was not signed in: a visitor. |
| `job` | `object \| null` | yes | The job a flow gave the agent; null for a person's. |
| `helpers` | `object[]` | yes | The helpers it gave parts to, oldest first. |
| `helps` | `string \| null` | yes | The conversation this one, a helper's, worked for. |
| `startedAt` | `string` | yes | When it began. |
| `lastActiveAt` | `string` | yes | When something was last said in it. |
| `turns` | `object[]` | yes | One for each time the person wrote, oldest first. |
| `steps` | `object[]` | yes | What was done, oldest first. |
| `earlier` | `boolean` | yes | There are older steps: read them with `before`. |

Each item of `helpers`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The helper's own conversation: read it too. |
| `title` | `string \| null` | yes | The start of the part it was given. Absent when you may not read the conversation's words. |
| `status` | `"waiting" \| "running" \| "asking" \| "done" \| "stopped" \| "failed"` | yes | Where it stands. |
| `credits` | `integer \| null` | yes | What it cost; the conversation's cost holds it. |

Each item of `turns`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The turn. |
| `status` | `"waiting" \| "running" \| "asking" \| "done" \| "stopped" \| "failed"` | yes | Where it stands. |
| `reason` | `"model-calls" \| "tool-calls" \| "time" \| "same-call" \| "credits" \| "person-limit" \| "no-access" \| "answer-cut" \| "empty-answer" \| "model-unavailable" \| "interrupted" \| "person" \| "no-reply" \| "turn-credits" \| "not-done" \| "visitors-limit" \| null` | yes | Which limit stopped it, or why it failed. |
| `modelCalls` | `integer` | yes | How often the model was asked. |
| `toolCalls` | `integer` | yes | How many tools ran. |
| `credits` | `integer \| null` | yes | What it cost; null until it ended. |
| `startedAt` | `string \| null` | yes | When it began. |
| `endedAt` | `string \| null` | yes | When it ended. |

Each item of `steps`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"message"` | yes | What it did. |
| `seq` | `integer` | yes | Its place in the log. |
| `turnId` | `string` | yes | The turn it belongs to. |
| `at` | `string` | yes | When it was done. |
| `ms` | `integer` | yes | How long it took, without the wait for a person. |
| `credits` | `integer \| null` | yes | What it cost; null when nothing was charged for it. |
| `text` | `string` | no | What the person wrote. Absent when you may not read the conversation's words. |
| `page` | `string` | no | The page they were on. Absent when you may not read the conversation's words. |
| `files` | `string[]` | no | The files they attached. Absent when you may not read the conversation's words. |
| `calls` | `object[]` | no | The tools it asked for. |
| `promptTokens` | `integer` | no | Tokens it was sent. |
| `completionTokens` | `integer` | no | Tokens it wrote. |
| `aiCallId` | `string` | no | The AI call, with all the model was sent. Absent when you may not read the conversation's words. |
| `tool` | `string` | no | The tool. |
| `how` | `"done" \| "failed" \| "refused" \| "again"` | no | `refused` by a person; `again`: its saved result was given again. |
| `path` | `string` | no | The agent's own file or skill it opened. |
| `helper` | `string` | no | The conversation of the helper it gave a part to. |
| `input` | `unknown` | no | What it was given. Absent when you may not read the conversation's words. |
| `about` | `"limit-near" \| "answer-now" \| "flow"` | no | A limit is near, the turn has to end, or a flow of the project spoke. |
| `untrue` | `string[]` | no | Sentences of its done list that were not true. |
| `last` | `boolean` | no | No try was left to make them true. |
| `backed` | `boolean \| null` | no | Whether its steps show all that it claims; null when no model could tell. |
| `claims` | `string[]` | no | The sentences its steps don't show. Absent when you may not read the conversation's words. |
| `status` | `"open" \| "approved" \| "refused"` | no | Their answer. |
| `question` | `string` | no | In a job, answer it at `/v1/agent-chats/{id}/answer`. |

### `POST /v1/agent-tries/{id}/stop`

Stop the answer of a try of yours.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The try's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `stopped` | `boolean` | yes | False when nothing was running. |

### `POST /v1/agent-tries/from`

Go back to one message of a conversation or of a try and send it again as a new try, for example to a draft. What was said before is copied; what the agent remembered about the person is not.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `conversation` | `string` | yes | A conversation you may read, or a try of yours. |
| `turn` | `string` | yes | The turn to go back to: its message is sent again. |
| `on` | `"draft" \| "live" \| integer` | yes | The draft, the live version, or a version by its number. |

**Response `202`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The try. Read it to follow it. |
| `lacks` | `object` | yes | What the agent names and the project does not have. |

### `GET /v1/agent-versions`

The versions of an agent (`?project=<nodeId>&agent=<key>`), newest first. A conversation keeps the version it started with.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `versions` | `object[]` | yes | Newest first; the first one is live. The latest 100 are kept. |

Each item of `versions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `number` | `integer` | yes | The version. |
| `changed` | `string[]` | yes | The fields that differ from the version before. |
| `savedBy` | `object` | yes | Who published it. |
| `createdAt` | `string` | yes | When. |

### `GET /v1/agent-versions/{number}`

One version of an agent, as the project document writes it.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `number` | `integer` | yes | The version. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `agent` | `string` | yes | The agent's key. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `number` | `integer` | yes | The version. |
| `content` | `object` | yes | The agent as it was, as the project document writes it: apply it to go back. What it names and the project no longer has stands under its id. |

### `GET /v1/ready-agents`

Agents Kipory wrote, to copy into a project (`?project=<nodeId>`) and change. A copy keeps no link to them. Each names the tools it needs: flows of yours.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `agents` | `object[]` | yes | Agents Kipory wrote, to copy once and change. |

Each item of `agents`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | Its key, a good one for your copy. |
| `name` | `string` | yes | Its name. |
| `does` | `string` | yes | What it does, in a sentence. |
| `content` | `object` | yes | The agent as the project document writes it, for a draft of yours. |
| `skills` | `object` | yes | The skills it lists, for your project. |
| `tools` | `object[]` | yes | The tools it needs. |
| `tests` | `object[]` | yes | Tests that come with it. |
