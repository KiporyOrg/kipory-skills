<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `text.compare` — Compare two texts

Find what was added and removed between two texts.

For two versions of a page, a contract or an answer. Exact, without AI.

- **Group:** values · **Phase:** `inline` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `two texts` → `kipory.TextComparison`
- **Also found as:** diff, what changed, compare versions, track changes, difference between texts
- **Reads:** Two texts in any language; a missing one counts as empty. _(shape hint: `two texts`)_
- **Emits:** A `kipory.TextComparison`: `same`, `similarity` from 0 to 1, how many words or lines were `added` and `removed`, and `changes`, both texts in order.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `before` | union | yes | — | The earlier text. |
| `after` | union | yes | — | The later text. |
| `by` | `words` \| `lines` | no | `"words"` | `words` for writing, `lines` for lists, tables and code. |

### `before` — one of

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

### `after` — one of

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

Finds what a shop changed in its delivery terms.

#### Delivery terms

Reads `object` → emits `kipory.TextComparison` · 1 in → 1 out

Step settings (`with`):

```json
{
  "before": "terms.saved",
  "after": "terms.today",
  "by": "words"
}
```

Input:

```
{
  "saved": "Delivery takes 3 days.",
  "today": "Delivery takes 5 days."
}
```

Output:

```
{
  "same": false,
  "similarity": 0.8,
  "added": 1,
  "removed": 1,
  "changes": [
    { "kind": "same", "text": "Delivery takes " },
    { "kind": "removed", "text": "3" },
    { "kind": "added", "text": "5" },
    { "kind": "same", "text": " days." }
  ]
}
```
