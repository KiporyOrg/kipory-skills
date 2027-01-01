<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Records and relations

The project's own data: listing and searching records, writing and correcting one by hand, re-running or ending it, re-running a table's records together, stating how it is filed, reading and stating a record's links one hop at a time, watching a record's processing as it happens, and previewing a view as one member reads it.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/links`](#get-v1-links) |  |
| `GET` | [`/v1/record-filings`](#get-v1-record-filings) |  |
| `POST` | [`/v1/record-filings`](#post-v1-record-filings) |  |
| `POST` | [`/v1/record-filings/stop`](#post-v1-record-filings-stop) |  |
| `POST` | [`/v1/record-filings/try`](#post-v1-record-filings-try) |  |
| `POST` | [`/v1/record-reprocesses`](#post-v1-record-reprocesses) |  |
| `GET` | [`/v1/record-reprocesses/{id}`](#get-v1-record-reprocesses-id) |  |
| `PATCH` | [`/v1/record-reprocesses/{id}`](#patch-v1-record-reprocesses-id) |  |
| `GET` | [`/v1/records`](#get-v1-records) |  |
| `POST` | [`/v1/records`](#post-v1-records) |  |
| `GET` | [`/v1/records/{id}`](#get-v1-records-id) |  |
| `PATCH` | [`/v1/records/{id}`](#patch-v1-records-id) |  |
| `DELETE` | [`/v1/records/{id}`](#delete-v1-records-id) |  |
| `GET` | [`/v1/records/{id}/changes`](#get-v1-records-id-changes) |  |
| `POST` | [`/v1/records/{id}/explain-search`](#post-v1-records-id-explain-search) |  |
| `GET` | [`/v1/records/{id}/links/{relationKey}`](#get-v1-records-id-links-relationkey) |  |
| `POST` | [`/v1/records/{id}/links/{relationKey}`](#post-v1-records-id-links-relationkey) |  |
| `DELETE` | [`/v1/records/{id}/links/{relationKey}/{peerRecordId}`](#delete-v1-records-id-links-relationkey-peerrecordid) |  |
| `POST` | [`/v1/records/{id}/merge`](#post-v1-records-id-merge) |  |
| `GET` | [`/v1/records/{id}/processing-stream`](#get-v1-records-id-processing-stream) | SSE |
| `POST` | [`/v1/records/{id}/reprocess`](#post-v1-records-id-reprocess) |  |
| `GET` | [`/v1/records/{id}/stream/{field}`](#get-v1-records-id-stream-field) |  |
| `PUT` | [`/v1/records/{id}/vocabularies/{vocabularyKey}`](#put-v1-records-id-vocabularies-vocabularykey) |  |
| `POST` | [`/v1/records/aggregate`](#post-v1-records-aggregate) |  |
| `POST` | [`/v1/records/bulk`](#post-v1-records-bulk) |  |
| `POST` | [`/v1/records/compare-search`](#post-v1-records-compare-search) |  |
| `POST` | [`/v1/records/fill`](#post-v1-records-fill) |  |
| `POST` | [`/v1/records/query`](#post-v1-records-query) |  |
| `POST` | [`/v1/records/try-search`](#post-v1-records-try-search) |  |

### `GET /v1/links`

A project's links as rows — every link between two of its records, narrowed by relation, producer, record, endpoint table and time, and cursor-paged; `link=` opens one link with its siblings. For one record's links of one relation, with filters on stamped link properties and counts, use `GET /v1/records/{id}/links/{relationKey}`; to state or retract a curated link, `POST` / `DELETE` on that same path.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id — the id `POST /v1/projects` answers and every `/v1/projects/{nodeId}` path takes. |
| `relation` | `string` | no | Narrow to these relation keys — the `key` of a relation, not its id. Comma-separated; an unknown member narrows to nothing rather than being ignored. |
| `producer` | `string` | no | Narrow to these producers — a `field:<jsonType>.<field>` path, or a curated actor's key. Comma-separated; an unknown member narrows to nothing rather than being ignored. |
| `validity` | `"live" \| "retracted" \| "all"` | no | Which links to include; `live` by default. ⚠️ Only a CURATED relation can have retracted links — a field producer rewrites by deleting, so `retracted` over a field-only corpus is empty. |
| `record` | `string` | no | Anchor the result on one record: only links with this record at either end. `direction` needs it. |
| `direction` | `"outgoing" \| "incoming" \| "either"` | no | Which way the links point RELATIVE TO `record`. Refused without it. IGNORED for a symmetric relation. |
| `table` | `string` | no | Narrow to links with a record of this table at EITHER end. A table the project does not declare narrows to nothing. |
| `q` | `string` | no | Narrow to links where either end's natural key CONTAINS this, ignoring case, or either end's id IS it. Taken literally — `%` and `_` match themselves. ⚠️ Not matched against a record's content: an end drawn with `labelKind: preview` is found by its id, never by that guessed line. |
| `sort` | `"valid-from" \| "relation"` | no | The ordering. `valid-from` is when each link came to be, with the link id as the tiebreak. `relation` groups the links by relation, the relations in the order their names read, each relation's links newest first. The response echoes it. |
| `order` | `"asc" \| "desc"` | no | Which way `sort` runs. Under `relation` it turns the relations round and leaves each relation's links newest first. |
| `link` | `string` | no | Open this link beside the result, by its id; it comes back as `detail`. |
| `limit` | `integer` | no | Rows per page. |
| `where` | `string \| string[]` | no | Narrow to links whose STAMPED filter column matches. Each value is `<property>:<op>:<value>` — `tag:eq:childhood`, `since:gte:2019-01-01`, `tag:in:a,b` — and the parameter is REPEATED to AND several clauses. `op` is one of eq, ne, in, lt, lte, gt, gte. `property` must be one of the relation's declared link filters (a table's link use names them in `element.filters`); any other name is 422 `LINK_FILTER_UNDECLARED`. The value is typed by the filter's column: a date filter takes an ISO instant, a number filter a number, a boolean `true`/`false`; a value that cannot be typed is 422. `ne` matches a link that CARRIES the property with another value — a link without it is unstamped and is not returned. Retracted links are out unless the read's history switch is on. While a declaration change is restamping the relation, clauses resolve against the map the rows are stamped for. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `links` | `object[]` | yes | The page, in the ordering `sort` and `order` name. |
| `sort` | `"valid-from" \| "relation"` | yes | The ordering this page was read in — the `sort` sent, or the default. |
| `order` | `"asc" \| "desc"` | yes | Which way `sort` ran — the `order` sent, or the default. |
| `elsewhere` | `object[]` | yes | Relations this sweep cannot answer for. See the member's own note. |
| `relations` | `object[]` | yes | The project's relations: every relation the project has, including the join-backed ones this sweep excludes. |
| `paging` | `object \| null` | yes | Null when this route declined to count — see `declinedCountReason`. |
| `declinedCountReason` | `"corpus-too-large" \| null` | yes | Why `paging` is null, when it is. `corpus-too-large`: narrowing brings the total back. |
| `detail` | `object \| null` | yes | The link `?link=` named. ⚠️ NULL IS TWO STATES AND THE CLIENT ALREADY KNOWS WHICH: none was named, or the id names no link of this project. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` — with the same `sort` and `order` — for the next page along the ordering, or null at the end. A cursor replayed under another ordering is refused (400). |
| `prevCursor` | `string \| null` | yes | Pass back as `before` — with the same `sort` and `order` — for the previous page, or null at the start. |

Each item of `links`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The link's own id — what `?link=` names. |
| `relationKey` | `string` | yes | The relation's KEY. |
| `directed` | `boolean` | yes | ⛔ THE RELATION'S, never derived from which column an endpoint landed in. `false` means the relation has no direction at all, not that it points the other way, so a surface must draw a third thing rather than an arrow. |
| `source` | `object` | yes | The end the link is stored FROM. ⚠️ Meaningful only where `directed` is true; on a symmetric relation it is whichever end sorted first. |
| `target` | `object` | yes | The end the link is stored TO, under the same caveat as `source`. |
| `origin` | `"field" \| "join-record" \| "curated"` | yes | How this link came to exist. Denormalized from the relation, and never `join-record` on a row of this table — see `elsewhere`. |
| `producerKey` | `string` | yes | WHICH producer wrote it. Identity is `(link, source, target, producerKey)`, so two producers asserting the same pair are two links and neither supersedes the other. |
| `properties` | `unknown` | no | The stored bags, each without the properties that have no value. ⛔ NOT ONE OBJECT: an ORDERED list with one bag per naming of the target — a record naming the same target twice makes ONE link carrying two — and the order is part of the value. Absent when no naming carried properties. |
| `validFrom` | `string` | yes | When the link came to be. What the list is ordered by. |
| `validTo` | `string \| null` | yes | When it was retracted, or null while it stands. |
| `createdAt` | `string` | yes | When it was FIRST written — not `validFrom` on a curated link that was retracted and asserted again, which moves `validFrom` and leaves this. |
| `createdBy` | `string \| null` | yes | The asserting actor — `user:<id>`, `key:<id>`, `system:<slug>`, `flow:<label>` for a flow's own assertion, or a bare email on a link curated before actors were prefixed — or null for a derived link. |
| `createdByPerson` | `object \| null` | yes | The person a `user:<id>` `createdBy` names, as their account reads now. Null for every other actor form, for a derived link, for a person whose account is gone, and whenever the caller is an API key. |
| `anchorDirection` | `"outgoing" \| "incoming" \| null` | yes | Which way this link points relative to `?record=`. ⛔ THE TWO NULLS ARE ONE ANSWER: null when there is no anchor OR the relation is symmetric — either way, no direction to draw. |
| `matchedBy` | `string \| null` | yes | Which producer's row satisfied your `where` clauses — its `producerKey`. A symmetric pair asserted by two producers with different property values is two rows, and a clause returns the one that matched; this says which. Null when no `where` was sent. |

Each item of `elsewhere`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `relationKey` | `string` | yes | The relation whose links this sweep cannot answer for. |
| `joinTable` | `string \| null` | yes | The table that IS the link, or null when no declaration names one. |

Each item of `relations`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The relation's stable key — what `?relation=` takes. |
| `producer` | `"field" \| "join-record" \| "curated"` | yes | How this relation's links come to exist — spelled as `/v1/relations` spells it. ⚠️ `join-record` means this sweep holds NONE of them, and the matching `elsewhere` entry says where they are instead. |
| `direction` | `"directed" \| "symmetric"` | yes | `symmetric` means the relation has no direction at all, so every row of this relation answers `anchorDirection: null` and `direction` does not filter it. |
| `propertiesDataTypeId` | `string \| null` | yes | The type every link of this relation validates against, or null when it declares no properties. |

### `GET /v1/record-filings`

How a table's stored records are filed in one vocabulary: how many are filed by what they hold now, never were, were filed by older settings, failed, wait, or were fixed by a person. File the ones left behind with `POST /v1/record-filings`; one record's own filing, with who chose and why it waits, is in `filings` of `GET /v1/records/{id}`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project, by its node id. |
| `table` | `string` | yes | The table whose records are filed. |
| `vocabulary` | `string` | yes | The vocabulary they are filed in: one the table lists in `uses.vocabularies` with `from` fields. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `table` | `string` | yes | The table. |
| `vocabulary` | `string` | yes | The vocabulary. |
| `counts` | `object` | yes | The table's records, each counted once by how it stands. |

### `POST /v1/record-filings`

File a table's stored records again in one vocabulary, in the background and after newly saved records: `scope: "due"`, those never filed, filed by older settings, or failed; or `"all"`, when the terms themselves changed. Kipory never starts this by itself. Each record is charged as a new record's filing is, and keeps its terms until the new ones are saved; one a person or an end user filed is left alone. `validateOnly: true` answers how many records and what it is expected to cost, filing nothing (VIEWER may ask). See how far it is with `GET /v1/record-filings`; end it with `POST /v1/record-filings/stop`. To see answers before paying for all, `POST /v1/record-filings/try`. ADMIN.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project, by its node id. |
| `table` | `string` | yes | The table whose records are filed. |
| `vocabulary` | `string` | yes | The vocabulary they are filed in: one the table lists in `uses.vocabularies` with `from` fields. |
| `scope` | `"due" \| "all"` | yes | Which records: `due`, those counted as `unfiled`, `outdated` or `failed`; or `all` that hold something to file them by, for when the terms themselves changed. A record a person or an end user filed is in neither. |
| `validateOnly` | `boolean` | no | `true` answers how many records it would file and what that is expected to cost, filing and charging nothing. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `table` | `string` | yes | The table. |
| `vocabulary` | `string` | yes | The vocabulary. |
| `records` | `integer` | yes | The records it would file. |
| `estimate` | `object` | yes | An estimate, not a price: each record is charged what it spends. |

**Response `202`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `table` | `string` | yes | The table. |
| `vocabulary` | `string` | yes | The vocabulary. |
| `counts` | `object` | yes | The table's records, each counted once by how it stands. |
| `records` | `integer` | yes | The records this request made due, or, for a stop, took out again. |

### `POST /v1/record-filings/stop`

End the filing `POST /v1/record-filings` started, for one table and vocabulary: the records not reached yet keep the terms they have and are counted as before. One being filed at this moment still is. Newly saved records go on being filed. Answers `records: 0` when nothing was left to end. ADMIN.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project, by its node id. |
| `table` | `string` | yes | The table whose records are filed. |
| `vocabulary` | `string` | yes | The vocabulary they are filed in: one the table lists in `uses.vocabularies` with `from` fields. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `table` | `string` | yes | The table. |
| `vocabulary` | `string` | yes | The vocabulary. |
| `counts` | `object` | yes | The table's records, each counted once by how it stands. |
| `records` | `integer` | yes | The records this request made due, or, for a stop, took out again. |

### `POST /v1/record-filings/try`

What filing would answer for up to 20 stored records, saving nothing: the terms each would get, with score and reason, beside those it has now. `with` tries settings you have not saved yet, spelled as in the table's `uses.vocabularies`. The table's own pick flow, where it has one, runs for each record. Charged to the project as filing them is; `validateOnly: true` says the expected cost first and asks nothing (VIEWER may ask). A record that could not be filed says why in `error`. To file for real, save the table's settings and `POST /v1/record-filings`. ADMIN.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project, by its node id. |
| `table` | `string` | yes | The table whose records are filed. |
| `vocabulary` | `string` | yes | The vocabulary they are filed in: one the table lists in `uses.vocabularies` with `from` fields. |
| `records` | `string[] \| integer` | no | The records to try, by id, or how many of the newest. The newest 5 when left out. |
| `with` | `object` | no | The table's settings for this vocabulary as you are writing them, tried in place of the saved ones. The table need not list the vocabulary yet. |
| `terms` | `object[]` | no | A list of terms as you are writing it, to choose from instead of the saved one. The vocabulary need not exist yet; `with` then says how the table would file by it. |
| `validateOnly` | `boolean` | no | `true` answers how many records it would file and what that is expected to cost, filing and charging nothing. |

**Response `200`**

One of 2 shapes:

Shape 1, with `results`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `table` | `string` | yes | The table. |
| `vocabulary` | `string` | yes | The vocabulary. |
| `results` | `object[]` | yes | One answer for each record. Nothing was saved. |

Each item of `results`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `record` | `string` | yes | The record's id. |
| `identity` | `object` | yes | What to call it. |
| `now` | `string[]` | yes | The keys of the terms it has today, in this vocabulary. |
| `terms` | `object[]` | yes | The terms it would be filed under. Empty when none fits, or when the choice is less sure than the vocabulary's `fileFrom`. |
| `pick` | `object \| null` | yes | What Kipory's own choice was, before `fileFrom` says whether it is filed. Null when a flow picks, or the record holds nothing to read. |
| `error` | `string \| null` | yes | Why it could not be filed. Null when it could. |

Shape 2, with `records`, `estimate`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `table` | `string` | yes | The table. |
| `vocabulary` | `string` | yes | The vocabulary. |
| `records` | `integer` | yes | The records it would file. |
| `estimate` | `object` | yes | An estimate, not a price: each record is charged what it spends. |

### `POST /v1/record-reprocesses`

Reprocess a flow-backed table's records together: `scope: "all"`; `"not-current"` for the processed records not on the table's current processed shape (what `GET /v1/tables/{id}?expand=shape` counts as `older` and `unstamped`); or `"failed"` for the records whose last processing failed. Each record is re-run as `POST /v1/records/{id}/reprocess` re-runs it, from a clean slate and charged as that route charges it, a few at a time; a record that route would refuse is skipped and counted. Answers 202 with the reprocess to read at `GET /v1/record-reprocesses/{id}`; stop it with `PATCH`. `validateOnly: true` answers how many records it would run and an estimate of what that would charge, starting and charging nothing (VIEWER may ask). One per table at a time (409 `RECORD_REPROCESS_RUNNING`; a dry run then answers `wouldStart: false` with the running one's `refusal.reprocessId`). ADMIN. For one record, use `POST /v1/records/{id}/reprocess`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project, by its node id. |
| `table` | `string` | yes | The flow-backed table whose records to reprocess. |
| `scope` | `"all" \| "not-current" \| "failed"` | yes | Which records: `all` of the table's records; `not-current`, the processed records not stamped with the table's current processed shape (those `GET /v1/tables/{id}?expand=shape` counts as `older` or `unstamped`); or `failed`, the records whose last processing failed. |
| `validateOnly` | `boolean` | no | `true` answers how many records it would run and what that is expected to cost, starting and charging nothing. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `wouldStart` | `boolean` | yes | Whether the same request without `validateOnly` would start: `false` while another bulk reprocess of the table is under way. |
| `refusal` | `object \| null` | yes | Why it would not start; `null` when it would. |
| `table` | `string` | yes | The table it would reprocess. |
| `scope` | `"all" \| "not-current" \| "failed"` | yes | Which records: `all` of the table's records; `not-current`, the processed records not stamped with the table's current processed shape (those `GET /v1/tables/{id}?expand=shape` counts as `older` or `unstamped`); or `failed`, the records whose last processing failed. |
| `shape` | `string` | yes | The table's processed-shape identifier now. |
| `records` | `integer` | yes | The records it would run, as counted now. |
| `estimate` | `object` | yes | An estimate, not a price: each record is charged what its run spends, as `POST /v1/records/{id}/reprocess` charges it. |

**Response `202`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The bulk reprocess's id. |
| `table` | `string` | yes | The table whose records it reprocesses. |
| `scope` | `"all" \| "not-current" \| "failed"` | yes | Which records: `all` of the table's records; `not-current`, the processed records not stamped with the table's current processed shape (those `GET /v1/tables/{id}?expand=shape` counts as `older` or `unstamped`); or `failed`, the records whose last processing failed. |
| `status` | `"running" \| "stopping" \| "finished" \| "stopped"` | yes | `running` while it queues records; `stopping` once asked to stop, until the runs it queued end; `finished` when no record was left; `stopped` when it was stopped, ended because its table lost its flow or was deleted, or had not moved for 10 minutes when the next start for its table took over. |
| `version` | `integer` | yes | The lock `PATCH` sends back to stop it. Progress does not move it. |
| `shape` | `object` | yes | The table's processed shape over the run. |
| `records` | `object` | yes | Its progress, counted as each record's run ends. |
| `skips` | `object` | yes | Skipped records by reason: `running` (a run was under way), `queued` (one was already coming), `queue-unreadable`, `deleting`, `owner-gone`, `moved` (its state changed under the claim), `gone`, `merged`, `not-processable` (the table lost its flow under the run). |
| `estimate` | `object` | yes | An estimate, not a price: each record is charged what its run spends, as `POST /v1/records/{id}/reprocess` charges it. |
| `askedBy` | `string` | yes | Who started it: `user:<id>`, `key:<id>`, or `system:<name>` for the platform. |
| `createdAt` | `string` | yes | When it started. |
| `finishedAt` | `string \| null` | yes | When it finished or stopped; `null` while it runs. |

### `GET /v1/record-reprocesses/{id}`

One bulk reprocess: its status, how many records it reprocessed, failed, skipped (and why) and has left, how many runs are in flight, and whether the table's processed shape moved while it ran. Start one with `POST /v1/record-reprocesses`; one record's processing is `GET /v1/records/{id}`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The bulk reprocess's id. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The bulk reprocess's id. |
| `table` | `string` | yes | The table whose records it reprocesses. |
| `scope` | `"all" \| "not-current" \| "failed"` | yes | Which records: `all` of the table's records; `not-current`, the processed records not stamped with the table's current processed shape (those `GET /v1/tables/{id}?expand=shape` counts as `older` or `unstamped`); or `failed`, the records whose last processing failed. |
| `status` | `"running" \| "stopping" \| "finished" \| "stopped"` | yes | `running` while it queues records; `stopping` once asked to stop, until the runs it queued end; `finished` when no record was left; `stopped` when it was stopped, ended because its table lost its flow or was deleted, or had not moved for 10 minutes when the next start for its table took over. |
| `version` | `integer` | yes | The lock `PATCH` sends back to stop it. Progress does not move it. |
| `shape` | `object` | yes | The table's processed shape over the run. |
| `records` | `object` | yes | Its progress, counted as each record's run ends. |
| `skips` | `object` | yes | Skipped records by reason: `running` (a run was under way), `queued` (one was already coming), `queue-unreadable`, `deleting`, `owner-gone`, `moved` (its state changed under the claim), `gone`, `merged`, `not-processable` (the table lost its flow under the run). |
| `estimate` | `object` | yes | An estimate, not a price: each record is charged what its run spends, as `POST /v1/records/{id}/reprocess` charges it. |
| `askedBy` | `string` | yes | Who started it: `user:<id>`, `key:<id>`, or `system:<name>` for the platform. |
| `createdAt` | `string` | yes | When it started. |
| `finishedAt` | `string \| null` | yes | When it finished or stopped; `null` while it runs. |

### `PATCH /v1/record-reprocesses/{id}`

Stop a bulk reprocess (`stopped: true`, with its `version`): no further record is queued, the runs already queued end as they would, and it reads `stopped` once they have; the records it finished stay as they are. A reprocess already stopping or ended answers as it is. To reprocess the rest later, start a new one with `scope: "not-current"`. ADMIN.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The bulk reprocess's id. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `integer` | yes | The reprocess's `version`, as read. |
| `stopped` | `true` | yes | `true` stops it: no further record is queued, the runs it already queued end as they would, and the records it finished stay as they are. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The bulk reprocess's id. |
| `table` | `string` | yes | The table whose records it reprocesses. |
| `scope` | `"all" \| "not-current" \| "failed"` | yes | Which records: `all` of the table's records; `not-current`, the processed records not stamped with the table's current processed shape (those `GET /v1/tables/{id}?expand=shape` counts as `older` or `unstamped`); or `failed`, the records whose last processing failed. |
| `status` | `"running" \| "stopping" \| "finished" \| "stopped"` | yes | `running` while it queues records; `stopping` once asked to stop, until the runs it queued end; `finished` when no record was left; `stopped` when it was stopped, ended because its table lost its flow or was deleted, or had not moved for 10 minutes when the next start for its table took over. |
| `version` | `integer` | yes | The lock `PATCH` sends back to stop it. Progress does not move it. |
| `shape` | `object` | yes | The table's processed shape over the run. |
| `records` | `object` | yes | Its progress, counted as each record's run ends. |
| `skips` | `object` | yes | Skipped records by reason: `running` (a run was under way), `queued` (one was already coming), `queue-unreadable`, `deleting`, `owner-gone`, `moved` (its state changed under the claim), `gone`, `merged`, `not-processable` (the table lost its flow under the run). |
| `estimate` | `object` | yes | An estimate, not a price: each record is charged what its run spends, as `POST /v1/records/{id}/reprocess` charges it. |
| `askedBy` | `string` | yes | Who started it: `user:<id>`, `key:<id>`, or `system:<name>` for the platform. |
| `createdAt` | `string` | yes | When it started. |
| `finishedAt` | `string \| null` | yes | When it finished or stopped; `null` while it runs. |

### `GET /v1/records`

One page of a project's records of one table (`table`), with that table's declared columns — filtered by declared fields (`field=name:op:value`, ops `eq` `gt` `gte` `lt` `lte`), terms, owner, status and time, and ordered and paged by cursor. `id=` resolves named records instead, `key=` finds one by its natural key, and `mode=search` ranks by the search profile's way or by `findBy`, and reorders the best results when `rerank=true` (or the profile's default says so; each such search costs credits). `fields=` adds the named fields' values to every row's `values`, columns or not, so many records' fields are one read. For a question the address cannot spell (links, streams, `in`), use `POST /v1/records/query`; for one record whole, `GET /v1/records/{id}`; for the project's links as rows, `GET /v1/links`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id — the id `POST /v1/projects` answers and every `/v1/projects/{nodeId}` path takes. |
| `table` | `string` | no | The table this query is ABOUT. Omitted, the route chooses the table holding the most records and says so (`chosenByDefault`). To ask across EVERY table, send `subject=any`. The same name the create, query and bulk bodies use. |
| `subject` | `"any"` | no | Send `any` to ask across every table. Refused BESIDE `table`, which names two subjects for one query. A tableless query drops the declared columns and declared conditions and is ordered by ARRIVAL, which the response says. |
| `mode` | `"exact" \| "search"` | no | `search` ranks by resemblance instead of matching literally, and is refused for a table that is not searchable. It returns a BOUNDED, UNPAGED ranking: no cursors, no page numbers. |
| `findBy` | `"meaning" \| "keywords" \| "both"` | no | With `mode=search`: find by `meaning`, by `keywords` or by `both`. Omit for the search profile's default. Refused without `mode=search`. |
| `rerank` | `"true" \| "false"` | no | With `mode=search`: `true` has a second model reorder the best 100 found, charged per search; `false` does not. Omit for the search profile's default. Refused without `mode=search`. |
| `q` | `string` | no | With `mode=exact`, matched against the natural key and the type's declared TEXT fields, case-insensitively. ⛔ It is NOT matched against the record's submitted content. With `mode=search`, the phrase to resemble. |
| `field` | `string \| string[]` | no | A condition on a declared field, as `name:operator:value`. Repeat for more than one; they are combined with AND. Split on the FIRST TWO colons — the value is everything after the second, so a timestamp keeps its own. Operators by field family: text, reference and boolean take `eq`; number takes `eq`, `gt`, `gte`, `lt`, `lte`; date takes `gt`, `gte`, `lt`, `lte` — the words `POST /v1/records/query` and link filters use. Refused, by name, when the field is not declared queryable, when the operator does not belong to its family, or when it has no resolved storage behind it. |
| `term` | `string \| string[]` | no | A vocabulary condition, as `vocabulary:key`. Repeat for more than one. |
| `owner` | `string` | no | Narrow to the records ONE end-user owns, by their user id. Omitted, the list reads across every owner in the project. ⚠️ Records owned by the PROJECT rather than a person are excluded when this is set: they have no owner to match. |
| `status` | `"pending" \| "processing" \| "ready" \| "failed" \| "merged"` | no | Narrow to one processing state. |
| `createdAfter` | `string` | no | Inclusive lower bound on when the record arrived, regardless of how the result is ordered. |
| `createdBefore` | `string` | no | Inclusive upper bound on when the record arrived. |
| `sort` | `string` | no | OMIT IT TO TAKE THE MODE'S OWN ORDERING, which the response's `sort` names: `createdAt` within one type, `id` under `subject=any`, `closeness` under `mode=search`. A SENT word must be one the mode accepts. Within one type: `createdAt`, `updatedAt`, or `declared:<name>`. Under `subject=any`: `id`, and ONLY `id`. Under `mode=search`: `closeness`, and ONLY `closeness`. ⛔ A SENT WORD THE MODE DOES NOT ACCEPT IS REFUSED, NEVER REINTERPRETED. ⚠️ `id` is refused within one type and `createdAt` is refused under a sweep — the accepted sets do not overlap. ⚠️ A declared sort is accepted ONLY for a field whose family is `date`. Any other family is a refusal naming the field, not a silent fallback. |
| `order` | `"asc" \| "desc"` | no | Which way the `sort` runs. Refused as `asc` on a ranking. |
| `limit` | `integer` | no | Rows per page. Ignored by a search result, which is bounded by the ranking rather than by a page size. |
| `after` | `string` | no | The page after this row — pass back the `nextCursor` you were given. |
| `before` | `string` | no | The page before this row. Refused together with `after`: they name opposite directions from one row. |
| `page` | `integer` | no | Jump to this page, 1-based, resolved as an OFFSET and therefore approximate while records are arriving. Refused (422) when this route declines to count — a phrase search is never counted, and an unnarrowed corpus past the threshold is not. Walk with `after`/`before` instead, which needs no total. |
| `id` | `string \| string[]` | no | Name records by id — repeat for more than one, up to 100. The answer is the named records that exist in this project, of any type (or of `table`, when one is sent), in the standard row shape; an id that names nothing here is simply absent, never an error, so a caller holding ids that may have been deleted resolves the survivors in one read. ⛔ It is a LOOKUP, not a query: refused beside `q`, `mode=search`, `sort`, `after`, `before`, `page`, `key` and every narrowing (`field`, `term`, `owner`, `status`, `createdAfter`, `createdBefore`). The rows come back ordered by id, never paged: `paging` and both cursors are null. |
| `key` | `string` | no | The record of `table` whose NATURAL KEY is exactly this — equality, case and all. Needs `table`: a natural key is unique only within one. At most one record for a project-owned type; for a person-owned type one per owner, so send `owner` as well to get the one. Use `q` to find a record by PART of a name; this is for a key the caller already holds (a pasted URL, an external id). Surrounding whitespace is trimmed, as it is from the stored key. Refused beside `id` and `mode=search`. |
| `fields` | `string \| string[]` | no | Fields whose values each row carries in `values`, by name — repeat for more than one, up to 32. A name is one top-level field the table declares, submitted or produced by its flow, whether or not it is a column; a dotted path is not read, and a stream field is refused (its events are not on a row). Needs `table`, so never beside `subject=any`; works beside every other parameter, `id` included. Values come whole, never cut short; a field the record holds no value for is left out. A name the table does not declare is 422 `RECORD_PROJECTION_UNKNOWN_FIELD`, with the table's fields in the message. Omitted, rows carry no `values`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `contract` | `object \| null` | yes | Null on a typeless query — there is no one declaration to state. |
| `columns` | `object[]` | yes | The type's DECLARED columns, in declaration order. Empty on a typeless query. |
| `records` | `object[]` | yes | The page, in `ordering`. |
| `sort` | `string \| null` | yes | The `sort` this page was read with: the word sent, or the mode's own when none was. The column behind `ordering`. Null only when the project holds no record of any type, so nothing was ordered. |
| `ordering` | `"newest-first" \| "oldest-first" \| "arrival" \| "closeness"` | yes | What the rows are actually in. ⚠️ `arrival` is the typeless view's order. `closeness` is a ranking and cannot be walked. |
| `paging` | `object \| null` | yes | Null when this route DECLINED to count — an unnarrowed corpus over the count threshold, a literal `q` search, any search result, or records named by `id`. Null is a statement, not an omission. |
| `declinedCountReason` | `"corpus-too-large" \| "ranking-has-no-position" \| "search-not-counted" \| "named-not-counted" \| null` | yes | Why `paging` is null, when it is. ⛔ THEY ARE NOT THE SAME ABSENCE. `corpus-too-large` is a number this route could compute and declined to — narrowing brings it back. `ranking-has-no-position` is a number that does not exist. `search-not-counted` is a literal `q` search: the page and whether more exist are answered, the total never is — a filter, not a phrase, is what brings a total back. `named-not-counted` is a read by `id`, whose size is the caller's own list. A client drawing them the same way would offer to retry the ones that cannot be retried. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |
| `bounded` | `false \| object` | yes | Whether this page is every record that matches, or a ranking of at most `bound`. `false` on an exact-match list, which pages. On a search result: `search-only` when nothing narrowed it, `pushdown-cap` when the exact narrowings exceeded the pushdown cap and the ranking had to run first, `limit` when every matching record was scored exactly but more matched than `limit`. Under a ranking there is nothing further down: narrow instead. |
| `explanation` | `object \| null` | yes | How a search result was produced — one row per clause that ran (the shorthand narrowings become exact legs, the phrase the search one), with the store, the index and the freshness of each, and what was pushed into the vector index. Null on an exact-match list. |

Each item of `columns`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The declared field's own name. |
| `label` | `string` | yes | What to write in the column heading. |
| `family` | `"text" \| "number" \| "date" \| "boolean" \| "reference" \| "term"` | yes | How to render the values under it. |
| `sortable` | `boolean` | yes | True only for the `date` family. |
| `source` | `"submission" \| "processed" \| "computed"` | yes | Which part of the type's contract the field comes from: submitted, a flow's output, or computed by Kipory. |
| `ref` | `object` | no | Present only when the type declares BOTH the field and what it points at. With only the field, the column draws plainly and promises no destination. |

Each item of `records`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record's id, and the open address. |
| `identity` | `object` | yes | What to CALL this row — its declared natural key where the type has one, a fragment of its own content where it does not, and its id where neither is readable. Carries which of the three it was. |
| `preview` | `string \| null` | yes | Null when the identity IS the record's own content. |
| `table` | `string` | yes | This row's own type. Present on every row, including a single-type page. |
| `status` | `"pending" \| "processing" \| "ready" \| "failed" \| "deleting" \| "merged"` | yes | Where the record is in processing. |
| `statusError` | `string \| null` | yes | What went wrong, for a failed record. Null otherwise. |
| `failure` | `object \| null` | yes | How the record's latest processing failed and whose failure it was: its class, owner, whether processing it again could help, and the step that failed when one did. Null unless the record is `failed`. |
| `processing` | `object` | yes | The record's processing history in two numbers, for deciding whether to send a failed record back with `record.enqueue-process`. |
| `owner` | `object` | yes | Whether this record belongs to the project or to one person. |
| `fields` | `object[]` | yes | One entry per column, in the same order. |
| `values` | `object` | no | The values of the fields named with `fields=`, keyed by name in the order asked; a field the record holds no value for is left out. Absent when no field was named. |
| `terms` | `object[]` | yes | Vocabulary the record is filed under, CAPPED on the wire. Compare `termCount` to learn whether this is all of them. |
| `termCount` | `integer` | yes | How many terms the record actually carries. ⛔ NOT `terms.length` once the cap bites. |
| `fileCount` | `integer` | yes | How many files are attached. Counted, never listed, per row. |
| `indexState` | `"current" \| "stale" \| "never"` | yes | Whether this record can be found by meaning right now. |
| `indexedAt` | `string \| null` | yes | When it was last indexed. Null means it never has been. |
| `indexCutFields` | `string[]` | yes | Fields whose text is longer than search indexes. The start of each is searchable; the rest is kept on the record and no search finds it. Empty when nothing was cut. |
| `createdAt` | `string` | yes | When the record arrived. |
| `updatedAt` | `string` | yes | When it last changed. |
| `version` | `integer` | yes | Its optimistic-concurrency token, for a later write. |
| `computing` | `boolean` | yes | True while this record's computed values are not yet current: a related record changed, or the table's computed fields are still being computed for stored records. A value carried over from a field kept by hand has no `computedAt` until computed. Always false for a table with no computed fields. |
| `shapeStamp` | `string \| null` | yes | Names the processed shape this record's processed values were last stored under by its table's flow. Equal to the table's `shape.identifier` (`GET /v1/tables/{id}?expand=shape`) when the record holds the table's current processed fields. Null for a record never processed, for one processed before records were stamped, for one an undo or a rewind put back to values from then, and for one a flow's `record.update` gave processed values while it was not on the table's current shape. A record not on the current shape answers only the fields the table has now; bring it to the current shape with `POST /v1/records/{id}/reprocess`. |
| `glance` | `object[]` | no | Up to three short values of the record, in its table's field order: what it holds, at a glance. Long text, lists, objects, addresses, dates and ids are left out, and so is the value the row is already called by. Only on a list across every table (`subject=any`); for one table, name the fields with `fields=`. |

### `POST /v1/records`

Write one record by hand into a project, judged by its type's declared shape exactly as a flow's write is. An optional field sent as `null` is left unset. An identical resend converges on the record already there (`outcome: "existed"`). When another record already holds the natural key, the default refuses 409; `onKeyTaken: "update"` replaces that record's `data` instead (an upsert, `outcome: "updated"`). To write or upsert many records in one change set, use `POST /v1/records/bulk`; to change one that exists, `PATCH /v1/records/{id}`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id — the id `POST /v1/projects` answers and every `/v1/projects/{nodeId}` path takes. |
| `table` | `string` | yes | The table to write, as the project declares it. Must be a table this project defines. |
| `data` | `object` | yes | The submission — the record's `data`, judged against the shape the table's own type declares. What becomes of a key the type does not declare is therefore the TYPE's answer, not this route's: a strict type refuses it, an open one carries it through, and one that says nothing drops it silently. |
| `userId` | `string \| null` | no | Who owns the record. REQUIRED for a person-owned (`user`) type and refused for a project-owned (`project`, pool) one. Must be an active end user of this project. |
| `requestId` | `string` | no | A UUID you make, for idempotency on a person-owned (`user`) write: two sends carrying one id converge on one record instead of two. A pool record needs none — an identical payload converges on one record. Omitted, every send is a new record. |
| `onKeyTaken` | `"refuse" \| "update"` | no | What to do when another record of this type already holds the natural key `data` carries. `refuse` (default): 409 `RECORD_NATURAL_KEY_TAKEN`. `update`: replace that record's `data` whole — an upsert; the record keeps its id, is re-indexed and does NOT re-run its flow (like `PATCH /v1/records/{id}`). A person-owned type matches within the owner named by `userId`. Refused 422 `RECORD_NATURAL_KEY_NOT_DECLARED` for a type that declares no natural key, and 409 `RECORD_ID_TAKEN` when no record holds the key but this `data`'s id belongs to a record since edited to carry another one. |
| `process` | `"now" \| "later"` | no | On a table with a processing flow: `now` (default) queues the new record for processing; `later` creates it held, `pending` with nothing queued, until `POST /v1/records/{id}/reprocess` or a flow's Queue for processing step queues it. Ignored on a table with no processing flow, and on a record that was already there. |

**Response `201`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record's id, derived rather than minted. |
| `table` | `string` | yes | The type written, echoed from the request. |
| `owner` | `"user" \| "project"` | yes | Whose the row is, as the TYPE declares it — never as the request asked. |
| `userId` | `string \| null` | yes | The owner, or null for a pool record. |
| `status` | `"pending" \| "processing" \| "ready" \| "failed" \| "deleting" \| "merged"` | yes | The record's status as it stands. With `outcome: "created"` that is where the type starts a record: one that binds a processing flow is born pending and handed to the queue; one that binds none is ready the moment it is written and is never enqueued, or `processing` until search can find it when its table has search. With `outcome: "existed"` it is the CURRENT status of the record this request converged onto, which may be anywhere in its lifecycle. |
| `outcome` | `"created" \| "existed" \| "updated"` | yes | `existed` means the derived id was already present — a converging resend, reported as the success it is; nothing was overwritten. `updated` answers only `onKeyTaken: "update"`: another record held the natural key, and its `data` was replaced by this one's — `id` is that record's. |
| `queued` | `boolean` | yes | Whether processing was handed off. False for a flow-less type (there is nothing to run), false for a converging resend onto a record that is already past pending or held, false for a record created with `process: "later"` (it is held until queued), and false for an upsert that updated (an update re-indexes, it does not re-run). |

### `GET /v1/records/{id}`

One record, whole: its `data`, what its flow derived, its terms, files and links, its index state and its `version` (the lock a `PATCH` sends back), with its table's contract. To read many records, `GET /v1/records`; to walk one relation from it with filters and paging, `GET /v1/records/{id}/links/{relationKey}`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record's id. Derived from its content at creation, not minted — and NOT re-derived by an edit, so an edited record keeps the id its original content produced. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `redirect` | `"follow" \| "report"` | no | When the id is of a record merged into another: `follow` (the default) answers the record it was merged into, with `redirectedFrom`; `report` answers 409 `RECORD_MERGED` naming it in `details.mergedInto`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `redirectedFrom` | `string` | no | Present when the id asked for is of a record merged into this one: that id. A client holding it may store this record's id instead. |
| `project` | `string` | yes | The project the record belongs to — its node id, the value `project` takes on `GET /v1/records`. `/v1/records/{id}` names no project, so a client that opened the id under one checks it here. |
| `record` | `object` | yes | The record itself — its identity, its declared fields in the type's own order, its terms, its files and where it stands in the index. |
| `contract` | `object \| null` | yes | What the record's TYPE declares, which the record cannot say about itself. Null when the type is gone from under the record. |
| `pendingRun` | `"queued" \| "held" \| "unqueued" \| "unreadable" \| null` | yes | For a `pending` record whose type binds a processing flow, whether a run is coming: `queued` when a processing job is waiting or running for it; `held` when it was created with `process: "later"` and waits, as asked, for a Queue for processing step or `POST .../reprocess`; `unqueued` when nothing is queued and it was not held, so nothing will process it until someone asks (`POST .../reprocess` accepts it); `unreadable` when the queue could not be read. Null for any other record. |

### `PATCH /v1/records/{id}`

Correct one record: send its `version` and either `data` (the document whole — keys left out are removed) or `merge` (only the keys that change; `null` removes one). The result is judged by the type's shape and natural key. The record keeps its id and is re-indexed; its flow does not re-run (`POST /v1/records/{id}/reprocess` does). To change many records in one change set — a backfill — use `POST /v1/records/bulk`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record's id. Derived from its content at creation, not minted — and NOT re-derived by an edit, so an edited record keeps the id its original content produced. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `integer` | yes | The record's `version` as you read it (every list row and detail carries it). The write is refused 409 `RECORD_VERSION_STALE` if the record has moved since — including by a run that finished. |
| `data` | `object` | no | The record's `data`, WHOLE — what the record should now say. Keys you leave out are removed. Send this or `merge`, not both. |
| `merge` | `object` | no | Only the top-level keys that change: each one present replaces the current value, and `null` removes the key. Keys you leave out keep their values. Send this or `data`, not both. |
| `requestId` | `string` | no | Correlates this write with the log line it produced. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record, unchanged — a patch never re-mints it. |
| `table` | `string` | yes | Its type, echoed. |
| `version` | `integer \| null` | yes | The row's version AFTER this write, measured by re-reading it; the next patch's `version`. Null when it could not be read — re-open the record before saving again rather than reusing the version you sent. |
| `status` | `"pending" \| "processing" \| "ready" \| "failed" \| "deleting" \| "merged"` | yes | Its processing state. A patch never re-runs the flow, so `derived` still describes the content as it was, until something re-runs it. It does re-index: on a table with search a ready record reads `processing` until search can find its new content. |
| `reindexed` | `boolean` | yes | Whether a vector projection was enqueued. False for a type nothing indexes; true does not mean the points are written yet. |

### `DELETE /v1/records/{id}`

Delete one record and everything derived from it (terms, links, files it produced, vector points), and apply each reference's delete rule to the records naming it: `delete` deletes them too, `clear` removes the reference, `refuse` answers 409 `RECORD_REFERENCED` with nothing deleted. Answers `deleted: true` with `outcome` (`removed`, or `draining` when a flow was running over it or more records name it than one delete handles — it is marked `deleting` and removed in the background) and `effects`, what it did to the records naming it. `validateOnly=true` answers what it would do and changes nothing. Irreversible; ADMIN. To fold a duplicate into another record instead, use `POST /v1/records/{id}/merge`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record's id. Derived from its content at creation, not minted — and NOT re-derived by an edit, so an edited record keeps the id its original content produced. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `validateOnly` | `"true" \| "false"` | no | Check this delete and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE DELETE, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT THIS DELETE rides the 200; a request it could not look at — a record this project does not hold (404) — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `deleted`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record this answers about, echoed. |
| `deleted` | `true` | yes | Always true: the record is gone, or is going (`outcome`). |
| `outcome` | `"removed" \| "draining"` | yes | `removed` — the row and everything derived from it are gone. `draining` — a flow was running over it, or more records name it than one delete handles, so it is marked `deleting` and removed once its run reaches a step boundary and every record naming it is handled. |
| `effects` | `object[]` | yes | What the delete did to the records naming this one, one line per reference that reached any. Empty when nothing names it. |

Each item of `effects`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `relation` | `string` | yes | The relation the reference's links carry. |
| `table` | `string` | yes | The table whose records hold the reference. |
| `field` | `string` | yes | The field holding it. |
| `policy` | `"delete" \| "clear" \| "refuse"` | yes | What it did to those records: deleted them, removed the reference from them, or (in a dry run) would refuse the delete. |
| `count` | `integer` | yes | How many records it reached. |

Shape 2, with `validated`, `refused`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record this answers about, echoed. |
| `validated` | `true` | yes | Always true: this is the answer to `validateOnly`; nothing was deleted or changed. |
| `outcome` | `"would-remove" \| "would-drain" \| "refused"` | yes | `would-remove` — the delete would remove it now; `would-drain` — it would be marked `deleting` and removed in the background; `refused` — a reference whose delete rule is `refuse` names it (`refused`). |
| `effects` | `object[]` | yes | What the delete would do to the records naming this one, one line per reference that would reach any. Empty when nothing names it. |
| `refused` | `object[]` | yes | The references that would refuse the delete, each with how many records hold it. Empty when none would. |

Each item of `effects`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `relation` | `string` | yes | The relation the reference's links carry. |
| `table` | `string` | yes | The table whose records hold the reference. |
| `field` | `string` | yes | The field holding it. |
| `policy` | `"delete" \| "clear" \| "refuse"` | yes | What it did to those records: deleted them, removed the reference from them, or (in a dry run) would refuse the delete. |
| `count` | `integer` | yes | How many records it reached. |

Each item of `refused`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `relation` | `string` | yes | The relation the reference's links carry. |
| `table` | `string` | yes | The table whose records hold the reference. |
| `field` | `string` | yes | The field holding it. |
| `count` | `integer` | yes | How many records it reached. |

### `GET /v1/records/{id}/changes`

Who changed one record, its links, its terms or its files, and when: each change's part (`record`, `link`, `term`, `file`), kind (`create`, `update`, `delete`), time and `by`: `person` (`id`, `name`), `run` (`runId`), `undo` (`runId`, and `person` when one asked), `rewind` (`person` when one asked), `erased` (a person whose data was removed) or `unnamed` (no person and no run: an API key's change, or one the platform made). Newest first, as `{ items, paging, nextCursor, prevCursor }`, walked on `after` (a `nextCursor`, older) or `before` (a `prevCursor`, newer). Never the values a change replaced. For the record itself, `GET /v1/records/{id}`; for one run that made a change, `GET /v1/runs/{runId}`; the same list for a project's team on the project's own host, `GET /v1/_ui/admin/records/{id}/changes`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record's id. Derived from its content at creation, not minted — and NOT re-derived by an edit, so an edited record keeps the id its original content produced. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `after` | `string` | no | The `nextCursor` of the page before: the changes older than it. Refused together with `before`. |
| `before` | `string` | no | The `prevCursor` of the page after: the changes newer than it. Refused together with `after`. |
| `limit` | `integer` | no | How many changes a page answers, at most 100; default 20. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `items` | `object[]` | yes | The record's changes, its links', its terms' and its files', newest first. |
| `paging` | `null` | yes | Always null: a record's changes keep growing, so no page count is given and no `page` jump is offered. Walk with `after`/`before`. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |

Each item of `items`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `part` | `"record" \| "link" \| "term" \| "file"` | yes | Which part of the record changed: `record` its own values, `link` one of its links (to or from another record), `term` one of the terms it is filed under, `file` one of its files (removed from it). |
| `op` | `"create" \| "update" \| "delete"` | yes | What kind of change: created, changed or deleted — for a link, stated, changed or removed; for a term, added, changed or removed; for a file, removed. |
| `at` | `string` | yes | When it was made. |
| `by` | `object` | yes | Who made the change. |

### `POST /v1/records/{id}/explain-search`

Why one record is, or is not, in a search's results: its place in the ranking, its meaning score, and one `reason`. The body is the search: `text`, and the `field`, `findBy`, `minScore`, `clauses`, `limit`, `rerank` and `preferNewer` it uses. `in-results` exactly when `POST /v1/records/query` returns the record for the same search. It reads the index in use, never settings not saved yet. Writes nothing. To see whole result lists side by side, `POST /v1/records/try-search`; for the record itself, `GET /v1/records/{id}`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record's id. Derived from its content at creation, not minted — and NOT re-derived by an edit, so an edited record keeps the id its original content produced. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `text` | `string` | yes | The question, as a search would ask it. |
| `field` | `string` | no | The searched field to read. Omit for the table's default. |
| `findBy` | `"meaning" \| "keywords" \| "both"` | no | Omit for the search profile's default. |
| `minScore` | `number` | no | The search's minimum score, if it has one. |
| `clauses` | `object[]` | no | Conditions the results must meet, as in `POST /v1/records/query`. No `search` clause: the question is `text`. |
| `limit` | `integer` | no | The search's limit. |
| `rerank` | `boolean` | no | `true`: a second model reorders the best 100, charged per search. |
| `preferNewer` | `object` | no | Moves newer records up by a date field; by meaning, without rerank. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `reason` | `"in-results" \| "past-limit" \| "below-first-200" \| "below-minimum" \| "removed-by-condition" \| "not-indexed-yet" \| "indexing-failed" \| "left-out" \| "empty-field" \| "no-word-in-common"` | yes | `in-results` exactly when the same search returns the record. `past-limit`: found, below the limit. `below-first-200`: ranked past the depth that is read. `below-minimum`: its score is under `minScore`. `removed-by-condition`: a condition leaves it out (`condition` says which). `not-indexed-yet`: waiting. `indexing-failed`: indexing gave up on it. `left-out`: the table indexes only some records, and not this one. `empty-field`: the searched field holds no text. `no-word-in-common`: found by keywords only, and it shares no word with the question. |
| `findBy` | `"meaning" \| "keywords" \| "both"` | yes | How the search finds. |
| `place` | `integer \| null` | yes | Its place in the ranking, from 1. Null when it has none. |
| `score` | `number \| null` | yes | Its meaning score. Null when it has none. |
| `condition` | `integer` | no | With `removed-by-condition`: the index in `clauses` of the first condition it does not meet. |
| `indexedWhen` | `string` | no | With `left-out`: the yes/no field that says which records are included. |

### `GET /v1/records/{id}/links/{relationKey}`

One record's links of one relation, one hop: which way each points, who produced it, its properties, and when it held — filtered by stamped link properties (`where`, ops eq ne in lt lte gt gte), optionally counted by one (`count`), ordered by a declared property or the stable key, and paged on `after`. For every link of the project as rows, use `GET /v1/links?project=`; to state or retract a curated link, `POST` or `DELETE` on this path.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record whose links to read. |
| `relationKey` | `string` | yes | The relation's KEY, not its id — relations are addressed by the stable key you chose when creating the relation. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `direction` | `"outgoing" \| "incoming" \| "either"` | no | Which way the links point, relative to this record. IGNORED for a symmetric relation. |
| `limit` | `integer` | no | How many links to return, 50 by default and at most 500, per page — walk further with `after`. |
| `includeExpired` | `"true" \| "false"` | no | Include links that have since been retracted. Off by default. |
| `orderBy` | `string` | no | Order by one of the relation's declared link properties. IGNORED when the relation declares none — read `orderedBy` on the response to see which ordering actually ran. |
| `orderDirection` | `"asc" \| "desc"` | no | Which way to sort. Only meaningful alongside `orderBy`. |
| `where` | `string \| string[]` | no | Narrow to links whose STAMPED filter column matches. Each value is `<property>:<op>:<value>` — `tag:eq:childhood`, `since:gte:2019-01-01`, `tag:in:a,b` — and the parameter is REPEATED to AND several clauses. `op` is one of eq, ne, in, lt, lte, gt, gte. `property` must be one of the relation's declared link filters (a table's link use names them in `element.filters`); any other name is 422 `LINK_FILTER_UNDECLARED`. The value is typed by the filter's column: a date filter takes an ISO instant, a number filter a number, a boolean `true`/`false`; a value that cannot be typed is 422. `ne` matches a link that CARRIES the property with another value — a link without it is unstamped and is not returned. Retracted links are out unless the read's history switch is on. While a declaration change is restamping the relation, clauses resolve against the map the rows are stamped for. |
| `count` | `string` | no | Group this record's links of the relation by ONE declared link filter and answer `counts: { value → n }` over the same links `where` and the history switch select and independent of `limit`. An undeclared name is 422 `LINK_FILTER_UNDECLARED`. Links that lack the property are not counted under any key. |
| `after` | `string` | no | The page after the one that answered this `nextCursor` — pass it back unchanged, with the same direction, ordering and filters. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `relationKey` | `string` | yes | The key of the relation these links belong to. |
| `links` | `object[]` | yes | The record's links under that relation. |
| `truncated` | `boolean` | yes | True when more links exist than this page holds. Usually `nextCursor` walks to them; under `orderBy` a read stops at a scan ceiling, and `truncated` with a null `nextCursor` says the ceiling cut it — order by the stable key to walk everything. |
| `nextCursor` | `string \| null` | yes | Pass as `after` for the next page; null on the last reachable page. |
| `prevCursor` | `string \| null` | yes | Always null: a traversal walks forward only. To go back, read again from the first page (no `after`). |
| `paging` | `null` | yes | Always null: a traversal is never counted — `count=` groups links by a property instead, and `truncated` says whether more exist. |
| `orderedBy` | `object` | yes | Which ordering ACTUALLY ran, so an ignored `orderBy` is visible. |
| `counts` | `object \| null` | yes | `{ value → n }` for the `count` filter, or null when none was asked. Keys are the stamped values as strings — an instant as ISO, a number or boolean as its text. Counted over every link in scope, never just the page. Holds at most 500 values, the largest counts first; `countsTruncated` says when there were more. Links without the property are in no group. |
| `countsTruncated` | `boolean` | yes | True when `counts` holds only the 500 largest groups because the links carried more distinct values. False when every value is present, or when no `count` was asked. |

Each item of `links`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `peerRecordId` | `string` | yes | The record at the far end of this link. |
| `direction` | `"outgoing" \| "incoming"` | yes | Which way this link points, relative to the record you asked about. |
| `origin` | `"field" \| "join-record" \| "curated"` | yes | Which kind of producer made this link — `field`, `curated` or `join-record`, spelled as the relation's own `producer` is. The relation's own producer says how links of it COULD come to exist; this says how this one did. |
| `producerKey` | `string` | yes | Who or what is responsible for this link — `curated:user:<id>`, `curated:flow:<label>`, `field:<Type>.<field>`, or a join type's key. A curated link can only be retracted by the actor that asserted it. |
| `properties` | `unknown` | no | The link's own properties, or null when the relation declares none. |
| `validFrom` | `string` | yes | When this link was asserted. |
| `validTo` | `string \| null` | yes | When it was retracted, or null while it still holds. Only ever non-null when you asked for expired links. |
| `matchedBy` | `string \| null` | yes | Which producer's row satisfied your `where` clauses — its `producerKey`. A symmetric pair asserted by two producers with different property values is two rows, and a clause returns the one that matched; this says which. Null when no `where` was sent. |

### `POST /v1/records/{id}/links/{relationKey}`

State a curated link of this relation from this record to `targetRecordId`, with the relation's declared properties. EDITOR on BOTH records, and a far end the caller cannot read is refused exactly like one that does not exist. Only a `curated` relation accepts a hand-stated link — links of `field` and `join-record` relations are produced from record data. To read one record's links, `GET` on this path; for every link of the project, `GET /v1/links?project=`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record the link is being asserted FROM. |
| `relationKey` | `string` | yes | The relation's KEY, not its id — relations are addressed by the stable key you chose when creating the relation. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `targetRecordId` | `string` | yes | The record at the other end of the link being asserted. |
| `properties` | `object` | no | The link's properties, matching what the relation declares. Sending any at all is refused outright when the relation declares none. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `linkId` | `string` | yes | The link that now stands. |
| `outcome` | `"asserted" \| "unchanged"` | yes | `asserted` — a new link, or a retracted one stated again. `unchanged` — it already stood, so nothing moved and its start time was deliberately left alone. |
| `revived` | `boolean` | yes | True when this brought back a link that had been retracted. It gets a NEW validity window rather than reopening the old one. |

### `DELETE /v1/records/{id}/links/{relationKey}/{peerRecordId}`

Retract the curated link this caller stated between the two records: it EXPIRES (its author and assertion time survive, readable with `includeExpired`) rather than being erased. Only the actor who asserted a link can retract it. To state one, `POST /v1/records/{id}/links/{relationKey}`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record the link is being asserted FROM. |
| `relationKey` | `string` | yes | The relation's KEY, not its id — relations are addressed by the stable key you chose when creating the relation. |
| `peerRecordId` | `string` | yes | The record at the OTHER end of the link to retract. Retracting removes one link, not every link of this relation on the record. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The link that was retracted. |
| `deleted` | `true` | yes | Always `true`: the link no longer holds. See `retracted` for what that means here. |
| `retracted` | `true` | yes | Always `true`. The link is EXPIRED, not deleted — who asserted it and when both survive, and it can be read again with `includeExpired`. |

### `POST /v1/records/{id}/merge`

Fold this record into another of its table and owner (`into`): every record naming it through a reference now names `into`, its curated links move to `into`, and it becomes a redirect — lists and queries leave it out, and `GET /v1/records/{id}` answers `into` with `redirectedFrom`. `into` processes once more. Answers `outcome: merged`, or `moving` when more records name it than one call moves (the rest move in the background). Merging the same pair again is harmless. Irreversible; ADMIN. To remove a record instead, use `DELETE /v1/records/{id}`; inside a flow, `record.merge`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record's id. Derived from its content at creation, not minted — and NOT re-derived by an edit, so an edited record keeps the id its original content produced. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `into` | `string` | yes | The id of the record that stays. Both records must be of one table and one owner. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record merged, echoed: now a redirect to `into`. |
| `into` | `string` | yes | The record that stays. |
| `outcome` | `"merged" \| "moving"` | yes | `merged` — every record that named it now names `into`. `moving` — more records named it than one call moves; the rest move in the background, and reading the old id already answers `into`. |
| `moved` | `integer` | yes | How many records naming it this call moved to `into`. |
| `remaining` | `integer` | yes | How many still name it and move in the background; 0 when `merged`. |

### `GET /v1/records/{id}/processing-stream`

Watch one record's processing live, as Server-Sent Events: a `snapshot` of where it stood when you connected, a `status` frame per transition (`pending`, `processing` with the step now starting, `ready`, `failed` with why), then `done`. A failed run is a `status` frame followed by a clean `done` — read the status, not the close. To read the record's result afterwards, `GET /v1/records/{id}`.

**Streams.** The success response is `text/event-stream`, not JSON. Event names: `snapshot`, `status`, `error`, `close`, `done`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record's id, as returned when it was created or listed. |

**Response `200`** (first frame shape, when declared)

One of 4 shapes:

Shape 1, with `recordId`, `status`, `statusError`, `statusUpdatedAt`, `at`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `recordId` | `string` | yes | The record being watched. |
| `status` | `"pending" \| "processing" \| "ready" \| "failed" \| "deleting" \| "merged"` | yes | Where the record stood WHEN YOU CONNECTED — the starting point, not a live tick. |
| `statusError` | `string \| null` | yes | Why it failed, when it has. Null in every other state. |
| `statusUpdatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `at` | `integer` | yes | When the server emitted this frame, in unix milliseconds. For correlating logs, not for ordering. |

Shape 2, with `status`, `at`, `requestId`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `status` | `"pending" \| "processing" \| "ready" \| "failed" \| "deleting" \| "merged"` | yes | The record's new state. ⚠️ A record FAILING is one of these frames followed by `done` — the STREAM completed fine, so do not read a clean close as a successful run. |
| `stepKey` | `string` | no | Key of the step now starting, within the flow `flowId` names. Present only while processing is under way. |
| `flowId` | `string` | no | The flow the starting step belongs to: the table's flow, or a flow it called. Present with `stepKey`. |
| `error` | `string` | no | Why it failed. Present only on the failing frame. |
| `at` | `integer` | yes | When the publisher emitted this frame, in unix milliseconds. For correlating logs. |
| `requestId` | `string` | yes | The request that started this processing run, for correlation. |

Shape 3, with `code`, `message`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `"CLIENT_TOO_SLOW" \| "INTERNAL"` | yes | A TRANSPORT fault, not a record failure — the connection broke. `CLIENT_TOO_SLOW` means you were not reading fast enough. Reconnect and take the snapshot again. |
| `message` | `string` | yes | What went wrong, in prose. |

Shape 4, with `type`, `reason`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `type` | `"close"` | yes | Always `close`. The server is ending the stream deliberately — this is an orderly goodbye, not a fault. |
| `reason` | `"lifetime" \| "transport-unavailable" \| "revoked" \| "terminal" \| "too-slow"` | yes | Why the stream is ending. ⚠️ If you do not recognise the value, treat it as `lifetime` and reconnect with jitter. |

### `POST /v1/records/{id}/reprocess`

Re-run the record's processing flow from a clean slate: its derived output, generated files, vocabularies and vector points are produced again. It removes the record's term assignments before the run, and a failed run does not bring them back. Its processed fields and generated files are replaced only when the run succeeds, and the record is indexed again then; a failed run keeps them. A successful run removes each generated file the record held before it that the run did not attach again and its processed fields do not name, even when it made no new one. Answers 202 once a worker has been asked; the record reads `pending` until it runs. The run is charged like the record's first processing, with nothing reused from a cache. Every run it queues is charged too; those read the cache unless queued with `replay: "clean"`. An edit (`PATCH`) never re-runs the flow — this is the gesture that does. To re-run many records of a table together, `POST /v1/record-reprocesses`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record's id. Derived from its content at creation, not minted — and NOT re-derived by an edit, so an edited record keeps the id its original content produced. |

**Response `202`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record a run was queued for, echoed. |
| `status` | `"pending"` | yes | Where the record now sits, waiting for the worker to claim it. |
| `mode` | `"full"` | yes | An explicit re-run is always a CLEAN SLATE — prior output, generated files, vocabularies and vector points are swept and regenerated, and the step cache is bypassed. ⚠️ Vocabularies included: a filing set by hand is swept with the rest, and the resolver decides again. ⚠️ Charged like the record's first processing, every model call included. An edit runs no flow at all, so it is not a cheaper version of this. |

### `GET /v1/records/{id}/stream/{field}`

One record's events on one `stream` field (a field its type declares with a `stream` use), newest first, within a window bounded by the field's retention, paged on `after`. A stream's events are rows appended by a flow's `record.append` step — no route writes them. The record's own `data` never holds a stream field; read it with `GET /v1/records/{id}`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record whose stream to read. |
| `field` | `string` | yes | The stream field — a field of the record's type that carries a `stream` use. Any other field is 422 `STREAM_FIELD_UNDECLARED`. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `from` | `string` | no | Oldest instant to include (ISO 8601). Omitted, the window opens at the field's retention cutoff (`now − retainDays`), or at the beginning of time for an unbounded stream — `bounded` on the response says which. A `from` older than the retention cutoff is 422 `STREAM_WINDOW_BEYOND_RETENTION`: those events may already be gone. |
| `to` | `string` | no | Newest instant to include (ISO 8601). Omitted, now — an event dated in the future is not returned until its time comes. |
| `where` | `string \| string[]` | no | Narrow to events whose STAMPED filter column matches. Each value is `<property>:<op>:<value>` — `action:eq:opened`, `score:gte:3`, `action:in:a,b` — and the parameter is REPEATED to AND several clauses. `op` is one of eq, ne, in, lt, lte, gt, gte. `property` must be one of the field's declared stream filters (the stream use names them in `filters`); any other name is 422 `STREAM_FILTER_UNDECLARED`. The value is typed by the filter's column: a date filter takes an ISO instant, a number filter a number, a boolean `true`/`false`; a value that cannot be typed is 422 under the same code. `ne` matches an event that CARRIES the property with another value — an event without it is unstamped and is not returned. While a declaration change is restamping the field, clauses resolve against the map the rows are stamped for. |
| `latest` | `"0" \| "1" \| "true" \| "false"` | no | `1` to return only the NEWEST event within the window (at most one), with `nextCursor: null`. `limit`, `after` and `before` are ignored. |
| `limit` | `integer` | no | Page size, 50 by default and at most 200. Events come newest first; follow `nextCursor` for older ones. |
| `after` | `string` | no | The page of OLDER events past this row — pass back the `nextCursor` you were given, an opaque keyset over `(at, eventId)`. A cursor this read did not issue is 400. Refused together with `before`. |
| `before` | `string` | no | The page of NEWER events before this row — pass back the `prevCursor` you were given. Refused together with `after`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `events` | `object[]` | yes | The record's events on this field, newest first. |
| `bounded` | `object` | yes | The time bound the read ran under. Only this says whether older events exist that were not in reach. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the next page of OLDER events; null when this page was the last within the bound. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page of NEWER events; null on the newest page. |
| `paging` | `null` | yes | Always null: a stream is never counted. `bounded` states the window, and the walk is exact. |

Each item of `events`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `at` | `string` | yes | The event's own time (ISO 8601) — what the stream is ordered and windowed by, never the time it was appended. |
| `eventId` | `string` | yes | The event's identity within the record: caller-supplied at append, or a hash of `(recordId, at, payload)`. Unique with `at`. |
| `payload` | `object` | yes | The event object as appended, its `at` property included. |

### `PUT /v1/records/{id}/vocabularies/{vocabularyKey}`

Choose the terms one record has in one vocabulary, replacing what it had there (an empty list clears it). A person's choice then stands: no model, flow, key or `reprocess` changes it until `release: true` gives the choice back. To file many records, run a flow; to manage the vocabulary itself, `POST /v1/vocabularies/{id}/terms`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record's id. Derived from its content at creation, not minted — and NOT re-derived by an edit, so an edited record keeps the id its original content produced. |
| `vocabularyKey` | `string` | yes | The vocabulary whose assignment on this record is being replaced. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `termIds` | `string[]` | no | Every term this record should have in this vocabulary, replacing what it has now. Duplicates collapse. Empty clears the vocabulary. The table's `uses.vocabularies.<key>.max` says how many one record may have. |
| `release` | `true` | no | Give the choice back: models, flows and keys may file this record again, and the terms stay until one does. Sent instead of `termIds`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record that was filed. |
| `terms` | `object[]` | yes | Every term the record carries now, across every vocabulary. |
| `filings` | `object[]` | yes | How the record is filed now, in each vocabulary. |

Each item of `terms`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `vocabulary` | `string` | yes | Key of the vocabulary the term belongs to. |
| `key` | `string` | yes | The term's CANONICAL key — alias-resolved ONE hop, so a record filed under a merged-away term shows its merge target and agrees with what a filter on it would match. |
| `label` | `string` | yes | The term's own display name. |
| `labels` | `object` | no | The term's label in other languages; left out when it has none. |
| `attributes` | `object` | no | The term's values for its vocabulary's attributes; left out when it has none. |
| `status` | `"active" \| "archived"` | yes | Where the term stands in its vocabulary. `archived` is a retired term the record still carries. Like `key`, it is the merge target's when the term was merged away. |

Each item of `filings`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `vocabulary` | `string` | yes | Key of the vocabulary. |
| `state` | `"waiting" \| "filed" \| "failed"` | yes | `waiting` while Kipory is still to file it, usually for seconds; `filed`; or `failed` after several tries. A record that waits or failed keeps the terms it had. |
| `error` | `string \| null` | yes | Why the last try did not file it. Null when nothing went wrong. |
| `retryAt` | `string \| null` | yes | When it is tried next. Null when no try is due. |
| `lockedBy` | `"person" \| "user" \| null` | yes | Who fixed the choice: a `person` of the project or a `user` of the product. No model, flow or key changes it until it is given back with `release: true`. Null when nobody did. |
| `filedAt` | `string \| null` | yes | When it was last filed. Null before the first time. |
| `terms` | `object[]` | yes | The terms, the surest first. Empty when none fits. |

### `POST /v1/records/aggregate`

Total a project's records: the records one question selects — `POST /v1/records/query`'s clauses, none for the whole table — split by up to two `groupBy` keys (a field, a date by day, week or month, the creation time, a vocabulary's terms, the status) and measured by named `measures` (`count`, `countDistinct`, `sum`, `avg`, `min`, `max`). The answer is one row per group, exact over every matching record with no page in between; `complete` is false when more groups exist than `limit`. A flow asks the same with `record.aggregate`. Reads as every user, as the query route does. A project runs two totals at once; a third answers 429 `RATE_LIMITED`, to send again in a moment. For the records themselves, `POST /v1/records/query`; for one number, a flow's `record.count`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id — the id `POST /v1/projects` answers and every `/v1/projects/{nodeId}` path takes. |
| `table` | `string` | yes | The table whose records are totalled. |
| `clauses` | `object[]` | no | Which records count: `POST /v1/records/query`'s clauses, every one holding, each value given as itself (no `{ literal }`). Left out or empty, every record of the table counts. A `search` clause, at any depth, is 422 `AGGREGATE_SEARCH_CLAUSE`: a meaning search ranks a few records and does not total them. |
| `groupBy` | `object[]` | no | Up to two keys to split the records by: `{ field }` (a field with a `filter` use), `{ field, bucket }` (a date field cut into `day`, `week` or `month`), `{ created }` (when the record was created), `{ vocabulary }` (the record's active terms; a record with two counts in both groups) or `{ status: true }`. `as` renames a key in the answer. Records with no value form one group keyed `null`. Left out, the answer is one row of totals. |
| `measures` | `object` | yes | The totals, by the name each row carries them under: `{ count: true }`, or `countDistinct`, `sum`, `avg`, `min` or `max` naming a field with a `filter` use. `sum` and `avg` take a number field; `min` and `max` a number or a date. Of no records, a count and a sum are `0` and the rest are left out. |
| `order` | `object` | no | Orders the groups by a key's or a measure's name. Left out: by the group keys, ascending, a `null` key last. |
| `limit` | `integer` | no | How many groups come back at most; more groups answer the first ones in order with `complete: false`. |
| `timeZone` | `string` | no | The IANA time zone days, weeks and months are cut in; a period's key is the instant it starts. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `groups` | `object[]` | yes | The groups, in `order`. Without `groupBy`, exactly one. |
| `complete` | `boolean` | yes | False when more groups exist than `limit`. |

### `POST /v1/records/bulk`

Write up to 500 records of one project in one change set: updates by id (`{id, version, data | merge}` — a backfill is one `merge` per record) and creates (`{table, data}`, with `onKeyTaken: "update"` to upsert by natural key — an import is one item per row). Every item is judged by the rules of `PATCH /v1/records/{id}` or `POST /v1/records` first; if any is refused, nothing is written and the 422 names each refused item (`details.issues[].path` = `items.<n>`). A record that moves between that judgement and the write answers 409 `RECORD_VERSION_STALE` with the same `details.issues`, nothing written: re-read those items and resend. `validateOnly: true` answers that verdict and what each item would do, writing nothing. Updates re-index and never re-run a flow; creates enqueue their table's flow. For one record, use the single routes.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id — the id `POST /v1/projects` answers and every `/v1/projects/{nodeId}` path takes. |
| `validateOnly` | `boolean` | no | Judge every item and write nothing: the answer is the verdict, with what each item would do. |
| `items` | `object[]` | yes | 1 to 500 writes, applied together or not at all. A record may appear once. A larger batch is several bulks. |

**Response `200`**

One of 2 shapes:

Shape 1, with `items`, `created`, `updated`, `unchanged`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `items` | `object[]` | yes | One entry per item, in the order sent. |
| `created` | `integer` | yes | How many records were created — counted over writes, so an upsert row a later row repeated the key of is not counted twice. |
| `updated` | `integer` | yes | How many records were changed. |
| `unchanged` | `integer` | yes | How many writes changed nothing (`existed` or `unchanged`). |

Each item of `items`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `index` | `integer` | yes | The item's position in `items`. |
| `id` | `string` | yes | The record written or converged on. |
| `outcome` | `"created" \| "existed" \| "updated" \| "unchanged"` | yes | `created` — a new record. `existed` — an identical create converged on the record already there. `updated` — an update, or an upsert that found its key, changed the record's `data`. `unchanged` — the edit left `data` as it was, so nothing was written. |
| `version` | `integer \| null` | yes | The record's `version` after the bulk — the next edit's lock. Null when it could not be re-read. |

Shape 2, with `ok`, `diagnostics`, `complete`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |
| `derived` | `object` | no | What the write WOULD do. Present when every item was judged, which is not the same as `ok`. |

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

### `POST /v1/records/compare-search`

Ask one table one question on its two indexes while a new one is built beside the one searches use, or after a switch while the old one is kept: both lists with their scores, where each record stands in both, and what each minimum score the table's stored searches use keeps of each. `old` is what `POST /v1/records/query` answers before the switch, in its order before any rerank: a search profile that reranks by default reorders its answer, and compare does so only with `rerank: true`. The new index may still be filling (`newIndexComplete: false`). The question is turned into a vector once per model; `rerank: true` reorders each list, each a search that costs credits. 404 when the table is in no build. Writes nothing. To switch, `PATCH /v1/search-index-builds/{id}`; to keep a question and its record for later runs, `POST /v1/kept-questions`; one index in every way it finds, `POST /v1/records/try-search`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id — the id `POST /v1/projects` answers and every `/v1/projects/{nodeId}` path takes. |
| `table` | `string` | yes | The table to ask, by its key. |
| `build` | `string` | no | The build to compare with. Omit for the table's open build, or else its switched one. |
| `text` | `string` | yes | The question, as a search would ask it. |
| `field` | `string` | no | The searched field to read. Omit for the table's default. |
| `findBy` | `"meaning" \| "keywords" \| "both"` | no | Omit for the search profile's default. |
| `clauses` | `object[]` | no | Conditions the results must meet, as in `POST /v1/records/query`. No `search` clause: the question is `text`. |
| `limit` | `integer` | no | How many results each index lists. |
| `rerank` | `boolean` | no | `true` reranks each list, charged once per list. Omitted: neither list is reranked, whatever the search profile's default. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `build` | `string` | yes | The build compared with. |
| `findBy` | `"meaning" \| "keywords" \| "both"` | yes | How both lists were found. |
| `live` | `"old" \| "new"` | yes | Which of the two lists searches use now: `old` before a switch, `new` after it. |
| `newIndexComplete` | `boolean` | yes | False while the new index is still being written: its list can miss records it will hold. |
| `old` | `object` | yes | The old index: the one in use before a switch, the kept one after it. |
| `new` | `object` | yes | The new index. |
| `charged` | `object` | yes | What this compare spent, each charged as a search's own: an embedding, and a rerank's flat price per list. |
| `moves` | `object[]` | yes | Each record of either list, with where it stands in both. |
| `minimumScoreEffect` | `object[]` | yes | For each minimum score the table's stored searches use: how many of each list it keeps. Empty when none uses one. |

Each item of `moves`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | A record in either list. |
| `oldPlace` | `integer \| null` | yes | Its place in the old list, from 1; null when absent. |
| `newPlace` | `integer \| null` | yes | Its place in the new list, from 1; null when absent. |

Each item of `minimumScoreEffect`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `minScore` | `number` | yes | A minimum score a stored search on this table uses. |
| `oldCount` | `integer` | yes | Records of the old list at or above it. |
| `newCount` | `integer` | yes | Records of the new list at or above it. |

### `POST /v1/records/fill`

Set, replace or clear one field on every record of a table that still needs it, up to 500 a call: `value` goes to the records that hold none, `value: null` clears the field where it is held, and `replaces` changes only the records holding that value. Send the same call until `more` is `false`; a record already done is not reached again. Each call is one change set, judged as `POST /v1/records/bulk` judges its items: one refused record refuses the call. `validateOnly: true` counts the records it would reach and writes nothing. Records re-index; no flow runs. Use it before a type change its records would refuse: fill a field, then require it; clear one, then remove it. When each record takes its own value, use `POST /v1/records/bulk`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id — the id `POST /v1/projects` answers and every `/v1/projects/{nodeId}` path takes. |
| `table` | `string` | yes | The table, as the project declares it. |
| `field` | `string` | yes | A field at the top of the record's `data`. |
| `value` | `unknown` | yes | What the records should hold. Without `replaces`, a value goes only to records that hold none, and `null` clears the field on records that hold one. |
| `replaces` | `string \| number \| boolean` | no | Change only the records holding exactly this value, as when a choice is dropped. |
| `validateOnly` | `boolean` | no | Write nothing: count the records it would reach and judge the first 500 of them. |

**Response `200`**

One of 2 shapes:

Shape 1, with `written`, `more`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `written` | `integer` | yes | How many records this call changed. |
| `more` | `boolean` | yes | Records are left that need it: send the same call again until `false`. |

Shape 2, with `ok`, `diagnostics`, `complete`, `derived`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |
| `derived` | `object` | yes | What the fill would reach. |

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

### `POST /v1/records/query`

Ask a project's records one question: a conjunction of clauses — `field` (`eq` `lt` `lte` `gt` `gte` `in`), `term`, `link` (with link filters, a count and one hop of peer clauses), `stream`, and at most one `search` (which may `rerank` its best results, costing credits for each such search, or `preferNewer`) — in the grammar a flow's `record.query` step authors, run by the same executor. `tables` in place of `table` ranks several tables on one embedding model in one answer, each score naming its record's table; this route reads as every user, so a table that keeps each user's records apart refuses the whole query. `fields` names the columns each row carries; empty means all of them. Leave `clauses` out to list the table's records, newest first. `linked` brings each record's linked records with it, each in this same row shape — the option a flow's `record.query` takes; a `linked` refusal is 422 `VALIDATION_FAILED` with its rule in `details.reason`. Writes nothing. A search that embeds its phrase or reranks is charged to the project as design-time work; a query with none costs nothing. For a page with the table's declared columns and a filter the address can spell, `GET /v1/records` is the simpler read.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id — the id `POST /v1/projects` answers and every `/v1/projects/{nodeId}` path takes. |
| `table` | `string` | no | The table the question is asked of; exactly one of `table` and `tables` is given. Every clause is validated against this table's `uses`: a field needs `filter`, a vocabulary `vocabularies`, a relation `link`, a stream field `stream`, and a search clause a `search` use somewhere on the table. |
| `tables` | `string[]` | no | Several tables to rank in one answer, 2 to 8, in place of `table`. To be found by meaning or by both they must use one embedding model (`QUERY_TABLES_MODEL_MISMATCH`); every clause must be answerable by each (`QUERY_CLAUSE_UNROUTED` names the table that cannot), and the query must hold a `search` clause (`QUERY_TABLES_NEED_SEARCH`). The answer is in the search's own order, has no cursor, and each entry of `scores` names its record's table. This route reads as every user, so a table that keeps each user's records apart refuses the whole query. |
| `clauses` | `object[]` | no | Every returned record satisfies ALL of these — a conjunction, never an OR. Left out, the answer is the table's records, newest first, paged by `after` / `before` (an empty list is refused). Kinds: `field` (a slot column) `{ kind, field, op, value }` with `op` one of eq/lt/lte/gt/gte/in, `in` taking a list; `term` (a vocabulary assignment) `{ kind, vocabulary, slug }`, `slug` being the term's key; `link` (a relation) `{ kind, relation, direction?, where?, count?, peer? }` — `direction` outgoing/incoming/either, `where` stamped link filters `{ property, op, value }`, `count` `{ op, n }`, and `peer` one hop of `field`/`term` clauses, and at most one `search`, on the far record; `stream` (event rows) `{ kind, field, window?, where?, count? }` — exists/none/count inside a window; and at most one `search` `{ kind, field?, text, findBy?, minScore?, passage? }` (one searched field is ranked against the phrase, or against another record named by `likeRecordId`; `findBy` is `meaning`, `keywords` or `both`, and the search profile's default when left out; `minScore` leaves out records scoring below it and is refused with `keywords`; `passage` asks for the text of each record's best-matching part). A clause the type's `uses` did not route is 422 `QUERY_CLAUSE_UNROUTED`, with the remedy in the message. |
| `limit` | `integer` | no | How many records come back at most. For an exact-only query this is the page size; with a `search` clause it is the number of results. |
| `order` | `object` | no | How the answer is ordered. Omitted: closest first when the query has a `search` clause of its own, newest created first otherwise. `field` orders by one of the type's own fields carrying a `filter` use (a date, number, true/false or text field; equal values newest first under `asc`; a record with no value in it is left out), and an exact-only query pages by it; beside a `search` clause it re-orders the ranking, which stays bounded. A text field needs the type's `maxLength` of at most 500, as it is now: otherwise 422 `VALIDATION_FAILED` with `details.reason` `QUERY_ORDER_TEXT_UNBOUNDED`. A cursor belongs to the order that minted it. |
| `fields` | `string[]` | no | Which of the table's columns each row's `fields` list carries, by name. Empty or omitted: every column. The entries keep the table's declared order, and the rest of the row, `scores` and a `passage` are unchanged. A name that is not a column of the table is 422 `RECORD_PROJECTION_UNKNOWN_FIELD`, with the columns in the message. With `tables`, a name any of the tables has as a column; each row carries the named columns its own table has. |
| `linked` | `object` | no | The records each answered record is linked to, brought with it under `linked.<name>` — the option a flow's `record.query` takes. Per linked read: `relation`, `direction` (`outgoing` default, `incoming`), `peerTable` when the relation reaches several, `fields` (the fields each linked record carries in `values`; absent or empty is all of them, `["id"]` none), and for a linked read that brings a list `limit` (required), `sortField`, `order` and `onMore`; one more level under `linked`. Linked records are read across every owner, as the answer's own records are, and carry no vocabulary terms (`include.vocabularies` is refused). Each refusal below is 422 `VALIDATION_FAILED` with its rule in `details.reason`: an linked read the project's relations cannot answer (a `LINKED_*` rule, before anything is read); a list longer than its `limit`, `RECORD_LINKED_HAS_MORE`, unless `onMore: "stop"`, which keeps the first `limit` and marks the record in `linkedMore`; more linked records than one read may bring, `RECORD_LINKED_TOO_MANY`. |
| `counts` | `string[]` | no | Vocabularies to count: how many matching records each of their terms has, answered as `counts` with the first page and left out of a page read with `after` or `before`. The whole matching set is counted, not the page; with a `search` clause, the records the search found. A vocabulary the table does not list is 422 `QUERY_CLAUSE_UNROUTED`. Not with `tables`. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `records` | `object[]` | yes | The records satisfying every clause — in keyset order (newest first) for an exact-only query, best first when a `search` clause ran. The list route's row shape, without `values`, carrying `linked` when the query names it. On a query of several tables (`tables`) each row carries its own table's fields, and `scores` names the table of the row at each position. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |
| `paging` | `null` | yes | Always null: a query is never counted. An exact-only answer is walked by `after` / `before`; a ranking has no position to count from. |
| `bounded` | `false \| object` | yes | `false`: every record satisfying every clause is in reach. Otherwise the answer is a ranking of at most `bound` records — because the search clause ran alone (`search-only`); because the exact intersection exceeded the pushdown cap and the search clause had to run first (`pushdown-cap`); or because every satisfying record WAS scored exactly but more than the request's `limit` satisfied, so only the best `bound` are returned (`limit`); or because a link's far end was searched, so only records linked to the best `bound` peers are in reach (`peer-limit`). Under any reason, `bound` is the request's `limit` when that is the smaller number. Never omitted. |
| `explanation` | `object` | yes | How the answer was produced: one row per clause that ran, in the order it ran, and what was pushed into the vector store. STATED on every response. |
| `emptiedBy` | `integer` | no | Present when an exact clause's leg emptied the intersection: its index in `clauses`. No later leg ran and the vector index was not touched, so `records` is empty by that clause's doing and not by the ranking's. A `search` clause's index is named when its `minScore` removed every record it ranked. |
| `scores` | `object[]` | no | Present when the query's own `search` clause ranked: one entry per returned record, in the order of the records. Absent on a query with no `search` clause of its own. |
| `counts` | `object` | no | Present on the first page of a query that names `counts`: the matching records by term, per vocabulary. A record filed under several terms counts once under each, so the numbers do not add up to `records`. |

Each item of `records`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record's id, and the open address. |
| `identity` | `object` | yes | What to CALL this row — its declared natural key where the type has one, a fragment of its own content where it does not, and its id where neither is readable. Carries which of the three it was. |
| `preview` | `string \| null` | yes | Null when the identity IS the record's own content. |
| `table` | `string` | yes | This row's own type. Present on every row, including a single-type page. |
| `status` | `"pending" \| "processing" \| "ready" \| "failed" \| "deleting" \| "merged"` | yes | Where the record is in processing. |
| `statusError` | `string \| null` | yes | What went wrong, for a failed record. Null otherwise. |
| `failure` | `object \| null` | yes | How the record's latest processing failed and whose failure it was: its class, owner, whether processing it again could help, and the step that failed when one did. Null unless the record is `failed`. |
| `processing` | `object` | yes | The record's processing history in two numbers, for deciding whether to send a failed record back with `record.enqueue-process`. |
| `owner` | `object` | yes | Whether this record belongs to the project or to one person. |
| `fields` | `object[]` | yes | One entry per column, in the same order. |
| `terms` | `object[]` | yes | Vocabulary the record is filed under, CAPPED on the wire. Compare `termCount` to learn whether this is all of them. |
| `termCount` | `integer` | yes | How many terms the record actually carries. ⛔ NOT `terms.length` once the cap bites. |
| `fileCount` | `integer` | yes | How many files are attached. Counted, never listed, per row. |
| `indexState` | `"current" \| "stale" \| "never"` | yes | Whether this record can be found by meaning right now. |
| `indexedAt` | `string \| null` | yes | When it was last indexed. Null means it never has been. |
| `indexCutFields` | `string[]` | yes | Fields whose text is longer than search indexes. The start of each is searchable; the rest is kept on the record and no search finds it. Empty when nothing was cut. |
| `createdAt` | `string` | yes | When the record arrived. |
| `updatedAt` | `string` | yes | When it last changed. |
| `version` | `integer` | yes | Its optimistic-concurrency token, for a later write. |
| `computing` | `boolean` | yes | True while this record's computed values are not yet current: a related record changed, or the table's computed fields are still being computed for stored records. A value carried over from a field kept by hand has no `computedAt` until computed. Always false for a table with no computed fields. |
| `shapeStamp` | `string \| null` | yes | Names the processed shape this record's processed values were last stored under by its table's flow. Equal to the table's `shape.identifier` (`GET /v1/tables/{id}?expand=shape`) when the record holds the table's current processed fields. Null for a record never processed, for one processed before records were stamped, for one an undo or a rewind put back to values from then, and for one a flow's `record.update` gave processed values while it was not on the table's current shape. A record not on the current shape answers only the fields the table has now; bring it to the current shape with `POST /v1/records/{id}/reprocess`. |
| `linked` | `object` | no | The records this record is linked to, one key per linked read of the query's `linked`: a record (absent when there is none) for a linked read that brings one, a list (empty when none) for a linked read that brings several. Each is a record of its own table in this same shape, its `values` holding the fields the linked read names. Present only when the query names `linked`. |
| `linkedMore` | `object` | no | The `linked` lists cut at their `limit` under `onMore: "stop"`, by linked read name. Absent when none was cut. |

Each item of `scores`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The record's id — one of `records`. |
| `table` | `string` | no | Present on every entry of a query that named several tables (`tables`): the table the record at this position belongs to. Rows of different tables carry different fields; this tells them apart. |
| `score` | `number \| null` | yes | How close in meaning the record's closest part is: a cosine similarity, on the same scale for every table. Higher is closer; a poor match can be negative. Null when found by `keywords`, which has no such score. The order says the rank, never this number. |
| `passage` | `object` | no | The record's best-matching part, when the clause asked (`passage: true`) and the record is indexed in more than one part. |
| `passageStale` | `true` | no | Present in place of `passage` when the record changed after it was last indexed, so the part that was scored can no longer be quoted. |

### `POST /v1/records/try-search`

Ask one table one question in every way its search profile is indexed for: by meaning, by keywords, and by both when it has the two. Each way answers what `POST /v1/records/query` answers for the same question, conditions and limit, with the words of the question marked in each record's searched text. While keywords are still being added, every way that uses them answers `ready: false` and no records, where a query by both would answer by meaning. It reads the index in use, never settings not saved yet. The question is turned into a vector once for all the ways, and not at all by keywords alone. `rerank: true` reorders each way listed, and each is a search that costs credits; left out, the search profile's saved default decides. Writes nothing. To search in one way, `POST /v1/records/query`; to learn why one record is or is not in a search, `POST /v1/records/{id}/explain-search`; to see how a table's records split into pieces, `POST /v1/search-profiles/{id}/split-preview`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project's node id — the id `POST /v1/projects` answers and every `/v1/projects/{nodeId}` path takes. |
| `table` | `string` | yes | The table to ask, by its key. |
| `text` | `string` | yes | The question, as a search would ask it. |
| `field` | `string` | no | The searched field to read. Omit for the table's default. |
| `clauses` | `object[]` | no | Conditions the results must meet, as in `POST /v1/records/query`. No `search` clause: the question is `text`. |
| `limit` | `integer` | no | How many results each way lists. |
| `rerank` | `boolean` | no | `true` has each way listed reranked, charged once per way; `false` lists each in its own order. Omit for the search profile's saved default. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `field` | `string` | yes | The searched field that was read. |
| `ways` | `object[]` | yes | Each way the table's search profile is indexed for: one, or meaning, keywords and both. |

Each item of `ways`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `findBy` | `"meaning" \| "keywords" \| "both"` | yes | The way this list was found. |
| `isDefault` | `boolean` | yes | Whether a search that does not say finds this way. |
| `ready` | `boolean` | yes | False while keywords are still being added to the table: the list is empty. |
| `records` | `object[]` | yes | The records, best first. |
| `scores` | `object[]` | yes | One entry per record, in the same order. |
| `matched` | `object[]` | yes | One entry per record, in the same order. |
