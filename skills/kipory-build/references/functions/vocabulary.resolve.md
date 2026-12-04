<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `vocabulary.resolve` — Pick terms for a record

Pick the right terms for a record in each vocabulary you choose.

Reuses a matching term or coins a new one when allowed. Wire the output into one `term.upsert` step.

- **Group:** vocabularies · **Phase:** `inline` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `record context` → `kipory.TermResolution[]`
- **Also found as:** tag, auto tag, categorise record, assign terms
- **Reads:** Reads the record context object it proposes vocabulary values from (the configured vocabulary keys drive which vocabularies are resolved). _(shape hint: `record context`)_
- **Emits:** A list of `kipory.TermResolution`, one per resolved value. Wire this into exactly one `term.upsert` step to save them.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `vocabularies` | string[] | no | — | Which of the project's vocabularies to propose values for. ⚠️ A key the project does not declare is refused when the step runs. |
| `context` | union[] | no | — | What the model reads to make its proposal. ⚠️ Leave it empty when every vocabulary gets its value from `deterministic`, or when you are only using extraction. |
| `extractedVocabularies` | union[] | no | — | Vocabulary values already extracted; they are read, not proposed. |
| `deterministic` | object | no | — | Vocabularies mapped to their values, which skip the proposal. ⚠️ Values past a vocabulary's cap go back to the model, which picks from them. |
| `maxValues` | object | no | — | Most values per multi-value vocabulary; leave one out for no cap. ⚠️ Only applies to vocabularies that accept many values. |
| `model` | string | no | — | The proposal model by catalog id; default is the extraction model. |

### `context` — each item is one of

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

### `extractedVocabularies` — each item is one of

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

Proposes vocabulary values for a record and resolves each into a term, ready to be saved.

#### Two vocabularies

One value matched a term that already exists; the other is new and carries what is needed to create it.

Reads `object` → emits `kipory.TermResolution[]` · 1 in → 1 out

Step settings (`with`):

```json
{
  "vocabularies": [
    "category",
    "type"
  ],
  "context": [
    "context"
  ]
}
```

Input:

```
{
  "text": "Costco receipt, groceries, 15 June"
}
```

Output:

```
[
  { "outcome": "match", "vocabulary": "category", "termId": "trm_7h2" },
  { "outcome": "create-new", "vocabulary": "type", "proposedSlug": "receipt",
    "proposedLabel": "Receipt", "parentTermId": null }
]
```

#### Nothing found

The model proposed no value for any configured vocabulary, so an empty list comes back.

Reads `object` → emits `kipory.TermResolution[]` · 1 in → 1 out

Step settings (`with`):

```json
{
  "vocabularies": [
    "category",
    "type"
  ],
  "context": [
    "context"
  ]
}
```

Input:

```
{ "text": "" }
```

Output:

```
[]
```
