<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Triggers and the event log

Run a flow every time a matching durable event is recorded. A trigger binds a selector, an optional filter, a flow and its fixed inputs; every decision it takes is a ledger row, any decision can be replayed, and the log itself is readable per project.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/project-events`](#get-v1-project-events) |  |
| `GET` | [`/v1/triggers`](#get-v1-triggers) |  |
| `POST` | [`/v1/triggers`](#post-v1-triggers) |  |
| `GET` | [`/v1/triggers/{id}`](#get-v1-triggers-id) |  |
| `PATCH` | [`/v1/triggers/{id}`](#patch-v1-triggers-id) |  |
| `DELETE` | [`/v1/triggers/{id}`](#delete-v1-triggers-id) |  |
| `POST` | [`/v1/triggers/{id}/replay`](#post-v1-triggers-id-replay) |  |
| `POST` | [`/v1/triggers/{id}/resume`](#post-v1-triggers-id-resume) |  |
| `GET` | [`/v1/triggers/{id}/runs`](#get-v1-triggers-id-runs) |  |
| `GET` | [`/v1/triggers/{id}/sample`](#get-v1-triggers-id-sample) |  |

### `GET /v1/project-events`

The project's durable event log — every recorded emission a trigger can react to or replay — newest first by when it was recorded, walked on `after`/`before`; filter by `categoryKey` (+ `eventKey`) or by `sourceId` for one source's deliveries. Kept 30 days. What a trigger did with each event is `GET /v1/triggers/{id}/runs`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose event log to read. Required. |
| `categoryKey` | `string` | no | Key of an event category: only events of it. |
| `eventKey` | `string` | no | Key of an event type: only this event within the category. Needs `categoryKey` too. |
| `sourceId` | `string` | no | Id of the trigger provider (source) whose deliveries to list: only events it wrote. A source this project does not hold matches nothing. |
| `limit` | `integer` | no | Rows per page, newest first. Defaults to 50, up to 200. The log is reaped after 30 days. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `events` | `object[]` | yes | Events, newest first by `recordedAt`, then id. |
| `paging` | `null` | yes | Always null: no page count is given and no `page` jump is offered. Walk with `after`/`before`. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |

Each item of `events`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `event` | `object` | yes | The envelope a trigger's flow receives in its `event` slot, with the project's node id named `project` where the slot names it `projectId`. |
| `source` | `"run" \| "schedule" \| "telegram" \| "webhook" \| "postgres" \| "service" \| "email" \| "platform"` | yes | Who wrote the row. `run` is a flow run's own emit (`sourceId` null). A trigger provider (any provider `GET /v1/sources/providers` lists) is that source's ingress or worker, with `sourceId` set — a provider writes rows only once `GET /v1/sources/providers` lists it `available`. `schedule` is reserved for the schedule's emit action and has no writer yet. `platform` is the platform itself: an event of the `platform` category — a run that failed for good, a subject whose runs began failing or recovered, a message that was refused or returned, a price the project pays that changed — which nothing else can write. |
| `causationDepth` | `integer` | yes | 0 for an event nothing triggered; one more than the event whose trigger started the emitting run otherwise. Triggers stop firing at the platform's depth cap. |
| `recordedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `dispatchedAt` | `string \| null` | yes | When every enabled trigger had decided this event, or null while it is still waiting to be dispatched. |

### `GET /v1/triggers`

List one project's triggers (`?project=<nodeId>`), each with the `version` its PATCH takes. `expand=lastRun` adds how the newest event went, `expand=drift` the flow inputs no longer supplied, `expand=flowLabel` the bound flow's name. The same rows, as authored, ride `GET /v1/bootstrap` and the `triggers` section of `GET /v1/projects/{nodeId}/document`; the last fire and last error are only here.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose triggers to list. Required. |
| `expand` | `string` | no | Optional expansions, comma-separated. One or more of: drift, flowLabel, lastRun. Each adds a computed field to the response and may cost extra queries, so ask only for what you will read. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `triggers` | `object[]` | yes | The project's triggers, unpaginated. |

Each item of `triggers`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `health` | `object` | no | How its recent runs went — failing, quiet, about to be paused, paused, or healthy. Present on a read (`GET`); absent on the answer to a write. Running state, not configuration: it never moves `version`. |
| `id` | `string` | yes | Unique id of the trigger — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | Your identifier for this trigger within the project. Permanent — a patch cannot change it. |
| `label` | `string \| null` | yes | Display text, editable at any time — or null when nobody has labelled this trigger. |
| `categoryKey` | `string` | yes | Key of the event category this trigger listens to, in the project's event registry. |
| `eventKey` | `string` | yes | Key of the event type within that category. The type it names must be durable and not run-scoped. |
| `watch` | `object[] \| null` | yes | What this trigger watches: one item per source it holds, in the provider's own settings (the same settings its source stores). It hears those sources' events and no other's. Null for a trigger that names nothing to watch: on a provider's event it hears every source of that provider the project watches, and on any other event every emit of the type. |
| `filter` | `object \| null` | yes | A condition over the recorded event, or null to react to every one. Evaluated over two slots: `event` (the envelope's own fields) and `data` (its payload). An event the filter rejects is recorded as `filtered` in the runs, never silently dropped. A stored filter that is no longer a valid condition is returned as stored and matches no event. |
| `flowId` | `string` | yes | The flow this trigger runs. |
| `inputs` | `object` | yes | Fixed inputs merged into the flow's root slots on every fire, around the two reserved slots `event` (the envelope) and `trigger` (delivery context). |
| `overlapPolicy` | `"skip" \| "allow"` | yes | What happens when an event is recorded while this trigger's previous run is still in flight: `skip` records the event as skipped, `allow` fires regardless. |
| `pausedAt` | `string \| null` | yes | When the platform paused it, or null. A paused row fires nothing until it is resumed with `POST …/{id}/resume`; `enabled` is untouched, and no write of yours sets or clears this. |
| `pauseReason` | `string \| null` | yes | Why it was paused: `failing` (it failed for the longer of 48 hours and five of its intervals, at least five times), `mostly-failing` (at least 95% of at least 20 runs in seven days failed) or `service-switched-off` (a service its flow calls is switched off for the project — a row created, switched on or moved onto such a flow while it is off starts paused this way; it resumes by itself when that is switched back on, and the resume route refuses it, naming the switch). Null when it is not paused. |
| `failurePolicy` | `"pause" \| "keep-running"` | yes | What the platform does when this row's runs keep failing. `pause`: after a day's warning it stops firing the row until someone resumes it — and only in a project with an enabled trigger on `platform` / `health.pause-warned`. `keep-running`: it is not paused for failing. Either way, a schedule whose last three runs were each refused by the same limit on one run is paused at once (`pauseReason: repeated-limit`). |
| `enabled` | `boolean` | yes | Whether the trigger reacts to new events. Switch it with `PATCH /v1/triggers/{id}` `{enabled, version}`. A trigger switched on later does not catch up on events recorded while it was off, and `POST /v1/triggers/{id}/replay` cannot recover them either — it re-runs only an event this trigger already decided. |
| `createdByUserId` | `string \| null` | yes | Who set the trigger up. History only — nothing at fire time reads this. Null for a trigger created by a token, or once that account is gone. |
| `lastFiredAt` | `string \| null` | yes | When it last started a run, or null if it never has. |
| `lastError` | `string \| null` | yes | The most recent fire-time refusal, in plain words, or null once a later fire succeeded. The trigger carries its failure; the flow never does. |
| `lastErrorAt` | `string \| null` | yes | When `lastError` was recorded, or null. |
| `version` | `integer` | yes | Increments on every write. Send it back on a patch — switching `enabled` included — to be refused with 409 if someone changed the trigger in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `uncoveredInputSlots` | `string[] \| null` | no | Input slots the bound flow requires (every declared slot not typed `optional`) that neither this trigger's stored `inputs` nor the two reserved slots supply, present only when you pass `expand=drift`. An empty array means it can still fire. **Null means the answer could not be determined — the flow is missing or belongs to another project — not that nothing is uncovered.** |
| `flowLabel` | `object \| null` | no | Identity of the bound flow, present only when you pass `expand=flowLabel`. Null when the flow no longer exists. |
| `lastRunStatus` | `"running" \| "succeeded" \| "partial" \| "failed" \| "skipped" \| "blocked" \| "filtered" \| null` | no | How the most recent event went for this trigger, present only when you pass `expand=lastRun`. Null when no event has reached it yet; left out when its run is older than the run history the project keeps. |

### `POST /v1/triggers`

Create a trigger: a flow run on every recorded event of one type (`categoryKey`/`eventKey`) that its `filter` accepts — from the sources it `watch`es (each held by the trigger: created or shared in the same write), from every source of a provider when its `watch` is null, or from the project's own flows. It is created switched on. With `validateOnly: true` it answers whether the create would be refused, writing nothing. The events a project has recorded: `GET /v1/project-events?project=`. Several triggers at once: the `triggers` section of `POST /v1/projects/{nodeId}/document` (preview it with `/plan`).

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project that will own the trigger. |
| `key` | `string` | yes | Your identifier for this trigger within the project. Permanent — a patch will not change it, so pick it deliberately. Letters, digits, dots, dashes and underscores only, starting with a letter or digit; it is used as an address, so it may not contain slashes, spaces or braces, up to 64 characters. |
| `label` | `string \| null` | no | Display text, unlike the key changeable later. Omit it or pass null and the trigger has none. |
| `categoryKey` | `string` | yes | Key of the event category to listen to, in the registry. |
| `eventKey` | `string` | yes | The event within that category. Its type must be active, durable and not run-scoped, or the write is refused with 422. |
| `watch` | `object[] \| null` | no | What to watch: a list of the provider's own settings, one item per thing watched, in the settings the provider's source takes. The trigger HOLDS each: a source the project does not watch yet is created and switched on, one it already watches is shared, and both count against the project's watch cap. `categoryKey` must then be the provider's category and `eventKey` one of the events it writes, or the write is refused with 422. Omit or send null to name nothing: on a provider's event the trigger then hears every source of that provider the project watches. An empty list is refused (422) — it would mean the same, so it is spelled `null`. |
| `filter` | `object \| null` | no | A condition over `event` and `data`, or omit / null to react to every event of the type. |
| `flowId` | `string` | yes | The flow to run on each fire. |
| `inputs` | `object` | yes | Fixed inputs merged into the flow's root slots on every fire. Every declared slot the two reserved slots `event` and `trigger` do not cover must be here — a trigger has no caller to fill gaps. |
| `overlapPolicy` | `"skip" \| "allow"` | no | What to do when an event arrives while the previous run is still in flight. Omitting it means the source provider's `overlapDefault` (see `/v1/sources/providers`) for a trigger on a source's event, and `allow` for every other: a trigger on the project's own events, or on the platform's, runs for every event. |
| `failurePolicy` | `"pause" \| "keep-running"` | no | Whether the platform may pause this row if its runs keep failing: `pause` (the default) or `keep-running`. Omit to leave it alone. |
| `validateOnly` | `boolean` | no | Check this body and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |

Each item of `diagnostics`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `string` | yes | Stable identifier for the rule that produced this finding. Branch on it rather than on the message. Treat an unrecognised code as a generic finding of its stated severity, not as an error. |
| `severity` | `"error" \| "warning" \| "info"` | yes | `error` means this body will not save as it stands; `warning` is advisory and blocks nothing (`fails` says when it is certain to fail at run); `info` is a note that blocks nothing and says nothing is wrong: how the platform will run what was written, something it left alone or could not check, or a shorter way to write it. GATE ON THIS, never on `code`. |
| `fails` | `"stated" \| "state" \| "held"` | no | Present only on a `warning` that is certain: what it reports fails, is refused or does nothing when it runs. It still blocks nothing here. Its value says where the cause lives: `stated` — in the document or the step itself, so a project-document plan that introduces it is refused; `state` — in the project's setup outside the document (a secret, a sender address, a sign-in app), which never refuses a plan; `held` — a value saved before the check existed. |
| `stored` | `true` | no | Present when the finding is on a step saved before and left unchanged by this write. A rule that would refuse a new or edited step reports it on such a step as a `warning`, under the same `code`, so an old step keeps saving; edit the step and the rule applies in full. |
| `accepted` | `object` | no | Present when the step's `accept` names this finding's code: a warning the author looked at and accepted, answered as a note (`severity: info`). Remove the entry from the step's `accept` to see it as a warning again. |
| `message` | `string` | yes | What is wrong, in one line, safe to show a person. Wording may change — do not parse it. |
| `field` | `string` | no | Dot path to the offending field of the body that was validated, e.g. `producer` or `declaration.produces[2].source`. Absent when the finding is about the body as a whole rather than one field. ⚠️ ABSENT MEANS NOT ADDRESSABLE, never `the first field`. |
| `details` | `object` | no | The facts this finding's message states, as fields, for a client that says them in its own words: the members depend on `code`, and each code that carries them lists them. Read it only after matching the code. Absent when the code carries none. |

**Response `201`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `health` | `object` | no | How its recent runs went — failing, quiet, about to be paused, paused, or healthy. Present on a read (`GET`); absent on the answer to a write. Running state, not configuration: it never moves `version`. |
| `id` | `string` | yes | Unique id of the trigger — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | Your identifier for this trigger within the project. Permanent — a patch cannot change it. |
| `label` | `string \| null` | yes | Display text, editable at any time — or null when nobody has labelled this trigger. |
| `categoryKey` | `string` | yes | Key of the event category this trigger listens to, in the project's event registry. |
| `eventKey` | `string` | yes | Key of the event type within that category. The type it names must be durable and not run-scoped. |
| `watch` | `object[] \| null` | yes | What this trigger watches: one item per source it holds, in the provider's own settings (the same settings its source stores). It hears those sources' events and no other's. Null for a trigger that names nothing to watch: on a provider's event it hears every source of that provider the project watches, and on any other event every emit of the type. |
| `filter` | `object \| null` | yes | A condition over the recorded event, or null to react to every one. Evaluated over two slots: `event` (the envelope's own fields) and `data` (its payload). An event the filter rejects is recorded as `filtered` in the runs, never silently dropped. A stored filter that is no longer a valid condition is returned as stored and matches no event. |
| `flowId` | `string` | yes | The flow this trigger runs. |
| `inputs` | `object` | yes | Fixed inputs merged into the flow's root slots on every fire, around the two reserved slots `event` (the envelope) and `trigger` (delivery context). |
| `overlapPolicy` | `"skip" \| "allow"` | yes | What happens when an event is recorded while this trigger's previous run is still in flight: `skip` records the event as skipped, `allow` fires regardless. |
| `pausedAt` | `string \| null` | yes | When the platform paused it, or null. A paused row fires nothing until it is resumed with `POST …/{id}/resume`; `enabled` is untouched, and no write of yours sets or clears this. |
| `pauseReason` | `string \| null` | yes | Why it was paused: `failing` (it failed for the longer of 48 hours and five of its intervals, at least five times), `mostly-failing` (at least 95% of at least 20 runs in seven days failed) or `service-switched-off` (a service its flow calls is switched off for the project — a row created, switched on or moved onto such a flow while it is off starts paused this way; it resumes by itself when that is switched back on, and the resume route refuses it, naming the switch). Null when it is not paused. |
| `failurePolicy` | `"pause" \| "keep-running"` | yes | What the platform does when this row's runs keep failing. `pause`: after a day's warning it stops firing the row until someone resumes it — and only in a project with an enabled trigger on `platform` / `health.pause-warned`. `keep-running`: it is not paused for failing. Either way, a schedule whose last three runs were each refused by the same limit on one run is paused at once (`pauseReason: repeated-limit`). |
| `enabled` | `boolean` | yes | Whether the trigger reacts to new events. Switch it with `PATCH /v1/triggers/{id}` `{enabled, version}`. A trigger switched on later does not catch up on events recorded while it was off, and `POST /v1/triggers/{id}/replay` cannot recover them either — it re-runs only an event this trigger already decided. |
| `createdByUserId` | `string \| null` | yes | Who set the trigger up. History only — nothing at fire time reads this. Null for a trigger created by a token, or once that account is gone. |
| `lastFiredAt` | `string \| null` | yes | When it last started a run, or null if it never has. |
| `lastError` | `string \| null` | yes | The most recent fire-time refusal, in plain words, or null once a later fire succeeded. The trigger carries its failure; the flow never does. |
| `lastErrorAt` | `string \| null` | yes | When `lastError` was recorded, or null. |
| `version` | `integer` | yes | Increments on every write. Send it back on a patch — switching `enabled` included — to be refused with 409 if someone changed the trigger in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `uncoveredInputSlots` | `string[] \| null` | no | Input slots the bound flow requires (every declared slot not typed `optional`) that neither this trigger's stored `inputs` nor the two reserved slots supply, present only when you pass `expand=drift`. An empty array means it can still fire. **Null means the answer could not be determined — the flow is missing or belongs to another project — not that nothing is uncovered.** |
| `flowLabel` | `object \| null` | no | Identity of the bound flow, present only when you pass `expand=flowLabel`. Null when the flow no longer exists. |
| `lastRunStatus` | `"running" \| "succeeded" \| "partial" \| "failed" \| "skipped" \| "blocked" \| "filtered" \| null` | no | How the most recent event went for this trigger, present only when you pass `expand=lastRun`. Null when no event has reached it yet; left out when its run is older than the run history the project keeps. |

### `GET /v1/triggers/{id}`

Read one trigger. `expand` takes the list's keys (`lastRun`, `drift`, `flowLabel`). Its decisions, event by event: `GET /v1/triggers/{id}/runs`. Every trigger at once: `GET /v1/triggers?project=`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The trigger's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expand` | `string` | no | Optional expansions, comma-separated. One or more of: drift, flowLabel, lastRun. Each adds a computed field to the response and may cost extra queries, so ask only for what you will read. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `health` | `object` | no | How its recent runs went — failing, quiet, about to be paused, paused, or healthy. Present on a read (`GET`); absent on the answer to a write. Running state, not configuration: it never moves `version`. |
| `id` | `string` | yes | Unique id of the trigger — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | Your identifier for this trigger within the project. Permanent — a patch cannot change it. |
| `label` | `string \| null` | yes | Display text, editable at any time — or null when nobody has labelled this trigger. |
| `categoryKey` | `string` | yes | Key of the event category this trigger listens to, in the project's event registry. |
| `eventKey` | `string` | yes | Key of the event type within that category. The type it names must be durable and not run-scoped. |
| `watch` | `object[] \| null` | yes | What this trigger watches: one item per source it holds, in the provider's own settings (the same settings its source stores). It hears those sources' events and no other's. Null for a trigger that names nothing to watch: on a provider's event it hears every source of that provider the project watches, and on any other event every emit of the type. |
| `filter` | `object \| null` | yes | A condition over the recorded event, or null to react to every one. Evaluated over two slots: `event` (the envelope's own fields) and `data` (its payload). An event the filter rejects is recorded as `filtered` in the runs, never silently dropped. A stored filter that is no longer a valid condition is returned as stored and matches no event. |
| `flowId` | `string` | yes | The flow this trigger runs. |
| `inputs` | `object` | yes | Fixed inputs merged into the flow's root slots on every fire, around the two reserved slots `event` (the envelope) and `trigger` (delivery context). |
| `overlapPolicy` | `"skip" \| "allow"` | yes | What happens when an event is recorded while this trigger's previous run is still in flight: `skip` records the event as skipped, `allow` fires regardless. |
| `pausedAt` | `string \| null` | yes | When the platform paused it, or null. A paused row fires nothing until it is resumed with `POST …/{id}/resume`; `enabled` is untouched, and no write of yours sets or clears this. |
| `pauseReason` | `string \| null` | yes | Why it was paused: `failing` (it failed for the longer of 48 hours and five of its intervals, at least five times), `mostly-failing` (at least 95% of at least 20 runs in seven days failed) or `service-switched-off` (a service its flow calls is switched off for the project — a row created, switched on or moved onto such a flow while it is off starts paused this way; it resumes by itself when that is switched back on, and the resume route refuses it, naming the switch). Null when it is not paused. |
| `failurePolicy` | `"pause" \| "keep-running"` | yes | What the platform does when this row's runs keep failing. `pause`: after a day's warning it stops firing the row until someone resumes it — and only in a project with an enabled trigger on `platform` / `health.pause-warned`. `keep-running`: it is not paused for failing. Either way, a schedule whose last three runs were each refused by the same limit on one run is paused at once (`pauseReason: repeated-limit`). |
| `enabled` | `boolean` | yes | Whether the trigger reacts to new events. Switch it with `PATCH /v1/triggers/{id}` `{enabled, version}`. A trigger switched on later does not catch up on events recorded while it was off, and `POST /v1/triggers/{id}/replay` cannot recover them either — it re-runs only an event this trigger already decided. |
| `createdByUserId` | `string \| null` | yes | Who set the trigger up. History only — nothing at fire time reads this. Null for a trigger created by a token, or once that account is gone. |
| `lastFiredAt` | `string \| null` | yes | When it last started a run, or null if it never has. |
| `lastError` | `string \| null` | yes | The most recent fire-time refusal, in plain words, or null once a later fire succeeded. The trigger carries its failure; the flow never does. |
| `lastErrorAt` | `string \| null` | yes | When `lastError` was recorded, or null. |
| `version` | `integer` | yes | Increments on every write. Send it back on a patch — switching `enabled` included — to be refused with 409 if someone changed the trigger in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `uncoveredInputSlots` | `string[] \| null` | no | Input slots the bound flow requires (every declared slot not typed `optional`) that neither this trigger's stored `inputs` nor the two reserved slots supply, present only when you pass `expand=drift`. An empty array means it can still fire. **Null means the answer could not be determined — the flow is missing or belongs to another project — not that nothing is uncovered.** |
| `flowLabel` | `object \| null` | no | Identity of the bound flow, present only when you pass `expand=flowLabel`. Null when the flow no longer exists. |
| `lastRunStatus` | `"running" \| "succeeded" \| "partial" \| "failed" \| "skipped" \| "blocked" \| "filtered" \| null` | no | How the most recent event went for this trigger, present only when you pass `expand=lastRun`. Null when no event has reached it yet; left out when its run is older than the run history the project keeps. |

### `PATCH /v1/triggers/{id}`

Change a trigger — the event it listens to, what it `watch`es, its filter, flow and inputs, name, overlap policy — or switch it on or off with `enabled`. Switching on re-checks the event type and is refused (422) when it was retired or made ephemeral; a trigger switched on does not catch up on events recorded while it was off, and those cannot be replayed either (`POST /v1/triggers/{id}/replay` re-runs only an event this trigger already decided). A disabled or paused trigger keeps what it watches. Requires the `version` you read; a stale one is 409 `VERSION_CONFLICT`. With `validateOnly: true` it answers whether the patch would be refused, writing nothing. On a retired project only `{enabled: false, version}` is accepted. Several rows at once: `POST /v1/projects/{nodeId}/document` (preview it with `/plan`).

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The trigger's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `label` | `string \| null` | no | New display text. Omit to leave it alone, or pass null to clear it. |
| `categoryKey` | `string` | no | Key of a different category to listen to. Omit to leave it alone. |
| `eventKey` | `string` | no | Key of a different event type to listen to. Omit to leave it alone. |
| `watch` | `object[] \| null` | no | Replace what the trigger watches — the whole list, not a merge. Items newly listed are held (created or shared, within the watch cap); items no longer listed are released, and a source nothing else holds is switched off. `null` releases everything, and the trigger then hears every source of its provider the project watches. An empty list is refused (422): to stop hearing a channel, list the ones to keep, send `null` to hear all, or disable or delete the trigger. Omit to leave it alone. |
| `filter` | `object \| null` | no | Replace the filter, or pass null to react to every event. Omit to leave it alone. |
| `flowId` | `string` | no | Bind a different flow. Omit to leave it alone. |
| `inputs` | `object` | no | Replace the fixed inputs entirely — this is not a merge. Omit to leave them alone. |
| `overlapPolicy` | `"skip" \| "allow"` | no | New overlap policy. Omit to leave it alone. |
| `failurePolicy` | `"pause" \| "keep-running"` | no | Whether the platform may pause this row if its runs keep failing: `pause` (the default) or `keep-running`. Omit to leave it alone. |
| `enabled` | `boolean` | no | Switch the trigger on or off. Omit to leave it alone. Switching on re-checks the event it listens to and is refused with 422 when that type has been retired or made ephemeral since — a trigger that could never fire is not switched on. Switching off asks nothing. A trigger switched on does not catch up on events recorded while it was off. On a retired project, a patch whose only change is `enabled: false` is still accepted; every other patch is refused with 409. |
| `version` | `integer` | yes | The `version` you last read. Required here — a trigger patch is refused with 409 rather than silently overwriting a concurrent edit. A write on another resource can move this version; the response of that write lists the rows it touched under `touched`. |
| `validateOnly` | `boolean` | no | Check this patch against the stored trigger and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `id`, `project`, `key`, `label`, `categoryKey`, `eventKey`, `watch`, `filter`, `flowId`, `inputs`, `overlapPolicy`, `pausedAt`, `pauseReason`, `failurePolicy`, `enabled`, `createdByUserId`, `lastFiredAt`, `lastError`, `lastErrorAt`, `version`, `createdAt`, `updatedAt`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `health` | `object` | no | How its recent runs went — failing, quiet, about to be paused, paused, or healthy. Present on a read (`GET`); absent on the answer to a write. Running state, not configuration: it never moves `version`. |
| `id` | `string` | yes | Unique id of the trigger — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | Your identifier for this trigger within the project. Permanent — a patch cannot change it. |
| `label` | `string \| null` | yes | Display text, editable at any time — or null when nobody has labelled this trigger. |
| `categoryKey` | `string` | yes | Key of the event category this trigger listens to, in the project's event registry. |
| `eventKey` | `string` | yes | Key of the event type within that category. The type it names must be durable and not run-scoped. |
| `watch` | `object[] \| null` | yes | What this trigger watches: one item per source it holds, in the provider's own settings (the same settings its source stores). It hears those sources' events and no other's. Null for a trigger that names nothing to watch: on a provider's event it hears every source of that provider the project watches, and on any other event every emit of the type. |
| `filter` | `object \| null` | yes | A condition over the recorded event, or null to react to every one. Evaluated over two slots: `event` (the envelope's own fields) and `data` (its payload). An event the filter rejects is recorded as `filtered` in the runs, never silently dropped. A stored filter that is no longer a valid condition is returned as stored and matches no event. |
| `flowId` | `string` | yes | The flow this trigger runs. |
| `inputs` | `object` | yes | Fixed inputs merged into the flow's root slots on every fire, around the two reserved slots `event` (the envelope) and `trigger` (delivery context). |
| `overlapPolicy` | `"skip" \| "allow"` | yes | What happens when an event is recorded while this trigger's previous run is still in flight: `skip` records the event as skipped, `allow` fires regardless. |
| `pausedAt` | `string \| null` | yes | When the platform paused it, or null. A paused row fires nothing until it is resumed with `POST …/{id}/resume`; `enabled` is untouched, and no write of yours sets or clears this. |
| `pauseReason` | `string \| null` | yes | Why it was paused: `failing` (it failed for the longer of 48 hours and five of its intervals, at least five times), `mostly-failing` (at least 95% of at least 20 runs in seven days failed) or `service-switched-off` (a service its flow calls is switched off for the project — a row created, switched on or moved onto such a flow while it is off starts paused this way; it resumes by itself when that is switched back on, and the resume route refuses it, naming the switch). Null when it is not paused. |
| `failurePolicy` | `"pause" \| "keep-running"` | yes | What the platform does when this row's runs keep failing. `pause`: after a day's warning it stops firing the row until someone resumes it — and only in a project with an enabled trigger on `platform` / `health.pause-warned`. `keep-running`: it is not paused for failing. Either way, a schedule whose last three runs were each refused by the same limit on one run is paused at once (`pauseReason: repeated-limit`). |
| `enabled` | `boolean` | yes | Whether the trigger reacts to new events. Switch it with `PATCH /v1/triggers/{id}` `{enabled, version}`. A trigger switched on later does not catch up on events recorded while it was off, and `POST /v1/triggers/{id}/replay` cannot recover them either — it re-runs only an event this trigger already decided. |
| `createdByUserId` | `string \| null` | yes | Who set the trigger up. History only — nothing at fire time reads this. Null for a trigger created by a token, or once that account is gone. |
| `lastFiredAt` | `string \| null` | yes | When it last started a run, or null if it never has. |
| `lastError` | `string \| null` | yes | The most recent fire-time refusal, in plain words, or null once a later fire succeeded. The trigger carries its failure; the flow never does. |
| `lastErrorAt` | `string \| null` | yes | When `lastError` was recorded, or null. |
| `version` | `integer` | yes | Increments on every write. Send it back on a patch — switching `enabled` included — to be refused with 409 if someone changed the trigger in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `uncoveredInputSlots` | `string[] \| null` | no | Input slots the bound flow requires (every declared slot not typed `optional`) that neither this trigger's stored `inputs` nor the two reserved slots supply, present only when you pass `expand=drift`. An empty array means it can still fire. **Null means the answer could not be determined — the flow is missing or belongs to another project — not that nothing is uncovered.** |
| `flowLabel` | `object \| null` | no | Identity of the bound flow, present only when you pass `expand=flowLabel`. Null when the flow no longer exists. |
| `lastRunStatus` | `"running" \| "succeeded" \| "partial" \| "failed" \| "skipped" \| "blocked" \| "filtered" \| null` | no | How the most recent event went for this trigger, present only when you pass `expand=lastRun`. Null when no event has reached it yet; left out when its run is older than the run history the project keeps. |

Shape 2, with `ok`, `diagnostics`, `complete`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |

Each item of `diagnostics`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `string` | yes | Stable identifier for the rule that produced this finding. Branch on it rather than on the message. Treat an unrecognised code as a generic finding of its stated severity, not as an error. |
| `severity` | `"error" \| "warning" \| "info"` | yes | `error` means this body will not save as it stands; `warning` is advisory and blocks nothing (`fails` says when it is certain to fail at run); `info` is a note that blocks nothing and says nothing is wrong: how the platform will run what was written, something it left alone or could not check, or a shorter way to write it. GATE ON THIS, never on `code`. |
| `fails` | `"stated" \| "state" \| "held"` | no | Present only on a `warning` that is certain: what it reports fails, is refused or does nothing when it runs. It still blocks nothing here. Its value says where the cause lives: `stated` — in the document or the step itself, so a project-document plan that introduces it is refused; `state` — in the project's setup outside the document (a secret, a sender address, a sign-in app), which never refuses a plan; `held` — a value saved before the check existed. |
| `stored` | `true` | no | Present when the finding is on a step saved before and left unchanged by this write. A rule that would refuse a new or edited step reports it on such a step as a `warning`, under the same `code`, so an old step keeps saving; edit the step and the rule applies in full. |
| `accepted` | `object` | no | Present when the step's `accept` names this finding's code: a warning the author looked at and accepted, answered as a note (`severity: info`). Remove the entry from the step's `accept` to see it as a warning again. |
| `message` | `string` | yes | What is wrong, in one line, safe to show a person. Wording may change — do not parse it. |
| `field` | `string` | no | Dot path to the offending field of the body that was validated, e.g. `producer` or `declaration.produces[2].source`. Absent when the finding is about the body as a whole rather than one field. ⚠️ ABSENT MEANS NOT ADDRESSABLE, never `the first field`. |
| `details` | `object` | no | The facts this finding's message states, as fields, for a client that says them in its own words: the members depend on `code`, and each code that carries them lists them. Read it only after matching the code. Absent when the code carries none. |

### `DELETE /v1/triggers/{id}`

Delete one trigger and its decision history; it stops reacting at once. Nothing refuses it. With `?validateOnly=true` it answers the verdict, writing nothing. To stop it but keep it: `PATCH /v1/triggers/{id}` with `enabled: false`. Several at once: `POST /v1/projects/{nodeId}/document` (preview it with `/plan`) with `delete: true`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The trigger's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `validateOnly` | `"true" \| "false"` | no | Check this delete and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE DELETE, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT THIS DELETE rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `deleted`, `id`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |

Shape 2, with `ok`, `diagnostics`, `complete`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |

Each item of `diagnostics`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `string` | yes | Stable identifier for the rule that produced this finding. Branch on it rather than on the message. Treat an unrecognised code as a generic finding of its stated severity, not as an error. |
| `severity` | `"error" \| "warning" \| "info"` | yes | `error` means this body will not save as it stands; `warning` is advisory and blocks nothing (`fails` says when it is certain to fail at run); `info` is a note that blocks nothing and says nothing is wrong: how the platform will run what was written, something it left alone or could not check, or a shorter way to write it. GATE ON THIS, never on `code`. |
| `fails` | `"stated" \| "state" \| "held"` | no | Present only on a `warning` that is certain: what it reports fails, is refused or does nothing when it runs. It still blocks nothing here. Its value says where the cause lives: `stated` — in the document or the step itself, so a project-document plan that introduces it is refused; `state` — in the project's setup outside the document (a secret, a sender address, a sign-in app), which never refuses a plan; `held` — a value saved before the check existed. |
| `stored` | `true` | no | Present when the finding is on a step saved before and left unchanged by this write. A rule that would refuse a new or edited step reports it on such a step as a `warning`, under the same `code`, so an old step keeps saving; edit the step and the rule applies in full. |
| `accepted` | `object` | no | Present when the step's `accept` names this finding's code: a warning the author looked at and accepted, answered as a note (`severity: info`). Remove the entry from the step's `accept` to see it as a warning again. |
| `message` | `string` | yes | What is wrong, in one line, safe to show a person. Wording may change — do not parse it. |
| `field` | `string` | no | Dot path to the offending field of the body that was validated, e.g. `producer` or `declaration.produces[2].source`. Absent when the finding is about the body as a whole rather than one field. ⚠️ ABSENT MEANS NOT ADDRESSABLE, never `the first field`. |
| `details` | `object` | no | The facts this finding's message states, as fields, for a client that says them in its own words: the members depend on `code`, and each code that carries them lists them. Read it only after matching the code. Absent when the code carries none. |

### `POST /v1/triggers/{id}/replay`

Re-run this trigger's decision about one event it already decided (`eventId`, from `GET /v1/triggers/{id}/runs`) as a new attempt — filter, overlap and admission judged as on a live fire; the original decision is kept. Answers 202 once queued. Refused (422) for an event the trigger never decided, a trigger switched off, a selector that no longer resolves, or an event from a source the trigger no longer `watch`es: replay is no backfill. If its `watch` moves off that source after the 202, the replay is recorded in its runs as `skipped`, with the reason. A new event runs it by itself; to try the flow without firing anything, feed `GET /v1/triggers/{id}/sample` to `POST /v1/flows/{id}/preview`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The trigger's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `eventId` | `string` | yes | The recorded event to run this trigger against again. It must be one this trigger has already decided — the replay re-runs that decision as a new attempt, leaving the original row untouched. |

**Response `202`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `accepted` | `true` | yes | The replay is queued. Its decision lands in the runs list as a new attempt with `replayOf` set. |
| `replayOf` | `string` | yes | The earlier decision this replay re-runs. |

### `POST /v1/triggers/{id}/resume`

Resume a trigger the platform paused because its runs kept failing (`pausedAt` on its read). It reacts to events again from now — events recorded while it was paused are not caught up — and its failing spell is cleared, so it reads `healthy` until a run fails again. Takes no body and no `version`; resuming moves no `version`. Idempotent: a trigger that is not paused is answered as it is. Nothing else resumes one — not `enabled: true`, not a project document. A trigger paused because a service its flow calls is switched off (`pauseReason: service-switched-off`) resumes only when that service is switched back on: 409 `PAUSED_BY_SERVICE_SWITCH`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The trigger's id, as returned when it was created or listed. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `health` | `object` | no | How its recent runs went — failing, quiet, about to be paused, paused, or healthy. Present on a read (`GET`); absent on the answer to a write. Running state, not configuration: it never moves `version`. |
| `id` | `string` | yes | Unique id of the trigger — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | Your identifier for this trigger within the project. Permanent — a patch cannot change it. |
| `label` | `string \| null` | yes | Display text, editable at any time — or null when nobody has labelled this trigger. |
| `categoryKey` | `string` | yes | Key of the event category this trigger listens to, in the project's event registry. |
| `eventKey` | `string` | yes | Key of the event type within that category. The type it names must be durable and not run-scoped. |
| `watch` | `object[] \| null` | yes | What this trigger watches: one item per source it holds, in the provider's own settings (the same settings its source stores). It hears those sources' events and no other's. Null for a trigger that names nothing to watch: on a provider's event it hears every source of that provider the project watches, and on any other event every emit of the type. |
| `filter` | `object \| null` | yes | A condition over the recorded event, or null to react to every one. Evaluated over two slots: `event` (the envelope's own fields) and `data` (its payload). An event the filter rejects is recorded as `filtered` in the runs, never silently dropped. A stored filter that is no longer a valid condition is returned as stored and matches no event. |
| `flowId` | `string` | yes | The flow this trigger runs. |
| `inputs` | `object` | yes | Fixed inputs merged into the flow's root slots on every fire, around the two reserved slots `event` (the envelope) and `trigger` (delivery context). |
| `overlapPolicy` | `"skip" \| "allow"` | yes | What happens when an event is recorded while this trigger's previous run is still in flight: `skip` records the event as skipped, `allow` fires regardless. |
| `pausedAt` | `string \| null` | yes | When the platform paused it, or null. A paused row fires nothing until it is resumed with `POST …/{id}/resume`; `enabled` is untouched, and no write of yours sets or clears this. |
| `pauseReason` | `string \| null` | yes | Why it was paused: `failing` (it failed for the longer of 48 hours and five of its intervals, at least five times), `mostly-failing` (at least 95% of at least 20 runs in seven days failed) or `service-switched-off` (a service its flow calls is switched off for the project — a row created, switched on or moved onto such a flow while it is off starts paused this way; it resumes by itself when that is switched back on, and the resume route refuses it, naming the switch). Null when it is not paused. |
| `failurePolicy` | `"pause" \| "keep-running"` | yes | What the platform does when this row's runs keep failing. `pause`: after a day's warning it stops firing the row until someone resumes it — and only in a project with an enabled trigger on `platform` / `health.pause-warned`. `keep-running`: it is not paused for failing. Either way, a schedule whose last three runs were each refused by the same limit on one run is paused at once (`pauseReason: repeated-limit`). |
| `enabled` | `boolean` | yes | Whether the trigger reacts to new events. Switch it with `PATCH /v1/triggers/{id}` `{enabled, version}`. A trigger switched on later does not catch up on events recorded while it was off, and `POST /v1/triggers/{id}/replay` cannot recover them either — it re-runs only an event this trigger already decided. |
| `createdByUserId` | `string \| null` | yes | Who set the trigger up. History only — nothing at fire time reads this. Null for a trigger created by a token, or once that account is gone. |
| `lastFiredAt` | `string \| null` | yes | When it last started a run, or null if it never has. |
| `lastError` | `string \| null` | yes | The most recent fire-time refusal, in plain words, or null once a later fire succeeded. The trigger carries its failure; the flow never does. |
| `lastErrorAt` | `string \| null` | yes | When `lastError` was recorded, or null. |
| `version` | `integer` | yes | Increments on every write. Send it back on a patch — switching `enabled` included — to be refused with 409 if someone changed the trigger in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `uncoveredInputSlots` | `string[] \| null` | no | Input slots the bound flow requires (every declared slot not typed `optional`) that neither this trigger's stored `inputs` nor the two reserved slots supply, present only when you pass `expand=drift`. An empty array means it can still fire. **Null means the answer could not be determined — the flow is missing or belongs to another project — not that nothing is uncovered.** |
| `flowLabel` | `object \| null` | no | Identity of the bound flow, present only when you pass `expand=flowLabel`. Null when the flow no longer exists. |
| `lastRunStatus` | `"running" \| "succeeded" \| "partial" \| "failed" \| "skipped" \| "blocked" \| "filtered" \| null` | no | How the most recent event went for this trigger, present only when you pass `expand=lastRun`. Null when no event has reached it yet; left out when its run is older than the run history the project keeps. |

### `GET /v1/triggers/{id}/runs`

One trigger's decisions, newest first, walked on `after`/`before` — fired, skipped, blocked or filtered, per event, with the invocation a fire started. The events themselves are `GET /v1/project-events`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The trigger's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `limit` | `integer` | no | Rows per page, newest first. Defaults to 50, up to 200. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runs` | `object[]` | yes | Decisions, newest first by `createdAt`, then id. |
| `paging` | `null` | yes | Always null: no page count is given and no `page` jump is offered. Walk with `after`/`before`. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |

Each item of `runs`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of this decision. |
| `eventId` | `string` | yes | The recorded event this row decided — the `id` of a row in `GET /v1/project-events`. |
| `attempt` | `integer` | yes | 0 for the live decision; a replay takes the next number. |
| `outcome` | `"fired" \| "skipped" \| "blocked" \| "filtered"` | yes | What happened — it fired, or it was filtered, skipped or blocked without firing. |
| `reason` | `string \| null` | yes | Why it did not fire, or null when it did. This is where a filtered or blocked event explains itself. |
| `replayOf` | `string \| null` | yes | The earlier decision this one re-ran, or null for a live decision. The earlier row is untouched. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `invocation` | `object \| null` | yes | The run this decision started, or null when it did not fire. |

### `GET /v1/triggers/{id}/sample`

The newest recorded event this trigger's selector and filter would accept — the input to hand `POST /v1/flows/{id}/preview` to try the flow without firing. It is the envelope a flow's `event` slot receives, except that the slot names the project's node id `projectId` where this names it `project`. Null when none is among the newest events of the type scanned. Nothing runs. To re-run a real decision instead: `POST /v1/triggers/{id}/replay`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The trigger's id, as returned when it was created or listed. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `event` | `object \| null` | yes | The newest recorded event this trigger's selector and filter would accept — or null when no such event has been recorded yet. Hand it to `POST /v1/flows/{id}/preview` as the `event` input. On a real run the flow's `event` slot carries the same envelope with the same node id under the name `projectId` instead of `project`. |
