<!-- generated: kipory-skills references · source: the deployment's capability packs (`GET /v1/capability-packs`) · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Capability pack — Relations & links

> **Source of truth for facts:** endpoint paths & request shapes → live `GET /v1/openapi.json`.
> The declaration half rides on the table, so its wire form is the table's. This pack
> carries judgment, not field lists.
>
> **Format 12 names:** a relation's declaration names its holding table `table` (it was `tableKey`).

## Read this first

⛔ **What does not exist is a WALK of any depth.** The per-relation link read takes one hop and has
no `depth` parameter, and recursive traversal is out of scope. What does exist is a read that
BRINGS linked records with each record, two levels deep: `linked` on a flow's `record.read`
and `record.query`, and on `POST /v1/records/query`. "Each book with its author and
the author's publisher" is one step, not a loop of calls.

Links themselves arrive on more than one surface, and picking the wrong one is where the cost goes:

- `GET /v1/records/{id}/links/{relationKey}` — one record, **one relation** per call. The narrowest
  read, and the only one that reaches a `join-record` relation.
- **Inside a flow**, `linked` on the record reads brings the linked RECORDS themselves, with their
  fields, per named linked read ([below](#linked-records-in-one-read)). Separately, the record read and
  list functions can carry a record's raw links per row (`include` with `links`: ids and properties, every
  relation at once), and the list and count functions can keep only rows that carry a link.
- **Over HTTP**, the project's links sweep (`GET /v1/links?project=`) anchored on a record
  (`record=`) returns its links across every relation in one call.

So "show this record and its neighbours" is one call on the surfaces that expand, not one call per
relation. Reach for the per-relation walk when you want exactly one relation, or when the relation
is join-backed.

## What it is

A directed link between two records. Most links exist **because a record's own stored data says
so**; the rest exist because somebody stated them. Which of the two produced a link is stamped on
it and governs everything that can happen to it afterwards — see
[Three producers](#three-producers-and-they-behave-differently).

Three things are authored and one is derived:

- **A relation** is the definition of a kind of link: a key, a label, a direction, a producer,
  optionally a cardinality, and optionally a type for the link's properties.
- **The ends** say which pairs of tables a relation connects. A relation states one pair as
  `from` and `to`; several go in `between: [{ from, to }, …]` instead, never both — on the
  relation's routes and in the project document alike. A pair is just relation, from table and to
  table, so there is nothing to update on one: you add or remove pairs by restating the ends.
- **The source field** names **which field's reference feeds the relation**. In the project
  document it is the relation's own `from: <table>.<field>` — or
  `from: { field: <table>.<field>, onTargetDelete, unresolved, scope, element: { ref, filters } }`
  when it needs options, `element.ref` when the field is a list of objects. The table's link use,
  its read-only `relations` section and `producer: field` are all derived from it (a join relation
  is declared by `join` in its table's `uses`). This is the part that actually makes links.
- **The link itself** is derived for a `field` relation — you never write one directly. `field` is
  the only producer whose links you never author: a `curated` link is asserted directly, and a
  `join-record` relation writes no link at all, because the join records ARE the links.

```yaml
relations:
  grown-by:
    label: Grown by
    description: The farm a box's produce came from.
    from: box.farmId # the field whose reference makes the link
    to: farm
    cardinality: many-to-one
  tagged:
    label: Tagged
    description: Stated by hand.
    producer: curated
    from: note # curated, or made of join records: names tables only
    to: topic
```

⭐ **A relation with ends but no source field produces nothing.** Until a table declares a field feeding it, the
relation is legal, listed, and doing nothing. That state is _reported_ rather than refused — the
previous generation of this system had a silent version of exactly this, and a whole set of
relations could look healthy while producing no links at all.

⛔ **A relation with NO ends is a different case, and it is refused outright**: it would be a
definition that applies to no tables and can connect nothing. Three rules keep it out:

- `POST /v1/relations` **requires** its ends (`from` and `to`, or `between`). The relation and its
  pairs are written in one transaction, so nothing is lost by requiring them.
- `PATCH /v1/relations/{id}` restating the ends **cannot drop the last pair**: `409
RELATION_NO_ENDS`. Delete the relation if that is what you meant.
- Declaring a field that feeds a relation with no ends is refused rather than warned.

⭐ **A relation that nonetheless has no ends is still editable.** A PATCH that omits `from`, `to`
and `between` keeps the ends as they are, so a label or properties-type edit is never refused for
the missing pair. Restating the ends is the repair, and it is never blocked.

## The model in one paragraph

Field-derived links are produced **inside the record write, in the same transaction as the record**.
Writing a record re-derives that record's declared links and supersedes its own previous ones. There
is no link flow, no queue, no model call, and no confidence score — a field either holds a reference
or it does not. Because it is transactional, a link cannot outlive a rolled-back write, and there
is no window where the record is saved and its links are not.

## Three producers, and they behave differently

- **`field`** — the link is a projection of stored data. The declaration is the truth and the rows
  are derived, so they are **reconciled**: a rewrite recomputes the set and hard-deletes what the
  field stopped saying. There is nothing to retract, because there is nothing the field does not
  already decide.
- **`curated`** — somebody stated the link, either over
  `POST /v1/records/{id}/links/{relationKey}` or from one of your own flows. **The
  assertion _is_ the fact**, which changes every operation on it: removal is **expiry, not
  deletion** (`DELETE /v1/records/{id}/links/{relationKey}/{peerRecordId}` stamps an end time and
  keeps who asserted what, and when), nothing reconciles a curated relation, and cardinality is not
  enforced — assertions arrive one at a time from different people, so a limit could only ever be
  checked against whatever happened to have arrived.
- **`join-record`** — the table IS the link. No `Link` row is ever written: a
  traversal resolves against the join table's records instead, and a link's properties are that
  record's own fields. Cardinality is **not enforced here either**, and for a sharper reason — there
  is no link write at all, so nothing on any path could count a degree. The platform refuses one
  rather than storing a limit nobody applies.

⭐ **A curated link is scoped to the actor who asserted it.** Two people asserting the same pair are
two links, and each may retract only their own. There is deliberately no operation that removes
links by endpoint alone.

Both ROUTES above need EDITOR on **both** ends, and both refuse an unresolvable end identically — so
a refusal cannot tell a caller whether the far record exists.

⭐ **A flow states one under a label you choose.** The two functions are `record.link-assert` and
`record.link-retract`; a step running either takes `sourceRecordId` (the record the link runs FROM)
and `targetRecordId` (the one it runs TO) in `with`, so which value goes where decides which way a
directed link points. Each takes a record ID: after a `record.create` step, read `<key>.recordId`,
since a whole receipt there is refused when the flow is saved.

```yaml
- key: credit
  function: record.link-assert
  with:
    relationKey: grown-by
    actor: harvest-import
    sourceRecordId: box.recordId
    targetRecordId: farm.recordId
```

Assert answers `stated` or `refused`, and a refusal also leaves a `LINK_REFUSED` warning on the step
in the run, since the step itself still finishes; retract answers `retracted` or `not-found`, and
finding nothing to take back is an ordinary answer rather than a failure. Give the stating step an
`actor` label and the step that takes links back the SAME label, and the second reaches exactly what
the first wrote — never a link a person made by hand, and never another label's. That scoping is why
the label matters more than it looks: it is who is allowed to take the link back. A flow can never
reach a person's link, and cannot learn one is there — finding nothing to take back and finding
somebody else's are the same answer.

⚠️ A flow-stated link carries **no properties**. The route above takes a properties bag and these
functions have no such setting, so a relation whose meaning lives in its bag is stated from the
route rather than from a flow.

## When you need it — and when you don't

- **Against a vocabulary.** Use a vocabulary (capability pack `vocabularies` — `GET /v1/capability-packs/vocabularies`) to classify a record against a set
  of _terms_. Use a relation when the other end is a **first-class record** — article to author,
  claim to source.
- **Directed or symmetric.** Directed makes each pair's `from` and `to` an ordered pair. Symmetric makes
  them unordered, and the write sorts them so one unordered link has exactly one spelling.

⛔ **A symmetric relation may not name a "one" side.** `many-to-one` is refused on one
(`RELATION_CARDINALITY_UNORDERED`); `many-to-many` and no cardinality at all are both fine.

⚠️ **The values are kebab: `producer` is `field`, `join-record` or `curated`; `cardinality` is
`many-to-one` or `many-to-many`** — on the relation's routes, in `GET /v1/bootstrap` and in the
project document alike. The camelCase spellings a message may still quote (`joinRecord`,
`manyToOne`) are refused on every write. `GET /v1/links` spells each link's `producer` (`links[]`)
the relation's way too. A link's own `origin`, on the records routes and on each `/v1/links` row, is
a different field and keeps its own spelling.

<!-- field-ok: joinRecord — the REFUSED old spelling of a `producer` value, named only to say it is refused -->
<!-- field-ok: manyToOne — the REFUSED old spelling of a `cardinality` value, named only to say it is refused -->

⛔ **There is no one-to-one cardinality.** Nothing limits how many links point INTO a target: every
write path plans one source's links at a time. `many-to-one` is the closest there is.

The pair-sorting a symmetric relation does is why: the degree count runs on the STORED `source`,
which after the swap is whichever record id happens to sort lower — so the limit would fall on an
arbitrary half of the pair. Two records with the same data would get different limits. Make
the relation directed if one end really is the "one".

- **Which producer.** `field` means the link is a projection of stored data — the field is the
  truth and the link follows. `curated` means somebody asserted it and nothing derived may retract
  it. `join-record` means a table IS the link, and no link row is written at all. Choose
  `field` whenever the relationship is already in the payload.

## The sequence

```
POST  /v1/relations        the kind, its ends AND its declaration — one call
  … write records as usual; their links are derived by the write …
GET   /v1/records/{id}/links/{relationKey}   walk one hop
```

Creating a relation is deliberately wide: it writes its ends atomically, and **they are
required**, so a relation is never born connecting nothing. The ends name tables by **key** —
`"from": "recipe", "to": "ingredient"` for one pair, `"between": [{ "from": "recipe", "to":
"ingredient" }, { "from": "menu", "to": "ingredient" }]` for several — and `from` may name the
feeding field instead (`"from": "recipe.ingredientIds"`). There is no `pairings` key on the body.
The key is lower-case kebab; it can be renamed while links exist (see
[Renaming a relation](#renaming-a-relation)).

**What a read carries.** `expand=ends` on a relation read adds `ends`, one entry per pair of tables,
and the create's echo always carries it:

```json
"ends": [
  { "from": "recipe", "to": "ingredient", "id": "…",
    "deleteRefusal": { "code": "RELATION_END_PINNED_BY_LINKS", "message": "…" } }
]
```

`from` and `to` are table keys (on a `symmetric` relation the two are interchangeable); `id` is the
pair's own id; `deleteRefusal` is why removing that pair would be refused right now — one of the
refusals below, in the words the write would answer with — or `null`. It is present on a read of
ONE relation (`GET /v1/relations/{id}?expand=ends`, the create's echo, an update's echo that passes
`expand=ends`) and absent on the list, `GET /v1/relations?project=…&expand=ends`, because judging
every pair there means counting every live link in the project. The live links are counted when
you read, so a link written in between can still make the removal refuse, with that same sentence.
⚠️ `expand=pairings` is refused 422 — `pairings` is now `ends`.

**Adding or removing a pair.** Restate the ends whole: `PATCH /v1/relations/{id}` with the new
`from` and `to`, or `between` (with your `version`), or the relation's ends in the project document. A
pair you leave out is removed; a pair you add is written. Removing a pair needs ADMIN, and is
refused while it stands in the way: live links on it (`RELATION_END_PINNED_BY_LINKS` — ANY pair,
not just the last, because removing it would strand those links; remove them first, or delete the
relation), the relation's last pair (`RELATION_NO_ENDS`), or a table still declaring through it
(`RELATION_INVALID`). A `symmetric` relation that declares the same two tables both ways round
refuses either ordering too while links stand on the pair. There is no separate pairs resource.

### `declaration` — the producer's own half, in the same transaction

The create body takes an optional `declaration`, spliced into the named table's `relations`
inside the relation's own transaction. **Three** arms, and which one is legal follows from
`producer`:

```jsonc
// producer: "field" — name a field the type already has
{ "declaration": { "table": "post", "produces": { "source": { "family": "submission", "field": "sourceId" } } } }

// producer: "field" — have the field WRITTEN for you, in the same transaction
{ "declaration": { "table": "post", "generate": { "field": "sources" } } }

// producer: "join-record"
{ "declaration": { "table": "subscription",
                   "joins": { "from": { "family": "submission", "field": "spaceId" },
                              "to":   { "family": "submission", "field": "sourceId" } } } }
```

A field reference's `family` is one of `submission`, `processed` or `system` — the fields the
record stores. There is no `derived` family; a reference naming it is refused.

⭐ **`generate` is the link bringing its own field.** The other `produces` arm names a property that
already exists, which made one link two jobs: model a reference field on the table, then come back
and point a relation at it. This arm inverts it — the property is composed and written beside the
relation and its ends, so the whole link lands in one call.

The generated property is exactly what a `recordRef` compiles to, as a list:

```jsonc
{
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "ref": {
        "type": "string",
        "minLength": 1,
        "x-record-ref": "<the pair's `to` table>",
      },
    },
    "required": ["ref"],
    // Open, so a properties type declared later has somewhere to put its
    // values without changing a field whose records already hold data.
    "additionalProperties": true,
  },
  "x-owned-by-link": "<the kind's key>",
}
```

⛔ **The element is an OBJECT with a `ref`, not a bare string, and the difference is
load-bearing.** An array of plain strings is not a shape either half of the platform supports:
the declaration validator's flat arm requires the field's own branches to be `string`, and the
producer reads `typeof value === "string"` and takes ONE target. A create generating that shape
came back `RELATION_SOURCE_FIELD_TYPE` — measured against a live API. The two shapes that exist are
a scalar string (one target) and an array of objects read through an `element` source (many); a
link usually means many, so a generated field is the element form. Write records against the
element shape, or your links are silently absent.

`x-owned-by-link` names **which** link decides the field's definition, which is what a reader needs in
order to go and change it. ⚠️ It is not a lock — nothing refuses a later hand-edit of the property,
and a field-level permission is not built.

⛔ **No `readOnly: true` is written beside it**, and the type registry refuses a keyword that names
no reader. To tell that a link owns a field, read `x-owned-by-link`.

⛔ **`generate` requires exactly ONE pair of tables, and the holder must be that pair's `from` table.**
The annotation `x-record-ref` holds a single string and every reader of it checks presence rather
than value, so a two-target generated field would carry an annotation that is a lie for half its
rows with nothing to catch it. Both refusals are `TABLE_RELATIONS_INVALID`. Model the field
yourself and name it as `from: <table>.<field>` when a relation needs several pairs.

⛔ **The name goes through the platform's own field-name rule.** A type's property
names become API resource keys, so they must be letter-led alphanumeric (`^[a-zA-Z][a-zA-Z0-9]*$`)
and must not collide with one of the reserved system field names every record already carries.
Both come back as `VALIDATION_FAILED` carrying
`TABLE_CONTRACT_UNDERIVABLE`. ⚠️ It is the same rule, and the same refusal, that guards a
field added through `PATCH /v1/types/{id}` — the create checks it explicitly rather than
inheriting it, because it writes the type inside its own transaction. A name like `$%^` was
accepted and written before that was closed.

⛔ **It is additive and refuses a name that is taken.** A property that already exists is never
merged into — the name comes back as a 422 rather than silently retyping a field whose records hold
values. This is the same rule the type write path enforces from the other side, where removing a
declared field from a type with records is refused outright (`TYPE_UNSAFE_FOR_TABLE`,
_"Add fields instead"_) — so a generated field can be created and not un-created by the same door.

⚠️ **It resyncs three sections, not two.** The relation lands in `relations`, the declaration in the
table's section, and the field in **`types`** — a client told about only the first
two would resync a table whose declaration names a property its cached type has never heard
of.

⭐ **It splices; it never overwrites.** One table may declare several links, and `relations`
is a single object — so the create reads what is there, folds this relation's entry in, and writes
the whole thing back. Neighbouring declarations survive, and a `produces` entry for the same
relation is replaced rather than doubled.

⛔ **A table is one link or none.** A `joins` declaration naming a table that is already
another relation's link is refused (`TABLE_RELATIONS_INVALID`) rather than spliced over — there
is no value that honours both, so it cannot degrade to a warning.

⚠️ **Omitting it is legal, and for a `join-record` relation it is a trap.** A `field` relation with
no declaration produces nothing and says so; you can add one later in the project document — the
relation's `from: <table>.<field>`, or `join` in the join table's `uses` (see the
tables pack (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`)). A **join relation
has no link rows to fall back on** — until its table declares `joins`, every traversal resolves
nothing, while the relation is listed and its ends are right. Send the declaration with the
create.

⭐ **A source field is TYPED by the relation.** When the relation's ends name exactly one target for the
declaring table, saving it stamps `x-record-ref` with that target onto the field's schema
property — so a plain string that holds ids becomes a typed reference by being used as one, and
`RELATION_SOURCE_FIELD_UNTYPED` stops applying. A marker already there naming a DIFFERENT table is
refused (`USES_MARKER_DISAGREES`) rather than overwritten; a relation with several targets leaves
the field unmarked.

⚠️ **The relation is implied, not spelled.** The stored `produces[]`/`joins` shapes each carry a
`relationKey` because they live in a list on the table; here it is the relation being created, and a
second spelling could only disagree with it.

## Walking a link

`GET /v1/records/{id}/links/{relationKey}` returns the peers, one hop, with the direction resolved
for you — you get _the other end_, never a raw pair you have to work out which side of. It takes a
`direction` of `outgoing` (the default), `incoming` or `either` — any other word is a 422, and a
symmetric relation ignores it, its stored pair being canonical rather than meaningful — so walking
from the target of a relation back to its sources is `?direction=incoming`. It also takes a
limit, whether to include expired links, and an ordering by one of the relation's declared link
properties. Each link names its peer by id — `peerRecordId`, beside its `direction` and `origin` —
and carries none of the peer's fields: read the peers in one call with
`GET /v1/records?project=<node>&id=<peerRecordId>&id=…` (up to 100 ids), adding `table` and
`fields=<name>` when you need fields that are not the table's columns.

Three behaviours worth knowing before you debug an empty answer:

- **`limit` is yours to set, within a platform ceiling.** It defaults to **50** and is capped at
  **500** per page; asking for more is a 422. A record with more links than one page pages: pass
  the answer's `nextCursor` back as `after`.
- ⚠️ **An unknown relation answers 200 with no links, not 404.** **So an empty list is not evidence
  the record has no links** — check the relation exists before concluding anything.
- **The 404 that does exist is for the record**, and it fires before any link is read — so an
  absent record stays distinguishable from a record with no links of that relation.

**Ordering is ignored, not refused, when the relation declares no link properties.** The response
says which ordering actually ran, so an ignored request is visible rather than silent — read it
rather than assuming the sort you asked for happened.

### Filtering on the data a link carries: the `where` clause, the `count` request

A source field that is a list of objects may name `element.filters` on the relation's `from` — the
sibling properties to carry on the link AND to filter on. Each named property is
stamped into an indexed link column, and two clauses read those columns:

- `?where=<prop>:<op>:<value>` — repeatable; several clauses AND. Ops: `eq`, `ne`, `in`, `lt`,
  `lte`, `gt`, `gte`. `in` takes a comma list. The value is typed by the filter's column — an ISO
  instant for a date filter, a number for a number filter, `true`/`false` for a boolean — and a
  value that cannot be typed is a 422. A list-valued property is matched on its FIRST element only,
  because one column holds one value. ⚠️ `ne` matches a link that CARRIES the property with another
  value; a link without the property is unstamped and is not returned.
- `?count=<prop>` — the response carries `counts: { value → n }` for the record's links of that
  relation, computed on the stamped column without loading peers and independent of `limit`. Keys
  are the stamped values as strings. Links that lack the property are not counted under any key. At
  most 500 values come back, largest counts first; `countsTruncated: true` says there were more —
  so counting a near-unique property (an instant, free text) on a busy record is a truncated answer,
  not a complete one.

Both work on the per-relation walk (`GET /v1/records/{id}/links/{relationKey}`) and on the project
sweep (`GET /v1/links?project=…&relation=K&where=…`).

⚠️ **A property nobody declared is a 422 `LINK_FILTER_UNDECLARED`, never a scan.** This is the one
run-time refusal in the vocabulary: a read is never saved, so nothing could validate the clause earlier.
Check the relation's `linkFilters` map (on the relation read) before you offer a property to filter
on.

- **A symmetric relation matches on either side.** Both endpoints may have declared the link with
  different property values; a `where` clause matches if EITHER producer's row matches, and each
  returned link carries `matchedBy` — the producer key of the row that matched.
- **Retracted links are excluded** from a `where` clause and from a `count` request unless
  `includeExpired=true`, the same default the plain walk has.
- **The relation reports its restamp state.** `linkFilters` is the relation's
  `{ property → column }` map, derived from every table filtering on it and read-only on the
  relation. When a table save changes it, `linkRestampPending` is true and `stampedLinkFilters`
  holds the map the rows are still stamped for; clauses are resolved against `stampedLinkFilters`
  until it clears. A property present in `linkFilters` and absent from `stampedLinkFilters` is one
  you cannot filter on yet.
- **Not here: a clause into the peer record's own fields, and OR across clauses.** A `where` names a
  property of the LINK. "Peers whose own field is X" is a query with an `link` clause and `peer`
  (Tables & types (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`)), not this read, and two
  `where` clauses are always AND.

## Who uses a relation

`GET /v1/projects/{nodeId}/references?of=relation:<key>` lists every step that follows the
relation (a `record.query` clause, a link filter, a linked read — role `traverses`), every
`record.link-assert` / `record.link-retract` that writes its links (`links`, `unlinks`), and the table
declarations that carry it (`declares`). Ask it before you delete or rename a relation: a relation
nothing traverses is one no flow will miss.

## The clause everything else rests on

⭐ **Supersession is scoped to the producer, never to an endpoint.** Rewriting a record retracts
only the links _that record's own declared field_ produced. Everything else touching either
endpoint — another table's declaration, a curated assertion — survives untouched.

The system this replaced deleted every link touching a record before rewriting it, which is how it
lost links its neighbours had authored. If you remember one thing here, remember that a write is
responsible only for what it claims.

## Asking before you write — `validateOnly`

`POST /v1/relations` takes **`validateOnly: true`** in the body. It runs every rule the real
create runs, writes nothing, and answers **200** with a verdict either way (a created relation is
the 201). Every other write of this family takes the same flag and answers the same verdict:
`PATCH /v1/relations/{id}` (the link rules over every declaration of the relation, and a changed
`producer` as `RELATION_PRODUCER_IMMUTABLE`; restated ends are judged too — a dangling table, a
second pair on a `join-record` relation, and a removed pair's `deleteRefusal`, answered now; the
`version` lock is the write's, not the dry run's), and `DELETE /v1/relations/{id}?validateOnly=true` (which adds
`consequences`, below; a `consequences` entry is one of the kinds the project-document pack lists,
`rename` among them):

```json
{
  "ok": false,
  "complete": false,
  "diagnostics": [
    { "code": "RELATION_CARDINALITY_NOT_APPLICABLE", "severity": "error",
      "message": "…", "field": "cardinality" }
  ],
  "derived": { "readiness": { "state": "inert", "reasons": [ … ] } }
}
```

⚠️ **An invalid draft is not a failed request.** The dry run succeeded — it computed a verdict, and
the verdict is "no". A 4xx here means the _validate request itself_ was malformed, which is a
different thing to show a person.

⛔ **Gate on `severity`, never on `code`.** The code is a deliberately open string: a rule added to
the platform tomorrow arrives with a code your build has never heard of and a severity it has.
Treat an unrecognised code as a generic finding of its stated severity. A finding may also carry `details`: the facts its message states, as fields, whose members depend on its `code` (the refusal-codes reference lists them). Read those, never the message's wording, which may change.

⚠️ **`complete: false` means checking stopped early**, because an earlier finding made the later
rules unanswerable. Fix what is listed, ask again, and expect more. **A shorter list is not a
healthier draft.**

⚠️ **`ok: true` is a snapshot, not a promise.** The key's uniqueness is a database constraint the
write learns about by attempting it — a collision found here is certain, its absence is not. Nothing
stops another write taking the key between your check and your create; that create answers 409 as it
always did.

⭐ **The `readiness` under `derived` is why this is worth a round trip.** It is the same verdict
`expand=readiness` returns for a link that exists, computed against your draft — so you can see that
a link will land `inert` (no ends, no producing field, a properties type nothing ticks) _before_
creating it, rather than by noticing a count that never leaves zero. It is not the resource: there
is no id and no version, because nothing was created. ⚠️ A draft has no links to count, so the
forecast cannot say `unproven`: a healthy draft reads `ready` here, and the same relation reads
`unproven` once saved until its first link lands. Read the forecast for `blocked` and `inert`, not
as proof of links.

It is a flag on the real route rather than a sibling `/validate`, deliberately. One route is one set
of rules, so a check that passes and a save that refuses cannot come apart.

The findings and consequences these answers carry come from one list the whole design API shares, and it grows: the plan consequences `fields-unset` and `recompute` (a table's computed fields computed again for its stored records, at no charge) were added, then `links-removed`: a link field dropped or pointed at another field removes its stored links, and the line counts the records whose processing read them — not run again; reprocess one on purpose with `POST /v1/records/{id}/reprocess`. A change to a relation or its ends that a table's computed field reads is judged with it: refused with `TABLE_COMPUTED_INVALID` when it breaks one. Decide on a finding by its `severity`, not by a fixed list of codes.

## What the platform refuses

- **Deleting a relation that a flow still surely uses is refused** with 422 `VALIDATION_FAILED`; each
  `REMOVED_STILL_USED` diagnostic names the user and its outline path, and a step that reads the records
  the relation links is a `TABLE_FIELD_STILL_READ` finding in the same answer. A use the platform only
  guesses at (a name inside an expression) lets the write through with a `REMOVED_MAY_BE_USED`
  entry in `warnings`. `validateOnly` answers the same verdict as data. Ask
  `GET /v1/projects/{nodeId}/references?of=relation:<key>` first to see every user.
- **A producer is required and immutable.** The create body's schema requires it, so a create
  without one is a 422 issue at `producer`, and a document's relation row needs one too. There is
  no default, and ⚠️ it can **never** change (`RELATION_PRODUCER_IMMUTABLE`) — not "once
  links exist": a relation created a second ago with no links at all refuses just the same, because
  the value is denormalised onto every link and the guard consults no count. A PATCH restating the
  current value is fine; any other value is refused.
  Delete the relation and declare a new one.
- **A declaration may only point at a field-producer relation** (`RELATION_PRODUCER_MISMATCH`), and
  only at a relation the project has (`RELATION_NOT_FOUND`; from a table's derived link use,
  `USES_RELATION_UNKNOWN` inside a `TABLE_USES_INVALID` refusal).
- **A source field that cannot hold a record id** — a number, a date, a list of objects
  with no string property — is refused at the vocabulary (`USES_ILLEGAL_FOR_SHAPE`), with the remedy
  in the response.
- **Cardinality only where a producer can enforce it** (`RELATION_CARDINALITY_NOT_APPLICABLE`) — a
  curated relation has nothing to count against.
- **A link filter that cannot be a column**, inside a `TABLE_USES_INVALID` refusal of the
  table save: `LINK_FILTER_NOT_FILTERABLE` (a nested or untyped property, or the element's own
  reference), `LINK_FILTER_BUDGET_EXCEEDED` (the relation's 8 text / 2 number / 2 date-time / 2
  boolean columns are taken, counted over EVERY table filtering on the relation),
  `LINK_FILTER_TYPE_CONFLICT` (another table gives the same property a different type — the message
  names it). Nothing is written on a refusal.
- **A clause on a property the relation has no filter for** (`where`, or the `count` request) — 422
  `LINK_FILTER_UNDECLARED`, at read time.
- **A field that is not on the table's contract** (`CONTRACT_FIELD_NOT_FOUND`) or that cannot hold
  a reference at all (`RELATION_SOURCE_FIELD_TYPE`).
- **Values carried onto each link with no properties type to validate them**
  (`RELATION_PROPERTIES_UNDECLARED`) — the `blocked` readiness `PROPERTIES_UNDECLARED`, refused at
  the write instead of reported after it. A create whose declaration ticks element properties
  while `propertiesDataTypeId` is empty is refused, in the save and the `validateOnly` dry run; and
  every PATCH of a relation left in that state is refused (`RELATION_INVALID`) until the patch
  names a properties type or the source field stops carrying the values.
- **A declaration that could connect nothing**, judged the same way on the relation create, on the
  relation's PATCH and on the table's own save: a join table that is one of the relation's ends
  (`RELATION_JOIN_TYPE_IS_AN_END`), both join ends read from one field
  (`RELATION_JOIN_ENDS_SAME_FIELD`), a source whose `x-record-ref` names a table the relation does
  not pair it with (`RELATION_SOURCE_TARGET_MISMATCH`), carried values the properties type refuses —
  a required one not carried, or an undeclared one on a closed type
  (`RELATION_PROPERTIES_UNSATISFIED`) — or of a type it cannot take
  (`RELATION_PROPERTIES_TYPE_MISMATCH`), and `RELATION_PROPERTIES_UNDECLARED` above. On the table
  they arrive inside a `TABLE_RELATIONS_INVALID` 422 (and its `validateOnly` dry run), each message
  naming the link. ⚠️ **The refusal is flat:** every declaration on the table is judged on every
  save that re-derives it, touched or not, and an edit of the table's type too — a table holding one
  such declaration saves nothing until that link is fixed. A join relation no table declares yet is
  not judged; declare it later. The relation's own PATCH is flat the same way: it judges EVERY
  table's declaration of the relation against the relation the patch leaves behind (its direction,
  its properties type), so a label-only patch of a relation standing on a defective declaration is
  refused too — a `RELATION_INVALID` 422 whose issues sit under `tables.<type>.relations…`,
  each message naming the table that declares it, because the fix is usually there. The same
  judgement, over the state the write leaves behind, runs on the other writes that move a link: a
  PATCH restating the ends (with a new pair in, or with a pair gone — a field still pointing at
  the table that pair connected, or a declaring table left on no pair's source side,
  `RELATION_SOURCE_TYPE_UNPAIRED`), and a PATCH of the
  relation's properties type (a `required` value no declaration carries, a closed root, a re-typed
  property — and its `validateOnly` dry run says so). Each answers the same `RELATION_INVALID` 422.
  A removal's refusal is published before you send it: `expand=ends` on the relation's read
  carries it as that pair's `deleteRefusal` (`code: RELATION_INVALID`), in the write's own words.
  When the relation create's dry run finds a fault in one of the table's OTHER links, it is
  addressed under that table (`tables.<type>.relations…`), not under the create's
  `declaration`; and an edit of a table's type refused over a link names the table that declares it.
- **A project document is judged on the state it leaves behind**, not write by write. A document
  that moves both halves of a link at once — the relation's properties type AND the values the table
  carries, or the relation's pairs AND the field's `x-record-ref` — plans and applies cleanly when
  the result is valid; each owed judgement runs once, after the document's last write, with the same
  codes and the same flat reach, and lands on the row whose write owed it. Moving one half alone is
  refused exactly as the row write would refuse it.
- **A declaration on a table the relation does not connect** (`RELATION_SOURCE_TYPE_UNPAIRED`). The
  declaring table must be on the SOURCE side of one of the relation's ends — `from` for
  a directed relation, either end for a symmetric one, whose pairs are unordered. Otherwise every
  link the field could produce is one the write path drops as an undeclared pair, so the declaration
  could only ever produce nothing.

⚠️ **Passing that check does not promise your links will be written.** It asks the only question
answerable before any record exists: whether the SOURCE table is paired. The target's table comes
from the record's own data, so a record naming a record of a table the relation does not point at
is refused at the write (`REFERENCE_UNRESOLVED`, reason `wrong-table`; see the rule below).

⚠️ **But a plain-string field is a NOTE, not a refusal** (`RELATION_SOURCE_FIELD_UNTYPED`).
Pointing a declaration at an unannotated string saves successfully and works. Requiring the
stronger form would have gated adoption on migrating every existing type in a live project — so
this is a deliberate concession, and it means a successful save does not prove your field is
well-typed.

## Renaming a relation

A relation's links move with its key. State the new key on the same relation; never delete the
relation and create another, which deletes its links.

- **How:** `PATCH /v1/relations/{id}` with the new `key`, or the relation's row in a project
  document stated by its `id` under the new key (`cooked-by` → `made-by`). A `validateOnly: true` PATCH rehearses the rename and answers the same `renames[]`, writing nothing. Each entry's `kind` says what it renames (`relation` here; a document that also renames a flow's input or output lists `flow-input` / `flow-output` entries beside it).
- **What moves, in one transaction:**
  - every link, keeping its id — links are stored by relation id, so no link restamp is owed; the
    relation's ends follow;
  - every query's `link` clause and `linked` read, and every selection's linked property;
  - every configuration position that names the relation: `relationKey` on the record links,
    link-assert, link-retract and link-counts steps, `linkFilters[].relationKey` on the record
    list and count steps, and `clauses[].relation` on a `record.query`;
  - every table's derived link use and `relations` (`produces[].relationKey`,
    `joins.relationKey`), a generated link field's `x-owned-by-link`, and checkpoints and
    snapshots.
- **What it never edits:** JSONata expressions and templates that spell the old key. A plan lists
  each in `renames[].candidates`; settle each by changing it in the same document or naming its
  step in `keepExpressions` (the PATCH body takes it too).
- **What breaks:** `renames[].exposures` lists it. A caller asking
  `/v1/records/{id}/links/<old>` gets the answer for a relation the project never had — an empty
  list; there is no alias and no redirect.
- **Who and when:** renaming needs ADMIN (in the app: the relation's Rename, which offers the key to an ADMIN); an EDITOR's PATCH carrying `key` is refused `403`, and a
  plan says so in `permissions.mayRename`. New runs of the project wait up to about five seconds
  while it applies (`renames[].pauseMs`).
- **Still frozen:** `producer` (`RELATION_PRODUCER_IMMUTABLE`). A refusal moves nothing.
- **Endpoints and tables:** the rename's own rewrite of the marker in a type (a generated field's
  `x-owned-by-link`) is no change: the check reads each old side through the same rename, so no
  contract changes. An endpoint and a flow-backed table both read the flow as it is now, so each
  meets the new marker at once with its `version` unmoved. The marker is not a label: any other change to it
  is not classified, so it breaks each endpoint and table whose contract holds the field.

The inverse rename is the undo.

## A relation that reaches an endpoint's or a table's contract

A `generate` create writes a field into the holder table's type, and a key rename rewrites a
marker in it, so both reach every dynamic endpoint and flow-backed table whose contract carries that
type. They are judged by the one check every design write runs: each such endpoint and table is
compared before and after, as the contract its callers meet: `inputs` and `outputs`, each keyed
`<location>.<name>` (where a caller sends or reads the value, then its name) with `required` and
its `schema`, every named type written out. An endpoint's is built from its flow as it is now, so
it meets the field on its next request; `GET /v1/api-endpoints/{id}?expand=contract` reads it with its `identifier`. A table's
processed fields are its flow's outputs as they are now. The generated field is an optional addition, so normally it is safe: the create
saves for an EDITOR and the row is listed in `contractChanges`. A change that would break a caller is refused, writing
nothing: 403 `CONTRACT_BREAK_FORBIDDEN` below ADMIN, and for an admin 409
`CONTRACT_BREAK_NOT_ACCEPTED` until the body's `acceptBreaks: {endpoints, tables, tools}` names
each breaking one by key (the 409's fix sets it), except an endpoint only test users have called
(`uncalled` on its row). `POST /v1/relations` and `PATCH /v1/relations/{id}`
take `acceptBreaks`; their answers carry `contractChanges` (`[]` when no contract changed), and
their `validateOnly` dry runs answer the same report plus `permissions.mayAcceptBreaks`. A name
in `acceptBreaks` the project does not have is a 422 (a dry-run finding at
`acceptBreaks.endpoints[0]`); one the write does not break comes back in
`acceptBreaksNotNeeded`. A row of `contractChanges` names its `kind` — `endpoint`, `table` or
`tool` (a flow a project offers to AI apps, whose callers meet the flow's own inputs and outputs) —
or `page`, a written page of the project's `ui` section the write leaves broken, accepted by
`acceptBreaks.pages` (the answer then lists the pages still broken in `brokenPages`).

A pair decides which tables a query's linked read through the relation reaches, so adding or
removing one can change what an endpoint answering that query answers. Restating the ends is judged
like the writes above: a removal that breaks such an endpoint's callers is refused 409
`CONTRACT_BREAK_NOT_ACCEPTED` until `acceptBreaks` names the endpoint, on the PATCH or in the
project document (Anatomy of a dynamic endpoint (capability pack `api-endpoints-anatomy` — `GET /v1/capability-packs/api-endpoints-anatomy`)).

### Renaming a property a relation's links carry

A link property is a field of the relation's properties type, copied from the declaring field's
element. Rename it on both in one document: `renameFields` on the properties type, and on the type
whose list elements carry it (`"citations[].quote": "excerpt"`). Every link's `properties`, the
relation's link filters (the stamped columns are kept, so no link restamp is owed) and a
`record.query` link clause's `where[].property` move with it; link ids are kept. The rename is
refused while the relation's link restamp is still running.

## What will bite you

- **Editing a relation REQUIRES the `version` you last read**, and a stale one is a 409.
  Cardinality and the source/target tables are what every existing link was admitted against, so an
  overwritten edit here is not a lost sentence — it is a rule the stored links no longer match.
- ⭐ **A reference a write sets or changes is checked, and a bad one fails the write.** Every
  path that writes record fields — a flow's `record.create` / `record.update`, a processed field
  a flow returns, the records API's create, patch, upsert and bulk — refuses a reference naming a
  record it may not point at with `REFERENCE_UNRESOLVED`, writing nothing. `details.reason` says
  which: `missing` (no such record in this project), `wrong-table` (a record of a table the
  relation does not point at), `deleting` (a record being deleted), `unreachable` (one the
  record's owner cannot reach; a write acting for a person answers `missing` instead). A bulk
  refuses the whole batch and names each item; a record an earlier item of the same bulk or change
  set creates resolves. A value the record already held is never re-checked, so an old dangling
  value does not block an edit of another field. A record naming itself produces no link and no
  error.
- **Out-of-order ingest** — a child written before its parent exists — declares
  `unresolved: allow` on that link: the value is kept with no link until the parent exists. Until
  the daily reference sweep links it, such a holder is invisible to a delete and a merge of the
  record it names: no `clear`, `delete` or `refuse` reaches it, and a merge does not move it. See
  References (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`) for
  `onTargetDelete`, `unresolved` and `scope`.
- **A merged record still answers for its key.** After `record.merge`, a `record.create` or upsert
  carrying the duplicate's key value lands on the survivor: a create meets the key as taken by the
  survivor, and an upsert updates the survivor and keeps the survivor's own key. See
  References (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`).
- ⚠️ **"Missing" and "belongs to another project" are one refusal, deliberately** (`missing`).
  Telling them apart would confirm that a foreign id is real.
- **Link identity is the relation, the source, the target and the producer** — so a field naming the
  same target twice is **one** link. That is what the data means: naming a target twice states one
  relationship, and two rows would double-count it in every traversal and every cardinality check.
- **A link's properties are a LIST — one bag per naming of the pair.** A list-of-objects source
  keeps every occurrence in the order the record gave them; an exact repeat is dropped because
  dropping it loses nothing, and a differing repeat joins the list. **For a field-produced link the
  shape does not depend on the count** — one naming is a one-element list, so a consumer never
  branches. ⚠️ A **curated** link is the other shape: it carries the single bag the assertion sent,
  as a bare object rather than a list. On a relation that could hold both, branch on the link's
  producer before reading its properties. A shape that
  changed the first time a second occurrence arrived would break every reader exactly when the
  data got interesting.
- **Records written _before_ the declaration get their links after the save, on their own.** A
  save that declares a producer — a relation whose `from` gains or re-points a source field, a relation
  created with a `declaration`, a new pair in its ends, a document that does any of these — builds that
  relation's links for the records the table already holds, in the background, seconds to minutes
  after the save answers. New writes need nothing. ⚠️ It is not insert-only — it reconciles that one
  relation, so re-pointing a declaration at a different field **removes** the old field's links,
  and dropping a declaration removes the links it produced. A link you asserted yourself is never
  touched. ⚠️ It is best-effort: past 500,000 records, or when a deploy interrupts it, some links
  stay missing, and saving the same declaration again does not restart it. If a relation's links
  are still short of what the field values say, ask Kipory support to run the backfill.
- **The minimum-confidence value is inert.** No producer emits confidence, so nothing reads it.
  <!-- absent: relations-min-confidence-inert -->
- ⛔ **There is no way to hide a relation, and no way to pause one.** Every relation the project has
  is readable. To stop a relation producing, drop the source field that feeds it; to remove it and its links, delete the relation.
- **Link properties are declared on the source field, and the budget is the RELATION's.** A source
  field that is a list of objects names the element's `ref` and, in `element.filters`, the sibling properties to carry
  and filter on. Fourteen columns per relation — 8 text, 2 number, 2 date-time, 2 boolean — are
  shared by every table filtering on that relation, so a second table declaring filters on the same
  relation spends the first table's budget. A property already on a column keeps it when another
  table adds or drops a filter; a property nobody names any more leaves the map.
- **Changing a relation's filters restamps every live link of the relation, after the save
  returns.** The save records the obligation on the relation (`linkRestampPending`,
  `stampedLinkFilters`) and a runner rewrites the rows in batches. Until it converges, your `where`
  clauses resolve against the map the rows are stamped for, not the one you just saved — coherent,
  and stale.
- **Deleting a relation cascades** to its links _and_ its ends, and tells you how many of each:
  `deletedCounts.links` and `deletedCounts.ends` (pairs of tables its ends connected).
  Ask first with `DELETE /v1/relations/{id}?validateOnly=true`: it rehearses the delete,
  rolls it back, and answers a verdict whose `consequences` carry the `links-deleted` count — the
  same count a document plan reports — and whose `leavesBehind` names any flow the delete breaks,
  with the broken step's `outlinePath` in that flow's outline.
  Removing a pair from the ends cascades nothing — but the **last** pair cannot be removed at all,
  because a relation that applies to no tables can connect nothing. Delete the relation instead.

**Every refusal speaks of ends.** A relation's refusals and answers name its ends (its `from` and `to`,
or its `between` list) and the field its `from` names — never a pairing, and so do the codes
(`RELATION_NO_ENDS`, `LINKED_NO_END`, `RELATION_END_PINNED_BY_LINKS`, …): branch on the code, act on
the sentence. A plan has no separate resource for a relation's pairs: changing the ends is a change on the
relation's own row (`relations.<key>`).

## Counting links — two numbers, and picking the wrong one is silent

A relation read offers two counts, both behind `expand`, and they are not interchangeable:

- **`expand=linkCount`** — every `Link` row of this relation, retracted ones included.
  This is the **blast radius**: deleting the relation destroys every one of them, retracted or not.
  Show this in a delete confirmation.
- **`expand=liveLinkCount`** — only the rows with `validTo IS NULL`. This is **what the project
  has right now**, and it is the number that matches what a link walk returns, because every
  ordinary read defaults to the currently-valid set.

⚠️ **They agree on a field-backed relation and diverge on a curated one**, which is exactly why the
mistake is quiet. A field producer HARD-DELETES its links when the field stops saying so (see the
last bullet below), so both counts return the same figure and a surface using either one looks
correct. A curated link is retracted by EXPIRY so its history survives — so on curated relations the
gap opens on the first retraction and widens with every rewrite, and nothing about the response
says which kind of number you are holding.

⭐ **Neither is free, and neither is on by default in the same way.** `linkCount` rides the
relation row's own aggregate; `liveLinkCount` needs a second query, so it is never in the
default expand set and you pay for it only by naming it. Ask for what you will actually show.

## Asking whether a link is doing anything — `expand=readiness`

The counts above say **how much**. They cannot say **whether the thing is wired at all**, and that
is a different question with a much worse failure mode: a relation that applies to no table pair, a
`field` relation no field feeds, and a relation declared a minute ago all report `0`. The first two
will report `0` for as long as they exist. The third is healthy.

`expand=readiness` answers it directly, in the same four words a vocabulary's readiness uses:

- **`blocked`** — it cannot produce a link. Every write is refused.
- **`inert`** — it is wired to nothing, so nothing will ever run.
- **`unproven`** — it is wired and nothing has come through yet.
- **`ready`** — it is carrying links.

Each verdict carries **every** reason, worst first, each with a `code` to branch on and a sentence
safe to show a person. Branch on the code, never on the message.

⚠️ **A reason is not automatically a fault.** `PROPERTIES_INERT` rides a `ready` state: a properties
type with no values ticked builds no bag, so it is stored, never consulted, and stops no link from
being written. It is worth telling somebody and it is not a problem.

⛔ **An input the read did not load produces NO verdict — never a passing one.** The reasons you get
depend on what you asked for: `NEVER_PRODUCED` needs `expand=liveLinkCount` beside it, because
without a live count there is nothing to judge, and `linkCount` must not stand in — it counts
retracted links too, so a relation whose every link has expired would report as producing.
⛔ **And which ROUTE you asked matters more than which expansion.** The LIST route can only ever
emit `NEVER_PRODUCED`; the five reasons that need a per-relation read — no
producing field, no join table, and the three properties reasons — come only from the ITEM route. So
one link can legitimately read `unproven` on a board and `blocked` on its own page. ⚠️ For a
`join-record` relation, `NEVER_PRODUCED` is fed by the join table's record count, not by
`liveLinkCount`, which is structurally zero there. What you must
NOT read is a short reason list as a clean bill of health.

## Linked records in one read

`linked` is a map from a name you choose to a linked read. It is the same option on `record.read`,
`record.query` and the body of `POST /v1/records/query`. A `record.query` that brings
each order's customer and its five latest line items:

```json
{
  "table": "order",
  "limit": 50,
  "pages": { "max": 10 },
  "linked": {
    "customer": { "relation": "placed-by", "fields": ["name", "email"] },
    "items": {
      "relation": "line-of",
      "direction": "incoming",
      "limit": 5,
      "onMore": "stop",
      "linked": {
        "product": { "relation": "for-product", "fields": ["title"] }
      }
    }
  }
}
```

Each row then carries `linked` with a `customer` member (one record, or no key when there is none)
and an `items` member (a list, `[]` when none), each item carrying its own `product` under its own
`linked`, and `linkedMore` with `items: true` on an order that had more than five.

- **One record or a list is decided by the relation, not by you.** A linked read answers ONE record only
  when it is `outgoing` on a directed relation declared many-to-one. Everything else — `incoming`,
  many-to-many, symmetric, a curated relation with no declared cardinality — answers a list.
  A list linked read needs `limit` (`LINKED_LIST_NEEDS_LIMIT`); a one-record linked read takes no `limit`,
  `sortField`, `order` or `onMore` (`LINKED_ONE_TAKES_NO_LIST_OPTIONS`).
- **`limit` is per record, not a total.** 5 above is five items for EACH order. More than `limit`
  for one record fails the step `RECORD_LINKED_HAS_MORE`, unless `onMore` is `"stop"`.
- **The worst case is checked at save, for the whole read.** Every linked read at both levels spends from
  one budget of 20,000 linked records: per linked read, the records it hangs off (the read's `limit`, 200
  ids for `record.read`; for a level-2 linked read, its level-1 linked read's worst case) times its `limit` —
  one each for a linked read that brings one record — summed over every linked read (`LINKED_TOO_MANY_ROWS`).
  A read the save accepted never fails `RECORD_LINKED_TOO_MANY`; with `onMore: "stop"` every full
  list is cut and marked. For a list of `limit₁` with a list of `limit₂` inside, keep
  `limit₁ × (1 + limit₂)` at 100 or less and a 200-id read fits. A `record.read` whose ids come from
  another step's value is counted at 200 unless the flow says that value holds fewer: it reads a
  `record.query`'s `records` (or their `id`s) with a fixed `limit` — `limit` times the most `pages` it reads — or the
  step giving it declares an output type that is a list with `maxItems`. Then it is counted at that, and the run
  holds it: a step returning more items than its type's `maxItems` fails, naming the value.
- **With `pages`, the budget is per page.** The save counts one page (the read's `limit`), and each
  page of a `record.query` that reads every page brings up to 20,000 linked records
  of its own: `pages` does not multiply the check. The whole answer is still bounded by `pages`’ `max`
  and the value size.
- **`fields` narrows what each linked record carries.** Absent or empty is every field; `["id"]` is
  none of its fields — the linked record carries only the record's base members (its id, status,
  processing state and created and updated times; on a computed table, when its values were
  computed and whether they are being computed again), enough to know the link is there.
- **`include: { vocabularies: true }` brings each linked record's vocabulary terms**, as a plain read
  of its table carries them. Only `record.read` can; on `record.query` and the
  records API it is refused `LINKED_VOCABULARIES_UNAVAILABLE`. So a second read for the linked
  records' terms is not needed:
  `"author": { "relation": "written-by", "fields": ["name"], "include": { "vocabularies": true } }`.
- **`peerTable` names the table at the other end when one relation reaches more than one from here.**
  A relation `under` paired `event → event` and `story → event` reaches both events and stories
  from an event, read `incoming`. Without `peerTable` the save refuses it
  (`LINKED_PEER_TABLE_UNCLEAR`, naming both). With `peerTable` the linked read brings that table's
  records only, and its `limit`, `onMore` and `linkedMore` count them alone: a topic with 3 child
  events and 1,700 stories answers 3 events. Need both? Write two linked reads, one per table, each
  with its own `limit`:

  ```json
  "linked": {
    "events":  { "relation": "under", "direction": "incoming", "peerTable": "event", "limit": 50 },
    "stories": { "relation": "under", "direction": "incoming", "peerTable": "story", "limit": 20, "onMore": "stop" }
  }
  ```

  Naming the only table is accepted; a `peerTable` the relation does not reach is
  `LINKED_PEER_TABLE_NOT_AT_END`. It is the word computed fields use for the same thing.

- **`when` reads a linked read only on the calls that need it.** It is a setting like `limit`: a
  value read by path, a fixed `true`/`false`, or an expression, and it must be a boolean (the save refuses a read
  of another type; an expression's type is checked when it runs). It may sit on a linked read at either level. One feed flow serving
  several tabs:

  ```json
  "stories": {
    "relation": "in-category", "direction": "incoming", "limit": 20, "onMore": "stop",
    "when": { "expr": "tab = 'category'" }
  }
  ```

  A linked read is read only when `when` is `true`. When it is `false`, or gives nothing (an optional
  read of a missing value), nothing is read for it, nor for a linked read under it, and no record carries `stories`
  under `linked` or `linkedMore`: the key is ABSENT, not an empty list (an empty list means "read,
  none found"). Any other value (`"yes"`, `1`) fails the step, `LINKED_WHEN_NOT_BOOLEAN`, naming
  the linked read. The save
  counts a linked read with `when` in the worst case below as if it were read. A query's linked read
  takes `when` too, as `true`, `false` or `{"param": "withStories"}` naming a boolean param of the
  query (an optional param left out leaves it out); `POST /v1/records/query` takes none.

- **Two levels, at most 8 linked reads in one map.** A level-2 linked read takes no `linked`. A relation whose
  links are records of a join table is not followed (`LINKED_JOIN_RECORD`): link from the join
  table's records instead.
- **A merged record is answered as its survivor.** While a merge is still moving the records that
  point at the merged one, a link that reaches it brings the record it was merged into, once, never
  the merged record itself — as a read by id does.
- **A linked record is exactly what a plain read of its table would answer in that run.** A run
  acting for nobody (a schedule, a trigger, an API key) that follows a link into a table whose
  records belong to people fails as that plain read fails, even when nothing is linked — unless
  its `when` is not true, so it is not read at all.
- **Records the run wrote itself.** A `record.read` of a record this run created or changed brings
  its outgoing linked record through the field that produces the link, so create-then-read-back in
  one run works. A link the run made with `record.link-assert` is not followed until the run ends;
  `record.query` reads only what earlier runs committed.
- **A linked read follows links as they stand; it does not follow a merge's redirect itself.** A
  merge moves every reference naming the merged record to the survivor, and each moved field's link
  then leads to the survivor, so a linked read through that field brings the survivor. While a
  merge answers `moving` — more records named the duplicate than one call moves; the rest move in
  the background — a record not moved yet still names the duplicate, and its linked read can bring
  the merged record rather than the survivor. Read `remaining` on the merge, or wait for `merged`,
  before relying on linked reads through it.
- Linked records count toward the value size of the answer (Limits (capability pack `limits` — `GET /v1/capability-packs/limits`)).

## What the read half still does not do

Do not promise these:

- **No walk of any depth on the link read.** `GET /v1/records/{id}/links/{relationKey}` and a flow's
  `record.links` take one hop and no `depth`. To bring records two links away, use `linked` (two
  levels); to SELECT records by a condition two links away, there is no clause — a query's `peer`
  is one hop.
  <!-- absent: relations-no-multi-hop -->
- **No link history for a field-backed relation.** Its links are hard-deleted when the field stops
  saying so, because the field is the truth and the history lives on the record. Only a curated
  link expires rather than vanishing.
- **No peer clause on the link read.** A `where` here names a property stamped on the LINK; it
  cannot reach into the peer record's own declared fields. That question is a query: the `link`
  clause of a query takes a `peer` list of `field`, `term` and at most one `search` clause on the
  record at the far end, one hop — see the query section of
  Tables & types (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`). OR across clauses is a query's `any`
  alone: a link read's `where`, a linked read and a named query take none.

## Related

- Tables & types (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`) — where the declaration
  lives.
- Vocabularies (capability pack `vocabularies` — `GET /v1/capability-packs/vocabularies`) — when the other end is a term rather than a record.
- Authoring order (capability pack `authoring-order` — `GET /v1/capability-packs/authoring-order`) — the table ↔ relation cycle, and the rows a
  create with a declaration touches.
