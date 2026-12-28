<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `file.write-text` — Save text as a file

Save a text, such as CSV, HTML or JSON, as a stored file.

The text is saved as it is. For a CSV file, make its text in a step before.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves this file again under the new attempt's key.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `string` → `file`
- **Also found as:** csv file, save as file, text file, export file, html file, json file
- **Reads:** One text, saved as it is. For rows, `text.csv` makes the CSV text; its `bom` setting helps Excel read other alphabets. _(shape hint: `text`)_
- **Emits:** A `FileRef` for the file, saved to storage. A text over 25 MB fails the step (`FILE_TOO_LARGE`).
- **Inputs (`with`):** `text`
- **Queue:** 2 attempts, exponential from 1 s; waits up to 1 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `type` | `text` \| `csv` \| `markdown` \| `html` \| `json` \| `xml` | no | — | What the text is; unset, what the name's ending says. |
| `name` | union | no | — | The file's name; its type's ending is added when missing. |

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

Saves the CSV text an earlier step made, to attach it later.

#### A CSV file

The name's ending says it is CSV, so no type is set.

Reads `string` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "name": "orders.csv"
}
```

Input:

```
id,total
1147,461.88
```

Output:

```
{
  "key": "files/project/prj_ck.../runs/run_ck.../file-3f8c1a2b.csv",
  "name": "orders.csv",
  "mime": "text/csv"
}
```
