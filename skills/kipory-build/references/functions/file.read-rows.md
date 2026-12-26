<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `file.read-rows` — Read rows from a spreadsheet

Read an Excel or CSV file as rows, by column name.

The first filled row names the columns. A long sheet is read in parts, with a cursor for the next.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `file` → `kipory.TableRows`
- **Also found as:** excel, xlsx, csv, spreadsheet, import rows, price list, table file
- **Reads:** One .xlsx, .xlsm, .csv or .tsv file. An old .xls file has to be saved as .xlsx first. _(shape hint: `file`)_
- **Emits:** One `kipory.TableRows`: `rows`, each with `number` and `values`, the `columns`, and `nextCursor` while rows remain. An empty cell leaves its column out.
- **Inputs (`with`):** `file`
- **Queue:** 1 attempt, no backoff; waits up to 3 min; cache 1 day — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `sheet` | union | no | — | Sheet name, or its number from 1; unset, the first sheet. |
| `headerRow` | integer, at least 0 | no | — | Row with the column names, 0 for none; unset, the first filled. |
| `cursor` | union | no | — | The previous read's nextCursor; unset, from the first row. |
| `maxRows` | integer, 1 to 5000 | no | `500` | Most rows one read returns. |
| `encoding` | `auto` \| `utf-8` \| `utf-16le` \| `windows-1250` \| `windows-1251` \| `windows-1252` \| `windows-1255` \| `windows-1256` | no | `"auto"` | Character set of a CSV file; auto reads it from the text. |

### `sheet` — one of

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

Reads a supplier's price list, one row per product.

#### A price list

The code keeps its zeros: the sheet holds it as text. The Cup has no price, so no `Price`.

Reads `file` → emits `kipory.TableRows` · 1 in → 1 out

Step settings (`with`):

```json
{
  "maxRows": 500
}
```

Input:

```
prices.xlsx (application/vnd.openxmlformats-officedocument.spreadsheetml.sheet)
```

Output:

```
{
  "sheet": "Prices",
  "sheets": ["Prices", "Terms"],
  "columns": ["Code", "Product", "Price"],
  "rows": [
    { "number": 2, "values": { "Code": "007", "Product": "Mug", "Price": 4.5 } },
    { "number": 3, "values": { "Code": "008", "Product": "Cup" } }
  ],
  "total": 2
}
```
