<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `document.read-page` — Read a document page

Read part of a document with locations for each passage.

Read plain text, Markdown, selectable PDF, EPUB, DOCX or PPTX in batches that can cross printed pages.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `file` → `kipory.DocumentPage`
- **Also found as:** read a book, document passages, source locations, resume reading, docx, powerpoint, slides, epub, markdown
- **Reads:** One file with readable text; a scan goes to `document.read-scan`. Reuse the same file to continue. _(shape hint: `file`)_
- **Emits:** One `kipory.DocumentPage`. Check coverage on the final page before relying on the whole document.
- **Inputs (`with`):** `file`
- **Queue:** 1 attempt, no backoff; waits up to 3 min; always fetches fresh regardless of `reuseResultsForMinutes`

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `format` | `auto` \| `txt` \| `markdown` \| `pdf` \| `epub` \| `docx` \| `pptx` | no | `"auto"` | Detect the format from the file or choose it explicitly. |
| `cursor` | union | no | — | Previous nextCursor value, omitted for the first page. |
| `maxEntries` | integer, 1 to 100 | no | `32` | Maximum entries on one page, including locations and issues. |
| `maxCharacters` | integer, 16384 to 500000 | no | `120000` | Maximum characters in the whole JSON page, including source locations. |

### `cursor` — one of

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

Read a manual in order. Save the next cursor with each batch to resume without losing your place.

#### Start a manual

The first two entries identify the file and locate its opening word.

Reads `file` → emits `kipory.DocumentPage` · 1 in → 1 out

Step settings (`with`):

```json
{
  "format": "auto",
  "maxEntries": 2,
  "maxCharacters": 120000
}
```

Input:

```
manual.txt (text/plain)
```

Output:

```
{
  "schemaVersion": 1,
  "source": {"format":"txt","revision":"r1","parserVersion":"txt.1","extractionId":"e1"},
  "first": 0, "after": 2, "textStart": 0, "textEnd": 5,
  "entries": [
    {"kind":"unit","seq":0,"unitId":"u0","index":0,"locator":{"part":"file"},"state":"readable"},
    {"kind":"text","seq":1,"unitId":"u0","blockId":"b0","blockIndex":0,"role":"paragraph","from":0,"to":5,"start":0,"text":"Setup","last":true,"spans":[{"from":0,"to":5,"mapping":"direct","locator":{"part":"file","from":0,"to":5}}]}
  ],
  "done": false, "nextCursor": "opaque-a"
}
```
