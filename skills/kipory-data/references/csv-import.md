# An Excel or CSV file into records

The "one file, many records" import in `files-and-imports.md` is a few steps: `file.read-rows`,
a stop for a file too long for one read, a `value.transform` that checks the rows, an `each` over the valid ones with `record.create` inside,
and a `return`. This page is a worked flow and the things that go wrong around it.

```yaml
steps:
  - key: sheet
    function: file.read-rows
    with: { file: file, maxRows: 1000 }
  - key: whole
    if:
      - test: { filled: sheet.nextCursor }
        steps:
          - key: tooLong
            fail:
              {
                code: DOCUMENT_LIMIT,
                message: "The file has more than 1,000 rows. Split it.",
                status: 422,
              }
  - key: checked
    function: value.transform
    with: { expression: "<the expression below>" }
  - key: imported
    if:
      - test: { has: checked }
        steps:
          - key: perRow
            each: checked.valid
            as: row
            steps:
              - key: created
                function: record.create
                with: { table: product, data: row }
            out: { id: created.id }
          - key: answer
            return:
              total: sheet.total
              created: { expr: "$count(perRow)" }
              rejected: checked.rejected
    else:
      steps:
        - key: unreadable
          fail:
            {
              code: NO_RESULT,
              message: "The rows could not be checked.",
              status: 422,
            }
```

`file.read-rows` reads Excel (`.xlsx`, `.xlsm`), CSV and TSV. It finds a CSV file's separator and
character set by itself, and a comma or a line break inside quotes stays in its cell. The first row
with data names the columns; when a title stands above it, say which row it is with `headerRow`. An
Excel file with several sheets gives the first, or the one `sheet` names.

## The expression

It reads `sheet` (the value of the `file.read-rows` step) and answers the rows fit to write and the
rows it rejected with a reason each. The columns here are `sku`, `name` and `price`; change the
places that name them.

```
(
  $rows := sheet.rows;
  $cell := function($r, $column) {
    $exists($lookup($r.values, $column))
      ? $replace($string($lookup($r.values, $column)), /^\s+|\s+$/, "") : ""
  };
  $skus := [$map($rows, function($r) { $cell($r, "sku") })];
  $why := function($r, $i) {
    $skus[$i] = "" ? "sku is missing"
    : $not($contains($cell($r, "price"), /^[0-9]+(\.[0-9]+)?$/)) ? "price is not a number"
    : $skus[$i] in $filter($skus, function($s, $j) { $j < $i }) ? "sku repeats an earlier row"
  };
  $judged := $map($rows, function($r, $i) { $merge([$r, { "reason": $why($r, $i) }]) });
  {
    "valid": [$map($filter($judged, function($r) { $not($exists($r.reason)) }), function($r) {
      { "sku": $cell($r, "sku"), "name": $cell($r, "name"), "price": $number($cell($r, "price")) }
    })],
    "rejected": [$map($filter($judged, function($r) { $exists($r.reason) }), function($r) {
      { "row": $r.number, "reason": $r.reason }
    })]
  }
)
```

For `sku,name,price` followed by `A1,Mug,4.5`, `A2,Cup,`, `A1,Dup,3` it answers
`{ "valid": [{ "sku": "A1", "name": "Mug", "price": 4.5 }], "rejected": [{ "row": 3,
"reason": "price is not a number" }, { "row": 4, "reason": "sku repeats an earlier row" }] }`. A
file holding only the header answers `{ "valid": [], "rejected": [] }`.

Why it is written this way:

- **`row` is the number the person sees in their spreadsheet.** `file.read-rows` gives it as each
  row's `number`, empty rows counted, so a rejected row can be found and corrected.
- **An empty cell is missing from `values`.** `$cell` answers `""` for it. It also turns a number
  into text and back, because one file holds a price as a number and the next as text.
- **`$replace` cleans the ends of a cell, not `$trim`.** `$trim` also turns every line break inside
  the text into a space, so an address or a note of several lines would arrive as one.
- **Every row is reached through a variable** (`$r.values`, never a bare `values`). A bare name in the
  lambda body is read as a value of the flow named `values`, which does not exist.
- **`valid`, `rejected` and `$skus` are wrapped in `[ … ]`.** JSONata returns a one-item sequence as
  the bare item; without the brackets a file with exactly one valid row yields an object, and the
  `each` over it fails at run time.
- **It nests iteration two deep and no deeper** — the limit an expression is allowed. A third level
  is refused at save.

## What goes wrong around it

- **A file with no valid rows.** `valid` is `[]`, the `each` runs nothing and gives `[]`, and the
  `return` answers `created: 0` beside the rejected rows.
- **More rows than one read.** One read gives up to `maxRows` (5,000 at most) and stops earlier when
  the rows outgrow one step's value; `nextCursor` is there while rows remain. Read on with it as
  `cursor`, in a `repeat` block (`kipory-build`'s `references/packs/flows-and-actions.md`), or stop
  the import as `whole` does. Never answer as if the first part were the file.
- **More rows than one `each` takes.** A list longer than the project's limit (1,000 by default)
  fails the `each` with `FAN_OUT_OVER_LIMIT`, and one longer than its own `maxItems` fails with
  `EACH_OVER_MAX_ITEMS`: nothing is dropped in silence.
- **The check answers nothing.** `value.transform` gives nothing when its expression does (a
  `null`), so the save asks for the `has checked` test (`STEP_INPUT_MAY_BE_ABSENT`). Its fields
  are untyped, so reading `checked.valid` warns `STEP_INPUT_FIELD_UNTYPED`; the expression above
  always answers both.
- **A price with a decimal comma.** `4,50` is refused above as no number. Where files come from
  countries that write it so, use `$replace($cell($r, "price"), ",", ".")` in both places.
- **A key repeated inside the file.** Two rows carrying the same natural key with different data
  are two creates under one key: the second is `409 RECORD_NATURAL_KEY_TAKEN` and the whole run is
  discarded, the first row with it. Reject the repeat in the check, as `$why` does.
- **A changed row on re-import.** The same file again converges on the same records. A row whose
  key a record already holds but whose data differs is that same 409. To update on re-import, look
  the key up first and branch with an `if` (`kipory-build`'s `references/endpoint-answers.md`), or send the rows as
  `POST /v1/records/bulk` with `onKeyTaken: "update"`.
