<!-- generated: kipory-skills references · source: the deployment's capability packs (`GET /v1/capability-packs`) · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Capability pack — Triggers

> **Source of truth for facts:** endpoint paths & request shapes → live `GET /v1/openapi.json`.
> This pack carries judgment.
>
> **Format 12 names:** a trigger's runs and the failed-runs list report a refused write's table as `table` (it was `tableKey`).

## What it is

The event-driven sibling of a schedule (capability pack `schedules` — `GET /v1/capability-packs/schedules`). A trigger binds one flow, a fixed set of
inputs and a **selector** — an event's namespace (`categoryKey`) and key from the project's own
registry (capability pack `events` — `GET /v1/capability-packs/events`) — and runs the flow every time a matching event is **recorded**: with the
event's envelope in a reserved input named `event`, and a little delivery context in a second
reserved input named `trigger`. An optional **filter**, a condition over the event, narrows which
events count.

The fire is attributed to the **project**, not to a person, and billed to the project's payer —
exactly as a schedule's is. Every decision the trigger takes about an event — fired, filtered,
skipped, blocked — is written down in its runs, and any decision can be replayed.

<!-- field-ok: userInfo — a run-ambient value seeded by the engine, not a wire field a caller sends -->

<!-- field-ok: ownerId — a member of a person-owned table's row in a flow, not a wire field -->

**A fire has no end user.** `userInfo` is nothing in the run, so it acts for nobody: it reads and
changes every person's records of a person-owned table (each row names its person as `ownerId`),
reads a project-wide table normally, and drops a `user`-scoped emit. A create on a person-owned
table still names its person (`userId`). `userInfo` is optional
everywhere: a required read of it is a save warning (`STEP_INPUT_MAY_BE_ABSENT`), and fails the step at run, until it sits under
`if` + `{has: userInfo}` or reads `{path: userInfo.userId, optional: true}`. Carry the person you mean as data in the event's payload,
and preview the flow with `"principal": "no-end-user"`, which is the run a fire makes.

## What "recorded" means, and why it is the word that matters

An event reaches a trigger only if it was written to the project's **event log**, and that happens
only for a **durable** event type: one whose `durable` flag is
true, and whose scope is `record`, `user` or `project`. A `run`-scoped event rides the live stream
of the run that raised it and is never logged, so nothing can trigger on it. An ephemeral type is
published to whoever is streaming at that instant and forgotten.

So the sequence, from the emitting flow's side, is: the run commits, the emission is written to the
log, then it is published. A run that fails after its `event.emit` step records nothing and fires
nothing. That is the same transactional rule the events pack states for bus-scoped events; the
log is what makes it survive the instant.

⚠️ **A trigger does not catch up.** Enabling a trigger, or creating one, reacts to events recorded
from then on. Earlier events are in the log — `GET /v1/project-events` — and any one this trigger
has already decided can be replayed, but a trigger never sees an event it was not there for.

## When you need it — and when you don't

- **Against a schedule:** a schedule fires when the clock says so; a trigger fires when something
  happened. "Every ten minutes" is a schedule. "Whenever a post is created" is a trigger. Polling
  on a schedule for what an event would tell you is the most common way to spend money on nothing.
- **Against calling the second flow from the first:** a `flow.invoke` step couples the two flows —
  the emitter names the reactor. A trigger decouples them: the emitting flow raises `post/created`
  and knows nothing about who reacts; three triggers can react to one event, each with its own
  filter and flow, each failing independently.
- **Against an endpoint's `subscribe`:** that streams events to a connected client. A
  trigger runs a flow on the platform whether or not anyone is connected.

## The sequence

```
POST /v1/event-types                     make (or check) the type durable, not run-scoped
POST /v1/triggers                        bind selector + filter + flow + inputs
GET  /v1/triggers/{id}/runs?limit=N      every decision, newest first, with the run it started
                                         (cursor-paged: pass after=<nextCursor> until it is null)
GET  /v1/triggers/{id}/sample            the newest event it would accept — feed it to a preview
POST /v1/triggers/{id}/replay            run one decision again, as a new attempt
PATCH /v1/triggers/{id}                  { enabled: false, version } stops it; { enabled: true, version } starts it, from now
GET  /v1/project-events?project=…        the log itself, newest first, cursor-paged (narrow with
                                         categoryKey[, eventKey], or sourceId for one source's rows)
```

Scoped by `project`. Create takes a **key** (the same charset and immutability as a schedule's or
an endpoint's — see schedules (capability pack `schedules` — `GET /v1/capability-packs/schedules`)), the `categoryKey` and `eventKey`
of the event type it listens to, an optional `filter`, the flow (`flowId`), and the inputs keyed by
the flow's input names; optionally a display `label`, a `watch` and an
`overlapPolicy` of `skip` or `allow` — ⚠️ omitting the policy means the provider's
`overlapDefault` for a trigger on a source (capability pack `sources` — `GET /v1/capability-packs/sources`)'s event (`allow` for Telegram and email, `skip`
for a webhook), and `allow` for a trigger on your own events: twenty events at once are twenty runs,
side by side. State `skip` for a flow that reads the whole state again, where one run covers them
all; an event that arrives meanwhile is recorded as `skipped` and never run.

In the project document a trigger is a row of the top-level `triggers` map, and its selector is
one value, `event: <category>/<key>`:

```yaml
triggers:
  on-post:
    event: post/created
    flow: notify-followers
    inputs: {} # the flow's inputs besides `event` and `trigger`
```

## A trigger on a source

A trigger on a provider's event — `telegram/message` for a Telegram channel the platform watches,
`webhook/received` for a signed webhook address, `email/received` for the project's own email
address, and later a Postgres table — states what it
watches under `watch`, one entry per thing watched, in the provider's own settings:
`watch: [{ channel: "@harbourdaily" }]`.
The trigger HOLDS each one: the platform makes the project's source (capability pack `sources` — `GET /v1/capability-packs/sources`) for a channel the
first time anything holds it, and nobody writes a source by hand. The trigger hears the events of
what it watches; the match is structural — the dispatcher compares the event's source with the
trigger's holds — so you never write "channel is @x" as a filter clause. `watch` may be edited; a
channel the trigger no longer states is let go, and stops being read once nothing else holds it.
A disabled trigger, or one the platform paused, keeps its hold.

A trigger on a provider's event with **no** `watch` hears every source of that provider the
project watches — whoever holds it, a trigger or a record a flow's `source.watch` step made. A
trigger on your own flows' events watches nothing and listens to every event of its type.

Every recorded event says who wrote it: `source` on the log is `run` for a flow's own emission,
or the provider (`telegram`, `webhook`, `email`, `postgres`, `service`) for a source's — `service`
for any connected service's event, whichever service it is; the trigger's category names the service.

## The two reserved inputs

The bound flow declares its inputs as any flow does. Two of them the trigger fills itself, so
they may not appear in `inputs` — the write refuses either by name with a 422:

- **`event`** — the envelope, exactly as the log holds it: the category and event keys, the
  scope and subject, the time, the payload the emitting flow supplied (under `data`), the
  schema version, the causation id, and the rest of the CloudEvents-shaped fields.
- **`trigger`** — `{ triggerId, key, triggerRunId, replay }`. `replay` is `true` on a replayed
  decision and `false` on a live one, which is the one branch a flow usually wants.

Declare both inputs on the flow with the builtin `object` type — the envelope is the platform's, not
a type of your project, and the save does not check what you typed them as. Read the payload in
any step as `event.data.<field>`.

Every other required input the flow declares must be in `inputs`, bound by name and fixed in
advance — a trigger, like a schedule, has no caller to fill gaps. Coverage is checked at save: a
missing input is a 422 naming it, and so is a **blank** one — an empty string, `null` or an empty
list — under its own code, `FLOW_INPUT_BLANK`. Both carry one issue per input whose `field` is its
place in the body (`inputs.<name>`), so a form can mark the box. A value the input's type refuses is
refused too, as `TRIGGER_INPUT_MISTYPED`, one issue per input; the reserved `event` and `trigger`
inputs are filled per event and never judged.

Shaping belongs in the flow. There is no template language on the trigger; the bound flow's first
steps are where the payload under `event` becomes whatever the rest of the flow wants,
which keeps that shaping previewable and testable with the flow's own eval suite.

## The filter

A `filter` is a condition in the trigger's own grammar, `{ op, slot, path?, value? }`, evaluated over
**two slots**: `event` (the envelope's own fields) and `data` (its payload). A payload field is addressed as
`{ "op": "slotEquals", "slot": "data", "path": "source", "value": "telegram" }`; an envelope
field as `{ "slot": "event", "path": "category", … }`. The combinators are `{ "op": "and", "all": [...] }`,
`{ "op": "or", "any": [...] }` and `{ "op": "not", "inner": … }`. `slotContains` matches text anywhere
in the field, ignoring case, as a flow's `contains` and a record query's do; `slotContainsExactCase`
is the case-sensitive check.

A `path` walks the slot: `author.profile.id` descends into objects
(a key that itself contains a dot still matches, longest key first) and `items[0].kind` reads one
item of a list. ⚠️ A path that reads nothing reads as absent — `slotEquals` on it is false, with
no error — so a misspelled one records every event as `filtered` rather than failing.

A filter may nest at most **16** levels — each `not`, all-of and any-of is one level, and a lone
leaf is none. A deeper one is refused at the write with a 422 on `filter` that says how deep it is
and what the bound is; flatten it (an all-of inside an all-of is one all-of).

An event the filter rejects is recorded as **`filtered`** in the runs with the reason, never
silently dropped; a filter that fails to evaluate is recorded the same way with the evaluator's
message. A filter cannot stall the other triggers on the same event.

⚠️ **A stored filter the platform can no longer read matches nothing.** Every event is recorded
as `filtered` ("filter is not a valid condition"), the sample offers none, and the read returns
the filter as stored — never `null`, which would mean "react to every event". Write a valid one
to bring the trigger back. A project-document apply that leaves the filter unchanged does not
re-judge it, so the rest of the trigger can still be edited.

## What the platform refuses

- **A selector that could never fire** — an event type that does not exist in this project, is
  not `active`, is `run`-scoped, or is not durable — is refused at the write, naming the one thing
  to change. Switching `enabled` on re-asks the same question, so a trigger whose type was retired
  in the meantime is refused rather than enabled and quietly ignored.
- **Every required input the two reserved inputs do not cover must have a value** — present,
  and not blank (`""`, `null` or `[]`; 422 `FLOW_INPUT_BLANK`, one issue per input).
- **A filter nested deeper than 16 levels**, or one that is not a condition at all, is a 422 on
  `filter`.
- **A `watch` its provider refuses** — a provider not available yet, or settings its schema
  rejects (422 naming the field), or one past the project's watch cap (409 `SOURCE_WATCH_CAP`).
- **Every PATCH — switching `enabled` included — requires the version you last read.**
- **A replay of an event this trigger never decided** is a 422. The decision row is what you are
  re-running; there is no backfill through the back door. A replay is also refused while the
  trigger is **disabled** (disable means stop, and a replay is a fire) or **paused** (resume it
  first), when the event no longer
  matches the trigger's **current selector**, and when that selector no longer resolves to an
  active, durable, non-run type — the same question switching `enabled` on asks.
- **Deleting a flow a trigger binds** is refused, counting the triggers it would strand, by the
  same guard that protects a flow a schedule binds.

### Ask before you write: `validateOnly`

Send `validateOnly: true` on the create or the patch and the platform answers a **verdict** at 200
instead of writing: whether the write would be taken (`ok`), what it found (`diagnostics`) and
whether every rule ran (`complete`). Read `severity`, never `code`: `error` will not save,
`warning` blocks nothing, and `info` notes something the platform left alone.

⭐ **Every refusal above is decided before anything is written**, a key already taken included, so
you can hear all of them without making the write.

⚠️ **A stale `version` is NOT reported here.** The optimistic lock is about when the write lands,
not about whether your draft is coherent — the save answers 409 for it and the verdict says nothing,
because `ok` answers only the second question.

⚠️ **There is no `derived`.** A trigger's stored row is the body you sent — the platform resolves
nothing, binds no stage and mints no key of its own — so there is nothing to report back that you
did not already have.

A delete asks the same way: `DELETE /v1/triggers/{id}?validateOnly=true` answers whether it would go
through, writing nothing. Nothing refuses a trigger's delete, so the verdict is `ok` for any trigger
the id addresses. The flag is the delete's only query parameter; anything else in the query is
refused.

## What the platform guarantees

- **Exactly one decision per event per trigger.** The decision row is inserted before the fire, under
  a unique key on the trigger, the event and the attempt number, so a redelivered dispatch cannot
  fire twice.
- **Nothing is lost between the emit and the run.** The row is written before the bus publish; the
  dispatch job retries three times with backoff, and if it is lost or exhausted a per-minute sweep
  re-enqueues every event still undispatched. An event is stamped dispatched only once every
  matching trigger has its decision row — a trigger that could not be decided keeps the event
  undispatched for the next pass rather than losing it.
- **One trigger's refusal does not touch another's.** Fan-out is per trigger, each decided and
  fired independently; a payer refusal on the project blocks them all with the reason on each row.
- **A chain stops.** An event emitted by a run a trigger started carries a depth; past the
  platform's cap (eight links) every trigger on it is recorded as `blocked`, so a flow that emits
  its own trigger type does not loop.
- **No retries of a refused fire.** A fire refused after its claim — a suspended payer, a transient
  fault, a retired event type, a bound flow that is gone — is recorded as `blocked` with the reason,
  and the trigger's `lastError` says the same. Replay it by hand when the cause is gone.
- **`skip` judges "still running" generously.** A fire whose invocation link is not yet written —
  the window between the claim and the accept — counts as in flight for five minutes, and any
  recent fire still `pending` or `processing` holds the next event back, not only the newest.
- ⚠️ **So `skip` drops the second of a burst.** Two events recorded 60 ms apart — two tickets
  arriving together, or one run that emits twice — fire the first and record the second as
  `skipped` ("previous run still in flight"); nothing runs for it unless you replay it. `skip` is
  right when a run works over current STATE and one run covers every event (re-sync, re-index).
  Choose `allow` when every event must be acted on — a notification, a per-record write — and make
  the flow safe to run concurrently.
- **The payload cap applies to every emit**, not only to what the log stores: an `event.emit`
  whose payload exceeds 256 KiB fails the step, whatever the type's scope or durability.

## Reading what happened

`GET /v1/triggers/{id}/runs` is the debugging surface. Each row carries the `eventId`, the
`attempt` (0 live, higher on replays), the `outcome`, a plain-words `reason` for anything that did
not fire, and — for a fire — the invocation with its live `status` and, once it has failed, a
`failure`: the run's closing record, with its `class` (`logic`, `vendor`, `platform-fault`,
`platform-account`, …), its `owner` (who has to act), whether it is `retryable`, the `attempt` that
closed it, the step that failed (its key in `stepKey`, `phase` — `account-not-connected` when the step's service needs an account nobody connected — and a `code`) when one did — otherwise the
`cause` that closed it (a stop from outside also names the steps that were running, `runningSteps`; no cause names a table out of step with its flow, since a table's processed fields are its flow's outputs as the flow is now) and, for changes refused
when they were saved, the `refusedWrite` (a save that ran past its time budget reads `timed-out` with its
`budgetMs`: the platform's fault, and the run is not started again) — and a `reason` when it is one a caller may read (the rule a function named, such as
`RECORD_READ_HAS_MORE`, or a mail refusal,
`recipient-not-an-address` among them — the mail step was given a recipient that is no email address —
`more-than-one-recipient` — it was given a list of recipients — `recipient-is-a-test-user` — it was given a test
user's address —
`project-mail-cap-reached`, `project-push-cap-reached`), and a `limitKey` when a limit refused it. A run the project's pause
stopped closes with the cause `project-paused`, class `cancelled`; an event that came during the pause has the outcome
`skipped`, and can be replayed once the project is continued. `authoredRefusal: true` says the flow refused on purpose. Schedules (capability pack `schedules` — `GET /v1/capability-packs/schedules`) lists the classes. While the platform is
about to start a run again after one of its own failures, the invocation is `pending` and carries
`waiting` — a `reason`, the `attempt` number and `notBefore` — instead; schedules (capability pack `schedules` — `GET /v1/capability-packs/schedules`) says what that
means. `replayOf` points a replayed row at the decision it re-ran.
A step whose function no vendor was tried for fails with reason `FUNCTION_UNAVAILABLE`, naming
each vendor and why; nothing was charged.

The log itself, `GET /v1/project-events`, is where you find an `eventId` to replay. Its `source`
column says who wrote the row: `run` for a flow's own emission, or the provider for a source's —
`telegram`, `webhook` or `email` today; `sourceId=` narrows it to one source. Both tables are
kept for **30 days**, and both are cursor-paged: walk `after=<nextCursor>` until it is `null`.
Each logged `event` names its project `project`, the node id every `?project=` takes; the flow's
`event` input carries the same envelope with the same node id under the name `projectId`.

## Being told when a run fails: a trigger on a platform event

Every project has the event category `platform`, with twenty types the platform records itself.
You cannot add to it, change it or emit into it; `GET /v1/event-types` lists them, and a project
document neither creates nor prunes them. **A failure trigger is an ordinary trigger on one of
them, bound to an ordinary flow** — one that posts to your chat, opens a ticket, writes a record.

| Event                   | Recorded when                                                                    | `data` is                            |
| ----------------------- | -------------------------------------------------------------------------------- | ------------------------------------ |
| `run.failed`            | An unattended run failed for good — the first of an episode for its subject      | `kipory.PlatformRunFailed`           |
| `run.failures`          | More runs of that subject failed: one summary per window                         | `kipory.PlatformRunFailures`         |
| `run.partial`           | Runs of a subject finished having tolerated a failure: one summary per window    | `kipory.PlatformRunPartial`          |
| `health.failing`        | A subject's runs began failing for a reason that is its own                      | `kipory.PlatformHealthChange`        |
| `health.recovered`      | A failing subject ran clean again                                                | `kipory.PlatformHealthChange`        |
| `health.quiet`          | A schedule that should have run has not                                          | `kipory.PlatformHealthChange`        |
| `health.pause-warned`   | A failing schedule or trigger will be paused in 24 hours                         | `kipory.PlatformHealthChange`        |
| `health.paused`         | It was paused                                                                    | `kipory.PlatformHealthChange`        |
| `mail.failed`           | A message a run sent was refused, failed for good, or was returned               | `kipory.PlatformMailFailed`          |
| `price.changed`         | A model the project follows moved, or a price it paid this week changed          | `kipory.PlatformPriceChanged`        |
| `member.left`           | A person's seat in the project ended: they left, were removed, or were erased    | `kipory.PlatformMemberLeft`          |
| `flow-health.failing`   | A flow got an error, or a step certain to fail — an edit, or a new build's rules | `kipory.PlatformFlowHealthChange`    |
| `flow-health.recovered` | That flow has no error and no step certain to fail again                         | `kipory.PlatformFlowHealthChange`    |
| `vendor.unavailable`    | A service the platform provides stopped serving                                  | `kipory.PlatformVendorServingChange` |
| `vendor.available`      | That service serves again                                                        | `kipory.PlatformVendorServingChange` |
| `vendor.changed`        | The vendor behind a function this project uses changed                           | `kipory.PlatformVendorChanged`       |
| `notice.published`      | Kipory announced a breaking change that reaches this project                     | `kipory.PlatformNoticePublished`     |
| `data.purged`           | Kipory deleted what it kept from a data provider that served this project        | `kipory.PlatformDataPurged`          |
| `events.gap`            | A connected service's events may have been missed and could not be read back     | `kipory.PlatformEventsGap`           |
| `record.filed`          | A table that files its own records has filed one, and its terms changed          | `kipory.PlatformRecordFiled`         |
| `vocabulary.name-waits` | A record asked for a name no term has, and it waits for a person                 | `kipory.PlatformNameWaits`           |
| `vocabulary.changed`    | A vocabulary's terms changed: by a person, a document, or its own check          | `kipory.PlatformVocabularyChanged`   |
| `service.switched`      | The project switched a service off or back on: what it paused or resumed         | `kipory.PlatformServiceSwitched`     |

An unattended run is a schedule's occurrence, a trigger's fire, an asynchronous endpoint call, or
a record's processing. Its **subject** is what it ran for — `{ kind, key }` with `kind` one of
`schedule`, `trigger`, `endpoint`, `table`.

**What `run.failed` carries.** The run (`id`, `kind`, `flowKey`, when it started and closed,
`attempts`), the `subject`, `closing.failure` — its `class`, its `owner`, the step and function
that failed, a `code` (with the flow's key in `flowKey` when it is `FLOW_NOT_AUTHORED`, a flow with no
steps yet), and the sentence the platform writes for that code — the subject's `health`,
and `depth`. Ids, keys, codes and counts only: never the run's inputs, a step's value, or what a
vendor answered. Read those from the run itself with the caller's key.

**Not every failure is an event of its own.** The first final failure of a subject is told at
once and opens an episode. Later ones are folded into `run.failures` summaries: the first a
minute later, then at doubling intervals up to an hour. A summary carries the `count`, a count per
class, the commonest code, the first and last run ids, and `failedRunsPath` — the address of the
runs themselves, already filtered to exactly the ones the summary counted: by when each failure was
reported, leaving out runs a platform event started. Five thousand records failing in ten minutes
are five events, not five thousand runs of the flow that hears them.

**What `mail.failed` carries.** One event per message, the first time it rests on `refused` (the
platform will not send it), `failed` (every try failed, or it never reached the delivery queue) or
`bounced` (the recipient's server returned it; only on a deployment that reads its returned mail): `messageId` — the id the `email.send` step
answered — the `runId` and the `stepKey` that sent it, the `recipient`, the `status`, a `reason`, the
`fault` (`platform`, `sender` or `recipient`: whose failure it is), the sentence the platform writes
for the reason, the relay's `replyCode` or the returned notice's `bounceStatus` when there is one,
`at`, and `messagePath` — the address of the message's record. The recipient's address is the one
part of a message an event holds: never the subject, the body or the reply-to. A try that will be
repeated and a message the relay accepted record nothing; read those from
`GET /v1/mail-messages?project=<nodeId>`. It is about a message, not a subject: it moves no health,
changes nothing about the run that sent the message, and a message sent by a flow that a platform
event started records no event when it fails — read that one from its record.

**What `price.changed` carries.** One event per change that reaches the project's bill: a task
binding above the project moved to another model (`cause: "model-moved"`, with `tasks`,
`modelBefore`, `modelAfter`), a price of work the project paid for in the seven days before the
change changed (`cause: "price-changed"`; with `providerBefore`, `providerAfter` and the model as
`modelAfter` when Kipory now gets that model from another provider), or a price change it was told of was withdrawn before it
started (`cause: "price-change-withdrawn"`, the figures it was given turned round — so a
"before" can be `null` there, where the change it undoes left work with no price). `lines` lists
each kind of work — `provider`, `operation`, `modelId` on a model's line, the `unit` (`token`,
`millisecond`, `minute`, `call`, `item`, `byte-hour`, or `unit` for work the price list does not
name) — with `creditsPerUnitBefore` and `creditsPerUnitAfter`, the `unitsPerDay` the project used,
and the day's credits before and after: what that use was priced at, before each charge was
rounded, and the same use at the new price. `creditsPerDayBefore`, `creditsPerDayAfter` and
`creditsPerDayDifference` add them up over `basisDays` (7); `message` says it in a sentence, and
`pricesPath` is the project's model price list. A project with its own binding for every moved
task is not moved and not told; one that did not use the old model or price that week is not told
either. A model move counts all of the project's use of the old model — also what a task bound on
the project or a step naming the model sends, which does not move — and prices it at the same
token counts: another model may count the same text in more tokens, or reason more, so read the
next days' spend before trusting the figure. To keep a model,
bind the task on the project (`PUT /v1/nodes/{nodeId}/task-models/{task}`). The project's alert
list shows the same change as "Prices changed".

**What `member.left` carries.** One event per seat that ended in the project: the `userId` — the
id `userInfo.userId` and a record's owner give — the `reason` (`left` on their own, `removed` by
someone else, `account-deleted`: they deleted their account — everywhere, or, when it lives on in
other places, as far as this project reaches — and every record they owned here goes with it), `at`, and a `message`. Never their name or address: by the time a flow reads it the
account may be gone. It arrives within about a minute of the seat ending. Use it to clean up what
your shared records keep about the person — a copy, a count, a mention — which no erasure reaches.
A seat at an organization above the project is an operator's and is not told.

**What `flow-health.failing` carries.** A flow's health — what `GET /v1/flows/{id}/health` reports —
has errors, or a step certain to fail when it runs (a warning with `fails`: a secret not stored, an
event not declared), where it had neither. Its runs may still be succeeding: health judges the
configuration, not a run, and an error a flow already has refuses no save until a write rewrites
the step it is on.
The platform measures a project's flows after a change to its configuration (usually within a
minute), after a new build starts serving (over the following minutes, projects whose
configuration moved first), and at least hourly, and tells each flow once when it gets an error or
a fail and once (`flow-health.recovered`) when it has neither — not again while it stays failing.
The first measure of a project tells every flow failing then, however long it has been. `data`
carries the `flow` (`id`, `key`), the `errors` and `warnings` counts with `fails` (the warnings
certain to fail at run), the distinct error and fail `codes`, `firstErrors` and `firstFails` (at
most ten each: `code`, the `stepKey` it is on, and the platform's sentence), and
`cause` — what moved the project, not this one flow: `first-check` on its first measure, `build`
when a new build is serving (its rules judged every flow afresh, edited or not), `change` when the
project's configuration moved (any edit — this flow, one it calls, a table it reads), `other` for
what moves health with neither, such as a secret or a sending address. Then the `build` and
`previousBuild` that measured it, `measuredAt`, and `healthPath`. A `recovered` event also carries
`clearedCodes`: the error codes it had when last measured failing. Which codes a build added,
raised or reworded is on `GET /v1/platform-status` (`rules`).

**What `vendor.unavailable` carries.** One of the platform's own accounts at a vendor — the one a
project without its own key for that vendor fetches through — stopped serving: it refuses calls
(out of credit, at its spend cap, key refused), or, for any AI provider, the provider is failing its
calls on its own side (`degraded` on `GET /v1/platform-status`). The platform tells
each project whose flows hold a step that can run only on that account, once when it stops and
once (`vendor.available`) when it serves again — not again in between. For the account of an AI
provider a project reaches through its models (OpenAI, Anthropic, Google, xAI, OpenRouter, Nebius) it also
tells each project with an AI call to that provider in the last 7 days — model steps, record
embeddings and searches by meaning; such an event's `functions` is empty and its message names those
calls. Cohere and TypeSafe are reached only through `text.rerank` and `text.decide`, so their steps
alone decide who is told. A refusal that only says "quota" — the account's credit, or one model's
quota, is spent, and the provider does not say which — reaches the platform's staff, not projects.
The message says whether the platform's account cannot serve or the provider itself is failing its
calls; it says a project that stored its own key is not affected only when the account refuses. The platform checks every
minute, and an outage ends when its alert closes (an empty balance read again with credit on it, or a
failing provider's calls answered again for 10 minutes), or, for one
known only from refused calls, after at least an hour with none; `available` goes
to each project told `unavailable` of that outage. A project that starts using the account during
an outage hears neither. A step that chooses another vendor, or falls back to one, or is
disabled, does not count.
`data` carries the `vendor` (the account's provider id, as `GET /v1/platform-status` names it,
such as `apify`), its `vendorName` (`Apify`), `functions` (the function keys this
project's flows use on that account, such as `["x.posts"]`), `since` (when the outage began: its alert's
start, or the check that first saw the account unable to serve), `at` (on `available`, the check
that found the outage over; on `unavailable`, the same as `since`), a `message` the platform writes, and `test` (true on a test event). A project
that stored its own key for that vendor is told too. No mail is sent.

**What `vendor.changed` carries.** Kipory changed which vendor serves a function this project uses,
what a result of it costs, or who processes the data it sends — a reorder, an offer switched off or
on, a version promoted or taken back. The project hears it once per change, and only when the change
moved its own enabled steps: a step that names a vendor still serving it hears nothing. `data` carries the `functionKey`, `vendorBefore` and
`vendorAfter` (null for none), `creditsPerResultBefore` and `creditsPerResultAfter` (null when
unpriced or unserved), `dataProcessingChanged`, and `test` (true on a test event). No mail is sent.

**Nothing is recorded** for an attempt the platform is about to start again, for a run a person
cancelled, for a preview, or for a synchronous call — whose caller already has the answer.

**A failure trigger's flow cannot be handed its own failure.** A run started by a platform event carries that
fact on to everything it starts — a flow it triggers, a record it queues — and none of those runs
causes a platform event when it fails. A broken failure flow fails once per event, and stops there.
Its failures still count: it reads `failing`, and `GET /v1/projects/{nodeId}/alerts` marks it
`failureTrigger: true`. They are never told — no `health.failing` or `health.recovered` comes of
them — and never bring a schedule or trigger closer to a pause.

A trigger on a platform event runs for every event, as `overlapPolicy: "allow"` is its default
(skipping a `run.failed` because its flow was still busy would lose the report). It is never paused by the platform, and
runs in a slot of its own, so a project whose runs fill its concurrency cap can still be told.

### Prove the failure trigger before something fails

`POST /v1/platform-events/test` with `{ project, type, subject?: { kind, key } }` records one
event of that type for a subject the project has. Its `data` is an example with `test: true`;
every enabled trigger on the type fires as on a real one, and the flows they start are ordinary,
charged runs. Recording it costs nothing, moves no health and lists no failed run. The answer
says how many triggers listen — zero means nothing ran. The `subject` is what the type is about:
a schedule, trigger, table or endpoint for `run.*` and `health.*`; one of the project's flows,
`{ "kind": "flow", "key": "<flow key>" }`, for `flow-health.*`, whose data's `flow` and `healthPath`
then name that flow; and none for `mail.failed`, `price.changed`, `member.left` and `vendor.*` —
leave it out, since one stated is refused.

### Asking instead of being told

- `GET /v1/failed-runs?project=<nodeId>` — the runs whose latest close is `failed` or `partial`,
  newest first, filterable by subject (`subjectKind` with `subjectKey`), by `flowId`, by failure `class` and
  `code`, by whose failure it was (`owner`), by `verdict`, and by when the run closed (`from` up to `to`, which is
  exclusive). Cursor-paged on `after`. Each row names its `flowId` and `filed` class and code, and its `closing`
  carries the `failure` of a failed run and, for a `partial` one, `absorbed` — how many failures it carried on past.
  `message` is what the failed step said, in one line; null when the failure is not the flow's own.
  An endpoint call whose caller waited for the answer is listed when it failed, but raises no event and moves no
  health: its caller was told.
- `GET /v1/failed-runs/summary?project=<nodeId>&from=<instant>` — the same runs grouped by flow, class and code,
  the commonest first: each group's runs, first and latest close, whose failure it is, its latest run and what that
  run's failed step said (`example`: its `flowId` and `stepKey`, and the first line of its message). At most 50 groups; `more` says the window holds others. Takes the list's narrowings.
- `GET /v1/projects/{nodeId}/alerts` — every schedule, trigger, table or endpoint that is
  failing, quiet, about to be paused or paused, read live.
- A plan (`POST /v1/projects/{nodeId}/document/plan`) of a project that runs schedules or
  triggers and has no enabled trigger on `platform/run.failed` says so, as
  `DOCUMENT_NO_FAILURE_LISTENER`. It is information and blocks nothing.

### A trigger's own health, and being paused

A trigger read carries `health`, `pausedAt`, `pauseReason` and `failurePolicy`, exactly as a
schedule's does — schedules (capability pack `schedules` — `GET /v1/capability-packs/schedules`) has the states and the pause rule; for a trigger the
time is 48 hours, since it has no interval. While a trigger is paused no event is decided for it
and nothing is recorded for those events; they are not replayed when it resumes.
`POST /v1/triggers/{id}/resume` resumes it.

With `expand=lastRun` a trigger also carries `lastRunStatus`: `running`, `succeeded`, `partial`,
`failed`, `skipped`, `blocked` or `filtered` for the newest event that reached it, `null` when
none has. It is left out when that run is older than the run history the project keeps. `partial` is a run that finished having carried on past a failure it was set to
tolerate; like a schedule's, it reads `succeeded` once the run has left the project's list of
failed and partial runs.

## Testing a flow against a real event

`GET /v1/triggers/{id}/sample` returns the newest logged event the trigger's selector and filter
would accept, in the log's shape — or `null`, said plainly, when none of the newest 500 events of
the type qualifies. Hand it to `POST /v1/flows/{id}/preview` as the `event` input, with a
hand-written `trigger` object. The log's shape names the project's node id `project`, where a
fire's `event` input names the same node id `projectId`; `source` and a project-scoped `subject`
carry it in both. A flow that reads `event.projectId` finds it absent in a preview fed the sample,
so give it the node id by hand if the flow reads it.
