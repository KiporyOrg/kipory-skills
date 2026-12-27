<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `document.read-scan` — Read text from a scan

Read the printed text on a scan or a photo of paper.

A page with writing it could not read is marked, so a flow can send it to an AI step.

- **Origin:** `ability`
- **Group:** files · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `file` → `kipory.ScannedText`
- **Also found as:** ocr, scan, scanned pdf, photo of paper, receipt, recognize text, text from picture
- **Reads:** One PDF or picture: JPEG, PNG, WebP, TIFF or an iPhone's HEIC. PDF pages with text of their own are read as text. Handwriting is not read, only marked. _(shape hint: `file`)_
- **Emits:** One `kipory.ScannedText`: `text`, the `pages` with `needsReview` and `unreadAreas`, and `nextCursor` while pages remain.
- **Use it:** When the text is in a picture: a scanned PDF, a photographed receipt, a fax.
- **When not:** Not for handwriting, or for a PDF whose text can be selected: document.read-page reads that faster.
- **Returns:** The text of each page, and which pages a person or an AI step should check.
- **Inputs (`with`):** `file`
- **Queue:** 1 attempt, no backoff; waits up to 3 min; cache 30 days — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh); an answer that brought nothing (empty, not found, private) is kept 1 hour at most, and one Kipory could not read is never kept

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `languages` | string[] of `en` \| `ar` \| `de` \| `es` \| `fr` \| `he` \| `it` \| `pt` \| `ru` \| `uk`, 1 to 4 items | no | `["en"]` | Languages on the page, the main one first; others are misread. |
| `cursor` | union | no | — | The previous read's nextCursor; unset, from the first page. |
| `maxPages` | integer, 1 to 20 | no | `10` | Most pages one read returns. |
| `fields` | string[], at least 1 item | no | — | Keep only these fields of each item (top-level names of its type). Absent: every field. |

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

Reads a photographed invoice and marks what it could not read.

#### A photographed invoice

The signature at the bottom gave no words, so the page is marked and the place is named.

Reads `file` → emits `kipory.ScannedText` · 1 in → 1 out

Step settings (`with`):

```json
{
  "languages": [
    "en"
  ],
  "maxPages": 10
}
```

Input:

```
invoice.jpg (image/jpeg)
```

Output:

```
{
  "text": "INVOICE 1147\nDesk lamp 3 27.90 83.70\nTotal due 461.88",
  "pageCount": 1,
  "pages": [
    {
      "page": 1,
      "text": "INVOICE 1147\nDesk lamp 3 27.90 83.70\nTotal due 461.88",
      "readBy": "picture",
      "confidence": 95,
      "needsReview": true,
      "unreadAreas": [
        { "x": 0.1, "y": 0.82, "width": 0.3, "height": 0.06 }
      ]
    }
  ],
  "needsReview": true
}
```
