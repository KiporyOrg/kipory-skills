<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Search profiles

The project's search profiles (`project.ai.searchProfiles`): what their tables are indexed for (`indexedFor`), the embedding model (`model`), how records split (`splitting`) and how a search finds when it does not say (`search.findBy`). Adding keywords is free. A change that needs a new index on a table with records builds it beside the one in use (`/v1/search-index-builds`); searches switch when you say. Kept questions (`/v1/kept-questions`) check a table's search before and after.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/kept-questions`](#get-v1-kept-questions) |  |
| `POST` | [`/v1/kept-questions`](#post-v1-kept-questions) |  |
| `DELETE` | [`/v1/kept-questions/{id}`](#delete-v1-kept-questions-id) |  |
| `POST` | [`/v1/kept-questions/run`](#post-v1-kept-questions-run) |  |
| `GET` | [`/v1/search-index-builds`](#get-v1-search-index-builds) |  |
| `GET` | [`/v1/search-index-builds/{id}`](#get-v1-search-index-builds-id) |  |
| `PATCH` | [`/v1/search-index-builds/{id}`](#patch-v1-search-index-builds-id) |  |
| `DELETE` | [`/v1/search-index-builds/{id}`](#delete-v1-search-index-builds-id) |  |
| `GET` | [`/v1/search-profiles`](#get-v1-search-profiles) |  |
| `POST` | [`/v1/search-profiles`](#post-v1-search-profiles) |  |
| `GET` | [`/v1/search-profiles/{id}`](#get-v1-search-profiles-id) |  |
| `PATCH` | [`/v1/search-profiles/{id}`](#patch-v1-search-profiles-id) |  |
| `DELETE` | [`/v1/search-profiles/{id}`](#delete-v1-search-profiles-id) |  |
| `POST` | [`/v1/search-profiles/{id}/split-preview`](#post-v1-search-profiles-id-split-preview) |  |

### `GET /v1/kept-questions`

List a table's kept questions, oldest first, at most 50: each question with the record it should find. To run them: `POST /v1/kept-questions/run`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Id of the project node. Required. |
| `table` | `string` | yes | The table, by its key. Required. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `keptQuestions` | `object[]` | yes | The table's kept questions, oldest first. At most 50. |

Each item of `keptQuestions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The kept question's id. |
| `project` | `string` | yes | Id of the project node. |
| `table` | `string` | yes | The table it asks, by its key. |
| `text` | `string` | yes | The question. |
| `record` | `string` | yes | The record it should find, by id. |
| `field` | `string \| null` | yes | The searched field it reads; null for the table's default. |
| `findBy` | `"meaning" \| "keywords" \| "both" \| null` | yes | How it finds; null for the search profile's default. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

### `POST /v1/kept-questions`

Keep a question with the record it should find, on one table: `text`, `record` (a record of that table) and optionally the `field` and `findBy` it searches with. A table keeps at most 50 (`KEPT_QUESTIONS_FULL`); a record of another table is refused (`KEPT_QUESTION_RECORD_NOT_IN_TABLE`). With `validateOnly: true` it answers whether it would be kept, writing nothing. To run the kept questions: `POST /v1/kept-questions/run`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Id of the project node. |
| `table` | `string` | yes | The table it asks, by its key. |
| `text` | `string` | yes | The question, as a search would ask it. |
| `record` | `string` | yes | The record it should find, by id: a record of the same table. |
| `field` | `string` | no | The searched field to read. Omit for the table's default. |
| `findBy` | `"meaning" \| "keywords" \| "both"` | no | How it finds. Omit for the search profile's default. |
| `validateOnly` | `boolean` | no | Check this body and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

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

**Response `201`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The kept question's id. |
| `project` | `string` | yes | Id of the project node. |
| `table` | `string` | yes | The table it asks, by its key. |
| `text` | `string` | yes | The question. |
| `record` | `string` | yes | The record it should find, by id. |
| `field` | `string \| null` | yes | The searched field it reads; null for the table's default. |
| `findBy` | `"meaning" \| "keywords" \| "both" \| null` | yes | How it finds; null for the search profile's default. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

### `DELETE /v1/kept-questions/{id}`

Delete one kept question. With `?validateOnly=true` it answers whether it would be deleted, writing nothing. A table's kept questions: `GET /v1/kept-questions?project=&table=`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The kept question's id, as returned when it was created or listed. |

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

### `POST /v1/kept-questions/run`

Run a table's kept questions: where each one's record stands on the index searches use (`index: live`), or on that one and the table's other index (`index: both`) — the new one being built, or the old one kept after a switch. A deleted record answers `record-gone`, neither better nor worse. `price` says what the run costs, one embedding per question per model, charged as searches are; `validateOnly: true` answers the price alone, running nothing. One question by hand: `POST /v1/records/compare-search`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Id of the project node. |
| `table` | `string` | yes | The table, by its key. |
| `index` | `"live" \| "both"` | yes | `live`: the index searches use. `both`: that one and the table's other index, the new one being built or the old one kept after a switch. |
| `validateOnly` | `boolean` | no | Check this run and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `price` | `object` | yes | What the run costs. `validateOnly: true` answers this alone, running nothing. |
| `other` | `object \| null` | yes | The table's other index; null with `index: live` or none. |
| `questions` | `object[]` | yes | Each kept question with where its record stands. Empty with `validateOnly`. |

Each item of `questions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The kept question. |
| `text` | `string` | yes | The question. |
| `record` | `string` | yes | The record it should find. |
| `live` | `object` | yes | On the index in use. |
| `other` | `object` | no | On the other index, when one was asked. |

### `GET /v1/search-index-builds`

List a project's builds of a new search index: every one still being built or ready, and every switched one whose old index is kept for going back, each with its tables' progress, its estimate and its state. One build: `GET /v1/search-index-builds/{id}`. A search profile's read names its own (`build`, `kept`).

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Id of the project node whose builds to list. Required. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `builds` | `object[]` | yes | Every build of the project still open, and every switched one whose old index is kept. At most two per search profile. |

Each item of `builds`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The build's id. |
| `project` | `string` | yes | Id of the project node. |
| `searchProfileId` | `string` | yes | The search profile the new index belongs to, by id. |
| `state` | `"building" \| "ready" \| "switching" \| "switched" \| "discarded" \| "went-back" \| "expired"` | yes | `building`: records are being written into the new index; searches use the old one. `ready`: every table is written; searches still use the old one until the switch, by itself or by a person (`switchWhenReady`). `switching`: the switch is being made. `switched`: searches use the new index; the old one is kept until `keepUntil` for going back. `discarded` and `went-back`: the new index is being removed. `expired`: the old index kept for going back was given up and is being removed. |
| `change` | `object` | yes | What the new index changes: the search profile's model or split, one table's title, or tables moving to this search profile. |
| `switchWhenReady` | `boolean` | yes | True when searches move to the new index by themselves once it is ready (`indexSwitch: "when-ready"`, the default); false when they wait for a person. |
| `held` | `object \| null` | yes | Set when a build that switches by itself waits for a person instead: switch it with `PATCH` (`search-broken`: change the stored search first) or discard it with `DELETE /v1/search-index-builds/{id}`. Only those end the wait. Null otherwise. |
| `stoppedReason` | `"no-credits" \| "project-retired" \| "model-unserved" \| null` | yes | Why filling stopped, or null while it goes on. |
| `version` | `integer` | yes | Increments on every change to the build. Send it back on `PATCH /v1/search-index-builds/{id}`; a stale one is 409 `VERSION_CONFLICT`. |
| `tables` | `object[]` | yes | Each table, with how far it has come. |
| `model` | `object` | yes | The models on each side; null for keywords only. |
| `startedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `readyAt` | `string \| null` | yes | When every table was written; null before. |
| `switchedAt` | `string \| null` | yes | When searches moved to the new index; null before. |
| `keepUntil` | `string \| null` | yes | After a switch: until when you can go back to the old index. Null before a switch. |
| `keptDays` | `integer` | yes | How many days after a switch the old index is kept for going back. |
| `estimate` | `object` | yes | What the build was estimated to cost when it started. |

### `GET /v1/search-index-builds/{id}`

Read one build of a new search index: what changes (`change`), how far each table has come (`tables`), what it was estimated to cost, whether it switches by itself (`switchWhenReady`), why it waits for a person instead (`held`) or stopped if it did, and after a switch until when you can go back (`keepUntil`). Every build of a project: `GET /v1/search-index-builds?project=`. To compare one question on both indexes: `POST /v1/records/compare-search`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The search index build's id, as returned when it was created or listed. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The build's id. |
| `project` | `string` | yes | Id of the project node. |
| `searchProfileId` | `string` | yes | The search profile the new index belongs to, by id. |
| `state` | `"building" \| "ready" \| "switching" \| "switched" \| "discarded" \| "went-back" \| "expired"` | yes | `building`: records are being written into the new index; searches use the old one. `ready`: every table is written; searches still use the old one until the switch, by itself or by a person (`switchWhenReady`). `switching`: the switch is being made. `switched`: searches use the new index; the old one is kept until `keepUntil` for going back. `discarded` and `went-back`: the new index is being removed. `expired`: the old index kept for going back was given up and is being removed. |
| `change` | `object` | yes | What the new index changes: the search profile's model or split, one table's title, or tables moving to this search profile. |
| `switchWhenReady` | `boolean` | yes | True when searches move to the new index by themselves once it is ready (`indexSwitch: "when-ready"`, the default); false when they wait for a person. |
| `held` | `object \| null` | yes | Set when a build that switches by itself waits for a person instead: switch it with `PATCH` (`search-broken`: change the stored search first) or discard it with `DELETE /v1/search-index-builds/{id}`. Only those end the wait. Null otherwise. |
| `stoppedReason` | `"no-credits" \| "project-retired" \| "model-unserved" \| null` | yes | Why filling stopped, or null while it goes on. |
| `version` | `integer` | yes | Increments on every change to the build. Send it back on `PATCH /v1/search-index-builds/{id}`; a stale one is 409 `VERSION_CONFLICT`. |
| `tables` | `object[]` | yes | Each table, with how far it has come. |
| `model` | `object` | yes | The models on each side; null for keywords only. |
| `startedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `readyAt` | `string \| null` | yes | When every table was written; null before. |
| `switchedAt` | `string \| null` | yes | When searches moved to the new index; null before. |
| `keepUntil` | `string \| null` | yes | After a switch: until when you can go back to the old index. Null before a switch. |
| `keptDays` | `integer` | yes | How many days after a switch the old index is kept for going back. |
| `estimate` | `object` | yes | What the build was estimated to cost when it started. |

Each item of `tables`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `table` | `string` | yes | The table, by its key. |
| `done` | `integer` | yes | Records written into the new index. |
| `of` | `integer` | yes | Records the new index should hold. |
| `failed` | `integer` | yes | Records that could not be written after their retries. They do not hold the switch back. |
| `complete` | `boolean` | yes | True when no record is left to write for this table. |

### `PATCH /v1/search-index-builds/{id}`

Move a build: `live: "new"` switches every table of it to the new index at once, refused with `SEARCH_INDEX_NOT_READY` until every table is written; `live: "old"` goes back to the old index within 7 days of a switch (`SEARCH_INDEX_BACK_EXPIRED` after), writing again only the records changed since, and removes the newer index; `switchWhenReady` says whether it switches by itself once ready: `true` on a ready build runs the kept questions of its tables (charged) and then switches, and is refused on a `held` build. An EDITOR may change `switchWhenReady` while the build is being written; `live`, and `switchWhenReady: true` on a ready build, need ADMIN. A build `held` for `search-broken` cannot be switched until the stored search it names is changed. Send exactly one. Requires the build's `version`; a stale one is 409 `VERSION_CONFLICT`. Switch pressed twice changes nothing the second time; Back removes the build, so a second press is 404. Back is refused while a newer build of the search profile is open (`SEARCH_INDEX_BUILD_OPEN`): discard that one first. With `validateOnly: true` it answers whether the move would be taken, writing nothing. To discard a build that has not switched: `DELETE /v1/search-index-builds/{id}`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The search index build's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `integer` | yes | The build's `version` as you last read it. REQUIRED: a stale one is 409 `VERSION_CONFLICT`. |
| `live` | `"new" \| "old"` | no | `new` switches every table of the build to the new index at once; refused with `SEARCH_INDEX_NOT_READY` before it is ready. `old` goes back to the kept index within 7 days of a switch; only records changed since are written again. Switch pressed twice changes nothing the second time; after Back the build is gone, so a second Back is 404. |
| `switchWhenReady` | `boolean` | no | True: switch by itself once ready; on a build that is ready already, the kept questions run (charged) and it switches soon after. Refused while the build is `held`: switch or discard it. False: wait for someone to switch. |
| `validateOnly` | `boolean` | no | Check this move against the stored build and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `id`, `project`, `searchProfileId`, `state`, `change`, `switchWhenReady`, `held`, `stoppedReason`, `version`, `tables`, `model`, `startedAt`, `readyAt`, `switchedAt`, `keepUntil`, `keptDays`, `estimate`, `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The build's id. |
| `project` | `string` | yes | Id of the project node. |
| `searchProfileId` | `string` | yes | The search profile the new index belongs to, by id. |
| `state` | `"building" \| "ready" \| "switching" \| "switched" \| "discarded" \| "went-back" \| "expired"` | yes | `building`: records are being written into the new index; searches use the old one. `ready`: every table is written; searches still use the old one until the switch, by itself or by a person (`switchWhenReady`). `switching`: the switch is being made. `switched`: searches use the new index; the old one is kept until `keepUntil` for going back. `discarded` and `went-back`: the new index is being removed. `expired`: the old index kept for going back was given up and is being removed. |
| `change` | `object` | yes | What the new index changes: the search profile's model or split, one table's title, or tables moving to this search profile. |
| `switchWhenReady` | `boolean` | yes | True when searches move to the new index by themselves once it is ready (`indexSwitch: "when-ready"`, the default); false when they wait for a person. |
| `held` | `object \| null` | yes | Set when a build that switches by itself waits for a person instead: switch it with `PATCH` (`search-broken`: change the stored search first) or discard it with `DELETE /v1/search-index-builds/{id}`. Only those end the wait. Null otherwise. |
| `stoppedReason` | `"no-credits" \| "project-retired" \| "model-unserved" \| null` | yes | Why filling stopped, or null while it goes on. |
| `version` | `integer` | yes | Increments on every change to the build. Send it back on `PATCH /v1/search-index-builds/{id}`; a stale one is 409 `VERSION_CONFLICT`. |
| `tables` | `object[]` | yes | Each table, with how far it has come. |
| `model` | `object` | yes | The models on each side; null for keywords only. |
| `startedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `readyAt` | `string \| null` | yes | When every table was written; null before. |
| `switchedAt` | `string \| null` | yes | When searches moved to the new index; null before. |
| `keepUntil` | `string \| null` | yes | After a switch: until when you can go back to the old index. Null before a switch. |
| `keptDays` | `integer` | yes | How many days after a switch the old index is kept for going back. |
| `estimate` | `object` | yes | What the build was estimated to cost when it started. |
| `touched` | `object[]` | yes | Rows of OTHER resources whose `version` this write moved, with the version each holds now. Empty when the write moved only the resource it addressed. Update the copies you hold before their next PATCH. |

Each item of `tables`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `table` | `string` | yes | The table, by its key. |
| `done` | `integer` | yes | Records written into the new index. |
| `of` | `integer` | yes | Records the new index should hold. |
| `failed` | `integer` | yes | Records that could not be written after their retries. They do not hold the switch back. |
| `complete` | `boolean` | yes | True when no record is left to write for this table. |

Each item of `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `resource` | `string` | yes | Which design resource the row belongs to, spelled as the bootstrap read spells its sections — `tables`, `types`, `relations`, … — or, for `terms`, which the bootstrap does not carry, as its route does (`/v1/terms/{id}`). |
| `id` | `string` | yes | The row's id. |
| `version` | `integer` | yes | The row's optimistic-lock version AFTER this write. Replace the version you cached for this row with it; a PATCH sent with the old one is refused with 409. |

Shape 2, with `ok`, `diagnostics`, `complete`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |
| `derived` | `object` | no | With `live: "old"` and the move accepted: what going back writes again. |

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

### `DELETE /v1/search-index-builds/{id}`

Discard a build that has not switched: searches never left the old index, and the new one is removed, and the build with it: a second press is 404. Refused (409) after a switch: go back with `PATCH /v1/search-index-builds/{id}` and `live: "old"` instead. With `?validateOnly=true` it answers whether it would be refused, writing nothing.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The search index build's id, as returned when it was created or listed. |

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

### `GET /v1/search-profiles`

List a project's search profiles, each with what it is indexed for, its model, how records split and how its searches find, with whether you may delete it now (`canDelete`) and, when you may not, why (`deleteRefusal`). For the whole project's configuration in one read, `GET /v1/bootstrap` (its `project` section's `searchProfiles`) or `GET /v1/projects/{nodeId}/document`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Id of the project node whose search profiles to list. Required. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `searchProfiles` | `object[]` | yes | Every search profile in the project. |

Each item of `searchProfiles`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of this search profile. It stays the same when a new index is switched to. |
| `project` | `string` | yes | Id of the project node that owns this search profile. |
| `key` | `string` | yes | The search profile's key — the key `project.ai.searchProfiles` and a table's `uses.search.profile` name. Immutable — change the display text through `label` instead. |
| `label` | `string \| null` | yes | Display text, or null if none was set. |
| `version` | `integer` | yes | Increments on every write to this row, a switch to a new index included. Send it back on `PATCH /v1/search-profiles/{id}`; it is refused with 409 `VERSION_CONFLICT` if someone else changed the search profile since you read it. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | yes | What the tables on this profile are indexed for: `meaning-and-keywords`, `meaning` or `keywords`. |
| `model` | `string \| null` | yes | Id of the embedding model of the index searches use. Null when the profile is for keywords only, which use no model. While a new index is built for another model, this stays the old one until the switch. |
| `modelDisplayName` | `string \| null` | yes | Display name of that model. Null with no model, or when the model is no longer in the catalog. |
| `longestText` | `integer \| null` | yes | The longest text the model reads, in tokens. Null with no model, or when the catalog does not say. |
| `splitting` | `"whole" \| object` | yes | How records on this profile are split: `whole`, or `{ by: structure, longest }`. Changing it on a profile a table uses builds a new index beside the one in use. |
| `search` | `object` | yes | How a search on these tables finds when it does not say. |
| `searchFieldsPerTable` | `integer` | yes | How many fields of one table on this search profile may be marked `search`. Marking more is refused with `USES_SEARCH_FIELDS_OVER_LIMIT`. |
| `isDefault` | `boolean` | yes | Whether a table's search that names no search profile uses this one (the document's `project.ai.defaultSearchProfile`). At most one search profile per project is the default. |
| `usedByTableCount` | `integer` | yes | How many searchable tables point at this search profile. Deleting a search profile that is still in use is refused. |
| `deleteRefusal` | `object \| null` | yes | Why deleting this search profile would be refused right now, in the delete's own words — or null when nothing about the search profile stands in the way. Null does not mean YOU may delete it: the delete also needs the ADMIN role and a project that is not retired, which the listing's `canDelete` folds in. |
| `build` | `object \| null` | yes | A new index being built for this profile, beside the one searches use. Null when none. `GET /v1/search-index-builds/{id}` has every table. |
| `kept` | `object \| null` | yes | The old index, kept after a switch for going back. Null when none. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `canDelete` | `boolean` | yes | True when you may delete this search profile right now: `deleteRefusal` is null, your role on the project is ADMIN or above, and the project is not retired. A UI affordance, not a permission — the delete re-checks on the server. |

### `POST /v1/search-profiles`

Create a search profile: `indexedFor`, `model`, `splitting` and `search`, as `project.ai.searchProfiles` spells them. Left out, it is indexed for meaning and keywords, splits by structure into pieces of at most 512 tokens, and searches find by meaning without reranking; only a profile for keywords needs no `model`. `search.rerank: true` has a second model reorder the best results of each search that does not say otherwise, and each such search costs credits. With `validateOnly: true` it answers whether the create would be taken, writing nothing. Several rows at once: `POST /v1/projects/{nodeId}/document` (the `project.ai.searchProfiles` section; `/document/plan` to preview).

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Id of the project node that will own the search profile. |
| `key` | `string` | yes | The search profile's key. Permanent — to change what people read, set `label`. Lowercase letters and digits in words joined by single dashes, like `rock-pool`, up to 64 characters. |
| `label` | `string \| null` | no | Optional display text. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | no | What the tables on this profile are indexed for: `meaning-and-keywords`, `meaning` or `keywords`. Left out: `meaning-and-keywords`. |
| `model` | `string` | no | Id of the embedding model to use — one `GET /v1/ai-models?type=embedding` lists. Required unless `indexedFor` is `keywords`, which uses none and refuses one. |
| `isDefault` | `boolean` | no | Make this the search profile a table's search uses when it names none. Setting it moves the default off whichever search profile currently holds it. |
| `splitting` | `"whole" \| object` | no | How every table on this profile splits its records: `whole`, or `{ by: structure, longest }` with `longest` from 50 to the model's longest text. Left out: by structure, 512 tokens. |
| `search` | `object` | no | How a search on these tables finds, and whether it reranks, when it does not say. Left out: by `meaning` without reranking, or by `keywords` on a profile for keywords only. |
| `validateOnly` | `boolean` | no | Check this body and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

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

**Response `201`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of this search profile. It stays the same when a new index is switched to. |
| `project` | `string` | yes | Id of the project node that owns this search profile. |
| `key` | `string` | yes | The search profile's key — the key `project.ai.searchProfiles` and a table's `uses.search.profile` name. Immutable — change the display text through `label` instead. |
| `label` | `string \| null` | yes | Display text, or null if none was set. |
| `version` | `integer` | yes | Increments on every write to this row, a switch to a new index included. Send it back on `PATCH /v1/search-profiles/{id}`; it is refused with 409 `VERSION_CONFLICT` if someone else changed the search profile since you read it. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | yes | What the tables on this profile are indexed for: `meaning-and-keywords`, `meaning` or `keywords`. |
| `model` | `string \| null` | yes | Id of the embedding model of the index searches use. Null when the profile is for keywords only, which use no model. While a new index is built for another model, this stays the old one until the switch. |
| `modelDisplayName` | `string \| null` | yes | Display name of that model. Null with no model, or when the model is no longer in the catalog. |
| `longestText` | `integer \| null` | yes | The longest text the model reads, in tokens. Null with no model, or when the catalog does not say. |
| `splitting` | `"whole" \| object` | yes | How records on this profile are split: `whole`, or `{ by: structure, longest }`. Changing it on a profile a table uses builds a new index beside the one in use. |
| `search` | `object` | yes | How a search on these tables finds when it does not say. |
| `searchFieldsPerTable` | `integer` | yes | How many fields of one table on this search profile may be marked `search`. Marking more is refused with `USES_SEARCH_FIELDS_OVER_LIMIT`. |
| `isDefault` | `boolean` | yes | Whether a table's search that names no search profile uses this one (the document's `project.ai.defaultSearchProfile`). At most one search profile per project is the default. |
| `usedByTableCount` | `integer` | yes | How many searchable tables point at this search profile. Deleting a search profile that is still in use is refused. |
| `deleteRefusal` | `object \| null` | yes | Why deleting this search profile would be refused right now, in the delete's own words — or null when nothing about the search profile stands in the way. Null does not mean YOU may delete it: the delete also needs the ADMIN role and a project that is not retired, which the listing's `canDelete` folds in. |
| `build` | `object \| null` | yes | A new index being built for this profile, beside the one searches use. Null when none. `GET /v1/search-index-builds/{id}` has every table. |
| `kept` | `object \| null` | yes | The old index, kept after a switch for going back. Null when none. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `touched` | `object[]` | yes | Rows of OTHER resources whose `version` this write moved, with the version each holds now. Empty when the write moved only the resource it addressed. Update the copies you hold before their next PATCH. |

Each item of `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `resource` | `string` | yes | Which design resource the row belongs to, spelled as the bootstrap read spells its sections — `tables`, `types`, `relations`, … — or, for `terms`, which the bootstrap does not carry, as its route does (`/v1/terms/{id}`). |
| `id` | `string` | yes | The row's id. |
| `version` | `integer` | yes | The row's optimistic-lock version AFTER this write. Replace the version you cached for this row with it; a PATCH sent with the old one is refused with 409. |

### `GET /v1/search-profiles/{id}`

Read one search profile: what it is indexed for (`indexedFor`), its `model` and the longest text that reads, how records split (`splitting`), how a search finds and whether it reranks when it does not say (`search.findBy`, `search.rerank`), how many fields of one table may be marked `search` (`searchFieldsPerTable`), a new index being built for it (`build`) or an old one kept for going back (`kept`), and its `version` lock. Every search profile at once: `GET /v1/search-profiles?project=`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The search profile's id, as returned when it was created or listed. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of this search profile. It stays the same when a new index is switched to. |
| `project` | `string` | yes | Id of the project node that owns this search profile. |
| `key` | `string` | yes | The search profile's key — the key `project.ai.searchProfiles` and a table's `uses.search.profile` name. Immutable — change the display text through `label` instead. |
| `label` | `string \| null` | yes | Display text, or null if none was set. |
| `version` | `integer` | yes | Increments on every write to this row, a switch to a new index included. Send it back on `PATCH /v1/search-profiles/{id}`; it is refused with 409 `VERSION_CONFLICT` if someone else changed the search profile since you read it. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | yes | What the tables on this profile are indexed for: `meaning-and-keywords`, `meaning` or `keywords`. |
| `model` | `string \| null` | yes | Id of the embedding model of the index searches use. Null when the profile is for keywords only, which use no model. While a new index is built for another model, this stays the old one until the switch. |
| `modelDisplayName` | `string \| null` | yes | Display name of that model. Null with no model, or when the model is no longer in the catalog. |
| `longestText` | `integer \| null` | yes | The longest text the model reads, in tokens. Null with no model, or when the catalog does not say. |
| `splitting` | `"whole" \| object` | yes | How records on this profile are split: `whole`, or `{ by: structure, longest }`. Changing it on a profile a table uses builds a new index beside the one in use. |
| `search` | `object` | yes | How a search on these tables finds when it does not say. |
| `searchFieldsPerTable` | `integer` | yes | How many fields of one table on this search profile may be marked `search`. Marking more is refused with `USES_SEARCH_FIELDS_OVER_LIMIT`. |
| `isDefault` | `boolean` | yes | Whether a table's search that names no search profile uses this one (the document's `project.ai.defaultSearchProfile`). At most one search profile per project is the default. |
| `usedByTableCount` | `integer` | yes | How many searchable tables point at this search profile. Deleting a search profile that is still in use is refused. |
| `deleteRefusal` | `object \| null` | yes | Why deleting this search profile would be refused right now, in the delete's own words — or null when nothing about the search profile stands in the way. Null does not mean YOU may delete it: the delete also needs the ADMIN role and a project that is not retired, which the listing's `canDelete` folds in. |
| `build` | `object \| null` | yes | A new index being built for this profile, beside the one searches use. Null when none. `GET /v1/search-index-builds/{id}` has every table. |
| `kept` | `object \| null` | yes | The old index, kept after a switch for going back. Null when none. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

### `PATCH /v1/search-profiles/{id}`

Change a search profile: its label, whether it is the project default, keywords, how records split, its model, or how its searches find or rerank (`search.rerank` costs nothing to change, but each search that reranks costs credits). Adding or taking away keywords costs no credits. Another `model` or `splitting`, or meaning added or taken away, on a profile whose tables hold records builds a new index beside the one searches use: by default they move to it by themselves once it is ready and the tables' kept questions find their records (`indexSwitch: "when-ready"`), or they wait for a person's switch with `PATCH /v1/search-index-builds/{id}` when the patch says `indexSwitch: "by-hand"`; the answer's `build` names it. A second such change while one is built is refused with `SEARCH_INDEX_BUILD_OPEN`. Taking away what a stored search asks for, or turning rerank on under a search that prefers newer records, is refused, naming the search. Requires the `version` you read; a stale one is 409 `VERSION_CONFLICT`. With `validateOnly: true` it answers whether the patch would be taken and what it would cost — the records each table embeds again in place (`derived.embeds`), or the new index's estimate (`derived.estimate`) — writing nothing. Several rows at once: `POST /v1/projects/{nodeId}/document`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The search profile's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `label` | `string \| null` | no | New display text, or null to clear it. |
| `isDefault` | `boolean` | no | Make this the project's default search profile. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | no | What the tables on this profile are indexed for: `meaning-and-keywords`, `meaning` or `keywords`. Adding keywords costs no credits: no record is embedded again, and searches by meaning answer meanwhile. Taking away what a stored search asks for is refused, naming it. Adding or taking away meaning on a profile a table uses builds a new index beside the one searches use. |
| `model` | `string` | no | Another embedding model. On a profile a table uses it builds a new index beside the one searches use, which keep using the old one until the switch (`indexSwitch`). Refused with `SEARCH_INDEX_BUILD_OPEN` while another new index is being built for it. |
| `splitting` | `"whole" \| object` | no | How every table on this profile splits its records. On a profile a table uses a change builds a new index beside the one searches use; only pieces whose text changed are embedded. |
| `search` | `object` | no | How a search finds, and whether it reranks, when it does not say. A change costs nothing. It is refused when a stored search that states no `findBy` could not find that way, or one that prefers newer records and states no `rerank` would rerank. |
| `version` | `integer` | yes | The search profile's `version` as you last read it. REQUIRED: the patch is refused with 409 `VERSION_CONFLICT` if the search profile changed since, so a concurrent edit is never silently overwritten. |
| `indexSwitch` | `"by-hand" \| "when-ready"` | no | When searches move to a new index this change builds. `when-ready` (the default): they move by themselves once every table is written and the tables' kept questions, run once on the new index and charged, find their records; a missed question, a run that could not be made, or a stored search the switch would break makes it wait for a person instead (`held` on the build). `by-hand`: they stay on the index in use until someone switches with `PATCH /v1/search-index-builds/{id}`, after comparing with `POST /v1/records/compare-search`. A table moved into an open build of other tables takes that build's setting; asking the other one is refused. A change that needs no new index ignores it. |
| `validateOnly` | `boolean` | no | Check this patch against the stored row and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `id`, `project`, `key`, `label`, `version`, `indexedFor`, `model`, `modelDisplayName`, `longestText`, `splitting`, `search`, `searchFieldsPerTable`, `isDefault`, `usedByTableCount`, `deleteRefusal`, `build`, `kept`, `createdAt`, `updatedAt`, `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of this search profile. It stays the same when a new index is switched to. |
| `project` | `string` | yes | Id of the project node that owns this search profile. |
| `key` | `string` | yes | The search profile's key — the key `project.ai.searchProfiles` and a table's `uses.search.profile` name. Immutable — change the display text through `label` instead. |
| `label` | `string \| null` | yes | Display text, or null if none was set. |
| `version` | `integer` | yes | Increments on every write to this row, a switch to a new index included. Send it back on `PATCH /v1/search-profiles/{id}`; it is refused with 409 `VERSION_CONFLICT` if someone else changed the search profile since you read it. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | yes | What the tables on this profile are indexed for: `meaning-and-keywords`, `meaning` or `keywords`. |
| `model` | `string \| null` | yes | Id of the embedding model of the index searches use. Null when the profile is for keywords only, which use no model. While a new index is built for another model, this stays the old one until the switch. |
| `modelDisplayName` | `string \| null` | yes | Display name of that model. Null with no model, or when the model is no longer in the catalog. |
| `longestText` | `integer \| null` | yes | The longest text the model reads, in tokens. Null with no model, or when the catalog does not say. |
| `splitting` | `"whole" \| object` | yes | How records on this profile are split: `whole`, or `{ by: structure, longest }`. Changing it on a profile a table uses builds a new index beside the one in use. |
| `search` | `object` | yes | How a search on these tables finds when it does not say. |
| `searchFieldsPerTable` | `integer` | yes | How many fields of one table on this search profile may be marked `search`. Marking more is refused with `USES_SEARCH_FIELDS_OVER_LIMIT`. |
| `isDefault` | `boolean` | yes | Whether a table's search that names no search profile uses this one (the document's `project.ai.defaultSearchProfile`). At most one search profile per project is the default. |
| `usedByTableCount` | `integer` | yes | How many searchable tables point at this search profile. Deleting a search profile that is still in use is refused. |
| `deleteRefusal` | `object \| null` | yes | Why deleting this search profile would be refused right now, in the delete's own words — or null when nothing about the search profile stands in the way. Null does not mean YOU may delete it: the delete also needs the ADMIN role and a project that is not retired, which the listing's `canDelete` folds in. |
| `build` | `object \| null` | yes | A new index being built for this profile, beside the one searches use. Null when none. `GET /v1/search-index-builds/{id}` has every table. |
| `kept` | `object \| null` | yes | The old index, kept after a switch for going back. Null when none. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `touched` | `object[]` | yes | Rows of OTHER resources whose `version` this write moved, with the version each holds now. Empty when the write moved only the resource it addressed. Update the copies you hold before their next PATCH. |
| `rederive` | `object` | no | Present when `indexedFor` or `splitting` changed: which tables followed. |

Each item of `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `resource` | `string` | yes | Which design resource the row belongs to, spelled as the bootstrap read spells its sections — `tables`, `types`, `relations`, … — or, for `terms`, which the bootstrap does not carry, as its route does (`/v1/terms/{id}`). |
| `id` | `string` | yes | The row's id. |
| `version` | `integer` | yes | The row's optimistic-lock version AFTER this write. Replace the version you cached for this row with it; a PATCH sent with the old one is refused with 409. |

Shape 2, with `ok`, `diagnostics`, `complete`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |
| `derived` | `object` | no | What the save would do. Present when the patch would be taken. Nothing here has happened. |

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

### `DELETE /v1/search-profiles/{id}`

Delete a search profile, together with the search indexes it owns (`indexesRemoved`). Refused (409) while a searchable table uses it, or while a new index is built for it or an old one kept (`SEARCH_INDEX_BUILD_OPEN`) — the list publishes that refusal per search profile as `deleteRefusal`. With `?validateOnly=true` it answers whether it would be refused, and warns when indexes would be removed, writing nothing. Several at once: `POST /v1/projects/{nodeId}/document` with `delete: true`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The search profile's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `validateOnly` | `"true" \| "false"` | no | Check this delete and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE DELETE, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT THIS DELETE rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `deleted`, `id`, `indexesRemoved`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |
| `indexesRemoved` | `integer` | yes | How many search indexes this search profile owned and the delete removed with it. 0 when it never held a table's records. `DELETE …?validateOnly=true` names the same number in a warning before anything is removed. |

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

### `POST /v1/search-profiles/{id}/split-preview`

Shows how the records of one table on this search profile would split, with the settings given or the saved ones: how many make more than one piece, how many pass 200, and the record with the most pieces, cut. Reads at most the newest 20,000 records; `complete: false` says it stopped early. By structure or whole it calls no model and costs nothing. By meaning it answers `price` first, calling no model; send `read` with that price to read that record's sentences with the profile's model and see its pieces, charged to the project (ADMIN); the same read again within the hour is not charged again. A retired project shows the price but refuses `read` (409). To try a question, `POST /v1/records/try-search`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The search profile's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `table` | `string` | yes | The table to show, by its key. It must be on this search profile. |
| `splitting` | `"whole" \| object` | no | A draft of how records split, in the search profile's own spelling. Left out: the profile's saved splitting. |
| `title` | `string \| null` | no | A draft of the table's title field: a field key, or `null` for none. Left out: the table's own. |
| `read` | `object` | no | By meaning only: read the sentences of the record `price` named, at the price it stated, and show its pieces. Spends those credits. Left out: the price alone, free. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `table` | `string` | yes | The table, by its key. |
| `counted` | `integer` | yes | How many records were looked at. |
| `total` | `integer` | yes | How many records the table has that you may read. |
| `complete` | `boolean` | yes | False when the count stopped early (at most the newest 20,000 records, within 5 seconds): then `counted` is below `total`. |
| `split` | `integer` | yes | Records that make more than one piece in some field. |
| `pastCap` | `integer` | yes | Records that make more than 200 pieces in some field. A search reads the first 200. |
| `longestPiece` | `integer \| null` | yes | The longest a piece may be, in tokens, title included. Null when there is no limit: records are not split. |
| `example` | `object \| null` | yes | The record with the most pieces, cut as it would be indexed. Null when no record splits, and by meaning until its sentences are read. |
| `price` | `object \| null` | yes | By meaning: what showing the record with the most pieces costs. Null by structure or whole, and when no record splits. |
| `read` | `boolean` | yes | True when the sentences were read and charged, and `example` holds the pieces cut by meaning. |
