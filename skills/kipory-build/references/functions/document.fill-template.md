<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `document.fill-template` — Fill a Word template

Put values into the marked places of a Word file: a contract, an offer.

Write {{customer.name}} where a value goes. {{#items}} to {{/items}} repeats a part, or shows it only when true.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves this file again under the new attempt's key.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `file` → `file`
- **Also found as:** word template, mail merge, contract, docx, offer letter, fill placeholders
- **Reads:** One .docx file. The text keeps the look its place has in the file; a picture file among the values is put in as a picture. _(shape hint: `file`)_
- **Emits:** A `FileRef` for the filled .docx file, saved to storage. A place no value fills stays empty, with a warning. A part never closed fails the step (`TEMPLATE_INVALID`).
- **Inputs (`with`):** `template`
- **Queue:** 2 attempts, exponential from 1 s; waits up to 3 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `values` | union | yes | — | An object; `{{name}}` in the Word file takes its `name`. |
| `name` | union | no | — | The new file's name; unset, the template's own. |

### `values` — one of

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

### `name` — one of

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

Fills an offer's customer, date and lines into a Word template.

#### An offer

Each `{{place}}` holds its value, and the table's row between `{{#lines}}` and `{{/lines}}` is there twice.

Reads `file` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "values": "offer"
}
```

Input:

```
offer.docx (application/vnd.openxmlformats-officedocument.wordprocessingml.document)
```

Output:

```
{
  "key": "files/project/prj_ck.../runs/run_ck.../file-3f8c1a2b.docx",
  "name": "offer.docx",
  "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
}
```
