<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `file.from-base64` — Save base64 content as a file

Turn base64 text, such as a document sent in JSON, into a stored file.

Decodes the bytes exactly, so a PDF, image or any binary file survives; later steps read it as a file.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves this file again under the new attempt's key.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `string` → `file`
- **Also found as:** base64 to file, decode base64, upload sent as base64, document in json, save attachment
- **Reads:** Base64 text, standard or URL-safe, with or without `=` and line breaks, or a `data:` link. Pass a plain path, not an expression. _(shape hint: `string`)_
- **Emits:** A `FileRef` for the decoded bytes, saved to storage. An empty one when the input is blank.
- **Inputs (`with`):** `content`
- **Queue:** 2 attempts, exponential from 1 s; waits up to 1 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `name` | union | no | — | The file's name; its type's extension is added when missing. ⚠️ Read it by a plain path; an expression over the content's object fails on a large file. |
| `contentType` | union | no | — | The file's type (`application/pdf`); unset, from a `data:` link or the bytes. ⚠️ A PDF, PNG, JPEG, GIF or WebP type is checked against the bytes; a mismatch fails the step. |
| `maxBytes` | integer, more than 0, at most 100000000, in bytes | no | `25000000` | Largest decoded file in bytes; a bigger one fails. ⚠️ A signed-in call's body is at most 5 MiB (about 3.9 MB of file); a public endpoint's 256 KiB. |
| `allowedMimePatterns` | string[] | no | — | File types to accept, as RE2 regular expressions; empty accepts anything. |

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

### `contentType` — one of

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

Decodes a document a caller sent as base64 inside JSON and saves it as a file, so a later step can read its text.

#### A PDF sent in JSON

The bytes start with `%PDF-`, so the declared type holds and the file is saved as `quote.pdf`.

Reads `string` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "name": "fileName",
  "contentType": "contentType"
}
```

Input:

```
"JVBERi0xLjcKJeLjz9MKMSAwIG9iago8PC9UeXBlL0NhdGFsb2c..."
```

Output:

```
{
  "key": "files/user/usr_ck.../runs/run_ck.../decode-3f8c1a2b.pdf",
  "name": "quote.pdf",
  "mime": "application/pdf"
}
```

#### Not the declared type

The caller said `application/pdf` but sent a PNG, so the step fails and nothing is saved.

Reads `string` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "contentType": "contentType"
}
```

Input:

```
"iVBORw0KGgoAAAANSUhEUgAAAAEAAAAB..."
```

Output:

```
Error: FILE_TYPE_MISMATCH — the content is declared application/pdf
  but its bytes are image/png.
```

#### Blank content

Nothing to decode, so the result is an empty file.

Reads `string` → emits `file` · 1 in → 1 out

Input:

```
""
```

Output:

```
{
  "key": "",
  "name": "",
  "mime": ""
}
```
