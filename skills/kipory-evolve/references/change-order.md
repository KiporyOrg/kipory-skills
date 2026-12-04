# From a change request to a safe sequence

This file is the one home of each sequence. Each rehearsal route is in `rehearsals.md`, and what a
refusal or a cascade carries is in `refusals-and-cascades.md`. `SKILL.md` gives the short form of each.

## Start by classifying the change

| The request                                      | Class       | What it needs                                                                          |
| ------------------------------------------------ | ----------- | -------------------------------------------------------------------------------------- |
| add a field, a table, a flow, an endpoint        | additive    | dependency order, nothing else                                                         |
| add a **required** field to a table with records | narrowing   | widen → backfill → patch fixed inputs → narrow, four moves                             |
| change the steps of a table's processing flow    | re-run      | the edit saves; stored records keep what the old steps wrote until each is reprocessed |
| rename, move or remove a step                    | steps       | rehearse; one steps write that changes the step and its readers together               |
| rename a field or a table                        | rename      | ADMIN; the records move with the new name, and callers of the old one break            |
| change what is searchable                        | reindex     | rehearse; a `reembed` bills per record                                                 |
| remove anything                                  | subtractive | rehearse, expect a refusal naming dependents                                           |
| retire a term records carry                      | merge       | merge it into the term that survives, or archive it                                    |
| change what an endpoint takes or answers         | contract    | read `contractChanges`; an admin names each break in `acceptBreaks`                    |
| rename a flow's input or output                  | rename      | ADMIN; `renameInputs` / `renameOutputs` move every reader in the same write            |

Misclassifying is the usual failure. "Add a field" and "add a required field" look identical in a
request and are a create and a migration respectively. "Edit a step" and "edit a step of the flow
that already processed ten thousand records" look identical too.

## The sequences

### Additive

Dependency order, outside-in:

```
type → flow → table → endpoint → schedule
```

Each names one before it (a table names its processing flow in `flowId`), so the reverse
order is a save refused for naming something absent. The one loop — a flow that reads a table's
type, and the table that names the flow — is broken by creating the table without `flowId` and
binding it afterwards: `PATCH /v1/tables/{id} { flowId, version }`. A project document orders
all of it for you.

### Narrowing under live records

A table's stored records always fit its type. Removing a field records hold, making a field
required, or any other tightening stored records would break (a narrower type, a new `minLength`,
`enum`, `maxLength`, …) is refused 422 `TYPE_UNSAFE_FOR_TABLE`, and a table too big to check in time
is refused with `details.reason` `RECORDS_CHECK_TOO_SLOW` (change the type in smaller steps). So it
is widen, backfill, narrow — four changes, never one, in this order:

```
1  add the field as optional            → existing records stay valid
2  backfill it                          → the loop below
3  patch every schedule's and trigger's fixed inputs that feed the type
4  make it required                     → accepted, since every record now fits
```

**Two routes edit a type.** `PATCH /v1/types/{id}` (or the type under `types` in a
document) edits it alone. `PATCH /v1/tables/{id}` with `definition` edits it together with a
table of that type, in one save. Both judge every row that uses the type.

**A type an endpoint or a processing flow uses is also a contract.** An edit to it is checked
for every endpoint and table it reaches ("A change callers meet", below). Step 1 is safe: an
optional field added saves. Step 4 makes the field required, which breaks an endpoint that takes
the type as an input (its callers must now send it) and is safe for one that only answers it. So
rehearse step 4, read `contractChanges`, and have an admin send it with `acceptBreaks` naming each
endpoint it breaks — on the type PATCH, the table PATCH or a document alike. Schedules and
triggers are not in that check; step 3 covers them.

**Rehearse steps 1 and 4 before sending them.**

- Through the table: the table PATCH with `validateOnly: true` and the drafted `definition`
  (or the proposed `dataTypeId`) answers `derived.contract`, the field vocabulary it would give the
  table. Behind a published contract, the document plan is the rehearsal.
- Through the type: the type PATCH with `validateOnly: true` answers whether the edit is
  allowed, what it does to stored data, and `contractChanges` for the endpoints and tables it
  reaches. It is the same type
  either way, and an edit reaches every table, event and relation that uses it.
- Either way a tightening stored records would break is refused `TYPE_UNSAFE_FOR_TABLE`, and the
  answer names the flows, schedules and triggers the edit would break — the PATCH lists them under
  `leavesBehind`, the plan among its findings, each with `introduced`.

Step 3 is the fix for what the rehearsal of step 4 names: a schedule's or trigger's stored `inputs`
that would no longer fit its input's type is `SCHEDULE_INPUT_MISTYPED` / `TRIGGER_INPUT_MISTYPED`,
an error the narrowing introduces, so the rehearsal answers `ok: false` until step 3 is done. The
PATCH itself does not refuse on them; a schedule or trigger write that sends such a value is
refused with the same code.

### The backfill

One change set of up to 500 records a call:

```
GET  /v1/records?project=<node>&table=<type>&limit=100   ids and versions — every row carries `version`
POST /v1/records/bulk   { project, items: [ { id, version, merge: { <the new field>: … } }, … ] }
```

- `merge` sets only the keys it names (`null` removes one), so no record has to be read whole first.
- Every item is judged before anything is written; one refused item refuses the bulk, and
  `details.issues[].path` names it (`items.<n>`, with the item's own code — a stale `version` is
  `RECORD_VERSION_STALE`: re-read that row and resend).
- `validateOnly: true` rehearses it.
- A bulk re-indexes but never re-runs the processing flow.

A flow can do the same write for up to 100 records a run: `record.query` over the table (`limit` up
to 100, filtered to the rows still to change) → an `each`
over its `records` whose steps hold the `record.update` (`maxItems` caps the elements). Past 100, run it again and the filter picks up the rest (`kipory-data`).

### A change callers meet

Every design write — a type, flow, endpoint, table, query or selection, on its own route or in a document, a
rename, a checkpoint restore, (dis)connecting the end-user profile type, creating or
deleting a config namespace (they reshape `kipory.UserInfo`, `kipory.ProjectInfo`) — is checked for each endpoint and flow-backed table it reaches: what
their callers meet, before and after the write. An endpoint answering a query or a
declared `answer` takes its items live from its query or selection: an edit of either, of a table,
type or relation it reads, its flow's steps or `answer.list` reaches it. Labels are no change (`title`, `description`,
`examples`, field order, `x-record-ref`). The side decides:

- **safe**: an optional input, output or field added; an input made optional or accepting more (a
  value kind, an allowed value, `null`); an output made required or giving fewer kinds or allowed
  values; any limit loosened; an output's limit tightened.
- **breaking**: a required input added; anything removed; a value kind replaced; an input made
  required, or accepting fewer kinds or allowed values, or a limit tightened; an output made
  optional or giving more kinds or allowed values (`null` included); any difference the check cannot
  classify (`pattern`, `default`, …).

1. **Read `contractChanges` in the dry run first** (`validateOnly: true`, or the plan): one row per
   endpoint, tool or table whose contract moves, by `key`, its `verdict`, each change (side, `path` from
   where the caller meets it, before, after, rule, a message) and `mustAccept`.
   `permissions.mayAcceptBreaks` says whether your key may accept.
2. **No row breaks**: send it. It saves for an editor too.
3. **A row breaks**: look for the safe way first — the new input optional, the old output kept
   beside the new one, widen before you narrow.
4. **Only an admin of the project may break it.** An editor key is refused
   `403 CONTRACT_BREAK_FORBIDDEN` whatever `acceptBreaks` names, and `details.requiredRole` names
   the role. (A name that is no such row is refused `422` before the role is asked, in a
   document's apply too.)
   Retrying will not help: ask for an admin, or change the write.
5. **Name each break on purpose**, by key: `"acceptBreaks": { "endpoints": ["create-loan"] }`
   (`tables`, `tools`, `pages`). A document states it once, at its top level, never on a row. Without it,
   an admin's write on a row's own route gets `409 CONTRACT_BREAK_NOT_ACCEPTED`, whose
   `details.fixes` names every breaking row. A document's plan answers the same as a
   `CONTRACT_BREAK_NOT_ACCEPTED` finding with that fix, and its apply answers
   `422 VALIDATION_FAILED` (`details.reason: DOCUMENT_APPLY_FAILED`), the finding in
   `details.plan.diagnostics`.

`kipory plan` prints `contract <kind> <key>:` for each row, each breaking change under it.

A refusal writes nothing; in a dry run it is an error finding with `ok: false`. A name that is no
row is `422`; one the write does not break saves and comes back in `acceptBreaksNotNeeded`.
Nothing is stored; there is no accept-all. An admin may apply a plan an editor made. Every caller of an accepted endpoint meets the change at once.

### Editing the processing flow of a table that holds records

A step added, removed or re-configured in a table's processing flow saves like any steps write —
unless it changes the flow's `inputs` or `outputs` (the contract class above), which can
hide stored values (`refusals-and-cascades.md`). What the
edit does not do is touch a stored record:

- **Records processed from now on run the new steps.** That includes a record created after the
  edit and one queued again by `record.enqueue-process`.
- **Records already processed keep what the old steps wrote** — their fields, their terms, their
  vectors. Nothing re-runs them: `GET /v1/tables/{id}` (`recordCount`) is the number the
  edit left behind.
- **To bring one forward, reprocess it**: `POST /v1/records/{id}/reprocess`. It clears what the
  earlier run derived and runs the flow as it is now. It is charged like the record's first
  processing — nothing is answered from a cache and every model call is billed again — so reprocess
  one record, read its result and its spend, then decide how many more are worth it (they go
  together with `POST /v1/record-reprocesses`). See `kipory-data`.
- **A retry after the edit is not refused.** Every re-run of a record runs all of the flow's steps
  again, on the flow as it is now; nothing is carried over from the attempt before the edit.

So the sequence is: take a checkpoint, run the flow's eval suite once for a baseline, make the
edit, preview it on one input with `apply: false` (`kipory-build`), reprocess one stored record and
read it back, then reprocess the rest or leave them — and say in your report which you chose,
because a project whose old and new records were written by different steps looks inconsistent to
whoever reads it next.

### Subtractive

Reverse dependency order, inside-out: delete the leaf, then what it hung from. Rehearse a flow
delete with `DELETE /v1/flows/{id}?validateOnly=true` — it deletes nothing and answers the delete's
own verdict and `derived.dependents`, everything that holds the flow — or with a document plan.

```
delete the endpoint → delete the schedules and triggers → unbind the type (flowId: null) or delete it
  → re-point resolvers and invoking flows → delete the flow
```

A flow delete is refused (`409 FLOW_HAS_DEPENDENTS`) while anything names it:

- an endpoint, or a trigger;
- a schedule, **disabled ones too** — delete it or re-point it with
  `PATCH /v1/schedules/{id} { flowId, version }`;
- a table bound to it (`flowId`);
- a vocabulary resolver;
- another flow's `flow.invoke`.

The refusal counts each kind, and `GET /v1/projects/{nodeId}/connections` names the rows. Every
delete in this sequence has a dry run (`?validateOnly=true`); ask each before sending it. A delete
that is refused has told you the order was wrong.

A flow delete takes its checkpoints and its `<flowKey>-contract` eval suite (cases and runs) with
it: export the project first if you may want the flow back. Other suites over the flow stay and
fail until you re-point them.

⛔ Never send `validateOnly` in a JSON body to a delete, and never to a delete whose route reference
does not list it: such a delete has no rehearsal, and a deployment older than these files may
ignore the flag and **delete** (`200 {"deleted": true}`).

### A rename

Rehearse, then commit. Four different things move like a rename:

**A step's key.** A step's key is also the name its value is read by, so renaming it renames a
value: write the step under its new key and every reader re-pointed in ONE write — a whole-list
`PUT /v1/flows/{id}/steps`, or one document — rehearsed first with `validateOnly: true`. Find the
readers with `GET /v1/flows/{id}?include=reads`. A reader left on the old name is refused at save
(`STEP_READS_UNKNOWN`), so a half-done rename never saves. A step whose value a `return` step gives
is renamed the same way: the `return` is one of its readers, and the flow's outputs keep their names.

**Moving or removing a step** is a step edit: `POST /v1/flows/{id}/steps/edit` with
`{move: <key>, after: <key>}` or `{remove: <key>}`. A removal is refused while a later step still
reads its value, unless the same batch changes those readers; a move that puts a reader above the
step it reads is `STEP_READS_LATER`. The batch saves whole or not at all, and the answer's `changes`
lists each step by key (`added`, `removed`, `changed`, `moved`). A document plan diffs a flow's steps
by key the same way, a moved step as a `move`.

**A flow's own input or output** is what its endpoints' callers meet. `PATCH /v1/flows/{id}`
with the new `inputs` or `outputs` is checked like any contract change ("A change callers meet",
above): a new output with a new name saves, and a removed one breaks every endpoint that answers
it until an admin names those endpoints in `acceptBreaks`. Once it saves, every client of the
endpoint sees the new key at once. That PATCH may send `outputs` alone; the inputs stay as stored
(and the same the other way round).

**Renaming one** is its own statement, not a removal plus an addition. Send `renameInputs` or
`renameOutputs` (old name to new) on `PATCH /v1/flows/{id}`, or on the flow's row in a document; it
needs ADMIN. On the PATCH you may leave `inputs` / `outputs` out and the stored name moves; a
document row states them as they read after the rename. In the same write the platform moves every
place that names it:

- the flow's own steps: each read of the input (paths, expressions, templates, `if` tests, `each`,
  `repeat`), and for an output the keys of its `return` steps;
- every flow that calls it: the key under the call's `inputs`, and each read of `<call>.<output>`;
- the flow's own `serialize.key`, for an input;
- the endpoints bound to it: input bindings, `responseBody`, `statusOutput`,
  `headers`, `redirect.location`, `delta` and the retry settings;
- its schedules' and triggers' stored `inputs`, its eval cases (`inputs`, `expected`, assertions),
  and the checkpoints of the flow and of its callers, so one taken before the rename still restores.

The answer's `renames[]` lists each place moved (`references`), and its `version` and `touched` are
the versions after every move. Know these first:

- **An endpoint bound to the flow** is checked like any contract change. `renames[].exposures`
  says what the endpoint's own callers see change: a body field read `from: "body"` is named
  after the input, and an answer with no `responseBody` carries every output under its name, so
  for those callers the old name is removed and a new one added — a break, named in
  `acceptBreaks` (the rename already needs ADMIN). A query parameter keeps its name (the binding
  becomes `query.<old name>`), so callers see no change and nothing needs accepting.
- **A calling flow that passes the call's whole value on** (`out: {r: priced}`, `$p := priced`),
  reads it through a filter, or reads the whole set of values, may spell the output through another
  name. Each occurrence of the old word left in an expression, a template or a path of that flow is
  a candidate in `renames[].candidates`, and the write is refused `RENAME_CANDIDATE_UNRESOLVED`
  until you name its step in `keepExpressions` (leave it) or, for an expression or a template,
  `rewriteExpressions` (take the proposed text). A path is kept, then changed with a steps edit.
  An eval assertion that reads the run's `output` (or, for an input rename, its `inputs`) through a
  filter or whole is a candidate too, kept as `<suite>.<case>`. Name a step as the candidate's
  `path` lists it: a step the same document gives a new key keeps the key the plan listed. Rehearse
  with `validateOnly` to read them.
- **An input the platform fills by its name** has nothing for the rename to move, and is refused
  `RENAME_NAME_TAKEN`: a `record.query` step's query param or paging input, a trigger's `event`
  and `trigger`, the inputs of a flow that scores an eval suite. So is a new name a step or a block
  of the flow already gives a value under (a step's key, an `each`'s `as`, a `repeat` variable).
- **A flow a table processes its records with** is refused `RENAME_FLOW_PROCESSES_TABLE`: the table
  feeds each input from the record field of the same name and stores each output under its name.
  Change the names without the rename (a removal and an addition) and reprocess; an input under a
  new name needs a record field of that name.
- **Eval history.** A case whose `inputs`, `expected` or assertions moved has no earlier run to
  compare with on its next run.

The inverse rename is the undo: settle the same candidates on the way back. A binding it rewrote
as `query.<old name>` stays written that way, and behaves the same.

**A table's key and fields** rename with their records: a table's new `key` (its PATCH, or its
row stated by `id` under the new key in a document) or a type's `renameFields`. Both need ADMIN.
The plan's `renames[]` lists the references rewritten, the expressions you settle (change each in
the same document, or name its step in `keepExpressions` to keep it or, for a field rename, in
`rewriteExpressions` to take the proposed text) and the exposures: a caller still using
the old name gets no alias. The inverse rename is the undo (the `tables-and-types` pack).

### Retiring a term records carry

A term's key never changes, and a term assigned to records cannot be deleted
(`TERM_DELETE_HAS_ASSIGNMENTS`). Nor can a term that is the parent of others or the canonical of
aliases. Two ways forward:

- **Two terms mean the same — merge.** `POST /v1/terms/{id}/merge { targetTermId, version }`, on
  the term you do not want. Every assignment moves onto the target in the same write, and the
  source stays as an alias (`aliasOfId`) carrying none, so its text still resolves — to the target.
  A delete then accepts the alias; keep it while any record's source value or any caller's filter
  still spells its key. A merge has no undo.
- **A term that should not be used any more — archive.** `PATCH /v1/terms/{id}` with
  `status: archived` and the term's `version`. It stays on the records that carry it, and nothing
  new is assigned to it.

A merge refuses: a merge into the term itself, a target in another vocabulary, an archived target, a
target that is already an alias, a source that other terms alias, and a source and target under
different parents.

Candidates a supervised vocabulary coined are the same rows with `status: candidate`: admit one with
`status: active`, merge its twins into it, archive the rest.

### Removing through a document

A document plan is the rehearsal for a removal that spans rows, and for a delete with no
rehearsal of its own. What to know before writing one:

- **A delete row holds `delete` and optionally `id`, nothing else.** Turning an exported row into a
  delete by adding `delete: true` is refused `DOCUMENT_DELETE_WITH_FIELDS` on that row, and the
  plan stops at that finding with nothing else judged — replace the whole row.
- **A cascade is reported whether or not your document names the row.** Delete a table
  inside a full export that still states a relation naming it, and that relation is in
  `changes` on its own path as a `delete` with `because: "cascade"`, not as `unchanged`.
- **A plan's `changes` are not the apply's write order**, and the ids a plan shows for creates are
  from its rolled-back attempt; the apply mints its own.
- **The table pins still hold.** A table with records refuses a re-pointed type and an
  ownership change exactly as its own PATCH does, and the finding lands on the row's path in your
  document. A change of its `key` is a rename: its records move with it.

One apply can do each of these, so a cleanup needs no second document and no hand-made `DELETE`:

- **Drop or rename a config key.** Remove the key from the `*Config` type and state that
  namespace's `values` without it, in the same document. The type is judged against the values the
  document writes, not the stored ones; leave the namespace out and the stored value still refuses
  the type with `TYPE_UNSAFE_FOR_PROJECT_CONFIG`.
- **Retire a config namespace with its type.** `project.config.<namespace>: { delete: true }` beside
  `types.<Type>: { delete: true }`. The namespace's delete row states nothing else; its flows then
  read nothing under that namespace.
- **Delete a flow together with the flows that call it.** Every caller the document also deletes
  goes first, whatever order the document lists them in. A caller that stays refuses the called
  flow's row with `FLOW_HAS_DEPENDENTS`, naming the caller by its key.

## Before you start, and after you finish

**Before.** Take a checkpoint if a flow is involved — it is the only rollback the platform offers.
Export the document (`GET /v1/projects/{nodeId}/document`) and keep it — and, if a relation
may go, its links (`GET /v1/links?project=<node>&relation=<key>`), which no export carries.
Re-applied later, that export is the rollback: a schedule or trigger it re-creates keeps the `enabled` it recorded.
Read `GET /v1/bootstrap` so you know what the project holds, then `GET /v1/tables/{id}` for
each table you touch — its `hasRecords` and `recordCount` (the bootstrap rows omit them) say which
changes are migrations — and note the `structureVersion` you are starting from. (`GET
/v1/projects/{nodeId}/usage` is spend, not inventory.)

**After.** Re-read `GET /v1/bootstrap` and confirm the digest moved. Run the flow's health check.
Re-run the eval suites (`kipory-prove`) and treat new failures as a question, not a
verdict: some are the change working as intended and need re-baselining, some are the change
breaking something you did not mean to touch. Deciding which is the whole job, and nothing can
decide it for you.
