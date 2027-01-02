# What other builds learned only by failing

Each cost a build several tries, and most show only in a run:

- **A text in a prompt or a template**: `{{x}}` writes text, `{{x | json}}` a list or an object. A prompt is text, never `{ expr }`: build one in a `value.transform` step and read it as `{{that}}`.
- **`fail` always takes a `message` beside its `code`.** It is a plain text, or `{ expr }` for one built from values. `code` reaches the caller as `details.reason`.
- **`record.aggregate` answers `groups`**, one row even without a `by`; a sum over nothing is 0, a `min` or `avg` over nothing is left out.
- **The rows a read gives hold at most 500,000 characters.** Rows with long texts pass it at a few hundred, whole short records at about 1,500, so a flow that reads a whole table works in your tests and stops as the table grows. Read only the records the answer needs, name the `fields` it uses, total with `record.aggregate`, and try it once with 2,000 records.
- **`$exists(x)` is true for `null`.** To treat both as absent, write `$default(x, …)` in an expression, `{ filled: x }` in a test.
- **A record field named `path`, `literal` or `expr`** in `with.fields` reads as an argument, and the step is refused: name it otherwise (`trail`), and answer it as `path` in the selection.
- **A `key` field that is also queried** states both uses, `key` and `filter`.
- **`out` belongs to each branch of an `if`** and to its `else`, not to the step beside `if`.
- **An event with `scope: record` needs the record's id** when an endpoint, a trigger or a schedule runs the flow: `record: orderId` on the `event.emit` step.
- **A sleep in a script proves nothing.** Wait on the work itself: `kipory runs <flow> --wait 120`, or `eventually` in a check.
- **Records to try with are one command**, not a script of your own: `kipory records import book books.json` fills a table (`--user alice` for one whose records belong to people), `kipory records clear book` takes out again what this folder's calls, imports and test users made. The records it leaves are not yours to delete: a flow of your own that empties the tables took people's records with it.
- **A record deleted while its table's flow still works on it can be read until that flow ends**, with status `DELETING`. Answer it as gone: name the `statuses` a query wants, and test `status` after a `record.read`.
- **Braces of your own in a check** (a mail template the product stores) are written `"\\{{name}}"`, or the check fills them.
- **`reuseResultsForMinutes`, `tries` and `accept` stand beside `with`** on the step, not in it.
- **What happens in eight days is tried today**: `kipory preview --schedule daily --at +8d` runs the schedule's flow as if it were then. In a check, `{"schedule": "daily", "at": "{{now+8d}}", "expect": {"body": {…}}}` or `{"flow": "remind", "input": {…}, "as": "alice", "at": …}` does the same. It moves `runInfo.now` in that run alone: a call of an endpoint always has the real time, and a project with real people keeps nothing such a run writes.
- **A new endpoint may change freely**: until a person, a visitor or an API key has called it, a break of its callers needs no `acceptBreaks`. A check's test users don't count; `kipory call key …` does.
- **A model that repeats a record id drops a character** now and then, and the record is not found. Number the rows you put in a prompt, ask for the number, and take the id from the rows (`kipory-retrieve`).
- **An optional filter is a table query's `optional` param**, never a stand-in that should match everything. From `""` to `"~"` finds nothing, because the database sorts `~` before the letters, and `contains` refuses a text of signs alone (`endpoint-answers.md`).
- **"This and everything under it" is no list of all the parts**: `in` takes 1,000 values, and a tree outgrows them. File records in a vocabulary and ask for a term with `below: true`, or keep the whole trail in a text field (`europe/italy/rome/`) and ask with `starts-with`.
- **The length of a base64 text doesn't tell a file's size to the byte**: a file one byte over your limit can be as long as one exactly at it. Set `maxBytes` on `file.from-base64`, or read `byteSize` from `file.stats`.
