<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `file.pack` — Make a zip

Put several files into one zip to download or send.

Each file keeps its name; two of one name are numbered. `file.unpack` opens a zip.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves this file again under the new attempt's key.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `file` → `file`
- **Also found as:** zip, archive, download all, bundle files, compress
- **Reads:** Files of any kind, each named alone or in a list. _(shape hint: `file`)_
- **Emits:** A `FileRef` for the zip, saved to storage. At most 200 files and 100 MB together; past it the step fails.
- **Queue:** 2 attempts, exponential from 1 s; waits up to 3 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `files` | union[], 1 to 50 items | yes | — | The files to put in; a list of files is taken whole. |
| `name` | union | no | — | The zip's name; .zip is added when missing. |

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

Packs an order's invoices for one download.

#### Two invoices

One zip with both invoices under their own names.

Reads `file[]` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "files": [
    "invoices"
  ]
}
```

Input:

```
[
  { "name": "january.pdf", "mime": "application/pdf" },
  { "name": "february.pdf", "mime": "application/pdf" }
]
```

Output:

```
{
  "key": "files/project/prj_ck.../runs/run_ck.../file-3f8c1a2b.zip",
  "name": "files.zip",
  "mime": "application/zip"
}
```
