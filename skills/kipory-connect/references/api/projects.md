<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Projects

A project is the container everything else scopes by. Creating one needs OWNER at the parent organisation node, and the `id` the create answers is the project's one id: `{nodeId}` in these paths, `?project=` on every list, `project` in every create body. The project's generated element descriptions are here too, its features and the home of each element, and the reads of who uses what: the map, the references, the connections, the picture and each feature explained.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/descriptions`](#get-v1-descriptions) |  |
| `GET` | [`/v1/descriptions/agreement`](#get-v1-descriptions-agreement) |  |
| `PUT` | [`/v1/descriptions/agreement`](#put-v1-descriptions-agreement) |  |
| `DELETE` | [`/v1/descriptions/agreement`](#delete-v1-descriptions-agreement) |  |
| `POST` | [`/v1/descriptions/confirm`](#post-v1-descriptions-confirm) |  |
| `POST` | [`/v1/descriptions/describe`](#post-v1-descriptions-describe) |  |
| `GET` | [`/v1/descriptions/history`](#get-v1-descriptions-history) |  |
| `GET` | [`/v1/descriptions/owed`](#get-v1-descriptions-owed) |  |
| `GET` | [`/v1/descriptions/story`](#get-v1-descriptions-story) |  |
| `GET` | [`/v1/descriptions/story/contents`](#get-v1-descriptions-story-contents) |  |
| `GET` | [`/v1/descriptions/texts`](#get-v1-descriptions-texts) |  |
| `GET` | [`/v1/features`](#get-v1-features) |  |
| `POST` | [`/v1/features`](#post-v1-features) |  |
| `DELETE` | [`/v1/features/{id}`](#delete-v1-features-id) |  |
| `POST` | [`/v1/features/homes`](#post-v1-features-homes) |  |
| `GET` | [`/v1/features/suggestion`](#get-v1-features-suggestion) |  |
| `POST` | [`/v1/features/suggestion`](#post-v1-features-suggestion) |  |
| `DELETE` | [`/v1/features/suggestion`](#delete-v1-features-suggestion) |  |
| `GET` | [`/v1/making`](#get-v1-making) |  |
| `POST` | [`/v1/making`](#post-v1-making) |  |
| `DELETE` | [`/v1/making`](#delete-v1-making) |  |
| `POST` | [`/v1/making/answers`](#post-v1-making-answers) |  |
| `GET` | [`/v1/making/moments`](#get-v1-making-moments) |  |
| `POST` | [`/v1/making/moments`](#post-v1-making-moments) |  |
| `POST` | [`/v1/making/open`](#post-v1-making-open) |  |
| `GET` | [`/v1/making/sign`](#get-v1-making-sign) |  |
| `POST` | [`/v1/making/try`](#post-v1-making-try) |  |
| `GET` | [`/v1/metadata`](#get-v1-metadata) |  |
| `POST` | [`/v1/metadata`](#post-v1-metadata) |  |
| `DELETE` | [`/v1/metadata/{id}`](#delete-v1-metadata-id) |  |
| `PUT` | [`/v1/nodes/{nodeId}/logo`](#put-v1-nodes-nodeid-logo) |  |
| `DELETE` | [`/v1/nodes/{nodeId}/logo`](#delete-v1-nodes-nodeid-logo) |  |
| `POST` | [`/v1/projects`](#post-v1-projects) |  |
| `GET` | [`/v1/projects/{nodeId}`](#get-v1-projects-nodeid) |  |
| `PATCH` | [`/v1/projects/{nodeId}`](#patch-v1-projects-nodeid) |  |
| `DELETE` | [`/v1/projects/{nodeId}`](#delete-v1-projects-nodeid) |  |
| `PUT` | [`/v1/projects/{nodeId}/address`](#put-v1-projects-nodeid-address) |  |
| `GET` | [`/v1/projects/{nodeId}/connections`](#get-v1-projects-nodeid-connections) |  |
| `GET` | [`/v1/projects/{nodeId}/explained`](#get-v1-projects-nodeid-explained) |  |
| `GET` | [`/v1/projects/{nodeId}/history`](#get-v1-projects-nodeid-history) |  |
| `GET` | [`/v1/projects/{nodeId}/history/{structureVersion}`](#get-v1-projects-nodeid-history-structureversion) |  |
| `GET` | [`/v1/projects/{nodeId}/mail`](#get-v1-projects-nodeid-mail) |  |
| `PUT` | [`/v1/projects/{nodeId}/mail`](#put-v1-projects-nodeid-mail) |  |
| `GET` | [`/v1/projects/{nodeId}/map`](#get-v1-projects-nodeid-map) |  |
| `GET` | [`/v1/projects/{nodeId}/picture`](#get-v1-projects-nodeid-picture) |  |
| `POST` | [`/v1/projects/{nodeId}/purge`](#post-v1-projects-nodeid-purge) |  |
| `GET` | [`/v1/projects/{nodeId}/references`](#get-v1-projects-nodeid-references) |  |
| `POST` | [`/v1/projects/{nodeId}/restore`](#post-v1-projects-nodeid-restore) |  |
| `POST` | [`/v1/projects/{nodeId}/rewind`](#post-v1-projects-nodeid-rewind) |  |
| `GET` | [`/v1/projects/{nodeId}/settings`](#get-v1-projects-nodeid-settings) |  |
| `PATCH` | [`/v1/projects/{nodeId}/settings`](#patch-v1-projects-nodeid-settings) |  |
| `GET` | [`/v1/projects/{nodeId}/work`](#get-v1-projects-nodeid-work) |  |
| `GET` | [`/v1/projects/address-availability`](#get-v1-projects-address-availability) |  |

### `GET /v1/descriptions`

The newest generated description of every element of a project, with the describer's state. Answers 304 to a matching `If-None-Match`. For one element's earlier versions use `GET /v1/descriptions/history`; to ask for a run now, `POST /v1/descriptions/describe`; to switch the describer off, `describerEnabled` on `PATCH /v1/projects/{nodeId}/settings`. An element's own authored `description` is served by the element's route, not here.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project — its id, as `POST /v1/projects` answered it. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `describer` | `object` | yes | The state of the platform's describer for this project: whether it is on, how far the configuration has been described, and how its last run ended. |
| `elements` | `object[]` | yes | The newest description of every described element. |

Each item of `elements`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"project" \| "flow" \| "step" \| "table" \| "endpoint" \| "schedule" \| "trigger" \| "vocabulary" \| "event-type" \| "feature"` | yes | What kind of element. |
| `elementId` | `string` | yes | The element's own id — for the project itself, the project's id (its node id). |
| `elementRef` | `string` | yes | `<kind>:<elementId>` — the key to join on, and what `GET /v1/descriptions/history` takes as `element`. The project's own is `project:<project id>`. |
| `summary` | `string` | yes | One line, for a list row. |
| `description` | `string` | yes | One to three sentences on what the element does and why. |
| `knobs` | `object[]` | yes | The settings that decide its behaviour, with current values. |
| `questions` | `string[]` | yes | What a reader would want to know that the configuration cannot tell — an audit list. |
| `confidence` | `"high" \| "medium" \| "low"` | yes | How sure the description is, given what the platform knew. |
| `derivedAtVersion` | `string` | yes | The structure version the description was written at. |
| `describedAt` | `string` | yes | When it was written (ISO 8601). |

### `GET /v1/descriptions/agreement`

Who pays for the texts Kipory writes about a project, what they cost this month, and about what the ones owed now would cost. Agree with `PUT` on this path, withdraw with `DELETE`. Texts you write yourself (`description` in the project document) never cost anything.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `open` | `boolean` | yes | Whether Kipory can write texts here now. False on an installation that switched them off, and, before anyone agreed, while Kipory's own AI account refuses calls: agreeing is refused then. |
| `paidBy` | `"project" \| "nobody"` | yes | Who pays for the texts Kipory writes now. `nobody`: Kipory writes none until someone agrees. |
| `agreement` | `object \| null` | yes | The agreement in force; null when there is none. |
| `secondLook` | `object` | yes | A second model call that looks over every text of a flow Kipory writes and has the ones with a mistake written again. |
| `spentThisMonth` | `integer \| null` | yes | What the writing charged the project since the month began (UTC); null when it could not be measured. |
| `owed` | `object` | yes | What waits to be written. |

### `PUT /v1/descriptions/agreement`

Agree that the project's payer pays for the texts Kipory writes, up to `monthlyLimit` credits a UTC month, or change that limit, or whether each text gets a second look (`secondLook`). After it, a changed part whose text is missing or outdated is written by itself. Needs ADMIN and a signed-in person: an API key can't agree to a price. Read the expected cost first with `GET` on this path.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id. |
| `monthlyLimit` | `integer` | yes | The most the writing may take in a UTC month, in credits. A call that started before the limit was reached still charges. |
| `secondLook` | `boolean` | no | Whether a second model call looks over every text of a flow Kipory writes, at the project's cost. Left out, it stays as it is; it starts off. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `open` | `boolean` | yes | Whether Kipory can write texts here now. False on an installation that switched them off, and, before anyone agreed, while Kipory's own AI account refuses calls: agreeing is refused then. |
| `paidBy` | `"project" \| "nobody"` | yes | Who pays for the texts Kipory writes now. `nobody`: Kipory writes none until someone agrees. |
| `agreement` | `object \| null` | yes | The agreement in force; null when there is none. |
| `secondLook` | `object` | yes | A second model call that looks over every text of a flow Kipory writes and has the ones with a mistake written again. |
| `spentThisMonth` | `integer \| null` | yes | What the writing charged the project since the month began (UTC); null when it could not be measured. |
| `owed` | `object` | yes | What waits to be written. |

### `DELETE /v1/descriptions/agreement`

Withdraw the agreement to pay for the texts Kipory writes. It writes nothing more at the project's cost; the texts already written stay. Needs ADMIN and a signed-in person. To agree again, `PUT` on this path.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `open` | `boolean` | yes | Whether Kipory can write texts here now. False on an installation that switched them off, and, before anyone agreed, while Kipory's own AI account refuses calls: agreeing is refused then. |
| `paidBy` | `"project" \| "nobody"` | yes | Who pays for the texts Kipory writes now. `nobody`: Kipory writes none until someone agrees. |
| `agreement` | `object \| null` | yes | The agreement in force; null when there is none. |
| `secondLook` | `object` | yes | A second model call that looks over every text of a flow Kipory writes and has the ones with a mistake written again. |
| `spentThisMonth` | `integer \| null` | yes | What the writing charged the project since the month began (UTC); null when it could not be measured. |
| `owed` | `object` | yes | What waits to be written. |
| `id` | `string` | yes | The project's node id. |
| `deleted` | `true` | yes | The agreement is withdrawn. |

### `POST /v1/descriptions/confirm`

Say that outdated texts are still true, without writing them again: each part's own `description` counts as current from the facts you read (`asOf` from `GET /v1/descriptions/owed`, a plan or an apply). One that changed since your read is refused in the answer, the others are confirmed. No configuration change and no charge. To write another text, change `description` in the project document.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id. |
| `texts` | `object[]` | yes | The texts that are still true. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `confirmed` | `string[]` | yes | The `elementRef`s whose text now counts as current. |
| `refused` | `object[]` | yes | The ones left as they were, each with why. |

Each item of `refused`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `elementRef` | `string` | yes | The part. |
| `reason` | `"unknown" \| "no-text" \| "changed"` | yes | `unknown`: the project has no such part. `no-text`: it has no `description` of its own to confirm. `changed`: the part changed after your read; read its facts again. |

### `POST /v1/descriptions/describe`

Ask the platform to describe the project's elements now instead of after its usual delay. Answers 202 whether or not a run started — `enqueued` and `reason` say which. It starts nothing where nobody pays for the texts (`GET /v1/descriptions/agreement`). Read the result with `GET /v1/descriptions` a few minutes later.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project — its id, as `POST /v1/projects` answered it. |

**Response `202`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `enqueued` | `boolean` | yes | Whether this request started a run. False is not an error — see `reason`. |
| `reason` | `"already-queued" \| "switched-off" \| "switched-off-platform" \| "ceiling-reached" \| "no-agreement"` | no | Why nothing started, present only when `enqueued` is false. `already-queued` — a run is already coming; `switched-off` — the project's describer is off; `switched-off-platform` — the platform's describer is off for every project; `ceiling-reached` — the project spent its daily allowance of model calls; `no-agreement` — nobody agreed to pay for the texts (`PUT /v1/descriptions/agreement`). |

### `GET /v1/descriptions/history`

One element's generated descriptions, newest first, one page at a time — walk it with `after` = `nextCursor`. `element` is the `elementRef` `GET /v1/descriptions` lists. For the current description of every element at once, use `GET /v1/descriptions`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project — its id, as `POST /v1/projects` answered it. |
| `element` | `string` | yes | The element's reference, `<kind>:<elementId>` — as `elementRef` reads on `GET /v1/descriptions`. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |
| `limit` | `integer` | no | Descriptions per page, 1–100; default 20. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `elementRef` | `string` | yes | The element asked about, `<kind>:<elementId>`. |
| `versions` | `object[]` | yes | One page of the element's stored descriptions, newest first. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |
| `paging` | `null` | yes | Always null: the history is walked by its cursors, with no page count. |

Each item of `versions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"project" \| "flow" \| "step" \| "table" \| "endpoint" \| "schedule" \| "trigger" \| "vocabulary" \| "event-type" \| "feature"` | yes | What kind of element. |
| `elementId` | `string` | yes | The element's own id — for the project itself, the project's id (its node id). |
| `elementRef` | `string` | yes | `<kind>:<elementId>` — the key to join on, and what `GET /v1/descriptions/history` takes as `element`. The project's own is `project:<project id>`. |
| `summary` | `string` | yes | One line, for a list row. |
| `description` | `string` | yes | One to three sentences on what the element does and why. |
| `knobs` | `object[]` | yes | The settings that decide its behaviour, with current values. |
| `questions` | `string[]` | yes | What a reader would want to know that the configuration cannot tell — an audit list. |
| `confidence` | `"high" \| "medium" \| "low"` | yes | How sure the description is, given what the platform knew. |
| `derivedAtVersion` | `string` | yes | The structure version the description was written at. |
| `describedAt` | `string` | yes | When it was written (ISO 8601). |

### `GET /v1/descriptions/owed`

The texts a project owes: each part nobody described, or that changed after its text, with its facts and where the text goes in the project document. A step or a refusal is listed only when it carries a text of its author's and changed since: Kipory writes the others. Costs nothing. Write them with your next `POST /v1/projects/{nodeId}/document`; a text that is still true is confirmed with `POST /v1/descriptions/confirm`. A plan and an apply list the ones of the parts they change under `texts`. Walk the pages with `after` = `nextCursor`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |
| `limit` | `integer` | no | Texts a page. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `owed` | `object[]` | yes | This page of them, parts of one flow together. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |
| `paging` | `object` | yes | Which page this is, and how many are owed in all. |

Each item of `owed`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"project" \| "flow" \| "step" \| "table" \| "endpoint" \| "schedule" \| "trigger" \| "vocabulary" \| "event-type" \| "feature"` | yes | What kind of element. |
| `elementRef` | `string` | yes | `<kind>:<id>`, as in `GET /v1/descriptions`. A step's id is `<flow id>:<step key>`. |
| `name` | `string` | yes | What the part is called. |
| `refusal` | `boolean` | yes | A `fail` step whose message reaches the caller: its text says when the flow refuses. |
| `path` | `string \| null` | yes | Where its text goes in the project document, e.g. `flows.borrow.steps.save.description`. Null for a feature: set its `line` with `POST /v1/features`. |
| `reason` | `"missing" \| "outdated"` | yes | `missing`: nobody described the part. `outdated`: the part changed after its text; send a new one, or confirm it if it is still true. |
| `current` | `object \| null` | yes | The text as it stands; null when there is none. |
| `facts` | `string` | yes | What the configuration says of the part, with the conditions it runs under: what a true text is written from. Long ones are cut. |
| `asOf` | `string` | yes | A mark of these facts, to confirm the text against. |

### `GET /v1/descriptions/story`

What the whole project does, told as one text in chapters: each sentence with the parts of the project it rests on, and whether one of them changed since. Kipory writes it from the parts' own texts (`GET /v1/descriptions/texts`) and afterwards writes again only the sentences a change made untrue, where somebody agreed to the price (`GET /v1/descriptions/agreement`). Empty for a project without features.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `possible` | `boolean` | yes | Whether the project has features: a story is told feature by feature, so without one Kipory writes none. |
| `writtenAt` | `string \| null` | yes | When anything of it was last written; null while there is none. |
| `waiting` | `boolean` | yes | Whether something of it is to be written or checked again. Kipory does it by itself where somebody agreed to the price (`GET /v1/descriptions/agreement`). |
| `opening` | `object[]` | yes | The whole story in about three sentences; empty until written. |
| `chapters` | `object[]` | yes | The chapters that are written, in reading order. |
| `parts` | `object[]` | yes | Every part some sentence rests on. |

Each item of `opening`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The sentence's id; it keeps it when it is reworded. |
| `text` | `string` | yes | The sentence, in English. |
| `outdated` | `boolean` | yes | Something it rests on changed after it was written, so it may no longer be true. It is checked, and put right if need be, on Kipory's next run. |
| `restsOn` | `string[]` | yes | The ids of the chapters' sentences it sums up. |

Each item of `chapters`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Kept while the chapter is. |
| `title` | `string` | yes | What happens in it, in a few words. |
| `featureIds` | `string[]` | yes | The features it tells. |
| `sentences` | `object[]` | yes | In reading order, paragraph by paragraph. |

Each item of `parts`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ref` | `string` | yes | `<kind>:<id>`, as in `GET /v1/descriptions`. A refusal is its step, `step:<flow id>:<step key>`. |
| `kind` | `"flow" \| "refusal" \| "job" \| "data"` | yes | `job`: a schedule or a trigger, which starts a flow by itself. `data`: a table or a vocabulary. |
| `name` | `string` | yes | What it is called; a refusal and a job by their flow. |
| `featureId` | `string` | yes | The feature it lives in. |
| `flowId` | `string \| null` | yes | The flow it is or belongs to; null for data. |
| `text` | `string \| null` | yes | Its own text, as it is now. |
| `message` | `string \| null` | yes | A refusal's own words, as its caller gets them; null when they are made as the flow runs. |
| `paused` | `boolean` | yes | It does not run now: switched off or paused. |

### `GET /v1/descriptions/story/contents`

The story's opening, its chapter titles and its length, without the parts it rests on: what a menu or a first page shows. For the sentences use `GET /v1/descriptions/story`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `opening` | `string[]` | yes | The whole story in about three sentences; empty until written. |
| `chapters` | `object[]` | yes | The chapters that are written, in order. |
| `words` | `integer` | yes | How many words the whole story has. |

Each item of `chapters`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The chapter's id in `GET /v1/descriptions/story`. |
| `title` | `string` | yes | What happens in it, in a few words. |

### `GET /v1/descriptions/texts`

What every part of a project does, in plain words: one text for each, whoever wrote it, saying whose it is and whether the part changed since. Answers 304 to a matching `If-None-Match`. A part's own `description` in the project document comes before the one Kipory writes. For the texts that are missing or outdated, with what to write them from, read `GET /v1/descriptions/owed`; for Kipory's own texts alone and the describer's state, `GET /v1/descriptions`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `structureVersion` | `string` | yes | The configuration version the texts were read against. |
| `texts` | `object[]` | yes | Every part of the project that has a text or should have one. |

Each item of `texts`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"project" \| "flow" \| "step" \| "table" \| "endpoint" \| "schedule" \| "trigger" \| "vocabulary" \| "event-type" \| "feature"` | yes | What kind of element. |
| `elementRef` | `string` | yes | `<kind>:<id>`, as in `GET /v1/descriptions`. A step's id is `<flow id>:<step key>`. |
| `name` | `string` | yes | What the part is called. |
| `refusal` | `boolean` | yes | A `fail` step whose message reaches the caller: its text says when the flow refuses. |
| `text` | `object \| null` | yes | The one text the part shows; null when it has none. |
| `owed` | `"missing" \| "outdated" \| null` | yes | Why a text is owed for the part; null when none is. `GET /v1/descriptions/owed` lists them with their facts. |
| `couldNotBeWritten` | `boolean` | yes | Kipory was refused a usable text twice. It asks again when the part changes; a `description` of your own settles it. |
| `questions` | `string[]` | yes | What Kipory could not tell from the configuration when it wrote the text. Answer by writing the part's own `description`. |
| `message` | `string \| null` | yes | A refusal's own words, as its caller gets them. Null when they are made as the flow runs, and for a part that is no refusal. |
| `passesOn` | `string[]` | yes | For a step that calls another flow: the refusals of that flow, and of those it calls, that stop this one too. Their `elementRef`s. |

### `GET /v1/features`

Read a project's features (`?project=<nodeId>`): the parts of the product its builder named, in order, each with the `version` a later change takes, plus the `limits` a write is held to. Answered whole, not paged. Send `If-None-Match` with the last `ETag` to get 304 when nothing changed. This lists the features only: to see which element lives in which, with each element's tags and description, read `GET /v1/projects/{nodeId}/picture`. Features are not configuration: no flow reads them, and Kipory makes none.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose features to read. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `features` | `object[]` | yes | Every feature of the project, in order, not paged. |
| `limits` | `object` | yes | The limits a write is held to. |

Each item of `features`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Feature id: the address for a delete. |
| `key` | `string` | yes | The feature's key, unique in the project: how a write names it. |
| `name` | `string` | yes | Its name, as people read it. |
| `line` | `string` | yes | One line about what it is for. |
| `icon` | `"activity" \| "bell" \| "book-open" \| "bot" \| "briefcase" \| "calendar" \| "camera" \| "chart-column" \| "clock" \| "cloud" \| "credit-card" \| "file-text" \| "flag" \| "folder" \| "gift" \| "globe" \| "graduation-cap" \| "heart" \| "house" \| "image" \| "inbox" \| "languages" \| "layout-dashboard" \| "link" \| "lock" \| "mail" \| "map-pin" \| "megaphone" \| "message-square" \| "music" \| "newspaper" \| "package" \| "receipt" \| "rss" \| "scale" \| "scan-search" \| "search" \| "shield" \| "shopping-cart" \| "sparkles" \| "star" \| "store" \| "tag" \| "target" \| "trophy" \| "truck" \| "user" \| "user-search" \| "users" \| "video" \| "waypoints" \| "wheat" \| "wrench" \| "zap" \| null` | yes | The icon it wears, by name; null when none was chosen, and it wears the default feature icon. |
| `position` | `integer` | yes | Its place in every list, lowest first. |
| `madeBy` | `"person" \| "agent" \| "import"` | yes | Who made it: a signed-in person, an API key (an agent), or an import of a map made elsewhere. |
| `lookedAt` | `string \| null` | yes | When a person last made, kept or changed it; null when no person has looked since it was made or last changed by a key. |
| `version` | `integer` | yes | Optimistic-lock version; pass it back to change the feature. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

### `POST /v1/features`

Make one feature, or change one — an upsert by `(project, key)`. Leave `version` out to make it, and `key` too to have Kipory make one from the name; to change its name, line, icon or place send the `version` you read (a stale or missing one is 409 `VERSION_CONFLICT`, whose `details.current` is the feature as stored). A feature is a part of the product a person can name, with one line saying what belongs in it; Kipory reads that line when it places a new element. Not a configuration change: it moves no structure version. With `validateOnly: true` it answers whether the write would be refused, writing nothing. To make features and place elements in them in one call, use `POST /v1/features/homes`; to remove one, `DELETE /v1/features/{id}`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | no | The feature's key: a lowercase letter, then lowercase letters, digits or `-`, 40 characters at most. A key the project does not have makes a feature; one it has changes that feature. Left out, a new feature is made with a key Kipory makes from its name. |
| `name` | `string` | yes | Its name: one line, 1 to 60 characters. |
| `line` | `string` | yes | One line about what it is for, 1 to 200 characters. Kipory reads it when it places a new element, so say what belongs here. |
| `icon` | `"activity" \| "bell" \| "book-open" \| "bot" \| "briefcase" \| "calendar" \| "camera" \| "chart-column" \| "clock" \| "cloud" \| "credit-card" \| "file-text" \| "flag" \| "folder" \| "gift" \| "globe" \| "graduation-cap" \| "heart" \| "house" \| "image" \| "inbox" \| "languages" \| "layout-dashboard" \| "link" \| "lock" \| "mail" \| "map-pin" \| "megaphone" \| "message-square" \| "music" \| "newspaper" \| "package" \| "receipt" \| "rss" \| "scale" \| "scan-search" \| "search" \| "shield" \| "shopping-cart" \| "sparkles" \| "star" \| "store" \| "tag" \| "target" \| "trophy" \| "truck" \| "user" \| "user-search" \| "users" \| "video" \| "waypoints" \| "wheat" \| "wrench" \| "zap" \| null` | no | The icon it wears, one of: activity, bell, book-open, bot, briefcase, calendar, camera, chart-column, clock, cloud, credit-card, file-text, flag, folder, gift, globe, graduation-cap, heart, house, image, inbox, languages, layout-dashboard, link, lock, mail, map-pin, megaphone, message-square, music, newspaper, package, receipt, rss, scale, scan-search, search, shield, shopping-cart, sparkles, star, store, tag, target, trophy, truck, user, user-search, users, video, waypoints, wheat, wrench, zap. Left out, a new feature has none and a changed one keeps its own; null removes it. |
| `position` | `integer` | no | Its place in every list, 0 to 1,000,000, lowest first. Left out, a new feature goes last and a changed one stays where it is. |
| `version` | `integer` | no | The version you last read. Required when the key already exists: a stale value is refused with 409 `VERSION_CONFLICT`, whose `details.current` is the feature as stored. Leave it out to make the feature. |
| `validateOnly` | `boolean` | no | Check this write against the feature as stored and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve, a `version` the feature has moved past — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `feature`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `feature` | `object` | yes | The feature as stored. |

Shape 2, with `ok`, `diagnostics`, `complete`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |

Each item of `diagnostics`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `string` | yes | Stable identifier for the rule that produced this finding. Branch on it rather than on the message. Treat an unrecognised code as a generic finding of its stated severity, not as an error. |
| `severity` | `"error" \| "warning" \| "info"` | yes | `error` means this body will not save as it stands; `warning` is advisory and blocks nothing (`fails` says when it is certain to fail at run); `info` is a note that blocks nothing and says nothing is wrong: how the platform will run what was written, something it left alone or could not check, or a shorter way to write it. GATE ON THIS, never on `code`. |
| `fails` | `"stated" \| "state" \| "held"` | no | Present only on a `warning` that is certain: what it reports fails, is refused or does nothing when it runs. It still blocks nothing here. Its value says where the cause lives: `stated` — in the document or the step itself, so a project-document plan that introduces it is refused; `state` — in the project's setup outside the document (a secret, a sender address, a sign-in app), which never refuses a plan; `held` — a value saved before the check existed. |
| `stored` | `true` | no | Present when the finding is on a step saved before and left unchanged by this write. A rule that would refuse a new or edited step reports it on such a step as a `warning`, under the same `code`, so an old step keeps saving; edit the step and the rule applies in full. |
| `accepted` | `object` | no | Present when the step's `accept` names this finding's code: a warning the author looked at and accepted, answered as a note (`severity: info`). Remove the entry from the step's `accept` to see it as a warning again. |
| `message` | `string` | yes | What is wrong, in one line, safe to show a person. Wording may change — do not parse it. |
| `field` | `string` | no | Dot path to the offending field of the body that was validated, e.g. `producer` or `declaration.produces[2].source`. Absent when the finding is about the body as a whole rather than one field. ⚠️ ABSENT MEANS NOT ADDRESSABLE, never `the first field`. |
| `details` | `object` | no | The facts this finding's message states, as fields, for a client that says them in its own words: the members depend on `code`, and each code that carries them lists them. Read it only after matching the code. Absent when the code carries none. |

### `DELETE /v1/features/{id}`

Remove one feature, by the `id` `GET /v1/features` lists. Needs ADMIN on the project, as every delete does. A feature that is the home of elements is refused with 409 `FEATURE_HAS_MEMBERS` unless you say where they go: `?moveTo=<feature id>` moves them into another feature, `?release=true` leaves them with no home; Kipory places them again in its next pass when placing is on and the project has another feature. What is said of the feature itself goes for good: every related link that names it, the description Kipory wrote about it with its history, and its name, line and icon. The elements themselves are not touched. Takes no `version`. With `?validateOnly=true` it answers the verdict, removing nothing. To change a feature instead, `POST /v1/features` with its `version`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The feature's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `moveTo` | `string` | no | The id of the feature its home members move to. Not with `release`. |
| `release` | `"true" \| "false"` | no | `true`: its home members are left with no home. Kipory places them again in its next pass, when placing is on and the project has another feature. Not with `moveTo`. |
| `validateOnly` | `"true" \| "false"` | no | Check this removal and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE DELETE, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT THIS DELETE rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `deleted`, `id`, `moved`, `released`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |
| `moved` | `integer` | yes | How many home members moved to the `moveTo` feature. |
| `released` | `integer` | yes | How many home members were left with no home. |

Shape 2, with `ok`, `diagnostics`, `complete`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |

Each item of `diagnostics`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `string` | yes | Stable identifier for the rule that produced this finding. Branch on it rather than on the message. Treat an unrecognised code as a generic finding of its stated severity, not as an error. |
| `severity` | `"error" \| "warning" \| "info"` | yes | `error` means this body will not save as it stands; `warning` is advisory and blocks nothing (`fails` says when it is certain to fail at run); `info` is a note that blocks nothing and says nothing is wrong: how the platform will run what was written, something it left alone or could not check, or a shorter way to write it. GATE ON THIS, never on `code`. |
| `fails` | `"stated" \| "state" \| "held"` | no | Present only on a `warning` that is certain: what it reports fails, is refused or does nothing when it runs. It still blocks nothing here. Its value says where the cause lives: `stated` — in the document or the step itself, so a project-document plan that introduces it is refused; `state` — in the project's setup outside the document (a secret, a sender address, a sign-in app), which never refuses a plan; `held` — a value saved before the check existed. |
| `stored` | `true` | no | Present when the finding is on a step saved before and left unchanged by this write. A rule that would refuse a new or edited step reports it on such a step as a `warning`, under the same `code`, so an old step keeps saving; edit the step and the rule applies in full. |
| `accepted` | `object` | no | Present when the step's `accept` names this finding's code: a warning the author looked at and accepted, answered as a note (`severity: info`). Remove the entry from the step's `accept` to see it as a warning again. |
| `message` | `string` | yes | What is wrong, in one line, safe to show a person. Wording may change — do not parse it. |
| `field` | `string` | no | Dot path to the offending field of the body that was validated, e.g. `producer` or `declaration.produces[2].source`. Absent when the finding is about the body as a whole rather than one field. ⚠️ ABSENT MEANS NOT ADDRESSABLE, never `the first field`. |
| `details` | `object` | no | The facts this finding's message states, as fields, for a client that says them in its own words: the members depend on `code`, and each code that carries them lists them. Read it only after matching the code. Absent when the code carries none. |

### `POST /v1/features/homes`

State where elements live, many in one call, all or nothing. `set` gives an element its home (the one feature it is there for) or, with `role: also`, a feature it also serves; `clear` removes one; `features` makes new features first, so a change that adds a new capability names its feature and places its elements in one call. Name an element by its reference (`flow:<id>`) or by `{kind, key}` as the project document names it. Only a flow, a table, a vocabulary and an event type take a home: an endpoint, a schedule and a trigger live where the flow they run lives, a step with its flow, and a home stated for one is 422 `HOME_FOLLOWS`, whose `details.follows` names the flow to place instead. A second home replaces the first, except that a write by an API key or an import leaves a home a person chose where it is and lists it under `kept`; clearing it in the same call moves it anyway. With `from` on an entry, the home is set only while the element still lives there: one that moved since is 409 `VERSION_CONFLICT`. A cleared home stays empty: Kipory does not place that element until someone gives it a home. Who set each is recorded from the caller: a signed-in person, or an API key as an agent; `import: true` records a map copied from elsewhere. Not a configuration change. With `validateOnly: true` it answers whether the write would be refused, writing nothing. Read the result in `GET /v1/projects/{nodeId}/picture`; change one feature's name, line or icon with `POST /v1/features`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the owning project. |
| `features` | `object[]` | no | Features to make in this call, so that `set` can place elements in them at once. One whose key the project already has, with the same name, line and icon, is left as it is; with another it is refused: change a feature with `POST /v1/features`. |
| `firstSet` | `true` | no | Send `true` when these are the project's first features, such as a suggestion being confirmed: a project that has a feature by now refuses the whole call with 409 `CONFLICT`. |
| `set` | `object[]` | no | The homes and related features to state. |
| `clear` | `object[]` | no | The homes and related features to remove. |
| `import` | `boolean` | no | True when this write copies a map made elsewhere: what it makes and sets is recorded as an import, not as the caller's own judgment. |
| `validateOnly` | `boolean` | no | Check this write against the features and homes as stored and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve, an element the project does not have — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `features`, `set`, `cleared`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `features` | `object[]` | yes | The features this call made. |
| `set` | `object[]` | yes | Each home and related feature as stored, in the call's order, without the ones in `kept`. |
| `kept` | `object[]` | yes | Homes a person set or looked at that this call, made with an API key or as an import, left where they were. To move one anyway, clear its home in the same call. |
| `cleared` | `integer` | yes | How many homes and related features this call removed. |

Each item of `features`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Feature id: the address for a delete. |
| `key` | `string` | yes | The feature's key, unique in the project: how a write names it. |
| `name` | `string` | yes | Its name, as people read it. |
| `line` | `string` | yes | One line about what it is for. |
| `icon` | `"activity" \| "bell" \| "book-open" \| "bot" \| "briefcase" \| "calendar" \| "camera" \| "chart-column" \| "clock" \| "cloud" \| "credit-card" \| "file-text" \| "flag" \| "folder" \| "gift" \| "globe" \| "graduation-cap" \| "heart" \| "house" \| "image" \| "inbox" \| "languages" \| "layout-dashboard" \| "link" \| "lock" \| "mail" \| "map-pin" \| "megaphone" \| "message-square" \| "music" \| "newspaper" \| "package" \| "receipt" \| "rss" \| "scale" \| "scan-search" \| "search" \| "shield" \| "shopping-cart" \| "sparkles" \| "star" \| "store" \| "tag" \| "target" \| "trophy" \| "truck" \| "user" \| "user-search" \| "users" \| "video" \| "waypoints" \| "wheat" \| "wrench" \| "zap" \| null` | yes | The icon it wears, by name; null when none was chosen, and it wears the default feature icon. |
| `position` | `integer` | yes | Its place in every list, lowest first. |
| `madeBy` | `"person" \| "agent" \| "import"` | yes | Who made it: a signed-in person, an API key (an agent), or an import of a map made elsewhere. |
| `lookedAt` | `string \| null` | yes | When a person last made, kept or changed it; null when no person has looked since it was made or last changed by a key. |
| `version` | `integer` | yes | Optimistic-lock version; pass it back to change the feature. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

Each item of `set`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `element` | `string` | yes | The element, as `<kind>:<id>`: the reference `GET /v1/projects/{nodeId}/picture` answers as `ref`. |
| `feature` | `string` | yes | The feature's key. |
| `role` | `"home" \| "also"` | yes | `home`: the one feature the element is there for. `also`: a feature it also serves, added by hand. |
| `setBy` | `"agent" \| "ai" \| "person" \| "import"` | yes | Who set it: a signed-in person, an API key (an agent), an import, or `ai` when Kipory placed it. |
| `lookedAt` | `string \| null` | yes | When a person last set or kept it; null when no person has looked since. |

Each item of `kept`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `element` | `string` | yes | The element, as `<kind>:<id>`: the reference `GET /v1/projects/{nodeId}/picture` answers as `ref`. |
| `feature` | `string` | yes | The feature's key. |
| `role` | `"home" \| "also"` | yes | `home`: the one feature the element is there for. `also`: a feature it also serves, added by hand. |
| `setBy` | `"agent" \| "ai" \| "person" \| "import"` | yes | Who set it: a signed-in person, an API key (an agent), an import, or `ai` when Kipory placed it. |
| `lookedAt` | `string \| null` | yes | When a person last set or kept it; null when no person has looked since. |

Shape 2, with `ok`, `diagnostics`, `complete`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |
| `kept` | `object[]` | yes | Homes a person set or looked at that the write would leave where they are; empty when it is refused. |

Each item of `diagnostics`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `string` | yes | Stable identifier for the rule that produced this finding. Branch on it rather than on the message. Treat an unrecognised code as a generic finding of its stated severity, not as an error. |
| `severity` | `"error" \| "warning" \| "info"` | yes | `error` means this body will not save as it stands; `warning` is advisory and blocks nothing (`fails` says when it is certain to fail at run); `info` is a note that blocks nothing and says nothing is wrong: how the platform will run what was written, something it left alone or could not check, or a shorter way to write it. GATE ON THIS, never on `code`. |
| `fails` | `"stated" \| "state" \| "held"` | no | Present only on a `warning` that is certain: what it reports fails, is refused or does nothing when it runs. It still blocks nothing here. Its value says where the cause lives: `stated` — in the document or the step itself, so a project-document plan that introduces it is refused; `state` — in the project's setup outside the document (a secret, a sender address, a sign-in app), which never refuses a plan; `held` — a value saved before the check existed. |
| `stored` | `true` | no | Present when the finding is on a step saved before and left unchanged by this write. A rule that would refuse a new or edited step reports it on such a step as a `warning`, under the same `code`, so an old step keeps saving; edit the step and the rule applies in full. |
| `accepted` | `object` | no | Present when the step's `accept` names this finding's code: a warning the author looked at and accepted, answered as a note (`severity: info`). Remove the entry from the step's `accept` to see it as a warning again. |
| `message` | `string` | yes | What is wrong, in one line, safe to show a person. Wording may change — do not parse it. |
| `field` | `string` | no | Dot path to the offending field of the body that was validated, e.g. `producer` or `declaration.produces[2].source`. Absent when the finding is about the body as a whole rather than one field. ⚠️ ABSENT MEANS NOT ADDRESSABLE, never `the first field`. |
| `details` | `object` | no | The facts this finding's message states, as fields, for a client that says them in its own words: the members depend on `code`, and each code that carries them lists them. Read it only after matching the code. Absent when the code carries none. |

Each item of `kept`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `element` | `string` | yes | The element, as `<kind>:<id>`: the reference `GET /v1/projects/{nodeId}/picture` answers as `ref`. |
| `feature` | `string` | yes | The feature's key. |
| `role` | `"home" \| "also"` | yes | `home`: the one feature the element is there for. `also`: a feature it also serves, added by hand. |
| `setBy` | `"agent" \| "ai" \| "person" \| "import"` | yes | Who set it: a signed-in person, an API key (an agent), an import, or `ai` when Kipory placed it. |
| `lookedAt` | `string \| null` | yes | When a person last set or kept it; null when no person has looked since. |

### `GET /v1/features/suggestion`

Read the first set of features Kipory suggests for a project that has none, or what asking for one would sort and cost. A suggestion is no feature: no other read shows it, and nothing is saved until someone confirms it with `POST /v1/features/homes` and `firstSet: true`. Ask for one with `POST` on this path, discard it with `DELETE`. An agent that can name the features itself needs none of this and pays nothing.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `state` | `"none" \| "working" \| "ready" \| "failed"` | yes | `none`: nobody asked, or it was discarded or confirmed. `working`: Kipory is sorting the parts, about a minute. `ready`: `features` and `homes` wait to be confirmed. `failed`: the last ask came to nothing; `failure` says why. |
| `askedAt` | `string \| null` | yes | When a person asked; null in `none`. |
| `failure` | `string \| null` | yes | Why the last ask came to nothing; null otherwise. |
| `offer` | `object \| null` | yes | What asking would sort and cost, or why nobody can ask; null while one is `working` or `ready`. |
| `features` | `object[]` | yes | The suggested features, in order; empty unless `ready`. |
| `limits` | `object` | yes | What a name or a line changed before confirming is held to. |
| `homes` | `object[]` | yes | The suggested home of each part the project still has; one that is not listed is in no feature. |

Each item of `features`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The key the feature takes when it is confirmed. |
| `name` | `string` | yes | Its suggested name. |
| `line` | `string` | yes | One line about what belongs in it. |

Each item of `homes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `element` | `string` | yes | The part, as `<kind>:<id>`: the reference `GET /v1/projects/{nodeId}/picture` answers as `ref`. |
| `feature` | `string` | yes | The key of its suggested feature. |

### `POST /v1/features/suggestion`

Have Kipory suggest a first set of features for a project that has none; the project's payer is charged for the one or two model calls it takes. Read the price first with `GET` on this path, and read the result there, about a minute later. Asking again while one is in the making, or waits to be confirmed, starts nothing and charges nothing. Needs ADMIN and a signed-in person: an API key can't spend here. 409 `CONFLICT` says why none can be asked for.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `enqueued` | `boolean` | yes | True when this call started one; false when one was already in the making or waits to be confirmed, and nothing more is charged. |

### `DELETE /v1/features/suggestion`

Discard the suggested features, or give up the suggestion in the making. No feature is touched, and what the suggestion cost is not given back. Discarding when there is none is no error.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |

### `GET /v1/making`

Read where a project's first product stands, made by Kipory from a person's words: the questions that wait for answers, whether it is ready, or what asking for one would cost. Ask with `POST` on this path. Once `state` is `ready`, read what each person sees with `GET /v1/making/moments`. An agent that builds the product itself needs none of this and pays nothing.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `state` | `"none" \| "asking" \| "questions" \| "making" \| "ready" \| "failed"` | yes | `none`: nobody asked. `asking`: Kipory reads the words, under a minute. `questions`: `questions` wait for answers. `making`: Kipory makes the product and tries it, a few minutes. `ready`: it stands in the project, closed to everybody. `failed`: the last ask came to nothing; `failure` says why. |
| `askedAt` | `string \| null` | yes | When the open step was asked for; null in `none`. |
| `failure` | `string \| null` | yes | Why the last ask came to nothing; null otherwise. |
| `offer` | `object \| null` | yes | What asking would cost, in `none` and `failed`; null otherwise. |
| `words` | `string \| null` | yes | What the person said they need. |
| `knows` | `string[]` | yes | What Kipory understood so far, one short sentence each. |
| `questions` | `object[]` | yes | At most three questions Kipory needs answered first. |
| `answers` | `string[]` | yes | What the person answered, in the order of `questions`; empty before that. |
| `title` | `string \| null` | yes | What people do with the product; null until it is ready. |
| `says` | `string \| null` | yes | What it does and doesn't do, for the person who asked. |

Each item of `questions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ask` | `string` | yes | The question. |
| `choices` | `string[]` | yes | Answers to choose from, the likeliest first. |

### `POST /v1/making`

Tell Kipory in your own words what a project should do. Kipory answers with at most three questions, under a minute later, in `GET` on this path; answer them with `POST /v1/making/answers`. Only a project that holds no flow and no table takes a wish. The project's payer is charged for the model calls. Needs ADMIN and a signed-in person. 409 `CONFLICT` says why none can be made.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `words` | `string` | yes | What the person needs, in their own words and language. |
| `timeZone` | `string` | yes | The person's IANA time zone, such as `Europe/Berlin`: a time they name is a time there. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `enqueued` | `boolean` | yes | Whether this call started the work; false when it was already under way, which costs nothing more. |

### `DELETE /v1/making`

Give up a wish, its questions, or the making under way. What Kipory already made stays in the project as ordinary flows and tables, without its examples. What it cost is not given back. Giving up when there is none is no error.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Node id of the project. |

### `POST /v1/making/answers`

Answer the questions Kipory asked about a wish; it then makes the product, a few minutes, and tries it without sending any email. What it makes stands in the project closed to everybody: `POST /v1/making/open` gives it to people. After a `failed` making, the same call tries again. The project's payer is charged for the model calls and for what the tries call. Needs ADMIN and a signed-in person.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `answers` | `string[]` | yes | One answer to each of `questions`, in order; an empty one leaves that to Kipory. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `enqueued` | `boolean` | yes | Whether this call started the work; false when it was already under way, which costs nothing more. |

### `GET /v1/making/moments`

Read a product Kipory made as what each person sees, in order: the page, the emails, the answers and the refusals of each flow, on the uses Kipory tried it with. Told from the flows as they are now, so a changed text shows. Nothing runs. 409 `CONFLICT` for a project without such a product. To see how unsaved steps would read, use `POST` on this path.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flows` | `object[]` | yes | The product's flows. |
| `page` | `string` | yes | Web address of the product's pages. |
| `open` | `boolean` | yes | Whether people can use the product: one of its pages answers them, or, without a page, one of its schedules or triggers runs. |
| `closed` | `integer` | yes | How many pages, schedules and triggers wait to be opened. |

Each item of `flows`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flowId` | `string` | yes | The flow's id. |
| `key` | `string` | yes | The flow's key. |
| `version` | `integer` | yes | The flow's version it was told from. |
| `title` | `string` | yes | What people do with it. |
| `how` | `"people" \| "you" \| "itself"` | yes | `people`: others use it on a page. `you`: its owner runs it. `itself`: a schedule or an event starts it. |
| `at` | `string \| null` | yes | The schedule's cron line and time zone; null without one. |
| `open` | `boolean` | yes | Whether people can use it, or it runs by itself, now. |
| `kept` | `object[]` | yes | What it keeps in the project's tables. |
| `moments` | `object[]` | yes | What happens, in order; refusals last. |

### `POST /v1/making/moments`

Read one flow's moments with steps nobody saved yet, on the same uses `GET` on this path tells. Nothing is saved, run or charged. Needs EDITOR, as saving does. Get steps from words with `POST /v1/flows/{id}/steps/propose`, and save them with `PUT /v1/flows/{id}/steps`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `flowId` | `string` | yes | Id of the flow the steps are for. |
| `steps` | `object[]` | yes | The whole steps as they would be saved. Nothing is saved or run. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flowId` | `string` | yes | The flow's id. |
| `key` | `string` | yes | The flow's key. |
| `version` | `integer` | yes | The flow's version it was told from. |
| `title` | `string` | yes | What people do with it. |
| `how` | `"people" \| "you" \| "itself"` | yes | `people`: others use it on a page. `you`: its owner runs it. `itself`: a schedule or an event starts it. |
| `at` | `string \| null` | yes | The schedule's cron line and time zone; null without one. |
| `open` | `boolean` | yes | Whether people can use it, or it runs by itself, now. |
| `kept` | `object[]` | yes | What it keeps in the project's tables. |
| `moments` | `object[]` | yes | What happens, in order; refusals last. |

Each item of `kept`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `tableKey` | `string` | yes | The table's key. |
| `name` | `string` | yes | Its name for people. |
| `fields` | `string[]` | yes | What of each is kept. |
| `keys` | `string[]` | yes | The keys of the same fields, in the same order. |

Each item of `moments`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Stable while its step keeps its key: the flow and the step. |
| `stepKey` | `string \| null` | yes | Key of the step that makes it; null for the page itself. |
| `kind` | `"page" \| "reads" \| "email" \| "answer" \| "refusal"` | yes | `page`: the form somebody fills in. `reads`: an AI step judges or writes, nobody sees it. `email`: an email goes out. `answer`: what the page says in the ordinary case. `refusal`: what it says when it can't. |
| `who` | `string` | yes | Who it happens to: `Ada, a student`, `You`, or `Kipory`. |
| `toYou` | `boolean` | yes | Whether it reaches the product's owner. |
| `when` | `string` | yes | When it happens, in a few words; may be empty. |
| `fields` | `object[]` | yes | A page's boxes, or what an AI step found; else empty. |
| `subject` | `string \| null` | yes | An email's subject. |
| `to` | `string \| null` | yes | An email's address in the example. |
| `text` | `string \| null` | yes | What is read there: an email's text, an answer, a refusal. Null when no example shows it. |

### `POST /v1/making/open`

Give a product Kipory made to people, or stop it. `open: true` lets anybody use its pages without signing in and starts its schedules and triggers; `open: false` closes both again and deletes nothing. It changes only the endpoints, schedules and triggers the product was made with. Needs ADMIN and a signed-in person: whoever opens it lets others spend the project's credits.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `open` | `boolean` | yes | True gives the product to people: its pages answer anybody and its schedules run. False stops both; nothing is deleted. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `open` | `boolean` | yes | Whether people can use it now. |
| `page` | `string` | yes | Web address of the product's pages. |

### `GET /v1/making/sign`

Read the web address of a project's pages as a QR code, to print on a sign. The code leads to the same address as `page` in `GET /v1/making/moments`, whether or not the product was given to people yet.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `page` | `string` | yes | Web address the code leads to. |
| `svg` | `string` | yes | The address as a QR code, for a sign: one SVG picture. |

### `POST /v1/making/try`

Use a product Kipory made once, as somebody who fills in its page would, and read what they and its owner would get. No record is kept unless `keep` is true, and no email is sent; the project's payer is charged for what the use calls. Needs EDITOR and a signed-in person.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `flowId` | `string` | yes | Id of the flow to use. |
| `inputs` | `object` | yes | What a person would fill in, by the names in the page's `fields`. |
| `keep` | `boolean` | no | True keeps the records of this use: the owner's own real use. Only for a flow whose `how` is `you` and that sends no email; any other answers 409. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `failed` | `string[]` | yes | What went wrong, a sentence each; empty when nothing did. |
| `taken` | `boolean` | yes | Whether a record with the same key was there already, so this use added none. |
| `moments` | `object[]` | yes | What this one use came to, in order, without the page itself. |

Each item of `moments`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Stable while its step keeps its key: the flow and the step. |
| `stepKey` | `string \| null` | yes | Key of the step that makes it; null for the page itself. |
| `kind` | `"page" \| "reads" \| "email" \| "answer" \| "refusal"` | yes | `page`: the form somebody fills in. `reads`: an AI step judges or writes, nobody sees it. `email`: an email goes out. `answer`: what the page says in the ordinary case. `refusal`: what it says when it can't. |
| `who` | `string` | yes | Who it happens to: `Ada, a student`, `You`, or `Kipory`. |
| `toYou` | `boolean` | yes | Whether it reaches the product's owner. |
| `when` | `string` | yes | When it happens, in a few words; may be empty. |
| `fields` | `object[]` | yes | A page's boxes, or what an AI step found; else empty. |
| `subject` | `string \| null` | yes | An email's subject. |
| `to` | `string \| null` | yes | An email's address in the example. |
| `text` | `string \| null` | yes | What is read there: an email's text, an answer, a refusal. Null when no example shows it. |

### `GET /v1/metadata`

Read a project's element metadata (`?project=<nodeId>`): the free key-values set on its elements — the project, flows, steps, tables, endpoints, schedules, triggers, vocabularies, event types and features — each with the `version` a later write takes, plus the `limits` a write is held to. Pass `element=<kind>:<id>` for one element's keys, or `flowId=<id>` for the keys of one flow and of every step of it. Answered whole, not paged. Send `If-None-Match` with the last `ETag` to get 304 when nothing changed. Metadata is not configuration and nothing a flow reads: for tunables a flow reads, use `/v1/project-config`. Elements are named as `GET /v1/descriptions` names them (`elementRef`), which is also where the platform's generated description of each element is.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose metadata to read. |
| `element` | `string` | no | Read one element's metadata only, as `<kind>:<id>`. An element the project does not have is 404. |
| `flowId` | `string` | no | A flow's id: read the metadata of that flow and of every step of it only (the `flow:<flowId>` element and each `step:<flowId>:<stepKey>`), in one answer with its own `ETag`. A flow the project does not have is 404. Not with `element` (422). |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `entries` | `object[]` | yes | Every key on every element of the project (or on the one element, or the one flow and its steps, asked for), ordered by element then key, not paged. Metadata of an element that has been deleted is left out, and so are the platform's own `kipory.` keys. |
| `limits` | `object` | yes | The limits a write is held to. |

Each item of `entries`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Entry id — the address for a delete. |
| `element` | `string` | yes | The element this key is on, as `<kind>:<id>` — the same ref `/v1/descriptions` answers as `elementRef`. The project itself is `project:<nodeId>`. |
| `key` | `string` | yes | The key, unique on its element. |
| `value` | `unknown` | yes | The value, any JSON (string, number, boolean, null, array, object), returned as written. |
| `version` | `integer` | yes | Optimistic-lock version; pass it back to replace the value. Each key has its own, so writes to different keys never conflict. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedBy` | `object \| null` | yes | Who last wrote the value; null when it was written with an API key that acts for no person. |

### `POST /v1/metadata`

Set one metadata key on one element — an upsert by `(project, element, key)`. Leave `version` out to create the key; to replace its value send the `version` you read (a stale or missing one is 409 `VERSION_CONFLICT`, whose `details.current` is the entry as stored). The value is any JSON. Keys starting `kipory.` are the platform's and are refused. Setting metadata is not a configuration change: it moves no structure version and no flow reads it. With `validateOnly: true` it answers whether the write would be refused, writing nothing. Read the keys and the limits with `GET /v1/metadata`; remove one with `DELETE /v1/metadata/{id}`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the owning project. |
| `element` | `string` | yes | The element to set the key on, as `<kind>:<id>`; the project itself is `project:<nodeId>`. An element the project does not have is 404. |
| `key` | `string` | yes | The key to set: 1–100 characters, a letter first, then letters, digits, `.`, `-` or `_`. Keys starting `kipory.` are the platform's and are refused here. |
| `value` | `unknown` | yes | The value, any JSON, replacing whatever was stored. Capped at `limits.valueBytes` of `GET /v1/metadata`. |
| `version` | `integer` | no | The version you last read. Required when the key already exists on the element — a stale value is refused with 409 `VERSION_CONFLICT`, whose `details.current` is the entry as stored. Leave it out to create the key. |
| `validateOnly` | `boolean` | no | Check this write against the key as stored and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve, an element the project does not have, a `version` the entry has moved past — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `entry`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `entry` | `object` | yes | The entry as stored. |

Shape 2, with `ok`, `diagnostics`, `complete`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |

Each item of `diagnostics`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `string` | yes | Stable identifier for the rule that produced this finding. Branch on it rather than on the message. Treat an unrecognised code as a generic finding of its stated severity, not as an error. |
| `severity` | `"error" \| "warning" \| "info"` | yes | `error` means this body will not save as it stands; `warning` is advisory and blocks nothing (`fails` says when it is certain to fail at run); `info` is a note that blocks nothing and says nothing is wrong: how the platform will run what was written, something it left alone or could not check, or a shorter way to write it. GATE ON THIS, never on `code`. |
| `fails` | `"stated" \| "state" \| "held"` | no | Present only on a `warning` that is certain: what it reports fails, is refused or does nothing when it runs. It still blocks nothing here. Its value says where the cause lives: `stated` — in the document or the step itself, so a project-document plan that introduces it is refused; `state` — in the project's setup outside the document (a secret, a sender address, a sign-in app), which never refuses a plan; `held` — a value saved before the check existed. |
| `stored` | `true` | no | Present when the finding is on a step saved before and left unchanged by this write. A rule that would refuse a new or edited step reports it on such a step as a `warning`, under the same `code`, so an old step keeps saving; edit the step and the rule applies in full. |
| `accepted` | `object` | no | Present when the step's `accept` names this finding's code: a warning the author looked at and accepted, answered as a note (`severity: info`). Remove the entry from the step's `accept` to see it as a warning again. |
| `message` | `string` | yes | What is wrong, in one line, safe to show a person. Wording may change — do not parse it. |
| `field` | `string` | no | Dot path to the offending field of the body that was validated, e.g. `producer` or `declaration.produces[2].source`. Absent when the finding is about the body as a whole rather than one field. ⚠️ ABSENT MEANS NOT ADDRESSABLE, never `the first field`. |
| `details` | `object` | no | The facts this finding's message states, as fields, for a client that says them in its own words: the members depend on `code`, and each code that carries them lists them. Read it only after matching the code. Absent when the code carries none. |

### `DELETE /v1/metadata/{id}`

Remove one metadata key, by the `id` `GET /v1/metadata` lists. Needs ADMIN on the project, as every delete does; an editor empties a value by setting it instead. Takes no `version`: a removal racing a replace goes to whichever lands last. Nothing a flow does changes. With `?validateOnly=true` it answers the verdict, writing nothing. To change a key's value instead, `POST /v1/metadata` with its `version`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The metadata entry's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `validateOnly` | `"true" \| "false"` | no | Check this delete and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE DELETE, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT THIS DELETE rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `deleted`, `id`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |

Shape 2, with `ok`, `diagnostics`, `complete`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |

Each item of `diagnostics`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `string` | yes | Stable identifier for the rule that produced this finding. Branch on it rather than on the message. Treat an unrecognised code as a generic finding of its stated severity, not as an error. |
| `severity` | `"error" \| "warning" \| "info"` | yes | `error` means this body will not save as it stands; `warning` is advisory and blocks nothing (`fails` says when it is certain to fail at run); `info` is a note that blocks nothing and says nothing is wrong: how the platform will run what was written, something it left alone or could not check, or a shorter way to write it. GATE ON THIS, never on `code`. |
| `fails` | `"stated" \| "state" \| "held"` | no | Present only on a `warning` that is certain: what it reports fails, is refused or does nothing when it runs. It still blocks nothing here. Its value says where the cause lives: `stated` — in the document or the step itself, so a project-document plan that introduces it is refused; `state` — in the project's setup outside the document (a secret, a sender address, a sign-in app), which never refuses a plan; `held` — a value saved before the check existed. |
| `stored` | `true` | no | Present when the finding is on a step saved before and left unchanged by this write. A rule that would refuse a new or edited step reports it on such a step as a `warning`, under the same `code`, so an old step keeps saving; edit the step and the rule applies in full. |
| `accepted` | `object` | no | Present when the step's `accept` names this finding's code: a warning the author looked at and accepted, answered as a note (`severity: info`). Remove the entry from the step's `accept` to see it as a warning again. |
| `message` | `string` | yes | What is wrong, in one line, safe to show a person. Wording may change — do not parse it. |
| `field` | `string` | no | Dot path to the offending field of the body that was validated, e.g. `producer` or `declaration.produces[2].source`. Absent when the finding is about the body as a whole rather than one field. ⚠️ ABSENT MEANS NOT ADDRESSABLE, never `the first field`. |
| `details` | `object` | no | The facts this finding's message states, as fields, for a client that says them in its own words: the members depend on `code`, and each code that carries them lists them. Read it only after matching the code. Absent when the code carries none. |

### `PUT /v1/nodes/{nodeId}/logo`

Set the logo of an organization or a project, in place of the one it has. It stands beside the name in Kipory's app, and on the pages Kipory draws for a project unless its `ui.theme.logo` names another. Requires **EDITOR** on a project; **ADMIN** on an organization, and a signed-in person. Take it away with `DELETE /v1/nodes/{nodeId}/logo`; `GET /v1/me/projects` answers each node's `logoUrl`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The organization or project: its node id. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `picture` | `string` | yes | The picture as a `data:` address (`data:image/png;base64,…`): PNG, JPEG or WebP, at most 100 KB and 512 pixels on each side. The type is read from the picture itself. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The organization or project it belongs to. |
| `logoUrl` | `string` | yes | Where anyone reads the picture, with no credential. A new picture has a new address, so this one may be kept for good. |

### `DELETE /v1/nodes/{nodeId}/logo`

Take the logo of an organization or a project away; its initials stand there again. Requires **EDITOR** on a project; **ADMIN** on an organization, and a signed-in person. A logo named by a project's `ui.theme.logo` is changed in its document. Set one with `PUT /v1/nodes/{nodeId}/logo`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The organization or project: its node id. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |

### `POST /v1/projects`

Create a project under an organization, empty or from a template, in one transaction. The answer's `id` is the project's id everywhere: `{nodeId}` under `/v1/projects/`, `?project=` on lists, `project` in create bodies. Check the slug first with `GET /v1/projects/address-availability`. Past the plan's projects it answers 402 `PLAN_LIMIT_REACHED` with the limit and the count.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `name` | `string` | yes | The project's display name. |
| `slug` | `string` | yes | The project's URL-safe short name. It must be free across the whole platform, and it decides the subdomain the project's API is served at. |
| `parentNodeId` | `string` | no | The organization node the project hangs under. Omit it and the project goes under the platform organization. |
| `template` | `string` | no | Slug of a project template (`GET /v1/templates`) to start the project with. Its configuration is applied in the SAME transaction that creates the project: if the platform refuses any of it, no project exists afterwards. Omit it and `document` for an empty project. The project keeps no link to the template. |
| `document` | `unknown` | no | A project document (`GET /v1/project-document/schema`) to start the project with — one of your own, or another project's export. Applied in the SAME transaction that creates the project, like a template: if the platform refuses any of it, no project exists afterwards, and the refusal carries the plan with every finding's path. The body's `name` wins over the document's `project.name`. Exclusive with `template`. |

**Response `201`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The new project's id — its node id, the one id a project has on the wire. Pass it as `{nodeId}` under `/v1/projects/`, as `?project=` on a list and as `project` in a create body. |
| `slug` | `string` | yes | The slug the project was created with. |
| `name` | `string` | yes | The project's display name. |
| `requires` | `object` | no | Present when the project was created from a template: what the project needs that a template cannot carry — the secrets to store next. Absent for an empty project. |

### `GET /v1/projects/{nodeId}`

One project: its id, slug, name, description, address label, base URL, kind and retirement state. Its settings, auth configuration, profile schema and app domain are their own reads under this path; its whole configuration is `GET /v1/projects/{nodeId}/document` or `GET /v1/bootstrap?project=`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, the id `POST /v1/projects` answers and every `?project=` takes. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, and the one id a project has on the wire: `{nodeId}` under `/v1/projects/`, `?project=` on a list, `project` in a create body. |
| `slug` | `string` | yes | The project's URL-safe short name, unique across the platform. |
| `name` | `string` | yes | The project's display name. |
| `description` | `string` | yes | What the project is for, in its operators' own words. Empty when nobody has written one. |
| `subdomain` | `string` | yes | The project's address label: the first label of the host its own API is served at. A label, not a host and not a URL — call `baseUrl`. |
| `baseUrl` | `string \| null` | yes | The base URL this project's own API is served at, e.g. `https://<subdomain>.<installation host>`. Endpoints you author, the end-user session routes and the credit balance are reachable here, NOT on the design API's host. Read it; do not build it from `subdomain`. Null when this installation publishes no public host (a local API on `localhost`). |
| `kind` | `"product" \| "fixture"` | yes | `product` is a real tenant project; `fixture` is platform scaffolding. Worth checking when you read a project by id: the LIST returns only `product`, while reading one directly returns either, so an id that never appeared in a listing can still resolve here. |
| `lifecycle` | `object` | yes | Whether this project is live, retired or paused. `purgeAfter` means nothing without `retiredAt`, and a live project has neither. A pause is separate: a project paused and then retired is still paused when it is restored. |
| `createdAt` | `string` | yes | When the project was created (ISO). |

### `PATCH /v1/projects/{nodeId}`

Rename a project, change its description, or pause and continue it (`paused`, ADMIN). The slug never changes; the address is `PUT /v1/projects/{nodeId}/address`, and spend ceilings are `PATCH /v1/projects/{nodeId}/settings`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, the id `POST /v1/projects` answers and every `?project=` takes. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `name` | `string` | no | The project's new display name. Trimmed, and NOT required to be unique — the slug is the unique identity, and it is not changed by this. Absent = unchanged. |
| `description` | `string` | no | What the project is for, in your own words. Trimmed; an empty string clears it. Absent = unchanged. |
| `paused` | `boolean` | no | `true` pauses the project (ADMIN): no run starts, a run in progress stops after its current step, and queued runs, mail and pushes wait. Stored files and search data are still charged. `false` continues it: waiting work starts within about five minutes, and schedule times that passed meanwhile are skipped. Absent = unchanged. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, and the one id a project has on the wire: `{nodeId}` under `/v1/projects/`, `?project=` on a list, `project` in a create body. |
| `slug` | `string` | yes | The project's URL-safe short name, unique across the platform. |
| `name` | `string` | yes | The project's display name. |
| `description` | `string` | yes | What the project is for, in its operators' own words. Empty when nobody has written one. |
| `subdomain` | `string` | yes | The project's address label: the first label of the host its own API is served at. A label, not a host and not a URL — call `baseUrl`. |
| `baseUrl` | `string \| null` | yes | The base URL this project's own API is served at, e.g. `https://<subdomain>.<installation host>`. Endpoints you author, the end-user session routes and the credit balance are reachable here, NOT on the design API's host. Read it; do not build it from `subdomain`. Null when this installation publishes no public host (a local API on `localhost`). |
| `kind` | `"product" \| "fixture"` | yes | `product` is a real tenant project; `fixture` is platform scaffolding. Worth checking when you read a project by id: the LIST returns only `product`, while reading one directly returns either, so an id that never appeared in a listing can still resolve here. |
| `lifecycle` | `object` | yes | Whether this project is live, retired or paused. `purgeAfter` means nothing without `retiredAt`, and a live project has neither. A pause is separate: a project paused and then retired is still paused when it is restored. |
| `createdAt` | `string` | yes | When the project was created (ISO). |

### `DELETE /v1/projects/{nodeId}`

Retire a project: its node is suspended, its API keys, schedules and sources are held, and a daily sweep destroys it after `purgeAfter` unless it is restored first (`POST /v1/projects/{nodeId}/restore`). Send `confirmSlug`. Ask `validateOnly=true` first to see what a purge would destroy — the same route, writing nothing. To destroy a retired project now instead of waiting, `POST /v1/projects/{nodeId}/purge`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `validateOnly` | `"true" \| "false"` | no | Check retiring this project and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE DELETE, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT THIS DELETE rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve, a fixture project — answers the status it always did. Default false. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `confirmSlug` | `string` | no | The project's own slug, typed back to confirm you mean this project. Required to retire; optional with `validateOnly=true`, where a wrong one is reported in the verdict. Anything else is refused. |

**Response `200`**

One of 2 shapes:

Shape 1, with `deleted`, `willPurge`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |
| `slug` | `string` | yes | The retired project's slug. |
| `purgeAfter` | `string` | yes | When this becomes irreversible. A daily sweep permanently destroys projects past this date, so restore before it (`POST /v1/projects/{nodeId}/restore`). |
| `willPurge` | `object` | yes | What the eventual purge will destroy, counted by kind. A preview of the consequence, not of anything already done. |

Shape 2, with `ok`, `diagnostics`, `complete`, `graceDays`, `counts`, `external`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |
| `id` | `string` | yes | The project's id (its node id). |
| `slug` | `string` | yes | The project's slug — what `confirmSlug` must repeat. |
| `graceDays` | `integer` | yes | How many days a retire started now would keep the project restorable before it is destroyed. A project already retired keeps the deadline it was given — `purgeAfter`. |
| `purgeAfter` | `string \| null` | yes | When an ALREADY retired project becomes irreversible — the deadline a second retire keeps rather than resets. Null while the project is live. |
| `counts` | `object` | yes | What a purge would destroy, by kind. A PREVIEW — reading it changes nothing, and the figures move as the project keeps being used. |
| `external` | `object` | yes | What would be destroyed OUTSIDE the main database, and therefore not recoverable from a database backup. |

Each item of `diagnostics`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `string` | yes | Stable identifier for the rule that produced this finding. Branch on it rather than on the message. Treat an unrecognised code as a generic finding of its stated severity, not as an error. |
| `severity` | `"error" \| "warning" \| "info"` | yes | `error` means this body will not save as it stands; `warning` is advisory and blocks nothing (`fails` says when it is certain to fail at run); `info` is a note that blocks nothing and says nothing is wrong: how the platform will run what was written, something it left alone or could not check, or a shorter way to write it. GATE ON THIS, never on `code`. |
| `fails` | `"stated" \| "state" \| "held"` | no | Present only on a `warning` that is certain: what it reports fails, is refused or does nothing when it runs. It still blocks nothing here. Its value says where the cause lives: `stated` — in the document or the step itself, so a project-document plan that introduces it is refused; `state` — in the project's setup outside the document (a secret, a sender address, a sign-in app), which never refuses a plan; `held` — a value saved before the check existed. |
| `stored` | `true` | no | Present when the finding is on a step saved before and left unchanged by this write. A rule that would refuse a new or edited step reports it on such a step as a `warning`, under the same `code`, so an old step keeps saving; edit the step and the rule applies in full. |
| `accepted` | `object` | no | Present when the step's `accept` names this finding's code: a warning the author looked at and accepted, answered as a note (`severity: info`). Remove the entry from the step's `accept` to see it as a warning again. |
| `message` | `string` | yes | What is wrong, in one line, safe to show a person. Wording may change — do not parse it. |
| `field` | `string` | no | Dot path to the offending field of the body that was validated, e.g. `producer` or `declaration.produces[2].source`. Absent when the finding is about the body as a whole rather than one field. ⚠️ ABSENT MEANS NOT ADDRESSABLE, never `the first field`. |
| `details` | `object` | no | The facts this finding's message states, as fields, for a client that says them in its own words: the members depend on `code`, and each code that carries them lists them. Read it only after matching the code. Absent when the code carries none. |

### `PUT /v1/projects/{nodeId}/address`

Move the project to a new address (its subdomain); the slug never changes. The old address is reserved for a few minutes. Ask `GET /v1/projects/address-availability?candidate=&project=` first: `candidate` is the new subdomain, `project` this project's id.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `subdomain` | `string` | yes | The address to move to, e.g. "harvest". Sent raw — it is normalized (trimmed, lower-cased) server-side. Sending the project's CURRENT address is an explicit no-op: it succeeds, changes nothing, and never puts the address you kept into the reuse cooldown. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `subdomain` | `string` | yes | The project's address after the call, normalized — trimmed and lower-cased, so it may differ from what was sent. |
| `previousSubdomain` | `string \| null` | yes | The address this call freed, or null when nothing moved because you sent the address the project already had. A freed address is reserved against reuse by any OTHER project for a few minutes, and keeps resolving here for at most that long while routing caches expire. |

### `GET /v1/projects/{nodeId}/connections`

Every element of the project — flows, steps, tables, endpoints, schedules, triggers, vocabularies, event types — with every relation between two of them (what starts what, which records a step reads or writes, what it tags and announces) and every model, outside service and mail call a step makes, computed from the configuration when read. Revalidate with `If-None-Match`: an unchanged project answers 304. For the configuration itself, read `GET /v1/projects/{nodeId}/document` instead.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `string` | yes | The structure version the connections were computed at. |
| `elements` | `object[]` | yes | Every element of the project, plus each platform flow a relation reaches. |
| `relations` | `object[]` | yes | Every relation between two elements. |
| `calls` | `object[]` | yes | Every model, outside service and mail call a step makes. A flow calls what its steps call. |

Each item of `elements`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ref` | `string` | yes | `<kind>:<id>` — the element's reference, spelled as the element descriptions spell it (`table:`, `event-type:`), so the two reads join on it. An opaque identifier: read an element's kind from `kind`, never from the prefix. |
| `kind` | `"flow" \| "step" \| "table" \| "endpoint" \| "schedule" \| "trigger" \| "vocabulary" \| "event-type" \| "query" \| "tool" \| "agent" \| "harness"` | yes | What kind of element. |
| `label` | `string` | yes | The element's display text. A step's own key; its flow is `flowRef`. |
| `flowRef` | `string \| null` | yes | Steps only: the reference of the flow the step is part of. |
| `order` | `integer \| null` | yes | Steps only: the step's position in its flow, 1-based. |
| `enabled` | `boolean` | yes | False for a step, schedule or trigger that is switched off; true otherwise. |
| `platform` | `boolean` | yes | True for a platform (SYSTEM) flow the project uses — named here because a project relation reaches it, never one of the project's own. |
| `functionUnknown` | `boolean` | yes | Steps only: the step names a function the platform no longer knows, so its data relations and calls cannot be stated. |
| `startedByNothing` | `boolean` | yes | Flows only: nothing in the project starts it — no endpoint, tool, schedule, trigger, table, flow or evaluation suite. |

Each item of `relations`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `from` | `string` | yes | The reference of the element the relation starts at. An evaluation suite, which has no element of its own here, is `evalSuite:<id>`. |
| `to` | `string \| null` | yes | The reference of the element the relation ends at; null when the configuration does not resolve it (see `unresolved`). |
| `verb` | `"runs" \| "processes" \| "picks" \| "keeps" \| "invokes" \| "evaluates" \| "scores" \| "creates" \| "reads" \| "updates" \| "deletes" \| "appends" \| "queues" \| "strips" \| "links" \| "unlinks" \| "searches" \| "counts" \| "aggregates" \| "writes" \| "tags" \| "groups" \| "filters" \| "uses" \| "declares" \| "emits" \| "listens" \| "streams" \| "contains"` | yes | What the relation says `from` does to `to`. |
| `via` | `string \| null` | yes | The reference of the step that carries the relation, when `from` is a flow and a step of it is what acts — an invoke, for one. |
| `through` | `string \| null` | yes | Set when the relation is reached through a sub-flow: the reference of the flow invoked on the way. The relation belongs to that sub-flow, not to the flow that invokes it. |
| `switchedOff` | `boolean` | yes | True when the step, schedule, trigger or evaluation suite behind the relation is switched off; a step in a switched-off block is off too. |
| `detail` | `string \| null` | yes | A short fact the verb needs, when it has one: a schedule's cron and time zone, an endpoint's mode (sync, queued, streamed), an evaluation suite's name, `process: later` on a create that leaves the new records unprocessed for now, `in its own run` on an `invokes` that starts runs of the flow and does not wait for them — or, on a relation to something that no longer exists, the name the configuration still uses for it. |
| `unresolved` | `"missing-element" \| "type-not-stated" \| null` | yes | Why `to` is null: `missing-element` — the configuration names something that no longer exists; `type-not-stated` — the step acts on record ids whose type the configuration does not state. Null when resolved. |
| `feeds` | `object[] \| null` | yes | On a resolved relation that starts a flow: what the starter puts into each input the flow declares, in its order, then any input it names that the flow does not declare. Null on every other relation. |

Each item of `calls`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `stepRef` | `string` | yes | The reference of the step that makes the call. |
| `kind` | `"model" \| "service" \| "mail"` | yes | `model` — it calls a language or embedding model; `service` — it reaches an outside vendor; `mail` — it sends mail. |
| `task` | `string \| null` | yes | Model calls: the task the step names, when it names one. |
| `model` | `string \| null` | yes | Model calls: the model the step pins or configures, when it names one. |
| `vendor` | `string \| null` | yes | Service calls: the vendor the step reaches. |
| `switchedOff` | `boolean` | yes | True when the step that makes the call is switched off, so the call does not happen. |

### `GET /v1/projects/{nodeId}/explained`

Every feature of the project, explained from its configuration: the tables its work is most about (`things`, the most-touched first, five at most; a table may live in another feature), where that work comes from (`ins`: an event, a schedule, a call to an endpoint or a tool, another feature's event, or a flow of another feature that asks for it, each with the triggers, schedules, endpoints, tools or flows behind it), what moves the work from one table to the next (`moves`, each with the flows on the way), how many of its starts ask a model (`aiLanes`), which features it hands its work to through an event (`nexts`), and the starts that reach none of its drawn tables and hand to no feature (`also`). Each start of a feature is followed through the flows it runs, calls and queues; a flow that lives in another feature ends the path there, and that feature is named in `asks`. A switched-off step is left out; a start that is switched off or paused is shown and marked. Every label is the configuration's own name; Kipory's own words for the feature and its parts, once written, are in `words`. Revalidate with `If-None-Match`: an unchanged answer is 304. For where each element lives, read `GET /v1/projects/{nodeId}/picture`; for every relation, `GET /v1/projects/{nodeId}/connections`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `features` | `object[]` | yes | Every feature of the project, in list order. |

Each item of `features`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `featureId` | `string` | yes | The feature's id. |
| `ins` | `object[]` | yes | Where its work comes from: one entry for each kind of source, the feature it comes from and the first drawn table it reaches; for `asked`, one for each asking feature. |
| `things` | `object[]` | yes | The tables its work is most about, the most-touched first; five at most. A table may live in another feature: `featureId` says where. |
| `moreWritten` | `integer` | yes | How many tables its work writes that are not in `things`. |
| `moreRead` | `integer` | yes | How many tables its work reads and never writes that are not in `things`. |
| `aiLanes` | `integer` | yes | How many of its starts reach a model call, each counted once, the ones in `also` included. |
| `nexts` | `object[]` | yes | The features it hands work to, by the events they listen to. |
| `moves` | `object[]` | yes | What moves the work from one part of the picture to the next. |
| `also` | `object[]` | yes | Starts that reach none of `things` and hand to no feature, by where they come from. They may still ask a model, send mail or read a table counted in `moreRead`. |
| `asks` | `string[]` | yes | The features its work asks: the ones whose flows it calls, or queues a record for, by id. The path stops there. |
| `words` | `object \| null` | yes | The picture in Kipory's words; null until Kipory has written them for this feature, and while the feature has no `things` and no `ins`. |
| `wordsState` | `"written" \| "waiting" \| "refused" \| "none"` | yes | Where `words` stand: `written` — they are of the picture as it is now; `waiting` — they are still to be written, or to be written again because the feature changed; `refused` — Kipory's answer was not usable twice, and it asks again only when the feature changes, its name and line included; `none` — there is nothing to write about, with no `things` and no `ins`. |

### `GET /v1/projects/{nodeId}/history`

The applied changes to the project's configuration, newest first, one action per entry (one action may change many rows). For one action's full change list, `GET /v1/projects/{nodeId}/history/{structureVersion}`. A record of what happened, not something to go back to: to keep a flow as it is and restore it later, take a checkpoint (`/v1/flow-checkpoints?flowId=`). Entries are kept for `kept-for.run-history-days`, whatever the plan keeps of runs. For runs and calls, the runs routes.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `after` | `string` | no | The next page along `order` — pass back the `nextCursor` you were given. Opaque: read it from a response, never build one. |
| `before` | `string` | no | The previous page along `order` — pass back the `prevCursor` you were given. Refused together with `after`. |
| `limit` | `integer` | no | How many ACTIONS per page, up to 100. Defaults to 25. ⚠️ Actions, not changes — one action can carry hundreds. |
| `actor` | `string` | no | Only actions applied by this principal, matched exactly as recorded — for example `key:key_7fj2q8`. Read it off an action's `actor.raw`. |
| `since` | `string` | no | Only actions applied at or after this instant. |
| `until` | `string` | no | Only actions applied at or before this instant. |
| `order` | `"desc" \| "asc"` | no | Which way the list runs by configuration version: `desc` (the default) is newest first, `asc` oldest first. ⚠️ A cursor is read back only under the order it was issued in — change the order and start from the first page. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `actions` | `object[]` | yes | In `order` by `structureVersion`, whichever direction the page was reached from. |
| `order` | `"desc" \| "asc"` | yes | Which way the actions run by `structureVersion` — the `order` sent, or `desc` (newest first). |
| `total` | `integer` | yes | Actions matching this query's `actor`, `since` and `until`, across every page — not the size of the whole trail, and not moved by the cursor. |
| `paging` | `null` | yes | Always NULL here: this route walks by cursor and offers no page jump. The number of matching actions is `total`. |
| `nextCursor` | `string \| null` | yes | Pass as `after`, with the same `order`, for the next page along `order` — older under `desc`, newer under `asc`. Null on the last page. |
| `prevCursor` | `string \| null` | yes | Pass as `before`, with the same `order`, for the previous page along `order`. Null on the first page. |

Each item of `actions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `structureVersion` | `string` | yes | The project configuration version this action produced, as a decimal string. Compare for equality and display it; do not parse it to a number — it is a 64-bit value and JSON cannot carry one. |
| `at` | `string` | yes | When the action was applied. ⛔ NOT an ordering key — every change of one action shares it. Order on `structureVersion`. |
| `actor` | `object` | yes | Who applied this action — a person, an API key, or the platform. One action has exactly one principal. |
| `note` | `string \| null` | yes | Why this action was made, as its author wrote it: the note of a document apply, or the `Kipory-Change-Note` of a row save. NULL when it carried none. |
| `label` | `string \| null` | yes | The session that made it, when it named itself (`label` of an apply, `Kipory-Session-Label` of a row save) — tells two sessions on one key apart. |
| `changeCount` | `integer` | yes | How many changes this action RECORDED. Excludes anything elided — see `elidedCount`. |
| `elidedCount` | `integer \| null` | yes | How many changes were NOT recorded, when the action exceeded the per-transaction detail cap. NULL means the action was recorded in full. ⛔ Never 0. A client MUST surface a non-null value — the recorded subset is not the whole action. |
| `resources` | `string[]` | yes | The distinct resources this action touched, for summarising it. ⛔ A summary derived from these may name KINDS and COUNTS and nothing else. No column records what the operator did. |
| `preview` | `object[]` | yes | The first few changes, for the row's own line. Bounded by the route; read `changeCount` for the real total and the detail route for all of them. |
| `document` | `object \| null` | yes | Set when this action was ONE project-document apply: what the document's plan counted. NULL for every other action. |
| `valueRecording` | `object \| null` | yes | Set when this action turned a flow's "record every run" on until a time, or stopped it (`PATCH /v1/flows/{id}/value-recording`): the flow and the new end. NULL for every other action. Such an action changes no configuration, so its `changeCount` is 0 — this field is what it did. |

### `GET /v1/projects/{nodeId}/history/{structureVersion}`

One applied action and every row it changed. The list is `GET /v1/projects/{nodeId}/history`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |
| `structureVersion` | `string` | yes | The configuration version the action produced — the `structureVersion` of a row on the list response. Decimal digits only. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `after` | `string` | no | The changes AFTER this one — pass back the `nextCursor` you were given. |
| `before` | `string` | no | The changes BEFORE this one — pass back the `prevCursor` you were given. Refused together with `after`. |
| `limit` | `integer` | no | How many CHANGES per page, up to 200. ⚠️ Changes here, where the list route's identically-named parameter counts ACTIONS. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `structureVersion` | `string` | yes | The project configuration version this action produced, as a decimal string. Compare for equality and display it; do not parse it to a number — it is a 64-bit value and JSON cannot carry one. |
| `document` | `object \| null` | yes | Set when this action was ONE project-document apply: what the document's plan counted. NULL for every other action. |
| `valueRecording` | `object \| null` | yes | Set when this action turned a flow's "record every run" on until a time, or stopped it (`PATCH /v1/flows/{id}/value-recording`): the flow and the new end. NULL for every other action. Such an action changes no configuration, so its `changeCount` is 0 — this field is what it did. |
| `diffs` | `object[] \| null` | yes | What changed in each element this action touched, field by field. NULL when the action is older than the change log, so no field diff was kept; empty when nothing an author states changed. |
| `at` | `string` | yes | When the action was applied. Shared by every change in it. |
| `actor` | `object` | yes | Who applied this action. Resolved the same way as on the list. |
| `note` | `string \| null` | yes | Why this action was made, as its author wrote it: the note of a document apply, or the `Kipory-Change-Note` of a row save. NULL when it carried none. |
| `label` | `string \| null` | yes | The session that made it, when it named itself (`label` of an apply, `Kipory-Session-Label` of a row save) — tells two sessions on one key apart. |
| `changes` | `object[]` | yes | Every recorded change of this action, in a stable order that approximates the order they were written in. ⛔ Every RECORDED one: read `elidedCount` before concluding this is all of them. |
| `changeCount` | `integer` | yes | How many changes this action RECORDED, in total — NOT how many this page returned. ⛔ The two differ whenever `changes` is paged. |
| `elidedCount` | `integer \| null` | yes | How many changes this action made that were NOT recorded, or NULL when it was recorded in full. Non-null means `changes` is incomplete by this many BEYOND whatever paging has yet to return — the two shortfalls are different and a client may not add them. |
| `paging` | `null` | yes | Always NULL here. The total is `changes.length` plus what paging has yet to return, and neither this route nor its page offers a jump. |
| `nextCursor` | `string \| null` | yes | Pass as `after` for the next changes. Null on the last page. |
| `prevCursor` | `string \| null` | yes | Pass as `before` for the previous changes. Null on the first page. |

Each item of `diffs`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The element, as a document path. |
| `oldPath` | `string \| null` | yes | Its path before this action, when this action renamed it. |
| `resource` | `string` | yes | The kind of element. |
| `kind` | `"create" \| "update" \| "delete"` | yes | What this action did to it. |
| `fields` | `object[] \| object` | yes | What changed in it, field by field. A field changed by a saved row reads under the row's own name, and a reference as the id it stores. |

Each item of `changes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The audit record's own id. |
| `resource` | `string` | yes | The design resource — `vocabularies`, `flows`, `tables`. |
| `section` | `string` | yes | The bootstrap section the resource maps to. |
| `operation` | `"create" \| "update" \| "delete"` | yes | What happened to this object. |
| `targetModel` | `string` | yes | The kind of stored row the change touched. |
| `targetId` | `string` | yes | The row's primary key. Globally unique, and NOT a substitute for `targetKey` — nor the reverse. |
| `targetKey` | `string \| null` | yes | The object's name in the reader's own words — a vocabulary key, a flow slug. NULL when the model carries no such field. |
| `priorState` | `"versioned" \| "not-applicable" \| "created" \| "deleted"` | yes | Why `fromVersion`/`toVersion` are absent when they are. `versioned` — both present. `not-applicable` — this kind carries no version column at all. `created` / `deleted` — one end of the pair does not exist. ⛔ A client MUST render these differently. |
| `fromVersion` | `integer \| null` | yes | The version this change replaced. NULL unless `priorState` says otherwise. |
| `toVersion` | `integer \| null` | yes | The version this change produced. NULL unless `priorState` says otherwise. |

### `GET /v1/projects/{nodeId}/mail`

The project's mail settings: its default sending address (named after its host, what `email.send` sends from when a step names no `sender`; not editable), its named senders (`project.mail.senders`, what a step's `sender` names), and every switched-on address it may send as — its own and its organizations'. Change the senders with `PUT` on this path, or `project.mail.senders` in `POST /v1/projects/{nodeId}/document`. Addresses themselves are `GET /v1/managed-email-addresses`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `defaultAddress` | `string \| null` | yes | The address `email.send` sends from when a step names no `sender`, named after the project's host. Null when the project has none. Not editable. |
| `senders` | `object[]` | yes | The project's named senders (`project.mail.senders`). |
| `sendable` | `object[]` | yes | Every switched-on address this project may send as, and so may name as a sender: its own and its organizations'. |
| `version` | `string` | yes | The senders' version. Send it back as `version` on `PUT` on this path. |

Each item of `senders`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `name` | `string` | yes | The name `email.send`'s `sender` setting uses. |
| `address` | `string` | yes | The address it stands for. |
| `source` | `"set-here"` | yes | Senders are set per project. |

Each item of `sendable`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `address` | `string` | yes | `local@domain`. |
| `ownerNodeId` | `string` | yes | The node that owns it. |
| `source` | `"set-here" \| "organization"` | yes | `set-here`: this project owns it; `organization`: an organization above it does. |
| `isDefault` | `boolean` | yes | Whether it is the default address. |

### `PUT /v1/projects/{nodeId}/mail`

Replace the project's named senders, whole (`{senders, version}`), and answer what `GET` on this path answers. Each address must be one the project may send as (`sendable`), else 422 naming the sender; a save made since your read is 409 `VERSION_CONFLICT`. The same list is `project.mail.senders` in `POST /v1/projects/{nodeId}/document`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `senders` | `object` | yes | Every sender, whole: `{ <name>: <address> }`. A name left out is removed. Each address must be one this project may send as (`sendable`). |
| `version` | `string` | yes | The `version` your last read answered; a save made since answers 409 `VERSION_CONFLICT`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `defaultAddress` | `string \| null` | yes | The address `email.send` sends from when a step names no `sender`, named after the project's host. Null when the project has none. Not editable. |
| `senders` | `object[]` | yes | The project's named senders (`project.mail.senders`). |
| `sendable` | `object[]` | yes | Every switched-on address this project may send as, and so may name as a sender: its own and its organizations'. |
| `version` | `string` | yes | The senders' version. Send it back as `version` on `PUT` on this path. |

Each item of `senders`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `name` | `string` | yes | The name `email.send`'s `sender` setting uses. |
| `address` | `string` | yes | The address it stands for. |
| `source` | `"set-here"` | yes | Senders are set per project. |

Each item of `sendable`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `address` | `string` | yes | `local@domain`. |
| `ownerNodeId` | `string` | yes | The node that owns it. |
| `source` | `"set-here" \| "organization"` | yes | `set-here`: this project owns it; `organization`: an organization above it does. |
| `isDefault` | `boolean` | yes | Whether it is the default address. |

### `GET /v1/projects/{nodeId}/map`

The project in one small read: one entry per flow — what starts it, which flows it calls, which tables and fields it reads and writes, which relations it follows, which config keys it reads, what it announces and which endpoints answer with it. Read this first in a session instead of the whole document. Only uses the platform is sure of name fields; for every use of one thing, with guesses marked, read `GET /v1/projects/{nodeId}/references`. Revalidate with `If-None-Match`: an unchanged project answers 304.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `string` | yes | The structure version the map was computed at. |
| `flows` | `object[]` | yes | Every flow of the project, by key. |

Each item of `flows`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The flow's key. |
| `label` | `string` | yes | The flow's label. |
| `ref` | `string` | yes | Its element ref (`flow:<id>`); read it as an outline at `GET /v1/flows/{id}/outline`. |
| `startedBy` | `object[]` | no | What starts the flow from outside a flow: an endpoint, a schedule, a trigger, a table's processing, a vocabulary's resolver. Left out when nothing does. |
| `calledFrom` | `integer` | no | How many switched-on steps call it; each of their flows lists it in `calls.flows`, which lists no switched-off call either. Left out when none does. Which steps they are: `GET /v1/projects/{nodeId}/references?of=flow:<key>`. |
| `evalCases` | `integer` | no | How many switched-on eval suites test it (a suite that only scores with it does not count). Left out when none does. A flow with no `startedBy`, `calledFrom` or `evalCases` is started by nothing. |
| `switchedOff` | `string[]` | no | Its steps that are switched off, by outline path. |
| `calls` | `object` | no | What it calls. Left out when it calls nothing. |
| `reads` | `object` | no | The tables it reads. Table key → the fields the platform is sure of (a stated or typed position); a field only guessed at is never listed, and a table touched with no sure field has an empty list. |
| `readsWhole` | `string[]` | no | Tables it reads as whole records, not only the fields `reads` lists. |
| `writes` | `object` | no | The tables it writes, creates records in or deletes from. Table key → the fields the platform is sure of (a stated or typed position); a field only guessed at is never listed, and a table touched with no sure field has an empty list. |
| `writesWhole` | `string[]` | no | Tables it writes as whole records, not only the fields `writes` lists. |
| `creates` | `string[]` | no | Tables it creates records in. |
| `traverses` | `string[]` | no | The relations it follows or filters by. |
| `config` | `string[]` | no | The config keys it reads (`club.digestHour`). |
| `emits` | `string[]` | no | The event types it announces (`<category>.<key>`). |
| `listens` | `string[]` | no | The event types it waits for or reads (`<category>.<key>`). |
| `serves` | `string[]` | no | The endpoints that answer with it. |
| `unresolved` | `string[]` | no | Steps whose uses cannot be stated — their function is unknown, or they act on ids of no stated table. |

### `GET /v1/projects/{nodeId}/picture`

Every element of the project — flows, steps, tables, endpoints, schedules, triggers, vocabularies, event types, and each evaluation suite and relation by its key — each with its one-line summary (an evaluation suite and a relation have none) and its tags: what kind of thing it is, what starts it, which tables it touches and how, what it acts through, which common concerns it takes part in (calls a model, spends money, public access and so on) and what the builder already called it. The tags are read from the configuration when asked, so they are never out of date; a summary may be minutes behind, and `makers` says so. Also the project's `features` (the parts of the product a person or an agent named) and, on each element, its `home`: the feature it lives in, stored for a flow, a table, a vocabulary and an event type, and following the flow it runs for an endpoint, a schedule and a trigger (an evaluation suite follows the flow it evaluates, a relation its table); `related` lists the other features it is linked to. `signs` counts what waits for a home. Narrow the elements with `kind`, `tag`, `feature`, `setBy` or `looked`. Revalidate with `If-None-Match`: an unchanged answer is 304. To make a feature or say where an element lives, `POST /v1/features/homes`; for the full generated descriptions read `GET /v1/descriptions`; for every relation between two elements, `GET /v1/projects/{nodeId}/connections`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"flow" \| "step" \| "table" \| "endpoint" \| "schedule" \| "trigger" \| "vocabulary" \| "event-type" \| "eval-suite" \| "relation"` | no | Only elements of this kind. |
| `tag` | `string` | no | Only elements carrying this tag themselves, as `<category>:<value>`: `kind:logic`, `start:schedule`, `data:<table key>`, `data:<how>` or `data:<how>:<table key>` (`data:writes:order`; how is `defines`, `processes`, `writes` or `reads`, and `data:writes` alone also finds records changed in a table not stated), `uses:<group, family or outside name>`, `standard:spends-money`, `names:<word>`. |
| `feature` | `string` | no | Only elements that live in this feature, by its key: those whose home is stored there and those that follow one that is. `none`: only elements with no home. |
| `setBy` | `"agent" \| "ai" \| "person" \| "import"` | no | Only elements whose stored home was set by this maker: `ai` lists what Kipory placed. |
| `looked` | `"true" \| "false"` | no | Only elements with a stored home a person has (`true`) or has not (`false`) looked at since it was set. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `features` | `object[]` | yes | The project's features, in order, each with how many elements live in it. Not narrowed by a filter. Empty until a person or an agent makes one: Kipory makes none, and one it suggests is not here. |
| `elements` | `object[]` | yes | Every flow, step, table, endpoint, schedule, trigger, vocabulary and event type of the project, then each evaluation suite and relation by its key, where the flow or table it belongs to lives. Answered whole: the list is bounded by the project's own size. |
| `makers` | `object` | yes | The state of what keeps the picture current. |
| `signs` | `object` | yes | Counts worth a look, made by code: nothing here is a judgment and nothing changes because of it. Not narrowed by a filter. |
| `limits` | `object` | yes | The limits a write to features and homes is held to. |

Each item of `features`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Feature id: the address for a delete. |
| `key` | `string` | yes | The feature's key, unique in the project: how a write names it. |
| `name` | `string` | yes | Its name, as people read it. |
| `line` | `string` | yes | One line about what it is for. |
| `icon` | `"activity" \| "bell" \| "book-open" \| "bot" \| "briefcase" \| "calendar" \| "camera" \| "chart-column" \| "clock" \| "cloud" \| "credit-card" \| "file-text" \| "flag" \| "folder" \| "gift" \| "globe" \| "graduation-cap" \| "heart" \| "house" \| "image" \| "inbox" \| "languages" \| "layout-dashboard" \| "link" \| "lock" \| "mail" \| "map-pin" \| "megaphone" \| "message-square" \| "music" \| "newspaper" \| "package" \| "receipt" \| "rss" \| "scale" \| "scan-search" \| "search" \| "shield" \| "shopping-cart" \| "sparkles" \| "star" \| "store" \| "tag" \| "target" \| "trophy" \| "truck" \| "user" \| "user-search" \| "users" \| "video" \| "waypoints" \| "wheat" \| "wrench" \| "zap" \| null` | yes | The icon it wears, by name; null when none was chosen, and it wears the default feature icon. |
| `position` | `integer` | yes | Its place in every list, lowest first. |
| `madeBy` | `"person" \| "agent" \| "import"` | yes | Who made it: a signed-in person, an API key (an agent), or an import of a map made elsewhere. |
| `lookedAt` | `string \| null` | yes | When a person last made, kept or changed it; null when no person has looked since it was made or last changed by a key. |
| `version` | `integer` | yes | Optimistic-lock version; pass it back to change the feature. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `summary` | `string \| null` | yes | One line on what the feature is for, written by Kipory from what lives in it; null until it is described, and for a feature that holds nothing. It may be minutes behind. |
| `description` | `string \| null` | yes | One to three sentences on what the feature does, written by Kipory from what lives in it; null with `summary`. |
| `counts` | `object` | yes | How many elements of each kind that can have a home live here. What follows them (endpoints, schedules, triggers, steps) is not counted. |
| `notLookedAt` | `integer` | yes | How many of its homes Kipory placed and no person has looked at since. |

Each item of `elements`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ref` | `string` | yes | `<kind>:<id>` — the element's reference, spelled as the descriptions and connections reads spell it, so the three join on it. An evaluation suite is `evalSuite:<id>` and a relation `relation:<key>`. |
| `kind` | `"flow" \| "step" \| "table" \| "endpoint" \| "schedule" \| "trigger" \| "vocabulary" \| "event-type" \| "eval-suite" \| "relation"` | yes | What kind of element. |
| `key` | `string` | yes | The element's key in the project: a step's own key, an event type's `category/key`. |
| `label` | `string` | yes | The element's display text. |
| `flowRef` | `string \| null` | yes | Steps only: the reference of the flow the step is part of. |
| `flowKey` | `string \| null` | yes | Steps only: the key of the flow the step is part of. |
| `summary` | `string \| null` | yes | The one-line generated summary; null while the element has no description yet, and always for an evaluation suite and a relation, which are not described. |
| `tags` | `object` | yes | What the element is and does, read from the configuration at this moment. |
| `home` | `object` | yes | The feature the element lives in, and how it got there. |
| `related` | `object[]` | yes | The other features it is linked to: found from its connections to elements that live elsewhere, or added by hand. Never its own home. |

### `POST /v1/projects/{nodeId}/purge`

Destroy a retired project now instead of waiting for its `purgeAfter`. Send the slug and `confirmForce: true`. Retire first with `DELETE /v1/projects/{nodeId}`; undo a retire with `POST …/restore`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `confirmSlug` | `string` | yes | The project's own slug, typed back — as when retiring it. |
| `confirmForce` | `true` | yes | A SECOND, separate confirmation, required because this discards the grace period and destroys the project now. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `enqueued` | `boolean` | yes | Whether a purge is queued for this project as a result of this call. TRUE also covers a purge that was already in flight — the request collapsed into it, and the destruction is happening either way. FALSE means nothing was queued: an earlier attempt for this same retirement finished or failed today. The project stays due and the next daily sweep re-enqueues it, but nothing is running now. |
| `nodeId` | `string` | yes | The project's id (its node id). |
| `slug` | `string` | yes | The project's slug. |

### `GET /v1/projects/{nodeId}/references`

Every use of the things you name — a table, a field, a type, a config key, a relation, a vocabulary, an event type, a flow, a flow's input or output, a step's output: which step uses it (with its place in the flow's outline) or which endpoint, schedule, trigger or declaration does, in which role, at which configuration path, and how sure the platform is. Ask before renaming or removing anything. Up to 20 things per request; filter by `role` or `certainty`. Revalidate with `If-None-Match`: an unchanged project answers 304. For one entry per flow read `GET /v1/projects/{nodeId}/map`; for the element web read `GET /v1/projects/{nodeId}/connections`; for one flow's shape read `GET /v1/flows/{id}/outline`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `of` | `string \| string[]` | yes | The things to list the uses of, one to 20 (repeat `of`). Name each by key — `table:book`, `field:review.stars`, `type:Review`, `type-field:Review.stars`, `config:club`, `config:club.digestHour`, `relation:review-of-book`, `vocabulary:genre`, `event-type:review.added`, `flow:book-card`, `flow-input:book-card.id`, `flow-output:book-card.card`, `step-output:book-card.reviews`, `endpoint:<key>`, `schedule:<key>`, `trigger:<key>` — or by the element ref the connections answer carries (`table:<id>`). A value is read as a key first, then as an id. |
| `role` | `"starts" \| "invokes" \| "reads" \| "filters" \| "sorts" \| "projects" \| "writes" \| "creates" \| "deletes" \| "traverses" \| "links" \| "unlinks" \| "tags" \| "emits" \| "listens" \| "declares" \| "binds" \| "serves" \| "starts" \| "invokes" \| "reads" \| "filters" \| "sorts" \| "projects" \| "writes" \| "creates" \| "deletes" \| "traverses" \| "links" \| "unlinks" \| "tags" \| "emits" \| "listens" \| "declares" \| "binds" \| "serves"[]` | no | Keep only uses in these roles (repeat `role`). The count then counts what is kept. |
| `certainty` | `"declared" \| "typed" \| "named" \| "whole" \| "declared" \| "typed" \| "named" \| "whole"[]` | no | Keep only uses this sure (repeat `certainty`): `declared` and `typed` are certain; `named` and `whole` are the platform's best reading. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `string` | yes | The structure version the index was computed at. |
| `subjects` | `object[]` | yes | One answer per `of`, in the order asked. |

Each item of `subjects`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `of` | `string` | yes | The ref as asked. |
| `unknown` | `false` | yes | False: the subject exists. |
| `subject` | `object` | no | The thing whose uses are listed. |
| `count` | `integer` | no | How many uses there are, before any cut. |
| `truncated` | `boolean` | no | True when the list was cut at the platform's limit; narrow with `role` or `certainty` to see the rest. |
| `uses` | `object[]` | no | Every use, ordered by flow, then where the step sits in it, then path; non-step users after the flows. |

### `POST /v1/projects/{nodeId}/restore`

Bring a retired project back before its `purgeAfter`: its node, keys, schedules and sources come back as they were. A retired project does not count against the organization's plan, so a plan already at its limit on projects refuses the restore (`402 PLAN_LIMIT_REACHED`). Retire with `DELETE /v1/projects/{nodeId}`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `restored` | `true` | yes | Always `true` — the project is live again. |
| `nodeId` | `string` | yes | The restored project's id (its node id). |
| `slug` | `string` | yes | The restored project's slug. |
| `subdomain` | `string` | yes | The address label the project's own API is served under again. A label, not a host — its URL is `baseUrl` on `GET /v1/projects/{nodeId}`. |

### `POST /v1/projects/{nodeId}/rewind`

Put every record, link and term changed after `at` back to how it was then — a point-in-time restore for this project only. A row that cannot go back is skipped and named in `refusedRows`. `at` lies inside `kept-for.row-history-days` and no earlier than the project's oldest history (422 `REWIND_BEFORE_HISTORY`, with `details.earliest`); at most `runs.rewind-rows` rows (422 `REWIND_TOO_LARGE` — choose a later time). A rewind that would put the project's records back into a table converted to person-owned since is refused whole (409 `RESTORE_CROSSES_OWNER_CONVERSION`). `at` is compared with each write's time, not its commit, so pick a time a minute before the trouble. Mail, requests and runs started since are not reversed. Send `validateOnly: true` first: it tries the rewind, rolls it back and answers the same counts with `restored` 0. The rewind is recorded, so a later rewind to just before it reverses it. OWNER.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's node id. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `at` | `string` | yes | The time to rewind to (ISO 8601). Inside the history window, and in the past. |
| `validateOnly` | `boolean` | no | Answer how many rows would go back and write nothing. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `applied` | `boolean` | yes | Whether anything was written. False on `validateOnly`. |
| `at` | `string` | yes | The time rewound to. |
| `planned` | `integer` | yes | Records, links and terms changed since then, each once. |
| `restored` | `integer` | yes | Rows put back. 0 on `validateOnly`. |
| `refused` | `integer` | yes | Rows skipped because they cannot go back. |
| `refusedRows` | `object[]` | yes | Up to 20 rows skipped, and why. |
| `notReversed` | `object` | yes | Rows removed since then that no rewind puts back, counted by kind: `record.files.removed`, `record.references.removed`, `record.holds.removed`, `record.grants.removed`. |

Each item of `refusedRows`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `row` | `string` | yes | The row, as `record:<id>`, `link:<id>` or `term:<recordId>\|<termId>`. |
| `why` | `"changed" \| "in-use" \| "conflict"` | yes | `in-use`: a record created since that files, references, holds or stream events still name. `conflict`: putting it back collides with a row there now, or names a record or term that is gone. |

### `GET /v1/projects/{nodeId}/settings`

The project's spend ceilings — per end user, design-time, the public spend cap that bounds what calls to its public endpoints may cost per UTC day, and the daily limit for what its schedules and triggers may cost — the warning threshold, its member-wallet settings (whether members hold their own wallets, and the joining and periodic grants), the describer switch, its test-user settings (how many test users it may hold, and whether a start for everyone reaches them), what design-time work has cost in the current window, what public calls and what schedules and triggers have cost today, the most one user has spent in the user limit's window, and, asked with `include=search-profiles`, the project's search profiles (`searchProfiles`: one per key, the default, the tables on each, and what the engine would create as the default). Change the settings with `PATCH` on this path; the search profiles with `/v1/search-profiles` or `POST /v1/projects/{nodeId}/document`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `include` | `"search-profiles"` | no | `search-profiles` adds `searchProfiles`: the project's search profiles, the default, the tables on each and the engine default. It reads every search profile and table, so ask for it on purpose. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `userLimit` | `object \| null` | yes | How much one end user may spend per window (`project.credits.userLimit`). Null: no limit. |
| `designLimit` | `object \| null` | yes | How much design-time work — authoring and previewing, as opposed to what your end users cost — may spend per window. Null: no limit. |
| `publicEndpointsLimit` | `object \| null` | yes | What calls to the project's public endpoints (`auth: "none"`) may spend per UTC day (`project.credits.publicEndpointsLimit`). Null: no daily limit; public calls are then bounded by their rate limits and the wallet alone. |
| `automaticRunsLimit` | `object \| null` | yes | What the project's schedules and triggers may spend per UTC day (`project.credits.automaticRunsLimit`). Null: no daily limit; the wallet alone bounds them. |
| `designLimitWarnPercent` | `integer \| null` | yes | Warn the project's operators when design-time spend passes this share of `designLimit`, in whole percent. Null = no warning. It watches `designLimit` only — `userLimit` raises no warning. The limits refuse at 100% regardless. |
| `memberWallets` | `object \| null` | yes | Whether each member holds their own wallet in the project, and the grants made to it (`project.credits.memberWallets`). On: a signed-in member's usage is paid from their wallet and refused when it is empty, and `userLimit` is not applied to them. Null: off, every member's usage is paid from the wallet the project is paid from. |
| `testUserLimit` | `integer \| null` | yes | How many test users the project may hold, 1–100. Null means the default, 20. Making one past it is refused 422 `TEST_USER_LIMIT`; a lower number deletes nobody and refuses new ones until fewer remain. |
| `testUsersInStarts` | `boolean` | yes | Whether a `flow.start-per-person` over the whole project (`people.kind: "project"`) also starts a run for each of the project's test users, paid by the project as every started run is. Off (the default): it starts real people only and says how many test users it left out. Turn it on while you test with test users, and off (or delete them) before real people use the project. |
| `describerEnabled` | `boolean` | yes | Whether the platform keeps this project's element descriptions current (`GET /v1/descriptions`). Off keeps what exists and adds nothing: new elements are not placed in features, and no words are written for a feature's picture. The platform pays for descriptions. Defaults on. |
| `placingEnabled` | `boolean` | yes | Whether the platform puts each flow, table, vocabulary and event type nobody placed into the feature it fits best (`GET /v1/features`). Off, what nobody placed stays under no feature; homes that exist are kept. Placing also waits while `describerEnabled` is off. The platform pays for placing. Defaults on. |
| `placingPlatformEnabled` | `boolean` | yes | The platform's own switch for placing. Off, nothing is placed in any project, whatever `placingEnabled` says. Read-only here. |
| `designSpend` | `object \| null` | yes | What design-time work has already cost in the current `designLimit.per` window — the figure `designLimit` is enforced against, measured whether or not a limit is set. Null when the measurement could not be read this time; the settings themselves are still current. |
| `publicSpend` | `object \| null` | yes | What calls to the project's public endpoints have cost since 00:00 UTC today — the figure `publicEndpointsLimit` is enforced against, measured whether or not a cap is set. Null when the measurement could not be read this time; the settings themselves are still current. |
| `automaticSpend` | `object \| null` | yes | What the project's schedules and triggers have cost since 00:00 UTC today — the figure `automaticRunsLimit` is enforced against, measured whether or not a limit is set. Null when the measurement could not be read this time; the settings themselves are still current. |
| `userSpend` | `object \| null` | yes | The most one user spent in the current `userLimit.per` window — the figure nearest `userLimit`, measured whether or not a limit is set. Null when the measurement could not be read this time. |
| `sources` | `object` | yes | For each `project.credits` setting, whether this project set it (`set-here`) or the platform default stands (`platform-default`: no limit, wallets off, no grant). |
| `searchProfiles` | `object \| null` | no | The project's search profiles (`project.ai.searchProfiles`), answered only when asked with `include=search-profiles`. Null when they could not be read this time; the settings themselves are still current. |

### `PATCH /v1/projects/{nodeId}/settings`

Change the project's credits settings as `project.credits` names them (`userLimit`, `publicEndpointsLimit`, `memberWallets`, each stated whole, null for off), the design-time ceiling and its warning threshold, the describer switch, or the test-user settings (`testUserLimit`, how many test users it may hold; `testUsersInStarts`, whether a start for everyone reaches them); absent keys stay as they are. Answers what `GET` on this path answers, without `searchProfiles`. `publicEndpointsLimit` is the most calls to public endpoints (`auth: none` on `/v1/api-endpoints`) may spend per UTC day: null is no daily limit, and `credits: 0` refuses every public call. A stated `memberWallets` is applied to the members' wallets moments after the save, by a queued run: null returns every member's balance to the wallet the project is paid from and closes the wallets; one member's grant is `POST …/members/{userId}/credits`. The same settings in a document: `POST /v1/projects/{nodeId}/document`. The descriptions the describer writes are `GET /v1/descriptions?project=`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `userLimit` | `object \| null` | no | Absent leaves it unchanged. Stated, it is whole: credits and window. ⚠️ Null REMOVES the limit (unlimited); `{ credits: 0 }` blocks every billable action. The two look similar in a form and are opposites. |
| `designLimit` | `object \| null` | no | Absent leaves it unchanged. Stated, it is whole: credits and window. ⚠️ Null REMOVES the limit (unlimited); `{ credits: 0 }` blocks all design-time work. The two look similar in a form and are opposites. |
| `publicEndpointsLimit` | `object \| null` | no | Absent leaves it unchanged. `{ credits, per: day }` sets the most that calls to public endpoints may spend per UTC day; `credits: 0` refuses every public call. Null clears it: public calls then have no daily limit. |
| `automaticRunsLimit` | `object \| null` | no | Absent leaves it unchanged. `{ credits, per: day }` sets the most the project's schedules and triggers may spend per UTC day; `credits: 0` starts none of them. Null clears it: they then have no daily limit. |
| `designLimitWarnPercent` | `integer \| null` | no | Absent leaves it unchanged; null turns the warning off. Whole percent of `designLimit`, 1–100. |
| `memberWallets` | `object \| null` | no | Absent leaves it unchanged. Stated, the wallets are on and the grants are whole: a grant left out is none. Null turns them off: every member wallet's balance returns to the wallet the project is paid from and the wallets close; the grants are kept for when they are turned on again. |
| `describerEnabled` | `boolean` | no | Absent leaves it unchanged. Turn the platform's describer on or off for this project — what `GET /v1/descriptions` reads. |
| `placingEnabled` | `boolean` | no | Absent leaves it unchanged. Turn on or off the platform placing this project's unplaced elements into its features. Homes that exist are kept either way. |
| `testUserLimit` | `integer \| null` | no | Absent leaves it unchanged; null returns to the default, 20. How many test users the project may hold, 1–100. |
| `testUsersInStarts` | `boolean` | no | Absent leaves it unchanged. On: a start for everyone in the project also reaches its test users. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `userLimit` | `object \| null` | yes | How much one end user may spend per window (`project.credits.userLimit`). Null: no limit. |
| `designLimit` | `object \| null` | yes | How much design-time work — authoring and previewing, as opposed to what your end users cost — may spend per window. Null: no limit. |
| `publicEndpointsLimit` | `object \| null` | yes | What calls to the project's public endpoints (`auth: "none"`) may spend per UTC day (`project.credits.publicEndpointsLimit`). Null: no daily limit; public calls are then bounded by their rate limits and the wallet alone. |
| `automaticRunsLimit` | `object \| null` | yes | What the project's schedules and triggers may spend per UTC day (`project.credits.automaticRunsLimit`). Null: no daily limit; the wallet alone bounds them. |
| `designLimitWarnPercent` | `integer \| null` | yes | Warn the project's operators when design-time spend passes this share of `designLimit`, in whole percent. Null = no warning. It watches `designLimit` only — `userLimit` raises no warning. The limits refuse at 100% regardless. |
| `memberWallets` | `object \| null` | yes | Whether each member holds their own wallet in the project, and the grants made to it (`project.credits.memberWallets`). On: a signed-in member's usage is paid from their wallet and refused when it is empty, and `userLimit` is not applied to them. Null: off, every member's usage is paid from the wallet the project is paid from. |
| `testUserLimit` | `integer \| null` | yes | How many test users the project may hold, 1–100. Null means the default, 20. Making one past it is refused 422 `TEST_USER_LIMIT`; a lower number deletes nobody and refuses new ones until fewer remain. |
| `testUsersInStarts` | `boolean` | yes | Whether a `flow.start-per-person` over the whole project (`people.kind: "project"`) also starts a run for each of the project's test users, paid by the project as every started run is. Off (the default): it starts real people only and says how many test users it left out. Turn it on while you test with test users, and off (or delete them) before real people use the project. |
| `describerEnabled` | `boolean` | yes | Whether the platform keeps this project's element descriptions current (`GET /v1/descriptions`). Off keeps what exists and adds nothing: new elements are not placed in features, and no words are written for a feature's picture. The platform pays for descriptions. Defaults on. |
| `placingEnabled` | `boolean` | yes | Whether the platform puts each flow, table, vocabulary and event type nobody placed into the feature it fits best (`GET /v1/features`). Off, what nobody placed stays under no feature; homes that exist are kept. Placing also waits while `describerEnabled` is off. The platform pays for placing. Defaults on. |
| `placingPlatformEnabled` | `boolean` | yes | The platform's own switch for placing. Off, nothing is placed in any project, whatever `placingEnabled` says. Read-only here. |
| `designSpend` | `object \| null` | yes | What design-time work has already cost in the current `designLimit.per` window — the figure `designLimit` is enforced against, measured whether or not a limit is set. Null when the measurement could not be read this time; the settings themselves are still current. |
| `publicSpend` | `object \| null` | yes | What calls to the project's public endpoints have cost since 00:00 UTC today — the figure `publicEndpointsLimit` is enforced against, measured whether or not a cap is set. Null when the measurement could not be read this time; the settings themselves are still current. |
| `automaticSpend` | `object \| null` | yes | What the project's schedules and triggers have cost since 00:00 UTC today — the figure `automaticRunsLimit` is enforced against, measured whether or not a limit is set. Null when the measurement could not be read this time; the settings themselves are still current. |
| `userSpend` | `object \| null` | yes | The most one user spent in the current `userLimit.per` window — the figure nearest `userLimit`, measured whether or not a limit is set. Null when the measurement could not be read this time. |
| `sources` | `object` | yes | For each `project.credits` setting, whether this project set it (`set-here`) or the platform default stands (`platform-default`: no limit, wallets off, no grant). |
| `searchProfiles` | `object \| null` | no | The project's search profiles (`project.ai.searchProfiles`), answered only when asked with `include=search-profiles`. Null when they could not be read this time; the settings themselves are still current. |

### `GET /v1/projects/{nodeId}/work`

How much the project runs now and how much waits in its queues: what a pause stops, and what starts when it is continued. Pause and continue with `PATCH /v1/projects/{nodeId}`; the runs themselves are `GET /v1/runs?project=`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, the id `POST /v1/projects` answers and every `?project=` takes. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `running` | `integer` | yes | Runs executing now, the processing of records included. |
| `waiting` | `integer` | yes | Runs and records queued and not started, and mail and outbound requests not sent yet. A record kept for later is not counted. While the project is paused they wait, and start once it is continued. |

### `GET /v1/projects/address-availability`

Whether a project address (the subdomain label) is free, and a checked alternative when it is not. Omit `project` when creating (`POST /v1/projects`); pass it when renaming (`PUT /v1/projects/{nodeId}/address`), so the project's own address answers available.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `candidate` | `string` | yes | The address label to test, e.g. "harvest". Sent raw — it is normalized (trimmed, lower-cased) server-side, and a malformed value is answered rather than rejected. |
| `project` | `string` | no | The project asking (its id, as `POST /v1/projects` answered it), when there is one. Omit it when creating. Pass it when renaming: the project's own current address then comes back available, and the project is excluded from every conflict lookup so re-claiming a label it just released is not a conflict. Supplying it requires VIEWER on that project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `candidate` | `string` | yes | The normalized label this answer is about — trimmed and lower-cased, so it may differ from what was sent. Key any client-side cache on this, not on the raw input. |
| `available` | `boolean` | yes | True when a project may claim this address. False covers every reason at once — already taken, reserved, or released so recently that routing caches may still point elsewhere. |
| `reason` | `string \| null` | yes | Why it is unavailable, in words safe to show a person. Non-null exactly when `available` is false. It never names another project. |
| `suggestion` | `string \| null` | yes | A free alternative the server actually checked, not a guess — offered for a taken, recently released, reserved or malformed name alike (a reserved `app` gets `app-2`; a name containing the platform's own brand name gets what is left without it, so `kipory-game` gets `game`). ADVISORY: true when computed and claimable by someone else a moment later — the create's own conflict response stays the authority. Null when the candidate is available, when no alternative in range is free, when the name is nothing but the platform's own brand name, or when the candidate is too malformed to derive an alternative from. |
