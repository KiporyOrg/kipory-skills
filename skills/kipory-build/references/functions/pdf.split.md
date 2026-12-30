<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `pdf.split` — Split a PDF

Take pages out of a PDF, or cut it into smaller files.

Each new file holds only its own pages. Unset, every page becomes a file.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves this file again under the new attempt's key.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `file` → `file[]`
- **Also found as:** extract pages, separate pages, cut a pdf, one page, payslips
- **Reads:** One PDF, cut into at most 500 files. One locked against taking pages out is refused. _(shape hint: `file`)_
- **Emits:** A list of files, in the order asked, named after the PDF and their pages. Pages the PDF doesn't have fail the step (`PAGE_RANGE_INVALID`).
- **Inputs (`with`):** `pdf`
- **Queue:** 2 attempts, exponential from 1 s; waits up to 3 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `ranges` | string[], 1 to 500 items | no | — | A file for each: `7`, `2-5`, or `5-` to the last page. |
| `pagesPerFile` | integer, 1 to 5000 | no | `1` when unset | Or cut it into files of so many pages; 1 unless set. |

## Worked example

Cuts a month's payslips into one file for each person.

#### Two payslips

Two files of one page each: send each to its own person.

Reads `file` → emits `file[]` · 1 in → 1 out

Step settings (`with`):

```json
{
  "pagesPerFile": 1
}
```

Input:

```
payslips.pdf (application/pdf)
```

Output:

```
[
  {
    "key": "files/project/prj_ck.../runs/run_ck.../pdf-3f8c1a2b.pdf",
    "name": "payslips 1.pdf",
    "mime": "application/pdf"
  },
  {
    "key": "files/project/prj_ck.../runs/run_ck.../pdf-91d04e77.pdf",
    "name": "payslips 2.pdf",
    "mime": "application/pdf"
  }
]
```
