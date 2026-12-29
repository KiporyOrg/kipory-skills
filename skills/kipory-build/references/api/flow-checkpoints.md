<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Flow checkpoints

A point-in-time snapshot of one flow's steps, by value, immutable. Reads carry metadata only; to see what a rollback would change, send the restore with `validateOnly: true` (ADMIN, like the restore) — it rehearses the restore and answers `derived.restore`.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/flow-checkpoints`](#get-v1-flow-checkpoints) |  |
| `POST` | [`/v1/flow-checkpoints`](#post-v1-flow-checkpoints) |  |
| `GET` | [`/v1/flow-checkpoints/{id}`](#get-v1-flow-checkpoints-id) |  |
| `PATCH` | [`/v1/flow-checkpoints/{id}`](#patch-v1-flow-checkpoints-id) |  |
| `DELETE` | [`/v1/flow-checkpoints/{id}`](#delete-v1-flow-checkpoints-id) |  |
| `POST` | [`/v1/flow-checkpoints/{id}/restore`](#post-v1-flow-checkpoints-id-restore) |  |

### `GET /v1/flow-checkpoints`

List one flow's checkpoints (`?flowId=`), newest first, automatic ones included — metadata only, never the captured steps. A checkpoint is a saved version of ONE flow's steps and signature that you can restore (`POST /v1/flow-checkpoints/{id}/restore`). It is not the project's history: `GET /v1/projects/{nodeId}/history` is the audit of every design write, and the project document (`GET /v1/projects/{nodeId}/document`) is the whole project as authorable configuration.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flowId` | `string` | yes | Id of the flow whose checkpoints to list. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `checkpoints` | `object[]` | yes | The flow's checkpoints, automatic snapshots included, unpaginated. |

Each item of `checkpoints`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Checkpoint id — the address for read, patch, delete, restore. |
| `flowId` | `string` | yes | Id of the flow this checkpoint was taken from. |
| `label` | `string` | yes | The checkpoint's display text. An automatic snapshot's reads `auto: …` followed by why it was taken. |
| `description` | `string \| null` | yes | Your note about why it was taken, or null. |
| `version` | `integer` | yes | The checkpoint's optimistic-lock version. Send it back as `version` on `PATCH /v1/flow-checkpoints/{id}`; a rename or a note change bumps it. |
| `stepCount` | `integer` | yes | How many steps the checkpoint captured, nested ones included. |
| `enabledStepCount` | `integer` | yes | How many of those steps were enabled at capture time. A restore brings back the disabled ones too, still disabled. |
| `isAutoSnapshot` | `boolean` | yes | True when the platform took this automatically before a destructive operation, rather than you taking it deliberately. |
| `createdById` | `string \| null` | yes | Who took it — for the checkpoint a restore takes first, whoever restored. Null when nobody is recorded: a snapshot the platform took before a write to one of its own flows, a token, or a departed account. |
| `createdByEmail` | `string \| null` | yes | Their email as the account holds it now. Null whenever `createdById` is, for an account that has been deleted, and whenever the caller is an API key. |
| `createdByName` | `string \| null` | yes | Their display name as the account holds it now. Null when they never set one (or only spaces), and wherever `createdByEmail` is null. |
| `createdByImage` | `string \| null` | yes | Their avatar URL from the sign-in provider, or null when there is none, and wherever `createdByEmail` is null. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

### `POST /v1/flow-checkpoints`

Save a flow's steps and signature as they are now, under a label — a checkpoint you can restore later (`POST /v1/flow-checkpoints/{id}/restore`). Take one before a risky edit; a restore takes one of its own automatically first. With `validateOnly: true` it answers whether the save would be refused (a blank label), writing nothing. The audit of every design write is `GET /v1/projects/{nodeId}/history`; the whole project as authorable configuration is `GET /v1/projects/{nodeId}/document`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flowId` | `string` | yes | Id of the flow to capture. |
| `label` | `string` | yes | Display text for the checkpoint. Trimmed; blank is refused. |
| `description` | `string \| null` | no | An optional note on why you are taking it. |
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
| `id` | `string` | yes | Checkpoint id — the address for read, patch, delete, restore. |
| `flowId` | `string` | yes | Id of the flow this checkpoint was taken from. |
| `label` | `string` | yes | The checkpoint's display text. An automatic snapshot's reads `auto: …` followed by why it was taken. |
| `description` | `string \| null` | yes | Your note about why it was taken, or null. |
| `version` | `integer` | yes | The checkpoint's optimistic-lock version. Send it back as `version` on `PATCH /v1/flow-checkpoints/{id}`; a rename or a note change bumps it. |
| `stepCount` | `integer` | yes | How many steps the checkpoint captured, nested ones included. |
| `enabledStepCount` | `integer` | yes | How many of those steps were enabled at capture time. A restore brings back the disabled ones too, still disabled. |
| `isAutoSnapshot` | `boolean` | yes | True when the platform took this automatically before a destructive operation, rather than you taking it deliberately. |
| `createdById` | `string \| null` | yes | Who took it — for the checkpoint a restore takes first, whoever restored. Null when nobody is recorded: a snapshot the platform took before a write to one of its own flows, a token, or a departed account. |
| `createdByEmail` | `string \| null` | yes | Their email as the account holds it now. Null whenever `createdById` is, for an account that has been deleted, and whenever the caller is an API key. |
| `createdByName` | `string \| null` | yes | Their display name as the account holds it now. Null when they never set one (or only spaces), and wherever `createdByEmail` is null. |
| `createdByImage` | `string \| null` | yes | Their avatar URL from the sign-in provider, or null when there is none, and wherever `createdByEmail` is null. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

### `GET /v1/flow-checkpoints/{id}`

Read one checkpoint's metadata — its label, note, who took it, how many steps it captured, and its `version` (the lock its PATCH requires). What restoring it would change: `POST /v1/flow-checkpoints/{id}/restore` with `validateOnly: true`. A flow's checkpoints: `GET /v1/flow-checkpoints?flowId=`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The checkpoint's id, as returned when it was created or listed. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Checkpoint id — the address for read, patch, delete, restore. |
| `flowId` | `string` | yes | Id of the flow this checkpoint was taken from. |
| `label` | `string` | yes | The checkpoint's display text. An automatic snapshot's reads `auto: …` followed by why it was taken. |
| `description` | `string \| null` | yes | Your note about why it was taken, or null. |
| `version` | `integer` | yes | The checkpoint's optimistic-lock version. Send it back as `version` on `PATCH /v1/flow-checkpoints/{id}`; a rename or a note change bumps it. |
| `stepCount` | `integer` | yes | How many steps the checkpoint captured, nested ones included. |
| `enabledStepCount` | `integer` | yes | How many of those steps were enabled at capture time. A restore brings back the disabled ones too, still disabled. |
| `isAutoSnapshot` | `boolean` | yes | True when the platform took this automatically before a destructive operation, rather than you taking it deliberately. |
| `createdById` | `string \| null` | yes | Who took it — for the checkpoint a restore takes first, whoever restored. Null when nobody is recorded: a snapshot the platform took before a write to one of its own flows, a token, or a departed account. |
| `createdByEmail` | `string \| null` | yes | Their email as the account holds it now. Null whenever `createdById` is, for an account that has been deleted, and whenever the caller is an API key. |
| `createdByName` | `string \| null` | yes | Their display name as the account holds it now. Null when they never set one (or only spaces), and wherever `createdByEmail` is null. |
| `createdByImage` | `string \| null` | yes | Their avatar URL from the sign-in provider, or null when there is none, and wherever `createdByEmail` is null. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

### `PATCH /v1/flow-checkpoints/{id}`

Rename a checkpoint or change its note; what it captured never changes — to capture the flow as it is now, take a new one with `POST /v1/flow-checkpoints`. Requires the checkpoint's `version`; a stale one is 409 `VERSION_CONFLICT`. With `validateOnly: true` it answers whether the patch would be refused (a blank label), writing nothing.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The checkpoint's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `label` | `string` | no | New display text for the checkpoint. Its captured contents never change. |
| `description` | `string \| null` | no | Change the note, or pass null to clear it. |
| `version` | `integer` | yes | The checkpoint's `version` as you last read it. REQUIRED: the patch is refused with 409 `VERSION_CONFLICT` if the checkpoint changed since, so a concurrent edit is never silently overwritten. |
| `validateOnly` | `boolean` | no | Check this patch against the stored checkpoint and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve, a `version` the row has moved past — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `id`, `flowId`, `label`, `description`, `version`, `stepCount`, `enabledStepCount`, `isAutoSnapshot`, `createdById`, `createdByEmail`, `createdByName`, `createdByImage`, `createdAt`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Checkpoint id — the address for read, patch, delete, restore. |
| `flowId` | `string` | yes | Id of the flow this checkpoint was taken from. |
| `label` | `string` | yes | The checkpoint's display text. An automatic snapshot's reads `auto: …` followed by why it was taken. |
| `description` | `string \| null` | yes | Your note about why it was taken, or null. |
| `version` | `integer` | yes | The checkpoint's optimistic-lock version. Send it back as `version` on `PATCH /v1/flow-checkpoints/{id}`; a rename or a note change bumps it. |
| `stepCount` | `integer` | yes | How many steps the checkpoint captured, nested ones included. |
| `enabledStepCount` | `integer` | yes | How many of those steps were enabled at capture time. A restore brings back the disabled ones too, still disabled. |
| `isAutoSnapshot` | `boolean` | yes | True when the platform took this automatically before a destructive operation, rather than you taking it deliberately. |
| `createdById` | `string \| null` | yes | Who took it — for the checkpoint a restore takes first, whoever restored. Null when nobody is recorded: a snapshot the platform took before a write to one of its own flows, a token, or a departed account. |
| `createdByEmail` | `string \| null` | yes | Their email as the account holds it now. Null whenever `createdById` is, for an account that has been deleted, and whenever the caller is an API key. |
| `createdByName` | `string \| null` | yes | Their display name as the account holds it now. Null when they never set one (or only spaces), and wherever `createdByEmail` is null. |
| `createdByImage` | `string \| null` | yes | Their avatar URL from the sign-in provider, or null when there is none, and wherever `createdByEmail` is null. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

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

### `DELETE /v1/flow-checkpoints/{id}`

Delete one checkpoint, automatic or not. Nothing refers to a checkpoint, so nothing refuses it — and nothing brings it back. With `?validateOnly=true` it answers whether the delete would go through, writing nothing. The flow itself is untouched; deleting the flow (`DELETE /v1/flows/{id}`) removes all of its checkpoints with it.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The checkpoint's id, as returned when it was created or listed. |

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

### `POST /v1/flow-checkpoints/{id}/restore`

Restore a checkpoint: replace its flow's steps and signature with the captured ones, in one transaction. Requires the FLOW's `version` (the checkpoint itself is unchanged); a flow edited since is 409 `VERSION_CONFLICT`. The restore first takes an automatic checkpoint of the flow as it was — `autoCheckpointId` in the reply; restore that to undo. A restore that changes what an endpoint's callers send or read, or what a table's processing gives, answers each change in `contractChanges`; one that breaks them is refused (409) until `acceptBreaks` names each broken endpoint or table. Refused (422) when the restored steps have a blocking error; either way nothing changes. With `validateOnly: true` it rehearses the restore and rolls it back, answering the restore's own verdict plus `derived.restore` — both step lists, references that no longer resolve, and the signature changes. A checkpoint covers ONE flow: what changed across the project is `GET /v1/projects/{nodeId}/history` (a read, it restores nothing), and the whole project is authored through `POST /v1/projects/{nodeId}/document`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The checkpoint's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `integer` | yes | The FLOW's `version` as you last read it (`GET /v1/flows/{id}`) — the flow a restore overwrites; the checkpoint itself is unchanged. REQUIRED: a flow changed since (its steps, label, description or signature — a save, another restore, a document apply) is refused with 409 `VERSION_CONFLICT`. The restore first takes an automatic checkpoint of the flow as it stands (`autoCheckpointId` in the response), and restoring that one undoes it. |
| `acceptBreaks` | `object` | no | Accept that this write breaks the callers of the endpoints, tables and tools, and the written pages, named here, by key. Needed for every row of `contractChanges` that is `breaking`; only an admin of the project may send it for one. A name whose contract this write does not break is answered in `acceptBreaksNotNeeded`, and a name the project does not have is refused. A statement about this write only, never stored. |
| `validateOnly` | `boolean` | no | Check this restore against the flow as it is now and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve, a flow `version` the flow has moved past — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `flowId`, `restoredStepCount`, `autoCheckpointId`, `warnings`, `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flowId` | `string` | yes | Id of the flow whose steps were restored. |
| `restoredStepCount` | `integer` | yes | How many steps the flow now has, nested ones included — the checkpoint's count. |
| `autoCheckpointId` | `string` | yes | A checkpoint taken of the PREVIOUS state, automatically, just before this restore. Restore it to undo what you just did. |
| `warnings` | `object[]` | yes | The warnings the restored steps' save decided. Errors refuse a restore, as they refuse any save of a flow's steps; these did not. |
| `touched` | `object[]` | yes | The flow this restore wrote, with the `version` it holds now. A restore writes the flow's inputs and outputs and then its steps, so the version moves by 2, not 1: replace the version you cached for the flow with this one before its next PATCH. |
| `contractChanges` | `object[]` | yes | Every endpoint and table whose contract this write changes, with each change and its verdict. Empty when the write changes no caller's contract. A breaking row is saved only when an admin of the project names it in `acceptBreaks`, or when it says `uncalled`: nobody but test users has called that endpoint. |
| `acceptBreaksNotNeeded` | `object` | no | Names in `acceptBreaks` that were not needed: their contract does not break. They do not refuse the write; drop them next time. |
| `brokenPages` | `string[]` | no | The written pages of the project's `ui` section that are broken in the state this write leaves: each still uses an endpoint, input or field the project no longer has, and visitors see it as unavailable until a later write makes it whole. A write that newly breaks one is refused until `acceptBreaks.pages` names it. Absent when the project has no written page. |

Each item of `warnings`:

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
| `summary` | `string` | no | What is wrong, in one plain sentence a person reads at once, in the names the step shows (the input, the setting), such as “`since` may be empty: it is worked out from the polling setting `maxItemAgeHours`, and nothing proves that setting is always there.” `message` keeps the exact words. Absent on a finding that has none yet: show `message`. |
| `at` | `string` | yes | Where the finding sits, as a key path from the flow: `steps[perMember].steps[settle].else.steps[notify].with.to`. Steps are named by key, never by position. |
| `fixes` | `object[]` | yes | The ready fixes, best first. Empty exactly when `decision` says what you must decide instead. |
| `decision` | `string \| null` | yes | When no edit clears this finding without changing what you wrote: the step, the field and what you must decide. Null exactly when `fixes` is not empty. |
| `editIndex` | `integer` | no | The 0-based index in `edits` of the edit refused; absent on a whole-list save. |

Each item of `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `resource` | `string` | yes | Which design resource the row belongs to, spelled as the bootstrap read spells its sections — `tables`, `types`, `relations`, … — or, for `terms`, which the bootstrap does not carry, as its route does (`/v1/terms/{id}`). |
| `id` | `string` | yes | The row's id. |
| `version` | `integer` | yes | The row's optimistic-lock version AFTER this write. Replace the version you cached for this row with it; a PATCH sent with the old one is refused with 409. |

Each item of `contractChanges`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"endpoint" \| "table" \| "tool" \| "page"` | yes | Whether `key` names an endpoint, a table, a tool, or a written page of the `ui` section. A `page` row is breaking when the write leaves the page using what the project no longer has: each change names the place in the page (`ui.pages.<key>…`), the `UI_*` code in `keyword` and rule `not-classified`. |
| `key` | `string` | yes | The endpoint's, table's or tool's key, or the page's key. |
| `verdict` | `"safe" \| "breaking"` | yes | `breaking` when any of its changes is breaking, else `safe`. A row whose contract did not change is not listed. |
| `changes` | `object[]` | yes | Each change, ordered by side, then place, then rule, so the plan and the write list them alike. |
| `mustAccept` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` does not name it: the write is refused until it does. |
| `accepted` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` names it. |
| `uncalled` | `true` | no | On an endpoint's breaking row: nobody but the project's test users has called it, so the break reaches no caller and is saved without `acceptBreaks`. Absent once a person, a visitor or an API key called it. |
| `consequences` | `object[]` | no | On a table's row: what the change does to the table's stored records, each with a count. The write carries each one out. A count never refuses the write; one consequence can: a `stream-migration` on a table whose stream is already being migrated is refused with 409 `STREAM_MIGRATING`. Absent on an endpoint's row and when nothing stored is affected. |

Shape 2, with `ok`, `diagnostics`, `complete`, `permissions`, `derived`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this change would be accepted: false when the row would be refused (a finding in `diagnostics` that stops the save), AND when the change would leave an error it introduces around the row (`leavesBehind` with `severity: "error"` and `introduced: true`) — exactly when a project-document plan of the same change answers `ok: false`. An error that was already there (`introduced: false`) is reported and does not make it false: fix it when you choose. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE — a database constraint another write reaches first can still refuse it; read it as a snapshot. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |
| `leavesBehind` | `object[]` | no | What the change would leave BROKEN AROUND this row, found by rehearsing the write and rolling it back — a flow a shape change breaks, a schedule whose stored inputs a narrowed shape now refuses. Each carries `introduced`: `true` if this change causes it, `false` if it was already there. The same findings a project-document plan stating only this row reports, judged by the same gate: an introduced error makes `ok` false. Absent when the dry run did not rehearse — a draft its planner refused, or a stale `version`. |
| `consequences` | `object[]` | no | What this change would do to stored DATA, measured by rehearsing the write and rolling it back — the same list a project-document plan stating only this row reports (records a narrowed shape would leave invalid, links a delete takes along, …). Absent when the dry run did not rehearse. |
| `contractChanges` | `object[]` | yes | Every endpoint and table whose contract this write changes, with each change and its verdict. Empty when the write changes no caller's contract. A breaking row is saved only when an admin of the project names it in `acceptBreaks`, or when it says `uncalled`: nobody but test users has called that endpoint. |
| `acceptBreaksNotNeeded` | `object` | no | Names in `acceptBreaks` that were not needed: their contract does not break. They do not refuse the write; drop them next time. |
| `brokenPages` | `string[]` | no | The written pages of the project's `ui` section that are broken in the state this write leaves: each still uses an endpoint, input or field the project no longer has, and visitors see it as unavailable until a later write makes it whole. A write that newly breaks one is refused until `acceptBreaks.pages` names it. Absent when the project has no written page. |
| `permissions` | `object` | yes | What the caller's role lets the write do. |
| `derived` | `object` | yes | What the restore WOULD do, answered whether or not it is refused — a refused restore still shows what it would have changed. |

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

Each item of `leavesBehind`:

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
| `outlinePath` | `string` | no | Where the step this finding is about sits in the flow's outline, as the change leaves it, such as `each-member › send-note`. Present on a flow finding that names a switched-on step; see `GET /v1/flows/{id}/outline`. |
| `introduced` | `boolean` | no | Present on findings about the STATE a change leaves behind (a flow's health, a schedule's inputs against its flow), judged before and after the change. `true`: this change introduced it. `false`: it was already there, and it does not make `ok` false — fix it when you choose. Absent on a finding about the body itself, which always counts as introduced. |

Each item of `consequences`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `path` | `string` | yes | The document path of the row that causes it. |
| `kind` | `"restamp" \| "reindex" \| "stream-migration" \| "records-invalid" \| "link-restamp" \| "links-deleted" \| "links-removed" \| "reembed" \| "fields-unset" \| "rename" \| "flows-affected" \| "recompute" \| "reference-policy" \| "shape-behind" \| "field-values-hidden" \| "filings-due"` | yes | What happens to DATA when this configuration change lands. `restamp`: stored records are re-stamped with new queryable columns. `reindex`: a vector-index reconcile is queued, which may redo nothing or rewrite payloads only. `stream-migration`: stream events move. `link-restamp`: stored links are re-stamped. `links-deleted`: deleting a relation deletes every stored link of it, retracted ones included. `links-removed`: a dropped or re-pointed producer leaves stored links no declaration stands behind, and the link backfill removes them; `rows` counts the records whose processing (`reprocessOn` on a leave) read those links. Their computed values are recomputed, but their processing is not run again: reprocess one on purpose with `POST /v1/records/{id}/reprocess`. `records-invalid`: stored records that already did not fit their type before this change and still do not fit the changed one; nothing changes them, a write that replaces one must make it fit, and a merge is judged only on the fields it writes. A change that would make a fitting record unfit is refused (`TYPE_UNSAFE_FOR_TABLE`), never listed here. `reembed`: the reconcile re-embeds this table's stored records, which spends credits (billed by embedding tokens), because what its search indexes moved. `fields-unset`: the change adds fields the table's stored records do not hold, so a flow or an API read leaves those fields out of those records until each is written. `rename`: stored rows a rename rewrites in place; ids, vectors and stamps are kept. `flows-affected`: the change moves a type that flows this document does not state read or write, so they read and write the new shape too; the message names each one. `recompute`: Kipory computes the table's computed fields for its stored records, in the background and at no charge. `reference-policy`: the change moves what deleting a record does to the stored records naming it — a stated `onTargetDelete`, or the default it falls back to when the field becomes required, becomes the table's key or the reference becomes `scope: lifecycle`; `rows` counts the records naming such a record directly today, and the message says what the delete did and now does, and the most one record has. Records a `delete` takes in turn by their own rules are not counted. It also appears when a reference stops saying `unresolved: allow`, so a write naming a record that does not exist is refused; `rows` is what the last reference sweep counted as naming no record. `shape-behind`: the change moves a table's processed fields, so its records processed before it hold the older shape until each is processed again; `rows` counts them exactly. They stay readable. Bring them all to the current shape with `POST /v1/record-reprocesses` (`scope: "not-current"`), or one with `POST /v1/records/{id}/reprocess`. `field-values-hidden`: the change removes or retypes a processed field, so a record's stored value for it is no longer answered: every value of a removed field, and of a retyped one each value whose JSON kind (text, number, boolean, list, object) the new type no longer allows. A retype that keeps the kind (a length limit, a set of allowed texts) hides nothing and states no such consequence: those values are answered as stored until the record is processed again. `rows` counts the records holding a value that is hidden; the message names the field. The values stay stored and are answered again if the change is undone before the record is processed again. `filings-due`: stored records the table has not filed in a vocabulary by the settings this change gives it, never or by older ones; `rows` counts them. Nothing files them by itself: `POST /v1/record-filings` does, and `validateOnly: true` says first what it costs. |
| `rows` | `integer` | yes | How many stored rows are affected; on `flows-affected`, how many flows. |
| `lowerBound` | `boolean` | no | `true` when `rows` was counted from a sample that stopped at its cap, so at least this many are affected. Absent when `rows` is exact. |
| `message` | `string` | yes | One line, safe to show a person. |

Each item of `contractChanges`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"endpoint" \| "table" \| "tool" \| "page"` | yes | Whether `key` names an endpoint, a table, a tool, or a written page of the `ui` section. A `page` row is breaking when the write leaves the page using what the project no longer has: each change names the place in the page (`ui.pages.<key>…`), the `UI_*` code in `keyword` and rule `not-classified`. |
| `key` | `string` | yes | The endpoint's, table's or tool's key, or the page's key. |
| `verdict` | `"safe" \| "breaking"` | yes | `breaking` when any of its changes is breaking, else `safe`. A row whose contract did not change is not listed. |
| `changes` | `object[]` | yes | Each change, ordered by side, then place, then rule, so the plan and the write list them alike. |
| `mustAccept` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` does not name it: the write is refused until it does. |
| `accepted` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` names it. |
| `uncalled` | `true` | no | On an endpoint's breaking row: nobody but the project's test users has called it, so the break reaches no caller and is saved without `acceptBreaks`. Absent once a person, a visitor or an API key called it. |
| `consequences` | `object[]` | no | On a table's row: what the change does to the table's stored records, each with a count. The write carries each one out. A count never refuses the write; one consequence can: a `stream-migration` on a table whose stream is already being migrated is refused with 409 `STREAM_MIGRATING`. Absent on an endpoint's row and when nothing stored is affected. |
