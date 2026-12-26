<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `record.tag` — Tag a record

File a record under terms of a vocabulary.

The terms given replace the record's others of that vocabulary. A table can also file its records by itself.

- **Group:** vocabularies · **Phase:** `inline` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `record id + terms` → `boolean`
- **Also found as:** tag record, categorize, classify record, label, set category
- **Reads:** Reads the record's id from `recordId` and its terms from `terms`: keys, names, or `kipory.FilingAnswer` values. _(shape hint: `record id + terms`)_
- **Emits:** `true` once the filing is staged with the run's changes; `false` when the record is missing or a person chose its terms before.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `recordId` | union | yes | — | The id of the record to file. |
| `vocabulary` | string | yes | — | The vocabulary, by key; the record's table must list it. |
| `terms` | union | yes | — | A key, a name or a list; empty removes all. |
| `chosenBy` | `flow` \| `user` | no | `"flow"` | `user` when the product's own signed-in user picked the terms. ⚠️ Say `user` only when a person picked the terms: nothing automatic changes them afterwards. |
| `userId` | union | no | — | The person a run that acts for nobody writes for. ⚠️ Only in a run that acts for nobody, like a schedule or trigger; a person's own run cannot name another. |

### `recordId` — one of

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

### `terms` — one of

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

## Worked example

Files one support ticket under the topic a step chose.

#### One topic

The ticket now stands under Billing.

Reads `mixed` → emits `boolean` · 1 in → 1 out

Step settings (`with`):

```json
{
  "recordId": "ticketId",
  "vocabulary": "topic",
  "terms": "topic"
}
```

Input:

```
{
  "ticketId": "ckwx_ticket_7",
  "topic": "billing"
}
```

Output:

```
true
```
