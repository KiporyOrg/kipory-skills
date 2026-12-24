<!-- generated: kipory-skills references · source: the deployment's capability packs (`GET /v1/capability-packs`) · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Capability pack — Tables & types

> **Source of truth for facts:** endpoint paths & request shapes → live `GET /v1/openapi.json`.
> The reserved field set is listed below. This pack carries judgment.

## What they are

- A **type** is a named set of fields in the project's registry — reusable, referenced by flows,
  their steps and tables.
- A **table** is a named kind of stored record. It does **not** inline its fields; it
  _references_ a type for its data, and optionally binds a flow whose outputs become
  the table's derived fields.

Both are addressed by their `key`. A table's key is a **table name** — letters and digits,
starting with a letter — and it is the value its records carry as `table`; it is renameable
at any time, and its records move with it (below). A type's key is an address key (below) and
renameable at any time.

They are separate resources on purpose: types are authored once and reused, while a table
is a thin descriptor pointing at one.

**One type refers to another by id.** Inside a type's schema (its `definition` on the row API; in a
project document the type row IS the schema), the reference is JSON Schema's
`$ref` in one form only: `{ "$ref": "#/$defs/<dataTypeId>" }` — the referenced type's **id**, on the
row API and inside a project document alike. A key there is refused
`SCHEMA_DEFINITION_INVALID_JSON_SCHEMA`. A new type has no id until it is written, so two new
types where one refers to the other are two writes: the referenced type first.

## When you need which

- **A reusable set of fields** — a payload schema, a model's output schema, a nested object used in
  several places — is a **type**, referenced from flows and steps.
- **A kind of record people create and the system processes** is a **table**, referencing a
  type for its data and optionally a flow that processes it.
- **Derived fields are not authored.** They are the bound flow's outputs as they are now. To
  change a table's derived fields you edit the flow, never the table.

## The sequence

```
POST /v1/types       author an operator type
POST /v1/tables         create the table, referencing the type — and say what its fields are FOR (`uses`)
PATCH /v1/tables/{id}   bind a flowId to make it flow-backed; replace `uses` whole

# Not part of the sequence — the builtin and library types are synthesized on
# read and have no rows, so nothing seeds them. This route re-materializes the
# infrastructure-tier Flow-Provider entries only, and is idempotent:
POST /v1/types/seed
```

A flow may type a slot by a seeded type (`kipory.UserInfo`, `kipory.ProjectInfo`), so a seed that rewrites one
changes what the callers of the endpoints, tools and tables bound to that flow meet. The seed is judged
like any design write: its answer is the registry read plus `contractChanges`, and a change that
breaks callers is refused, writing nothing — 403 `CONTRACT_BREAK_FORBIDDEN` below ADMIN, 409
`CONTRACT_BREAK_NOT_ACCEPTED` for an admin until the body's `acceptBreaks` names each broken
endpoint, tool or table (`acceptBreaks.tools` for a flow offered to AI apps), and each written page
of the project's `ui` section it leaves broken (`acceptBreaks.pages`, a row of kind `page`; the answer lists `brokenPages` on a project that
writes pages).

### A table and its type together

A table always points at a type, and a type is nobody's: any table, event
payload, relation, config namespace, profile or flow input or output may use it. To make a type and
a table of that type in one step, state both in a
project document (capability pack `project-document` — `GET /v1/capability-packs/project-document`) — the type under `types` (the row is its JSON Schema:
`Note: { type: object, properties: {…} }`; its one note is the row's `description`, up to 4,000
characters, the text an endpoint's published schema and a model's output schema show), the table
under `tables` with `type` naming the type's key. To edit a table's type together with the table (its `uses`,
its flow), send `definition` on `PATCH /v1/tables/{id}`, or state the type and the table in
one document. Either way every other row that uses the type is judged by the edit, as on
`PATCH /v1/types/{id}`. A registry PATCH that lands answers the row and its `touched`
list — every event type and table whose version moved with it — as the table and
flow PATCHes do.

A type has one description. Write it as the schema's `description` in a document, or as
`description` on `/v1/types`; the platform keeps it beside the schema, never inside the stored
definition, so editing it changes no definition and re-checks no endpoint contract. A new or
changed description is at most 4,000 characters; a longer one saved earlier stays readable and
exports unchanged, and only a change to it has to fit. Every endpoint schema and every model
output schema that uses the type shows it.

A table also holds its named reads: `queries` (a read declared once — clauses, params, order,
paging — and read by a `record.query` step with `query:`) and
`selections` (which fields and linked records a row carries, named by a query's `select`). In a
document they sit under the table, `tables.<key>.queries` and `tables.<key>.selections`, with no
`table:` inside; another table's is named `<table>.<key>`. Row by row they are
`/v1/tables/{id}/queries` and `/v1/tables/{id}/selections`. Deleting the table deletes them, and is
refused while another table's query or selection, a step or an endpoint still names one. See
the project document (capability pack `project-document` — `GET /v1/capability-packs/project-document`).

Both are scoped by `project`. Reads take useful expansions: the synthesised derived output fields,
the table's records by the shape they hold (`expand=shape`, on `GET /v1/tables/{id}` only), and the type-reference graph.

## The model to hold

1. **The data's type lives on the registry and is referenced softly.** A table points at an
   operator-authored object type. What you see on the table's wire shape is a **read-only
   projection** of that type — there is no inline definition to edit. Every table is the
   project's own: any table may be renamed or deleted, by the same rules.
2. **Flow-backedness is just a bound flow.** There is no separate flag and no named output type.
   The flow's outputs, as they are now, are the table's flat derived (processed) fields. Edit
   the flow's outputs, or a type they use, and the table's fields move in that write. The table
   keeps no copy of the flow to save again, and no record fails because the flow changed.
3. **A record says which shape it holds.** `GET /v1/tables/{id}?expand=shape` answers
   `shape: { identifier, records: { current, older, unstamped } }`. The identifier names the
   processed fields as they are now: each field, its type and whether it is required. A label
   edit or a change to the flow's steps leaves it. The three counts are exact and sum to the
   table's processed records: stored under this shape, under an older one, or with no stamp
   (processed before records carried one, put back by an undo to such values, or patched by a
   flow's `record.update` while not on the current shape). Each record answers its own `shapeStamp`. A record counted under `older` and
   one counted under `unstamped` both stay readable. ⚠️ A table read takes no `expand=drift`: it is a 422.
4. **A table declares no source families.** Files attach to any record, a flow commits terms to
   any record, and `record.read` / `record.query` honour their vocabularies and files include-flags
   for every table. Ask the flow binding what a table derives; ask the record what it holds.

## Which types may be a table's type — ask the server, do not guess

A table's type must be an **operator** type, an object, that
**compiles** against the project registry, whose top-level field names are
letter-led alphanumeric and collide with no reserved system field. Five gates,
and the last three are the ones that surprise people: a type with a field
called `id` or `createdAt` is refused, and so is one whose name carries an
underscore.

Every type read therefore carries **`tableEligible`** — the
server's verdict, from the same gates the save runs. There is a sibling flag,
`profileEligible`, answering the same kind of question for the end-user profile.
When it is false, **`profileRefusal`** says why: `NOT_AN_OBJECT`, `DOES_NOT_COMPILE`, or
`DEFAULTS_DO_NOT_FIT` with `fields` naming each top-level field a new member's profile
would fail on (required with no default, or a default that does not fit; a failure inside
an object field names that field). It is null when
the type is eligible, and on tiers you did not author.

A third, **`vocabularyExtractable`**, answers a question the save never asks: would a
`$vocabulary` marker on one of this type's fields be READ? Only where a
`text.generate` step answers with exactly this type (its `with.outputSchema`) does a marker become
that step's vocabulary extraction. Anywhere else — including a step answering with a
_list_ of the type — a marker saves cleanly and extracts nothing, because the
save checks the marker's name, uniqueness, vocabulary, placement (top level only)
and field type (a string or a list of strings), never whether anything reads
it.

⚠️ **Do not re-derive any of them.** Being an object is not the gate. Choose
among the types the flag admits and the save cannot refuse the choice.

## What a keyword on a field does — ask the server, do not guess

A keyword in a stored definition is not a constraint just because it is there.
Validation reads a fragment's `$ref`, `const`, `allOf`, `enum`, `oneOf` or
`anyOf` **before** its `type`, and whichever it reads first decides the value —
so `{"type": "string", "enum": ["ab"], "minLength": 5}` accepts `"ab"`: the
`minLength` is never compiled. Reading `type` alone gets that wrong, and a tool
that did so told operators a length bound held when it did not.

`GET /v1/types?expand=keywords` adds **`keywordVerdicts`** to every
type: one row per keyword per fragment, keyed by `pointer` (the fragment's
place in the definition), with `enforcement` — `enforced`, `ignored`, or
`conditional` when validation ignores it but something else reads it (a config
namespace serving a top-level `default`, the end-user profile seeding one, vocabulary
extraction, relation declarations) — and a `reason` naming which. The verdict is
about the document as stored: after an edit, read it again. The keywords that
are the definition's structure carry no row — `type` and `$ref`, the object's
`properties` with its `required` list and `additionalProperties`, a list's
`items`, and `x-field-order` — nor do the two labels, and a `$ref` target's
keywords are that type's own rows. Absent means not asked; an API older than the
`keywords` expand refuses the whole read with a 422.

### Ask about a definition you have not saved: the write's `validateOnly`

The read judges the document as stored. To know what an EDIT would do before you
save it, send the PATCH itself with `validateOnly: true` —
`PATCH /v1/types/{id}` with the whole draft `definition` and `version`.
Its verdict carries **`derived.keywordVerdicts`** in the read's shape, computed by
the same function with the same bindings: whether a `default` is read depends on
what binds the type now (a config namespace, the end-user profile), and those
come from the stored type the path names, never from the body. Send the stored
document and you get exactly the read's rows. Nothing is written — the edit is
rehearsed and rolled back — and the verdicts ride a refused draft too, which is
how you see the unread keyword the save would refuse before you send it. It needs
EDITOR on the type, like the PATCH, and a retired project refuses it like any
other write.

For a type you have **not created yet**, send the create body to
`POST /v1/types` with `validateOnly: true`: the same
`derived.keywordVerdicts`, for a type nothing binds — which is what a new type is
until something does — beside the create's own verdict. It needs EDITOR on the
project node. A table's type can also be asked through the table:
`PATCH /v1/tables/{id}` with `definition` and `validateOnly: true` answers
the same `derived.keywordVerdicts`.

⭐ **`ok` also answers what the write would leave broken.** The table PATCH's `validateOnly`
rehearses the write and lists what it would leave behind in `leavesBehind`. `ok` is `false` when
one of those findings is an error the write introduces, the same verdict a document plan of the
change gives, so read `ok` and then `leavesBehind` before you send the write. A finding about one
step of a flow carries its `outlinePath` (`perMember › saveRow`), the place in that flow's outline.

## Removing a field something uses

Dropping a field from a type (`PATCH /v1/types/{id}`) or from a table's shape
(`PATCH /v1/tables/{id}`) asks two things first and answers once. Every step it would break comes
back in one 422 `VALIDATION_FAILED`, one finding per step on `details.diagnostics`:
`TABLE_FIELD_STILL_READ` for a step that reads the field (an expression, condition or argument the
platform places on the record's type; the message names the path it reads), and `REMOVED_STILL_USED`
for one whose configuration uses it (a sort, filter, write or a processing flow's input, with its
outline path). A field only named inside an expression the platform cannot place lets the write
through with a `REMOVED_MAY_BE_USED` entry in `warnings`. `validateOnly` answers the same verdict.
Fix every named step first, or make the removal and their changes in one project document.
`GET /v1/projects/{nodeId}/references?of=field:<table>.<field>` lists every user before you start.

## Writing records from outside a flow

Records are written by flows; an operator or an importer writes them over HTTP at one prefix,
`/v1/records` (the project named by `project`):

- `POST /v1/records` — one record. When another record of the table already holds the natural key
  the payload carries, the default refuses 409 `RECORD_NATURAL_KEY_TAKEN`;
  `onKeyTaken: "update"` replaces that record's `data` instead (an **upsert**, `outcome: "updated"`,
  same id, re-indexed, flow not re-run). A table with no natural key refuses the upsert 422.
  From a flow, a create refused this way whose run first looked the key up (a `record.query`
  or `record.count` that found nothing) and lost a race to another run is run again, and that run
  finds the record; one that made no lookup answers a final 409, so look the key up first (the
  re-run repeats the flow's steps before the save).
  A flow's `record.create` takes `onKeyTaken: "refuse"` or `"skip"` only; `"update"` is this
  route's.
  A key that belonged to a record since merged away lands on the record it was merged into: the
  create is refused as taken by that survivor, and the upsert updates the survivor and keeps the
  survivor's own key.
- `PATCH /v1/records/{id}` — one correction: `version` (the lock every list row and detail
  carries) and either `data` (the whole document; keys left out are removed) or `merge` (only the
  keys that change; `null` removes one). The result is judged by the table's type either way.
- `POST /v1/records/bulk` — up to 500 of either kind in **one change set**: every item is judged by
  its single twin's rules first, and if any is refused nothing is written and the 422 names each
  item (`details.issues[].path` = `items.<n>`). `validateOnly: true` answers the verdict and writes
  nothing.

A run's writes to records are saved as one change set too. A save that runs past its time budget
(10 ms per change, between 1 and 2 minutes) is refused whole with the cause `timed-out` and its
`budgetMs`: nothing is written, it is the platform's fault, and the run is not started again —
the same changes would take as long, so a flow that stages thousands of changes per run should
stage fewer.

⭐ **Adding a required field to a table that already holds records is four calls**, not two per
record: widen the type (the field optional), read the ids and versions (`GET /v1/records`, one
page of up to 100), set the field on all of them (`POST /v1/records/bulk`, one `merge` item per
record), then make it required. An import is one bulk of creates with `onKeyTaken: "update"`.

## Owner scope — whose records are these?

Declared on the table as `owner` — `user` or `project`, spelled as a record's own
`owner` — and every generic reader, writer and processor branches on it. The stored
spelling (`USER`, `PROJECT`) is refused on the wire.

- **User-scoped** (person-owned): records belong to one person. A person's run reads and
  writes only that person's records (and what is shared with them), so a flow writes no owner
  field and no owner check. A run that acts for nobody — a schedule, a trigger, a public
  endpoint — reads and changes every person's records; each row names its person as `ownerId`,
  and a query clause on `ownerId` narrows to one person. A create names its person: the run's
  user, or `userId`.
- **Project-scoped**: the table is the project's **shared pool** — ingested once, read by everyone.
  Rows carry no user, creation needs no user (so a schedule can write), and the idempotent id
  substitutes the project for the user, so repeated ingests of one payload converge on **one**
  record rather than one per subscriber.

**Scope freezes once records exist** (`TABLE_PINNED_BY_RECORDS`). Decide it before you
write anything, because unwinding it means deleting the data.

**Sharing is not a third scope.** A user-scoped table with `sharing: true` keeps every record its
owner's and lets each one be shared with another person or a team record, to read, write,
delete or manage (`record.grant`, `record.revoke`, `record.shares`; a team is a record a person
joins with a `member` grant and a member level, one level deep). Every read of the table as a
person then answers their own records and those shared with them or a team of theirs, each with
its `access` and `ownerId`, and a share too low for an act answers 403. The table may not declare a
field named `access`, `ownerId` or `sharedAt` (`TABLE_FIELD_RESERVED_BY_SHARING`). <!-- field-ok: ownerId — a member of a record row read through a share, not a wire field --> <!-- field-ok: sharedAt — a member of a record row read through a share, not a wire field --> Unlike the scope it can be turned on with records in place,
and off again (the grants go inert). A project table refuses it
(`TABLE_SHARING_NEEDS_PERSON_OWNER`), and so does a `project`-scope query over a sharing table.

⛔ **`owner` is therefore REQUIRED on `POST /v1/tables`.** A body without it is refused:
a default would make this permanent decision on your behalf, and you could not undo it after the
first write.

⚠️ **`PATCH` keeps it optional, and that is not an inconsistency.** There, omitting a key means
_keep the current value_, which is a real answer. On a create there is nothing to keep, so silence
is not an answer at all.

⚠️ What a pool table cannot use in this version is what needs a signed-in user: `vocabulary.aggregate` never
counts pool records, and `userInfo` is absent. A pool record is torn down by
`POST /v1/records/{id}/reprocess`, or by `record.enqueue-process` with `replay: clean` — both
strip the record's terms before the run, and replace its processed fields and generated files
only when the run succeeds. What does work on a pool table:

- **File-producing functions** (`pdf.screenshot`, `image.resize`, `url.fetch-as-file`) run in a
  pool table's processing flow; the files they produce are project files.
- **File attachment.** A pool record takes the project's own files, and a file uploaded through
  `POST /v1/files/upload-url` with `project` (the form an API key uses) is a project file. In a
  flow, `record.create`'s `fileIds` attaches it and checks each file against the record's
  owner. By hand, `POST /v1/files/{id}/attach` hangs a confirmed file on an existing record.
  `POST /v1/records` itself has no file field.

A pool processing run carries no user at all, so `userInfo` is absent from it. `userInfo` is an
optional value: a required read of it is a save warning (`STEP_INPUT_MAY_BE_ABSENT`; at run the step fails `STEP_INPUT_ABSENT`) — guard it
with an `if` testing `{ "has": "userInfo" }`, or read it with `optional` or `default` — and a per-user
read reaches every person's records. Read configuration through the project attribute instead.
Billing lands on the project's payer.

## One statement of what each field is for: `uses`

A table carries ONE storage declaration, `uses`, and everything the platform stores about
its fields is derived from it. It is grouped by use — under each use, the fields that are **for** it:

- `filter` — indexed columns; each field can be filtered on, in the record store and the vector
  index alike (the derived `queryable` list). A `processed` field takes one too:
  its column holds the record's stored flow output — what the last finished run wrote, or a flow's
  later `record.update` of it, with a field a rerun leaves out kept — so a value the flow computes
  can be filtered, ordered and counted on with no copy into the submitted data. A submitted and a
  processed field of one name cannot both be filters, and a flow change that drops or retypes a
  filtered output is refused until the filter goes.
- `search` — the search index; each field's text is indexed and a `search` clause can rank on
  it by naming the field (the derived `searchable` document).
- `stream` — the stream store; `{ <field>: { at, filters?, retainDays? } }`, the field is
  a list of timed events that grows without bound, appended never assigned — see "A list that grows
  without bound" below.
- `key` — the natural-key index; the one field that identifies the record (the derived `naturalKey`).

There is no `link` use: a field that holds a record id is stated once, on the relation
(`from: <table>.<field>`, with `onTargetDelete`, `unresolved` and `element` there), and the table's
link (the derived `relations` document) follows from it — see Relations & links (capability pack `relations-and-links` — `GET /v1/capability-packs/relations-and-links`).
There is no `file` use either: a field whose type is File is what uploads, storage and processing go by.
A statement naming one fails request validation (`422 VALIDATION_FAILED`), not a
`TABLE_USES_INVALID` issue.

`search` is either a list of fields or an object carrying them with the table's search settings:
`{ fields, profile?, title?, indexWhen?, isolationGroup? }` — `profile` is the key of the search profile to
index with (left out, the project's default; see Search profiles (capability pack `search-profiles` — `GET /v1/capability-packs/search-profiles`)). The profile
says what is indexed, the model and how records split; a table has no splitting of its own. `title`
names a text field put before each piece indexed for meaning, or `null` for none (see "A title on each
piece" below). A search
naming a profile the project lacks is reported `SEARCHABLE_PROFILE_UNKNOWN` in the table's
diagnostics. `indexWhen` names one true/false field, and only a record whose field is exactly `true`
is indexed (there is no condition form), and a record without the field is left out. Beside the
fields: `join` (this table IS a link — `{ relationKey, from, to }`, the relation by its key), and
`vocabularies` (the ordered vocabulary keys the table surfaces — a vocabulary is not a field, so it
is not a use of one; see "Which vocabularies a table surfaces").

```yaml
uses:
  key: externalId
  filter: [externalId, publishedAt, sourceId]
  search: { fields: [body], profile: default }
  vocabularies: [topic, language]
```

A field is named bare when it is the record's submitted data. A field from the other half of the
table's contract is `{ field, family }`: `processed` — an output of the processing flow bound to the
table, the way a searchable `body` extracted from an uploaded file is named (`{ field: body, family:
processed }`, where `body` is that flow's output) — or `computed`, a field of the table's
`computed`. The grammar also has `system` (platform-maintained fields); a reference the table cannot
supply is refused at save, never left to produce nothing. `search` and `filter` take any family;
`key` takes submitted data only.

⛔ **`searchable` as well as `queryable` and `relations` are READ-ONLY on the wire.** They are derived from
`uses` and the relations, and reported beside it; a create or patch body naming any of them is a `422`
from the strict schema, and there is no merge form of anything — `uses` is **sent whole**. The order
of `filter` means nothing: a filter field keeps its storage slot, so reordering it is no change.
The order of `search` decides the table's default search field (the first), and `vocabularies` is
surfaced in its listed order. A patch that omits `uses` keeps the stored statement.

⭐ **The read tells you where each use landed: `GET /v1/tables/{id}?expand=uses`.**
`usesRouting` carries `supported` — the use kinds THIS deployment has a reader for — then per field,
per use, the store it routed to and what it got there (the slot column for a `filter` use; for a
`search` use, whether the field is `indexed` and its `splitting`; the producer key for `link`), and the surfaced vocabularies with their
positions. Offer exactly the kinds `supported` lists — every word in the vocabulary has a reader
today, so the list is the deployment's statement, not a promise.

**A refusal derives nothing.** Every issue comes back at once as `422 TABLE_USES_INVALID`, and
`details.issues[]` carries per issue a `code` to branch on, the `path` into your statement, the
`field` and `use` it is about, and a `remedy` — what to do instead, never empty. Branch on the code:
`USES_FIELD_UNKNOWN` (no such contract field), `USES_ILLEGAL_FOR_SHAPE` (that kind of field cannot be used
that way — an object cannot be filtered, a number or a file cannot be a key), `USES_TWO_KEYS`,
`USES_KEY_NOT_SUBMITTED` (a `key` on a field that is not submitted data, such as a flow output),
`USES_SEARCH_NO_TEXT`, `USES_SEARCH_SETTINGS` (a `search` use with no `search` settings, or the
reverse), `USES_SEARCH_FIELDS_OVER_LIMIT` (more fields marked `search` than the profile's
`searchFieldsPerTable`; the issue carries `limit` and `marked`), `USES_VOCABULARY_UNKNOWN`, `USES_VOCABULARY_SHADOWS_FIELD` (a surfaced vocabulary's key is
also a field name of the table), `USES_RELATION_UNKNOWN`, `USES_MARKER_DISAGREES` (the type already
marks the field as a reference to a different table), and for `element.filters` on a relation's `from`:
`LINK_FILTER_NOT_FILTERABLE`, `LINK_FILTER_BUDGET_EXCEEDED`, `LINK_FILTER_TYPE_CONFLICT` (below).
Nothing is written on a refusal — not the statement, not a projection, not a marker.

## Making a table searchable

Listing a text field under `uses.search` — with a search profile (capability pack `search-profiles` — `GET /v1/capability-packs/search-profiles`) named in
`uses.search.profile`, or none for the project's default — is the **only** way a table is indexed for
search. A `search` entry is the field and nothing else: it takes no `role`, and sending one is
refused as an unknown member. Each field listed under `search` is indexed on its own, for meaning,
keywords or both as the profile says, and a `search` clause reads one of them, named in `field`. A
clause that names no `field` reads the table's default search field — the first field marked
`search` when the table was first saved, kept until that field is unmarked — which the table read
shows as `searchable.defaultField`. Name `field` on any table with more than one `search` field. A
table may mark as many as its profile's `searchFieldsPerTable`; one more is refused
`USES_SEARCH_FIELDS_OVER_LIMIT`. A clause names a field by name alone, so two `search` fields that
share a name across families are refused `USES_SEARCH_FIELD_NAME_SHARED`.

A field keeps its place in the index across saves that leave it marked, so a search that names it
keeps ranking on it. That does not make the change free: marking or unmarking ANY `search` field
changes the table's index declaration, and every record of the table is indexed again — all its
`search` fields, not only the one you changed — and billed. Send the save with `validateOnly: true`
first: `derived.effects.reembed: true` says the save would do it, and
`derived.effects.reembedRecords` how many records it embeds again.

**A title on each piece.** A long text is cut into pieces, and a piece found alone can lose what it
is about. `uses.search.title` names a text field of the table's own data whose value is put before
every piece when it is indexed for meaning — never into keywords, and never into the `passage` a
search returns. Left out on a later save, the stored title stays; on the save that first makes the
table's search, it defaults to the field named `title`, else `name`, when that is text and not the
only searched field. `null` says none. The title counts inside the profile's longest piece. Setting,
changing or removing it indexes again, in place and billed, only the records whose title is not
empty (`reembedRecords` counts them). A field that cannot be a title is refused
`TABLE_SEARCH_TITLE_INVALID` (a `422 VALIDATION_FAILED` whose issue is on `uses.search.title`). The
read shows `title` only when one is set. A project document reads it the same way: a table's search that leaves `title` out keeps the stored one, `title: null` removes it, and a table the document creates gets the default. No piece is longer than the model reads, title included:
a record split into more than 200 pieces is searched in its first 200, and
`?expand=searchIndex` counts those records as `searchIndex.searchedInPart`. A record read, and each
record a records query answers, names the fields that were cut as `indexCutFields`: empty when none
was, and on a record last indexed before the field existed. To see how records would
split before saving, use the search profile's split preview (Search profiles (capability pack `search-profiles` — `GET /v1/capability-packs/search-profiles`)).

The `searchable` document you read back is derived from that: the profile, how records split (the
profile's `splitting`), and which fields travel with each entry (every `filter` field, and only
those). `?expand=uses` says per `search` field whether it is `indexed` and its `splitting`. Neither
names where a field is stored.

Nothing physical happens when you save. The index is **derived** from the project, the profile and
its generation, the owner scope and the isolation group, then built in the background. Nobody names
it.

Three consequences that catch people out, and only the last two are _silent_:

- ⚠️ **A field must carry `filter` to be filtered on** — see below. Only those get an index.
  ⭐ This one is **loud**: a `field` clause of a query naming a field with no `filter` use is
  refused `QUERY_CLAUSE_UNROUTED`, at the flow's save and on the route — so read the refusal as
  the platform naming the fix rather than as a broken search. A clause names the field by its own
  name (`title`), never a stored key. (The records list answers a condition beside a search the same
  way: the **record store** narrows first, and the ranking runs over what it kept.)
- ⚠️ **Whose records a search reads is the run's.** A query over a user-scoped table reads as the
  run's signed-in person (or the person a step's `userId` names); a pool table reads the project's
  records. A run with no end user behind it — a schedule, a trigger, a public endpoint, a preview
  from an API key — reads every person's records; a clause on `ownerId` narrows to one.
- **Turning searchable off does not delete the points immediately.** A background pass notices and
  removes them later.

⚠️ **Moving the derived searchable declaration indexes every existing record again, and embedding
costs credits.** Marking or unmarking a field `search` makes every stored record's index entries
stale, and the background reconcile re-runs each record. Moving the table to another profile, or
changing the profile's `splitting`, builds a new index beside the one searches use: the save is
instant, searches stay on the old index until the switch (by itself once ready, unless the save asks
`indexSwitch: "by-hand"`), and the spend arrives record by
record (see the search profiles pack, "A change that needs a new index builds one"). Four changes that look adjacent spend nothing on embedding: **adding keywords** to the
profile (the records are written again, no record is embedded, and the writes are charged as vector
writes: the profile's dry run says `piecesWritten` and `writeCredits`); adding or removing a `filter` (each
stored record's payload is rewritten in place — see "Making fields filterable"); dropping the last
`search` use (the entries are deleted); and re-pointing the bound flow or the referenced type, which
diverges nothing at the save — those records are indexed again later, each as it is next
reprocessed. The trigger is the **diff of the derived document**, not the edit: re-sending the same
`uses` derives the same document and enqueues nothing.

**A table save that starts a new index says so.** A move to another profile, or a new `title`, on a
table holding records: the `validateOnly` answer carries `estimate` (records, credits — `null` when
the model has no price, never free —, the second index's size, `storage.creditsPerDay` and
`storage.writeCredits` (writing its pieces, beside the embedding), and
`sentences` when the profile splits by meaning: the long records whose sentences are read, already
in `credits`, with `exact: false`), and the save answers the same in `build: { id, state, estimate }`.
Compare and switch with that `id` on `/v1/search-index-builds/{id}`. While it is written,
`expand=searchIndex` answers `building: { build, profileKey, state, done, of, failed, switchWhenReady,
held, stoppedReason }` — `switchWhenReady: false` means a person switches; a non-null `held` says why
a switch by itself waits for a person; a non-null `stoppedReason` says why writing paused (it
resumes when the reason is gone).

**The cost is estimable before you save, from measurements:
`GET /v1/tables/{id}?expand=searchProfile`** carries the profile's embedding model, its current rate
in `creditsPerMillionTokens`, and `avgTokensPerRecord` — averaged over the project's recent embedding
calls narrowed to this table's records (`measuredCalls` says how many the average stands on).
Multiply by your record count for the estimate — an upper bound: a price rule carrying an
included-units allowance makes each call's first tokens free, and the estimate does not model that. A
table never embedded has nulls, which means "not yet measured", never free. **How much is indexed:
`expand=searchIndex`.** **And the drain is countable while it runs: `expand=vectorProgress`** answers
`{examined, remaining, scanCapped}` by the reconcile sweep's own divergence classifier —
`remaining: 0` off an uncapped scan means converged. `scanCapped: true` means the table is too large
to count in one pass: the figures describe a prefix, and the sweep keeps draining on its own — it
continues from where the capped pass stopped, lap after lap, until a lap finds nothing left, or hands
what remains to the nightly sweep when laps stop shrinking (a provider outage looks like that) — so
read a capped answer as "still working", never as a fraction and never as done. A `remaining` frozen
across polls during an outage is the hand-off, not a stall in your data. These expansions are
**item-route only**: the list route refuses them, because a page of tables multiplied by a row scan
each is a cost nobody asked for. Poll during a re-index rather than attaching them to routine reads.

**A `search` use needs text, and the platform says so before it derives anything.** `search` on a
number, a date, a boolean, a file, an object or a list of objects is refused `USES_SEARCH_NO_TEXT`
with a remedy: have the table's processing flow write the text into a text field (for a file,
extract its text), and search that field. The refusal is the point: such a field would render every
record to an empty string, skip each one as having no content, and leave the table looking
searchable while indexing nothing at all.

The refusal is about the field's **declaration**: a record that happens to be empty is reported per
record, which is a fact about data rather than about the declaration.

**A `search` field is one field.** There is no way to compose several fields into one indexed
text. To search text built from more than one field, have the table's processing flow write the
combined text into a field of its own, and mark that field `search`.

The contract read carries the same answer per field, so you can ask before declaring. It is a
**separate** question from whether a
field can be filtered — the two overlap and are not the same, and a field can be unfilterable and
perfectly embeddable.

### There is no partial edit: `uses` is one statement, sent whole

What you send is the whole `uses` statement, and the three derived documents are computed from it
in the same transaction. There is no merge form and nothing to drop by accident: splitting lives on
the search profile, and a field's every purpose is stated in one place. Read `uses`, change it, send it back with the `version` you read.

## Making fields filterable

The `filter` use marks a field records of this table may be **filtered** on; the derived `queryable`
list is those fields; their order means nothing. It is independent of `search`, and that is the
point: filtering has nothing to do with search profiles, so **a table with no vectors at all can still
mark fields `filter`.**

One list serves both stores. A field you list here is filterable when you query records directly
and when you search by similarity — it is filterable in both, or in neither, so a filter means the
same thing wherever it runs.

Things to know before you declare one:

- **The number of fields is capped, per kind.** Each queryable field takes a fixed storage slot
  shared by every table, so declaring one is a save rather than a schema change. You get
  thirty-two text fields, eight numbers, eight dates and four booleans — a budget wide enough that
  it is no longer the thing you design around. A read names each field's slot as `column` and its
  kind as `family` (`text`, `number`, `datetime`, `bool`; null until the save resolves a column),
  so count a table's usage by `family` rather than by parsing column names.
- ⚠️ **Saving the list queues a rewrite of every existing record of the table.** The save itself
  returns immediately; a durable background restamp then rewrites each record's filter columns, so
  the filter you just turned on answers correctly for records that already existed, instead of only
  for ones written afterwards. Until it completes, filters answer from the **previous** declaration
  — a coherent window, never a mix of old and new columns — and a crash cannot lose the obligation:
  it is retried at startup and by any later save of the table. On a table of at most 10,000
  records, a step reading a field the change adds plans at once, and a run that reaches it before
  the restamp ends waits for it (usually about a second, at most 20 s, then refused as before; a restamp
  that failed is not waited for); past 10,000 records the step is
  refused until the restamp ends, which can take minutes.
- **On a searchable table, changing this list spends no credits — but it does rewrite every
  point.** A `filter` field travels on each stored vector, so adding or dropping one changes what
  every record's points carry: the background reconcile rewrites each record's payload in place,
  and nothing is re-embedded. Until a record's rewrite lands, a filter on the new field that is
  pushed into the vector store does not match that record — `expand=vectorProgress` counts the
  records still waiting, the same way it counts a re-embed. The only billed change on a searchable
  table is moving the searchable declaration itself (a searched field, the splitting, or the search profile); see "Making a
  table searchable".
- **The window is readable: `GET /v1/tables/{id}?expand=restamp`.** The section carries
  `pending` (the restamp has not converged yet), `startedAt` (when the pending run began, null
  before the runner starts), and `lastRows`/`lastMs` — the last **completed** restamp's own
  measurement: rows rewritten and wall-clock duration. That pair is the platform's measured
  restamp rate for this table; multiply your record count by it to estimate the next window rather
  than guessing. Both are null until a first restamp completes — treat that as "not yet measured",
  not as fast.
- ⚠️ **A date only behaves like a date if you say so.** A timestamp declared as a plain string is
  a _text_ field: it matches exactly and it does not compare. Give it the `date-time` format in
  its type and it becomes a date — which is what makes "before" and "after" mean what you
  expect, and what moves it out of your text budget. The `date` format (`"2026-05-01"`, a day with
  no time) is a date too: it filters by range, sorts, and is allowed as a `sortField`, compared as
  midnight UTC of that day. Use `date` for a day and `date-time` for a moment.
- **A text filter has a length line at 2,000 bytes.** Equals and any-of find a value of any
  length. Greater-than and less-than on text belong to `record.query`: they compare only values up
  to 2,000 bytes, and the clause's explanation counts the longer ones left out (`longTextSkipped`);
  `record.count` refuses a text range when saved (`RECORD_FILTER_TEXT_RANGE`). A plan
  that adds a filter on a text field with no length limit warns `TEXT_FILTER_LENGTH_UNBOUNDED`.
  Give a short field a `maxLength` of 500 or fewer (500 characters fit in 2,000 bytes in any
  script), a list of values, or a date or uuid format — for a field the table's flow fills, on the
  type its output field `ref`s; the table reads the new length in that write. Long text you want to find by its words
  belongs in a `search` use, not a filter.
- **Not every field can be filtered.** Objects, nested lists, untyped fields and fields that can
  hold more than one kind of value are refused when you save, with the reason. Project the value
  you actually want to filter on into its own field.
- **You do not choose the storage.** The platform assigns each `filter` field a slot when you save
  and records it on the derived declaration; a field keeps its slot across later saves.
  `expand=uses` shows the column. Send the field; leave
  the slot alone — reordering `filter` is no change and moves nothing.
- **Dropping `filter` from a field removes the filter, not the data.** Records keep their values,
  so putting it back costs nothing.
- **On a searchable table every `filter` field also travels on each point.** The derivation makes
  the payload and the filter list the same list, so a filter clause can be pushed into the vector
  store; there is no separate "stored but not indexed" payload field to declare.

Once a field is queryable, a listing step can filter on it two ways, and they compose:

- **A fixed filter** carries its own comparison — equals, before/after, at least, at most, or any
  of a list. This is where a **range** lives, and it is the only place one can: "published after
  March", "at least five views". Two fixed filters on one field bound it from both sides.
- **A filter from an earlier value** takes what a step written above it produced. Equals, or any-of when
  the value is a list. There is no range here, because a filter named by field has nowhere to put
  the comparison.

⚠️ **A field that does not carry `filter` is refused, not filtered slowly.** That is deliberate:
the alternative is a filter that quietly reads every record of the table on every request, forever,
which is exactly the cost the declaration exists to avoid. If a listing step rejects a field, mark
it `filter` — do not work around it.

A counting step takes the same filters and answers **how many** without reading the rows. That is
not a convenience over listing: a page is capped, so counting one is right only while the whole
matching set fits on it, and paging through everything to add it up reads the entire set to throw
it away. A count over a queryable field is served by that field's own index and never reads a
record at all.

A listing step can also **order** by a declared date field, which is the only way to sort by what
your data means by a date rather than by when the row arrived. Two things to know:

- **Only date fields in a listing step.** Its continuation token carries a date, so that is what
  its page can resume from. A timestamp stored as a plain string is a text field until its type
  declares the `date-time` or `date` format — declare it and sorting works. To order by a number, a
  true/false or a text field, ask a query (inline or one of the table's `queries`): its `order` takes any field with a `filter`
  use, and its cursor carries the value (see the order of the answer, below).
- ⚠️ **Records with no value for that field are left out of the page.** The field's index only
  covers records that have a value, and including the rest would mean sorting every record of the
  table on every request. Sorting by a date a record does not have has no answer anyway.

Listing and counting steps can also filter on **relationships** — keep only records carrying a
link of a given relation, optionally to one specific record. That is the one filter that reaches the
relationship graph rather than a record's own fields, and it answers questions no field filter can:
"which answers cite this item", "how many notes link to this project".

- **The relation is your configuration; the linked record is a runtime value.** Leaving the linked
  record unset is itself a useful filter — "carries any link of this relation".
- ⚠️ **If the linked record's value is missing at runtime, the whole filter is dropped** — it does
  NOT fall back to "any link of this relation". That would answer a neighbouring question with a
  wider result that still looks right.
- **A relation the project does not have matches nothing**, and the filter is dropped
  rather than widened, exactly as for a missing value above. A relation cannot be hidden: every
  relation the project has is readable.
- **There is no "does not link to".** A negative relationship filter would let a caller enumerate
  what a record is _not_ connected to.

⚠️ **A date window on a declared timestamp is not the same as the created window.** The created
window bounds when the record was _stored_; a queryable date field bounds whatever your data
means by it. A feed item ingested today can have been published last year.

### Filtering on the data a link carries

A relation produced by a list of objects can say, on its `from`, which of the element's OTHER
properties travel onto the link and can be filtered on there: `element.filters`.

```yaml
relations:
  cites:
    label: Cites
    description: The sources an answer cites.
    from:
      field: answer.citations
      element: { ref: source, filters: [quote, spanStart] }
    to: source
```

Each named property is carried on the link and stamped into an indexed link column. The relations
pack has the read side (`where` and `count` on a link walk). Before you declare:

- **Scalars only, and a list of scalars stamps its first element.** A string, number, integer,
  boolean or date-time property, or a list of one of those. A nested object, a list of objects, an
  untyped property, or the element's own reference (`ref` — the target, not data on the link) is
  refused `LINK_FILTER_NOT_FILTERABLE`.
- **The budget is the RELATION's, and it is small.** Eight text, two number, two date-time,
  two boolean columns per relation — shared by every table that filters on that relation, because a
  link row is one row whichever table produced it. Past it, `LINK_FILTER_BUDGET_EXCEEDED`, counted
  over every declaring table. This is deliberately narrower than the record budget: a link is a
  relationship with a few attributes, not a document. Model anything wider as its own table.
- **Two tables filtering on one relation must agree on each property's type.** A `quote` that is a
  string in one table and an object in another is `LINK_FILTER_TYPE_CONFLICT`, and the message names
  the other table. The map is the relation's — `linkFilters` on the relation read, `{ property →
column }`, read-only there; `GET /v1/tables/{id}?expand=uses` routes the use as
  `{ store: "link-store", relationKey, producerKey, filters: { quote: "eText0" } }`.
- **A property already on a column keeps it** when another table adds or drops a filter. A property
  no table names any more leaves the map. So one table's edit never moves another's columns.
- ⚠️ **Changing the filters restamps every live link of the relation, after the save returns.** As
  with `filter` above: the save records the obligation on the relation (`linkRestampPending`,
  `stampedLinkFilters`), a runner rewrites the rows in batches, and link reads resolve against the
  previous map until it converges. A filter you just declared is not queryable until then.

All three refusals arrive with a remedy each, on the write that states the relation.

### A list that grows without bound: `stream`

A field that is a list of objects each carrying a time — every action of a person, every reading of a
device — is a `stream`: its elements leave the record row and become rows of their own,
time-partitioned store, appended and never assigned, read only inside a time bound.

```yaml
uses:
  stream:
    actions: { at: at, filters: [action, target], retainDays: 90 }
```

- **`at` is the event's own time and is required.** It must be a datetime property of the element
  (`STREAM_AT_UNKNOWN` when it names nothing, `USES_STREAM_NO_TIME` when it is not a datetime). A late
  event lands under its `at`; the platform never substitutes arrival time.
- **`filters` become indexed columns on the event row**, under a budget of eight text, four number,
  four date-time and two boolean per stream FIELD (`STREAM_FILTER_BUDGET_EXCEEDED`); a nested object
  or a list of objects is `STREAM_FILTER_NOT_FILTERABLE`; a filter naming `at` is dropped, since the
  time is always indexed. `expand=uses` routes the use as `{ store: "stream-store", at, retainDays,
filters: { action: "sText0" } }`.
- **The field is no longer part of `data`.** `record.create` and `record.update` refuse a payload
  that names it — the step fails as invalid input saying the field is a stream. Events are written by
  the `record.append` step —
  one event or a list per run, idempotent on `(recordId, at, eventId)`; the default event id hashes
  the record, the time and the payload, so a retried run converges. An event without a parseable
  `at` fails the step (`STREAM_EVENT_NO_TIME`).
- **Every read is bounded in time.** `GET /v1/records/{id}/stream/{field}` lists one record's
  events newest first inside a window (a `from` instant, a `to` instant, either optional), with a
  repeatable `where=<prop>:<op>:<value>` on the declared
  filters (an undeclared property is 422 `STREAM_FILTER_UNDECLARED`), `latest=1`, and the platform's
  cursor walk: pass back `nextCursor` as `after` for older events, `prevCursor` as `before` for newer
  ones (never both). The response says what bounded it — the request, the stream's retention, or
  nothing on an unbounded stream — and never counts: a stream's total would be a scan of its whole
  history. A window reaching before `now − retainDays` is 422
  `STREAM_WINDOW_BEYOND_RETENTION`, not an incomplete answer.
- **`retainDays` is a promise about reads, kept by a daily job.** Events past retention are deleted
  in the background and whole months are dropped once empty; declare it when you ever ask for "the
  latest", or that question opens every month.
- ⚠️ **Declaring `stream` on a field that already holds an inline list, on a table with records, is
  a MIGRATION, not an edit.** The save returns at once and records the obligation on the table; a
  runner moves each record's list into rows in batches and removes the key from `data`; watch
  `GET /v1/tables/{id}?expand=migration` until `pending` is `null`. While it moves, the table
  is held still, each refused 409 `STREAM_MIGRATING`: appends to that field; ANY save of `uses` that
  would start another stream migration, on that field or another; `record.update` / `record.create`
  data naming the field, and an `record.update` replace during a promote (it would drop the lists
  not yet moved); and a stream read or query clause on a field still being promoted, since most
  records' events are not rows yet. A list element with no parseable time cannot become a row: it is
  dropped, and the `dropped` count on the migration's `pending` says how many so far. Removing the
  use folds the rows back the same way, and is refused 422 `STREAM_DEMOTE_TOO_LARGE` (naming the
  records and the cap of 1 000 events) while any record's stream is larger than an inline list
  should be. Changing `filters` on a populated stream restamps its rows the same way. One field
  moves at a time.

### One question across the stores: a query

Every use above routes a part of a record to a store that answers its own kind of question, and
none of those stores can answer another's. A **query** asks several of them at once and returns the
records that satisfy ALL of its clauses — a conjunction, never an OR — with two fields on every
answer that say how complete it is. One grammar, two places to state it: the `with` of a
`record.query` step inside a flow, and the body of `POST /v1/records/query` (with `project`) from
outside one. A body, not query-string parameters, because clauses nest. The records list
(`GET /v1/records?project=&table=`) speaks the same operator words in its `field=name:op:value`
conditions — `eq`, `gt`, `gte`, `lt`, `lte` — and, beside `mode=search`, takes `rerank=true|false`
(left out, the profile's default, which its answer's `searchable.defaultRerank` says). The examples here are request bodies, where every value
is fixed as written; in a step the table is `table`, a fixed text is `{ "literal": "…" }` and a bare
text is a path to a value (below).

```json
{
  "table": "person",
  "clauses": [
    { "kind": "term", "vocabulary": "language", "slug": "hebrew" },
    {
      "kind": "link",
      "relation": "friend-of",
      "where": [{ "property": "tag", "op": "eq", "value": "close" }],
      "count": { "op": ">=", "n": 2 },
      "peer": [
        { "kind": "field", "field": "city", "op": "eq", "value": "Haifa" }
      ]
    },
    {
      "kind": "stream",
      "field": "actions",
      "window": { "from": "2026-08-17T00:00:00Z" },
      "where": [{ "property": "action", "op": "eq", "value": "login" }]
    },
    { "kind": "field", "field": "age", "op": "gte", "value": 18 },
    { "kind": "search", "text": "loves hiking" }
  ],
  "limit": 20
}
```

Each kind of clause is answered by the store its use routed the field to, so each needs that use:

- **`field`** needs `filter` on the field. `eq`, `lt`, `lte`, `gt`, `gte` take one value; `in`
  takes a list of up to 1 000 (an OR inside the clause), and `not-in` the same list for the records
  holding none of its values. `not-in` keeps a record with no value in the field: an exclusion removes
  only what it names. `field: "id"` compares the record's own id, with `eq`, `in` or `not-in`, and
  needs no use. `not-in` is taken by the route's body, a named query's clauses and a `record.query` step's
  config alike. `contains` matches text anywhere in a text field, ignoring case, `%` and `_`
  literal; the text is at least 3 characters with a word in them (`"50%"` and `"a-b"` are found,
  signs alone like `"%%%"` are refused: the index has nothing to find them by, so the minimum is a
  search-speed limit). A flow's `contains` and a trigger filter's `slotContains` ignore case too. Dates travel as ISO strings.
- **`any`** is an OR of 2 to 8 `field`, `term`, `link` or `stream` clauses, one level deep: a record
  matching any one of them is in the answer. Each alternative needs what it would need alone, and
  counts toward the query's 16 clauses. It holds no `search` clause, no `any`, and no stream
  clause a record with no event satisfies. A table's named query takes no `any` (`QUERY_ANY_UNSUPPORTED`).
- **`term`** needs the vocabulary in `uses.vocabularies`. The `slug` may be an alias; it resolves
  one hop to its canonical term, as every term read does. It matches **active** terms only: a record
  filed under a candidate term is not found by a `term` clause, or by the list's `term=` condition,
  until the term is admitted (`PATCH /v1/terms/{id}`). Each answered row's term carries the term's
  `labels` and `attributes` when it has them.
- **`link`** needs the `relation` stated `from` the field that points (the table's link use is derived from it). `direction` is
  `outgoing` unless you say `incoming` or `either` (a symmetric link matches on either side
  whatever you ask). Asked `outgoing`, the link is on a field of the queried table. Asked `incoming`
  or `either`, a link on a field of a table that points AT the queried one routes it too: with
  `in-story` stated `from: post.storyId`, query `story` with `direction: "incoming"` — `story`
  declares no link and keeps no list of its posts. The default direction from `story` is refused
  `QUERY_CLAUSE_UNROUTED`, and the refusal says to ask `incoming`. `where` speaks the link's
  `element.filters`; `count` is a comparison on matching links (omitted: at least one);
  `peer` is a list of clauses on the record at the far end — ONE hop: `field`, `term`, and at most
  one `search` (below).
- **`stream`** needs `stream` on the field. `window` is `{ from, to }` on the event's own time —
  omitted, it is bounded by the stream's retention, and a `from` before the retention cutoff is 422
  `STREAM_WINDOW_BEYOND_RETENTION`; `where` speaks the stream's `filters`; `count` is `exists`
  (default), `none` (no matching event), or a comparison.
- **`search`** needs a `search` use somewhere on the table (or on the named `field`). It reads one
  field: the one named, or the table's default. `text` is the phrase, up to 8 000 characters.
  `findBy` is `meaning`, `keywords` or `both`; left out, the search profile's default at the time of
  the search (Search profiles (capability pack `search-profiles` — `GET /v1/capability-packs/search-profiles`) says when to use each). A way the profile does
  not index is refused `QUERY_FIND_BY_NOT_INDEXED`. The query's `limit` is how many come back. At
  most one `search` per query, counting one inside a `peer`. Two members change only the ORDER:
  `rerank: true` has a second model reorder the best 100 found (charged per search at the platform's
  price, none on the project's own key: Search profiles (capability pack `search-profiles` — `GET /v1/capability-packs/search-profiles`) says where to read it;
  left out, the profile's `search.rerank`), and `preferNewer: { field, halvesAfterDays }`
  moves newer records up by a date or date-time field, the push halving every `halvesAfterDays` (1 to 365) days of age. Scores and `minScore` stay the meaning scores. Refusals:
  `QUERY_RERANK_LIKE_RECORD` (rerank with `likeRecordId`), `QUERY_PREFER_NEWER_NEEDS_MEANING` (with
  `findBy` keywords or both), `QUERY_PREFER_NEWER_WITH_RERANK` (both at once),
  `QUERY_PREFER_NEWER_FIELD_NOT_DATE`. A `peer` search takes neither.

Up to sixteen clauses. **How it is answered:** the exact clauses run first, cheapest first, each
one narrowing the next; their intersection is then pushed into the search index and scored
EXACTLY when it holds at most 25 000 records, so a record satisfying every clause is never dropped
by the ranking. Above that the ranking runs first and the exact clauses narrow it — a bounded
answer, and the answer says so.

**Which fields each record carries.** A row carries every field of the table unless `fields`
names the ones you read: `"fields": ["title", "startsAt"]`. In a `record.query` step the names
are the table's fields, and `id`, `createdAt`, `updatedAt`, `status` and `processing` always come back; a name
the table does not have is refused when the flow is saved. In the body of
`POST /v1/records/query` the names are the row's columns (the fields with a `filter` use), and a
name that is not one is 422 `RECORD_PROJECTION_UNKNOWN_FIELD`. The list changes nothing else:
the same records, order, cursor, `scores` and passages. Name the fields whenever the table has
long ones — a step's value has one size limit, and a page of whole records can pass it. With
`tables`, a name is one any of the tables has, and each row carries the ones its own table has.
The records list takes `fields=` too, with a different job: a row there already carries its
columns, and each name adds that field's value to the row's `values` — any top-level field the
table declares, submitted or produced by its flow, column or not; a field the record holds no value
for is left out. It needs `table`, takes up to 32 names, works beside `id=`, and refuses a name the table
does not declare (a dotted path included), or a stream field, with the same 422. To read a few fields of many records,
this is one request a page instead of one `GET /v1/records/{id}` a record.

**How close each record is.** An answer ranked by the query's own `search` clause carries `scores`
beside `records`: one `{ id, score }` per returned record, in rank order. The order is the ranking:
read it by position, and do not sort by score. The score is the **meaning** score — the similarity of
the record's closest part to the query, higher is closer, a poor match can be below zero. By
`keywords` every score is null. By `both` it is null only for a record with no meaning vector. It
sits beside the rows and not on them, because a row's own fields are spread at its top level. On the
clause:

- `minScore` (−1 to 1) leaves out records scoring below it; `explanation` says how many it removed
  (`belowMinScore` on the clause's row), and `emptiedBy` names the clause when it removed them all.
  It is refused with `keywords`. With `both`, a record with no score stays.
- `passage: true` adds `passage: { index, text }` to each entry — the record's best-matching part —
  when the record is indexed in more than one part. A record that changed after it was indexed
  carries `passageStale: true` instead.
- `likeRecordId` names a record to resemble in place of a phrase: the answer ranks the records
  closest to it in meaning, leaves it out, and calls no model. It takes no `findBy` other than
  `meaning`, and needs a profile indexed for meaning. `likeTable` names the record's table when it is
  not the queried one; both must use the same model, or the save is refused
  `QUERY_LIKE_TABLE_MODEL_MISMATCH`. A record with no index entry yet fails the query
  `QUERY_LIKE_RECORD_NOT_INDEXED` rather than answering empty; one that does not exist, or is not the
  caller's, answers `QUERY_LIKE_RECORD_NOT_FOUND`. A clause resembles a phrase or a record, never
  both (`QUERY_SEARCH_SOURCE_AMBIGUOUS`), and `passage` cannot be combined with a record
  (`QUERY_PASSAGE_WITH_LIKE_RECORD`).

To rank several tables in one answer, name `tables` (2 to 8 tables) in place of `table`:

```json
{
  "tables": ["article", "faq"],
  "clauses": [{ "kind": "search", "text": "reset my password" }],
  "limit": 20
}
```

The answer is the 20 closest records of both tables together, and each entry of `scores` carries the
`table` of its record; rows of different tables carry different fields. The tables' profiles must use
the same model (`QUERY_TABLES_MODEL_MISMATCH`); `keywords` and `both` also need keywords on every
table. Every clause must be answerable by each table (`QUERY_CLAUSE_UNROUTED` names the table that
cannot), and the query must hold a `search` clause (`QUERY_TABLES_NEED_SEARCH`). It is ordered by
rank and has no cursor. `limit` is one total: no table is guaranteed a place.

With `tables`, the clause's `rerank` decides for the merged answer; left out, it reranks only when
every table's profile has `search.rerank` on. `preferNewer` pushes after the merge.

`minScore`, `passage` and `likeRecordId` do not belong on a `peer` clause (`QUERY_PEER_SCORE_MEMBER`): a peer's phrase chooses
which records are in reach and gives the answer no scores.

**A link's far end matched by a phrase.** A `search` clause inside `peer` asks for the records
linked to something that matches a phrase — "guides who have led an outing about river crossings" is
a query on `guide` with one `link` clause:

```json
{
  "kind": "link",
  "relation": "led-by",
  "direction": "incoming",
  "peer": [
    { "kind": "search", "text": "river crossings", "limit": 50 },
    { "kind": "field", "field": "status", "op": "eq", "value": "published" }
  ]
}
```

The peer table is ranked first — its own `field` and `term` clauses narrowing the ranking — and the
link then reaches only the best `limit` peers (1 to 200, default 50; this `limit` is the peer's own,
not the query's). So the answer is the records linked to one of them, in the query's own order
(newest first unless you set `order`), and it PAGES. It is still a bounded answer, `peer-limit`: a
record whose only matching peer ranked below that is not in reach. ⚠️ There is no similarity cut-off
— by meaning the nearest peers always come back — so narrow the peer with a `field` or `term` clause
when "nothing matches" must be possible. The relation must pair the table with exactly ONE peer
table; one that pairs it with several is refused for this clause.

<!-- field-ok: lastPostAt — a project-authored field name, an example of a value kept on the record to order by -->

**The order of the answer.** `order` is optional, beside `clauses`:

- `{ "by": "created" }` — newest created first. The default without a `search` clause. Add
  `"direction": "asc"` for oldest created first; `createdAt` is not a field, so
  `{ "by": "field", "field": "createdAt" }` is refused with this order as its remedy.
- `{ "by": "updated" }` — the most recently changed first; `"direction": "asc"` for the least. A
  read of every page (a `pages` whose `max` is above 1) refuses it: a record changed while it is read would move
  past the cursor.
- `{ "by": "search" }` — best match first. The default with a `search` clause of the query's own,
  and refused without one (a peer's phrase chooses which records are in reach; it does not order
  them).
- `{ "by": "field", "field": "startsAt", "direction": "desc" }` — by one of the table's own fields
  carrying a `filter` use: a date, a number, a true/false, or a text field whose type declares
  `maxLength` of at most 500 (`QUERY_ORDER_TEXT_UNBOUNDED` otherwise, at save and on every read,
  `POST /v1/records/query` too — a longer text value is indexed by its fingerprint and would sort
  out of place). Records with the same value come newest
  first under `asc`, oldest first under `desc`. An exact-only query pages by it. A record with no
  value in the field is left out. Beside a `search` clause it re-orders the ranking: the same at-most-`limit`
  records, listed by the field, with no cursor.

A cursor belongs to the order that minted it; passed under another it is refused — 400 on
`POST /v1/records/query`, `invalid-input` (422 on an endpoint) from `record.query`. ⛔ There is no
order by something on a LINKED record ("stories by their newest post", "most commented"): keep
that value on the record itself — a computed rollup (the `max` of its posts' time, a `count`) declared
with a `filter` use, which Kipory keeps current — and order by the field.

**Totals, not records: `record.aggregate`.** The same question, answered with figures: a count, a
sum, an average, a minimum or maximum, over every matching record (no page in between), split by up
to two `groupBy` keys — a field, a date by `day`/`week`/`month` in a `timeZone`, the creation time,
a vocabulary's terms, the status. Each measure and each key names a field with a `filter` use. The
answer is `{ "groups": [ { "region": "north", "loans": 41, "principal": 1203000 } ], "complete": true }`;
records with no value form one group keyed `null`, and a count or sum of nothing is `0`. ⛔ A
`search` clause is refused: a ranking is a top few, not a set to total — so a count never reranks
or prefers newer. From outside a flow,
`POST /v1/records/aggregate` takes the same fields (without `userId`), each clause value given as
itself (no `{literal}` or `{expr}`), as `POST /v1/records/query` takes it, and reads every user's
records, as the query route does; `clauses: []` totals all. A term, link or stream clause is read a
moment before the rows it counts; a field clause is read with them. A date-only field is cut by its
calendar date. At most two totals run at once per project in each server process: the route answers a third 429
`RATE_LIMITED`, a flow's third waits. Over a large table (about 250,000 records and up), narrow by a
clause or a date window, or the total may pass its 4 s budget (`QUERY_AGGREGATE_TOO_BROAD`).

**In a step, what a clause compares against is an argument.** A `field` clause's `value` (top
level or in `peer`), a `where` entry's `value`, a `term`'s `slug`, the `search` `text`, a
`likeRecordId` and a stream `window`'s `from` / `to` each take an argument: a path (`"followed.guideIds"`), `{ "path": …, "optional": true }`,
`{ "path": …, "default": … }`, a fixed value (`{ "literal": "hebrew" }`; a bare number or
`true`/`false` too) or an expression (`{ "expr": "…" }`). A bare string in a step is a path, never
a fixed text. Which field, operator, vocabulary, relation and count the clause names stays in `with`, so the routing check
at save is the same either way.

```json
{
  "table": "outing",
  "clauses": [
    {
      "kind": "field",
      "field": "guideId",
      "op": "in",
      "value": "followed.guideIds"
    },
    {
      "kind": "field",
      "field": "startsAt",
      "op": "gte",
      "value": "runInfo.now"
    }
  ]
}
```

A search behind an endpoint is the same move on the phrase — `{ "kind": "search", "text":
"request.q" }` — which composes with any other clause, so "outings resembling what the caller
typed, among the guides they follow" is one step.

- ⛔ **Every value a clause reads as required must be there.** The save proves it: a required read
  of a value that may be nothing on some path is the warning `STEP_INPUT_MAY_BE_ABSENT`, with a fix that
  guards the step with `if` + `has`. At run, a required value that is missing fails the step
  (`STEP_INPUT_ABSENT`) — a query with one condition missing is a wider question, and it is never
  asked. There is no optional clause in an inline query: an optional filter is a table query's
  `optional` param, whose clause is left out when no value comes, read by a `record.query` step with
  `query:` (the project document (capability pack `project-document` — `GET /v1/capability-packs/project-document`)).
- **An empty list is a value, not nothing.** Under `in` it matches nothing, so the answer is empty
  with `emptiedBy` naming that clause, and the step runs. Inside an `any` it drops only its own
  alternative; under `not-in` it removes nothing.
- **A value of the wrong kind fails the step**, `QUERY_OPERAND_INVALID`, before any store is read:
  a single value where `in` needs a list (or the reverse), more than 1 000 distinct members, a
  link or stream filter value that is not text, a window bound that is not an ISO moment with an
  offset, a blank phrase. A value of the wrong type for the field is refused as the same written
  value would be.
- The answer's `explanation` marks each such operand on the clause's row —
  `operands: [{ path, slot, members }]`: its place in the clause, the path it was read from and how
  many members a list held — and never repeats the value.
- The save warns `QUERY_OPERAND_TYPE_MISMATCH` when the value's declared type certainly cannot
  be the operand — a list where one value is compared, one value where `in` needs a list, a
  number where text is needed. A warning: the flow saves, and the run would refuse the value.
- `record.count` holds its filters to the same rule: a missing required value
  fails the step, a wrong one fails it (`FILTER_VALUE_INVALID`), an empty list matches nothing. A
  filter is never dropped: an optional one is a table query's `optional` param, read by `record.query` with `query:`.
- The request body of the route takes written values only.

**Two honesty fields, never omitted.** Read them before you read `records`:

- `bounded` — `false` means every record satisfying every clause is in reach. Otherwise
  `{ bound, reason }`: `peer-limit` (a link's peers were ranked and only the best `bound` were
  followed), `limit` (every satisfying record was scored, more than `limit` satisfied, the best
  `bound` are here), `pushdown-cap` (the exact intersection was too large to push, so the ranking ran
  first and this is at most `bound` of it), or `search-only` (no exact clause; a plain ranking).
- `explanation` — `clauses`, one row per clause in the order it ran, with the `store` that answered
  it, the `index` it used, the `rank` it was ordered by, the `candidates` it produced after the
  clauses before it narrowed it (a broad clause under a page stops counting at 10,000 and says so
  with `candidatesCapped: true` — at least that many), and its `freshness`; and `pushdown` with the
  `ids` pushed, the `cap` in force and the `mode`. An exact clause is `transactional`. The `search`
  clause also says `findBy` (how it found), and `keywordsNotReady` or `noWords` when keywords could
  not take part; `rerank` when it reranked — `{ ran: true, candidates }`, or `{ ran: false, reason }`
  (`failed`, `invalid-answer`, `no-text`, `one-candidate`: the answer kept its meaning order and nothing was charged);
  and `preferNewer: { field, halvesAfterDays, undated }` when it preferred newer. Its freshness is `{ eventual: true, watermark, unindexed }`: a ready record not yet
  in the index is absent from it, `watermark` is the instant the index is current to, and `unindexed`
  is how many of the table's ready records it cannot see yet — the number to read when a record is in
  an exact answer and missing from a searched one.
- `emptiedBy` — present when a clause produced nothing: its index in `clauses`. No later clause
  ran and the search index was not asked, so an empty `records` is that clause's doing.

**Three refusals you will meet.**

- 422 `QUERY_CLAUSE_UNROUTED` — a clause on a field, vocabulary, relation or filter property the
  table's `uses` does not route. The message names the field and the use to declare; no store scans
  for it. For a step, at flow save; for the route, at request — it is never saved. The two shape
  refusals sit beside it: `QUERY_SEARCH_MULTIPLE` (a second `search` clause) and
  `QUERY_PEER_DEPTH` (a `peer` holding anything but `field`, `term` and `search`).
- 422 `QUERY_CLAUSE_TOO_BROAD` — the first exact clause selected more than a million records
  before any other clause could narrow it. Add a narrower clause the planner will run first — a
  term, or a field equality — rather than reordering yours: the order is the planner's.
- 503 `VECTOR_INDEX_UNREADABLE` — the search index could not be reached, or was never provisioned.
  With `details.reason: "index-not-built"` the index is not ready for this search yet: either the
  table just became searchable, or the field you named was just marked `search`. Send the same search
  again shortly.
- 503 `SEARCH_KEYWORDS_NOT_READY` — keywords are still being added to the table. Find by `both`,
  which answers by meaning meanwhile, or retry.
- 503 `EMBEDDING_MODEL_UNAVAILABLE` — the embedding model did not answer the phrase (it failed or
  timed out), so nothing was searched. Send the same search again shortly. In a flow, wrap the
  `record.query` step in a `try` whose `catch` gives what the run goes on with. Nothing partial comes
  back; a query with no `search` clause, or finding by `keywords`, is unaffected.

**Paging.** Only a query WITHOUT a `search` clause pages: on the route, pass back `nextCursor` as
`after` for the next page and `prevCursor` as `before` for the previous one — never both — and
`paging` is always null because a query is never counted; in a step, `cursor` in and
`nextCursor` out. The step's `cursor` bound in `with` to a path whose root ran or was given
(another read's page) with nothing at the path (that page's `nextCursor` after its last page)
means the list ended, and it answers an empty page; the root absent (the first run, an optional
input left out), or no `cursor` bound, reads page one. `""` is a value, so page one too. With a `search` clause the answer is a ranking of at most `limit` with no cursor.

**No clauses: the table's records.** On the route `clauses` may be left out: the answer is the
table's records, newest first, paged exactly as above: `limit`, and the `after` and `before` cursors. An empty
list is refused; leave the member out instead. A `record.query` step with no clauses reads the
table's records the same way.

**Linked records with each record: `linked`.** The route's body takes `linked`, the option a
flow's `record.query` and `record.read` take, and brings with each record the
records it is linked to, under `linked.<name>`:

```json
{
  "project": "<node id>",
  "table": "book",
  "linked": {
    "author": {
      "relation": "written-by",
      "fields": ["name"],
      "linked": { "publisher": { "relation": "published-by" } }
    },
    "reviews": { "relation": "about", "direction": "incoming", "limit": 20 }
  }
}
```

- Each linked read follows one `relation`, `outgoing` (default: the records this one points at) or
  `incoming` (the records pointing at it). `peerTable` names the far table only when the relation
  reaches several from here. The route takes no `when`: a caller asks for what it needs.
- A linked read brings ONE record — an object, absent when there is none — when it is `outgoing` on a
  directed relation declared many-to-one; otherwise a LIST, which needs `limit` (at most 100 per
  record) and may take `sortField` (a date field of the far table), `order` (`desc` default) and
  `onMore`. A list with more than `limit` records for one record refuses the whole query
  (`RECORD_LINKED_HAS_MORE`) unless `onMore` is `"stop"`, which keeps the first `limit` and marks
  the record's `linkedMore.<name>: true`.
- On the route a linked record is the route's own row — id, identity, lowercase `status`, its
  table's columns — and the linked read's `fields` fill its `values`: absent or empty is every field the
  table declares, `["id"]` none. A name the far table does not declare is 422
  `RECORD_PROJECTION_UNKNOWN_FIELD`.
- One more level: a linked read may carry its own `linked`, whose linked reads take none.
- Linked records are read across every owner, as the route's own records are, and carry no
  vocabulary terms: a linked read's `include` with `vocabularies` is 422 `LINKED_VOCABULARIES_UNAVAILABLE` here
  and on a flow's `record.query` (`record.read` carries them).
- The route has no save step, so a linked read the project's relations cannot answer is refused before
  anything is read: 422 `VALIDATION_FAILED` with the rule in the `reason` of its `details` —
  `LINKED_RELATION_UNKNOWN`, `LINKED_NO_END`, `LINKED_PEER_TABLE_UNCLEAR`, `LINKED_LIST_NEEDS_LIMIT`,
  `LINKED_ONE_TAKES_NO_LIST_OPTIONS`, `LINKED_SORT_NOT_DATE`, `LINKED_PEER_TABLE_NOT_AT_END`,
  `LINKED_JOIN_RECORD`, `LINKED_TOO_MANY_ROWS` (for each linked read, the records it hangs off times
  its `limit`, summed over every linked read at both levels, passes the most linked records one read
  may bring). `RECORD_LINKED_TOO_SLOW` arrives when the linked reads take too long.
  `RECORD_LINKED_HAS_MORE` and `RECORD_LINKED_TOO_MANY` arrive the same way.
- `GET /v1/records` takes no `linked`, its rows carry no `linked` / `linkedMore`, and neither route
  takes `pages` — both are 422 as unknown members.

**Not built — do not promise these.** OR across clauses anywhere but an inline query's `any` — a table's named query, a
linked read's `where` and the listing functions take none (OR one field's values with `in`). A second
hop through `peer`. Ordering by how closely a LINKED record matches, or by any value on a linked
record. A similarity cut-off on a ranking. An answer carrying records of two tables, except a
ranking by meaning across `tables`. A query
language — the grammar is this JSON, in a step's `with` or a request body. A value for WHICH field,
operator or link a clause asks about — only the value compared against can come from the run. A
cached answer — every query reads the stores as they are now.

A step's clauses are saved with its flow (`PUT /v1/flows/{id}/steps`, `POST /v1/flows/{id}/steps/edit`, or a project document), which refuses an unrouted clause with 422 and names the field and the use that would route it.

## References: what a relation's `from` says about the record it names

A relation's `from` on a reference field (`from: { field: <table>.<field>, … }`) may state three
things (all optional; the table read with `expand=uses` shows each resolved, with whether it is the
default):

- **`onTargetDelete`** — what deleting the named record does to the records holding the reference:
  `delete` (they are deleted too, their own references acting in turn), `clear` (the reference is
  removed from them), `refuse` (the delete answers 409 `RECORD_REFERENCED` while any names it).
  Default: `delete` for a `scope: lifecycle` reference; `refuse` when the field is required, is
  the table's key field, or is an element reference whose list is required and each element must
  carry it; `clear` otherwise. `clear` is refused on a required field or the table's key field.
  Account erasure and the background pages of an accepted delete are never refused: a holder a
  `refuse` reference turns up there is cleared, or deleted when that reference is its table's key
  field, since a key cannot be cleared.
- **`unresolved`** — `refuse` (default): a write naming a record that does not exist, is of a table
  the relation does not point at, is being deleted or is out of the writer's reach fails with
  `REFERENCE_UNRESOLVED`. `allow`: the value is kept with no link until the record exists — for
  ingest that names a parent created later. Until the daily reference sweep links such a value, a
  delete or merge of the record it names does not see it. A value the record already held is never
  re-checked.
- **`scope`** — `lifecycle` lets a project-owned table name a person's record only to follow its
  deletion: no read, clause, count or computed value sees it; only `delete` or `clear`. A write
  acting for a person may not name another person's record this way.

`DELETE /v1/records/{id}?validateOnly=true` answers what a delete would do — its `effects` and any references that `refused` it —
and changes nothing. `GET /v1/tables/{id}?expand=references` lists every reference that can name the
table's records (`referencedBy`) and what the daily reference sweep counted (`references`); a field
whose stored values name no record is a `REFERENCES_UNRESOLVED` finding there (`expand=diagnostics`)
and in `GET /v1/projects/{nodeId}/alerts`.

To fold a duplicate into the record that stays, use `record.merge` in a flow or
`POST /v1/records/{id}/merge {into}`: every reference moves to `into`, the duplicate becomes a
redirect that lists and queries leave out and reads by id follow (`redirectedFrom`).
A create or upsert carrying the duplicate's key value lands on the survivor, as though the survivor
held that key: a create meets the key as taken by the survivor (`RECORD_NATURAL_KEY_TAKEN` names
it, `onKeyTaken` acts on it), and an upsert updates the survivor and keeps the survivor's own key.

## A change to a table's processed fields

A flow-backed table's processed fields are its flow's outputs, so the writes that change them are
an edit to the flow's outputs, an edit to a type those outputs use, and whatever carries one of
those: a project document, a checkpoint restore. Each is judged like any write a caller meets, and
the table's row in `contractChanges` says what it does.

- **A safe change saves and is reported**: a new output, an optional field, a label.
- **A break needs an admin's `acceptBreaks` naming the table**: a field removed or retyped. Until
  then it is 409 `CONTRACT_BREAK_NOT_ACCEPTED`, and 403 `CONTRACT_BREAK_FORBIDDEN` below admin.
- **The table's row carries `consequences`**, the same in the plan, the answer and the refusal:
  `restamp`, `reindex`, `reembed`, `stream-migration`, `shape-behind` (the records not on the new
  shape) and `field-values-hidden` (the records holding a value a read no longer answers: every
  value of a removed field, and for a retyped field the values of a kind the new type does not
  allow). The write carries out each one it states.
- **A retype a filter can still take saves**, with a `restamp`: the filter is resolved again and
  the stored records are re-stamped.
- ⛔ **A field a declaration still names cannot go.** Removing a processed field, or giving it a
  type the declaration cannot take, while a `filter`, a `search` field, a relation or a `stream`
  use names it is a validation error with that declaration's own code (`TABLE_QUERYABLE_INVALID`,
  `TABLE_SEARCHABLE_INVALID`, `TABLE_RELATIONS_INVALID`, `TABLE_USES_INVALID`), whatever
  `acceptBreaks` holds. A `search` field retyped to something that is not text answers
  `TABLE_USES_INVALID`, as a retyped `stream` field does; a removed one `TABLE_SEARCHABLE_INVALID`. Remove or change the declaration first, or in the same project document.
  A declaration that was already broken before the write does not refuse it.

What the stored records do after such a write:

- **A removed field's stored values are not answered**, from that write on. They stay stored until
  the record is next processed, and are answered again if the output is restored before then.
- **A retyped field's old values** of a kind the field no longer declares are hidden the same way.
- **A record keeps the shape it was stored under until it is processed again.** `expand=shape`
  counts them: the `older` count and the `unstamped` count. `POST /v1/record-reprocesses` with
  `scope: "not-current"` brings them all to the current shape, a few at a time; `validateOnly: true`
  first answers `records` (how many it would run), an `estimate` of the cost and what it rests on
  (with `mostPerRecord` and `mostCredits`, the worst case of the flow's own service steps under
  their credit limits), and `wouldStart` (false, with the `refusal` and its `reprocessId`, the one under way, to read and
  stop, while another runs for the table). `scope: "failed"` takes only the records whose last
  processing failed, to run again once the flow is fixed; `scope: "all"` takes every record but a merged one.
  `POST /v1/records/{id}/reprocess` brings one. Each record is charged like a first processing:
  no step answers from a cached result, a model's or a fetch's included.

What a run checks before it stores anything:

- **Each processed value is checked against its field's declared type.** A value that does not fit
  fails that record, nothing of that run is stored, and the error names the field
  (`PROCESSED_VALUE_MISMATCH`). In practice the flow's `return` step usually fails first, with
  `OUTPUT_TYPE_MISMATCH`.
- **A step that patches processed values is checked the same way.** A `record.update` that sets a
  processed field to a value its type does not allow fails, naming the field.

## Values Kipory keeps: `computed` and `reprocessOn`

A table may declare `computed` fields: a `rollup` over a relation (`count`, `countDistinct`, `sum`,
`avg`, `min`, `max`, `any`, `all`, `latest`, `distinct`, each optionally narrowed by `where`; a
`distinct` list keeps at most 100 values, and a larger `max` is refused `COMPUTED_DISTINCT_TOO_LONG`;
a `min`, `max` or `latest` with no value — no matching record, or none holding the field — leaves
the field out, so a list sorted by it leaves the record out, unless it declares `ifNone`:
`"createdAt"` for a date field, or `{ "value": … }` of the field's type; `ifNone` on another
aggregate, or of the wrong type, is refused `COMPUTED_IF_NONE_INVALID`), a
`lookup` of the one record a relation links to, or a `formula` over the row's own values (a JSONata
expression, which may call the platform's expression functions, `functions/expressions.md`). Kipory
computes each for every stored record when it is declared, keeps it right a few seconds after any
related record joins, leaves, changes or is deleted, and no writer may set it
(`FIELD_IS_COMPUTED`). A field a rollup or `where` reads is a `filter` field of the related table,
one of its computed fields, or a filter the relation's links carry; a computed field may itself be declared `filter` and filtered or ordered by. Reads carry the values
beside the record's own fields, with `computedAt` (when each was computed) and `computing` (a
recompute is due); sync on `computedAt`, since a recompute moves neither `updatedAt` nor
`version`. `GET /v1/tables/{id}?expand=computedState` shows the backfill and the table's health;
its `backfill` stays set until every stored record it covers has its value computed or has failed
to get one three times (`lastFailure` names such a record, which is still retried). When a
formula answered a number that is not finite (a division by zero) or an answer nested too deep,
`lastFailure.message` says so in a fixed sentence; it never quotes the formula or the record.

A flow-backed table may declare `reprocessOn`: run its processing again for a record when related
records `join`, `leave` or `change` (named `fields`), once a `debounceSeconds` window passes with
no further change. The run is an ordinary, billed processing run.

Both are owned collections in a project document: left out, they are kept; `computed: {}` or
`reprocessOn: []` removes them. A field the type keeps by hand turns computed in one document
by removing it from the type and declaring it under `computed` with the same name; each record
that held it moves once — its `updatedAt` and `version` too — as the stored value leaves its
data, and Kipory computes it from then on. Until the backfill reaches a record, the record keeps
the value it held, marked `computing` and with no `computedAt`, so filters and sorted reads keep
finding it. A rollup's `where` takes the query grammar's field
clauses plus `ne`: a related record with no value for the field counts as not equal, so
`hidden ne true` keeps the records that never set `hidden`. To rename a computed field, send
`computed` with it under the new name and `renameComputed: { "old": "new" }` (on the table PATCH
or the document's table row): its kept values, its filter and every computed field of another
table that reads it move to the new name without a recompute. A formula that spells the old name
is yours to change in the same save.

## What the platform refuses

- **Reserved field names** — the identity, status, error and timestamp fields — may not be
  declared as data fields, nor collide with a derived field
  (`TABLE_DERIVED_FIELD_RESERVED`). Names must be letter-led alphanumeric.
- **A type change that stored records would break** (422 `TYPE_UNSAFE_FOR_TABLE`): a table's
  stored records always fit its type, so removing a field they hold, making a field required, or any
  other tightening they break (a narrower type, a new `minLength`, `enum`, `maxLength`, …) is
  refused; so is adding a field named like a vocabulary a referencing table surfaces. A table too big
  to check in time is refused with `details.reason` `RECORDS_CHECK_TOO_SLOW`: change the type in
  smaller steps. Tighten as widen → backfill → narrow (`kipory-evolve`). A field no record holds can be
  removed from a table full of records. The refusal names, per table, how many records hold it:
  <!-- pack-lint: ignore-next -->
  "900 of the 1,200 `dish` records hold `servings`". It counts nested fields (`source.url`)
  and every table whose type includes this one, at the path those records store it under. A key
  stored as `null` holds nothing. To drop a held field, remove it from those records first (`kipory-data`: a
  record `merge` with `null` removes a top-level key), then from the type. Editing a type
  re-validates every table referencing it, strictest wins.
- **Removing or retyping a field another table's statement uses** (422 `TYPE_UNSAFE_FOR_TABLE`): a field a table names in
  a `filter`, `key` or `stream` use, or retyped into one that use is not allowed on. The
  message names the table and the use; remove the use on that table first, or keep the field.
  Only what the edit itself breaks is refused.
- **A definition that contradicts itself or carries a `$vocabulary` marker no extraction can
  honour.** `SCHEMA_DEFINITION_MALFORMED_CONSTRAINT`: a range no value satisfies, a negative or
  fractional count bound, an `enum` member listed twice, two `oneOf` / `anyOf` branches pinning one
  `const`, or an empty `pattern` — every one found is named, with its path.
  `SCHEMA_DEFINITION_VOCABULARY_FIELD`: a marked field below the top level of the type (a vocabulary
  value is harvested by name from the top of the response, so a nested one is never filled), or one
  whose type is not a string or a list of strings. ⚠️ Both are **flat**: the save judges the whole
  definition it would store, touched or not, so a type that already carries one takes no save — not
  even a rename or a description edit — until it is fixed. The message names the path and the fix
  (for a nested marker: move the field to the top level, or remove its `$vocabulary`). Create,
  PATCH and their `validateOnly` dry runs all say it; a stored type carrying one goes on deriving
  what it derived before.
- **A `"null"` arm nothing reads** (`SCHEMA_DEFINITION_DEAD_NULL_ARM`): a field whose `type`
  lists `"null"` while another keyword on the same fragment decides what it is (an enum, a const, a
  $ref, or a oneOf/anyOf/allOf) — that keyword is checked first, so a write of `null` is rejected
  however the field reads. The message names each field and the spelling that works (a `null` member
  of the `enum`, `const: null`, or none on that fragment). ⚠️ Flat, like the refusals above: a type
  that already carries one takes no save until it is fixed.
- **Closing a type's root while a configuration namespace stores a key it does not declare**
  (`TYPE_UNSAFE_FOR_PROJECT_CONFIG`) — flat, like those above. See
  project config (capability pack `project-config` — `GET /v1/capability-packs/project-config`).
- **A table delete's `validateOnly=true`** rehearses the delete and rolls it back: `ok` is
  false when it would leave an error it introduces in a flow, as a document plan of the same delete
  answers, with the findings in `leavesBehind` and what it takes along in `consequences`. A
  table update's `validateOnly` that drops a link field, or points it at another field, answers
  `links-removed` when records' processing read the links it removes: they are recomputed, not
  processed again.
- **Deleting a type** while it is a table's type
  (`TYPE_REFERENCED_BY_TABLE`) or referenced by the type-reference graph
  (`SCHEMA_REFERENCED_BY_GRAPH`). ⭐ Ask the delete with `validateOnly=true` in the query: it runs
  the same gate the delete runs and answers a 200 verdict, with `derived` carrying the census of
  everything pointing at the type — tables, event types, configuration namespaces,
  relations, types reaching it through a reference, and whether a project binds it as its end-user
  profile. ⚠️ `derived` is absent when the verdict refuses: the gate stops inside its own walk, and
  a census loaded afterwards would be a different read from the one that refused. The refusal
  sentence names the consumer that blocked it.

  `GET /v1/types?expand=graph` says which graph references those are before you try: each
  type in its `types` list carries `usedByGraph` and `usedByGraphRefs` — the flows, steps, functions and sibling types
  that name it DIRECTLY. A flow taking a type that references this one is listed under that type,
  not here. The `graph` section beside the types lists them under `references`; a validate-only delete
  (`DELETE /v1/types/{id}?validateOnly=true`) counts in `derived.blockingReferences` how many would refuse it. It resolves a reference's source
  ids through three maps: `flowLabels` (flow id → label), `stepKeys` (a function step's id → its key) and `dataTypeKeys` (type id → key).

- **Deleting a table** that has records. The DELETE answers 409 `CONFLICT`, naming the rule at
  the head of its message (`TABLE_PINNED_BY_RECORDS: …`). Deleting a table removes only the
  descriptor; the type outlives it.

  ⚠️ It does **not** leave the relation graph alone, and the response says what went. A table
  pair naming the deleted table disappears with it — so a relation that applied to no other pair is
  now a relation that connects nothing, cannot be produced and cannot be traversed. Those relations
  are deleted too, along with every link they had made, and their keys come back in
  `deletedRelations`. A relation that still applies to another pair survives untouched.
  `invalidatedJoins`, beside it, reports the OTHER tables whose `joins` declaration this
  delete voided. Both exist because you asked to remove one thing and something else changed.

  **Ask before you delete: `DELETE /v1/tables/{id}?validateOnly=true`** answers the
  delete's own verdict, writing nothing — the refusal the delete would answer right now, from the
  function it throws from, in the same code and words; `ok: true` when nothing stands in the way.
  It covers both refusals above. Beside it, **`derived.dependents`**
  counts, through the delete's own reads and before the refusal is asked, the records that refuse
  it (`kind: "records"`, `refuses: true`) and the paired relations and other tables' `joins`
  it would change (`relations`, `joins`, `refuses: false`) — present on a refused verdict
  too, so a refused dry run names the count that refused it. ⛔ `total` sums only the refusing
  counts; read the verdict, never gate on `total`. It needs ADMIN on the table, the delete's own floor.

⚠️ The flag is the delete's only query parameter, the same one every design delete takes except a
vocabulary's (which also carries `assignedTerms`); anything else in the query is refused.

- **A declaration the contract has moved out from under.** Each declaration is validated when it is
  saved; editing the type afterwards can leave one naming a field the
  table no longer has, and nothing refuses until the next save that restates it. (A flow or type
  change that takes a processed field away from a declaration that names it is refused when it
  is made: "A change to a table's processed fields", above.)
  `GET /v1/tables/{id}?expand=diagnostics` runs the save's own validators over what is stored
  now and lists every issue with its code, path and the contract `field` it names — empty when all
  of them still hold. A table is checked the way a save checks it: its `uses` statement is
  derived first, and a refused one reports only `declaration: "uses"` issues (the same `USES_*`
  codes a `TABLE_USES_INVALID` carries, the remedy appended to the message); a statement that
  derives has the `searchable`, `queryable` and `relations` it derives checked, not the stored
  copies. A natural key no future record could supply is a refused `key` use, so it arrives as a
  `uses` issue. Both expansions are item-route only.

- **The table decides whether a new record is processed; a step may hold it.** A record of a
  table that binds a processing flow is born `PENDING` and queued for processing when the run
  that created it ends (`record.create`), or at once (`POST /v1/records`, a bulk create). A run
  that fails queues nothing. A step or call that says `process: "later"` creates the record
  held instead: `pending`, nothing queued, and the record read's `pendingRun` says `held`; the
  stuck-records check never fails it. A later `record.enqueue-process` step, or
  `POST /v1/records/{id}/reprocess`, queues it and ends the hold. A reprocess accepts a `pending`
  record only when no processing job is waiting or running for it — `pendingRun` says which.
  A reprocess is charged like a first processing and answers no step from a cached result. A
  `record.enqueue-process` step right after a plain create is not needed; it is harmless (the
  second handoff finds the record already claimed).
- **When the newest record was created.** `expand=newestRecord`, on the list and on one table, answers
  `newestRecordAt`: an instant, or `null` while the table holds no record. It is about the
  records the table still holds, and says when one was added, not when one last changed.
- **How many records wait and run now.** `GET /v1/tables/{id}?expand=processing` answers
  `processing: { pending, running }` — the table's records still pending (queued, waiting for the
  platform to start them again, or created held with `process: "later"`) and those being
  processed now. Records are processed on the platform's shared
  worker slots, so how many run at once rises and falls with the load on them; each record run's
  `queued` (on `GET /v1/runs/{runId}`) says how long it waited and what held it. While
  the project is paused its records stay pending, and one whose run the pause stopped is failed
  with `closing` `project-paused`: start it again once the project is continued. Item-route only.
- **Records that break their own type.** A field the table's type marks required that some stored records have
  no value for — records written before it was required, or before a write checked it — is a finding:
  `GET /v1/tables/{id}?expand=diagnostics` lists it as `declaration: "records"`,
  `code: "RECORDS_MISSING_REQUIRED_FIELD"`, with the field and `count`, and
  `GET /v1/projects/{nodeId}/alerts?include=required-gaps` lists every table's (`{ table, field, missing }`). A
  record with no value for a field leaves it out of its rows, required or not; a flow reading such a field gets
  nothing on those records, and the plan does not warn about a read it can place on a required field. Both reads
  change nothing: fill the field with `PATCH /v1/records/{id}`, or stop marking it required. Each scans the
  records, so ask on purpose.
- **Re-pointing a table that already has records** — a new `dataTypeId` or `owner`
  (`TABLE_PINNED_BY_RECORDS`). Renaming it is not refused; see below.
- **A stale version on either update**, and the `version` you last read is REQUIRED rather than
  optional. The update runs in a transaction, so a rejected write rolls back the whole rename
  cascade rather than leaving it half-applied.

## Renaming a field on a table that holds records

A field keeps its values when you rename it. State the rename; never remove the field and add
another, which is a removal and is refused while records hold it.

- **How:** `renameFields` maps each old field path to its new name, beside the type's schema as it
  reads after the rename. Send it on the type's `PATCH /v1/types/{id}`, or on the type's row in a
  <!-- pack-lint: ignore-next -->
  project document. The new name is one name: the field stays under its parent (`source.url` →
  <!-- pack-lint: ignore-next -->
  `source.link`). A field inside a list renames the same way (`helpers[].chefId`). <!-- field-ok: chefId, url, link — example field names a project would author, not platform fields -->
- **What moves, in one transaction:**
  - every record of every table whose type is or holds the type, at the path that table stores it
    under; ids are kept and each moved record's `version` moves;
  - the table's `uses` and everything derived from it, without a re-stamp;
  - every setting that names the field in a declared place, such as a list's filter;
  - conditions, arguments, trigger filters, endpoint retry paths, eval inputs and checkpoints;
  - every query and selection that names the field: in a clause, as a set's `field`, in the `order`,
    among the `fields`, in a selection's `properties`.
- **What it edits only where you say:** JSONata expressions and prompt templates. A plan lists each occurrence
  of the old name in `renames[].candidates`, with its span and a proposed text. Settle each one in
  the same document: change the text, keep it by naming its step in `keepExpressions`
  (`["<flowKey>.<stepKey>"]`, `"<suiteKey>.<caseKey>"` for an eval assertion, or
  `"<table>.<field>"` for a computed field's formula), or have the platform write the proposed
  text by naming its step in `rewriteExpressions` (`["<flowKey>.<stepKey>"]`, steps only, each
  named as its candidate's `path` lists it: a step the same document re-keys keeps the key the
  plan listed). Read
  the plan before you name a step there: an occurrence may spell the old name and mean something
  else. A name it cannot act on is refused `RENAME_REWRITE_NOT_POSSIBLE` (a name in both lists,
  an eval assertion, a computed formula, a step whose only such text does not parse), and a rewritten flow is
  judged like any edit of it. After a document rewrote steps, the document you sent still holds
  the old text: read the project document again before you apply it a second time, or it writes
  the old name back. Until every
  one is settled, the apply is refused `RENAME_CANDIDATE_UNRESOLVED`.
- **A processing flow's input of the same name is the flow's own word.** A table's flow
  takes a record field as the input named like it, required or optional, and the rename never
  renames an input. Rename the input in the same document: restate the flow with the input's new
  name, everywhere its steps read it, and `acceptBreaks` naming each endpoint whose callers meet the
  new name (read the plan's `contractChanges`). The plan judges the pair once both are
  written; left alone, the field rename is refused `TABLE_FLOW_INPUT_UNMAPPED`, and so is removing
  the field. A flow's own `renameInputs` does not apply here: on a flow a table processes its records
  with it is refused `RENAME_FLOW_PROCESSES_TABLE` (see Flows & steps (capability pack `flows-and-actions` — `GET /v1/capability-packs/flows-and-actions`)). The references read lists the flow as a reader of the field, at `inputs.<name>`.
- **A row you edit in the renaming document is written in the new words.** A row you restate
  unchanged may keep the old ones, and the rename moves them. Change a row, and every word in it
  is judged against the project as it reads after the rename.
- **What breaks:** anything outside the project that reads the old name. `renames[].exposures`
  lists the kinds (record data read by field name, an endpoint's contract). There is no alias:
  after the rename the old name answers as a name the project never had.
- **What it costs:** no embedding. Search points keep their vectors; only their payloads are
  rewritten after the commit.
- **Who and when:** renaming needs ADMIN; a plan says so in `permissions.mayRename`. While the
  words move, new runs of the project wait up to about five seconds (`renames[].pauseMs`). A run
  that staged writes under the old name is retried; a sync endpoint call made during the move, and
  a `/v1/records` create, edit or bulk checked before it and written after, answer `503`
  `RENAME_SUPERSEDED` with `Retry-After: 1` and write nothing — retry it.
- **Refused, and nothing moves:** a name the type, a reserved word or a surfaced vocabulary already
  holds (`RENAME_NAME_TAKEN`); records holding both names (`RENAME_BOTH_NAMES_HELD`, with the
  count); a re-stamp or stream migration still running (`RENAME_BLOCKED_BY_PENDING`); more than
  20,000 records to move (`RENAME_TOO_LARGE`); and an old name left in a place the platform should
  have rewritten (`RENAME_REFERENCE_REMAINS`).

The inverse rename is the undo, planned and applied the same way.

## Renaming a table that holds records

A table's records move with its key. State the new key on the same table; never delete the table
and create another, which is refused while it holds records.

- **How:** `PATCH /v1/tables/{id}` with the new `key`, or the table's row in a project document
  stated by its `id` under the new key (`dish` → `recipe`).
- **What moves, in one transaction:**
  - every record, keeping its id, with its stream events, pending vector deletions, its shares
    and the links its fields produce; relations' `from` and `to` and vocabulary bindings follow;
  - every configuration position that names the table, such as a step's `with.table` or a
    `record.query` `search` clause's `likeTable`;
  - every `x-record-ref` in another type, every `recordRef` in step, flow and table schemas, and
    checkpoints and snapshots;
  - its queries and selections, and every `<table>.<key>` that names one of them.
- **What it never edits:** JSONata expressions and templates that spell the old key. A plan lists
  each in `renames[].candidates`; settle each by changing it in the same document or naming its
  step in `keepExpressions`.
- **What breaks:** `renames[].exposures` lists it. A caller asking `/v1/records` for
  `table=<old>` gets the answer for a table that never existed — there is no alias and no
  redirect. The project's OpenAPI component `<Old>Record` becomes `<New>Record`, and the table's
  app page moves address.
- **Who and when:** renaming needs ADMIN; an EDITOR's PATCH carrying `key` is refused `403`, and a
  plan says so in `permissions.mayRename`. New runs of the project wait up to about five seconds
  while it applies (`renames[].pauseMs`).
- **Still frozen:** owner scope and the type reference (`TABLE_PINNED_BY_RECORDS`). A refusal
  moves nothing.

The inverse rename is the undo.

A relation's key renames the same way; see Relations & links (capability pack `relations-and-links` — `GET /v1/capability-packs/relations-and-links`).
So does a vocabulary's, and the tables surfacing it name the new key; see
Vocabularies (capability pack `vocabularies` — `GET /v1/capability-packs/vocabularies`).

## Ask what a change would cost, before you make it

`GET /v1/tables/{id}?expand=contract` derives the field vocabulary from the descriptor **as
stored**. So an editor that has staged a different type, or a different processing flow, is
holding a contract that no longer describes what it is about to save — and any declaration it
offers against that contract is being written against the wrong vocabulary.

⭐ **Each field also says whether a relation may be stated `from` it, and what it points at.**
`relationSource` carries `flat` (the field itself is a reference) or `element` (it is a list of
objects whose properties are), each with `typed` — whether the reference names its target — and
`targetTableKeys`, the keys of the tables it names.

⚠️ **`typed` and `targetTableKeys` answer different questions, and only the second can be checked
against the link you are making.** A relation stated `from` a field that points at `article`, with
`to: note`, **saves**: the save asks whether the field IS a reference and never what it
points AT. Every link it then produces is refused at write time as `UNDECLARED_PAIR` and reported
rather than raised, so the relation reads `0 links` and nothing says why. `targetTableKeys` is what
lets an editor say so before the save instead of after it.

⚠️ **`targetTableKeys` is a LIST, and empty means untyped.** A union of two annotated references
names two tables and is right for a link to either, so it cannot collapse to one value. An untyped
reference — a plain string that happens to hold an id — is still legal: the save notes
`RELATION_SOURCE_FIELD_UNTYPED` rather than refusing, so do not treat an empty `targetTableKeys` as
a refusal.

⭐ **`element.properties` carries each sibling's NAME and the JSON types it declares.** These are the
values that may travel onto a link, and the bag they build is validated against the relation's
`propertiesDataTypeId` — so an editor offering that type has to compare the two sets of fields and JSON types, not their
spellings. A sibling `quote` that holds a `string`, pointed at a type declaring `quote` as an
object, agrees on every name and is refused on every link as `PROPERTIES_INVALID` — reported rather
than raised, so the relation reads `0 links` and nothing says why.

⚠️ **`types` is a LIST, and empty means the property declares no type.** `{"type":["string","null"]}`
is one fragment and a union names several, so this cannot collapse to one value either. Empty means
UNCONSTRAINED rather than `string`, and a reader must not refuse on it: an untyped fragment compiles
to something permissive, so treating silence as a mismatch refuses a pair the platform accepts.

⚠️ **`integer` and `number` are distinct here, deliberately.** The wire reports JSON Schema's own
word rather than folding one into the other — a reader deciding what satisfies what needs the
distinction, and the compiler's `integer` arm accepts what its `number` arm does plus a whole-number
check. Fold them in your own reader, not in what you read.

To ask what a **proposed** type or flow would make of the contract, send the PATCH that
proposes it with `validateOnly: true`:

```
PATCH /v1/tables/{id}
{ "dataTypeId": "<entry>", "version": 7, "validateOnly": true }   // another type
{ "definition": { /* the type's definition, drafted */ }, "version": 7, "validateOnly": true }
{ "flowId": "<flowId>" | null, "version": 7, "validateOnly": true }
```

The verdict is the save's own, and when the patch moves the type or the flow it carries
**`derived.contract`** — computed from the save's plan, not by a second read:

```jsonc
{
  "ok": true,
  "diagnostics": [],
  "complete": true,
  "derived": {
    "contract": {
      "fields": [
        /* … the proposed vocabulary, the shape `expand=contract` returns … */
      ],
      "definition": {/* the type's schema, as proposed */},
      "outputDefinition": null, // the bound flow's output schema, or null when unbound
    },
    /* … and the save's own staleVersion, writes, resolved and effects */
  },
}
```

Send the `uses` the save would send too: the plan re-derives every projection from the statement
against the proposed contract, so a declaration the move strands is **refused** — the verdict's
diagnostic, in the save's code (`TABLE_SEARCHABLE_INVALID`, `TABLE_QUERYABLE_INVALID`,
`TABLE_RELATIONS_INVALID`, `USES_FIELD_UNKNOWN`, …) — and the refused verdict still carries
`derived.contract` once the type and the flow resolved, so an editor can draw the proposed fields
beside the refusal. A refusal raised before that (an ineligible type, a flow in another project)
carries none.

`definition` is a real write, not only a question: **`PATCH /v1/tables/{id}` with
`definition` replaces the definition of the type the table points at** — with the rules
`PATCH /v1/types/{id}` meets, every other row that uses the type included — in one
transaction with the table; the type comes back in `touched`. It is refused 422 together
with `dataTypeId` (`TABLE_DEFINITION_WITH_DATA_TYPE`). It is checked, like any write, for every
endpoint and flow-backed table the type reaches: the dry run's `contractChanges` lists each one whose
callers would meet a change, and a breaking one is refused until an admin of the project names it in
the same PATCH's `acceptBreaks: {endpoints, tables}` (`409 CONTRACT_BREAK_NOT_ACCEPTED`;
`403 CONTRACT_BREAK_FORBIDDEN` below admin). Its dry run also answers `derived.keywordVerdicts` for
the drafted document — on a refused draft too. Send `flowId` beside
`definition` to re-bind in the same save: the new flow is judged against the new type, and the
flow being replaced no longer is.

Things to hold about it:

- **A proposed flow is resolved against its LIVE signature**: the outputs the
  flow has now, which are what the table's processed fields become. Ask before you bind and the
  answer is the one the save will use.
- ⚠️ **They are not independent, and the type one is the reason.** Re-pointing the type re-binds
  the flow against it, so a `dataTypeId`-only proposal is resolved against the flow's **live**
  signature too — its `processed` fields can move, and it can be refused for a flow reason on a
  request that never mentioned a flow. That is the save's behaviour, faithfully: a type change is
  what strands a declaration naming a flow output.
- **A `409` from `TABLE_PINNED_BY_RECORDS` means the table already holds records** and the
  type you proposed is not the one they were written against. Re-pointing is refused for the life
  of those records — a fact about the table rather than about your proposal.
- A stale `version` is reported as `derived.staleVersion: true` beside an `ok` verdict, never as a
  finding: the lock is about when the write lands, not whether the draft is coherent.

⚠️ **Re-binding a flow is not free, even though records never freeze it.** Records pin the
type and the owner scope; the binding can change at any point in a table's life. But a
re-bind re-derives the `processed` family and re-derives the table's whole `uses` against the new
signature — every use is re-resolved and the three derived documents re-validated **before the
write opens at all** — so one use naming a field the new signature no longer produces refuses the
whole save, including the rename that rode along with it. (Derivation precedes the transaction
rather than sharing it; the effect on you is the same, and it is why nothing partial can land.) This
route is how you find that out before you send it.

⛔ **Do not re-derive the contract yourself.** It is a pure function of the type's schema and
the flow's outputs as they are now, and re-implementing it in an editor is how a declaration gets
approved against one vocabulary and indexed against another. Ask.

### And ask what the SAVE would do: `validateOnly` on the write itself

The contract preview above answers what the field vocabulary would be. This one answers what your
write would DO — send `PATCH /v1/tables/{id}` (or `POST /v1/tables`) with the body you
are about to save and `validateOnly: true`, and nothing is written.

**A verdict comes back 200.** It says whether the write would be taken (`ok`), what the platform
found (`diagnostics`), whether every rule ran (`complete`) and what the save would compute
(`derived`). A refusal is
`ok: false` with a finding per rule that fired, each carrying its own `code`, a `severity` and the
`field` it is about — read `severity`, never `code`. ⚠️ **A stale `version` is NOT one of them**, and that is deliberate. The save guards on the version
you send and answers 409 when the row has moved — but the optimistic lock is about when the write
lands rather than about whether your draft is coherent, so reporting it through `ok` would call a
stale read a fault in the body. It arrives as `staleVersion` under `derived`, beside everything
else about the plan, which is still true.

⛔ **The two answers worth having are the two a save gives you no way to see.** A 200 that quietly
enqueues a full reindex, and a 200 that writes fewer columns than you meant.
`derived.effects.reindex` says a reconcile is queued (a declaration change, a re-bind, a re-point —
and a RENAME, which invalidates every stored point's payload namespace); `derived.effects.restamp` says
every row's query slots would be re-stamped. An **empty `writes`** under `derived` means your request
changes nothing at all, which is otherwise indistinguishable from a save that changed everything
you intended.

**`derived.effects.reembed` is the one that spends credits.** `reindex` says a reconcile is QUEUED,
and a queued reconcile can find nothing to embed — a slot moved on a search profile whose model resolves
to no collection finds nothing at all, and a filter change finds only payloads to rewrite.
`reembed` resolves the stored and the saved declaration the way the reconcile sweep does, asks its
own divergence classifier whether a record indexed under the first is out of date under the second,
and asks which repair that divergence takes — so `true` means every indexed record is projected
again, embedding calls included. Two saves diverge every record and are still `false`: turning
search off removes vectors, and adding or dropping a `filter` rewrites each record's stored payload
in place — neither embeds anything.

- **`resolved`** under `derived` is each derived declaration as it would be STORED — the
  `searchable` document and the `queryable` and `relations` documents your `uses` derives to, with
  the platform's own resolutions applied: `queryable` carries the storage slot each `filter` field
  resolved to — the half you cannot compute yourself. Each one is a full document, or `null` where
  the table would declare nothing.
- ⚠️ **`derived` is absent entirely when the planner stopped at a refusal.** There is no plan to
  describe, and an absent key says so where an empty list would read as a measurement.

It runs the save's own decision phase rather than a description of it, so an answer here cannot
disagree with the write. **EDITOR**, like the save it asks about.

**A field you add has no value on every record already stored.** A plan that adds fields to a table holding records lists a `fields-unset` consequence: the new fields, and how many stored records hold no value for one of them (counted to 5,000; past that, `lowerBound` and "At least"). A flow or an API read leaves them out of those records until each is written. Test with `$exists(x)`, give a default with `$default(x, d)`, or backfill before the flows that read it go live.

**A reindex line says when it costs nothing.** When the plan finds no `reembed`, its `reindex` line says nothing is re-embedded and no embedding credits are spent.

## Identity — the field that says two records are the same thing

A table may declare a **natural key**: one field of the submitted payload that identifies the
thing the record stands for. `externalId`

<!-- field-ok: externalId — a field an operator authored on their own type, named here as the
     worked example this whole section runs on; the platform declares no such field --> on a post, a

canonical URL on a bookmark, an ISBN on a book. Declare one and the **database** refuses a second
record of that table carrying the same value.

⛔ **It is identity, not a reference.** It does not point at another record — it says which thing in
the world this one is. Two writes carrying the same value are two claims about one thing, so the
second is refused rather than converged: converging would discard the incoming payload, overwriting
would discard the stored one. An edit to an existing record goes through `record.update`.

```
PATCH /v1/tables/{id}    `uses` with `key: <field>`                        declare
PATCH /v1/tables/{id}    `uses` without it                                 retract
PATCH /v1/tables/{id}    `uses` with `key`, `"validateOnly": true`         ask first
```

The key is `uses.key`, naming the field — the same statement as every other purpose a field
has — and the read reports it as `naturalKey`. There is no separate verb, and no separate question:
asking for the verdict before committing to it is the PATCH's own dry run, below.

### Declaring is a promise about the data you already have

⛔ **It is not an ordinary configuration edit, even though it rides the PATCH.** Declaring verifies
every existing record, stamps them all, and persists the declaration. A record that cannot supply
the field, or a value two records share, refuses the WHOLE save — the `key` use and everything else
in the body — with **409 `TABLE_NATURAL_KEY_UNSATISFIED`**, listing the offending values so you
can act on them. The verification runs before the write; the stamp runs right after it commits, so
a save that answers 200 has already proved the key holds. Nothing partial lands.

The backfill is the point: without it the constraint would cover only future writes, and a
pre-existing duplicate would sit permanently under a key claiming uniqueness.

⚠️ **Retracting CLEARS the stamps.** Leaving them would keep constraining a table whose
configuration no longer declares a key — a later create failing against a rule nobody can see.

### Ask before you declare: the PATCH with `validateOnly: true`

Send the `uses` that declares (or moves) the key, with `version` and `validateOnly: true`. The dry
run runs the save's own verification — the same read of every record, the same check — writing
nothing, and answers **`derived.naturalKey`** beside the verdict. When the save would refuse, the
verdict says so in the save's words: `ok: false` with the 409's code,
`TABLE_NATURAL_KEY_UNSATISFIED`, on `uses`.

```jsonc
{
  "ok": false,
  "diagnostics": [
    {
      "code": "TABLE_NATURAL_KEY_UNSATISFIED",
      "severity": "error",
      "field": "uses",
      "message": "Cannot declare \"title\" as the natural key. 1 value(s) are held by more than one record: …",
    },
  ],
  "complete": false,
  "derived": {
    "naturalKey": {
      "field": "title",
      "examined": 1240,
      "distinct": 1239,
      "duplicates": 1,
      "unusable": 0,
      "conflicts": [{ "value": "Untitled", "recordIds": ["rec_1", "rec_2"] }],
      "unusableSample": [],
    },
    /* … the save's own staleVersion, writes, resolved and effects */
  },
}
```

- **`duplicates` counts VALUES, not the records sharing them.** Two values held by fifty records
  each is `duplicates: 2` — the shape of the problem, not its weight.
- **`unusable` is a record that cannot supply the field at all**: absent, not a string, empty, or
  over the stamp's length. `unusableSample` carries the reason per record.
- **`conflicts` and `unusableSample` are SAMPLES, capped at five each way** — five values, five
  records per value. The counts beside them are exact.
- **A key the save would refuse is still a 200.** `ok: false` is the answer; the point of asking is
  to find out.
- It answers the ONE key the statement declares; ask about another field by sending the statement
  with the key moved there. `derived.naturalKey` is absent when the key does not move — a declared
  key is already stamped, and the save does not verify it again. **EDITOR**, the PATCH's own floor.

### The rules a key must satisfy

- **One field, top-level, of the submitted payload.** Not a dot-path: nesting would make the stamped
  value depend on a traversal rule that has to stay stable forever. Not a composite, for the same
  reason applied to a separator — `key` names one field. The key is stamped
  when the record is created, from what was submitted, before any flow runs — so a `key` on a
  `processed` field is `USES_KEY_NOT_SUBMITTED`, even when a submitted field shares its name. A key
  you want computed is computed by the flow that creates the record, into the submission.
- **The value must be a string, and it is not coerced.** `1` and `"1"` would otherwise be the same
  record. Max 512 characters. `expand=contract` asks this of each field's schema before you have
  records: `identityRefusal` is `LIST` or `NOT_TEXT` for a field no value of which could be stamped,
  and null for one that might — null is not a promise, the declaration still checks every record.
  It is the same verdict a `key` use is refused by for what the field holds: a field with a non-null
  `identityRefusal` saves as `USES_ILLEGAL_FOR_SHAPE`, and a number field is one of them. It answers
  what the field holds only — a `processed` field with a null `identityRefusal` is still refused as above.
- **A record that cannot supply it is REFUSED, never written unconstrained** — the silent exemption
  is the gap the key exists to close.
- **Uniqueness is per project and per table**, and on a `user`-scoped table also **per user**: two
  people may legitimately hold the same key. A `user`-scoped record with no user cannot be covered
  and is refused at declaration time.
- **The key becomes the record's label** wherever the platform names a row — in the records list, in
  the files ledger, and as the one field a free-text record search can always look in. A table with
  no key shows its records by their generated id.

## The key you author

Every project element is addressed by its `key`, a string **you** choose rather than the row id.
Endpoints, schedules and types — with triggers, eval suites and eval cases —
share one format, the **address key**, and it is checked on write:

```
letters, digits, dots, dashes, underscores
first character a letter or a digit
64 characters maximum
```

<!-- field-ok: subscriptionsList — an example of a key an operator authored, not a platform field -->

⚠️ **This is not the flow-key rule.** A flow's `key` is strict lower-case kebab (as are terms,
event types and their namespaces, relations and search profiles), a vocabulary's is camelCase, a
table's is a table name and a flow step's is camelCase, unique in its flow (`renewMembers`). Address keys are none of those, and
deliberately — camelCase endpoint keys like `subscriptionsList` are ordinary and legal here. Each
element's key has exactly one format; do not assume one from another. A key outside its format is
refused, never re-cased for you.

The reason for the charset is narrow and worth knowing: these keys end up as **one segment of a
URL**. Anything needing an escape to survive that — a slash, a space, a `{}` placeholder, a `?` or
a `#` — is refused at the write rather than mangled later.

⚠️ Unlike an endpoint's or a schedule's key, a type's `key` **is** renameable — references
resolve by id, so a rename breaks nothing. The charset rule applies to the rename exactly as it does
to the create.

⚠️ **A type's key has no dot.** A dotted name is a platform or service type: `kipory.SocialPost`
(the library), `kipory.UserInfo` (a provider), `gmail.Message` (a service's or a connection's
`<service>.<Name>`). A bare name always means your own type, so your `ScrapedPage` and the
platform's `kipory.ScrapedPage` sit side by side. A key with a dot, or a builtin's name (`string`,
`file`), is a `422` (`SCHEMA_KEY_RESERVED`); a bare built-in name you have no type of is refused
at its line with the fix ("Write `kipory.SocialPost`").

### Two keys that differ only by case or separator are refused

`OrderItem`, `Order_Item` and `Order-Item` are three legal keys a reader cannot tell apart, so a
create or rename whose key folds (lower-case, `-` `_` dropped to one dash) onto a key another of
your types already holds is a `409` (`SCHEMA_SLUG_DUPLICATE`). For the same reason a key that
differs from one of yours **only by capitalisation** is refused as well. A platform type never
collides: its name has a dot and yours never does, and a builtin's name in any case (`String`) is
reserved, as above. Rows written before these rules keep
resolving; only new writes are refused.

### The registry read carries the `version` a PATCH needs

Every type on the wire — the flat CRUD reply, the registry read and the project bootstrap —
carries **`version`**, the optimistic lock. Send it back on a PATCH:

```jsonc
{ "key": "OrderLine", "version": 7 }
```

- **It is REQUIRED on the PATCH.** An omitted lock is not a lighter check, it is no check: two
  callers editing one type would both be told the write succeeded and one edit would be gone. A
  body without it is a `422`, and a stale one is a `409` — re-read and reconcile.
- **It is `null` on the `builtin` and `library` tiers**, which are synthesized from the platform
  catalog and have no row to version. Those are exactly the tiers a PATCH refuses anyway, so a null
  version and "not yours to edit" are the same fact. Never invent a number for one: `0` would be a
  lock claim about a version nobody read.
- **Read it from the same response you edited from.** Fetching the type again immediately before
  writing gives you a lock that proves nothing about the document you actually looked at.

### A `library` type also names the function that declares it

Every type on the same three reads carries **`declaredBy`**: the function key for a `library`
type, and `null` on every other tier.

```
kipory.AudioMetadata → "audio.metadata"     kipory.RecordRead → "record.read"
kipory.RunInfo       → null                 string            → null
```

**`null` is an answer, not a gap.** A `builtin` and an `infrastructure` type are platform code with
no function behind them, and an `operator` type was written by you. Only the library tier has
something to name, so a reader that treats `null` as "not sent" will draw a hole where the correct
reading is "nobody declares this — the platform brought it".

⚠️ **Do not parse it out of `description`.** A library type's description opens `Library type —
declared by function <key>.`, so the key is technically recoverable from that sentence — and a
consumer doing so owns a copy of a format it does not control, which breaks silently the day the
sentence is reworded. The field is on the wire so that parse never has to exist.

## Which vocabularies a table surfaces

A table shows a vocabulary only when a link exists between the two. Creating the vocabulary does not
do it, and neither does a term resolving into it — the link is its own declaration, and until it
exists the vocabulary is invisible on every read of that table no matter how much term data sits
behind it.

The declaration is **`uses.vocabularies`**: the vocabulary keys, in the order the table surfaces
them, and that order is the field order the API emits. It is a list on the TABLE, beside `join`, and
not a use of a field — a vocabulary's values are resolved by the processing flow into the term store
and never sit on a record field, so there is no field to hang it on. It goes with the rest of
`uses`, whole: re-sending the same list changes nothing, a shorter list unlinks what you left out,
and the same keys in a different order is how you reorder. There is no separate attach verb, no
detach verb and no vocabulary-list route, so a half-applied change is not something the API can
produce.

What it refuses: a key that is not a vocabulary of this project (`USES_VOCABULARY_UNKNOWN`, one
issue per unknown key, all at once), a key that is also one of the table's field names or a key
every record row carries (`USES_VOCABULARY_SHADOWS_FIELD` — a record read returns vocabularies as
top-level keys, so the vocabulary would replace the field), and a key that repeats.

Reading the current list is `expand=vocabularies` on the ordinary table read rather than an endpoint
of its own (and `expand=uses` shows each vocabulary's position). An empty list means the table
surfaces nothing — which is not the same as the project having no vocabularies, and the difference
is the whole point of the link.

Each entry carries the vocabulary's own label, cardinality and BOTH of its admission
settings — `mint` (what a value the vocabulary has never seen may become: `none`, `active` or
`candidate`) and `matching` (how an existing term is found: `exact` or `semantic`) — so a client
can render the list without a second call. These two replaced a single `mode` field that conflated
them; a reader that showed one word could not distinguish a fixed vocabulary matched by key from
one searched by meaning, which are very different vocabularies to hand a table. See
Vocabularies (capability pack `vocabularies` — `GET /v1/capability-packs/vocabularies`) for what to choose.

On the records API — the list, one record, a query, a filing — a record's `terms` are
`{ vocabulary, key, label, status }` entries. `status` is the term's place in its vocabulary:
`active`, `candidate` (coined by a `mint: candidate` vocabulary and not yet admitted) or `archived`.
A client that shows only admitted vocabulary keeps the `active` ones.

Unlinking is not deletion. The term rows a record already carries survive it; the link decides what
is projected, never what is stored, so re-linking brings the same values back.

## Asking whether a type edit would be accepted — `validateOnly`

`POST /v1/types` and `PATCH /v1/types/{id}` take **`validateOnly: true`** in the
body. Each runs every rule its write runs — the key clash, the definition compile gate, the
unread-keyword and dead-null-arm refusals, the cycle detector, and every consumer guard (table
declarations, flow bindings, user profiles, event payloads) — writes nothing, and answers **200**
with a verdict:

```json
{
  "ok": false,
  "complete": false,
  "diagnostics": [{ "code": "…", "severity": "error", "message": "…" }]
}
```

⭐ **This surface is worth asking because the rules are many and most of them are about OTHER rows.**
A type edit is refused for what it does to the things that reference it, which no client can compute
from the document in front of it.

⛔ **There is no `derived`, deliberately.** The sibling surfaces publish one because their write
COMPUTES something you could not otherwise see — a schedule's occurrences, an endpoint's access. A
type edit computes nothing of that kind: what it produces is the document you sent. A field with
nothing true to put in it is worse than an absent one.

**A contract break is a verdict on the dry run.** The dry run answers `contractChanges`: every
endpoint and flow-backed table whose callers would meet the edit, each change with its verdict, and
`mustAccept`. A breaking row the edit's `acceptBreaks` does not name answers `ok: false` with
`CONTRACT_BREAK_NOT_ACCEPTED` (the real write: **409**), and for a caller below admin
`CONTRACT_BREAK_FORBIDDEN` (**403**); `permissions.mayAcceptBreaks` says which you are. The dry run
still rehearses the edit and reports what it would break, or `TYPE_UNSAFE_FOR_TABLE` when stored
records would not fit. A label edit (a title, a description, examples) is no contract change.

⚠️ **An invalid draft is not a failed request.** A 4xx means the _validate request itself_ could not
be served — an id that addresses nothing answers **404**, not a verdict.

⚠️ **`complete: false` means checking stopped early**, because an earlier finding made the later
rules unanswerable. Fix what is listed, ask again, and expect more. **A shorter list is not a
healthier draft.**

⛔ **Gate on `severity`, never on `code`.**

## A record's processing history

A record read carries `processing { attempts, lastFailureClass }`: how many times the record was
sent to processing, and the class of its last failure (`logic`, `definition`, `vendor`, `limit`,
`platform-fault`, `platform-account`, …; null if it never failed, and kept after a later success). `processing` is a
reserved field name: a table cannot declare it.

A **failed** record's read (`GET /v1/records`, `GET /v1/records/{id}`, `POST /v1/records/query`)
also carries `failure` beside `status`: how its latest processing run failed, in the shape the run
reads serve as `closing.failure`: its class, its owner, whether it is retryable, the attempt, the
step when one failed (its `phase` reads `account-not-connected` when the step's service needs an account
nobody connected; otherwise the `cause` that closed it, and the `refusedWrite` when its changes
were refused when they were saved), and a `reason` when the refusal is one a caller may read (such as
the rule a function named, `RECORD_READ_HAS_MORE`, or `project-mail-cap-reached`, or `recipient-not-an-address` when a mail step was given a recipient
that is no email address, `more-than-one-recipient` when it was given a list, or `recipient-is-a-test-user` when it was given a test user's address), a `limitKey` when a limit refused it, and a `flowKey` when the table's processing flow has no steps yet (`FLOW_NOT_AUTHORED`). It is null on a record that is not `failed`, and for a failure recorded before
this was kept. A record run stopped from outside names the keys of the steps that were running in its
`runningSteps`. Every key in `failure` is a step's: the failed `stepKey`, and in `refusedWrite` the
`stepKey` that wrote and the `readByStepKey` whose read went stale, with `readByFlowId` when that
step is a called flow's. A flow reading a record sees `processing`, not `failure`.

`record.enqueue-process` on a **failed** or **ready** record returns it to processing, with the
replay mode the step states, as part of the calling run's change set — so if that run fails, the
record is left exactly as it was. A pending record is queued as it stands; one being processed or
deleted is not queued, and the step answers `false`. A record run that queues a record is one
link of a chain: after eight record runs in a row each queuing the next, the step fails
(`RECORD_HANDOFF_DEPTH_EXCEEDED`), so two tables whose processing flows queue each other stop. A flow that sends failed records back reads `processing.attempts` to stop
after a few tries, and `processing.lastFailureClass` to leave alone a record whose failure was its
own data.

## A table's health

`GET /v1/tables` and `GET /v1/tables/{id}` carry `health`: how the processing of the table's
records went — `healthy` or `failing`, with `failingSince` and `countedFailures`, counting only
runs that failed for the flow's own reasons. A table is never paused. When many records fail at
once the project is told about the first and then in summaries, not once per record;
triggers (capability pack `triggers` — `GET /v1/capability-packs/triggers`) has the events, and `GET /v1/failed-runs?subjectKind=table&subjectKey=<key>`
lists the runs.

## What will bite you

- **Editing a type re-fires cached work, deliberately.** A type edit bumps the version of every
  step whose compiled schema depends on it — directly or through a nested chain — and that
  version is folded into the ingest cache key. So a type edit re-runs dependent cached ingests
  with no manual cache bust. Useful, and expensive if you did not expect it.
- **A type edit is a contract change for every endpoint and table it reaches.** An endpoint
  serves its flow as it is now, and a flow-backed table's processed fields follow the type in the
  same write; one whose callers meet a breaking change (a field removed or retyped, an input field
  made required) is refused until an admin names it in `acceptBreaks`, and a safe one (an optional
  field, a label) saves unasked. Read `contractChanges` in the dry run first: a table's row also
  says what the change does to its stored records ("A change to a table's processed fields").
- **Vector guards fail open.** An unreachable vector store does not block a save, so a save can
  succeed while the search half of your change quietly did not land.
- **A table is named by key in function config**, not by id — which is why a table rename
  rewrites every step's `with` that names it, in the same transaction.
- **A type lists every consumer that blocks its delete, and `usedByRelations` is one
  of them.** Alongside `usedByTables`, `usedByEventTypes`, `usedByConfigNamespaces` and
  `usedAsProfile`, a type reports the relations whose link properties it describes; a
  type any of them names answers 409 to a delete.

## How they connect to flows

- The record-creating function names a table **by key** (`with.table`), plus the value carrying
  the submission (its `data` setting). Flow-less tables are born ready; flow-backed tables start pending and are processed.
- A `text.generate` or `text.decide` step names its answer's type in `with.outputSchema`. That is the
  main link between the registry and a step; the save types the step's readers by it.
- A reference to a table _instance_ names the table by key too, and is deliberately
  invisible to the id-based delete checks.

## Related

- Flows & steps (capability pack `flows-and-actions` — `GET /v1/capability-packs/flows-and-actions`) — the flow a table binds.
- Search profiles (capability pack `search-profiles` — `GET /v1/capability-packs/search-profiles`) — what `uses.search` names: what is indexed, the model, splitting, and how searches find.
- Vocabularies (capability pack `vocabularies` — `GET /v1/capability-packs/vocabularies`) and Relations & links (capability pack `relations-and-links` — `GET /v1/capability-packs/relations-and-links`) — classifying and
  linking records.
- Authoring order (capability pack `authoring-order` — `GET /v1/capability-packs/authoring-order`) — the type comes first, and what a relation's
  declaration moves on the table.

<!-- field-ok: userInfo — a run-ambient value seeded by the engine, not a wire field -->
<!-- field-ok: renewMembers — an example step key a project would author -->
