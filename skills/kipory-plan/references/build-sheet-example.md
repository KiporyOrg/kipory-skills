# Build sheet — a worked example

The idea, as the human put it: _"A link library. I paste a URL, it saves the page, summarises it, tags it by topic, and I can search my links. Nothing fancy."_ Names below are this product's, not the platform's; function keys were confirmed against `GET /v1/functions` on the deployment in question.

## The walk, step by step

**1 — Project.** Exists. Its id (the `id` the create answered) recorded.

**2 — Records.** One thing exists: a saved link. Its fields are a URL, the page text once fetched, a summary, a title. It is searchable by meaning, so it needs a search profile. Owner: the project's shared pool (`owner: project`) — the human said "my links" but is the only user and will call it with a key; a per-user table would refuse every `record.create` that names no person from a flow a key runs.

**3 — Processing.** One flow, `summarise-link`: scrape the URL, generate a summary, write both back to the record. The catalog has `url.scrape`, `text.generate`, `record.update`; nothing needs writing. The summary step names no `modelId`, so it takes the model bound to the `summarization` task, so `GET /v1/nodes/{nodeId}/task-models` was read: the task is `callable` here, and the binding row below records what to do where it is not.

**4 — Exposure.** Two endpoints: `/v1/links` taking a POST to save a URL (synchronous, returns the record id), and `/v1/links/search` taking a GET to search. Each runs a flow of its own: `create-link` looks the URL up and creates the record only when it is new, and `search-links` is an `record.query` over the type, ranked by meaning.

**5 — Classification and linking.** One vocabulary, `topic`, that may grow to 30 terms; the table files each link by its `title` and `summary`, so no step does it. No relations: links do not point at each other.

**6 — Time and reaction.** No trigger and nothing to watch: nothing is recorded or arrives from outside that should start a flow. A nightly schedule that re-summarises links whose summary is empty — the scrape can return nothing on a bad day. A schedule runs one flow with fixed inputs and cannot select records, so it fires a small sweep flow that lists the links with an empty summary, sets each back to pending and queues it for processing.

**7 — Signals.** None, because nothing listens: one user, one product, no client that would subscribe.

**8 — Correctness.** Two contract suites (eval suites with no scorer flows), one case each: whether a known page yields a non-empty summary is pass/fail; whether the summary is _good_ is not a question this product asks yet, so no scorer flow.

## The sheet

| Step | Primitive          | Name                 | Disposition | Notes                                                                                                                                                                                                                                                                                           |
| ---- | ------------------ | -------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2    | search profile     | `default`            | `seed`      | `project.ai.searchProfiles.default`, stated so its model is chosen on purpose; a `search` use naming no profile uses it, which is what makes it live — no switch (a later model change builds a new index to compare and switch to, and is the expensive move)                                  |
| 2    | type               | `link-data`          | `seed`      | url (string), title, pageText, summary (string, nullable)                                                                                                                                                                                                                                       |
| 2    | table              | `link`               | `seed`      | type `link-data`, `owner: project`, `uses.search: [pageText]` on the `default` profile, processing flow `summarise-link`, `uses.vocabularies: { topic: { from: [title, summary] } }`, natural key `url` (`key: url` and `filter: [url]`, so the save flow can look it up)                       |
| 3    | flow               | `summarise-link`     | `seed`      | input `link` record; steps below                                                                                                                                                                                                                                                                |
| 3    | step               | `scrape`             | `seed`      | `url.scrape` on the record's `url`; `scrape.content` is the page text; `excludeTags` for consent widgets                                                                                                                                                                                        |
| 3    | step               | `summarise`          | `seed`      | `text.generate`, prompt over `{{scrape.content}}`, inside an `if` testing `{filled: scrape.content}` (a scrape can give nothing or `""`); no `modelId`, so it takes the `summarization` task's model                                                                                            |
| 3    | step               | `write`              | `seed`      | `record.update` back onto the record with `summary` and `title`, in the same branch                                                                                                                                                                                                             |
| 3    | task-model binding | `summarization`      | `seed`      | only where `GET /v1/nodes/{nodeId}/task-models` reads `callable: false` for the task: bind it at the project to a model this deployment serves (`kipory-build`)                                                                                                                                 |
| 3    | flow               | `search-links`       | `seed`      | input `query` string; `record.query` on `link` with one `search` clause, `text: query`; output the records and their `scores`                                                                                                                                                                   |
| 4    | flow               | `create-link`        | `seed`      | input `url` string; output the link's id; steps below                                                                                                                                                                                                                                           |
| 4    | step               | `find`               | `seed`      | `record.query` of `link` with a `field` clause on `url` (which carries `key` and `filter` uses)                                                                                                                                                                                                 |
| 4    | step               | `known`              | `seed`      | an `if` testing `{filled: find.records}` whose branch `return`s the found id; its `else` holds `create` and a `return` of the new id — a second save of a known URL with different data is otherwise a `409 RECORD_NATURAL_KEY_TAKEN`                                                           |
| 4    | step               | `create`             | `seed`      | `record.create` with `table: link`, in `known`'s `else`; the new record is queued for `summarise-link` when the run commits                                                                                                                                                                     |
| 4    | endpoint           | `save-link`          | `seed`      | `POST: /v1/links`, `flow: create-link` (synchronous), the body's `url` bound to the `url` input                                                                                                                                                                                                 |
| 4    | endpoint           | `search-links`       | `seed`      | `GET: /v1/links/search` with `q` in `params`, `flow: search-links`, `q` bound to the `query` input                                                                                                                                                                                              |
| 5    | vocabulary         | `topic`              | `seed`      | semantic, platform default resolver, attached to `link`                                                                                                                                                                                                                                         |
| 6    | flow               | `sweep-empty`        | `seed`      | `record.query` of `link` with `pages` → a `value.transform` keeping the ids of records with no `summary` (`records[$not($exists(summary))].id`) → an `each` over them → per record `record.enqueue-process` (`replay: clean`), which sets the ready record pending and re-runs `summarise-link` |
| 6    | schedule           | `resummarise-empty`  | `seed`      | nightly, fires `sweep-empty` with no inputs; `overlapPolicy: skip`                                                                                                                                                                                                                              |
| 8    | eval suite         | `summarise-contract` | `seed`      | subject `summarise-link`, no scorer flows; run with `wait: true` and read `contract`                                                                                                                                                                                                            |
| 8    | eval case          | `summary-present`    | `seed`      | in `summarise-contract`; inputs: a known stable page; assertions `no-missing-required-output`, `output-present` on `summary`                                                                                                                                                                    |
| 8    | eval suite         | `search-contract`    | `seed`      | subject `search-links`, no scorer flows                                                                                                                                                                                                                                                         |
| 8    | eval case          | `search-finds-saved` | `seed`      | in `search-contract`; inputs: a query matching a saved link; assertion `jsonata` over `output` (the returned outputs — not `flowOutput`): the hit list contains its id                                                                                                                          |

**Features.** Two, named by what the user would call them: `links` ("Links", "Saving a page, summarising and tagging it") is home of `link`, `create-link`, `summarise-link`, `sweep-empty` and `topic`; `search` ("Search", "Finding saved links by meaning") of `search-links`. The endpoints and the schedule follow their flows. Made, with every home, in one `kipory features` file after the apply.

**Empty steps.** 7 — none, because nothing listens to this product. 6 (triggers and what they watch) — none, because nothing is recorded or arrives from outside that should start a flow. 5 (relations) — none, because links do not reference each other; revisit if "related links" becomes a feature.

**Open questions.** Should `save-link` be asynchronous? The scrape can take seconds; a 202 with a status path would return faster but complicates the client. Left synchronous with `timeoutMs` at 60 s; flagged.

**The `code` total: 0.** Everything is configuration. The engineering risk is in two places the sheet names rather than hides: the scrape's behaviour on sites that fight extraction (a config knob, not code), and the choice of embedding model in the profile, which is expensive to change after records exist.

**From sheet to document.** The sheet is the plan; the rows it names become one project document
(`kipory-build`). It deliberately does not spell out the parts that are easiest to get wrong when
writing that document — a record-processing flow's inputs, a searchable table's `uses`, a flow
that receives files. Take those from `kipory-build`'s `references/records-and-endpoints.md` §7
and the function pages, then plan the document before applying it.

## What made this sheet cheap to reject

- The reader can see the _whole_ product in one table and disagree with any row of it before a single call is made.
- Each `seed` row names the function or type that matters, so a reviewer who knows the catalog can spot a wrong function at a glance.
- The easy-to-forget primitives — the search profile, the task-model binding and the natural key on `link` — are written down, not afterthoughts.
- Nothing has been stored. Rejecting it costs nothing.
