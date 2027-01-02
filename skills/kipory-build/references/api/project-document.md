<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# The project document

A project's whole configuration as one name-addressed document: export it (it carries `basedOn`, your read), edit it, plan it (the apply, rolled back — writes nothing, and answers what changes field by field, what someone else changed since your read, and every finding and consequence), then apply the kept plan by its `planId` with a note. One transaction, one version, one history entry. The format and a complete example are public reads.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/project-document/example`](#get-v1-project-document-example) |  |
| `GET` | [`/v1/project-document/schema`](#get-v1-project-document-schema) |  |
| `GET` | [`/v1/projects/{nodeId}/document`](#get-v1-projects-nodeid-document) |  |
| `POST` | [`/v1/projects/{nodeId}/document`](#post-v1-projects-nodeid-document) |  |
| `POST` | [`/v1/projects/{nodeId}/document/plan`](#post-v1-projects-nodeid-document-plan) |  |
| `GET` | [`/v1/projects/{nodeId}/document/plans/{planId}`](#get-v1-projects-nodeid-document-plans-planid) |  |
| `GET` | [`/v1/projects/{nodeId}/document/summary`](#get-v1-projects-nodeid-document-summary) |  |
| `GET` | [`/v1/projects/{nodeId}/requires`](#get-v1-projects-nodeid-requires) |  |
| `GET` | [`/v1/projects/{nodeId}/ui`](#get-v1-projects-nodeid-ui) |  |

### `GET /v1/project-document/example`

One complete project document, valid against `GET /v1/project-document/schema`, to learn the format from. It belongs to no project.
A project's own document is `GET /v1/projects/{nodeId}/document`; plan a changed one with `POST /v1/projects/{nodeId}/document/plan` and apply it with `POST /v1/projects/{nodeId}/document`. Documents a new project can start from are `GET /v1/templates/{slug}`.
Public: no credential needed.

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kipory` | `14` | yes | The document format version. Required, first. A version this build does not read is refused with `DOCUMENT_VERSION_UNSUPPORTED`. |
| `basedOn` | `string` | no | The read this document was made from: `<nodeId>@<version>`, the project it was exported from and that project's version then. The export writes it (not in its `plain` form); keep it in the file. A plan with no `basedOn` query reads it here, so a change made after your read is never overwritten silently. Planned on another project it is refused (422 `VALIDATION_FAILED`, `details.reason` `BASED_ON_OTHER_PROJECT`): to apply the file there, plan it with that project's current version as `?basedOn=<version>`. |
| `project` | `object` | no | The project's own settings. Optional in a partial document. |
| `requires` | `object` | no | What the project needs from its organization and vault: derived on export and checked on plan. Only whose account each service and connection uses (`services`, `connections.<slug>.account`) and the services people have their own key for (`personKeys`) are stored at apply; the rest is never applied. A missing connection is an error; a missing secret or address, a differing fingerprint or an entry nothing uses is a warning. |
| `types` | `object` | no | Types, each written as its JSON Schema, keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `tables` | `object` | no | Tables, keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `relations` | `object` | no | Relations, each stating its ends (`from` and `to`, or `between`), keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `vocabularies` | `object` | no | Vocabularies, with their terms, keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `events` | `object` | no | The event registry: event types, keyed `<categoryKey>/<key>`. The prefix is the namespace the event lives in, and nothing has to exist before it. A type in a source provider's namespace (`<provider>/…`) is written by that provider's source: a plan reports it as `derived` and never writes it, keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `flows` | `object` | no | Flows keyed by key, each with its steps, keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `endpoints` | `object` | no | Endpoints, keyed by the endpoint's own key: each a method holding its path, and the flow, stream or event subscription it serves, keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `tools` | `object` | no | Tools: flows this project offers to AI apps over the Model Context Protocol, each by the name an app calls it. A bare key (`find-books:`) is the flow of the same key, keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `harnesses` | `object` | no | Harnesses: how an agent works, each a template of Kipory's and what differs from it, keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `skills` | `object` | no | Skills: how one kind of work is done, in your words. An agent that lists one opens it when it needs it, keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `agents` | `object` | no | Agents: a model that picks its next step itself, with this project's flows as its tools, keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `triggers` | `object` | no | Triggers: a flow run on each recorded event of one type, keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `schedules` | `object` | no | Schedules: a flow run on a cron pattern, keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `evals` | `object` | no | Eval suites keyed by key, each with its cases, keyed by key. The reserved key `prune: true` removes every row of this map the document does not name; absence alone never deletes. |
| `ui` | `"off" \| object` | no | The project's own web UI: pages from a closed catalog, a menu and a theme, served on the project's host outside `/v1`. `ui: {}` turns it on with pages derived from the endpoints; `pages` with at least one page serves exactly those. Stated whole: what the section leaves out is dropped. `off` turns it off. Every name a page uses is checked against the endpoints as the plan would leave them (`UI_*` codes); a change elsewhere that breaks a written page is refused until `acceptBreaks.pages` names it. |
| `acceptBreaks` | `object` | no | Accept that this document breaks the callers of the endpoints, tables and tools, and the written pages, named here, by key — once for the whole document, never on a row. Needed for every `breaking` row of the plan's `contractChanges`; only an admin of the project may apply one. A statement about this plan and its apply, never part of the project: the export never writes it. |

### `GET /v1/project-document/schema`

The JSON Schema of the project document format — one project's whole configuration addressed by key — with a `version` hash that moves whenever the format does. This describes the format, not any project's content.
One complete document to learn from is `GET /v1/project-document/example`. A project's own document is `GET /v1/projects/{nodeId}/document`; plan a changed one with `POST /v1/projects/{nodeId}/document/plan` and apply it with `POST /v1/projects/{nodeId}/document`.
Public: no credential needed.

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `string` | yes | Content hash of the schema — a stable cache key that moves whenever any surface's create body moves. |
| `schema` | `object` | yes | The document's JSON Schema (draft 7), self-contained. |

### `GET /v1/projects/{nodeId}/document`

The project's whole configuration as one document addressed by key — flows with their steps, tables, vocabularies, endpoints, schedules, triggers, evals. Sparse: a field equal to its default, an empty collection and an empty section are left out (`defaults=show` states them); `form=plain` drops `basedOn` and every row's `id` for a portable copy. Edit it and send it back through `POST …/document/plan` (what would change) and `POST …/document` (apply). To read or change one row, its own route is simpler (`GET /v1/flows/{id}`, `PUT /v1/flows/{id}/steps`, …); this is for the whole project at once — a copy, a diff, a template. The same configuration by id, with a live stream, is `GET /v1/bootstrap?project=`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `section` | `string` | no | Comma-separated section names to include (`types,flows`). Omit for the whole document. Each named section is complete, in the form asked for. |
| `form` | `"bound" \| "plain"` | no | `bound` (the default): the document with `basedOn` and each row's `id`, so a plan of it catches a change made since this read and matches a renamed row. `plain`: neither — a portable document for a template, a copy or reading; a plan of it matches rows by key. |
| `defaults` | `"hide" \| "show"` | no | `hide` (the default): the document is sparse — a field equal to its default, an empty collection and an empty section are left out, and mean that default. `show`: every default stated with its value, every section and collection stated even when empty, and `inherited` beside the document listing what the project takes from its organization or the platform (in YAML, a comment at its place). Planned back, a stated default changes nothing. |
| `fingerprints` | `"hide" \| "show"` | no | `show`: each operation a connection the project requires carries its contract hash. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `string` | yes | The project's structure version the document was read at — written into the document as `basedOn: <nodeId>@<version>`. A plan reads the document's `basedOn`; changes after it in what you state are listed as `moved`. |
| `document` | `object` | yes | A project's whole configuration as one name-addressed document. Every section is optional; an absent section is untouched on apply. |
| `inherited` | `object[]` | no | With `defaults=show`: each value the project runs on without holding it itself — inherited from its organization or the platform. `path` is where the value would stand in `document`. Shown, never applied: a document that states `inherited` is refused. |
| `warnings` | `object[]` | no | Present when the export has something to say: a value a save now refuses, saved before that rule (`field` names its place in `document`; a plan of this document refuses it until you change it), a flow type the document cannot name and so leaves out (`EXPORT_FLOW_TYPE_UNNAMED`), or, as a note, the whole document near a size limit (`DOCUMENT_NEAR_LIMIT`). Each entry carries its own `severity`. |

Each item of `inherited`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | Where the value would stand in the document, dotted: `project.ai.models.reasoning`. |
| `value` | `unknown` | yes | The value in force. |
| `from` | `string` | yes | Who decided it: `platform`, or the kind of the node that did (`organization`). |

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

### `POST /v1/projects/{nodeId}/document`

Apply a kept plan: `{planId, note}`, the plan from `POST …/document/plan` with `basedOn`. Every row it changes is created, changed or removed through that row's own write, as one history action carrying your note. Refused, nothing changes: 409 `VERSION_CONFLICT` when someone else changed an element the plan changes after your read (`details.moved` says who and what — read again, plan again); 409 `PLAN_STALE` when the plan no longer says what applying it would do; 404 `PLAN_UNKNOWN` for a plan applied, expired or unknown; 422 `VALIDATION_FAILED` with the plan under `details.plan` when the re-plan finds an error it introduces; 409 `DESIGN_BUSY` with `Retry-After` when another write holds the project or a row it needs — send the same request again after it; 403 `CONTRACT_BREAK_FORBIDDEN` when the plan breaks an endpoint's or a table's callers and you are not an admin of the project (an admin may apply the same plan). A plan whose `acceptBreaks` does not name every break, or names what the project does not have, applies nothing: it is the 422 with the plan. The answer carries no document: read it with `GET …/document`, and plan your next change from the answered `basedOn`. For one row, call its own write instead (`PATCH /v1/flows/{id}`, `POST /v1/flows/{id}/steps/edit`, …).

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `planId` | `string` | yes | The `planId` a plan answered (`POST …/document/plan` with `basedOn`). Read the plan before you apply it. |
| `note` | `string` | yes | Why this change is made, in a sentence a person reads in the project's history: "Shorten the reminder copy". 1–500 characters. |
| `label` | `string` | no | A short name for your session, e.g. `agent-docs`, shown in history beside your key's name. Defaults to the plan's label. |
| `indexSwitch` | `"by-hand" \| "when-ready"` | no | When searches move to a new index this change builds. `when-ready` (the default): they move by themselves once every table is written and the tables' kept questions, run once on the new index and charged, find their records; a missed question, a run that could not be made, or a stored search the switch would break makes it wait for a person instead (`held` on the build). `by-hand`: they stay on the index in use until someone switches with `PATCH /v1/search-index-builds/{id}`, after comparing with `POST /v1/records/compare-search`. A table moved into an open build of other tables takes that build's setting; asking the other one is refused. A change that needs no new index ignores it. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `planId` | `string \| null` | no | The id to apply this plan by (`POST …/document` with `{planId, note}`), kept for 24 hours. Null when the plan was asked not to be kept (`keep=false`), when you may not apply on this project, or when the document did not parse. |
| `basedOn` | `string` | yes | The read to plan your next change from, as `<nodeId>@<version>`: `appliedVersion` when nobody else changed the project in between, or only changed rows this document states and changed them back, else your earlier read. Send it as the next plan's `basedOn`. |
| `indexSwitch` | `"by-hand" \| "when-ready"` | no | The `indexSwitch` the plan was asked with; its apply uses it unless it sends another. Absent: none was asked. |
| `ok` | `boolean` | yes | True when `diagnostics` holds no `error` this document introduces — an error with `introduced: false` was already in the project, is reported, and does not gate. An apply of this document would commit exactly when this is true. |
| `version` | `string` | yes | The project's structure version the plan was computed against. |
| `changes` | `object[]` | yes | The rows that change, in the document's own order, then any row a delete takes along. Rows the document states that already say this are only counted, under `counts.unchanged`. Not the order an apply writes them: an apply writes creates and updates kind by kind, then deletes in reverse. Complete whether or not a refusal stopped the attempt early. |
| `kept` | `object[]` | no | Each `project.identity` and `project.credits` setting the project holds that this document does not state: applying it keeps them as they are. To change one, state it; `off` clears it. |
| `consequences` | `object[]` | yes | What the changes do to stored data, with measured counts. |
| `diagnostics` | `object[]` | yes | Every finding this document introduces, and every finding about the document itself. A finding about a flow's steps also carries `at`, and its `fixes` or the `decision` it needs; any other finding may carry `fixes` that set values at document paths. Findings the project already had are counted under `health`, not listed, except these, each marked `introduced: false` and none making `ok` false: a warning or a note already on a step this document changes, so you see it while you edit that step; every finding, when the document changes nothing (the plan is then a health report); and a standing notice about the project as a whole. `field` is a DOCUMENT path — a refusal a row's own write raised is re-addressed from that write's body onto the document. |
| `moved` | `object[]` | no | Elements this document states or changes that someone else changed after your read (`basedOn`), with who, when, why and what. Any here makes `ok` false and the apply would be refused: read the project again, make your change on what it says now, and plan again. Absent when none moved. |
| `health` | `object` | no | How the change moves the health of the flows it can reach: errors and warnings before and after, what it adds and what it fixes. |
| `contracts` | `object` | no | On a plan: the contract each table the document CREATES would have, by the table's key — its field vocabulary, with each field's index type and what it may be used for. The same contract `derived.contract` answers on `PATCH /v1/tables/{id}` with `validateOnly`, for a table that has no row to ask yet. Absent when the document creates no table, and on an apply. |
| `supportedUses` | `"filter" \| "key" \| "search" \| "link" \| "stream"[]` | no | On a plan, beside `contracts`: the use kinds this deployment has a reader for — what `expand=uses` answers as `supported` on a table that exists. A kind absent here saves but nothing reads it yet, so an editor must not offer it. |
| `ignoredIds` | `object[]` | yes | Ids the document carried that belong to no row of this project. Each row was matched by its key instead; none is a refusal. |
| `counts` | `object` | yes | `changes` counted by kind. |
| `renames` | `object[]` | no | Every rename the document states — a table, relation or vocabulary under a new key, a type's `renameFields`, or a flow's `renameInputs` / `renameOutputs` — with what it rewrites and what callers see move. On a plan and on an apply answer. Absent when the document renames nothing. |
| `contractChanges` | `object[]` | yes | Every endpoint and table whose contract this write changes, with each change and its verdict. Empty when the write changes no caller's contract. A breaking row is saved only when an admin of the project names it in `acceptBreaks`, or when it says `uncalled`: nobody but test users has called that endpoint. |
| `acceptBreaksNotNeeded` | `object` | no | Names in `acceptBreaks` that were not needed: their contract does not break. They do not refuse the write; drop them next time. |
| `brokenPages` | `string[]` | no | The written pages of the `ui` section that are broken in the state this plan leaves: each still uses an endpoint, input or field the project no longer has, and visitors see it as unavailable until a plan makes it whole. A plan that breaks one is refused until `acceptBreaks.pages` names it. Absent when the project has no written page. |
| `costs` | `object[]` | no | On a plan: each function the document's steps call that runs on Kipory's account at a price, once, with the steps that call it. Absent when none does. |
| `reaches` | `object[]` | no | On a plan: which steps of the document reach someone outside the project, whom, and on whose key. A function whose steps differ by their settings is listed once for each answer. A step that is not listed, or is switched off, reaches nobody itself. What it sets going is not counted: the steps of a flow it runs, and work that follows the save (a record's processing, its search index, a flow an event starts), may still reach someone. Absent when no step reaches anyone. |
| `permissions` | `object` | no | What the caller's role lets an apply of this document do. |
| `texts` | `object` | no | The plain-words texts the changed parts owe. Absent when none is owed or replaced, and while Kipory does not keep this project's texts this way yet. Never gates a plan. |
| `applied` | `true` | yes | The plan is now the project's configuration. Also true when it changed nothing — nothing was written, and the project already says what the document says. |
| `appliedVersion` | `string` | yes | The project's structure version after the apply and the writes it owed after its commit (seeding or relabelling a vocabulary's terms, each a version of its own): above `version` when anything moved — by more than one when such writes ran — and equal to it when nothing did. When someone else's write landed among those, it is the apply's own version. |

Each item of `changes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | Where the row stands in the document, e.g. `tables.Member` or `flows.intake.steps.classify`. |
| `kind` | `"create" \| "update" \| "move" \| "delete" \| "unchanged" \| "derived" \| "skipped"` | yes | What applying the document does to this row. `move`: a step whose list or position changes, with its value kept (a field it also changes is listed under `fields`). `unchanged`: the row already says what the document says. `derived`: the platform derives this row and a document never writes it. `skipped`: not attempted, because a row it depends on was refused — see `because`. |
| `resource` | `"project-settings" \| "project-identity" \| "project-credits" \| "project-vendors" \| "project-ai-models" \| "project-default-search-profile" \| "project-mail-senders" \| "project-config" \| "route-enablement" \| "types" \| "search-profiles" \| "flows" \| "steps" \| "vocabularies" \| "terms" \| "tables" \| "relations" \| "selections" \| "queries" \| "event-types" \| "api-endpoints" \| "tools" \| "agent-harnesses" \| "agent-skills" \| "agents" \| "triggers" \| "schedules" \| "eval-suites" \| "eval-cases" \| "project-ui"` | yes | The kind of row. |
| `key` | `string` | yes | The row's key. |
| `id` | `string \| null` | yes | The row's id: known for an existing row, filled in for a create once it has been written, null for a create that was not reached. On a plan, a create's id comes from the rehearsal the plan rolls back, so it is not the id an apply gives the row — read those from the apply's `document`. |
| `because` | `string` | no | On `skipped`: the document path of the refused row this one depends on. On a `delete` you did not state: `cascade` — a row your document removes takes this one along. |
| `expressionParts` | `object` | no | On a step whose function takes a JSONata expression (`value.transform`): the size of each expression the document states, in parts, by its `with` field. An expression may have at most 1,000 parts; from 800 the plan also notes `JSONATA_EXPRESSION_NEAR_LIMIT`. Absent on other rows and on an expression that does not parse. |
| `fields` | `object[]` | no | On an `update`: what changes in the row, field by field, with the value before and after. Text over several lines also carries a line diff. |

Each item of `kept`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The setting, e.g. `project.identity.appDomain` or `project.credits.userLimit`. |
| `value` | `unknown` | yes | What the project holds, as the document spells it. |

Each item of `consequences`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The document path of the row that causes it. |
| `kind` | `"restamp" \| "reindex" \| "stream-migration" \| "records-invalid" \| "link-restamp" \| "links-deleted" \| "links-removed" \| "reembed" \| "fields-unset" \| "rename" \| "flows-affected" \| "recompute" \| "reference-policy" \| "shape-behind" \| "field-values-hidden" \| "filings-due"` | yes | What happens to DATA when this configuration change lands. `restamp`: stored records are re-stamped with new queryable columns. `reindex`: a vector-index reconcile is queued, which may redo nothing or rewrite payloads only. `stream-migration`: stream events move. `link-restamp`: stored links are re-stamped. `links-deleted`: deleting a relation deletes every stored link of it, retracted ones included. `links-removed`: a dropped or re-pointed producer leaves stored links no declaration stands behind, and the link backfill removes them; `rows` counts the records whose processing (`reprocessOn` on a leave) read those links. Their computed values are recomputed, but their processing is not run again: reprocess one on purpose with `POST /v1/records/{id}/reprocess`. `records-invalid`: stored records that already did not fit their type before this change and still do not fit the changed one; nothing changes them, a write that replaces one must make it fit, and a merge is judged only on the fields it writes. A change that would make a fitting record unfit is refused (`TYPE_UNSAFE_FOR_TABLE`), never listed here. `reembed`: the reconcile re-embeds this table's stored records, which spends credits (billed by embedding tokens), because what its search indexes moved. `fields-unset`: the change adds fields the table's stored records do not hold, so a flow or an API read leaves those fields out of those records until each is written. `rename`: stored rows a rename rewrites in place; ids, vectors and stamps are kept. `flows-affected`: the change moves a type that flows this document does not state read or write, so they read and write the new shape too; the message names each one. `recompute`: Kipory computes the table's computed fields for its stored records, in the background and at no charge. `reference-policy`: the change moves what deleting a record does to the stored records naming it — a stated `onTargetDelete`, or the default it falls back to when the field becomes required, becomes the table's key or the reference becomes `scope: lifecycle`; `rows` counts the records naming such a record directly today, and the message says what the delete did and now does, and the most one record has. Records a `delete` takes in turn by their own rules are not counted. It also appears when a reference stops saying `unresolved: allow`, so a write naming a record that does not exist is refused; `rows` is what the last reference sweep counted as naming no record. `shape-behind`: the change moves a table's processed fields, so its records processed before it hold the older shape until each is processed again; `rows` counts them exactly. They stay readable. Bring them all to the current shape with `POST /v1/record-reprocesses` (`scope: "not-current"`), or one with `POST /v1/records/{id}/reprocess`. `field-values-hidden`: the change removes or retypes a processed field, so a record's stored value for it is no longer answered: every value of a removed field, and of a retyped one each value whose JSON kind (text, number, boolean, list, object) the new type no longer allows. A retype that keeps the kind (a length limit, a set of allowed texts) hides nothing and states no such consequence: those values are answered as stored until the record is processed again. `rows` counts the records holding a value that is hidden; the message names the field. The values stay stored and are answered again if the change is undone before the record is processed again. `filings-due`: stored records the table has not filed in a vocabulary by the settings this change gives it, never or by older ones; `rows` counts them. Nothing files them by itself: `POST /v1/record-filings` does, and `validateOnly: true` says first what it costs. |
| `rows` | `integer` | yes | How many stored rows are affected; on `flows-affected`, how many flows. |
| `lowerBound` | `boolean` | no | `true` when `rows` was counted from a sample that stopped at its cap, so at least this many are affected. Absent when `rows` is exact. |
| `message` | `string` | yes | One line, safe to show a person. |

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
| `outlinePath` | `string` | no | Where the step this finding is about sits in the flow's outline, as the change leaves it, such as `each-member › send-note`. Present on a flow finding that names a switched-on step; see `GET /v1/flows/{id}/outline`. |
| `introduced` | `boolean` | no | Present on findings about the STATE a change leaves behind (a flow's health, a schedule's inputs against its flow), judged before and after the change. `true`: this change introduced it. `false`: it was already there, and it does not make `ok` false — fix it when you choose. Absent on a finding about the body itself, which always counts as introduced. |
| `summary` | `string` | no | What is wrong, in one plain sentence a person reads at once, in the names the step shows (the input, the setting), such as “`since` may be empty: it is worked out from the polling setting `maxItemAgeHours`, and nothing proves that setting is always there.” `message` keeps the exact words. Absent on a finding that has none yet: show `message`. |
| `at` | `string` | no | Where the finding sits, as a key path from the flow: `steps[perMember].steps[settle].else.steps[notify].with.to`. Steps are named by key, never by position. |
| `fixes` | `object[]` | no | The ready fixes, best first. Empty exactly when `decision` says what you must decide instead. |
| `decision` | `string \| null` | no | When no edit clears this finding without changing what you wrote: the step, the field and what you must decide. Null exactly when `fixes` is not empty. |
| `editIndex` | `integer` | no | The 0-based index in `edits` of the edit refused; absent on a whole-list save. |

Each item of `moved`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The element someone else changed after your read. |
| `version` | `string` | yes | The project version of the newest change to it. |
| `actor` | `object \| null` | yes | Who made that change; null when the history no longer says. |
| `at` | `string \| null` | yes | When that change was made. |
| `note` | `string \| null` | yes | Why, as its author wrote it; null when it carried no note. |
| `label` | `string \| null` | yes | The session that made it, when it named itself. |
| `fields` | `object[]` | yes | What changed in it since your read: per field, the earliest value after your read and the value now. Empty when the change was too large to list, was only a rename, or was a value put back together with a field inside it, where the two cannot be compared; any other element changed and changed back is not listed at all. |

Each item of `ignoredIds`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The row that carried the id. |
| `id` | `string` | yes | The id that belongs to no row here. |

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

Each item of `costs`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `function` | `string` | yes | The function's key. |
| `steps` | `string[]` | yes | Every step that calls it, as `<flow>.<step>`. |
| `price` | `object \| "unknown"` | yes | Its price on Kipory's account; `unknown` when it is metered and has no price yet, or when it runs a ready-made flow of Kipory's, whose steps are priced one by one (`says` names them). |
| `mostPerRun` | `number \| null` | yes | The most credits one run of these steps can cost on Kipory's account: each step's most, times its `each` or `repeat` bound; null when any of those is not known. |
| `says` | `string` | yes | The cost, in one sentence. |

Each item of `reaches`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `function` | `string` | yes | The function's key. |
| `steps` | `string[]` | yes | Every step that calls it and reaches what `outside` says, as `<flow>.<step>`. |
| `outside` | `object[]` | yes | Whom these steps reach outside the project. |
| `servedBy` | `"platform" \| "vendor-in-code" \| "vendors" \| "connection"` | yes | `platform`: Kipory does the work itself. `vendor-in-code`: one outside company does it, as the maker of the model you choose. `vendors`: one of several outside services, by the order and the choices your project makes. `connection`: the service your project connected. |
| `pays` | `"none" \| "kipory" \| "project" \| "either"` | yes | Whose key the outside work may run on: `none` (it needs no key), `kipory` (Kipory's), `project` (your project's own, which it must have), `either` (your project's if it has one, otherwise Kipory's). What your project uses today is in the function's `needs.account`. |

### `POST /v1/projects/{nodeId}/document/plan`

What applying this document would change — the rows that change, each update field by field — and how the health of the flows it reaches moves; nothing in the project is written. It binds to the read you made the document from: `basedOn` from the query, else the `basedOn` the export wrote into the document as `<nodeId>@<version>` (a plan you mean to apply needs one, or it is a 422 — except on a project still as created, whose export states nothing but its own name, where it binds to the version it was planned on). A document read from another project is refused 422 `VALIDATION_FAILED` with `details.reason` `BASED_ON_OTHER_PROJECT`, naming both projects; to apply it here, plan it with this project's current version as `?basedOn=<version>`. Elements it changes that someone else changed after that read are listed under `moved`, with who, why and what, and make `ok` false. The answer's `planId` is what you apply with `POST /v1/projects/{nodeId}/document`, and `GET …/document/plans/{planId}` reads it back. `keep=false` plans a preview and keeps nothing. A read older than the history the project keeps is 409 `PLAN_STALE`. A row the plan rehearses held by another write for more than a second, or more plans of the project at once than it works out together, is 409 `DESIGN_BUSY` with `Retry-After`: your read is still good, send the same plan again after it. A caller who may not apply (below EDITOR) gets what the document would change and `DOCUMENT_APPLY_FORBIDDEN`, not rehearsed or judged. The plan lists in `contractChanges` every endpoint and table whose callers' contract the document changes, judged once over the state it leaves; a break the document's top-level `acceptBreaks` does not name is a `CONTRACT_BREAK_NOT_ACCEPTED` finding, a break by a caller below ADMIN is a `CONTRACT_BREAK_FORBIDDEN` finding whatever it names, a name the project does not have is a `VALIDATION_FAILED` finding, and `permissions.mayAcceptBreaks` says whether you may accept. To change one row, its own write is simpler (`PATCH /v1/flows/{id}`, `POST /v1/flows/{id}/steps/edit`, …), and each takes `validateOnly` for the same kind of dry run on that one row; pick this when several rows must change together and be judged as one.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `basedOn` | `string` | no | The read to plan against, overriding the document's own `basedOn`: a read token (`<nodeId>@<version>`, as the export and the last apply answer it) or a bare version of THIS project. A plan you mean to apply needs one here or in the document. A file exported from another project is refused until you send this project's current version here, which plans it against this project as it is now. |
| `keep` | `"true" \| "false"` | no | `false` for a preview you will not apply: no plan is kept and `planId` is null. Default `true`. |
| `label` | `string` | no | A short name for the session planning, e.g. `agent-docs`, so two sessions on one key are told apart. |
| `indexSwitch` | `"by-hand" \| "when-ready"` | no | The `indexSwitch` you will apply with, `when-ready` (the default) or `by-hand`, so the plan says when searches move to a new index it builds. The apply of this plan uses it unless it sends another. |

**Request body**

_No fields._

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `planId` | `string \| null` | no | The id to apply this plan by (`POST …/document` with `{planId, note}`), kept for 24 hours. Null when the plan was asked not to be kept (`keep=false`), when you may not apply on this project, or when the document did not parse. |
| `basedOn` | `string` | no | The read the plan was bound to, as `<nodeId>@<version>`: this project, and the version the document was read at. |
| `indexSwitch` | `"by-hand" \| "when-ready"` | no | The `indexSwitch` the plan was asked with; its apply uses it unless it sends another. Absent: none was asked. |
| `ok` | `boolean` | yes | True when `diagnostics` holds no `error` this document introduces — an error with `introduced: false` was already in the project, is reported, and does not gate. An apply of this document would commit exactly when this is true. |
| `version` | `string` | yes | The project's structure version the plan was computed against. |
| `changes` | `object[]` | yes | The rows that change, in the document's own order, then any row a delete takes along. Rows the document states that already say this are only counted, under `counts.unchanged`. Not the order an apply writes them: an apply writes creates and updates kind by kind, then deletes in reverse. Complete whether or not a refusal stopped the attempt early. |
| `kept` | `object[]` | no | Each `project.identity` and `project.credits` setting the project holds that this document does not state: applying it keeps them as they are. To change one, state it; `off` clears it. |
| `consequences` | `object[]` | yes | What the changes do to stored data, with measured counts. |
| `diagnostics` | `object[]` | yes | Every finding this document introduces, and every finding about the document itself. A finding about a flow's steps also carries `at`, and its `fixes` or the `decision` it needs; any other finding may carry `fixes` that set values at document paths. Findings the project already had are counted under `health`, not listed, except these, each marked `introduced: false` and none making `ok` false: a warning or a note already on a step this document changes, so you see it while you edit that step; every finding, when the document changes nothing (the plan is then a health report); and a standing notice about the project as a whole. `field` is a DOCUMENT path — a refusal a row's own write raised is re-addressed from that write's body onto the document. |
| `moved` | `object[]` | no | Elements this document states or changes that someone else changed after your read (`basedOn`), with who, when, why and what. Any here makes `ok` false and the apply would be refused: read the project again, make your change on what it says now, and plan again. Absent when none moved. |
| `health` | `object` | no | How the change moves the health of the flows it can reach: errors and warnings before and after, what it adds and what it fixes. |
| `contracts` | `object` | no | On a plan: the contract each table the document CREATES would have, by the table's key — its field vocabulary, with each field's index type and what it may be used for. The same contract `derived.contract` answers on `PATCH /v1/tables/{id}` with `validateOnly`, for a table that has no row to ask yet. Absent when the document creates no table, and on an apply. |
| `supportedUses` | `"filter" \| "key" \| "search" \| "link" \| "stream"[]` | no | On a plan, beside `contracts`: the use kinds this deployment has a reader for — what `expand=uses` answers as `supported` on a table that exists. A kind absent here saves but nothing reads it yet, so an editor must not offer it. |
| `ignoredIds` | `object[]` | yes | Ids the document carried that belong to no row of this project. Each row was matched by its key instead; none is a refusal. |
| `counts` | `object` | yes | `changes` counted by kind. |
| `renames` | `object[]` | no | Every rename the document states — a table, relation or vocabulary under a new key, a type's `renameFields`, or a flow's `renameInputs` / `renameOutputs` — with what it rewrites and what callers see move. On a plan and on an apply answer. Absent when the document renames nothing. |
| `contractChanges` | `object[]` | yes | Every endpoint and table whose contract this write changes, with each change and its verdict. Empty when the write changes no caller's contract. A breaking row is saved only when an admin of the project names it in `acceptBreaks`, or when it says `uncalled`: nobody but test users has called that endpoint. |
| `acceptBreaksNotNeeded` | `object` | no | Names in `acceptBreaks` that were not needed: their contract does not break. They do not refuse the write; drop them next time. |
| `brokenPages` | `string[]` | no | The written pages of the `ui` section that are broken in the state this plan leaves: each still uses an endpoint, input or field the project no longer has, and visitors see it as unavailable until a plan makes it whole. A plan that breaks one is refused until `acceptBreaks.pages` names it. Absent when the project has no written page. |
| `costs` | `object[]` | no | On a plan: each function the document's steps call that runs on Kipory's account at a price, once, with the steps that call it. Absent when none does. |
| `reaches` | `object[]` | no | On a plan: which steps of the document reach someone outside the project, whom, and on whose key. A function whose steps differ by their settings is listed once for each answer. A step that is not listed, or is switched off, reaches nobody itself. What it sets going is not counted: the steps of a flow it runs, and work that follows the save (a record's processing, its search index, a flow an event starts), may still reach someone. Absent when no step reaches anyone. |
| `permissions` | `object` | no | What the caller's role lets an apply of this document do. |
| `texts` | `object` | no | The plain-words texts the changed parts owe. Absent when none is owed or replaced, and while Kipory does not keep this project's texts this way yet. Never gates a plan. |

Each item of `changes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | Where the row stands in the document, e.g. `tables.Member` or `flows.intake.steps.classify`. |
| `kind` | `"create" \| "update" \| "move" \| "delete" \| "unchanged" \| "derived" \| "skipped"` | yes | What applying the document does to this row. `move`: a step whose list or position changes, with its value kept (a field it also changes is listed under `fields`). `unchanged`: the row already says what the document says. `derived`: the platform derives this row and a document never writes it. `skipped`: not attempted, because a row it depends on was refused — see `because`. |
| `resource` | `"project-settings" \| "project-identity" \| "project-credits" \| "project-vendors" \| "project-ai-models" \| "project-default-search-profile" \| "project-mail-senders" \| "project-config" \| "route-enablement" \| "types" \| "search-profiles" \| "flows" \| "steps" \| "vocabularies" \| "terms" \| "tables" \| "relations" \| "selections" \| "queries" \| "event-types" \| "api-endpoints" \| "tools" \| "agent-harnesses" \| "agent-skills" \| "agents" \| "triggers" \| "schedules" \| "eval-suites" \| "eval-cases" \| "project-ui"` | yes | The kind of row. |
| `key` | `string` | yes | The row's key. |
| `id` | `string \| null` | yes | The row's id: known for an existing row, filled in for a create once it has been written, null for a create that was not reached. On a plan, a create's id comes from the rehearsal the plan rolls back, so it is not the id an apply gives the row — read those from the apply's `document`. |
| `because` | `string` | no | On `skipped`: the document path of the refused row this one depends on. On a `delete` you did not state: `cascade` — a row your document removes takes this one along. |
| `expressionParts` | `object` | no | On a step whose function takes a JSONata expression (`value.transform`): the size of each expression the document states, in parts, by its `with` field. An expression may have at most 1,000 parts; from 800 the plan also notes `JSONATA_EXPRESSION_NEAR_LIMIT`. Absent on other rows and on an expression that does not parse. |
| `fields` | `object[]` | no | On an `update`: what changes in the row, field by field, with the value before and after. Text over several lines also carries a line diff. |

Each item of `kept`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The setting, e.g. `project.identity.appDomain` or `project.credits.userLimit`. |
| `value` | `unknown` | yes | What the project holds, as the document spells it. |

Each item of `consequences`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The document path of the row that causes it. |
| `kind` | `"restamp" \| "reindex" \| "stream-migration" \| "records-invalid" \| "link-restamp" \| "links-deleted" \| "links-removed" \| "reembed" \| "fields-unset" \| "rename" \| "flows-affected" \| "recompute" \| "reference-policy" \| "shape-behind" \| "field-values-hidden" \| "filings-due"` | yes | What happens to DATA when this configuration change lands. `restamp`: stored records are re-stamped with new queryable columns. `reindex`: a vector-index reconcile is queued, which may redo nothing or rewrite payloads only. `stream-migration`: stream events move. `link-restamp`: stored links are re-stamped. `links-deleted`: deleting a relation deletes every stored link of it, retracted ones included. `links-removed`: a dropped or re-pointed producer leaves stored links no declaration stands behind, and the link backfill removes them; `rows` counts the records whose processing (`reprocessOn` on a leave) read those links. Their computed values are recomputed, but their processing is not run again: reprocess one on purpose with `POST /v1/records/{id}/reprocess`. `records-invalid`: stored records that already did not fit their type before this change and still do not fit the changed one; nothing changes them, a write that replaces one must make it fit, and a merge is judged only on the fields it writes. A change that would make a fitting record unfit is refused (`TYPE_UNSAFE_FOR_TABLE`), never listed here. `reembed`: the reconcile re-embeds this table's stored records, which spends credits (billed by embedding tokens), because what its search indexes moved. `fields-unset`: the change adds fields the table's stored records do not hold, so a flow or an API read leaves those fields out of those records until each is written. `rename`: stored rows a rename rewrites in place; ids, vectors and stamps are kept. `flows-affected`: the change moves a type that flows this document does not state read or write, so they read and write the new shape too; the message names each one. `recompute`: Kipory computes the table's computed fields for its stored records, in the background and at no charge. `reference-policy`: the change moves what deleting a record does to the stored records naming it — a stated `onTargetDelete`, or the default it falls back to when the field becomes required, becomes the table's key or the reference becomes `scope: lifecycle`; `rows` counts the records naming such a record directly today, and the message says what the delete did and now does, and the most one record has. Records a `delete` takes in turn by their own rules are not counted. It also appears when a reference stops saying `unresolved: allow`, so a write naming a record that does not exist is refused; `rows` is what the last reference sweep counted as naming no record. `shape-behind`: the change moves a table's processed fields, so its records processed before it hold the older shape until each is processed again; `rows` counts them exactly. They stay readable. Bring them all to the current shape with `POST /v1/record-reprocesses` (`scope: "not-current"`), or one with `POST /v1/records/{id}/reprocess`. `field-values-hidden`: the change removes or retypes a processed field, so a record's stored value for it is no longer answered: every value of a removed field, and of a retyped one each value whose JSON kind (text, number, boolean, list, object) the new type no longer allows. A retype that keeps the kind (a length limit, a set of allowed texts) hides nothing and states no such consequence: those values are answered as stored until the record is processed again. `rows` counts the records holding a value that is hidden; the message names the field. The values stay stored and are answered again if the change is undone before the record is processed again. `filings-due`: stored records the table has not filed in a vocabulary by the settings this change gives it, never or by older ones; `rows` counts them. Nothing files them by itself: `POST /v1/record-filings` does, and `validateOnly: true` says first what it costs. |
| `rows` | `integer` | yes | How many stored rows are affected; on `flows-affected`, how many flows. |
| `lowerBound` | `boolean` | no | `true` when `rows` was counted from a sample that stopped at its cap, so at least this many are affected. Absent when `rows` is exact. |
| `message` | `string` | yes | One line, safe to show a person. |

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
| `outlinePath` | `string` | no | Where the step this finding is about sits in the flow's outline, as the change leaves it, such as `each-member › send-note`. Present on a flow finding that names a switched-on step; see `GET /v1/flows/{id}/outline`. |
| `introduced` | `boolean` | no | Present on findings about the STATE a change leaves behind (a flow's health, a schedule's inputs against its flow), judged before and after the change. `true`: this change introduced it. `false`: it was already there, and it does not make `ok` false — fix it when you choose. Absent on a finding about the body itself, which always counts as introduced. |
| `summary` | `string` | no | What is wrong, in one plain sentence a person reads at once, in the names the step shows (the input, the setting), such as “`since` may be empty: it is worked out from the polling setting `maxItemAgeHours`, and nothing proves that setting is always there.” `message` keeps the exact words. Absent on a finding that has none yet: show `message`. |
| `at` | `string` | no | Where the finding sits, as a key path from the flow: `steps[perMember].steps[settle].else.steps[notify].with.to`. Steps are named by key, never by position. |
| `fixes` | `object[]` | no | The ready fixes, best first. Empty exactly when `decision` says what you must decide instead. |
| `decision` | `string \| null` | no | When no edit clears this finding without changing what you wrote: the step, the field and what you must decide. Null exactly when `fixes` is not empty. |
| `editIndex` | `integer` | no | The 0-based index in `edits` of the edit refused; absent on a whole-list save. |

Each item of `moved`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The element someone else changed after your read. |
| `version` | `string` | yes | The project version of the newest change to it. |
| `actor` | `object \| null` | yes | Who made that change; null when the history no longer says. |
| `at` | `string \| null` | yes | When that change was made. |
| `note` | `string \| null` | yes | Why, as its author wrote it; null when it carried no note. |
| `label` | `string \| null` | yes | The session that made it, when it named itself. |
| `fields` | `object[]` | yes | What changed in it since your read: per field, the earliest value after your read and the value now. Empty when the change was too large to list, was only a rename, or was a value put back together with a field inside it, where the two cannot be compared; any other element changed and changed back is not listed at all. |

Each item of `ignoredIds`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The row that carried the id. |
| `id` | `string` | yes | The id that belongs to no row here. |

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

Each item of `costs`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `function` | `string` | yes | The function's key. |
| `steps` | `string[]` | yes | Every step that calls it, as `<flow>.<step>`. |
| `price` | `object \| "unknown"` | yes | Its price on Kipory's account; `unknown` when it is metered and has no price yet, or when it runs a ready-made flow of Kipory's, whose steps are priced one by one (`says` names them). |
| `mostPerRun` | `number \| null` | yes | The most credits one run of these steps can cost on Kipory's account: each step's most, times its `each` or `repeat` bound; null when any of those is not known. |
| `says` | `string` | yes | The cost, in one sentence. |

Each item of `reaches`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `function` | `string` | yes | The function's key. |
| `steps` | `string[]` | yes | Every step that calls it and reaches what `outside` says, as `<flow>.<step>`. |
| `outside` | `object[]` | yes | Whom these steps reach outside the project. |
| `servedBy` | `"platform" \| "vendor-in-code" \| "vendors" \| "connection"` | yes | `platform`: Kipory does the work itself. `vendor-in-code`: one outside company does it, as the maker of the model you choose. `vendors`: one of several outside services, by the order and the choices your project makes. `connection`: the service your project connected. |
| `pays` | `"none" \| "kipory" \| "project" \| "either"` | yes | Whose key the outside work may run on: `none` (it needs no key), `kipory` (Kipory's), `project` (your project's own, which it must have), `either` (your project's if it has one, otherwise Kipory's). What your project uses today is in the function's `needs.account`. |

### `GET /v1/projects/{nodeId}/document/plans/{planId}`

A plan kept by `POST …/document/plan`, as it answered, with whether it was applied and when it expires — for a reviewer reading what an agent planned. Apply it with `POST /v1/projects/{nodeId}/document` and its `planId`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |
| `planId` | `string` | yes | The plan's id, as the plan answered it. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `planId` | `string \| null` | no | The id to apply this plan by (`POST …/document` with `{planId, note}`), kept for 24 hours. Null when the plan was asked not to be kept (`keep=false`), when you may not apply on this project, or when the document did not parse. |
| `basedOn` | `string` | no | The read the plan was bound to, as `<nodeId>@<version>`: this project, and the version the document was read at. |
| `indexSwitch` | `"by-hand" \| "when-ready"` | no | The `indexSwitch` the plan was asked with; its apply uses it unless it sends another. Absent: none was asked. |
| `ok` | `boolean` | yes | True when `diagnostics` holds no `error` this document introduces — an error with `introduced: false` was already in the project, is reported, and does not gate. An apply of this document would commit exactly when this is true. |
| `version` | `string` | yes | The project's structure version the plan was computed against. |
| `changes` | `object[]` | yes | The rows that change, in the document's own order, then any row a delete takes along. Rows the document states that already say this are only counted, under `counts.unchanged`. Not the order an apply writes them: an apply writes creates and updates kind by kind, then deletes in reverse. Complete whether or not a refusal stopped the attempt early. |
| `kept` | `object[]` | no | Each `project.identity` and `project.credits` setting the project holds that this document does not state: applying it keeps them as they are. To change one, state it; `off` clears it. |
| `consequences` | `object[]` | yes | What the changes do to stored data, with measured counts. |
| `diagnostics` | `object[]` | yes | Every finding this document introduces, and every finding about the document itself. A finding about a flow's steps also carries `at`, and its `fixes` or the `decision` it needs; any other finding may carry `fixes` that set values at document paths. Findings the project already had are counted under `health`, not listed, except these, each marked `introduced: false` and none making `ok` false: a warning or a note already on a step this document changes, so you see it while you edit that step; every finding, when the document changes nothing (the plan is then a health report); and a standing notice about the project as a whole. `field` is a DOCUMENT path — a refusal a row's own write raised is re-addressed from that write's body onto the document. |
| `moved` | `object[]` | no | Elements this document states or changes that someone else changed after your read (`basedOn`), with who, when, why and what. Any here makes `ok` false and the apply would be refused: read the project again, make your change on what it says now, and plan again. Absent when none moved. |
| `health` | `object` | no | How the change moves the health of the flows it can reach: errors and warnings before and after, what it adds and what it fixes. |
| `contracts` | `object` | no | On a plan: the contract each table the document CREATES would have, by the table's key — its field vocabulary, with each field's index type and what it may be used for. The same contract `derived.contract` answers on `PATCH /v1/tables/{id}` with `validateOnly`, for a table that has no row to ask yet. Absent when the document creates no table, and on an apply. |
| `supportedUses` | `"filter" \| "key" \| "search" \| "link" \| "stream"[]` | no | On a plan, beside `contracts`: the use kinds this deployment has a reader for — what `expand=uses` answers as `supported` on a table that exists. A kind absent here saves but nothing reads it yet, so an editor must not offer it. |
| `ignoredIds` | `object[]` | yes | Ids the document carried that belong to no row of this project. Each row was matched by its key instead; none is a refusal. |
| `counts` | `object` | yes | `changes` counted by kind. |
| `renames` | `object[]` | no | Every rename the document states — a table, relation or vocabulary under a new key, a type's `renameFields`, or a flow's `renameInputs` / `renameOutputs` — with what it rewrites and what callers see move. On a plan and on an apply answer. Absent when the document renames nothing. |
| `contractChanges` | `object[]` | yes | Every endpoint and table whose contract this write changes, with each change and its verdict. Empty when the write changes no caller's contract. A breaking row is saved only when an admin of the project names it in `acceptBreaks`, or when it says `uncalled`: nobody but test users has called that endpoint. |
| `acceptBreaksNotNeeded` | `object` | no | Names in `acceptBreaks` that were not needed: their contract does not break. They do not refuse the write; drop them next time. |
| `brokenPages` | `string[]` | no | The written pages of the `ui` section that are broken in the state this plan leaves: each still uses an endpoint, input or field the project no longer has, and visitors see it as unavailable until a plan makes it whole. A plan that breaks one is refused until `acceptBreaks.pages` names it. Absent when the project has no written page. |
| `costs` | `object[]` | no | On a plan: each function the document's steps call that runs on Kipory's account at a price, once, with the steps that call it. Absent when none does. |
| `reaches` | `object[]` | no | On a plan: which steps of the document reach someone outside the project, whom, and on whose key. A function whose steps differ by their settings is listed once for each answer. A step that is not listed, or is switched off, reaches nobody itself. What it sets going is not counted: the steps of a flow it runs, and work that follows the save (a record's processing, its search index, a flow an event starts), may still reach someone. Absent when no step reaches anyone. |
| `permissions` | `object` | no | What the caller's role lets an apply of this document do. |
| `texts` | `object` | no | The plain-words texts the changed parts owe. Absent when none is owed or replaced, and while Kipory does not keep this project's texts this way yet. Never gates a plan. |
| `state` | `"open" \| "applied"` | yes | `open` until it is applied; an applied plan cannot be applied again. |
| `plannedBy` | `string` | yes | Who planned it: `user:<id>`, `key:<id>`. |
| `label` | `string \| null` | yes | The planning session's label. |
| `expiresAt` | `string` | yes | When it can no longer be applied. |

Each item of `changes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | Where the row stands in the document, e.g. `tables.Member` or `flows.intake.steps.classify`. |
| `kind` | `"create" \| "update" \| "move" \| "delete" \| "unchanged" \| "derived" \| "skipped"` | yes | What applying the document does to this row. `move`: a step whose list or position changes, with its value kept (a field it also changes is listed under `fields`). `unchanged`: the row already says what the document says. `derived`: the platform derives this row and a document never writes it. `skipped`: not attempted, because a row it depends on was refused — see `because`. |
| `resource` | `"project-settings" \| "project-identity" \| "project-credits" \| "project-vendors" \| "project-ai-models" \| "project-default-search-profile" \| "project-mail-senders" \| "project-config" \| "route-enablement" \| "types" \| "search-profiles" \| "flows" \| "steps" \| "vocabularies" \| "terms" \| "tables" \| "relations" \| "selections" \| "queries" \| "event-types" \| "api-endpoints" \| "tools" \| "agent-harnesses" \| "agent-skills" \| "agents" \| "triggers" \| "schedules" \| "eval-suites" \| "eval-cases" \| "project-ui"` | yes | The kind of row. |
| `key` | `string` | yes | The row's key. |
| `id` | `string \| null` | yes | The row's id: known for an existing row, filled in for a create once it has been written, null for a create that was not reached. On a plan, a create's id comes from the rehearsal the plan rolls back, so it is not the id an apply gives the row — read those from the apply's `document`. |
| `because` | `string` | no | On `skipped`: the document path of the refused row this one depends on. On a `delete` you did not state: `cascade` — a row your document removes takes this one along. |
| `expressionParts` | `object` | no | On a step whose function takes a JSONata expression (`value.transform`): the size of each expression the document states, in parts, by its `with` field. An expression may have at most 1,000 parts; from 800 the plan also notes `JSONATA_EXPRESSION_NEAR_LIMIT`. Absent on other rows and on an expression that does not parse. |
| `fields` | `object[]` | no | On an `update`: what changes in the row, field by field, with the value before and after. Text over several lines also carries a line diff. |

Each item of `kept`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The setting, e.g. `project.identity.appDomain` or `project.credits.userLimit`. |
| `value` | `unknown` | yes | What the project holds, as the document spells it. |

Each item of `consequences`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The document path of the row that causes it. |
| `kind` | `"restamp" \| "reindex" \| "stream-migration" \| "records-invalid" \| "link-restamp" \| "links-deleted" \| "links-removed" \| "reembed" \| "fields-unset" \| "rename" \| "flows-affected" \| "recompute" \| "reference-policy" \| "shape-behind" \| "field-values-hidden" \| "filings-due"` | yes | What happens to DATA when this configuration change lands. `restamp`: stored records are re-stamped with new queryable columns. `reindex`: a vector-index reconcile is queued, which may redo nothing or rewrite payloads only. `stream-migration`: stream events move. `link-restamp`: stored links are re-stamped. `links-deleted`: deleting a relation deletes every stored link of it, retracted ones included. `links-removed`: a dropped or re-pointed producer leaves stored links no declaration stands behind, and the link backfill removes them; `rows` counts the records whose processing (`reprocessOn` on a leave) read those links. Their computed values are recomputed, but their processing is not run again: reprocess one on purpose with `POST /v1/records/{id}/reprocess`. `records-invalid`: stored records that already did not fit their type before this change and still do not fit the changed one; nothing changes them, a write that replaces one must make it fit, and a merge is judged only on the fields it writes. A change that would make a fitting record unfit is refused (`TYPE_UNSAFE_FOR_TABLE`), never listed here. `reembed`: the reconcile re-embeds this table's stored records, which spends credits (billed by embedding tokens), because what its search indexes moved. `fields-unset`: the change adds fields the table's stored records do not hold, so a flow or an API read leaves those fields out of those records until each is written. `rename`: stored rows a rename rewrites in place; ids, vectors and stamps are kept. `flows-affected`: the change moves a type that flows this document does not state read or write, so they read and write the new shape too; the message names each one. `recompute`: Kipory computes the table's computed fields for its stored records, in the background and at no charge. `reference-policy`: the change moves what deleting a record does to the stored records naming it — a stated `onTargetDelete`, or the default it falls back to when the field becomes required, becomes the table's key or the reference becomes `scope: lifecycle`; `rows` counts the records naming such a record directly today, and the message says what the delete did and now does, and the most one record has. Records a `delete` takes in turn by their own rules are not counted. It also appears when a reference stops saying `unresolved: allow`, so a write naming a record that does not exist is refused; `rows` is what the last reference sweep counted as naming no record. `shape-behind`: the change moves a table's processed fields, so its records processed before it hold the older shape until each is processed again; `rows` counts them exactly. They stay readable. Bring them all to the current shape with `POST /v1/record-reprocesses` (`scope: "not-current"`), or one with `POST /v1/records/{id}/reprocess`. `field-values-hidden`: the change removes or retypes a processed field, so a record's stored value for it is no longer answered: every value of a removed field, and of a retyped one each value whose JSON kind (text, number, boolean, list, object) the new type no longer allows. A retype that keeps the kind (a length limit, a set of allowed texts) hides nothing and states no such consequence: those values are answered as stored until the record is processed again. `rows` counts the records holding a value that is hidden; the message names the field. The values stay stored and are answered again if the change is undone before the record is processed again. `filings-due`: stored records the table has not filed in a vocabulary by the settings this change gives it, never or by older ones; `rows` counts them. Nothing files them by itself: `POST /v1/record-filings` does, and `validateOnly: true` says first what it costs. |
| `rows` | `integer` | yes | How many stored rows are affected; on `flows-affected`, how many flows. |
| `lowerBound` | `boolean` | no | `true` when `rows` was counted from a sample that stopped at its cap, so at least this many are affected. Absent when `rows` is exact. |
| `message` | `string` | yes | One line, safe to show a person. |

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
| `outlinePath` | `string` | no | Where the step this finding is about sits in the flow's outline, as the change leaves it, such as `each-member › send-note`. Present on a flow finding that names a switched-on step; see `GET /v1/flows/{id}/outline`. |
| `introduced` | `boolean` | no | Present on findings about the STATE a change leaves behind (a flow's health, a schedule's inputs against its flow), judged before and after the change. `true`: this change introduced it. `false`: it was already there, and it does not make `ok` false — fix it when you choose. Absent on a finding about the body itself, which always counts as introduced. |
| `summary` | `string` | no | What is wrong, in one plain sentence a person reads at once, in the names the step shows (the input, the setting), such as “`since` may be empty: it is worked out from the polling setting `maxItemAgeHours`, and nothing proves that setting is always there.” `message` keeps the exact words. Absent on a finding that has none yet: show `message`. |
| `at` | `string` | no | Where the finding sits, as a key path from the flow: `steps[perMember].steps[settle].else.steps[notify].with.to`. Steps are named by key, never by position. |
| `fixes` | `object[]` | no | The ready fixes, best first. Empty exactly when `decision` says what you must decide instead. |
| `decision` | `string \| null` | no | When no edit clears this finding without changing what you wrote: the step, the field and what you must decide. Null exactly when `fixes` is not empty. |
| `editIndex` | `integer` | no | The 0-based index in `edits` of the edit refused; absent on a whole-list save. |

Each item of `moved`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The element someone else changed after your read. |
| `version` | `string` | yes | The project version of the newest change to it. |
| `actor` | `object \| null` | yes | Who made that change; null when the history no longer says. |
| `at` | `string \| null` | yes | When that change was made. |
| `note` | `string \| null` | yes | Why, as its author wrote it; null when it carried no note. |
| `label` | `string \| null` | yes | The session that made it, when it named itself. |
| `fields` | `object[]` | yes | What changed in it since your read: per field, the earliest value after your read and the value now. Empty when the change was too large to list, was only a rename, or was a value put back together with a field inside it, where the two cannot be compared; any other element changed and changed back is not listed at all. |

Each item of `ignoredIds`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The row that carried the id. |
| `id` | `string` | yes | The id that belongs to no row here. |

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

Each item of `costs`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `function` | `string` | yes | The function's key. |
| `steps` | `string[]` | yes | Every step that calls it, as `<flow>.<step>`. |
| `price` | `object \| "unknown"` | yes | Its price on Kipory's account; `unknown` when it is metered and has no price yet, or when it runs a ready-made flow of Kipory's, whose steps are priced one by one (`says` names them). |
| `mostPerRun` | `number \| null` | yes | The most credits one run of these steps can cost on Kipory's account: each step's most, times its `each` or `repeat` bound; null when any of those is not known. |
| `says` | `string` | yes | The cost, in one sentence. |

Each item of `reaches`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `function` | `string` | yes | The function's key. |
| `steps` | `string[]` | yes | Every step that calls it and reaches what `outside` says, as `<flow>.<step>`. |
| `outside` | `object[]` | yes | Whom these steps reach outside the project. |
| `servedBy` | `"platform" \| "vendor-in-code" \| "vendors" \| "connection"` | yes | `platform`: Kipory does the work itself. `vendor-in-code`: one outside company does it, as the maker of the model you choose. `vendors`: one of several outside services, by the order and the choices your project makes. `connection`: the service your project connected. |
| `pays` | `"none" \| "kipory" \| "project" \| "either"` | yes | Whose key the outside work may run on: `none` (it needs no key), `kipory` (Kipory's), `project` (your project's own, which it must have), `either` (your project's if it has one, otherwise Kipory's). What your project uses today is in the function's `needs.account`. |

### `GET /v1/projects/{nodeId}/document/summary`

What a project holds, in one compact line per type, table, relation, view, flow, endpoint, trigger and schedule — the first read for a session that starts on an existing project, a few KB where the whole document runs to hundreds. For whole rows read `GET …/document` (all of it, or `?section=`); to change the project plan a document with `POST …/document/plan`. The address the project's own endpoints answer at is `baseUrl` on `GET /v1/grant`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `string` | yes | The project's structure version the lines were read at, as `version` on `GET …/document`. A plan of a change made from this read sends it as `basedOn`. |
| `lines` | `string[]` | yes | One line per element, in document order: `type`, `table` (followed by each of its `query` and `selection` lines, named `<table>.<key>`), `relation`, `vocabulary`, `event`, `search-profile`, `flow`, `endpoint`, `tool`, `trigger`, `schedule`, `eval`. Each starts with its kind and key; two spaces separate its parts. A type lists its fields (`name:type`, `*` when required); a table its owner, type and the fields it keys, filters and links; a query its base, params, order and selection; a trigger its event, how many things it watches and its flow; a flow its inputs (`?` when optional, `[]` for a list), outputs and its function steps as `steps key:function`; an endpoint its method, path, auth, target and success status; a tool its flow and whether it is public; a schedule its cron, time zone, flow and whether it runs. The platform's own event types are left out. |

### `GET /v1/projects/{nodeId}/requires`

What the project needs from its organization and vault, read off its flows' steps: every connection and operation they call (`<slug>.<operation>`) and every stored secret they name (`<type>/<purpose>`), each present or missing, and every one of Kipory's services that signs in which they call, with whose account it is used on (each person's own or the project's, as `requires.services` declares or the service defaults), with the flows and steps that need it, and how many are missing. A connection's `source` and `url` are answered only to a reader at VIEWER on the organization (as `GET /v1/nodes/{organization}/connections`); otherwise both are null. The same entries the document's `requires` section derives on `GET /v1/projects/{nodeId}/document`; a missing connection is made with `POST /v1/nodes/{organization}/connections`, a missing secret stored with `POST /v1/secrets`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `string` | yes | The project version the steps were read at. |
| `organization` | `string \| null` | yes | The node id of the organization whose connections the project uses — or null when it sits under none. |
| `missing` | `integer` | yes | How many entries below are missing: a connection, an operation, a secret or a sending address. Zero when the project has everything it needs. |
| `connections` | `object[]` | yes | The connections the steps call (`<slug>.<operation>`): the organization's, and any function no code or connection serves, read as a missing connection by its first word. |
| `secrets` | `object[]` | yes | The vault entries the steps name. |
| `personKeys` | `object[]` | yes | The services people reach with their own key, declared in `requires.personKeys`. |
| `services` | `object[]` | yes | The catalog services the steps call: each function with whether the project can run it now (446) and, for a service that signs in, whose account it is used on (445). |
| `emailAddresses` | `object[]` | yes | The sending addresses the steps name beyond the project's default one, by sender. |

Each item of `connections`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `slug` | `string` | yes | The connection's slug. |
| `present` | `boolean` | yes | Whether the organization has it. A missing one is made with `POST /v1/nodes/{organization}/connections`. |
| `source` | `"openapi" \| "mcp" \| null` | yes | Its source — null when the organization lacks it, or when you may not read the organization's connections (VIEWER at the organization). |
| `url` | `string \| null` | yes | Its link — null when the organization lacks it, or when you may not read the organization's connections (VIEWER at the organization). |
| `operations` | `object[]` | yes | The operations the steps call, by name. |

Each item of `secrets`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `entry` | `string` | yes | The vault entry as `<type>/<purpose>`. |
| `present` | `boolean \| null` | yes | Whether it is stored and switched on for the project or an organization above it; null when that could not be read. |
| `usedBy` | `object[]` | yes | The steps that name it. |

Each item of `personKeys`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `title` | `string` | yes | What people call the service: `Parcel Express`. Shown where a person stores their key. |
| `host` | `string` | no | The one host the key may be sent to: `api.example.com`. A request to any other host with it is refused. For a service with one address for everybody; otherwise state `personHost`. |
| `personHost` | `object` | no | Instead of `host`, for a service where each person has an address of their own: the person types theirs before the key, and the key goes to that host only. A step gives the path alone (`/api/parcels`), and the person's address is put before it. `{}` takes any public https address. |
| `header` | `string` | yes | The header the key goes in: `Authorization` or `X-Api-Key`. |
| `scheme` | `string` | no | A word written before the key, one space between: `Bearer`. Absent: the key alone. |
| `help` | `string` | no | An https page that says where a person finds their key. Shown beside the field. |
| `name` | `string` | yes | The name the steps use. |
| `connected` | `integer` | yes | How many people have stored a key that works. |
| `needsReconnect` | `integer` | yes | How many people's keys can't be used: the service refused it, or it was stored for an address the project no longer sends it to. |
| `usedBy` | `object[]` | yes | The steps that use it. |

Each item of `services`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `slug` | `string` | yes | The service's slug. |
| `functions` | `object[]` | yes | 446: the service's functions the steps call, by key, each with whether the project can run it now. |
| `family` | `string \| null` | yes | 445: the sign-in family it signs in by (`parcel`); null for a service that does not sign in. |
| `account` | `"user" \| "project" \| null` | yes | 445: whose account it is used on — each person's own (`user`) or the project's (`project`); null for a service that does not sign in. |
| `app` | `"own" \| "kipory" \| null` | yes | 445: the sign-in app the project declared for it; null: the family's default, or no sign-in. |
| `declared` | `boolean` | yes | 445: whether the project declared the mode (`requires.services`); false: the service's default. |
| `usedBy` | `object[]` | yes | The steps that call its functions. |

Each item of `emailAddresses`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `sender` | `string` | yes | The sender name a step's `sender` setting uses (`project.mail.senders`). |
| `address` | `string \| null` | yes | The address the project's senders bind it to — or null when no sender of that name is set. |
| `present` | `boolean \| null` | yes | Whether the project may send as that address (this project or an organization above it owns it and has it switched on); null when that could not be read. |
| `usedBy` | `object[]` | yes | The steps that send as it. |

### `GET /v1/projects/{nodeId}/ui`

The project's web UI as its host serves it, for anyone with view access to the project: the pages for its users (written, or derived from its endpoints) and the team's pages at /admin (written, or derived from its tables and team endpoints), broken pages marked `{path, broken: true}`, each half with its menu; the look both halves wear; and the method, path and audience of every endpoint the pages name. `state: off` when the project has no web UI. Read-only: to change the pages, plan a document with a `ui` section (`GET /v1/projects/{nodeId}/document?section=ui` reads it as written). What visitors themselves read is `GET /v1/_ui` on the project's own host.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `state` | `"on" \| "off"` | yes | off: the project has no web UI (no `ui` section). |
| `look` | `object \| null` | yes | The name, menu side and theme both halves wear; null when the UI is off. Kept when the users' pages are off. |
| `users` | `object \| null` | yes | The pages for the project's users as served, written or derived; null when the UI or its users' half is off. |
| `admin` | `object \| null` | yes | The team's pages at /admin as served, written or derived; null when the UI or its management half is off. |
| `endpoints` | `object` | yes | Every endpoint either half names, by key: in its pages or in the section's shared reads. |
| `automatic` | `object` | yes | The automatic pages by key, with what `ui.automatic` can set on each. One that a written page stands in for is here too. Empty for a half that is off. |
| `written` | `object` | yes | The keys of the written pages that are served. |
