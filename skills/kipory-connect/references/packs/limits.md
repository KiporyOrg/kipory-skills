<!-- generated: kipory-skills references · source: the deployment's capability packs (`GET /v1/capability-packs`) · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Capability pack — Limits

> **Source of truth for facts:** the function catalog (`GET /v1/functions`) and the live
> `GET /v1/openapi.json`. This pack states what is absent from them.

## What it is

The negative space. Every other pack tells you what you can build; this one tells you what you
cannot, so a plan routes around it early instead of discovering it halfway through the build.

## When you need it

At two moments, both during planning:

- **Deciding how a pipeline decomposes.** Before assuming a function exists for each part, check that its shape is
  not listed here.
- **Deciding what to expose.** Before promising a caller a behaviour, check it is reachable.

When something you want is listed here, you have three honest moves — use the stated alternative,
change the design, or mark the item as needing software written rather than configuration
authored. What you cannot do is plan as though the capability exists. Every entry below cost
someone that assumption first.

---

## The limits

### A flow's model step cannot choose what runs next

<!-- absent: no-tool-calling-verb -->

**What is absent.** No step of a flow hands a model a set of tools and lets it call them until it
decides to stop. The model steps a flow has generate an object, generate text, stream an object,
embed, transcribe, rerank, and decide (a typed pick or a probability) — and none of them accepts a
tool set.

**What does it instead.** An **agent**: a model that works in turns with flows of the project as its
tools, in a chat with a person or on a job a flow gives it (`agent.start`). Agents, their harnesses
and skills are part of the project document (capability pack `project-document` — `GET /v1/capability-packs/project-document`). A flow does not wait for its
agent: the job starts after the run has saved, and its end starts another flow.

**What this means for your design.** Every branch in a flow is authored by you, in advance. When an
idea's shape is "the AI works out what to do", take the first of these that fits:

1. **A fixed pipeline** — the steps were always knowable, and the AI's judgment is needed inside a
   step rather than between steps.
2. **A classification step feeding an `if`** — the model chooses a _label_ (a `text.decide` step
   is built for this), and the `if` you wrote chooses what runs for that label.
3. **An agent** — the next step can only be known once the last one has answered, or a person talks
   with it. It costs a model call for each step it takes, and it is tested with messages and
   sentences that must be true, not with one expected output.

### Wiring cannot read the clock or roll a die

<!-- absent: jsonata-is-deterministic -->

**What is absent.** The expression sandbox that computes one step's arguments from earlier values blocks
`$now`, `$millis`, `$random` and `$shuffle` — the complete set of ways an expression could return
a different answer for identical input. (`$eval` is blocked too, as a sandbox escape.)

<!-- field-ok: runInfo — an ambient value the platform fills, not a request field -->

**What this means for your design.** "Stamp the current time" and "pick one at random" are not
wiring concerns. They have to enter a flow as a step's value or as a flow input, where they are
visible values rather than hidden ones. The time already does: `runInfo.now` is the run's own
clock, an ISO 8601 timestamp taken when the run starts and replayed unchanged on a retry. Read it
by its path, `runInfo.now`, in any argument or expression.

**This is usually the feature, not the obstacle.** It is exactly what makes a stored eval case
meaningful: run the same input twice and the wiring contributes the same answer both times, so any
difference you see came from the part you were actually testing.

### What a flow can reach

A flow reaches the outside world only through functions, and the catalog is the whole list. Check
these before a plan promises an integration.

**A vendor with its own function, or any service with an HTTP API.** The catalog
(`GET /v1/functions`) has a function for the vendors the platform reads on your behalf. A service
without one is reached by a keyed request: `url.fetch` and `url.fetch-as-file` read, and
`url.send` writes — each takes query parameters, headers, a body and a stored credential named in
the step's `secret` setting: the key is stored as an `http_credential` secret and the step names its
purpose. So "call our CRM" or "post to a chat tool" is configuration when the service has an HTTP
API and a key you can store.

**What a keyed request cannot do.** A read may be sent more than once and is answered from a
cache, so a POST through `url.fetch` must change nothing. `url.send` is staged once per run and
delivered after the run has saved everything else. A transient failure (no answer, a 5xx, a 429)
is retried for about ten minutes with the same `Idempotency-Key` header, so the receiving system
may see a request twice; a 3xx or 4xx is final. The flow never sees the answer, so a write
whose result the flow needs is out of reach; `GET /v1/outbound-requests` reports each delivery
afterwards. A body signed with a stored shared secret is sent with the step's `sign` setting. A
request signed with a private key, or one that needs a token exchanged first, is out of reach. An address that
resolves to a private network is refused. In a preview or an eval run a `url.send` action checks
the request and answers `true` with a `PREVIEWED_NOT_SENT` warning, sending nothing.

<!-- absent: email-and-push-are-the-only-outbound-senders -->

**Email and push are the built-in channels.** `email.send` delivers a message to a person's inbox,
from the project's default address (`<project>@<its domain>`) unless the step names a `sender`
bound in the document's `project.mail.senders`, and `push.send` a notification to the devices their app registered, with the project's own Apple
and Google keys. There is no SMS or chat function; a service that sends those through an HTTP API
is reached with `url.send` and a stored key. A client that must be told something subscribes to the
project's events through an endpoint, or polls one. Where receiving is set up, a project also receives email at its own address: a trigger on `email/received` starts a flow (sources (capability pack `sources` — `GET /v1/capability-packs/sources`)).

**An endpoint answers JSON, text of one declared type (CSV, TSV, plain, Markdown) or server-sent
events — never a page.** A flow cannot serve HTML, an image or a binary file at a URL of the project. A file a flow produced is handed out as a signed
download link that the caller then fetches: `file.download-url` in a flow (its link does not
expire unless the step sets `neverExpires: false`; it then lasts `ttlSeconds`, 5 minutes by
default and 7 days at most; a link to a working file of a run with no record ends
with the file, 7 days after it was made, unless the step sets `keep: true`), or
`GET /v1/files/{id}/download-url` over the API (15 minutes for a project's file read with a key).
Anything a browser should render is the client's to build from the JSON.

**A feed poll has no upsert.** A feed is read by `url.fetch` with `responseAs: feed`, which gives
a `kipory.Feed` and fails on anything that is not one. Identify each item by its link rather than
by the feed's own item id, which is not always stable between fetches. A `key` use on the link
field does not make a re-poll update the item: an item whose data changed under a held key is
refused `RECORD_NATURAL_KEY_TAKEN` and the whole run writes nothing. There is no upsert function —
look the link up first, then create or update.

### How much a run carries, and what happens at the edge

Sizes are counted in characters, not bytes: a text by its length, a list or an object by the
length of its JSON. Most of these do not fail the run — they cut, warn, and close `succeeded` —
so design for them rather than waiting to meet them.

<!-- limits-catalog:start:run-carries -->

| Limit                                                               | Value                                                                                   | At the limit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Key                                   |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| One value a step holds                                              | 500,000 characters per step (unless Kipory set another)                                 | Sizes are counted in characters, a list or an object by the length of its JSON. A text keeps its head and ends in `[TRUNCATED]`, cut wherever the count falls; a cut text warns `slot-truncated` and the run still succeeds. A list fails its step, unless the step says `onOversize: "cut"`, when it loses elements from its tail and warns. A step with `onOversize: "fail"` fails on a text too. An object or a file cannot be cut, so its step fails — a `flow.invoke` call whose flow returns one included — with both sizes in the timeline; return less, or return a list and set `onOversize: "cut"`. From half the limit such a value warns `slot-near-limit`, and saving a step, or reading a flow's health, warns `READ_PAGE_MAY_EXCEED_SLOT` when a page of the table's large records would pass it. | `runs.value-characters`               |
| All inputs of one `value.transform` together                        | 1,000,000 characters per step                                                           | The step fails.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `runs.transform-input-characters`     |
| One `value.transform` expression                                    | 1,000 parts per step                                                                    | Refused at save.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `runs.transform-expression-parts`     |
| A page from `record.query`                                          | 100 rows per step                                                                       | The page carries `nextCursor` when more rows exist.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | `runs.record-page-rows`               |
| Pages one `record.query` takes with `pages`                         | 50 pages per step (unless Kipory set another)                                           | A read set to take more pages than this is saved with a warning (`READ_PAGES_OVER_LIMIT`) and reads at most this many. At run time a read with rows left fails `RECORD_READ_HAS_MORE`, or with `onMore: "stop"` answers what it read and a `nextCursor`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `runs.read-pages`                     |
| Record ids one `record.read` or `record.delete` step takes          | 200 ids per step                                                                        | The step fails.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `runs.record-ids-per-step`            |
| Linked records one read may bring with `linked`                     | 20,000 rows per step                                                                    | One budget for one read (each page, under `pages`), shared by every linked read at both levels. A read whose worst case passes it — per linked read, the records it hangs off times its `limit`, summed over every linked read — is refused at save (`LINKED_TOO_MANY_ROWS`); a read that keeps more fails `RECORD_LINKED_TOO_MANY`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `runs.linked-rows-per-read`           |
| Levels of `linked` in one read                                      | 2 levels per step                                                                       | A linked read may name one more level of `linked`; a third level is refused at save.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `runs.linked-levels`                  |
| Linked reads in one `linked` map                                    | 8 reads per step                                                                        | More linked reads are refused at save.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `runs.linked-reads-per-level`         |
| Items one `each` may go through                                     | 1,000 items per step (unless Kipory set another) — `maxItems`, the limit unless set     | A longer list fails the `each`, naming the limit (`FAN_OUT_OVER_LIMIT`); nothing is dropped in silence. An `each`'s own `maxItems`, when stated, is a guard below it: a longer list fails with `EACH_OVER_MAX_ITEMS`. One run holds about this many items: its writes are saved in one transaction.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | `runs.each-items`                     |
| Pages one job runs through `flow.continue`                          | 100 pages per step (unless Kipory set another)                                          | Each `flow.continue` starts the next run of its flow, one page; the step that would start a page past the limit fails `CONTINUE_PAGES_OVER_LIMIT` and starts nothing. At 1,000 items a page, 100 pages is 100,000 items.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `runs.continue-pages`                 |
| The timeline of one run                                             | 10,000 steps per run (unless Kipory set another)                                        | Later steps are not recorded; the timeline reads `truncated: true`. Warnings have 200 entries of their own.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `runs.step-events`                    |
| Changes one run may stage                                           | 10,000 changes per run (unless Kipory set another)                                      | The step that stages past it fails, naming the limit, and nothing the run staged is written; a run whose changes pass it when applied fails `CHANGE_SET_BOUND_EXCEEDED`. Each record a run shares or unshares also stages one change for its search index, once per record.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `runs.change-set-effects`             |
| Size of the changes one run may stage                               | 32 MB per run (unless Kipory set another)                                               | The step that stages past it fails, naming the limit, and nothing the run staged is written.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `runs.change-set-bytes`               |
| Steps run in a flow that has a `repeat`                             | 5,000 executions per run (unless Kipory set another)                                    | The run fails. Counted only when the run holds a `repeat`, its own or a called flow's; a run with none has no such count.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | `runs.step-executions-per-item`       |
| Flows calling flows                                                 | 5 levels per run (unless Kipory set another)                                            | Refused at save, naming the depth; at run time the calling step fails.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `runs.flow-invoke-depth`              |
| Passes one `repeat` may run                                         | 50 iterations per step (unless Kipory set another)                                      | A `repeat` whose `max` is above it is refused at save (`REPEAT_MAX_EXCEEDED`); at run time a step saved under a higher limit is held to it.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `runs.loop-iterations`                |
| Time one run waits for function rate limits, all its steps together | 30 seconds per run (unless Kipory set another)                                          | Past it the waiting step fails as rate limited.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `runs.rate-limit-wait-ms`             |
| Files given to one model call                                       | 24 files per step                                                                       | The step fails, naming the count.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | `functions.files-per-model-call`      |
| Files given to one model call, together                             | 100 MB per step                                                                         | The step fails, naming the size.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `functions.file-bytes-per-model-call` |
| A value rendered as JSON into a prompt                              | 64 KB per step                                                                          | The step fails.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `runs.json-in-prompt-bytes`           |
| A request `url.fetch` or `url.send` sends                           | 1 MB per step — the body; 32 headers and 32 query values, each at most 4,096 characters | The step fails.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `functions.request-body-bytes`        |
| Text of one field indexed for search                                | 200 parts per step — at the field's part size                                           | The rest is kept on the record but not searchable.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `functions.indexed-parts-per-field`   |
| A warning's or a failure's message                                  | 500 characters per step                                                                 | Cut.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `runs.message-characters`             |
| One event's payload                                                 | 256 KB per step                                                                         | The step fails `EVENT_PAYLOAD_TOO_LARGE`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | `runs.event-payload-bytes`            |
| One request to a vendor, at most                                    | 60 seconds per step                                                                     | The request is dropped and tried again, as a request that got no answer.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `runs.vendor-request-ms`              |
| One answer a vendor sends, as it arrives                            | 16 MB per step                                                                          | The answer is not read: the step fails as an answer it cannot read.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | `runs.vendor-answer-bytes`            |
| A vendor's answer going quiet mid-way                               | 30 seconds per step                                                                     | The request is dropped and tried again, as a request that got no answer.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `runs.vendor-answer-idle-ms`          |
| One page a vendor answers, as the platform maps it                  | 8,000,000 characters per step                                                           | The page is not mapped: the step fails as an answer it cannot read.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | `runs.vendor-page-characters`         |

<!-- limits-catalog:end:run-carries -->

A run that hit one of the cutting limits reads `succeeded`. Its warnings are `warned` entries
in `GET /v1/runs/{runId}/timeline`, counted by kind under `warnings` in the run's `closing`; a flow cannot read a
warning — a later step sees only what was kept. Where a cut would be wrong for the
product, cut deliberately first: bound the text in a transform and mark the record, page the
list, or go through it with `each` in batches.

One row names a step block by an older name: `runs.loop-iterations` is the most a `repeat`'s
`max` may be (`REPEAT_MAX_EXCEEDED` at save). `runs.each-items` is the longest list one
`each` goes through. Two more bounds shape a flow at save: blocks (`if`, `each`, `repeat`,
`parallel`, `try`) nest at most 4 deep (`design.block-depth`, `BLOCK_DEPTH_EXCEEDED`; move the
inner part into a flow of its own and call it with `flow.invoke`), and one `repeat` carries at
most 8 `vars` (`design.repeat-vars`, `REPEAT_VARS_EXCEEDED`; carry one object instead). One
expression's text is at most 65,536 characters (`design.expression-characters`,
`EXPRESSION_TOO_LONG`; move fixed data into a table or a flow input, or split the work across steps).

**A read that takes every page, or brings linked records, meets three of these at once.**

- **One value (`runs.value-characters`) is the first bound on a table of short records.** A record
  counts whole — its id, timestamps and status beside its fields — so one value holds about 2,400 records even with
  one-character fields, fewer with real ones. A `record.query` with `pages` stops before the page
  that would pass it; `onMore: "stop"` in `pages` covers this bound as well as `max`: the action
  answers what fits and a `nextCursor` to continue from. Under the default `"fail"` either bound
  fails `RECORD_READ_HAS_MORE`, and its message says which one stopped it.
- **A `linked` list's `limit` is per record, not a total.** `"limit": 20` on a linked read is up to 20
  linked records for EACH record read, so a page of 50 can bring 1,000.
- **The worst case is checked at save, for the whole read.** Every linked read at both levels
  spends from one budget, the linked records one read may bring (20,000): per linked read, the records it
  hangs off (the read's `limit`, or 200 for `record.read`; for a level-2 linked read, its level-1 linked read's
  worst case) times its `limit` — one each for a linked read that brings one record — summed over every
  linked read. A list of `limit₁` with a list of `limit₂` inside costs the records read × `limit₁` ×
  (1 + `limit₂`); on a 200-id `record.read`, keep `limit₁ × (1 + limit₂)` at 100 or less. Past
  that, lower the read's own `limit`.

### How often a credential may call the API

Calls are counted per minute, per credential, apart from what a run spends. A key Kipory
set its own number for counts at that number.

<!-- limits-catalog:start:credentials -->

| Limit                                                                          | Value                                                                 | At the limit                                                                                                                                                                                                                                                             | Key                                                |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| Calls one API key makes                                                        | 12,000 requests a minute per key (unless Kipory set another)          | Past it a call answers 429 `RATE_LIMITED`; Kipory may set another number for one key.                                                                                                                                                                                    | `api.key-requests-per-minute`                      |
| Calls one signed-in person makes                                               | 12,000 requests a minute per person (unless Kipory set another)       | Past it a call answers 429 `RATE_LIMITED`.                                                                                                                                                                                                                               | `api.session-requests-per-minute`                  |
| Reads of your own account (`/v1/me*`, `/v1/credits*`)                          | 1,200 requests a minute per person (unless Kipory set another)        | Past it a call answers 429 `RATE_LIMITED`.                                                                                                                                                                                                                               | `api.account-reads-per-minute`                     |
| Calls to the sign-in routes (`/v1/auth/*`)                                     | 20 requests a minute per network address (unless Kipory set another)  | Counted per network address; past it a call answers 429 `RATE_LIMITED`.                                                                                                                                                                                                  | `api.sign-in-requests-per-minute`                  |
| Tries to trade a one-time code for a key (`/v1/agent-pairings/redeem`)         | 20 requests a minute per network address (unless Kipory set another)  | Counted per network address (an IPv6 caller per /48), apart from the sign-in routes; past it a try answers 429 `RATE_LIMITED`. A coding agent needs one try per code.                                                                                                    | `api.agent-pairing-redeems-per-minute`             |
| Calls whose `Authorization` credential was refused                             | 120 requests a minute per network address (unless Kipory set another) | Counts each call that sent an `Authorization` header and was answered 401, per network address. A call with no `Authorization` header is not counted. Past it, every call from that address that sends `Authorization` answers 429 `RATE_LIMITED` until the minute ends. | `api.refused-credential-requests-per-minute`       |
| Reads of a stored file's link or a logo (`/v1/files/raw/*`, `/public/logos/*`) | 600 requests a minute per network address (unless Kipory set another) | Counted per network address, both together; past it a call answers 429 `RATE_LIMITED`.                                                                                                                                                                                   | `api.file-link-requests-per-minute`                |
| Reads of the API document (`/v1/openapi.json`)                                 | 60 requests a minute per network address (unless Kipory set another)  | Counted per network address for every caller — the document is public, so a credential sent with the read is not looked at; past it a call answers 429 `RATE_LIMITED`.                                                                                                   | `api.document-requests-per-minute`                 |
| Calls one network address makes to the project's public endpoints              | 60 requests a minute per network address (unless Kipory set another)  | Past it a call answers 429 `RATE_LIMITED` with `details.scope: "caller"`. An endpoint whose author set a higher `publicRpm` lets one address make up to that many calls a minute to it, at most 120, counted apart from the project's other endpoints.                   | `endpoints.public-requests-per-minute-per-address` |

<!-- limits-catalog:end:credentials -->

Every answer says where the caller stands in its `x-ratelimit-*` headers: the limit, how many
calls remain, and the seconds until the count resets. Read them and slow down before the ceiling,
not after it.

Past the ceiling a call answers 429 `RATE_LIMITED`. Its `details` carry `limitKey` (the limit's
key), `limit`, `windowMs` (what
is left of the minute) and `retryAfterSeconds`, and the response headers say the same: when to retry, how many calls remain
and when the count resets. Nothing was run and nothing is charged: wait the
seconds it names and send the call again. Two scripts sharing one key share one count, so a backfill
that reads a record a call meets it first: read a page with `GET /v1/records`, or write many with
`POST /v1/records/bulk`.

### How much one project's endpoints take, all callers together

The ceilings above are per credential. These bound a project's own endpoints as a whole, however
many keys and people call them.

<!-- limits-catalog:start:endpoints -->

| Limit                                                         | Value                                                            | At the limit                                                                                                                                                                                                                                                                                                                                          | Key                                    |
| ------------------------------------------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Calls to the project's endpoints, all callers together        | 30,000 requests a minute per project (unless Kipory set another) | Past it a call answers 429 `RATE_LIMITED` with `details.scope: "project"`.                                                                                                                                                                                                                                                                            | `endpoints.requests-per-minute`        |
| Calls to the project's endpoints running at once              | 64 requests on each api process (unless Kipory set another)      | Counted on each api process. A call that finds them all running waits up to 3 s for one to end, behind the calls already waiting (at most as many again); past that it answers 429 `PROJECT_CONCURRENCY_EXCEEDED`, `retryAfterSeconds: 1`. A synchronous run holds its place until it ends.                                                           | `endpoints.requests-at-once`           |
| Calls to the project's public endpoints, all callers together | 6,000 requests a minute per project (unless Kipory set another)  | Past it a call answers 429 `RATE_LIMITED` with `details.scope: "project"`.                                                                                                                                                                                                                                                                            | `endpoints.public-requests-per-minute` |
| Public calls running at once                                  | 32 requests on each api process (unless Kipory set another)      | Counted on each api process; one network address may hold a third of them. A call that finds its place taken waits up to 3 s for one to free. At an endpoint whose set `publicRpm` raised the address's calls a minute, its share rises in the same proportion, up to four fifths of them. Past it a call answers 429 `PROJECT_CONCURRENCY_EXCEEDED`. | `endpoints.public-requests-at-once`    |
| Streams open at once on the project                           | 1,000 streams on each api process (unless Kipory set another)    | Counted on each api process. Past it a stream answers 429 `PROJECT_CONCURRENCY_EXCEEDED`.                                                                                                                                                                                                                                                             | `endpoints.streams-at-once`            |
| Any request body                                              | 5 MB per endpoint                                                | Past it a call answers 413 `PAYLOAD_TOO_LARGE`.                                                                                                                                                                                                                                                                                                       | `api.request-body-bytes`               |
| A public endpoint's request body                              | 256 KB per endpoint (unless Kipory set another)                  | Past it a call answers 413 `PAYLOAD_TOO_LARGE`.                                                                                                                                                                                                                                                                                                       | `endpoints.public-body-bytes`          |

<!-- limits-catalog:end:endpoints -->

### How fast a function may call its vendor

A function that calls a vendor declares a rate limit, on its page and as `rateLimit` on
`GET /v1/functions`: `max` calls per window, in a named `bucket` that several functions may share.

- **Each project has its own count.** Another project's calls never spend yours.
- **`max` is the platform's number in force**, and `defaultMax` the one the function declares.
  Kipory may set another for the platform, your organization or your project; your project's own
  is the `functions.<bucket>.calls-per-window` entry of `GET /v1/projects/{nodeId}/limits`.
- **A call past the limit waits, it does not fail at once.** A queued action is delayed and tried
  again for as long as its function waits (the `Queue` line on its page). An action that runs in
  place waits up to `runs.rate-limit-wait-per-step-ms`, and one run waits up to
  `runs.rate-limit-wait-ms` in all across its actions (both in the table above); past either the
  action fails as rate limited. An endpoint whose step your project's own number refused answers
  `429 RATE_LIMITED` (`details.limitKey` is the `functions.<bucket>.calls-per-window` entry,
  `Retry-After` when it frees); one the platform's total for all projects refused, or that spent the
  run's wait, answers `503 PLATFORM_DEPENDENCY_UNAVAILABLE`.
- **Embeddings made while your records are indexed are not counted** against any of these.

### How long things are kept, and what is counted per project

<!-- limits-catalog:start:kept-for -->

| Limit                                                                    | Value                                                               | At the limit                                                                                                                                                                                                                                                                                                                                                                                                                  | Key                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| Run history, on the plan                                                 | 90 days (your plan's, unless Kipory set another) — set by the plan  | Older runs are deleted, with their mail records, sent requests, stored inputs and outputs and AI calls. Never longer than `kept-for.run-history-days`. A shorter number deletes older history 30 days after it first applies; a longer one applies at once.                                                                                                                                                                   | `account.run-history-days`       |
| Run history, at most                                                     | 90 days (unless Kipory set another)                                 | The longest any plan keeps a run's timeline, what it changed, the failed-runs list, its mail records, the records of the requests it sent, a finished call's stored input and output, the project's AI calls and the commands its coding agents sent; `account.run-history-days` says how long this project's are kept. Change history and eval results are deleted after this one, but for each suite's last comparable run. | `kept-for.run-history-days`      |
| A run's steps in the main database                                       | 14 days (unless Kipory set another)                                 | Older weeks move to the archive, where a run's page reads them more slowly, and leave it with the run's history. Without an archive they all stay.                                                                                                                                                                                                                                                                            | `kept-for.recent-run-steps-days` |
| A trace                                                                  | 7 days (unless Kipory set another)                                  | What each step's output held; deleted after it.                                                                                                                                                                                                                                                                                                                                                                               | `kept-for.trace-days`            |
| Record runs a trace is recorded for                                      | 10% of them per project (unless Kipory set another)                 | Kipory may set another rate for one project; previews, evals and record runs in which a step failed are always traced, unless the rate is 0.                                                                                                                                                                                                                                                                                  | `kept-for.record-runs-traced`    |
| Endpoint runs a trace is recorded for                                    | 50% of them per project (unless Kipory set another)                 | Kipory may set another rate for one project; previews, evals and every run in which a step failed — a synchronous or streaming call included — are always traced, unless the rate is 0.                                                                                                                                                                                                                                       | `kept-for.request-runs-traced`   |
| A saved function result nobody reads                                     | 14 days (unless Kipory set another)                                 | Dropped after it; the next call computes it again and is charged again.                                                                                                                                                                                                                                                                                                                                                       | `kept-for.saved-results-days`    |
| What a record held before each change                                    | 30 days (unless Kipory set another)                                 | Kept so a run can be undone and a project rewound; deleted after it, and with the person or the project it belongs to.                                                                                                                                                                                                                                                                                                        | `kept-for.row-history-days`      |
| A working file of a run with no record                                   | 7 days                                                              | A file an endpoint, schedule, trigger, tool or per-person run makes: kept this long after it was made when a `file.download-url` step linked to it, then removed, and its link ends with it; a file nothing linked goes when the run ends. Turn on the link step's `keep` to keep it for good.                                                                                                                                | `kept-for.run-working-file-days` |
| Model calls Kipory spends writing the project's descriptions             | 1,500 calls in any 24 hours per project (unless Kipory set another) | Counted over the last 24 hours, with the calls that write the words of feature pictures; past it both wait.                                                                                                                                                                                                                                                                                                                   | `design.descriptions-per-day`    |
| Model calls Kipory spends placing new elements in the project's features | 50 calls in any 24 hours per project (unless Kipory set another)    | Counted over the last 24 hours; past it what nobody placed waits.                                                                                                                                                                                                                                                                                                                                                             | `design.placings-per-day`        |
| Sources the project watches, per provider                                | 200 sources per project (unless Kipory set another)                 | Every source a trigger's `watch` or a run's `source.watch` holds counts. A service's events count per service: watching one service's events uses none of another's. A trigger save or a run that would watch one more is refused `SOURCE_WATCH_CAP` and writes nothing.                                                                                                                                                      | `sources.watched-per-provider`   |
| A retired project                                                        | 30 days                                                             | Deleted for good after it.                                                                                                                                                                                                                                                                                                                                                                                                    | `kept-for.retired-project-days`  |

<!-- limits-catalog:end:kept-for -->

### Mail, pushes and runs started per person

`email.send` stages a message to a person's inbox, `push.send` notifies people on the devices
their app registered, and `flow.start-per-person` runs a flow once for each person, as that
person, on the project's bill.

<!-- limits-catalog:start:mail-and-push -->

| Limit                                     | Value                                                                                                                | At the limit                                                                                                                                                 | Key                               |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------- |
| Messages the project stages a UTC day     | 5,000 messages a UTC day per project (unless Kipory set another)                                                     | A safety stop, the same on every plan: past it `email.send` fails with reason `project-mail-cap-reached`. Each message the mail relay accepts costs credits. | `mail.messages-per-day`           |
| People one `push.send` names              | 1,000 people per step (unless Kipory set another)                                                                    | The step fails `PUSH_RECIPIENTS_TOO_MANY`, in a preview too.                                                                                                 | `push.recipients-per-send`        |
| Device deliveries per project per UTC day | 50,000 pushes a UTC day per project (unless Kipory set another)                                                      | Checked when the step runs; past it the step fails with reason `project-push-cap-reached`, and a device past it is logged `projectCapReached`.               | `push.deliveries-per-day`         |
| Alert pushes one person receives an hour  | 10 pushes an hour per person (unless Kipory set another)                                                             | The excess is dropped and logged `personRateLimited`; background pushes do not count.                                                                        | `push.alerts-per-person-per-hour` |
| Devices one person registers per project  | 10 devices per person (unless Kipory set another)                                                                    | The least recently seen is removed.                                                                                                                          | `push.devices-per-person`         |
| One rendered push                         | 4 KB per step                                                                                                        | The step fails, naming the size and the limit, in a preview too.                                                                                             | `push.rendered-bytes`             |
| People one `flow.start-per-person` starts | 10,000 people per step (unless Kipory set another)                                                                   | The step fails `PEOPLE_SET_TOO_LARGE` and starts nobody.                                                                                                     | `runs.people-per-start`           |
| Runs started per person running at once   | the project's queued runs at once when set, else half the worker's job slots per project (unless Kipory set another) | The rest wait their turn; they never take the slots of the project's other runs.                                                                             | `runs.started-at-once`            |

<!-- limits-catalog:end:mail-and-push -->

What each push did, per device, is `GET /v1/pushes?project={nodeId}`, kept 30 days. A started run
whose person has left the project by the time it runs ends `NOT_A_MEMBER` and is not charged.

### Compute is charged by the millisecond, once per run

Compute is not a flat fee per step. A run's compute is the time its steps' functions ran, measured
in milliseconds, summed over the run and charged once per run attempt, priced per second
(the `compute` object of `GET /v1/runs/{runId}/spend` holds the milliseconds billed as `ms`,
and each step's `computeMs` is its share). A long run is charged as it goes, every 10 s of compute or 60 s of run
time. So the same step costs more when its work takes longer:

- **What counts:** the time the function ran — for a model or vendor step, the time its job ran,
  waiting on the model's or vendor's answer included.
- **What does not:** the wait for a free worker, for a rate-limit allowance and between tries; a
  block (`if`, `each`, `repeat`, `parallel`, `try`) or a `flow.invoke` step, which only runs other
  steps; a step that failed on a platform fault.
- **What it means for a quote:** price a flow by measured `units`, never by its step count, and
  measure on the deployment you will run on. The rate is read off any run with a second or more
  of compute: `compute.credits ÷ compute.ms × 1000` is credits per second. `kipory-operate`'s `references/spend.md` is the
  whole statement.

### How many organizations, projects, people and agents a plan allows

These limits count over your whole customer — the top-level organization and everything nested in
it — and your plan sets them (`settable: "plan"`), unless Kipory set another for you:

| Limit                                   | Key                          |
| --------------------------------------- | ---------------------------- |
| Organizations a customer holds          | `account.organizations`      |
| Projects a customer holds               | `account.projects`           |
| People a customer invites               | `account.invited-people`     |
| Agents in each of a customer's projects | `account.agents-per-project` |

Creating or inviting one more past the first three is refused 402 `PLAN_LIMIT_REACHED`, and one more agent
409 `AGENT_LIMIT_REACHED`; nothing already made is paused or deleted, and nobody loses their place.
Invited people are everybody with a place in the organizations or on a project's team and every open
invitation, each person once; whoever started the organization and the users of its apps are not counted.
A bigger plan raises them. A person's first organization starts on the Free plan;
another they start begins on no plan (`needs-plan`) until a plan is bought for it.

### What a hosted app may hold and send

A project can serve a static web app its builder publishes (`/v1/projects/{nodeId}/site`). One
version, and one project, meet these:

<!-- limits-catalog:start:hosted-app -->

| Limit                                          | Value                                                                                     | At the limit                                                                                                                                                                                                                                                                               | Key                                         |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| One version of a hosted app                    | 100 MB per project                                                                        | All its files together. Past it the version is refused before anything is uploaded.                                                                                                                                                                                                        | `site.version-bytes`                        |
| One file of a hosted app                       | 25 MB per project                                                                         | Past it the version is refused before anything is uploaded. Put video and other large media in the project's files instead.                                                                                                                                                                | `site.file-bytes`                           |
| Files in one version of a hosted app           | 5,000 files per project                                                                   | Past it the version is refused before anything is uploaded.                                                                                                                                                                                                                                | `site.files-per-version`                    |
| Versions of a hosted app kept to go back to    | 10 items per project                                                                      | The newest finished ones, and the live one whatever its age. A publish past it deletes the oldest.                                                                                                                                                                                         | `site.versions-kept`                        |
| Versions of a hosted app published             | 100 publishes every 1,440 minutes per project                                             | In any 24 hours. Past it the next one is refused 429 `RATE_LIMITED`; going back to a kept version is not counted.                                                                                                                                                                          | `site.publishes-per-day`                    |
| Files of hosted apps one address asks for      | 3,000 requests a minute per network address (unless Kipory set another)                   | Counted per visitor's address, over every hosted app. Past it a page answers 429 with a notice in plain words, no error code: a visitor reads it.                                                                                                                                          | `site.page-requests-per-minute-per-address` |
| Storage for hosted apps                        | 100 megabytes per organization (your plan's, unless Kipory set another) — set by the plan | Every kept version of the hosted apps of all the customer's projects; a file that several versions of an app share counts once. A publish that does not fit deletes the project's oldest versions that are not live first, and is refused `PLAN_LIMIT_REACHED` when it still does not fit. | `account.site-storage-megabytes`            |
| Traffic of hosted apps, a calendar month (UTC) | 1 gigabyte per organization (your plan's, unless Kipory set another) — set by the plan    | What the hosted apps of all the customer's projects send to visitors. Past it their pages answer a notice until the month ends or the plan grows; the projects' `/v1` goes on.                                                                                                             | `account.site-traffic-gigabytes`            |

<!-- limits-catalog:end:hosted-app -->

The two amounts count over all the customer's projects together and come from the plan. Both are on
`GET /v1/projects/{nodeId}/site` as `usage`, with `notice` from 80%. Kipory runs none of the app's
code: no build and no server rendering.

### Every limit of your project, in one read

`GET /v1/projects/{nodeId}/limits` answers every limit the project meets: `applied` is the number
in force for this project, `default` the standard before Kipory sets another (`defaultDerived` says how, when the platform computes it), `setAt` says where Kipory set another, and
where the platform counts it, `used` is how much is used now and `resetsAt` when the count starts
again. A limit nothing counts has no `used` at all, never 0. For `runs.queued-at-once`, `used` is
how many of the project's schedule, trigger and asynchronous-call runs are queued or running now; for
`runs.started-at-once`, how many runs it started per person do. Record processing and flow previews
are not counted, and when the count cannot be read `used` is absent. Each limit has a stable `key`, and a
refusal at it names that key as `details.limitKey` — on the error of a refused call and on the
`closing` of a run that failed at it — so a caller can look the limit up instead of guessing.

Only Kipory changes a limit's number, for the whole platform, an organization or one project. To
ask for more, name the `key` and say why.

---

## What is NOT a limit

Things believed absent that are present.

<!-- present: keyed-outbound-request-exists -->

- **Reaching a vendor that has no function.** A keyed request does it — `url.fetch`,
  `url.fetch-as-file` or `url.send` with a stored credential: see What a flow can reach, above.

<!-- present: facet-delete-has-an-affordance -->

- **Deleting a vocabulary.** `DELETE /v1/vocabularies/{id}` exists; ask it with `?validateOnly=true`
  first for what the delete would take with it.

## Related

- Planning protocol (capability pack `planning-protocol` — `GET /v1/capability-packs/planning-protocol`) — where in the walk to read this pack.
