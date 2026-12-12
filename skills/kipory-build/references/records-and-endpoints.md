# Flows over records

<!-- field-ok: runInfo — a provider value the platform fills, not a request field -->

**A read is a query; a flow only when it computes.** A list or a lookup an endpoint answers, or a read several flows repeat, is declared once as a query under its table and read with one `record.query` step naming it — [queries.md](queries.md) (§11), with a complete worked document; its `GET` endpoint declares only its path. Any other answer of records — a page under another paging name, the record a write changed — is declared with the endpoint's `answer` in one of the table's selections ([endpoint-answers.md](endpoint-answers.md), §8), not built in `value.transform`. The shapes below are for what a query does not do.

Two shapes for flows that read and write the project's records: §7 and §10. The other sections live on their own pages:

| Section   | Page                               | Answers                                                                                                                                                                      |
| --------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| §1, §3–§5 | `patterns.md`                      | a line of steps, a sub-flow and a run for each person, repeat until done, branch / `try` / `fail` / `parallel`                                                               |
| §2, §6    | `fan-out.md`                       | the `each` and `parallel` blocks, a job longer than one run, totals across elements                                                                                          |
| —         | `utilities.md`                     | the small functions most flows use (`text.interpolate`, `list.concat`, `record.read`) and `value.transform`'s JSONata habits                                                 |
| §7, §10   | `records-and-endpoints.md`         | a record's processing flow; a value rolled up from linked records                                                                                                            |
| §8        | `endpoint-answers.md`              | what an endpoint can answer: the body shape, rows, a 404, a 422 with your message, a 403 for a key, optional query filters, a filter on a list field, natural-key collisions |
| §9        | `record-query.md`                  | `record.query`: a per-user feed, "due now", the clause grammar, and totals with `record.aggregate`                                                                           |
| §11       | `queries.md`, `query-endpoints.md` | queries: a read declared once, its sets, params and selections; then a named query in a flow, the query endpoint that pages itself, ETag, the preview                        |

The section numbers are one sequence across these pages, so "§8" means the same section wherever it is cited. `models.md` holds which model function to use, `text.decide` questions, model bindings and prices.

## 7. Process a record on ingest

**Shape:** a table bound to a **processing flow**; each record the table receives runs it once, and what the flow's `return` gives becomes the record's `derived` fields.

The contract the flow is held to:

- **Its inputs are named after the record.** Each input reads the submitted field of the same name. Three more names come from the record row itself: `recordId` (string), `createdAt` (ISO timestamp) and `files` — the files attached to the record (`files: file[]`). Binding the flow refuses a required input that is none of those three and not a required field of the table's type; a field the type leaves optional is an optional input (`string?`), and reading it as required is `STEP_INPUT_MAY_BE_ABSENT` until you guard it.
- **It declares at least one output**, or binding it is refused with `TABLE_OUTPUT_EMPTY`. A flow that only files terms or writes elsewhere still needs one — return a small computed value.
- **The table decides.** A table with a processing flow creates records pending and queues each for processing: one created through the records API at once, one a flow creates with `record.create` when that flow's run ends. To hold a record and process it later, give the create `process: "later"`: it stays pending (`pendingRun: "held"`), nothing fails it, and a `record.enqueue-process` step queues it when you choose. A table with no processing flow creates records ready.
- **A flow writes a record whole or field by field.** `record.create` and `record.update` take `data` — an argument naming the whole object (`data: shaped`) — or `fields`, one argument per table field: `{title: page.title, status: {literal: new}, tags: page.tags}`. Never both (`FIELDS_AND_DATA_BOTH`). The save checks each `fields` key against the table (`FIELDS_ENTRY_UNKNOWN`, with the nearest name) and each value's type against the field; an entry read `optional` that is nothing is left off the record.
- **A status has two spellings.** The records API writes it lower-case (`pending`, `ready`); inside a flow — `setStatus` and `requireStatus` on `record.update`, `statuses` on a read, a row's `status` — it is upper-case (`PENDING`, `READY`).

In a document:

```yaml kipory:request=project-document
kipory: 13
types:
  Note:
    type: object
    properties:
      title: { type: string }
      body: { type: string }
    required: [title, body]
flows:
  summarise-note:
    label: Summarise note
    inputs:
      body: string
    outputs:
      summary: string
    steps:
      - key: summary
        function: text.generate
        with: { prompt: "Summarise this note in one sentence.\n\n{{body}}" }
      - key: done
        return: { summary: summary }
tables:
  note:
    type: Note
    owner: project
    flow: summarise-note
```

Plan it first ([document.md](document.md)): the plan judges the flow as it will stand. A record created with `POST /v1/records { project, table: "note", data: { title, body } }` goes `pending`, then `ready` with `derived.summary`. Preview the flow on a stored record with `input: { kind: "record", recordId }`.

**File in, searchable text out.** The most common processing flow: the record carries one uploaded file, a PDF or a text file, and the flow returns one `body` to index (`uses: { search: [{ field: body, family: processed }] }` on the table). Inputs `files: file[]`, output `body: string`; one `if` picks the reader by the file's type, and every path ends:

```yaml
steps:
  - key: route
    if:
      - test: { matches: ["files[0].mime", "^application/pdf$"] }
        steps:
          - key: pdf
            function: pdf.parse
            with: { file: "files[0]" }
          - key: pdfBody
            return: { body: pdf.text }
      - test: { has: "files[0]" }
        steps:
          - key: plain
            function: file.read-text
            with: { file: "files[0]" }
          - key: plainBody
            return: { body: plain }
    else:
      steps:
        - key: noFile
          fail: { code: NO_RESULT, message: "The record has no file to read." }
```

A **scanned** PDF has no text layer: `pdf.parse` answers empty `text` with a `pageCount`, so `body` comes out empty and the record has no text to index. Where scans arrive, branch on `{filled: pdf.text}` into `pdf.screenshot` and a vision-model `text.generate` — `kipory-extract` has that branch and its cost.

**Getting the file onto the record.** `POST /v1/records` takes no files. Either create the record from a flow — `record.create` with `fileIds` holding the `fileId`s the upload handshake confirmed; the record is queued with its files when the run ends — or create the record, attach the file with `POST /v1/files/{id}/attach { record }`, and reprocess it; the attach itself runs nothing. On that second path the record's first run happens before the attach and finds no file (the `fail` above); the reprocess after the attach is the run that reads it. `kipory-data` owns the handshake, the attach and the reprocess.

**A file as a flow input.** A flow input of type `file` (not a processing flow's `files`) takes a file reference `{ "key", "name", "mime" }` — never a `fileId`, which is refused `Expected object`. `key` is the one `POST /v1/files/upload-url` (with `project`) returned; `name` and `mime` are the `fileName` and `contentType` you sent it. The same object goes in a preview's `inputs` and in an endpoint's request body: `{ "csv": { "key": "<key>", "name": "products.csv", "mime": "text/csv" } }`.

## 10. Keep a value rolled up from linked records

A parent that shows its children's count, total or average declares it as a **computed** field, and Kipory keeps it:

```json
"recipes": {
  "computed": {
    "reviewCount": {
      "rollup": {
        "relation": "review-of",
        "count": true,
        "where": [{ "kind": "field", "field": "hidden", "op": "eq", "value": false }]
      }
    }
  }
}
```

- **Each field read in a rollup is a `filter` field of the related table** (`hidden` above; `stars` for a `sum` of stars), one of the related table's own computed fields, or a filter the relation's links carry. The plan refuses any other field, and you may add the `filter` use in the same document.
- **A `distinct` list keeps at most 100 values.** Its `max` is required and may not pass 100; a larger one is refused `COMPUTED_DISTINCT_TOO_LONG`. Past `max` values, the list keeps the first ones in its order (`by`, `order`) and drops the rest.
- **A valueless `min`/`max`/`latest` leaves sorts** unless it has `ifNone`: `"createdAt"` or `{ "value": … }` (else `COMPUTED_IF_NONE_INVALID`).
- **`eq false` skips records where the field is absent**: a missing value never equals `false`. Make the field required (or always write it), or count with no `where`.
- **The value follows every change, a few seconds later.** A child created, moved to another parent, edited or deleted — through a flow, the records API or an erasure — and the parent is recomputed. Existing records get the value when you declare it; the plan shows a `recompute` line with their count. It is free and is not a run.
- **Read it as a field of the parent.** A flow's `record.read` / `record.query` row carries it beside the record's own fields; `GET /v1/records/{id}` answers `computed`, `computedAt` and `computing` (true while a recompute is due). Sync on `computedAt`, not `updatedAt`: a recompute moves neither `updatedAt` nor `version`.
- **Nothing else writes it.** A `record.create`, `record.update` or records-API write naming a computed field is refused (`FIELD_IS_COMPUTED`, `RECORD_FIELD_IS_COMPUTED`); a flow whose writer surely names one is a `FLOW_WRITES_COMPUTED_FIELD` error in the plan.
- **A field the type already keeps by hand** turns computed in one document: remove it from the type and declare it under `computed` with the same name. The plan's `recompute` line says the held values are replaced. To remove computed fields, state `computed: {}`; leaving `computed` out keeps them.

A value that needs the parent's own flow — an AI judgement, the commonest language — stays a flow output:

- **Output them from the parent's own processing flow.** Compute the roll-up in the flow (`record.read` the parent with a linked read bringing its children — `"direction": "incoming"`, a `limit`, and `"onMore": "fail"` so a parent with more children than the limit fails rather than rolls up a part; or `record.query` the children with `pages` → `value.transform`) and give it from the flow's `return`. A flow output is a `processed` field, and it can carry a `filter` use like a submitted one: it is stored when the parent's run finishes, so it can be filtered and ordered by. Do not copy it into the record's submitted data with `record.update`: that is a second write per run, and the submitted data should hold only what was sent. Until the parent's next run finishes, filters see the value from its last run.
- **Re-run the parent when its children change: declare `reprocessOn`**, and Kipory queues the parent's processing for you:

  ```json
  "recipes": {
    "flow": "summarize",
    "reprocessOn": [
      { "relation": "review-of", "on": ["join", "leave"], "debounceSeconds": 30 }
    ]
  }
  ```

  `on` is `join` (a child links in), `leave` (one unlinks or is deleted) and `change` (one changes a field named in `fields`, any field of the child table). The run starts once no further change has come for `debounceSeconds` (default 30), so a burst of children is one run; a parent whose run is still to come or under way gets exactly one more after it. The run reads what happened in `runInfo.reprocess` (`relations`, `joined`, `left`, `changed`), is billed like any processing run, and the runs list shows it with `source.reason: "reprocess"`. A run's own writes to its record's children queue nothing, a parent is re-run at most `runs.reprocess-per-record-per-hour` times an hour, and a chain of tables queuing each other through other tables' processing is refused at plan time (`REPROCESS_CYCLE`). Do not queue the parent from the child's flow with `record.enqueue-process` for this: that run can miss children that join while it works. If the parent's flow files a term on a vocabulary that holds one value and that value can change (the common language, here), set `replay: "clean"`: otherwise the old term stays, the new one is refused, and the run fails. `kipory-data`'s `references/in-flow-reprocess.md` has the replay modes.

- **Take the majority, not the first.** For a value the children can disagree on (a language, a category), count them and take the commonest, ignoring an unknown while any child has a known value. Copying the first child's value lets one early odd record decide for the rest.
- **Do not store the children as a list on the parent.** They are the incoming links of the relation; a list in the record grows without bound and cannot be filtered on.
