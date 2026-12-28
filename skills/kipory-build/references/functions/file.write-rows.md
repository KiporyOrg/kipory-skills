<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `file.write-rows` — Make an Excel file

Turn a list of rows into an Excel file, one line per row.

Headings stay in sight; numbers and dates are real ones, and a text is never run as a formula.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves this file again under the new attempt's key.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `list` → `file`
- **Also found as:** excel, xlsx, spreadsheet, export rows, excel report, workbook
- **Reads:** One list of objects, a line each. A text such as `2026-12-27` becomes a date; an object or a list inside a row is written as its JSON. _(shape hint: `list`)_
- **Emits:** A `FileRef` for the .xlsx file, saved to storage. At most 100,000 rows and 1,500,000 cells, all sheets together; past it the step fails (`SHEET_LIMIT`).
- **Inputs (`with`):** `rows`
- **Queue:** 2 attempts, exponential from 1 s; waits up to 3 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `columns` | union[], at least 1 item | no | — | The columns, in order; unset, every field the rows hold. |
| `sheetName` | string, at most 31 characters | no | `"Sheet1"` | The name of the sheet. |
| `name` | union | no | — | The file's name; .xlsx is added when missing. |
| `moreSheets` | object[], at most 49 items | no | — | Further sheets after the first, each with its own rows. |
| `rightToLeft` | boolean | no | `false` | Whether the first column stands on the right. |

### `columns` — each item is one of

- `string`

**An object with `field`, `header`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `field` | string | yes | — | The row's field it reads; `a.b` reads inside an object. |
| `header` | string | yes | — | The column's heading in the first line. |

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

### `moreSheets` — each item

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `name` | string, at most 31 characters | yes | — | The sheet's name. |
| `rows` | union | yes | — | The sheet's rows: a list of objects. |
| `columns` | union[], at least 1 item | no | — | Its columns, in order; unset, every field its rows hold. |

`rows` — one of:

- `string`
- `number`
- `boolean`
- an object with `literal` — the table below
- an object with `expr` — the table below

**`rows` › an object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**`rows` › an object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

`columns` — each item is one of:

- `string`
- an object with `field`, `header` — the table below

**`columns` › an object with `field`, `header`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `field` | string | yes | — | The row's field it reads; `a.b` reads inside an object. |
| `header` | string | yes | — | The column's heading in the first line. |

## Worked example

Writes the week's orders as a spreadsheet for the accountant.

#### Two orders

The first line reads Order, Customer, Total, Paid on. The totals add up, and the second order's date is empty.

Reads `object[]` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "sheetName": "Orders",
  "columns": [
    {
      "field": "id",
      "header": "Order"
    },
    {
      "field": "customer.name",
      "header": "Customer"
    },
    {
      "field": "total",
      "header": "Total"
    },
    {
      "field": "paidOn",
      "header": "Paid on"
    }
  ],
  "rightToLeft": false
}
```

Input:

```
[
  { "id": "1147", "customer": { "name": "Bright Studio" }, "total": 461.88, "paidOn": "2026-12-27" },
  { "id": "1148", "customer": { "name": "Ops" }, "total": 90 }
]
```

Output:

```
{
  "key": "files/project/prj_ck.../runs/run_ck.../file-3f8c1a2b.xlsx",
  "name": "table.xlsx",
  "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
}
```
