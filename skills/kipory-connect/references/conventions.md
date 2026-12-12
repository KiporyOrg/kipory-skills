# Conventions every design resource shares

The rules below hold across the whole design API. Each resource's own page under `api/` lists its fields; this file is what those pages assume.

## Two hosts, two planes

- **The api host** serves the design API: everything under `/v1/` that authors or reads a project's configuration and runs. It answers to your key. Coded route groups `management` and `keys` live only here.
- **The project's host** serves the product: the dynamic endpoints you authored, the end-user session routes, and the credit balance. Its address is the project's `baseUrl` — on each project in `GET /v1/grant` and on `GET /v1/projects/{nodeId}`. Read it; never build it from `subdomain`, which is a label, or from the api host you were handed. Dynamic endpoints exist only there; calling one on the api host is a 404 `No project matched this request's host`.
- `baseUrl` is `null` on a deployment that publishes no public host (a local api on `localhost`); there the project is reached on the api host with the header `x-kipory-project-slug: <slug>`. The header is read on a local or development stack only; a production deployment ignores it.
- A route served on the wrong host is a 404, before authentication. The api host gives the same `No project matched this request's host` answer to a mistyped design route, so a 404 with that message on a design call means the path is wrong, not the host.
- The `invokeUrl` an endpoint read returns is the project's `baseUrl` plus the endpoint's path, with its `{param}` placeholders kept. It is `null` wherever `baseUrl` is; it follows the deployment's configured address, not the base URL you call, so read it and never infer it.

## Ids

- A project has **one id**: the `id` its create returns — its node in the ownership tree, a bare cuid such as `cmukzzjhc0001hlq36d38bun1`. Treat every id as opaque: never check a prefix (only a few platform nodes carry a readable id such as `orgnode_kipory`). Every route takes it: `?project=` on a list, `project` in a body, `{nodeId}` in a `/v1/projects/…` path; `node` where any node — organization or project — is accepted.
- A resource with a parent design object scopes by **that**: checkpoints by `?flowId=`, eval suites by `?project=` and optionally `&flowId=`, eval cases and runs by `?suiteId=`; a list filter that holds a key says so (`?vocabulary=` on terms, `?categoryKey=`/`?eventKey=` on the project event log).
- Every project element has a **`key`** — its identifier within the project (or its parent), unique and yours to choose — and, where it has display text, a **`label`**. A field that names another element says what it holds by its suffix: `<kind>Id` holds the row id (`flowId`, `suiteId`), `<kind>Key` holds the key (`vocabulary`, `categoryKey`, `eventKey`, `profileKey`). Keys of types, tables, eval suites and eval cases can be renamed; every other key is permanent.
- **What a key may contain depends on what it names.** There are five grammars, each checked on write; a key outside its grammar is refused with the rule in the message. A key is at most 64 characters (a term's, 128).

  | The key of                                                                        | Grammar                                                               | Example                    |
  | --------------------------------------------------------------------------------- | --------------------------------------------------------------------- | -------------------------- |
  | a flow, a term, an event category, an event type, a relation, an embedding        | lower-case letters and digits in words joined by single dashes        | `enrich-business`          |
  | a step, inside its flow                                                           | a lower-case letter, then letters and digits (camelCase)              | `renewMembers`             |
  | a table                                                                           | a letter, then letters and digits only — no dash, dot or underscore   | `Observation`              |
  | a vocabulary                                                                      | a lower-case letter, then letters and digits (camelCase)              | `cuisine`                  |
  | a type, an endpoint, a trigger, a schedule, a source, an eval suite, an eval case | a letter or digit, then letters, digits, dots, dashes and underscores | `TicketTriage`, `get-feed` |

  <!-- field-ok: renewMembers — an example step key, not a platform field -->

  A step's key is unique in its whole flow and is also its value's name: a later step reads `renewMembers` or `renewMembers.count` (`kipory-build`).

- Item routes address a row by its **id**, which is a cuid — never by its key. A relation's traversal (`/v1/records/{id}/links/{relationKey}`) is the exception: `{relationKey}` is the relation's key.
- A key is a **machine principal**: one node, one role, no user. It never has a `me`.

## The role ladder

Read → `VIEWER`. Design mutation → `EDITOR`. Destructive or structural → `ADMIN`. Creating a project → `OWNER` at the parent. A grant is uniform over its whole reach (plain descent from the grant node). Stricter than the ladder, by design: every secret write, every project-settings write, and every auth-config write is ADMIN, and so are the design API's test runs — flow preview, trying one step (`POST /v1/flows/{id}/steps/{key}/preview`), eval runs, vector search, cache bust. Spending is not what sets the floor: a record write that queues processing, a reprocess and a trigger replay are EDITOR and are charged like any live run. Deleting a record or a file is ADMIN. So is accepting a change that breaks an endpoint's or a table's callers: an EDITOR may make every safe change, but a design write that breaks one is refused `403 CONTRACT_BREAK_FORBIDDEN` below ADMIN, whatever its `acceptBreaks` names, and `details.requiredRole` is `admin` (a name in `acceptBreaks` that is no endpoint or table is refused `422` first, in a document's apply too). The route's own floor does not change; the write decides it once it knows the change breaks.

These files name a route's floor in capitals. On the wire a role is lowercase — `viewer`, `editor`, `admin`, `owner` — in `GET /v1/grant` and in a refusal's `details`; it is the same role.

## Refusals

- Every error is `{ code, message, details?, requestId }`. **Branch on `code`, never on `message`** — wording may change at any time. Every code — the envelope's `code`, a finding's `code`, a rule name in `details.reason` — is listed once, with what it means and what to do, in [refusal-codes.md](refusal-codes.md). `requestId` is also the `x-request-id` header on every response. `code` is sometimes a specific rule (`VERSION_CONFLICT`, `CONTRACT_BREAK_NOT_ACCEPTED`) and sometimes only the HTTP outcome (`CONFLICT`, `VALIDATION_FAILED`); when such a generic refusal names the rule that refused (`TABLE_PINNED_BY_RECORDS: …`, or one code on every issue), that name is `details.reason` — and the same name is the finding's `code` on the matching `validateOnly` verdict and in a document plan.
- `401` — credential missing, malformed, revoked, expired; a key granted at a project that has been retired, until the project is restored; or a route that needs a person, answered to a key.
- `403` — grant does not reach, role below the floor, or a structural refusal of the key principal. Never an existence oracle: unknown node, missing project and insufficient role refuse identically. A design route's role refusal carries `details: { reason: "insufficient_project_role", requiredRole, grant: { nodeId, role } }` — `requiredRole` is the lowest role, on the project or organization the request names, that the route accepts, and `grant` is what your key holds (the same answer as `GET /v1/grant`). Both roles are lowercase (`viewer` … `owner`). `requiredRole` depends only on the route and `grant` only on the key, so neither says whether the node exists; when `grant.role` already meets `requiredRole`, the node you named is outside `grant.nodeId`. Match `details.reason` before reading either, since other `FORBIDDEN` answers carry no such details. On an item route addressed by a row id (`/v1/runs/{runId}`, `/v1/vocabularies/{id}`, …) this 403 means the row is there and your role is too low for it.
- `404` — wrong host, disabled route group (`This API is not enabled for this project.`), or, on an item route addressed by a row id (runs, flows, triggers, vocabularies, …), an id you cannot see: a row that does not exist, or one in a project your key does not reach. It answers `NOT_FOUND` whenever your key holds at least VIEWER on some project in its reach — an event envelope's `runId`, which is not a run id, lands here. Only a key that reaches no project at all is answered 403 instead. Node-addressed routes (`/v1/projects/{nodeId}/…`) and `/v1/secrets/{id}`, `/v1/managed-email-addresses/{id}` still answer an unseen id with 403.
- `409` — optimistic lock conflict (`version`), a retired project's write freeze (a key granted at the project never sees it — it answers 401; a key granted above it, or a signed-in person, does; the restore, the purge, switching off a schedule, trigger or source, and deleting a secret stay open), a single-flight run already in progress, a key or path already taken, a change that breaks an endpoint's or a table's callers and is not named in `acceptBreaks` (`CONTRACT_BREAK_NOT_ACCEPTED`, its `details.fixes` naming them).
- `422` — `VALIDATION_FAILED`: any schema failure, including an **unlisted query key** on a route that declares query parameters, or on any DELETE. Design semantic refusals arrive as one 422 whose `details.diagnostics[]` carry the rule codes.
- `402` — seven codes <!-- count: api-402-codes -->, seven remedies. The gate does not refuse a GET up front on a credentialed call, so a refused project degrades to read-only — a GET whose flow reaches a paid step (a model call, a search, an outside call) is asked at that step and answers `BALANCE_BELOW_SOFT_CAP` before it runs — (a public endpoint, saved `auth: "none"`, is refused on every method), and `GET /v1/credits/balance` on the project's host still answers. `kipory-operate` has the detail of each gate.
  - `BALANCE_BELOW_SOFT_CAP` — the wallet that pays has reached its floor (zero, less any overdraft). No route a key can call adds credits. A person who is an admin of the organization buys a credit pack or a plan, signed in to the Kipory app, on the organization's Billing page. When an organization's wallet refused, `details.billingPath` is that page's path in the Kipory app: hand it to the human. Otherwise tell the human which wallet (`payer.name`, `payer.nodeId` on `GET /v1/credits/balance`) needs credit. What the organization bought, and its plan, are on `GET /v1/organizations/{nodeId}/billing`. The same code answers for a **suspended** wallet, where more credit changes nothing: `details.reason` is `payer_suspended`, and only the deployment's operator lifts it.
  - `USER_SPEND_CAP_EXCEEDED` — one signed-in person reached their own ceiling on a healthy wallet: raise `userLimit.credits` on the project's settings, or wait for the next `userLimit.per` when it is not `lifetime`. A key is never refused this way; it is no person.
  - `DESIGN_SPEND_CAP_EXCEEDED` — the project's design-time work (flow previews, step previews, eval runs) reached `designLimit` on the project's settings: raise its `credits`, or wait for the period in `details`. A reprocess, a record's processing and a schedule or trigger run are not design-time work — except a record handed to its processing flow by a `record.enqueue-process` step of a preview or an eval run, which counts toward this ceiling and is refused by it.
  - `MEMBER_WALLET_EMPTY` — a signed-in member's own wallet in the project is at zero: wait for `details.nextGrantAt` (null when the project makes no regular grant — then only an admin's grant helps), or have an admin grant that member credits. Topping up the project's wallet does nothing for them.
  - `PLAN_LIMIT_REACHED` — creating a project or an organization would take the customer over its plan's limit on projects or organizations. `details` carries `limitKey`, `limit`, `count`, and the Billing page as `details.billingPath`. Nothing that exists is paused. Remedy: a person changes to a plan that allows more on the Billing page, or a project or organization the customer no longer needs is retired or removed.
  - `PAYMENTS_UNAVAILABLE` — buying or managing a plan on the Billing page could not reach the payment provider, or none is set up in this environment. Only a signed-in person meets it; nothing was charged. Remedy: try again in a few minutes; if the message says the provider refused the request, Kipory staff check the offer.
  - `PUBLIC_ENDPOINT_UNAVAILABLE` — a public endpoint (`auth: "none"`) was refused, with no `details`: the caller is nobody the project knows. The project's `GET /v1/rejected-requests?project={nodeId}` keeps the reason in `gate`. `wallet`: the wallet has reached its floor — credit it — or suspended, which only the deployment's operator lifts. `public-spend-cap`: public calls spent the project's `publicEndpointsLimit` for the UTC day — raise it on the project's settings, or wait for 00:00 UTC. No `gate` means money did not refuse it: the project is suspended, or the endpoint's flow reaches a step that needs a signed-in user, which a public call never has — change the flow, or take the endpoint off `auth: "none"`.

## Optimistic locking

- A PATCH carries the `version` you last read; a stale one is a **409** naming the captured and current versions. Re-read and reconcile; never blind-retry.
- `version` is **required** on every PATCH of a design row — flows, api-endpoints, vocabularies, terms, relations, embeddings, schedules, triggers and sources (their `enabled` switch included), event types, types, tables, project config (when the namespace exists), eval suites and cases, flow checkpoints — on a flow's step writes (`PUT /v1/flows/{id}/steps`, `POST /v1/flows/{id}/steps/edit`), and on a state-changing POST: a term's merge, an embedding's activate, and a checkpoint restore (which takes the **flow's** `version`, not the checkpoint's).
- A write can move a row you did not address — a relation created with a `declaration` moves the table's `version`, a checkpoint restore moves the flow's. The answer lists each such row with the version it holds now under `touched`; replace the copy you hold.
- A document apply is locked by the **project's** `version`: the one the export or the plan answered. Any other write to the project moves it, so present the one from your most recent read or plan.
- A record's `version` is a lock too: `PATCH /v1/records/{id}` and each item of `POST /v1/records/bulk` that names an existing record carry it, and a stale one is `RECORD_VERSION_STALE` (`kipory-data`). A run that writes the record moves it, so re-read before correcting a record its flow has just processed.
- An embedding's `version` is a lock; its geometry number is the separate `generation`.
- The bootstrap's `structureVersion` and section versions are not locks: they are decimal strings to cache against, compared as big integers.
- Resources with **no lock at all**: project settings, auth config, managed email addresses, route enablement, nodes. Last writer wins.
- Every write body is **strict**: an unknown key, including `version` where none is accepted, is a 422.

## `expand=`

**`expand=`** — the computed fields each read can add, the comma form, and which deletes rehearse with `validateOnly`: [expand.md](expand.md).

## Readiness

Vocabularies and relations report readiness under `expand=readiness`, from a four-value scale, **worst first**: `blocked` (it cannot work), `inert` (it works and reaches nobody), `unproven` (nothing has flowed through it, or nothing recently), `ready`. `reasons[]` lists every reason worst-first, not just the one that set the state. `unproven` is not an error on a relation authored an hour ago. **Flows do not use this scale**: a flow's health is error and warning counts and the first error's code, and an error there does not stop the flow from running.

## A flow's save proves its reads

- A write of a flow's steps (`PUT /v1/flows/{id}/steps`, `POST /v1/flows/{id}/steps/edit`) checks every read on every path before it saves. An error refuses the whole write — 422 with `details.diagnostics`, each finding naming the step by its key path in `at` and carrying a ready fix (`fixes[].edit`) or a `decision`. Warnings come back on the saved answer and block nothing. `validateOnly: true` rehearses the write and answers the verdict.
- A rule a later platform build adds can still turn a saved flow red: `GET /v1/flows/{id}/health` names it.
- Elsewhere, re-read the resource asking for readiness.

## Preview is a run

`POST /v1/flows/{id}/preview` executes the flow in full. It bills the project's payer, refuses a suspended one, and **applies its record writes unless you pass `apply: false`** — the dry run still executes every step and discards the sealed change set, readable at `GET /v1/runs/{runId}/change-set` where the run id is the response's `previewSessionId`. What it withholds either way: no vectors are written, an emitted event resolves and checks its payload but is never recorded or published, so no trigger starts, produced files land in the preview area (`preview/`, expired after 7 days), and a step that sends — `email.send`, `url.send` — answers `true` with a `PREVIEWED_NOT_SENT` warning and sends nothing, with or without `apply`, so prove a send with one live run. The `kipory preview` command sends `apply: false` unless you pass `--apply`. What it does not withhold: a `record.enqueue-process` step hands the record to its processing flow, which runs live once the preview applies. A withheld event does not appear in the dry run's change set; its type is checked and the drop is logged on the server. An `each` runs at most 5 values by default — `fanOutCap` sets the preview's cap, up to `"uncapped"`, but never above the `each`'s own `maxItems`; the wall clock is 180 seconds. Preview names an unproduced required output in `missingRequiredOutput`; a live invocation fails at its `return` (`502 FLOW_FAILED`, reason `OUTPUT_TYPE_MISMATCH`; `422 FLOW_OUTPUT_MISSING` is the backstop past it) and writes nothing, so the preview discards its writes too, even with `apply`, and adds an `errors` entry with `phase: "output-missing"` — which an eval case's `no-errors` assertion counts as failed.

## Paging

- Lists that page walk by **keyset cursors** `after` / `before`. Both together is a 422 `VALIDATION_FAILED` whose `details.issues` name each; a cursor the read did not issue — malformed, or minted under another `sort` or `order` — is a 400 `BAD_REQUEST`: start the walk again without it. `nextCursor` and `prevCursor` are `string | null`, never a boolean, never omitted; `prevCursor` is measured, not inferred.
- `paging` is present on every list response or explicitly `null`. Null is a statement: the route declined to count. `?page=` exists exactly where `paging` is non-null, and clamps.
- Run and event logs page the same way, newest first: schedule runs, trigger runs, eval runs, flow traces, project events, rejected requests. Each answers `{ <items>, paging: null, nextCursor, prevCursor }`; walk `after=<nextCursor>` until `nextCursor` is `null`.
- A `limit` with no cursor is a **cap**, not a page — an eval suite's trend, a schedule's `firings`, flow coverage. Where such a read can be cut short it says so in `truncated`; there is no way to ask for the rest.
- `after` means "older" on `GET /v1/runs` and every log above (newest first) and "later" on `GET /v1/runs/{runId}/timeline` (forward through a run). Same name, opposite direction.
- The array key is the resource's own word — `flows`, `records`, `files`, `runs`, `steps` — never `items`.
- Most design lists are unpaginated: flows, tables, vocabularies, schedules, event types, eval suites, project config, types.

## Streams

- Every server-sent-events response is `event: <name>` + `data: <JSON>`. An opening comment `:open` and a `:keep-alive` every 15 seconds are not events.
- Every stream's last frame is `done` (`data: {}`) — after a `stream` endpoint's `result`, and after `error` or `close` on any stream. `error` is the **transport** failing; `close` is the source finishing for a reason it knows. The close vocabulary is `lifetime`, `transport-unavailable`, `revoked`, `terminal`, `too-slow`; treat an unrecognised reason as `lifetime` and reconnect with jitter.
- Every stream ends on its own after ten to twelve minutes with `close { lifetime }`, whatever the activity. A long-lived subscriber reconnects.
- Once hijacked, the HTTP status is fixed at 200; a failure arrives as an `error` frame with a `code`. A client treating 200 as success misses every stream failure.
- A stream refuses **before** hijacking — an ownership 404, a capacity 503 with `Retry-After`, a bus outage 503 — as an ordinary JSON envelope.

## Seeded rows

Anything a source installed — a provider's event types (`origin: seed`), provider types — refuses a delete with 409 and generally accepts a patch. Seeded is not read-only. The platform's own event types (`platform/…`) are another matter: the same in every project, listed by `GET /v1/event-types` but never stored, so their id (`platform.<key>`) addresses nothing and no write reaches them.
