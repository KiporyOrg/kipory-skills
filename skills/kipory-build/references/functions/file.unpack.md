<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `file.unpack` — Unpack a zip or an email

Save the files inside a zip, or an email's attachments.

Each file inside is saved with its own name and type. A zip inside the zip stays a zip.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves these files again under the new attempt's keys.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `file` → `file[]`
- **Also found as:** unzip, zip, archive, extract files, save attachments, email attachments
- **Reads:** One .zip, .eml or .msg file, holding at most 100 MB unpacked. One locked with a password is refused. _(shape hint: `file`)_
- **Emits:** A list of files, in the order they stand inside; an empty list when there are none. Two files with one name keep their folder's name too.
- **Inputs (`with`):** `file`
- **Queue:** 2 attempts, exponential from 1 s; waits up to 3 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `maxFiles` | integer, 1 to 500 | no | `100` | Most files to save; a file holding more fails the step. |
| `inlinePictures` | boolean | no | `false` | Also save pictures shown inside an email's text, such as logos. |

## Worked example

Saves the invoices someone sent together in one zip.

#### Two invoices in a zip

Each is a file of its own now: run a step on each item of the list to read them.

Reads `file` → emits `file[]` · 1 in → 1 out

Step settings (`with`):

```json
{
  "maxFiles": 100
}
```

Input:

```
invoices.zip (application/zip)
```

Output:

```
[
  {
    "key": "files/user/usr_ck.../runs/run_ck.../unpack-3f8c1a2b.pdf",
    "name": "january.pdf",
    "mime": "application/pdf"
  },
  {
    "key": "files/user/usr_ck.../runs/run_ck.../unpack-91d04e77.pdf",
    "name": "february.pdf",
    "mime": "application/pdf"
  }
]
```
