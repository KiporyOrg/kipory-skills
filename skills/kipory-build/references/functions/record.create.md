<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `record.create` — Create a record

Create a new record of the type you choose.

With a processing flow, the record is processed after the run; `process: later` holds it for Queue for processing.

- **Group:** records · **Phase:** `inline` · **Effect class:** `record-mutation`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A record owned by a user is keyed on the run's idempotency key, so a new run creates a second one unless its caller sends the same Idempotency-Key; a record the project owns converges, unless its table keeps every save.
- **I/O:** `submission object` → `kipory.RecordCreate`
- **Also found as:** save, save to table, store, add a row, insert, new record, spreadsheet
- **Reads:** The new record's fields (`fields`, or the object `data` names) and optional file ids. `null` leaves an optional field unset; a field off the type's shape fails the step. _(shape hint: `submission object`)_
- **Emits:** A `kipory.RecordCreate`: the new record's id, reused on a retry under the same key. With `userId` or `skip`, a `kipory.RecordCreateForPerson`, whose id may be absent.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `userId` | union | no | — | The person a run that acts for nobody writes for. ⚠️ Only in a run that acts for nobody, like a schedule or trigger; a person's own run cannot name another. |
| `table` | string | yes | — | The table to create a record in. |
| `data` | union | no | — | The new record's data object, whole; or use `fields`. |
| `fields` | object | no | — | The new record's fields, each a slot path, fixed value or expression. |
| `fileIds` | union | no | — | The uploaded file ids to attach to the new record. ⚠️ Each file must be the record owner's or the project's, fully uploaded, and attached nowhere else. |
| `onKeyTaken` | `refuse` \| `skip` | no | — | What to do when another record already holds the natural key. ⚠️ With `skip`, a key another record holds adds nothing and answers `keyTaken`; two payloads claiming one key fail. |
| `process` | `now` \| `later` | no | — | `now` (default) queues the record when the run ends; `later` holds it. ⚠️ A held record waits until a Queue for processing step or a reprocess queues it. |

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

### `data` — one of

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

### `fileIds` — one of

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

## Worked example

Creates one record of a chosen type and hands back its id, so the next step can process or read it.

#### A new record

The record is created and its id comes back; with a processing flow, it is processed after the run.

Reads `object` → emits `kipory.RecordCreate` · 1 in → 1 out

Step settings (`with`):

```json
{
  "table": "item",
  "data": "submission"
}
```

Input:

```
{
  "title": "Costco receipt",
  "text": "Costco, $112.00, 15 June"
}
```

Output:

```
{
  "recordId": "ckwx0a1b2c3d",
  "table": "item"
}
```

#### Sent twice

A retry under the same key reuses the id already minted, so nothing is duplicated.

Reads `object` → emits `kipory.RecordCreate` · 1 in → 1 out

Step settings (`with`):

```json
{
  "table": "item",
  "data": "submission"
}
```

Input:

```
{
  "title": "Costco receipt",
  "text": "Costco, $112.00, 15 June"
}
```

Output:

```
{
  "recordId": "ckwx0a1b2c3d",
  "table": "item"
}
```
