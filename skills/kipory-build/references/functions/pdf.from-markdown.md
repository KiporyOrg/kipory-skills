<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `pdf.from-markdown` — Make a PDF

Turn a text with headings, tables and pictures into a PDF file.

For invoices, reports and letters. The text is Markdown; a logo, a footer and page numbers are settings.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves this file again under the new attempt's key.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `string` → `file`
- **Also found as:** pdf, invoice, report, certificate, letter, print, markdown to pdf
- **Reads:** One Markdown text. Hebrew and Arabic run from right to left on their own. Web pictures aren't fetched: give them in `pictures`. _(shape hint: `text`)_
- **Emits:** A `FileRef` for the PDF, saved to storage. Past 200 pages the step fails (`PDF_TOO_LONG`). A picture nobody gave leaves its words and a warning.
- **Inputs (`with`):** `text`
- **Queue:** 2 attempts, exponential from 1 s; waits up to 3 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `title` | union | no | — | A title above the text, also the file's own title. |
| `logo` | union | no | — | A picture file for the top of the first page. |
| `pictures` | union[], at most 20 items | no | — | Picture files; the text places one by its name, as Markdown does. |
| `rows` | union | no | — | A list of objects drawn as a table, at `[[table]]` or last. |
| `columns` | union[], at least 1 item | no | — | The table's columns; unset, every field the rows hold. |
| `footer` | union | no | — | A line at the foot of every page. |
| `pageNumbers` | boolean | no | `true` | Whether every page shows its number. |
| `paper` | `a4` \| `letter` | no | `"a4"` | The page's size: a4, or letter for the United States. |
| `landscape` | boolean | no | `false` | Whether pages lie on their side, for a wide table. |
| `color` | string | no | `"#1f2937"` | The colour of titles, links and table lines, as #1d4ed8. |
| `name` | union | no | — | The file's name; .pdf is added when missing. |

### `title` — one of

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

### `logo` — one of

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

### `pictures` — each item is one of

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

### `rows` — one of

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

### `columns` — each item is one of

- `string`

**An object with `field`, `header`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `field` | string | yes | — | The row's field it reads; `a.b` reads inside an object. |
| `header` | string | yes | — | The column's heading in the first line. |

### `footer` — one of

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

Makes an invoice from a short text and the order's lines.

#### An invoice

One page: the title, the text, and the two lines as a table where `[[table]]` stood.

Reads `string` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "title": "invoice.title",
  "rows": "order.lines",
  "columns": [
    {
      "field": "item",
      "header": "Item"
    },
    {
      "field": "quantity",
      "header": "Quantity"
    },
    {
      "field": "total",
      "header": "Total"
    }
  ],
  "pageNumbers": true,
  "paper": "a4",
  "landscape": false,
  "color": "#1f2937"
}
```

Input:

```
Dear Bright Studio,

thank you for your order.

[[table]]

**Total due: 461.88**
```

Output:

```
{
  "key": "files/project/prj_ck.../runs/run_ck.../pdf-3f8c1a2b.pdf",
  "name": "document.pdf",
  "mime": "application/pdf"
}
```
