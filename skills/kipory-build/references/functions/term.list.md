<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `term.list` — List a vocabulary's terms

Read the terms of a vocabulary, in the order of their labels.

Each term comes with its labels, parent and attributes. One merged into another is left out.

- **Group:** vocabularies · **Phase:** `inline` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `a vocabulary` → `kipory.Term[]`
- **Also found as:** all categories, list tags, filter choices, dropdown
- **Reads:** Reads the vocabulary from `vocabulary` and a parent term from `parentTermId` when that is set. _(shape hint: `a vocabulary`)_
- **Emits:** A list of `kipory.Term` by label, empty when there are none. A longer vocabulary gives its first `limit` terms and the warning `TERM_LIST_CUT`.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `vocabulary` | union | yes | — | Which vocabulary to list: a run path, or `{ literal: <key> }`. |
| `parentTermId` | union | no | — | A parent term's id, to list only the terms directly under it. ⚠️ Set and empty in the run, it lists the top terms; not set, all of them. |
| `status` | `active` \| `archived` \| `any` | no | — | Which terms to list by status; empty lists active ones. |
| `limit` | integer, 1 to 1000 | no | `200` | How many terms come back at most, 1 to 1000; default 200. |

### `vocabulary` — one of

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

### `parentTermId` — one of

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

A vocabulary's terms come back by label, ready for a page's filter.

#### The whole list

Two terms, one under the other. A page shows `label` and filters records by `slug`.

Reads `string` → emits `kipory.Term[]` · 1 in → 1 out

Step settings (`with`):

```json
{
  "vocabulary": {
    "literal": "category"
  }
}
```

Input:

```
{
  "language": "he"
}
```

Output:

```
[
  { "termId": "term_category_rainwear", "slug": "rainwear", "label": "Rainwear",
    "labels": { "he": "ביגוד גשם" }, "attributes": {}, "status": "active" },
  { "termId": "term_category_umbrella", "slug": "umbrella", "label": "Umbrella",
    "labels": {}, "parentTermId": "term_category_rainwear",
    "parentSlug": "rainwear", "attributes": {}, "status": "active" }
]
```

#### The terms under one

Only the terms directly under the given one.

Reads `string` → emits `kipory.Term[]` · 1 in → 1 out

Step settings (`with`):

```json
{
  "vocabulary": {
    "literal": "category"
  },
  "parentTermId": "parent"
}
```

Input:

```
{
  "parent": "term_category_rainwear"
}
```

Output:

```
[
  { "termId": "term_category_umbrella", "slug": "umbrella", "label": "Umbrella",
    "labels": {}, "parentTermId": "term_category_rainwear",
    "parentSlug": "rainwear", "attributes": {}, "status": "active" }
]
```
