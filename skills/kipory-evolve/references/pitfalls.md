# What will bite you when changing a live project

Read this before a change to a project that already holds records or serves callers.

## What will bite you

- **Working around a problem in silence.** When something on Kipory stops you — an unexpected error, a doc that said something untrue, a capability you need that is missing — file a report: `kipory-connect`, "When something stops you".
- **Ask the PATCH's dry run about the edit, not the stored table.** `expand=contract` answers for
  what is stored; an agent holding an edited-but-unsaved type must send it — the drafted
  `definition`, or the proposed `dataTypeId`/`flowId`, with `validateOnly: true` — or it derives
  declarations against a field vocabulary it is about to replace. Send the `uses` the save would
  send too: the dry run re-derives them against the proposed contract.
- **A flow nobody edited can start failing health after a roll.** A new build can add a rule or
  tighten one, and its health then reads errors though its runs keep succeeding; a write that
  rewrites the step an error is on — a save of it, or a document that changes it — is refused for
  it. When `sha` on `GET /health` changes,
  read `GET /v1/flows?project=<nodeId>&expand=health` and fix every error; `GET /v1/platform-status`
  names the codes the build added or tightened (`rules`). A roll can also change what a route or a
  read answers without failing any flow: read `GET /v1/notices?project=<nodeId>` too (or re-run
  `kipory-connect`'s sync script, which prints them). A notice reaches only the projects its report
  names, and says which of your fields or routes the change touches. To be told rather than ask, put a trigger on
  `platform/flow-health.failing` (`kipory-operate`'s triggers pack). And a stated element is whole: a field left out of a step, a flow or any
  row you state goes back to its default (the plan warns `FIELD_RESET_TO_DEFAULT` on each), so a step's
  `timeoutMs`, `tries`, `modelId` and the rest, left out, are reset. A flow's `steps` are stated whole
  too: a step left out of the list is removed.
- **A refused delete is the good outcome.** The dangerous ones are the changes that succeed and
  quietly invalidate something — a join declaration, a cached digest, an endpoint whose flow no
  longer returns what it promised.
- **A stale token is refused, not merged.** Re-read and re-apply rather than retrying the same body.
- **`structureVersion` moves on every one of these**, so every client caching against it must
  re-read. If you built something that caches configuration, this is the signal it was waiting for.
- **A change to what an endpoint takes or answers is an API change to the product's callers.**
  Every write that reaches an endpoint or a flow-backed table — a flow's inputs or outputs, a type
  they name, the endpoint's or the table's own save — is checked before and after. Read
  `contractChanges` in the dry run (`validateOnly: true`, or the plan) before you send it: a row
  marked `breaking` is refused, writing nothing, until it is accepted. Label edits are no change,
  and a safe change (an optional field added) saves unasked. Changing which values a `return` step
  gives, with the same outputs, is no change either.
- **An editor key cannot accept a break.** A breaking write by anyone below an admin of the project
  answers `403 CONTRACT_BREAK_FORBIDDEN` whatever `acceptBreaks` names (a name that is no
  endpoint or table is a `422` first, in a document's apply too), and `details.requiredRole` names the role. Do not retry or look for a way round: ask the user for an admin to make it, or make the
  change in a way that breaks nothing.
- **Accept a break by name, never by habit.** An admin resends the same write with
  `acceptBreaks: { endpoints: [...], tables: [...] }` naming each endpoint or table broken on
  purpose, by key; without it a row's own route answers `409 CONTRACT_BREAK_NOT_ACCEPTED`, and
  its `details.fixes` names them for you. A document states it once at its top level; without it
  the plan answers that as a finding, and the apply answers `422 VALIDATION_FAILED`
  (`details.reason: DOCUMENT_APPLY_FAILED`) with the finding in `details.plan.diagnostics`. Every caller of an accepted endpoint meets the change at
  once (`kipory-expose`). A name that is no row is `422`; one the write does not break comes back
  in `acceptBreaksNotNeeded`.
- **A written page of the project's `ui` section is a caller too.** Any write that answers
  `contractChanges`, an endpoint's DELETE among them, lists a page it would break as a row of kind
  `page`, accepted by `acceptBreaks.pages` (an endpoint's DELETE takes `acceptBreaks` in an
  optional body), and on a project that writes pages its answer lists `brokenPages`. A flow input
  rename does not rewrite what a page passes, so a page passing the old name needs fixing or
  naming. One `acceptBreaks` names every break of every kind at once. A change that breaks
  the section itself (`ui.data`, `home`, a menu item) cannot be accepted: edit that part of `ui` in
  the same document (`kipory-ui`).
- **A hosted app is a caller Kipory cannot check.** A web app published with `kipory site`
  (`kipory-site`) is files to Kipory: no `contractChanges` row names it, and an accepted break stops it
  without a warning. Add the new field beside the old one, publish the app that reads it, then remove
  the old one. Going back to an earlier version of the app does not take the endpoint back.
- **Restating `inputs` under a new name is a removal and an addition, not a rename.** Every reader
  of the old name is then refused (`STEP_READS_UNKNOWN`, `ENDPOINT_INPUT_UNSATISFIED`) until you
  restate each yourself. `renameInputs` / `renameOutputs` on the same PATCH move them for you
  (`references/change-order.md`).
- **Never send `validateOnly` to a delete whose route reference does not list it.** Such a delete
  has no rehearsal: the flag — query or body — answers `422`, and a deployment older than these
  files may ignore it and delete. A delete route either names its rehearsal or has none.
- **A flow PATCH carries the flow's `version`.** `PATCH /v1/flows/{id}` without it is a `422`, and
  a stale one a `409 VERSION_CONFLICT` — a checkpoint restore and a document apply move it too (a
  restore names the flow's new `version` in its `touched`), so re-read the flow after either. A signature PATCH may state one side alone; the other is kept.
- **A `502` from a sync endpoint wrote nothing; a `200` with an empty output did.** A failed run
  discards every write the run staged, so a retry on a 5xx does not write twice (it is charged
  again). A `200` applied its writes even when its output came back empty, and a client that
  retries it writes twice unless the write is idempotent — give the table a natural key, or send an
  `Idempotency-Key` (`kipory-expose`'s `references/consumer.md` says what it guarantees).
- **An `record.create` pointed at the wrong table is caught only when a declared field misfits.**
  Switching its `table` saves. Health and a document plan warn `RECORD_CREATE_DATA_MISMATCH`,
  and the run fails the step naming each field — the check `POST /v1/records` makes — when the
  value it writes lacks a field the table requires or carries one under a different type. Fields the
  table's type does not declare are not a misfit unless the type sets
  `"additionalProperties": false`: the warning stays silent, the step does not fail, and the run
  writes a record in the wrong table. Close the type if that matters, and preview with
  `apply: false` after such an edit, reading the table it reports.
- **A schedule PATCH's dry run does not check `version`.** `validateOnly: true` answers `ok: true`
  on a stale one, and the same body sent for real answers `409 VERSION_CONFLICT`. Re-read the
  schedule's `version` after a document apply or any other write that touched it.
- **Eval suites pin the old behaviour.** After a deliberate change their contracts will break, and
  that failure is correct. Re-baseline them on purpose (`kipory-prove`) rather than deleting the ones
  that went red — a suite deleted because it was inconvenient is the one that would have caught the
  next change.
- **A project's retire is rehearsable and undoable; a purge is final.** Ask
  `DELETE /v1/projects/{nodeId}?validateOnly=true` first; the real call carries `{ confirmSlug }`,
  the project's slug. A retire holds every key granted at the project: they answer `401` from that
  moment, so a key granted at the project cannot undo its own retire. A person, or a key granted at
  the organisation, restores it until `purgeAfter` with `POST /v1/projects/{nodeId}/restore` — its
  keys, schedules and sources come back as they were — and
  `POST /v1/projects/{nodeId}/purge { confirmSlug, confirmForce }` destroys it before then. All
  three are ADMIN. There is no checkpoint for a project.
- **Moving a project's address moves every client.** `PUT /v1/projects/{nodeId}/address { subdomain }`
  (ADMIN) changes `baseUrl` and every endpoint's `invokeUrl`. The old address does not redirect: it
  stops answering within a few minutes, and for those minutes nobody else can claim it. Ask `GET /v1/projects/address-availability?candidate=&project=` first. The slug never
  changes.
- **What was applied is a read, not a way back.** `GET /v1/projects/{nodeId}/history` lists the applied
  changes to the configuration, newest first, one change per entry, and
  `GET /v1/projects/{nodeId}/history/{structureVersion}` is one change with every row it changed. To
  keep a flow as it is and restore it later, take a checkpoint first.
