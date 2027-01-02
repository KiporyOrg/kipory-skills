<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `record.query` — Query records

Find records by field, term, link, meaning or keyword, or read a table's query.

Exact clauses narrow first; `search` ranks by meaning, keywords or both. Every answer says whether it is complete.

- **Group:** records · **Phase:** `inline` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `the values its clauses compare against` → `kipory.RecordQueryPage`
- **Also found as:** look up, lookup, find a record, find records, filter records, search records, search rows
- **Reads:** The values its clauses compare against, each a slot, a fixed value or an expression; optionally a `cursor`; and on a user-owned type the `userId`. _(shape hint: `the values its clauses compare against`)_
- **Emits:** A `kipory.RecordQueryPage`: the records satisfying every clause, a `nextCursor` when an exact-only query has more, and `bounded` plus `explanation` on every answer.
- **Softens these failures:** `vendor-unavailable`, `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Rate limit:** 300 per min in bucket `ai-embed`, counted per project — shared with `term.search`, `text.chunk`

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `query` | string | no | — | A table's query to read instead of clauses, as `<table>.<key>`. ⚠️ Its params come from flow inputs of the same names; its paging from `<step>After`, `<step>Before`, `<step>Limit`. |
| `table` | string | no | — | The table to query; set exactly one of this and `tables`. ⚠️ A field with no value is left out of the row, so test it with `$exists(x)` or `$default(x, d)`. |
| `tables` | string[], 2 to 8 items | no | — | 2 to 8 tables ranked in one answer, in place of `table`. ⚠️ Needs a `search` clause, and one model unless by keywords; tell the mixed rows apart by `scores[i].table`. |
| `clauses` | union[], at most 16 items | no | `[]` | Clauses every record must match; none matches every record the run reaches. ⚠️ A `search` clause returns at most `limit` records, with no further pages, and by keywords their scores are null. |
| `limit` | union | no | `50` when unset | Rows per page, 1 to 100; otherwise 50. ⚠️ A run warns from half the slot limit, and a save when a page of large records would pass it. |
| `order` | union | no | — | `created` (`direction: asc`: oldest first), `search` (best match) or a filterable field. ⚠️ A field order leaves out records with no value in that field. |
| `cursor` | union | no | — | A prior answer's cursor; empty for the first page. ⚠️ Bound to another read's `nextCursor` after its last page, it answers an empty page; otherwise it reads page one. |
| `userId` | union | no | — | The person whose records to query; empty means the signed-in user. ⚠️ An empty value fails the step; left out in a run with no person, it reads every person's records. |
| `fields` | string[] | no | `[]` | Which fields each row carries; empty means all of them. ⚠️ An over-size answer fails the step; with `tables`, each row carries its own table's named fields. |
| `pages` | object | no | — | Read every page from `cursor`; `max` over 50 needs a raised limit. ⚠️ Only an exact question reads every page; records left after the last page fail the step unless `onMore` is "stop". |
| `linked` | object | no | — | Linked records each record carries, under `linked.<name>`. |
| `statuses` | string[] of `PENDING` \| `PROCESSING` \| `READY` \| `FAILED` \| `DELETING` \| `MERGED`, at least 1 item | no | — | Keep only records with these statuses; omit it for every status. |
| `createdAfter` | string | no | — | Keep only records created at or after this fixed ISO-8601 date. |
| `createdBefore` | string | no | — | Keep only records created at or before this date. |
| `whose` | `all` \| `own` \| `shared` | no | — | `all` (default), `own`, or `shared` (newest share first) on a sharing table. |
| `include` | object | no | — | Extra details per row; each is off unless set. |
| `scalars` | object | no | — | Extra values per row: failure summary and file count. |
| `counts` | string[], 1 to 5 items | no | — | Up to 5 vocabularies, to count the matching records per term. |

### `clauses` — each item is one of

**`kind: field`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `field` | yes | — | A condition on a field the type routes with `filter`. |
| `field` | string | yes | — | A field of the table with a `filter` use. |
| `op` | `eq` \| `lt` \| `lte` \| `gt` \| `gte` \| `in` \| `not-in` \| `contains` \| `starts-with` | yes | — | One value; `in`, `not-in` take a list; `not-in` keeps empty fields. |
| `value` | union | yes | — | The value to compare (a list for `in`; dates in ISO 8601). |

`value` — one of:

- `string`
- `number`
- `boolean`
- an object with `literal` — the table below
- an object with `expr` — the table below

**`value` › an object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**`value` › an object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

**`kind: term`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `term` | yes | — | A condition on the terms a record is filed under. |
| `vocabulary` | string | yes | — | A vocabulary the table lists in `uses.vocabularies`. |
| `op` | `in` \| `not-in` \| `none` | no | — | `in` (default), `not-in`, or `none` for records under no term. |
| `below` | boolean | no | — | Also count the terms anywhere below the named ones. |
| `slug` | union | no | — | The term's key, or up to 50 keys; not with `none`. |

`slug` — one of:

- `string`
- `number`
- `boolean`
- an object with `literal` — the table below
- an object with `expr` — the table below

**`slug` › an object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**`slug` › an object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

**`kind: link`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `link` | yes | — | A relation a `link` use declares, with optional filters and a count. |
| `relation` | string | yes | — | A relation a `link` use declares, from or to this table. |
| `direction` | `outgoing` \| `incoming` \| `either` | no | — | Which end the record is on; default `outgoing`. |
| `where` | object[], 1 to 16 items | no | — | Clauses on the relation's declared link filters, ANDed. |
| `count` | object | no | — | How many matching links to require; default at least one. |
| `peer` | union[], 1 to 16 items | no | — | Clauses on the linked record, one hop away. |

`where` — each item:

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `property` | string | yes | — | A declared link filter, or stream filter of the field. |
| `op` | `eq` \| `ne` \| `in` \| `lt` \| `lte` \| `gt` \| `gte` | yes | — | How the stamped value compares. |
| `value` | union | yes | — | The text to compare; for `in` and `not-in`, up to 1000 values. |

`where` › `value` — one of:

- `string`
- `number`
- `boolean`
- an object with `literal` — the table below
- an object with `expr` — the table below

**`where` › `value` › an object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**`where` › `value` › an object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

`count`:

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `op` | `>=` \| `>` \| `=` \| `<` \| `<=` | yes | — | How the count compares to `n`. |
| `n` | integer, at least 0 | yes | — | The count compared against. |

`peer` — each item is one of:

- `kind: field` — the same members as `kind: field` of `clauses`
- `kind: term` — the same members as `kind: term` of `clauses`
- `kind: search` — the table below

**`peer` › `kind: search`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `search` | yes | — | A phrase to rank records by; at most one per query. |
| `field` | string | no | — | The `search` field to read; omit for the table's default. |
| `findBy` | `meaning` \| `keywords` \| `both` | no | — | `meaning`, `keywords` or `both`; omit for the search profile's default. |
| `text` | union | no | — | The phrase to resemble. |
| `likeRecordId` | union | no | — | A record id to resemble instead of a phrase; excluded from results. |
| `likeTable` | string | no | — | The table of the record to resemble, if not the queried one. |
| `minScore` | number, -1 to 1 | no | — | Leave out records whose meaning score is below this, −1 to 1. |
| `passage` | boolean | no | — | `true` also returns the text of each record's best-matching part. |
| `limit` | integer, 1 to 200 | no | — | How many linked records to follow, best first; default 50. |

`peer` › `kind: search` › `text` — one of:

- `string`
- `number`
- `boolean`
- an object with `literal` — the table below
- an object with `expr` — the table below

**`peer` › `kind: search` › `text` › an object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**`peer` › `kind: search` › `text` › an object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

`peer` › `kind: search` › `likeRecordId` — one of:

- `string`
- `number`
- `boolean`
- an object with `literal` — the table below
- an object with `expr` — the table below

**`peer` › `kind: search` › `likeRecordId` › an object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**`peer` › `kind: search` › `likeRecordId` › an object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

**`kind: stream`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `stream` | yes | — | A field the type routes with `stream`: event rows inside a window. |
| `field` | string | yes | — | A field of the type that carries a `stream` use. |
| `window` | object | no | — | The time window on the event's `at`; default the stream's retention. |
| `where` | object[], 1 to 16 items | no | — | Clauses on the stream's declared filters, ANDed. |
| `count` | union | no | — | `exists` (default), `none` (no matching event), or a comparison on the count. |

`window`:

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `from` | union | no | — | Inclusive start of the window, an ISO 8601 moment. |
| `to` | union | no | — | Inclusive end of the window, an ISO 8601 moment; default now. |

`window` › `from` — one of:

- `string`
- `number`
- `boolean`
- an object with `literal` — the table below
- an object with `expr` — the table below

**`window` › `from` › an object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**`window` › `from` › an object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

`window` › `to` — one of:

- `string`
- `number`
- `boolean`
- an object with `literal` — the table below
- an object with `expr` — the table below

**`window` › `to` › an object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**`window` › `to` › an object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

`where` — each item:

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `property` | string | yes | — | A declared link filter, or stream filter of the field. |
| `op` | `eq` \| `ne` \| `in` \| `lt` \| `lte` \| `gt` \| `gte` | yes | — | How the stamped value compares. |
| `value` | union | yes | — | The text to compare; for `in` and `not-in`, up to 1000 values. |

`where` › `value` — one of:

- `string`
- `number`
- `boolean`
- an object with `literal` — the table below
- an object with `expr` — the table below

**`where` › `value` › an object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**`where` › `value` › an object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

`count` — one of:

- an object with `op`, `n` — the table below
- the value `exists`
- the value `none`

**`count` › an object with `op`, `n`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `op` | `>=` \| `>` \| `=` \| `<` \| `<=` | yes | — | How the count compares to `n`. |
| `n` | integer, at least 0 | yes | — | The count compared against. |

**`kind: search`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `search` | yes | — | A phrase to rank records by; at most one per query. |
| `field` | string | no | — | The `search` field to read; omit for the table's default. |
| `findBy` | `meaning` \| `keywords` \| `both` | no | — | `meaning`, `keywords` or `both`; omit for the search profile's default. |
| `text` | union | no | — | The phrase to resemble. |
| `likeRecordId` | union | no | — | A record id to resemble instead of a phrase; excluded from results. |
| `likeTable` | string | no | — | The table of the record to resemble, if not the queried one. |
| `minScore` | number, -1 to 1 | no | — | Leave out records whose meaning score is below this, −1 to 1. |
| `passage` | boolean | no | — | `true` also returns the text of each record's best-matching part. |
| `rerank` | boolean | no | — | `true`: a second model reorders the best 100, charged per search. |
| `preferNewer` | object | no | — | Moves newer records up by a date field; by meaning, without rerank. |

`text` — one of:

- `string`
- `number`
- `boolean`
- an object with `literal` — the table below
- an object with `expr` — the table below

**`text` › an object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**`text` › an object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

`likeRecordId` — one of:

- `string`
- `number`
- `boolean`
- an object with `literal` — the table below
- an object with `expr` — the table below

**`likeRecordId` › an object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**`likeRecordId` › an object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

`preferNewer`:

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `field` | string | yes | — | A date or date-time field; a record without one is not moved. |
| `halvesAfterDays` | integer, 1 to 365 | yes | — | After how many days the move up halves, 1 to 365. |

**`kind: any`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `any` | yes | — | Records matching ANY of its alternatives — an OR, one level deep. |
| `of` | union[], 2 to 8 items | yes | — | 2 to 8 field, term, link or stream clauses. |

`of` — each item is one of:

- `kind: field` — the same members as `kind: field` of `clauses`
- `kind: term` — the same members as `kind: term` of `clauses`
- `kind: link` — the same members as `kind: link` of `clauses`
- `kind: stream` — the same members as `kind: stream` of `clauses`

### `limit` — one of

- `string`
- `number`
- `boolean`

**An object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**An object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

### `order` — one of

**`by: created`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `by` | `created` | yes | — | By creation time. |
| `direction` | `asc` \| `desc` | no | — | `desc` (newest first, the default) or `asc` (oldest first). |

**`by: updated`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `by` | `updated` | yes | — | By when the record last changed. |
| `direction` | `asc` \| `desc` | no | — | `desc` (most recently changed first, the default) or `asc`. |

**`by: search`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `by` | `search` | yes | — | Best match first; needs a `search` clause. |

**`by: field`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `by` | `field` | yes | — | By a `filter` field; records without a value are left out. |
| `field` | string | yes | — | A date, number, text or boolean field with a `filter` use. |
| `direction` | `asc` \| `desc` | no | `"desc"` | `desc` (latest or largest first, the default) or `asc`. |

### `cursor` — one of

- `string`
- `number`
- `boolean`

**An object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**An object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

### `userId` — one of

- `string`
- `number`
- `boolean`

**An object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**An object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

### `pages`

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `max` | integer, 1 to 500 | yes | — | Most pages to read, up to the project's read-pages limit. |
| `onMore` | `fail` \| `stop` | no | `"fail"` | `"fail"` (default) fails when records remain; `"stop"` answers a `nextCursor`. |

### `linked` — each entry, under a name you choose

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `relation` | string | yes | — | The relation whose links bring the records. |
| `direction` | `outgoing` \| `incoming` | no | `"outgoing"` | `"outgoing"` (default) brings the records this record points at; `"incoming"` brings the records that point at it. |
| `peerTable` | string | no | — | The table at the other end whose records this brings; needed only when the relation reaches several from here. Only its records are read and counted against `limit`. |
| `fields` | string[] | no | — | Which fields each linked record carries; `["id"]` carries none of its fields, only its base members (id, status, processing state, times); empty or absent carries all. |
| `include` | object | no | — | What else each linked record carries. |
| `limit` | integer, 1 to 100 | no | — | The most linked records for each record, 1 to 100; needed when the linked read brings a list. |
| `sortField` | string | no | — | A date field of the other table to order a list by; created time when absent. |
| `order` | `desc` \| `asc` | no | — | Order of a list: `"desc"` (default, newest first) or `"asc"`. |
| `onMore` | `fail` \| `stop` | no | — | When a record has more linked records than `limit`: `"fail"` (default) fails the step; `"stop"` keeps the first `limit` and marks the record in `linkedMore`. |
| `when` | union | no | — | Read these linked records only when this is true: a slot, a fixed `true`/`false`, or `{expr: …}`. When it is false or gives nothing, nothing is read for them and no record carries this name under `linked`. |
| `linked` | object | no | — | The records linked to each linked record: one more level, which takes no `linked`. |

each entry › `include`:

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `vocabularies` | boolean | no | `false` | Carry each linked record's vocabulary terms, as a plain read does; only `record.read` can. |

each entry › `when` — one of:

- `string`
- `number`
- `boolean`
- an object with `literal` — the table below
- an object with `expr` — the table below

**each entry › `when` › an object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**each entry › `when` › an object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

each entry › `linked` — each entry, under a name you choose:

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `relation` | string | yes | — | The relation whose links bring the records. |
| `direction` | `outgoing` \| `incoming` | no | `"outgoing"` | `"outgoing"` (default) brings the records this record points at; `"incoming"` brings the records that point at it. |
| `peerTable` | string | no | — | The table at the other end whose records this brings; needed only when the relation reaches several from here. Only its records are read and counted against `limit`. |
| `fields` | string[] | no | — | Which fields each linked record carries; `["id"]` carries none of its fields, only its base members (id, status, processing state, times); empty or absent carries all. |
| `include` | object | no | — | What else each linked record carries. |
| `limit` | integer, 1 to 100 | no | — | The most linked records for each record, 1 to 100; needed when the linked read brings a list. |
| `sortField` | string | no | — | A date field of the other table to order a list by; created time when absent. |
| `order` | `desc` \| `asc` | no | — | Order of a list: `"desc"` (default, newest first) or `"asc"`. |
| `onMore` | `fail` \| `stop` | no | — | When a record has more linked records than `limit`: `"fail"` (default) fails the step; `"stop"` keeps the first `limit` and marks the record in `linkedMore`. |
| `when` | union | no | — | Read these linked records only when this is true: a slot, a fixed `true`/`false`, or `{expr: …}`. When it is false or gives nothing, nothing is read for them and no record carries this name under `linked`. |

each entry › `linked` › each entry › `include`:

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `vocabularies` | boolean | no | `false` | Carry each linked record's vocabulary terms, as a plain read does; only `record.read` can. |

each entry › `linked` › each entry › `when` — one of:

- `string`
- `number`
- `boolean`
- an object with `literal` — the table below
- an object with `expr` — the table below

**each entry › `linked` › each entry › `when` › an object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**each entry › `linked` › each entry › `when` › an object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

### `include`

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `vocabularies` | boolean | no | — | Add the terms each row is filed under. |
| `links` | boolean | no | — | Add each row's links. |
| `files` | boolean | no | — | Add each row's attached files. |
| `cost` | boolean | no | — | Add what each row's processing cost. |

### `scalars`

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `statusError` | boolean | no | — | Add the row's failure summary, or null when it has none. |
| `fileCount` | boolean | no | — | Add the number of files attached to the row. |

## Worked example

Asks one question across a table's stores and says, on every answer, whether it is complete and which store answered each clause.

#### Three conditions

Term and link legs ran first; their intersection was pushed into the index exactly, so `bounded` is false.

Reads `{ userId }` → emits `kipory.RecordQueryPage` · 1 in → 1 out

Step settings (`with`):

```json
{
  "table": "person",
  "userId": "userInfo.userId",
  "clauses": [
    {
      "kind": "term",
      "vocabulary": "language",
      "slug": {
        "literal": "hebrew"
      }
    },
    {
      "kind": "link",
      "relation": "friend-of",
      "where": [
        {
          "property": "tag",
          "op": "eq",
          "value": {
            "literal": "close"
          }
        }
      ]
    },
    {
      "kind": "search",
      "text": {
        "literal": "loves hiking"
      }
    }
  ]
}
```

Input:

```
{ "userId": "ckpg_user_a" }
```

Output:

```
{
  "records": [
    { "id": "ckwx0a", "title": "Noa Levi", "summary": "Hikes the Israel Trail every spring", "createdAt": "2026-06-15T10:01:55.000Z", "updatedAt": "2026-06-15T10:02:10.000Z", "status": "READY" }
  ],
  "bounded": false,
  "explanation": {
    "clauses": [
      { "clause": 0, "store": "term-store", "index": "RecordTerm_termId_recordId_idx", "rank": 1, "candidates": 412, "freshness": "transactional" },
      { "clause": 1, "store": "link-store", "index": "Link_eText0_idx", "rank": 3, "candidates": 37, "freshness": "transactional" },
      { "clause": 2, "store": "vector-index", "index": "person.bio", "rank": 9, "candidates": 1, "freshness": { "eventual": true, "watermark": "2026-06-15T10:02:30.000Z", "unindexed": 0 }, "findBy": "meaning" }
    ],
    "pushdown": { "ids": 37, "cap": 25000, "mode": "exact" }
  }
}
```

#### With linked records

Each answered post carries its source under `linked.source`; the answer's order is unchanged.

Reads `{ userId }` → emits `kipory.RecordQueryPage` · 1 in → 1 out

Step settings (`with`):

```json
{
  "table": "post",
  "clauses": [
    {
      "kind": "field",
      "field": "lang",
      "op": "eq",
      "value": {
        "literal": "en"
      }
    }
  ],
  "fields": [
    "title"
  ],
  "limit": 20,
  "linked": {
    "source": {
      "relation": "from-source",
      "direction": "outgoing",
      "fields": [
        "name"
      ]
    }
  }
}
```

Input:

```
{ "userId": "ckpg_user_a" }
```

Output:

```
{
  "records": [
    { "id": "ckps01", "title": "Rain on the coast", "createdAt": "2026-06-15T10:01:55.000Z", "updatedAt": "2026-06-15T10:02:10.000Z", "status": "READY",
      "linked": { "source": { "id": "cksr02", "name": "Harbour Daily", "createdAt": "2026-02-01T09:00:00.000Z", "updatedAt": "2026-02-01T09:00:00.000Z", "status": "READY" } } }
  ],
  "bounded": false,
  "explanation": {
    "clauses": [
      { "clause": 0, "store": "record-table", "index": "TableRecord_qText0_idx", "rank": 1, "candidates": 1, "freshness": "transactional" }
    ],
    "pushdown": { "ids": 1, "cap": 25000, "mode": "exact" }
  }
}
```

#### No matches

The link leg found nobody, so the search never ran: `emptiedBy` names it.

Reads `{ userId }` → emits `kipory.RecordQueryPage` · 1 in → 1 out

Step settings (`with`):

```json
{
  "table": "person",
  "userId": "userInfo.userId",
  "clauses": [
    {
      "kind": "term",
      "vocabulary": "language",
      "slug": {
        "literal": "hebrew"
      }
    },
    {
      "kind": "link",
      "relation": "friend-of",
      "where": [
        {
          "property": "tag",
          "op": "eq",
          "value": {
            "literal": "close"
          }
        }
      ]
    },
    {
      "kind": "search",
      "text": {
        "literal": "loves hiking"
      }
    }
  ]
}
```

Input:

```
{ "userId": "ckpg_user_b" }
```

Output:

```
{
  "records": [],
  "bounded": false,
  "explanation": {
    "clauses": [
      { "clause": 0, "store": "term-store", "index": "RecordTerm_termId_recordId_idx", "rank": 1, "candidates": 9, "freshness": "transactional" },
      { "clause": 1, "store": "link-store", "index": "Link_eText0_idx", "rank": 3, "candidates": 0, "freshness": "transactional" }
    ],
    "pushdown": { "ids": 0, "cap": 25000, "mode": "none" }
  },
  "emptiedBy": 1
}
```

#### A value from the run

The followed guides came from a slot; the clause row says so, with the member count, never the values.

Reads `{ guideIds }` → emits `kipory.RecordQueryPage` · 1 in → 1 out

Step settings (`with`):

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
  ],
  "limit": 20,
  "fields": [
    "title",
    "startsAt"
  ]
}
```

Input:

```
{ "guideIds": ["ckg_01", "ckg_02", "ckg_03"] }
```

Output:

```
{
  "records": [
    { "id": "ckwx2a", "title": "Ridge walk at dawn", "startsAt": "2026-06-27T04:30:00.000Z", "createdAt": "2026-06-20T07:00:00.000Z", "updatedAt": "2026-06-20T07:00:05.000Z", "status": "READY" }
    /* …up to 19 more, newest-first… */
  ],
  "bounded": false,
  "explanation": {
    "clauses": [
      { "clause": 0, "store": "record-store", "index": "TableRecord_sText0_idx", "rank": 2, "candidates": 41, "freshness": "transactional", "operands": [{ "path": "value", "slot": "followed.guideIds", "members": 3 }] },
      { "clause": 1, "store": "record-store", "index": "TableRecord_sDate0_idx", "rank": 5, "candidates": 12, "freshness": "transactional", "operands": [{ "path": "value", "slot": "runInfo.now" }] }
    ],
    "pushdown": { "ids": 0, "cap": 25000, "mode": "none" }
  }
}
```

#### Linked to what matches

The outings were ranked first; the guides linked to the closest come back by start date, and `bounded` says so.

Reads `{ q }` → emits `kipory.RecordQueryPage` · 1 in → 1 out

Step settings (`with`):

```json
{
  "table": "guide",
  "clauses": [
    {
      "kind": "link",
      "relation": "led-by",
      "direction": "incoming",
      "peer": [
        {
          "kind": "search",
          "text": "request.q",
          "limit": 50
        }
      ]
    }
  ],
  "order": {
    "by": "field",
    "field": "joinedAt",
    "direction": "desc"
  },
  "limit": 20
}
```

Input:

```
{ "q": "river crossings with children" }
```

Output:

```
{
  "records": [
    { "id": "ckg_02", "title": "Maya Ben-Ami", "summary": "Leads family routes in the north", "createdAt": "2026-03-02T09:00:00.000Z", "updatedAt": "2026-03-02T09:00:04.000Z", "status": "READY" }
    /* …the other guides linked to one of the 50 closest outings… */
  ],
  "bounded": { "bound": 50, "reason": "peer-limit" },
  "explanation": {
    "clauses": [
      { "clause": 0, "store": "vector-index", "index": "outing.description", "rank": 9, "candidates": 50, "freshness": { "eventual": true, "watermark": "2026-06-15T10:02:30.000Z", "unindexed": 0 }, "findBy": "meaning", "operands": [{ "path": "peer.0.text", "slot": "request.q" }] },
      { "clause": 0, "store": "link-store", "index": "Link_validity_idx", "rank": 3, "candidates": 14, "freshness": "transactional", "operands": [{ "path": "peer.0.text", "slot": "request.q" }] }
    ],
    "pushdown": { "ids": 0, "cap": 25000, "mode": "none" }
  }
}
```

#### Page by page

No `search` clause, so the answer is complete and pages newest-first; the cursor resumes after this page.

Reads `string` → emits `kipory.RecordQueryPage` · 1 in → 1 out

Step settings (`with`):

```json
{
  "table": "person",
  "clauses": [
    {
      "kind": "field",
      "field": "city",
      "op": "eq",
      "value": {
        "literal": "Tel Aviv"
      }
    }
  ],
  "cursor": "pageCursor",
  "limit": 50
}
```

Input:

```
"eyJjcmVhdGVkQXQiOiIyMDI2LTA2LTEwVDA5OjIyOjMxLjAwMFoiLCJpZCI6ImNrd3gwYyJ9"
```

Output:

```
{
  "records": [
    { "id": "ckwx0b", "title": "Dana Cohen", "summary": "Runs a book club", "createdAt": "2026-06-09T08:22:31.000Z", "updatedAt": "2026-06-09T08:25:00.000Z", "status": "READY" }
    /* …49 more, newest-first… */
  ],
  "nextCursor": "eyJjcmVhdGVkQXQiOiIyMDI2LTA1LTAxVDEyOjAwOjAwLjAwMFoiLCJpZCI6ImNrd3g5eSJ9",
  "bounded": false,
  "explanation": {
    "clauses": [
      { "clause": 0, "store": "record-store", "index": "TableRecord_sText0_idx", "rank": 2, "candidates": 214, "freshness": "transactional" }
    ],
    "pushdown": { "ids": 0, "cap": 25000, "mode": "none" }
  }
}
```

#### Every page

`pages` reads page after page of an exact question: every match, and no cursor.

Reads `{ userId }` → emits `kipory.RecordQueryPage` · 1 in → 1 out

Step settings (`with`):

```json
{
  "table": "person",
  "userId": "userInfo.userId",
  "clauses": [
    {
      "kind": "field",
      "field": "city",
      "op": "eq",
      "value": {
        "literal": "Tel Aviv"
      }
    }
  ],
  "limit": 100,
  "fields": [
    "title"
  ],
  "pages": {
    "max": 10,
    "onMore": "fail"
  }
}
```

Input:

```
{ "userId": "ckpg_user_a" }
```

Output:

```
{
  "records": [
    { "id": "ckwx0b", "title": "Dana Cohen", "createdAt": "2026-06-09T08:22:31.000Z", "updatedAt": "2026-06-09T08:25:00.000Z", "status": "READY" }
    /* …every other match, newest-first… */
  ],
  "bounded": false,
  "explanation": {
    "clauses": [
      { "clause": 0, "store": "record-store", "index": "TableRecord_sText0_idx", "rank": 2, "candidates": 214, "freshness": "transactional" }
    ],
    "pushdown": { "ids": 0, "cap": 25000, "mode": "none" }
  }
}
```
