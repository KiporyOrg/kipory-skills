<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Relations

How records may link: a relation, and its ends — the pairs of tables it connects and the field that makes each pair's links (`from`/`to`, or `between`). Restate the ends to add or remove a pair.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/relations`](#get-v1-relations) |  |
| `POST` | [`/v1/relations`](#post-v1-relations) |  |
| `GET` | [`/v1/relations/{id}`](#get-v1-relations-id) |  |
| `PATCH` | [`/v1/relations/{id}`](#patch-v1-relations-id) |  |
| `DELETE` | [`/v1/relations/{id}`](#delete-v1-relations-id) |  |

### `GET /v1/relations`

List a project's relations — the named links its records can carry between tables — each with the `version` its PATCH takes. Each answers its ends (`from`/`to`, or `between`). `expand` adds `linkCount`, `liveLinkCount`, `ends` (the pairs of tables, without per-pair delete verdicts) and `readiness`. The same rows ride `GET /v1/bootstrap` (by id, live); the authored form is the `relations` section of `GET /v1/projects/{nodeId}/document` (by key). The links themselves: `GET /v1/records/{id}/links/{relationKey}` and `GET /v1/links?project=`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose relations to list. Required. |
| `expand` | `string` | no | Optional expansions, comma-separated. One or more of: linkCount, liveLinkCount, ends, readiness. Each adds a computed field to the response and may cost extra queries, so ask only for what you will read. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `relations` | `object[]` | yes | The project's relations, unpaginated. |

Each item of `relations`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of the relation — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | The relation's key, unique within the project. Renameable by ADMIN: its links, its ends and every reference move with it. |
| `label` | `string` | yes | Human-readable name. |
| `description` | `string` | yes | What this relationship means. |
| `minConfidence` | `number \| null` | yes | Reserved. Nothing currently produces a confidence score, so this has no effect today. |
| `direction` | `"directed" \| "symmetric"` | yes | Whether a link's two ends mean different things. `directed` keeps `from` → `to` as an ordered pair; `symmetric` treats them as interchangeable — state the ends in whichever order you like and reads accept either, and links of the relation are stored in one canonical order so a pair is never recorded twice. |
| `from` | `string \| object` | no | Where links start, for a relation of one pair: `<table>.<field>` (the field's value names the target), `{ field: <table>.<field>, onTargetDelete?, unresolved?, scope?, element? }` with link options, or `<table>` for a `curated` or `join-record` relation. Not with `between`. |
| `to` | `string \| object` | no | Where links end, for a relation of one pair: `<table>`, or — in a `symmetric` relation, where either end may hold the field — `<table>.<field>` / `{ field, … }`. Not with `between`. |
| `between` | `object[]` | no | The pairs a relation of several pairs connects, each `{ from, to }` as above. Not with `from`/`to`. |
| `producer` | `"field" \| "join-record" \| "curated"` | yes | How links of this relation come into existence — derived from a field (`field`), carried by a join record (`join-record`), or stated by hand (`curated`). |
| `cardinality` | `"many-to-one" \| "many-to-many" \| null` | yes | How many links of this relation one record may have — `many-to-one` or `many-to-many`. Null when it was never declared, and always null for a curated relation. |
| `propertiesDataTypeId` | `string \| null` | yes | Type describing the properties a link of this relation may carry, or null when links carry none. On a `join-record` relation it validates nothing — a join link carries the join record's own data whatever this says — and only permits ordering a traversal by a property. |
| `sortOrder` | `integer` | yes | Position among the project's relations, ascending. |
| `linkFilters` | `object \| null` | yes | Which element properties links of this relation can be filtered on, and the link column each is stamped into — derived from the fields the relation's ends name on the declaring tables (`element.filters`), read-only here. Null when no table declares a filter on this relation. |
| `linkRestampPending` | `boolean` | yes | True while live links are being restamped after `linkFilters` changed. Reads resolve `where`/`count` clauses against `stampedLinkFilters` until it clears. |
| `stampedLinkFilters` | `object \| null` | yes | The map the link rows are currently stamped for. Equals `linkFilters` once a restamp has converged; the one clauses are resolved against meanwhile. |
| `version` | `integer` | yes | Increments on every write. Send it back on a PATCH to be refused with 409 if someone edited the relation in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `linkCount` | `integer` | no | How many links of this relation exist, present when you pass `expand=linkCount` — and on the create's echo, and on an update's echo that passes no `expand`. Deleting the relation deletes all of them, so this is the blast radius. |
| `liveLinkCount` | `integer` | no | How many links of this relation are currently valid, present only when you pass `expand=liveLinkCount`. NOT `linkCount`, which also counts retracted links — retraction is by expiry, not deletion, so the two diverge as a producer rewrites its links. This is the number that matches what a read of the links returns. |
| `ends` | `object[]` | no | Which pairs of tables this relation connects, one entry per pair, present when you pass `expand=ends` — and always on the create's echo. Never empty — a relation connects at least one pair, and the last one cannot be removed. Each entry carries the pair's id, and — on a read of one relation — `deleteRefusal`. |
| `readiness` | `object` | no | Whether this relation is doing anything and why not, present only when you pass `expand=readiness`. `blocked` cannot produce a link; `inert` is wired to nothing; `unproven` is wired and has produced nothing; `ready` is carrying links. NOT derivable from the counts — an unpaired relation and a relation declared a minute ago both report zero. |

### `POST /v1/relations`

Create one relation with where its links run — `from`/`to` for one pair, `between` for several; a `from: <table>.<field>` makes the links from that field — and, optionally, a `declaration` (a generated field, or a join table), in one transaction. A generated field is written on an existing type, which changes what the callers of the endpoints and tables bound to a flow resolving that type send or read: the answer lists each change in `contractChanges`, and one that breaks them is refused (409 `CONTRACT_BREAK_NOT_ACCEPTED`) until `acceptBreaks` names each broken endpoint or table — only an admin of the project may accept (403 `CONTRACT_BREAK_FORBIDDEN` otherwise); a name the project does not have is 422. With `validateOnly: true` it answers whether the relation would be created, the `readiness` it would be born in and what it changes for callers (`contractChanges`, `permissions`), writing nothing (200; a created relation is 201). More pairs later: restate the ends on `PATCH /v1/relations/{id}`. Several relations at once: the `relations` section of `POST /v1/projects/{nodeId}/document` (preview it with `/plan`).

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project that will own the relation. |
| `key` | `string` | yes | The relation's key, unique within the project. Renameable later, with its links (`PATCH /v1/relations/{id}` with `key`). Lowercase letters and digits in words joined by single dashes, like `rock-pool`, up to 64 characters. |
| `label` | `string` | yes | Human-readable name. |
| `description` | `string` | yes | What this relationship means. Required and non-empty — `null` or a blank string is refused, in a project document's `relations` too. |
| `minConfidence` | `number \| null` | no | Reserved; has no effect today. |
| `direction` | `"directed" \| "symmetric"` | no | Whether the two ends mean different things. Choose deliberately — it decides whether `(fromTableKey, toTableKey)` order is meaningful. |
| `producer` | `"field" \| "join-record" \| "curated"` | no | How links of this relation come into existence: `curated` or `join-record`, which name tables only. `field` is implied by a `from: <table>.<field>`, and written only for a relation no field feeds yet (with `declaration.generate`). It cannot change once the relation exists. |
| `cardinality` | `"many-to-one" \| "many-to-many" \| null` | no | How many links of this relation one record may have: `many-to-one` or `many-to-many`. Leave unset for a curated relation, where it does not apply. |
| `propertiesDataTypeId` | `string \| null` | no | Type describing properties links may carry. Omit for links with none. |
| `sortOrder` | `integer` | no | Position among the project's relations. |
| `from` | `string \| object` | no | Where links start, for a relation of one pair: `<table>.<field>` (the field's value names the target), `{ field: <table>.<field>, onTargetDelete?, unresolved?, scope?, element? }` with link options, or `<table>` for a `curated` or `join-record` relation. Not with `between`. |
| `to` | `string \| object` | no | Where links end, for a relation of one pair: `<table>`, or — in a `symmetric` relation, where either end may hold the field — `<table>.<field>` / `{ field, … }`. Not with `between`. |
| `between` | `object[]` | no | The pairs a relation of several pairs connects, each `{ from, to }` as above. Not with `from`/`to`. |
| `declaration` | `object` | no | The producer's own declaration, spliced into the table's `relations` in the same transaction as the relation. Omit to declare it later. |
| `acceptBreaks` | `object` | no | With a `declaration` that generates a field: the endpoints and tables whose callers the new field may break, by key. A new optional field breaks nobody: an endpoint and a flow-backed table both follow their flow as it is now, so the field is all they meet. Needs an admin of the project. |
| `validateOnly` | `boolean` | no | Check this body and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |
| `contractChanges` | `object[]` | yes | Every endpoint and table whose contract this write changes, with each change and its verdict. Empty when the write changes no caller's contract. A breaking row is saved only when an admin of the project names it in `acceptBreaks`, or when it says `uncalled`: nobody but test users has called that endpoint. |
| `acceptBreaksNotNeeded` | `object` | no | Names in `acceptBreaks` that were not needed: their contract does not break. They do not refuse the write; drop them next time. |
| `brokenPages` | `string[]` | no | The written pages of the project's `ui` section that are broken in the state this write leaves: each still uses an endpoint, input or field the project no longer has, and visitors see it as unavailable until a later write makes it whole. A write that newly breaks one is refused until `acceptBreaks.pages` names it. Absent when the project has no written page. |
| `permissions` | `object` | yes | What the caller's role lets the write do. |
| `derived` | `object` | no | What the write WOULD have computed. Present whenever the body was coherent enough to derive it, which is not the same as `ok` — a draft with a warning still derives. |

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

Each item of `contractChanges`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"endpoint" \| "table" \| "tool" \| "page"` | yes | Whether `key` names an endpoint, a table, a tool, or a written page of the `ui` section. A `page` row is breaking when the write leaves the page using what the project no longer has: each change names the place in the page (`ui.pages.<key>…`), the `UI_*` code in `keyword` and rule `not-classified`. |
| `key` | `string` | yes | The endpoint's, table's or tool's key, or the page's key. |
| `verdict` | `"safe" \| "breaking"` | yes | `breaking` when any of its changes is breaking, else `safe`. A row whose contract did not change is not listed. |
| `changes` | `object[]` | yes | Each change, ordered by side, then place, then rule, so the plan and the write list them alike. |
| `mustAccept` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` does not name it: the write is refused until it does. |
| `accepted` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` names it. |
| `uncalled` | `true` | no | On an endpoint's breaking row: nobody but the project's test users has called it, so the break reaches no caller and is saved without `acceptBreaks`. Absent once a person, a visitor or an API key called it. |
| `consequences` | `object[]` | no | On a table's row: what the change does to the table's stored records, each with a count. The write carries each one out. A count never refuses the write; one consequence can: a `stream-migration` on a table whose stream is already being migrated is refused with 409 `STREAM_MIGRATING`. Absent on an endpoint's row and when nothing stored is affected. |

**Response `201`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of the relation — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | The relation's key, unique within the project. Renameable by ADMIN: its links, its ends and every reference move with it. |
| `label` | `string` | yes | Human-readable name. |
| `description` | `string` | yes | What this relationship means. |
| `minConfidence` | `number \| null` | yes | Reserved. Nothing currently produces a confidence score, so this has no effect today. |
| `direction` | `"directed" \| "symmetric"` | yes | Whether a link's two ends mean different things. `directed` keeps `from` → `to` as an ordered pair; `symmetric` treats them as interchangeable — state the ends in whichever order you like and reads accept either, and links of the relation are stored in one canonical order so a pair is never recorded twice. |
| `from` | `string \| object` | no | Where links start, for a relation of one pair: `<table>.<field>` (the field's value names the target), `{ field: <table>.<field>, onTargetDelete?, unresolved?, scope?, element? }` with link options, or `<table>` for a `curated` or `join-record` relation. Not with `between`. |
| `to` | `string \| object` | no | Where links end, for a relation of one pair: `<table>`, or — in a `symmetric` relation, where either end may hold the field — `<table>.<field>` / `{ field, … }`. Not with `between`. |
| `between` | `object[]` | no | The pairs a relation of several pairs connects, each `{ from, to }` as above. Not with `from`/`to`. |
| `producer` | `"field" \| "join-record" \| "curated"` | yes | How links of this relation come into existence — derived from a field (`field`), carried by a join record (`join-record`), or stated by hand (`curated`). |
| `cardinality` | `"many-to-one" \| "many-to-many" \| null` | yes | How many links of this relation one record may have — `many-to-one` or `many-to-many`. Null when it was never declared, and always null for a curated relation. |
| `propertiesDataTypeId` | `string \| null` | yes | Type describing the properties a link of this relation may carry, or null when links carry none. On a `join-record` relation it validates nothing — a join link carries the join record's own data whatever this says — and only permits ordering a traversal by a property. |
| `sortOrder` | `integer` | yes | Position among the project's relations, ascending. |
| `linkFilters` | `object \| null` | yes | Which element properties links of this relation can be filtered on, and the link column each is stamped into — derived from the fields the relation's ends name on the declaring tables (`element.filters`), read-only here. Null when no table declares a filter on this relation. |
| `linkRestampPending` | `boolean` | yes | True while live links are being restamped after `linkFilters` changed. Reads resolve `where`/`count` clauses against `stampedLinkFilters` until it clears. |
| `stampedLinkFilters` | `object \| null` | yes | The map the link rows are currently stamped for. Equals `linkFilters` once a restamp has converged; the one clauses are resolved against meanwhile. |
| `version` | `integer` | yes | Increments on every write. Send it back on a PATCH to be refused with 409 if someone edited the relation in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `linkCount` | `integer` | no | How many links of this relation exist, present when you pass `expand=linkCount` — and on the create's echo, and on an update's echo that passes no `expand`. Deleting the relation deletes all of them, so this is the blast radius. |
| `liveLinkCount` | `integer` | no | How many links of this relation are currently valid, present only when you pass `expand=liveLinkCount`. NOT `linkCount`, which also counts retracted links — retraction is by expiry, not deletion, so the two diverge as a producer rewrites its links. This is the number that matches what a read of the links returns. |
| `ends` | `object[]` | no | Which pairs of tables this relation connects, one entry per pair, present when you pass `expand=ends` — and always on the create's echo. Never empty — a relation connects at least one pair, and the last one cannot be removed. Each entry carries the pair's id, and — on a read of one relation — `deleteRefusal`. |
| `readiness` | `object` | no | Whether this relation is doing anything and why not, present only when you pass `expand=readiness`. `blocked` cannot produce a link; `inert` is wired to nothing; `unproven` is wired and has produced nothing; `ready` is carrying links. NOT derivable from the counts — an unpaired relation and a relation declared a minute ago both report zero. |
| `touched` | `object[]` | yes | Rows of OTHER resources whose `version` this write moved, with the version each holds now. Empty when the write moved only the resource it addressed. Update the copies you hold before their next PATCH. |
| `contractChanges` | `object[]` | yes | Every endpoint and table whose contract this write changes, with each change and its verdict. Empty when the write changes no caller's contract. A breaking row is saved only when an admin of the project names it in `acceptBreaks`, or when it says `uncalled`: nobody but test users has called that endpoint. |
| `acceptBreaksNotNeeded` | `object` | no | Names in `acceptBreaks` that were not needed: their contract does not break. They do not refuse the write; drop them next time. |
| `brokenPages` | `string[]` | no | The written pages of the project's `ui` section that are broken in the state this write leaves: each still uses an endpoint, input or field the project no longer has, and visitors see it as unavailable until a later write makes it whole. A write that newly breaks one is refused until `acceptBreaks.pages` names it. Absent when the project has no written page. |

Each item of `between`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `from` | `string \| object` | yes | Where a link starts: `<table>.<field>` (or `{ field, … }` with link options) when a field names the links, or `<table>` for a `curated` or `join-record` relation. |
| `to` | `string \| object` | yes | Where a link ends: `<table>`, or in a `symmetric` relation `<table>.<field>` (or `{ field, … }`) when that end's field names the links. |

Each item of `ends`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `from` | `string` | yes | Key of the table this pair starts at (on a `symmetric` relation the two ends are interchangeable). |
| `to` | `string` | yes | Key of the table this pair ends at. |
| `id` | `string` | yes | The pair's own id. |
| `deleteRefusal` | `object \| null` | no | Why removing this pair — restating the relation's ends without it — would be refused right now, in the words that write would use; `null` when nothing about the pair stands in the way — removing a pair also needs the ADMIN role and a project that is not retired. Present on a read of one relation — `GET /v1/relations/{id}?expand=ends`, the create's echo, and an update's echo when it passes `expand=ends`; absent on the list. The live links are counted when you read, so a link written afterwards can still make the removal refuse — with this same sentence. |

Each item of `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `resource` | `string` | yes | Which design resource the row belongs to, spelled as the bootstrap read spells its sections — `tables`, `types`, `relations`, … — or, for `terms`, which the bootstrap does not carry, as its route does (`/v1/terms/{id}`). |
| `id` | `string` | yes | The row's id. |
| `version` | `integer` | yes | The row's optimistic-lock version AFTER this write. Replace the version you cached for this row with it; a PATCH sent with the old one is refused with 409. |

Each item of `contractChanges`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"endpoint" \| "table" \| "tool" \| "page"` | yes | Whether `key` names an endpoint, a table, a tool, or a written page of the `ui` section. A `page` row is breaking when the write leaves the page using what the project no longer has: each change names the place in the page (`ui.pages.<key>…`), the `UI_*` code in `keyword` and rule `not-classified`. |
| `key` | `string` | yes | The endpoint's, table's or tool's key, or the page's key. |
| `verdict` | `"safe" \| "breaking"` | yes | `breaking` when any of its changes is breaking, else `safe`. A row whose contract did not change is not listed. |
| `changes` | `object[]` | yes | Each change, ordered by side, then place, then rule, so the plan and the write list them alike. |
| `mustAccept` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` does not name it: the write is refused until it does. |
| `accepted` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` names it. |
| `uncalled` | `true` | no | On an endpoint's breaking row: nobody but the project's test users has called it, so the break reaches no caller and is saved without `acceptBreaks`. Absent once a person, a visitor or an API key called it. |
| `consequences` | `object[]` | no | On a table's row: what the change does to the table's stored records, each with a count. The write carries each one out. A count never refuses the write; one consequence can: a `stream-migration` on a table whose stream is already being migrated is refused with 409 `STREAM_MIGRATING`. Absent on an endpoint's row and when nothing stored is affected. |

### `GET /v1/relations/{id}`

Read one relation by id, with the `version` its PATCH takes. `expand=ends` here carries each pair's `deleteRefusal` — the answer a PATCH dropping that pair from the ends would give; `expand` also adds `linkCount`, `liveLinkCount` and the full `readiness`. Every relation of a project: `GET /v1/relations?project=` or `GET /v1/bootstrap`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The relation's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expand` | `string` | no | Optional expansions, comma-separated. One or more of: linkCount, liveLinkCount, ends, readiness. Each adds a computed field to the response and may cost extra queries, so ask only for what you will read. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of the relation — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | The relation's key, unique within the project. Renameable by ADMIN: its links, its ends and every reference move with it. |
| `label` | `string` | yes | Human-readable name. |
| `description` | `string` | yes | What this relationship means. |
| `minConfidence` | `number \| null` | yes | Reserved. Nothing currently produces a confidence score, so this has no effect today. |
| `direction` | `"directed" \| "symmetric"` | yes | Whether a link's two ends mean different things. `directed` keeps `from` → `to` as an ordered pair; `symmetric` treats them as interchangeable — state the ends in whichever order you like and reads accept either, and links of the relation are stored in one canonical order so a pair is never recorded twice. |
| `from` | `string \| object` | no | Where links start, for a relation of one pair: `<table>.<field>` (the field's value names the target), `{ field: <table>.<field>, onTargetDelete?, unresolved?, scope?, element? }` with link options, or `<table>` for a `curated` or `join-record` relation. Not with `between`. |
| `to` | `string \| object` | no | Where links end, for a relation of one pair: `<table>`, or — in a `symmetric` relation, where either end may hold the field — `<table>.<field>` / `{ field, … }`. Not with `between`. |
| `between` | `object[]` | no | The pairs a relation of several pairs connects, each `{ from, to }` as above. Not with `from`/`to`. |
| `producer` | `"field" \| "join-record" \| "curated"` | yes | How links of this relation come into existence — derived from a field (`field`), carried by a join record (`join-record`), or stated by hand (`curated`). |
| `cardinality` | `"many-to-one" \| "many-to-many" \| null` | yes | How many links of this relation one record may have — `many-to-one` or `many-to-many`. Null when it was never declared, and always null for a curated relation. |
| `propertiesDataTypeId` | `string \| null` | yes | Type describing the properties a link of this relation may carry, or null when links carry none. On a `join-record` relation it validates nothing — a join link carries the join record's own data whatever this says — and only permits ordering a traversal by a property. |
| `sortOrder` | `integer` | yes | Position among the project's relations, ascending. |
| `linkFilters` | `object \| null` | yes | Which element properties links of this relation can be filtered on, and the link column each is stamped into — derived from the fields the relation's ends name on the declaring tables (`element.filters`), read-only here. Null when no table declares a filter on this relation. |
| `linkRestampPending` | `boolean` | yes | True while live links are being restamped after `linkFilters` changed. Reads resolve `where`/`count` clauses against `stampedLinkFilters` until it clears. |
| `stampedLinkFilters` | `object \| null` | yes | The map the link rows are currently stamped for. Equals `linkFilters` once a restamp has converged; the one clauses are resolved against meanwhile. |
| `version` | `integer` | yes | Increments on every write. Send it back on a PATCH to be refused with 409 if someone edited the relation in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `linkCount` | `integer` | no | How many links of this relation exist, present when you pass `expand=linkCount` — and on the create's echo, and on an update's echo that passes no `expand`. Deleting the relation deletes all of them, so this is the blast radius. |
| `liveLinkCount` | `integer` | no | How many links of this relation are currently valid, present only when you pass `expand=liveLinkCount`. NOT `linkCount`, which also counts retracted links — retraction is by expiry, not deletion, so the two diverge as a producer rewrites its links. This is the number that matches what a read of the links returns. |
| `ends` | `object[]` | no | Which pairs of tables this relation connects, one entry per pair, present when you pass `expand=ends` — and always on the create's echo. Never empty — a relation connects at least one pair, and the last one cannot be removed. Each entry carries the pair's id, and — on a read of one relation — `deleteRefusal`. |
| `readiness` | `object` | no | Whether this relation is doing anything and why not, present only when you pass `expand=readiness`. `blocked` cannot produce a link; `inert` is wired to nothing; `unproven` is wired and has produced nothing; `ready` is carrying links. NOT derivable from the counts — an unpaired relation and a relation declared a minute ago both report zero. |

Each item of `between`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `from` | `string \| object` | yes | Where a link starts: `<table>.<field>` (or `{ field, … }` with link options) when a field names the links, or `<table>` for a `curated` or `join-record` relation. |
| `to` | `string \| object` | yes | Where a link ends: `<table>`, or in a `symmetric` relation `<table>.<field>` (or `{ field, … }`) when that end's field names the links. |

Each item of `ends`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `from` | `string` | yes | Key of the table this pair starts at (on a `symmetric` relation the two ends are interchangeable). |
| `to` | `string` | yes | Key of the table this pair ends at. |
| `id` | `string` | yes | The pair's own id. |
| `deleteRefusal` | `object \| null` | no | Why removing this pair — restating the relation's ends without it — would be refused right now, in the words that write would use; `null` when nothing about the pair stands in the way — removing a pair also needs the ADMIN role and a project that is not retired. Present on a read of one relation — `GET /v1/relations/{id}?expand=ends`, the create's echo, and an update's echo when it passes `expand=ends`; absent on the list. The live links are counted when you read, so a link written afterwards can still make the removal refuse — with this same sentence. |

### `PATCH /v1/relations/{id}`

Change one relation's own attributes — key, label, description, direction, cardinality, properties type, sort order; `producer` is permanent. A new `key` is a rename: its links keep their ids, and every reference moves with it, it needs ADMIN, and the answer lists what moved and what breaks (`renames[]`). A rename that changes what the callers of an endpoint or table send or read is answered in `contractChanges`, and one that breaks them is refused (409 `CONTRACT_BREAK_NOT_ACCEPTED`) until `acceptBreaks` names each broken endpoint or table — only an admin of the project may accept (403 `CONTRACT_BREAK_FORBIDDEN` otherwise); a name the project does not have is 422. Requires the `version` you last read; a stale one answers 409 `VERSION_CONFLICT`. With `validateOnly: true` it answers whether the patch would be accepted — the link rules over every declaration of the relation included — and what it changes for callers (`contractChanges`, `permissions`), writing nothing. Stating `from`/`to` or `between` replaces its ends whole — pairs and the fields that make its links; one that removes a pair or a field's link needs ADMIN. Several relations at once: the `relations` section of `POST /v1/projects/{nodeId}/document` (preview it with `/plan`).

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The relation's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expand` | `string` | no | Optional expansions, comma-separated. One or more of: linkCount, liveLinkCount, ends, readiness. Each adds a computed field to the response and may cost extra queries, so ask only for what you will read. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | no | The relation's new key, unique within the project. Its links keep their ids, its ends follow, and every reference to the old key is rewritten in the same transaction; external callers using the old key break (see `renames[].exposures`). Requires ADMIN. Lowercase letters and digits in words joined by single dashes, like `rock-pool`, up to 64 characters. |
| `keepExpressions` | `string[]` | no | Steps, eval assertions or computed formulas whose expression and template candidates this rename leaves AS WRITTEN. Every candidate not kept here must be changed in the same write (or, on a type's field rename, rewritten through `rewriteExpressions`), or the write is refused `RENAME_CANDIDATE_UNRESOLVED`. Each name must hold at least one candidate, else the plan warns `RENAME_KEEP_UNUSED`. |
| `label` | `string` | no | New name. Omit to leave it alone. |
| `description` | `string` | no | New description. Omit to leave it alone. |
| `minConfidence` | `number \| null` | no | Reserved; has no effect today. |
| `direction` | `"directed" \| "symmetric"` | no | Change whether the two ends mean different things. Existing links are not rewritten, so switching this re-interprets data that is already stored. |
| `producer` | `"field" \| "join-record" \| "curated"` | no | How links of this relation come into existence. Permanent: sending a different one is refused (409 `RELATION_PRODUCER_IMMUTABLE`). |
| `cardinality` | `"many-to-one" \| "many-to-many" \| null` | no | Change how many links one record may have. Existing links that now exceed it are not removed. |
| `propertiesDataTypeId` | `string \| null` | no | Point at a different type for link properties, or null for none. |
| `sortOrder` | `integer` | no | Change the position. |
| `from` | `string \| object` | no | Where links start, for a relation of one pair: `<table>.<field>` (the field's value names the target), `{ field: <table>.<field>, onTargetDelete?, unresolved?, scope?, element? }` with link options, or `<table>` for a `curated` or `join-record` relation. Not with `between`. |
| `to` | `string \| object` | no | Where links end, for a relation of one pair: `<table>`, or — in a `symmetric` relation, where either end may hold the field — `<table>.<field>` / `{ field, … }`. Not with `between`. |
| `between` | `object[]` | no | The pairs a relation of several pairs connects, each `{ from, to }` as above. Not with `from`/`to`. |
| `acceptBreaks` | `object` | no | With a new `key`: the endpoints and tables whose callers the rename may break, by key. The relation's own key moving is no change a caller meets, and an endpoint and a flow-backed table both follow their flow as it is now, so they meet nothing else. Needs an admin of the project. |
| `version` | `integer` | yes | The version you last read. REQUIRED; a stale one is refused 409. A write on another resource can move this version; the response of that write lists the rows it touched under `touched`. |
| `validateOnly` | `boolean` | no | Check this patch against the stored row and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve, a `version` the row has moved past — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `id`, `project`, `key`, `label`, `description`, `minConfidence`, `direction`, `producer`, `cardinality`, `propertiesDataTypeId`, `sortOrder`, `linkFilters`, `linkRestampPending`, `stampedLinkFilters`, `version`, `createdAt`, `updatedAt`, `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of the relation — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | The relation's key, unique within the project. Renameable by ADMIN: its links, its ends and every reference move with it. |
| `label` | `string` | yes | Human-readable name. |
| `description` | `string` | yes | What this relationship means. |
| `minConfidence` | `number \| null` | yes | Reserved. Nothing currently produces a confidence score, so this has no effect today. |
| `direction` | `"directed" \| "symmetric"` | yes | Whether a link's two ends mean different things. `directed` keeps `from` → `to` as an ordered pair; `symmetric` treats them as interchangeable — state the ends in whichever order you like and reads accept either, and links of the relation are stored in one canonical order so a pair is never recorded twice. |
| `from` | `string \| object` | no | Where links start, for a relation of one pair: `<table>.<field>` (the field's value names the target), `{ field: <table>.<field>, onTargetDelete?, unresolved?, scope?, element? }` with link options, or `<table>` for a `curated` or `join-record` relation. Not with `between`. |
| `to` | `string \| object` | no | Where links end, for a relation of one pair: `<table>`, or — in a `symmetric` relation, where either end may hold the field — `<table>.<field>` / `{ field, … }`. Not with `between`. |
| `between` | `object[]` | no | The pairs a relation of several pairs connects, each `{ from, to }` as above. Not with `from`/`to`. |
| `producer` | `"field" \| "join-record" \| "curated"` | yes | How links of this relation come into existence — derived from a field (`field`), carried by a join record (`join-record`), or stated by hand (`curated`). |
| `cardinality` | `"many-to-one" \| "many-to-many" \| null` | yes | How many links of this relation one record may have — `many-to-one` or `many-to-many`. Null when it was never declared, and always null for a curated relation. |
| `propertiesDataTypeId` | `string \| null` | yes | Type describing the properties a link of this relation may carry, or null when links carry none. On a `join-record` relation it validates nothing — a join link carries the join record's own data whatever this says — and only permits ordering a traversal by a property. |
| `sortOrder` | `integer` | yes | Position among the project's relations, ascending. |
| `linkFilters` | `object \| null` | yes | Which element properties links of this relation can be filtered on, and the link column each is stamped into — derived from the fields the relation's ends name on the declaring tables (`element.filters`), read-only here. Null when no table declares a filter on this relation. |
| `linkRestampPending` | `boolean` | yes | True while live links are being restamped after `linkFilters` changed. Reads resolve `where`/`count` clauses against `stampedLinkFilters` until it clears. |
| `stampedLinkFilters` | `object \| null` | yes | The map the link rows are currently stamped for. Equals `linkFilters` once a restamp has converged; the one clauses are resolved against meanwhile. |
| `version` | `integer` | yes | Increments on every write. Send it back on a PATCH to be refused with 409 if someone edited the relation in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `linkCount` | `integer` | no | How many links of this relation exist, present when you pass `expand=linkCount` — and on the create's echo, and on an update's echo that passes no `expand`. Deleting the relation deletes all of them, so this is the blast radius. |
| `liveLinkCount` | `integer` | no | How many links of this relation are currently valid, present only when you pass `expand=liveLinkCount`. NOT `linkCount`, which also counts retracted links — retraction is by expiry, not deletion, so the two diverge as a producer rewrites its links. This is the number that matches what a read of the links returns. |
| `ends` | `object[]` | no | Which pairs of tables this relation connects, one entry per pair, present when you pass `expand=ends` — and always on the create's echo. Never empty — a relation connects at least one pair, and the last one cannot be removed. Each entry carries the pair's id, and — on a read of one relation — `deleteRefusal`. |
| `readiness` | `object` | no | Whether this relation is doing anything and why not, present only when you pass `expand=readiness`. `blocked` cannot produce a link; `inert` is wired to nothing; `unproven` is wired and has produced nothing; `ready` is carrying links. NOT derivable from the counts — an unpaired relation and a relation declared a minute ago both report zero. |
| `contractChanges` | `object[]` | yes | Every endpoint and table whose contract this write changes, with each change and its verdict. Empty when the write changes no caller's contract. A breaking row is saved only when an admin of the project names it in `acceptBreaks`, or when it says `uncalled`: nobody but test users has called that endpoint. |
| `acceptBreaksNotNeeded` | `object` | no | Names in `acceptBreaks` that were not needed: their contract does not break. They do not refuse the write; drop them next time. |
| `brokenPages` | `string[]` | no | The written pages of the project's `ui` section that are broken in the state this write leaves: each still uses an endpoint, input or field the project no longer has, and visitors see it as unavailable until a later write makes it whole. A write that newly breaks one is refused until `acceptBreaks.pages` names it. Absent when the project has no written page. |
| `touched` | `object[]` | yes | Rows of OTHER resources whose `version` this write moved, with the version each holds now. Empty when the write moved only the resource it addressed. Update the copies you hold before their next PATCH. |
| `renames` | `object[]` | no | Present when the PATCH changed `key`: the relation renamed, the configuration references rewritten, the expression candidates and how each was resolved, and every external caller the rename breaks (`exposures`). Absent on an edit that renames nothing. |

Each item of `between`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `from` | `string \| object` | yes | Where a link starts: `<table>.<field>` (or `{ field, … }` with link options) when a field names the links, or `<table>` for a `curated` or `join-record` relation. |
| `to` | `string \| object` | yes | Where a link ends: `<table>`, or in a `symmetric` relation `<table>.<field>` (or `{ field, … }`) when that end's field names the links. |

Each item of `ends`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `from` | `string` | yes | Key of the table this pair starts at (on a `symmetric` relation the two ends are interchangeable). |
| `to` | `string` | yes | Key of the table this pair ends at. |
| `id` | `string` | yes | The pair's own id. |
| `deleteRefusal` | `object \| null` | no | Why removing this pair — restating the relation's ends without it — would be refused right now, in the words that write would use; `null` when nothing about the pair stands in the way — removing a pair also needs the ADMIN role and a project that is not retired. Present on a read of one relation — `GET /v1/relations/{id}?expand=ends`, the create's echo, and an update's echo when it passes `expand=ends`; absent on the list. The live links are counted when you read, so a link written afterwards can still make the removal refuse — with this same sentence. |

Each item of `contractChanges`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"endpoint" \| "table" \| "tool" \| "page"` | yes | Whether `key` names an endpoint, a table, a tool, or a written page of the `ui` section. A `page` row is breaking when the write leaves the page using what the project no longer has: each change names the place in the page (`ui.pages.<key>…`), the `UI_*` code in `keyword` and rule `not-classified`. |
| `key` | `string` | yes | The endpoint's, table's or tool's key, or the page's key. |
| `verdict` | `"safe" \| "breaking"` | yes | `breaking` when any of its changes is breaking, else `safe`. A row whose contract did not change is not listed. |
| `changes` | `object[]` | yes | Each change, ordered by side, then place, then rule, so the plan and the write list them alike. |
| `mustAccept` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` does not name it: the write is refused until it does. |
| `accepted` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` names it. |
| `uncalled` | `true` | no | On an endpoint's breaking row: nobody but the project's test users has called it, so the break reaches no caller and is saved without `acceptBreaks`. Absent once a person, a visitor or an API key called it. |
| `consequences` | `object[]` | no | On a table's row: what the change does to the table's stored records, each with a count. The write carries each one out. A count never refuses the write; one consequence can: a `stream-migration` on a table whose stream is already being migrated is refused with 409 `STREAM_MIGRATING`. Absent on an endpoint's row and when nothing stored is affected. |

Each item of `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `resource` | `string` | yes | Which design resource the row belongs to, spelled as the bootstrap read spells its sections — `tables`, `types`, `relations`, … — or, for `terms`, which the bootstrap does not carry, as its route does (`/v1/terms/{id}`). |
| `id` | `string` | yes | The row's id. |
| `version` | `integer` | yes | The row's optimistic-lock version AFTER this write. Replace the version you cached for this row with it; a PATCH sent with the old one is refused with 409. |

Each item of `renames`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"table" \| "field" \| "relation" \| "vocabulary" \| "query" \| "selection" \| "flow-input" \| "flow-output"` | yes | What is renamed. `flow-input` / `flow-output`: an input or an output of the flow at `path`, through `renameInputs` / `renameOutputs`. |
| `path` | `string` | yes | The document path of the row that states the rename. |
| `from` | `string` | yes | The old key; for a field, its old path in the type; for a flow's input or output, its old name. |
| `to` | `string` | yes | The new key; for a field, its new path; for a flow's input or output, its new name. |
| `tables` | `string[]` | yes | Keys of the tables the rename reaches; for a field, every table whose shape reaches the type. |
| `references` | `object[]` | yes | Configuration positions the rename rewrites, by document path. |
| `candidates` | `object[]` | yes | Places in expressions and templates where the old word MAY mean this rename. Free text, so each is settled by name rather than guessed. |
| `exposures` | `object[]` | yes | What callers of this project see change. Every kind that applies is listed, on the plan and on the apply answer. |
| `pauseMs` | `integer` | yes | The expected pause, in milliseconds, while the rename holds runs at the fence: the wait cap plus an apply estimate scaled from the rows to rewrite. |
| `cost` | `object` | yes | What the rename spends. Its records, links and terms move by `UPDATE`: no model call, and no record is embedded again unless `reembedRecords` says otherwise. |

Shape 2, with `ok`, `diagnostics`, `complete`, `permissions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this change would be accepted: false when the row would be refused (a finding in `diagnostics` that stops the save), AND when the change would leave an error it introduces around the row (`leavesBehind` with `severity: "error"` and `introduced: true`) — exactly when a project-document plan of the same change answers `ok: false`. An error that was already there (`introduced: false`) is reported and does not make it false: fix it when you choose. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE — a database constraint another write reaches first can still refuse it; read it as a snapshot. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |
| `leavesBehind` | `object[]` | no | What the change would leave BROKEN AROUND this row, found by rehearsing the write and rolling it back — a flow a shape change breaks, a schedule whose stored inputs a narrowed shape now refuses. Each carries `introduced`: `true` if this change causes it, `false` if it was already there. The same findings a project-document plan stating only this row reports, judged by the same gate: an introduced error makes `ok` false. Absent when the dry run did not rehearse — a draft its planner refused, or a stale `version`. |
| `consequences` | `object[]` | no | What this change would do to stored DATA, measured by rehearsing the write and rolling it back — the same list a project-document plan stating only this row reports (records a narrowed shape would leave invalid, links a delete takes along, …). Absent when the dry run did not rehearse. |
| `contractChanges` | `object[]` | yes | Every endpoint and table whose contract this write changes, with each change and its verdict. Empty when the write changes no caller's contract. A breaking row is saved only when an admin of the project names it in `acceptBreaks`, or when it says `uncalled`: nobody but test users has called that endpoint. |
| `acceptBreaksNotNeeded` | `object` | no | Names in `acceptBreaks` that were not needed: their contract does not break. They do not refuse the write; drop them next time. |
| `brokenPages` | `string[]` | no | The written pages of the project's `ui` section that are broken in the state this write leaves: each still uses an endpoint, input or field the project no longer has, and visitors see it as unavailable until a later write makes it whole. A write that newly breaks one is refused until `acceptBreaks.pages` names it. Absent when the project has no written page. |
| `permissions` | `object` | yes | What the caller's role lets the write do. |
| `renames` | `object[]` | no | Present when the checked patch renames (a new `key`, `renameFields`, or a flow's `renameInputs` / `renameOutputs`): what the write would move, the expression candidates and how each is resolved, and every external caller it would break. Absent when it renames nothing. |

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

Each item of `leavesBehind`:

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
| `outlinePath` | `string` | no | Where the step this finding is about sits in the flow's outline, as the change leaves it, such as `each-member › send-note`. Present on a flow finding that names a switched-on step; see `GET /v1/flows/{id}/outline`. |
| `introduced` | `boolean` | no | Present on findings about the STATE a change leaves behind (a flow's health, a schedule's inputs against its flow), judged before and after the change. `true`: this change introduced it. `false`: it was already there, and it does not make `ok` false — fix it when you choose. Absent on a finding about the body itself, which always counts as introduced. |

Each item of `consequences`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The document path of the row that causes it. |
| `kind` | `"restamp" \| "reindex" \| "stream-migration" \| "records-invalid" \| "link-restamp" \| "links-deleted" \| "links-removed" \| "reembed" \| "fields-unset" \| "rename" \| "flows-affected" \| "recompute" \| "reference-policy" \| "shape-behind" \| "field-values-hidden" \| "filings-due"` | yes | What happens to DATA when this configuration change lands. `restamp`: stored records are re-stamped with new queryable columns. `reindex`: a vector-index reconcile is queued, which may redo nothing or rewrite payloads only. `stream-migration`: stream events move. `link-restamp`: stored links are re-stamped. `links-deleted`: deleting a relation deletes every stored link of it, retracted ones included. `links-removed`: a dropped or re-pointed producer leaves stored links no declaration stands behind, and the link backfill removes them; `rows` counts the records whose processing (`reprocessOn` on a leave) read those links. Their computed values are recomputed, but their processing is not run again: reprocess one on purpose with `POST /v1/records/{id}/reprocess`. `records-invalid`: stored records that already did not fit their type before this change and still do not fit the changed one; nothing changes them, a write that replaces one must make it fit, and a merge is judged only on the fields it writes. A change that would make a fitting record unfit is refused (`TYPE_UNSAFE_FOR_TABLE`), never listed here. `reembed`: the reconcile re-embeds this table's stored records, which spends credits (billed by embedding tokens), because what its search indexes moved. `fields-unset`: the change adds fields the table's stored records do not hold, so a flow or an API read leaves those fields out of those records until each is written. `rename`: stored rows a rename rewrites in place; ids, vectors and stamps are kept. `flows-affected`: the change moves a type that flows this document does not state read or write, so they read and write the new shape too; the message names each one. `recompute`: Kipory computes the table's computed fields for its stored records, in the background and at no charge. `reference-policy`: the change moves what deleting a record does to the stored records naming it — a stated `onTargetDelete`, or the default it falls back to when the field becomes required, becomes the table's key or the reference becomes `scope: lifecycle`; `rows` counts the records naming such a record directly today, and the message says what the delete did and now does, and the most one record has. Records a `delete` takes in turn by their own rules are not counted. It also appears when a reference stops saying `unresolved: allow`, so a write naming a record that does not exist is refused; `rows` is what the last reference sweep counted as naming no record. `shape-behind`: the change moves a table's processed fields, so its records processed before it hold the older shape until each is processed again; `rows` counts them exactly. They stay readable. Bring them all to the current shape with `POST /v1/record-reprocesses` (`scope: "not-current"`), or one with `POST /v1/records/{id}/reprocess`. `field-values-hidden`: the change removes or retypes a processed field, so a record's stored value for it is no longer answered: every value of a removed field, and of a retyped one each value whose JSON kind (text, number, boolean, list, object) the new type no longer allows. A retype that keeps the kind (a length limit, a set of allowed texts) hides nothing and states no such consequence: those values are answered as stored until the record is processed again. `rows` counts the records holding a value that is hidden; the message names the field. The values stay stored and are answered again if the change is undone before the record is processed again. `filings-due`: stored records the table has not filed in a vocabulary by the settings this change gives it, never or by older ones; `rows` counts them. Nothing files them by itself: `POST /v1/record-filings` does, and `validateOnly: true` says first what it costs. |
| `rows` | `integer` | yes | How many stored rows are affected; on `flows-affected`, how many flows. |
| `lowerBound` | `boolean` | no | `true` when `rows` was counted from a sample that stopped at its cap, so at least this many are affected. Absent when `rows` is exact. |
| `message` | `string` | yes | One line, safe to show a person. |

Each item of `contractChanges`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"endpoint" \| "table" \| "tool" \| "page"` | yes | Whether `key` names an endpoint, a table, a tool, or a written page of the `ui` section. A `page` row is breaking when the write leaves the page using what the project no longer has: each change names the place in the page (`ui.pages.<key>…`), the `UI_*` code in `keyword` and rule `not-classified`. |
| `key` | `string` | yes | The endpoint's, table's or tool's key, or the page's key. |
| `verdict` | `"safe" \| "breaking"` | yes | `breaking` when any of its changes is breaking, else `safe`. A row whose contract did not change is not listed. |
| `changes` | `object[]` | yes | Each change, ordered by side, then place, then rule, so the plan and the write list them alike. |
| `mustAccept` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` does not name it: the write is refused until it does. |
| `accepted` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` names it. |
| `uncalled` | `true` | no | On an endpoint's breaking row: nobody but the project's test users has called it, so the break reaches no caller and is saved without `acceptBreaks`. Absent once a person, a visitor or an API key called it. |
| `consequences` | `object[]` | no | On a table's row: what the change does to the table's stored records, each with a count. The write carries each one out. A count never refuses the write; one consequence can: a `stream-migration` on a table whose stream is already being migrated is refused with 409 `STREAM_MIGRATING`. Absent on an endpoint's row and when nothing stored is affected. |

Each item of `renames`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"table" \| "field" \| "relation" \| "vocabulary" \| "query" \| "selection" \| "flow-input" \| "flow-output"` | yes | What is renamed. `flow-input` / `flow-output`: an input or an output of the flow at `path`, through `renameInputs` / `renameOutputs`. |
| `path` | `string` | yes | The document path of the row that states the rename. |
| `from` | `string` | yes | The old key; for a field, its old path in the type; for a flow's input or output, its old name. |
| `to` | `string` | yes | The new key; for a field, its new path; for a flow's input or output, its new name. |
| `tables` | `string[]` | yes | Keys of the tables the rename reaches; for a field, every table whose shape reaches the type. |
| `references` | `object[]` | yes | Configuration positions the rename rewrites, by document path. |
| `candidates` | `object[]` | yes | Places in expressions and templates where the old word MAY mean this rename. Free text, so each is settled by name rather than guessed. |
| `exposures` | `object[]` | yes | What callers of this project see change. Every kind that applies is listed, on the plan and on the apply answer. |
| `pauseMs` | `integer` | yes | The expected pause, in milliseconds, while the rename holds runs at the fence: the wait cap plus an apply estimate scaled from the rows to rewrite. |
| `cost` | `object` | yes | What the rename spends. Its records, links and terms move by `UPDATE`: no model call, and no record is embedded again unless `reembedRecords` says otherwise. |

### `DELETE /v1/relations/{id}`

Delete one relation, and with it every link under it — curated ones included — and its ends; the links and joins tables declared through it are cleared from them. It is never refused, so read what it takes first: with `?validateOnly=true` it rehearses the delete and answers the verdict with `consequences` (the links it would take), writing nothing. To stop one pair instead, restate the ends without it on `PATCH /v1/relations/{id}`. Several relations at once: the `relations` section of `POST /v1/projects/{nodeId}/document` (preview it with `/plan`).

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The relation's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `validateOnly` | `"true" \| "false"` | no | Check this delete and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE DELETE, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT THIS DELETE rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `deleted`, `id`, `deletedCounts`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |
| `warnings` | `object[]` | no | Present when the write removed something a use the platform only guessed may still read (`REMOVED_MAY_BE_USED`): each names the user and where. The write went through; check each by hand. |
| `deletedCounts` | `object` | yes | What the deletion took with it. Deleting a relation cascades — read this before, not after. |

Each item of `warnings`:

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
| `outlinePath` | `string` | no | Where the step this finding is about sits in the flow's outline, as the change leaves it, such as `each-member › send-note`. Present on a flow finding that names a switched-on step; see `GET /v1/flows/{id}/outline`. |
| `introduced` | `boolean` | no | Present on findings about the STATE a change leaves behind (a flow's health, a schedule's inputs against its flow), judged before and after the change. `true`: this change introduced it. `false`: it was already there, and it does not make `ok` false — fix it when you choose. Absent on a finding about the body itself, which always counts as introduced. |

Shape 2, with `ok`, `diagnostics`, `complete`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this change would be accepted: false when the row would be refused (a finding in `diagnostics` that stops the save), AND when the change would leave an error it introduces around the row (`leavesBehind` with `severity: "error"` and `introduced: true`) — exactly when a project-document plan of the same change answers `ok: false`. An error that was already there (`introduced: false`) is reported and does not make it false: fix it when you choose. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE — a database constraint another write reaches first can still refuse it; read it as a snapshot. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |
| `leavesBehind` | `object[]` | no | What the change would leave BROKEN AROUND this row, found by rehearsing the write and rolling it back — a flow a shape change breaks, a schedule whose stored inputs a narrowed shape now refuses. Each carries `introduced`: `true` if this change causes it, `false` if it was already there. The same findings a project-document plan stating only this row reports, judged by the same gate: an introduced error makes `ok` false. Absent when the dry run did not rehearse — a draft its planner refused, or a stale `version`. |
| `consequences` | `object[]` | no | What this change would do to stored DATA, measured by rehearsing the write and rolling it back — the same list a project-document plan stating only this row reports (records a narrowed shape would leave invalid, links a delete takes along, …). Absent when the dry run did not rehearse. |
| `contractChanges` | `object[]` | no | Every endpoint and table whose contract this write changes, with each change and its verdict. Empty when the write changes no caller's contract. A breaking row is saved only when an admin of the project names it in `acceptBreaks`, or when it says `uncalled`: nobody but test users has called that endpoint. |
| `acceptBreaksNotNeeded` | `object` | no | Names in `acceptBreaks` that were not needed: their contract does not break. They do not refuse the write; drop them next time. |
| `brokenPages` | `string[]` | no | The written pages of the project's `ui` section that are broken in the state this write leaves: each still uses an endpoint, input or field the project no longer has, and visitors see it as unavailable until a later write makes it whole. A write that newly breaks one is refused until `acceptBreaks.pages` names it. Absent when the project has no written page. |
| `permissions` | `object` | no | What the caller's role lets the write do. |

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

Each item of `leavesBehind`:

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
| `outlinePath` | `string` | no | Where the step this finding is about sits in the flow's outline, as the change leaves it, such as `each-member › send-note`. Present on a flow finding that names a switched-on step; see `GET /v1/flows/{id}/outline`. |
| `introduced` | `boolean` | no | Present on findings about the STATE a change leaves behind (a flow's health, a schedule's inputs against its flow), judged before and after the change. `true`: this change introduced it. `false`: it was already there, and it does not make `ok` false — fix it when you choose. Absent on a finding about the body itself, which always counts as introduced. |

Each item of `consequences`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The document path of the row that causes it. |
| `kind` | `"restamp" \| "reindex" \| "stream-migration" \| "records-invalid" \| "link-restamp" \| "links-deleted" \| "links-removed" \| "reembed" \| "fields-unset" \| "rename" \| "flows-affected" \| "recompute" \| "reference-policy" \| "shape-behind" \| "field-values-hidden" \| "filings-due"` | yes | What happens to DATA when this configuration change lands. `restamp`: stored records are re-stamped with new queryable columns. `reindex`: a vector-index reconcile is queued, which may redo nothing or rewrite payloads only. `stream-migration`: stream events move. `link-restamp`: stored links are re-stamped. `links-deleted`: deleting a relation deletes every stored link of it, retracted ones included. `links-removed`: a dropped or re-pointed producer leaves stored links no declaration stands behind, and the link backfill removes them; `rows` counts the records whose processing (`reprocessOn` on a leave) read those links. Their computed values are recomputed, but their processing is not run again: reprocess one on purpose with `POST /v1/records/{id}/reprocess`. `records-invalid`: stored records that already did not fit their type before this change and still do not fit the changed one; nothing changes them, a write that replaces one must make it fit, and a merge is judged only on the fields it writes. A change that would make a fitting record unfit is refused (`TYPE_UNSAFE_FOR_TABLE`), never listed here. `reembed`: the reconcile re-embeds this table's stored records, which spends credits (billed by embedding tokens), because what its search indexes moved. `fields-unset`: the change adds fields the table's stored records do not hold, so a flow or an API read leaves those fields out of those records until each is written. `rename`: stored rows a rename rewrites in place; ids, vectors and stamps are kept. `flows-affected`: the change moves a type that flows this document does not state read or write, so they read and write the new shape too; the message names each one. `recompute`: Kipory computes the table's computed fields for its stored records, in the background and at no charge. `reference-policy`: the change moves what deleting a record does to the stored records naming it — a stated `onTargetDelete`, or the default it falls back to when the field becomes required, becomes the table's key or the reference becomes `scope: lifecycle`; `rows` counts the records naming such a record directly today, and the message says what the delete did and now does, and the most one record has. Records a `delete` takes in turn by their own rules are not counted. It also appears when a reference stops saying `unresolved: allow`, so a write naming a record that does not exist is refused; `rows` is what the last reference sweep counted as naming no record. `shape-behind`: the change moves a table's processed fields, so its records processed before it hold the older shape until each is processed again; `rows` counts them exactly. They stay readable. Bring them all to the current shape with `POST /v1/record-reprocesses` (`scope: "not-current"`), or one with `POST /v1/records/{id}/reprocess`. `field-values-hidden`: the change removes or retypes a processed field, so a record's stored value for it is no longer answered: every value of a removed field, and of a retyped one each value whose JSON kind (text, number, boolean, list, object) the new type no longer allows. A retype that keeps the kind (a length limit, a set of allowed texts) hides nothing and states no such consequence: those values are answered as stored until the record is processed again. `rows` counts the records holding a value that is hidden; the message names the field. The values stay stored and are answered again if the change is undone before the record is processed again. `filings-due`: stored records the table has not filed in a vocabulary by the settings this change gives it, never or by older ones; `rows` counts them. Nothing files them by itself: `POST /v1/record-filings` does, and `validateOnly: true` says first what it costs. |
| `rows` | `integer` | yes | How many stored rows are affected; on `flows-affected`, how many flows. |
| `lowerBound` | `boolean` | no | `true` when `rows` was counted from a sample that stopped at its cap, so at least this many are affected. Absent when `rows` is exact. |
| `message` | `string` | yes | One line, safe to show a person. |

Each item of `contractChanges`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"endpoint" \| "table" \| "tool" \| "page"` | yes | Whether `key` names an endpoint, a table, a tool, or a written page of the `ui` section. A `page` row is breaking when the write leaves the page using what the project no longer has: each change names the place in the page (`ui.pages.<key>…`), the `UI_*` code in `keyword` and rule `not-classified`. |
| `key` | `string` | yes | The endpoint's, table's or tool's key, or the page's key. |
| `verdict` | `"safe" \| "breaking"` | yes | `breaking` when any of its changes is breaking, else `safe`. A row whose contract did not change is not listed. |
| `changes` | `object[]` | yes | Each change, ordered by side, then place, then rule, so the plan and the write list them alike. |
| `mustAccept` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` does not name it: the write is refused until it does. |
| `accepted` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` names it. |
| `uncalled` | `true` | no | On an endpoint's breaking row: nobody but the project's test users has called it, so the break reaches no caller and is saved without `acceptBreaks`. Absent once a person, a visitor or an API key called it. |
| `consequences` | `object[]` | no | On a table's row: what the change does to the table's stored records, each with a count. The write carries each one out. A count never refuses the write; one consequence can: a `stream-migration` on a table whose stream is already being migrated is refused with 409 `STREAM_MIGRATING`. Absent on an endpoint's row and when nothing stored is affected. |
