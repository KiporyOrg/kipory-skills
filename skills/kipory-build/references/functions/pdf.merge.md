<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `pdf.merge` — Join PDFs into one

Put several PDFs into one, page after page.

Text stays text. A form's answers stay as they look, and can't be edited in the joined file.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves this file again under the new attempt's key.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `file` → `file`
- **Also found as:** combine pdfs, merge pdfs, one pdf, append pages, cover page
- **Reads:** PDF files. One locked with a password, or locked by its owner against taking pages out, is refused. _(shape hint: `file`)_
- **Emits:** A `FileRef` for the joined PDF, saved to storage. At most 200 files, 5,000 pages and 100 MB together; past it the step fails (`DOCUMENT_LIMIT`).
- **Queue:** 2 attempts, exponential from 1 s; waits up to 3 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `files` | union[], 1 to 50 items | yes | — | The PDFs in their order; a list of files is taken whole. |
| `name` | union | no | — | The new file's name; .pdf is added when missing. |

### `files` — each item is one of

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

Puts a letter and the invoice after it into one PDF.

#### A letter and an invoice

One file: the letter's page, then the invoice's two.

Reads `object` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "files": [
    "documents.letter",
    "documents.invoice"
  ]
}
```

Input:

```
{
  "letter": { "name": "letter.pdf", "mime": "application/pdf" },
  "invoice": { "name": "invoice-1147.pdf", "mime": "application/pdf" }
}
```

Output:

```
{
  "key": "files/project/prj_ck.../runs/run_ck.../pdf-3f8c1a2b.pdf",
  "name": "document.pdf",
  "mime": "application/pdf"
}
```
