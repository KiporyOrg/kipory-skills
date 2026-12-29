<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Vocabularies and terms

A vocabulary is a managed list of values; a term is one value in it. Two write paths reach terms — through the vocabulary, and directly — and `version` is required on every vocabulary patch.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/terms`](#get-v1-terms) |  |
| `PATCH` | [`/v1/terms/{id}`](#patch-v1-terms-id) |  |
| `DELETE` | [`/v1/terms/{id}`](#delete-v1-terms-id) |  |
| `POST` | [`/v1/terms/{id}/merge`](#post-v1-terms-id-merge) |  |
| `GET` | [`/v1/vocabularies`](#get-v1-vocabularies) |  |
| `POST` | [`/v1/vocabularies`](#post-v1-vocabularies) |  |
| `GET` | [`/v1/vocabularies/{id}`](#get-v1-vocabularies-id) |  |
| `PATCH` | [`/v1/vocabularies/{id}`](#patch-v1-vocabularies-id) |  |
| `DELETE` | [`/v1/vocabularies/{id}`](#delete-v1-vocabularies-id) |  |
| `GET` | [`/v1/vocabularies/{id}/changes`](#get-v1-vocabularies-id-changes) |  |
| `POST` | [`/v1/vocabularies/{id}/changes/{changeId}/apply`](#post-v1-vocabularies-id-changes-changeid-apply) |  |
| `POST` | [`/v1/vocabularies/{id}/changes/{changeId}/drop`](#post-v1-vocabularies-id-changes-changeid-drop) |  |
| `POST` | [`/v1/vocabularies/{id}/changes/{changeId}/undo`](#post-v1-vocabularies-id-changes-changeid-undo) |  |
| `POST` | [`/v1/vocabularies/{id}/check`](#post-v1-vocabularies-id-check) |  |
| `GET` | [`/v1/vocabularies/{id}/followers`](#get-v1-vocabularies-id-followers) |  |
| `GET` | [`/v1/vocabularies/{id}/names`](#get-v1-vocabularies-id-names) |  |
| `POST` | [`/v1/vocabularies/{id}/names/{nameId}`](#post-v1-vocabularies-id-names-nameid) |  |
| `GET` | [`/v1/vocabularies/{id}/picks`](#get-v1-vocabularies-id-picks) |  |
| `GET` | [`/v1/vocabularies/{id}/suggestions`](#get-v1-vocabularies-id-suggestions) |  |
| `POST` | [`/v1/vocabularies/{id}/suggestions`](#post-v1-vocabularies-id-suggestions) |  |
| `POST` | [`/v1/vocabularies/{id}/terms`](#post-v1-vocabularies-id-terms) |  |
| `GET` | [`/v1/vocabularies/{id}/unsure`](#get-v1-vocabularies-id-unsure) |  |
| `GET` | [`/v1/vocabularies/flows`](#get-v1-vocabularies-flows) |  |
| `GET` | [`/v1/vocabularies/inbox`](#get-v1-vocabularies-inbox) |  |
| `GET` | [`/v1/vocabularies/offered`](#get-v1-vocabularies-offered) |  |
| `GET` | [`/v1/vocabularies/ready-made`](#get-v1-vocabularies-ready-made) |  |

### `GET /v1/terms`

List a project's terms — every vocabulary's, or one vocabulary's with `vocabulary` — archived ones and merge aliases included, each with the `version` its PATCH and merge take, one page at a time ordered by vocabulary, then label: walk on `after` / `before` with the cursors the response hands back. `expand=usage` adds how much points at each term and `deleteRefusal`, why `DELETE /v1/terms/{id}` would refuse it; `expand=findings` adds what is wrong with the vocabulary. Terms are not in `GET /v1/bootstrap`: a vocabulary grows with ingest, so it is read here, on demand. A vocabulary's authored terms as configuration: its `terms` in `GET /v1/projects/{nodeId}/document`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose terms to list. |
| `vocabulary` | `string` | no | Key of a vocabulary: keep only terms belonging to it — one vocabulary's terms. Omit for every term in the project. |
| `expand` | `string` | no | Optional expansions, comma-separated. One or more of: usage, findings. Each adds a computed field to the response and may cost extra queries, so ask only for what you will read. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |
| `limit` | `integer` | no | Terms per page, 1–500; default 100. A vocabulary grows with ingest, so the list is walked page by page. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `terms` | `object[]` | yes | One page of the project's terms, ordered by vocabulary key, then label — archived ones and merge aliases included; filter on `status` and `aliasOfId` if you want only live canonical terms. `expand=usage` counts only this page's terms. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |
| `paging` | `null` | yes | Always null: the list is walked by its cursors, with no page count. |
| `findings` | `object[]` | no | `expand=findings` — what is wrong with the vocabulary, most severe kind first. Computed over EVERY term of the project, whatever page this is and whatever `vocabulary` narrows `terms` to — a parent or canonical term in another vocabulary is still held — and then narrowed to that vocabulary. Absent unless asked for; an empty list means the check ran and found nothing. |

Each item of `terms`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Term id — the address for every single-term verb. |
| `project` | `string` | yes | Node id of the owning project. |
| `vocabulary` | `string` | yes | Key of the vocabulary this term is a value of. |
| `key` | `string` | yes | The term's key. IMMUTABLE — a rename changes `label`, never this. |
| `label` | `string` | yes | Display label — the only field a rename changes. |
| `labels` | `object` | yes | The term's label in other languages: a language tag (`he`, `pt-BR`) to text. `label` stays the default label; `$termLabel(term, lang)` picks from these. |
| `attributes` | `object` | yes | The term's values for the attributes its vocabulary declares: key to text, a number or true/false. |
| `means` | `string \| null` | yes | What belongs under this term, or null when nobody said. |
| `alsoCalled` | `string[]` | yes | Other names of the same thing. |
| `examples` | `string[]` | yes | Short texts that belong under this term. |
| `code` | `string \| null` | yes | The term's id in an outside list, or null. |
| `pinned` | `boolean` | yes | Kept whatever the vocabulary's size rules say. |
| `parentId` | `string \| null` | yes | The term this one is under, in the same vocabulary. Null for a top term. |
| `parentKey` | `string \| null` | yes | Parent's key, hydrated on the LIST read only. Null on single-term mutation responses even when `parentId` is set — absence here does not mean the term has no parent. |
| `parentLabel` | `string \| null` | yes | Parent's label, hydrated on the LIST read only. See `parentKey`. |
| `aliasOfId` | `string \| null` | yes | Set when this term was MERGED into another: it survives as an alias pointing at the canonical term, its records moved onto that term. Null for a normal term. |
| `aliasOfKey` | `string \| null` | yes | Canonical term's key, hydrated on the LIST read only. |
| `aliasOfLabel` | `string \| null` | yes | Canonical term's label, hydrated on the LIST read only. |
| `version` | `integer` | yes | The term's optimistic lock. Send it back on `PATCH /v1/terms/{id}` and `POST /v1/terms/{id}/merge`; a write that changed the term since answers 409 `VERSION_CONFLICT`. Bumped by every author write to the label, status, parent or alias — never by ingest matching the term. |
| `status` | `"active" \| "archived"` | yes | `active`: records can be filed under it. `archived`: it stays on records that have it and takes no new one. |
| `createdBy` | `"llm" \| "operator" \| "user"` | yes | Who introduced the term: an operator, an end user, or the model during ingest. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `assignmentCount` | `integer` | no | `expand=usage` — records assigned this term, live and archived. Absent unless asked for. |
| `treeCount` | `integer` | no | `expand=usage` — records assigned this term or any term below it, each counted once. Absent unless asked for. |
| `filed` | `object` | no | `expand=usage` — how good the filing under this term is: `made / (made + corrected)` is the share people kept. Absent unless asked for. |
| `childCount` | `integer` | no | `expand=usage` — terms directly beneath this one. Absent unless asked for. |
| `aliasedByCount` | `integer` | no | `expand=usage` — terms merged INTO this one, i.e. aliases pointing here. Absent unless asked for. |
| `deleteRefusal` | `object \| null` | no | `expand=usage` — why `DELETE /v1/terms/{id}` would refuse this term right now; null when it would be accepted — though the delete also needs the ADMIN role and a project that is not retired. Absent unless asked for — absent is NOT deletable. A reference landing between this read and the delete still refuses it, as `TERM_DELETE_RACE`. |

Each item of `findings`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"dangling-alias" \| "orphan-parent" \| "duplicate"` | yes | `dangling-alias` — a merged term whose canonical term this project does not hold, so it redirects to nothing. `orphan-parent` — a term whose `parentId` names a term this project does not hold. `duplicate` — canonical terms of one vocabulary and one parent whose labels slugify to the same value, the platform's own label identity. |
| `vocabulary` | `string` | yes | Key of the vocabulary the named terms belong to. |
| `termIds` | `string[]` | yes | The terms this finding names. A `duplicate` finding is ONE colliding group — every id in it slugifies alike — so a vocabulary with two colliding pairs sends two findings. Every other kind is one finding per vocabulary. |

### `PATCH /v1/terms/{id}`

Change a term: its `label`, what it `means`, what else it is called (`alsoCalled`), `examples`, its `code`, its labels in other languages (`labels`), its attribute values (`attributes`, checked against the vocabulary's `termAttributes`), its place in the tree (`parentId`) or whether it is `pinned`; archive it (`status: archived`) or restore it (`status: active`). All in one call is one write. Requires the `version` you last read; a stale one answers 409 `VERSION_CONFLICT`. Restoring a merged alias is refused (409). With `validateOnly: true` it answers whether the patch would be accepted, writing nothing. To fold one term into another use `POST /v1/terms/{id}/merge`; to remove an unused one, `DELETE /v1/terms/{id}`; to state a vocabulary's whole term list, its `terms` in `POST /v1/projects/{nodeId}/document`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The term's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `label` | `string` | no | Rename the term. Its key and its records stay. |
| `means` | `string \| null` | no | What belongs under this term, in one sentence. The model that files records reads it, and it is what makes filing right. |
| `alsoCalled` | `string[]` | no | Other names of the same thing. A value equal to one of them is this term, whatever its case. A name belongs to one term under the same parent. |
| `examples` | `string[]` | no | Short texts that belong under this term. |
| `code` | `string \| null` | no | The term's id in an outside list, such as a tax or trade code. |
| `pinned` | `boolean` | no | Kept whatever the vocabulary's size rules say. |
| `labels` | `object` | no | The term's label in other languages: a language tag (`he`, `pt-BR`) to text. Each is also a name of the term. |
| `attributes` | `object` | no | The term's values for the vocabulary's `termAttributes`. |
| `parentId` | `string \| null` | no | Move the term, with everything under it, below another term of this vocabulary, or to the top with null. Its records keep it. |
| `status` | `"active" \| "archived"` | no | `archived` withdraws the term, `active` brings it back; that asks for every required attribute, held or given in `attributes` beside it. |
| `version` | `integer` | yes | The term's `version` as you last read it. REQUIRED: the patch is refused with 409 `VERSION_CONFLICT` if the term changed since. |
| `validateOnly` | `boolean` | no | Check this patch against the stored term and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve, a `version` the row has moved past — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `term`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `term` | `object` | yes | The term as it now stands. |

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

### `DELETE /v1/terms/{id}`

Delete one unused term. Refused (409) while records carry it, other terms nest under it, or merged aliases point at it — `GET /v1/terms?expand=usage` publishes that refusal per term as `deleteRefusal`. With `?validateOnly=true` it answers whether it would be, writing nothing. To withdraw a term records still carry, archive it with `PATCH /v1/terms/{id}`; to drop several from a vocabulary, state its `terms` in `POST /v1/projects/{nodeId}/document`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The term's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `validateOnly` | `"true" \| "false"` | no | Check this delete and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE DELETE, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT THIS DELETE rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `deleted`, `id`, `qdrantWarning`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |
| `qdrantWarning` | `string \| null` | yes | Non-null when the term was DELETED but its search vector was left behind. The deletion stands and the leftover is harmless — nothing assigns it — but nothing collects it either. |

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

### `POST /v1/terms/{id}/merge`

Merge this term INTO `targetTermId`: it survives as an alias of the target, its text still resolving — to the target. Every record that carries this term carries the target instead, moved in the same write, so the alias is left with no assignments. Keep it while any record's source value, or any caller's `term=` filter, still spells its key: that text reaches the target only through the alias row, and once the alias is deleted it resolves to nothing. The target must be an active, canonical term of the same vocabulary and parent. Requires this term's `version` as you last read it; a stale one answers 409 `VERSION_CONFLICT`. The vocabulary's history can undo it (`POST /v1/vocabularies/{id}/changes/{changeId}/undo`). To rename instead use `PATCH /v1/terms/{id}`; to remove an unused term, `DELETE /v1/terms/{id}`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The term's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `targetTermId` | `string` | yes | The term to merge INTO — the one that survives. It must be active, canonical, and in the same vocabulary, parent and project. |
| `version` | `integer` | yes | The MERGED (absorbed) term's `version` as you last read it. REQUIRED: the merge is refused with 409 `VERSION_CONFLICT` if that term changed since. The target's version is not checked and does not move. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `term` | `object` | yes | The absorbed term — it now points at the one it was merged into. |

### `GET /v1/vocabularies`

List a project's vocabularies — the lists of terms its tables file records under — optionally one by `key`, each with the `version` its PATCH takes. `expand` adds per-vocabulary `stats`, `samples` and `readiness`. The same rows ride `GET /v1/bootstrap`; the authored configuration, terms included, is the vocabularies section of `GET /v1/projects/{nodeId}/document`. A vocabulary's terms: `GET /v1/terms?vocabularyKey=`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose vocabularies to list. Required. |
| `key` | `string` | no | Return only the vocabulary with this exact key. |
| `expand` | `string` | no | Optional expansions, comma-separated. One or more of: stats, samples, readiness. Each adds a computed field to the response and may cost extra queries, so ask only for what you will read. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `vocabularies` | `object[]` | yes | The project's vocabularies, unpaginated. |

Each item of `vocabularies`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of the vocabulary — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | The vocabulary's key within its project, unique there. Renameable by ADMIN (`PATCH /v1/vocabularies/{id}` with `key`): its terms, their assignments and every reference move with it. |
| `label` | `string` | yes | Display text. Editable — changing it touches nothing but this string. |
| `description` | `string \| null` | yes | What the terms are about, in a sentence. Whoever picks among them reads it. |
| `grow` | `boolean` | yes | Whether a name no term has may join the list. `false`: the list is closed, and a record that fits nothing stays without a term. |
| `apply` | `"ask" \| "auto"` | yes | What the list's own check does with its changes: `ask` proposes them to a person, `auto` makes them. A change of more than a third of the list always waits for a person. |
| `fileFrom` | `number` | yes | How sure, 0 to 1, Kipory's own choice must be to file a record. One less sure leaves it without a term, and where `grow` is on the record asks for a new name instead. Records filed before keep their terms. A project's own `pick` flow decides this itself. |
| `sureFrom` | `number` | yes | From here on a filing needs no look. One between `fileFrom` and this is filed and listed by `GET /v1/vocabularies/{id}/unsure`. Never below `fileFrom`. |
| `size` | `object \| null` | yes | How long the list may grow. Null: as long as it likes. |
| `termAttributes` | `object[]` | yes | The attributes this vocabulary's terms carry, such as a `group`. Each term's values are checked against it. Removing one removes its values from every term, and changing its type removes the values archived terms hold that no longer fit; both need ADMIN. |
| `createdBy` | `string` | yes | Who created the vocabulary. |
| `version` | `integer` | yes | Increments on every write. Send it back on a PATCH to be refused with 409 if someone else edited the vocabulary in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `lastFiledAt` | `string \| null` | yes | When a record was last filed under this vocabulary. Null: never seen. |
| `listVersion` | `integer` | yes | The list's version: each change of its terms adds one. |
| `nextCheckAt` | `string \| null` | yes | When its list is looked at next. Null: never, because it neither grows nor has a size. |
| `checkError` | `string \| null` | yes | Why its last check failed. It is tried again by itself. |
| `endUsers` | `"use" \| "personal" \| "add"` | yes | What the product's own signed-in users may do when a flow files a record in their name (`record.tag`, `chosenBy: "user"`). `use`: choose among the terms, for everybody. `personal`: file for themselves, under terms or names of their own that nobody else reads. `add`: as `use`, and a new name joins the list at once. |
| `offered` | `boolean` | yes | Whether other projects of the organization may follow this list. Turned off, theirs keep the terms they have and go on as their own. |
| `offeredTo` | `string \| null` | yes | How far the offer reaches: the id of an organization above this project, one of the `levels` of `GET /v1/vocabularies/offered`. Projects below it may follow the list. Null: the whole top organization. |
| `follows` | `object \| null` | yes | The list of another project this one copies. Its terms and their attributes are changed there and arrive here within minutes; `checkError` says why they did not. Null: its terms are its own. |
| `stoppedFollowing` | `object \| null` | yes | The list it followed until that ended by itself. Its terms stayed and are this project's own since. Null: nothing to tell; send null in a PATCH once it was read. |
| `stats` | `object` | no | Term counts, present only when you pass `expand=stats`. Derived from the terms themselves, not stored on the vocabulary. |
| `samples` | `string[]` | no | Up to four example term labels, present only when you pass `expand=samples`. |
| `readiness` | `object` | no | Whether the vocabulary is actually working, present only when you pass `expand=readiness`. Costs two extra queries for the whole list, not per vocabulary. |

### `POST /v1/vocabularies`

Create one vocabulary. With `validateOnly: true` it answers whether the vocabulary would be created and the readiness it would be born in, writing nothing. Add its terms with `POST /v1/vocabularies/{id}/terms`. Several vocabularies at once, with their terms: the vocabularies section of `POST /v1/projects/{nodeId}/document` (preview it with `/plan`).

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project that will own the vocabulary. |
| `key` | `string` | yes | The vocabulary's key, unique within the project. Renameable later, with its terms (`PATCH /v1/vocabularies/{id}` with `key`). camelCase letters and digits starting with a lowercase letter, like `personRole`, up to 64 characters. |
| `label` | `string` | yes | Display text. |
| `description` | `string \| null` | no | What the terms are about, in a sentence. Whoever picks among them reads it. |
| `grow` | `boolean` | no | Whether a name no term has may join the list. `false` when left out. |
| `apply` | `"ask" \| "auto"` | no | What the list's own check does with its changes: `ask` proposes them to a person, `auto` makes them. A change of more than a third of the list always waits for a person. |
| `fileFrom` | `number` | no | How sure, 0 to 1, Kipory's own choice must be to file a record. One less sure leaves it without a term, and where `grow` is on the record asks for a new name instead. Records filed before keep their terms. A project's own `pick` flow decides this itself. |
| `sureFrom` | `number` | no | From here on a filing needs no look. One between `fileFrom` and this is filed and listed by `GET /v1/vocabularies/{id}/unsure`. Never below `fileFrom`. |
| `size` | `object \| null` | no | How long the list may grow and which terms stay when it is full. A term a person made or pinned always stays. |
| `endUsers` | `"use" \| "personal" \| "add"` | no | What the product's own signed-in users may do when a flow files a record in their name (`record.tag`, `chosenBy: "user"`). `use`: choose among the terms, for everybody. `personal`: file for themselves, under terms or names of their own that nobody else reads. `add`: as `use`, and a new name joins the list at once. |
| `offered` | `boolean` | no | Whether other projects of the organization may follow this list. Turned off, theirs keep the terms they have and go on as their own. |
| `offeredTo` | `string \| null` | no | How far the offer reaches: the id of an organization above this project, one of the `levels` of `GET /v1/vocabularies/offered`. Projects below it may follow the list. Null: the whole top organization. |
| `follows` | `object \| null` | no | Copy the list another project of the organization offers, now and whenever it changes. Its terms, their attributes and its description come from there, so state no `grow`, `size` or `termAttributes`. |
| `termAttributes` | `object[]` | no | The attributes this vocabulary's terms carry, such as a `group`: each a key, a type (`text`, `number`, `boolean`) and whether every term must give it. Omit for none. |
| `validateOnly` | `boolean` | no | Check this body and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |
| `derived` | `object` | no | What the create WOULD have computed. Present whenever the draft was accepted; absent when it was refused. |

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
| `id` | `string` | yes | Unique id of the vocabulary — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | The vocabulary's key within its project, unique there. Renameable by ADMIN (`PATCH /v1/vocabularies/{id}` with `key`): its terms, their assignments and every reference move with it. |
| `label` | `string` | yes | Display text. Editable — changing it touches nothing but this string. |
| `description` | `string \| null` | yes | What the terms are about, in a sentence. Whoever picks among them reads it. |
| `grow` | `boolean` | yes | Whether a name no term has may join the list. `false`: the list is closed, and a record that fits nothing stays without a term. |
| `apply` | `"ask" \| "auto"` | yes | What the list's own check does with its changes: `ask` proposes them to a person, `auto` makes them. A change of more than a third of the list always waits for a person. |
| `fileFrom` | `number` | yes | How sure, 0 to 1, Kipory's own choice must be to file a record. One less sure leaves it without a term, and where `grow` is on the record asks for a new name instead. Records filed before keep their terms. A project's own `pick` flow decides this itself. |
| `sureFrom` | `number` | yes | From here on a filing needs no look. One between `fileFrom` and this is filed and listed by `GET /v1/vocabularies/{id}/unsure`. Never below `fileFrom`. |
| `size` | `object \| null` | yes | How long the list may grow. Null: as long as it likes. |
| `termAttributes` | `object[]` | yes | The attributes this vocabulary's terms carry, such as a `group`. Each term's values are checked against it. Removing one removes its values from every term, and changing its type removes the values archived terms hold that no longer fit; both need ADMIN. |
| `createdBy` | `string` | yes | Who created the vocabulary. |
| `version` | `integer` | yes | Increments on every write. Send it back on a PATCH to be refused with 409 if someone else edited the vocabulary in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `lastFiledAt` | `string \| null` | yes | When a record was last filed under this vocabulary. Null: never seen. |
| `listVersion` | `integer` | yes | The list's version: each change of its terms adds one. |
| `nextCheckAt` | `string \| null` | yes | When its list is looked at next. Null: never, because it neither grows nor has a size. |
| `checkError` | `string \| null` | yes | Why its last check failed. It is tried again by itself. |
| `endUsers` | `"use" \| "personal" \| "add"` | yes | What the product's own signed-in users may do when a flow files a record in their name (`record.tag`, `chosenBy: "user"`). `use`: choose among the terms, for everybody. `personal`: file for themselves, under terms or names of their own that nobody else reads. `add`: as `use`, and a new name joins the list at once. |
| `offered` | `boolean` | yes | Whether other projects of the organization may follow this list. Turned off, theirs keep the terms they have and go on as their own. |
| `offeredTo` | `string \| null` | yes | How far the offer reaches: the id of an organization above this project, one of the `levels` of `GET /v1/vocabularies/offered`. Projects below it may follow the list. Null: the whole top organization. |
| `follows` | `object \| null` | yes | The list of another project this one copies. Its terms and their attributes are changed there and arrive here within minutes; `checkError` says why they did not. Null: its terms are its own. |
| `stoppedFollowing` | `object \| null` | yes | The list it followed until that ended by itself. Its terms stayed and are this project's own since. Null: nothing to tell; send null in a PATCH once it was read. |
| `stats` | `object` | no | Term counts, present only when you pass `expand=stats`. Derived from the terms themselves, not stored on the vocabulary. |
| `samples` | `string[]` | no | Up to four example term labels, present only when you pass `expand=samples`. |
| `readiness` | `object` | no | Whether the vocabulary is actually working, present only when you pass `expand=readiness`. Costs two extra queries for the whole list, not per vocabulary. |

Each item of `termAttributes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The attribute's key, as a row reads it: `group`. |
| `type` | `"text" \| "number" \| "boolean"` | yes | What its values are: `text`, `number` or `boolean`. |
| `required` | `boolean` | yes | Every term of the vocabulary must give it a value. |

### `GET /v1/vocabularies/{id}`

Read one vocabulary by id, with the `version` its PATCH takes; `expand` adds its `stats`, `samples` and `readiness`. Every vocabulary of a project: `GET /v1/vocabularies?project=` or `GET /v1/bootstrap`. Its terms: `GET /v1/terms?vocabularyKey=`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expand` | `string` | no | Optional expansions, comma-separated. One or more of: stats, samples, readiness. Each adds a computed field to the response and may cost extra queries, so ask only for what you will read. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of the vocabulary — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | The vocabulary's key within its project, unique there. Renameable by ADMIN (`PATCH /v1/vocabularies/{id}` with `key`): its terms, their assignments and every reference move with it. |
| `label` | `string` | yes | Display text. Editable — changing it touches nothing but this string. |
| `description` | `string \| null` | yes | What the terms are about, in a sentence. Whoever picks among them reads it. |
| `grow` | `boolean` | yes | Whether a name no term has may join the list. `false`: the list is closed, and a record that fits nothing stays without a term. |
| `apply` | `"ask" \| "auto"` | yes | What the list's own check does with its changes: `ask` proposes them to a person, `auto` makes them. A change of more than a third of the list always waits for a person. |
| `fileFrom` | `number` | yes | How sure, 0 to 1, Kipory's own choice must be to file a record. One less sure leaves it without a term, and where `grow` is on the record asks for a new name instead. Records filed before keep their terms. A project's own `pick` flow decides this itself. |
| `sureFrom` | `number` | yes | From here on a filing needs no look. One between `fileFrom` and this is filed and listed by `GET /v1/vocabularies/{id}/unsure`. Never below `fileFrom`. |
| `size` | `object \| null` | yes | How long the list may grow. Null: as long as it likes. |
| `termAttributes` | `object[]` | yes | The attributes this vocabulary's terms carry, such as a `group`. Each term's values are checked against it. Removing one removes its values from every term, and changing its type removes the values archived terms hold that no longer fit; both need ADMIN. |
| `createdBy` | `string` | yes | Who created the vocabulary. |
| `version` | `integer` | yes | Increments on every write. Send it back on a PATCH to be refused with 409 if someone else edited the vocabulary in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `lastFiledAt` | `string \| null` | yes | When a record was last filed under this vocabulary. Null: never seen. |
| `listVersion` | `integer` | yes | The list's version: each change of its terms adds one. |
| `nextCheckAt` | `string \| null` | yes | When its list is looked at next. Null: never, because it neither grows nor has a size. |
| `checkError` | `string \| null` | yes | Why its last check failed. It is tried again by itself. |
| `endUsers` | `"use" \| "personal" \| "add"` | yes | What the product's own signed-in users may do when a flow files a record in their name (`record.tag`, `chosenBy: "user"`). `use`: choose among the terms, for everybody. `personal`: file for themselves, under terms or names of their own that nobody else reads. `add`: as `use`, and a new name joins the list at once. |
| `offered` | `boolean` | yes | Whether other projects of the organization may follow this list. Turned off, theirs keep the terms they have and go on as their own. |
| `offeredTo` | `string \| null` | yes | How far the offer reaches: the id of an organization above this project, one of the `levels` of `GET /v1/vocabularies/offered`. Projects below it may follow the list. Null: the whole top organization. |
| `follows` | `object \| null` | yes | The list of another project this one copies. Its terms and their attributes are changed there and arrive here within minutes; `checkError` says why they did not. Null: its terms are its own. |
| `stoppedFollowing` | `object \| null` | yes | The list it followed until that ended by itself. Its terms stayed and are this project's own since. Null: nothing to tell; send null in a PATCH once it was read. |
| `stats` | `object` | no | Term counts, present only when you pass `expand=stats`. Derived from the terms themselves, not stored on the vocabulary. |
| `samples` | `string[]` | no | Up to four example term labels, present only when you pass `expand=samples`. |
| `readiness` | `object` | no | Whether the vocabulary is actually working, present only when you pass `expand=readiness`. Costs two extra queries for the whole list, not per vocabulary. |

Each item of `termAttributes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The attribute's key, as a row reads it: `group`. |
| `type` | `"text" \| "number" \| "boolean"` | yes | What its values are: `text`, `number` or `boolean`. |
| `required` | `boolean` | yes | Every term of the vocabulary must give it a value. |

### `PATCH /v1/vocabularies/{id}`

Relabel a vocabulary, rename its key, declare the attributes its terms carry (`termAttributes`), say what it is for (`description`), let it grow (`grow`), or say how long its list may be and which terms stay (`size`, `apply`). A new `key` is a rename: its terms and their assignments keep their ids, the tables surfacing it and every reference move with it, it needs ADMIN, and the answer lists what moved and what breaks (`renames[]`). A rename that changes what the callers of an endpoint or table send or read is answered in `contractChanges`, and one that breaks them is refused (409 `CONTRACT_BREAK_NOT_ACCEPTED`) until `acceptBreaks` names each broken endpoint or table — only an admin of the project may accept (403 `CONTRACT_BREAK_FORBIDDEN` otherwise); a name the project does not have is 422. Requires the `version` you last read; a stale one answers 409 `VERSION_CONFLICT`. With `validateOnly: true` it answers whether the patch would be accepted and what it changes for callers (`contractChanges`, `permissions`), writing nothing. Its terms are written through `POST /v1/vocabularies/{id}/terms` and `/v1/terms/{id}`; several vocabularies at once, through the vocabularies section of `POST /v1/projects/{nodeId}/document` (preview it with `/plan`).

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | no | The vocabulary's new key, unique within the project. Its terms and their assignments keep their ids, the tables surfacing it and every reference to the old key are rewritten in the same transaction; external callers using the old key break (see `renames[].exposures`). Requires ADMIN. camelCase letters and digits starting with a lowercase letter, like `personRole`, up to 64 characters. |
| `keepExpressions` | `string[]` | no | Steps, eval assertions or computed formulas whose expression and template candidates this rename leaves AS WRITTEN. Every candidate not kept here must be changed in the same write (or, on a type's field rename, rewritten through `rewriteExpressions`), or the write is refused `RENAME_CANDIDATE_UNRESOLVED`. Each name must hold at least one candidate, else the plan warns `RENAME_KEEP_UNUSED`. |
| `label` | `string` | no | New display text for the vocabulary. Display only: no term, link or stored resolution moves (a new `key` is the rename that does). Not nullable: a vocabulary always has a label. |
| `termAttributes` | `object[]` | no | Replace the attributes this vocabulary's terms carry, whole. An attribute left out is removed with its values on every term; a new `required` one is refused while a term has no value for it. |
| `description` | `string \| null` | no | Say anew what the terms are about, or null to remove it. |
| `grow` | `boolean` | no | Open the list to new names, or close it. |
| `apply` | `"ask" \| "auto"` | no | What the list's own check does with its changes: `ask` proposes them to a person, `auto` makes them. A change of more than a third of the list always waits for a person. |
| `fileFrom` | `number` | no | How sure, 0 to 1, Kipory's own choice must be to file a record. One less sure leaves it without a term, and where `grow` is on the record asks for a new name instead. Records filed before keep their terms. A project's own `pick` flow decides this itself. |
| `sureFrom` | `number` | no | From here on a filing needs no look. One between `fileFrom` and this is filed and listed by `GET /v1/vocabularies/{id}/unsure`. Never below `fileFrom`. |
| `size` | `object \| null` | no | Replace the list's size whole, or null to remove it. A list already longer is made shorter by its next check. |
| `endUsers` | `"use" \| "personal" \| "add"` | no | What the product's own signed-in users may do when a flow files a record in their name (`record.tag`, `chosenBy: "user"`). `use`: choose among the terms, for everybody. `personal`: file for themselves, under terms or names of their own that nobody else reads. `add`: as `use`, and a new name joins the list at once. |
| `offered` | `boolean` | no | Whether other projects of the organization may follow this list. Turned off, theirs keep the terms they have and go on as their own. |
| `offeredTo` | `string \| null` | no | How far the offer reaches: the id of an organization above this project, one of the `levels` of `GET /v1/vocabularies/offered`. Projects below it may follow the list. Null: the whole top organization. |
| `follows` | `object \| null` | no | Null stops following: the terms stay, and are this vocabulary's own from then on. A list cannot start to follow later. |
| `stoppedFollowing` | `null` | no | Null: it was read that this list follows none any more. |
| `acceptBreaks` | `object` | no | With a new `key`: the endpoints and tables whose callers the rename may break, by key. The vocabulary's own key moving is no change a caller meets, and an endpoint and a flow-backed table both follow their flow as it is now, so they meet nothing else. Needs an admin of the project. |
| `version` | `integer` | yes | The version you last read. REQUIRED; a stale one is refused 409. A write on another resource can move this version; the response of that write lists the rows it touched under `touched`. |
| `validateOnly` | `boolean` | no | Check this patch against the stored row and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve, a `version` the row has moved past — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `id`, `project`, `key`, `label`, `description`, `grow`, `apply`, `fileFrom`, `sureFrom`, `size`, `termAttributes`, `createdBy`, `version`, `createdAt`, `updatedAt`, `lastFiledAt`, `listVersion`, `nextCheckAt`, `checkError`, `endUsers`, `offered`, `offeredTo`, `follows`, `stoppedFollowing`, `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of the vocabulary — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | The vocabulary's key within its project, unique there. Renameable by ADMIN (`PATCH /v1/vocabularies/{id}` with `key`): its terms, their assignments and every reference move with it. |
| `label` | `string` | yes | Display text. Editable — changing it touches nothing but this string. |
| `description` | `string \| null` | yes | What the terms are about, in a sentence. Whoever picks among them reads it. |
| `grow` | `boolean` | yes | Whether a name no term has may join the list. `false`: the list is closed, and a record that fits nothing stays without a term. |
| `apply` | `"ask" \| "auto"` | yes | What the list's own check does with its changes: `ask` proposes them to a person, `auto` makes them. A change of more than a third of the list always waits for a person. |
| `fileFrom` | `number` | yes | How sure, 0 to 1, Kipory's own choice must be to file a record. One less sure leaves it without a term, and where `grow` is on the record asks for a new name instead. Records filed before keep their terms. A project's own `pick` flow decides this itself. |
| `sureFrom` | `number` | yes | From here on a filing needs no look. One between `fileFrom` and this is filed and listed by `GET /v1/vocabularies/{id}/unsure`. Never below `fileFrom`. |
| `size` | `object \| null` | yes | How long the list may grow. Null: as long as it likes. |
| `termAttributes` | `object[]` | yes | The attributes this vocabulary's terms carry, such as a `group`. Each term's values are checked against it. Removing one removes its values from every term, and changing its type removes the values archived terms hold that no longer fit; both need ADMIN. |
| `createdBy` | `string` | yes | Who created the vocabulary. |
| `version` | `integer` | yes | Increments on every write. Send it back on a PATCH to be refused with 409 if someone else edited the vocabulary in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `lastFiledAt` | `string \| null` | yes | When a record was last filed under this vocabulary. Null: never seen. |
| `listVersion` | `integer` | yes | The list's version: each change of its terms adds one. |
| `nextCheckAt` | `string \| null` | yes | When its list is looked at next. Null: never, because it neither grows nor has a size. |
| `checkError` | `string \| null` | yes | Why its last check failed. It is tried again by itself. |
| `endUsers` | `"use" \| "personal" \| "add"` | yes | What the product's own signed-in users may do when a flow files a record in their name (`record.tag`, `chosenBy: "user"`). `use`: choose among the terms, for everybody. `personal`: file for themselves, under terms or names of their own that nobody else reads. `add`: as `use`, and a new name joins the list at once. |
| `offered` | `boolean` | yes | Whether other projects of the organization may follow this list. Turned off, theirs keep the terms they have and go on as their own. |
| `offeredTo` | `string \| null` | yes | How far the offer reaches: the id of an organization above this project, one of the `levels` of `GET /v1/vocabularies/offered`. Projects below it may follow the list. Null: the whole top organization. |
| `follows` | `object \| null` | yes | The list of another project this one copies. Its terms and their attributes are changed there and arrive here within minutes; `checkError` says why they did not. Null: its terms are its own. |
| `stoppedFollowing` | `object \| null` | yes | The list it followed until that ended by itself. Its terms stayed and are this project's own since. Null: nothing to tell; send null in a PATCH once it was read. |
| `stats` | `object` | no | Term counts, present only when you pass `expand=stats`. Derived from the terms themselves, not stored on the vocabulary. |
| `samples` | `string[]` | no | Up to four example term labels, present only when you pass `expand=samples`. |
| `readiness` | `object` | no | Whether the vocabulary is actually working, present only when you pass `expand=readiness`. Costs two extra queries for the whole list, not per vocabulary. |
| `contractChanges` | `object[]` | yes | Every endpoint and table whose contract this write changes, with each change and its verdict. Empty when the write changes no caller's contract. A breaking row is saved only when an admin of the project names it in `acceptBreaks`, or when it says `uncalled`: nobody but test users has called that endpoint. |
| `acceptBreaksNotNeeded` | `object` | no | Names in `acceptBreaks` that were not needed: their contract does not break. They do not refuse the write; drop them next time. |
| `brokenPages` | `string[]` | no | The written pages of the project's `ui` section that are broken in the state this write leaves: each still uses an endpoint, input or field the project no longer has, and visitors see it as unavailable until a later write makes it whole. A write that newly breaks one is refused until `acceptBreaks.pages` names it. Absent when the project has no written page. |
| `touched` | `object[]` | yes | Rows of OTHER resources whose `version` this write moved, with the version each holds now. Empty when the write moved only the resource it addressed. Update the copies you hold before their next PATCH. |
| `renames` | `object[]` | no | Present when the PATCH changed `key`: the vocabulary renamed, the configuration references rewritten, the expression candidates and how each was resolved, and every external caller the rename breaks (`exposures`). Absent on an edit that renames nothing. |

Each item of `termAttributes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The attribute's key, as a row reads it: `group`. |
| `type` | `"text" \| "number" \| "boolean"` | yes | What its values are: `text`, `number` or `boolean`. |
| `required` | `boolean` | yes | Every term of the vocabulary must give it a value. |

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

Each item of `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `resource` | `string` | yes | Which design resource the row belongs to, spelled as the bootstrap read spells its sections — `tables`, `types`, `relations`, … — or, for `terms`, which the bootstrap does not carry, as its route does (`/v1/terms/{id}`). |
| `id` | `string` | yes | The row's id. |
| `version` | `integer` | yes | The row's optimistic-lock version AFTER this write. Replace the version you cached for this row with it; a PATCH sent with the old one is refused with 409. |

Each item of `renames`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"table" \| "field" \| "relation" \| "vocabulary" \| "query" \| "selection" \| "flow-input" \| "flow-output"` | yes | What is renamed. `flow-input` / `flow-output`: an input or an output of the flow at `path`, through `renameInputs` / `renameOutputs`. |
| `path` | `string` | yes | The document path of the row that states the rename. |
| `from` | `string` | yes | The old key; for a field, its old path in the type; for a flow's input or output, its old name. |
| `to` | `string` | yes | The new key; for a field, its new path; for a flow's input or output, its new name. |
| `tables` | `string[]` | yes | Keys of the tables the rename reaches; for a field, every table whose shape reaches the type. |
| `references` | `object[]` | yes | Configuration positions the rename rewrites, by document path. |
| `candidates` | `object[]` | yes | Places in expressions and templates where the old word MAY mean this rename. Free text, so each is settled by name rather than guessed. |
| `exposures` | `object[]` | yes | What callers of this project see change. Every kind that applies is listed, on the plan and on the apply answer. |
| `pauseMs` | `integer` | yes | The expected pause, in milliseconds, while the rename holds runs at the fence: the wait cap plus an apply estimate scaled from the rows to rewrite. |
| `cost` | `object` | yes | What the rename spends. Its records, links and terms move by `UPDATE`: no model call, and no record is embedded again unless `reembedRecords` says otherwise. |

Shape 2, with `ok`, `diagnostics`, `complete`, `permissions`:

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
| `renames` | `object[]` | no | Present when the checked patch renames (a new `key`, `renameFields`, or a flow's `renameInputs` / `renameOutputs`): what the write would move, the expression candidates and how each is resolved, and every external caller it would break. Absent when it renames nothing. |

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

Each item of `renames`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"table" \| "field" \| "relation" \| "vocabulary" \| "query" \| "selection" \| "flow-input" \| "flow-output"` | yes | What is renamed. `flow-input` / `flow-output`: an input or an output of the flow at `path`, through `renameInputs` / `renameOutputs`. |
| `path` | `string` | yes | The document path of the row that states the rename. |
| `from` | `string` | yes | The old key; for a field, its old path in the type; for a flow's input or output, its old name. |
| `to` | `string` | yes | The new key; for a field, its new path; for a flow's input or output, its new name. |
| `tables` | `string[]` | yes | Keys of the tables the rename reaches; for a field, every table whose shape reaches the type. |
| `references` | `object[]` | yes | Configuration positions the rename rewrites, by document path. |
| `candidates` | `object[]` | yes | Places in expressions and templates where the old word MAY mean this rename. Free text, so each is settled by name rather than guessed. |
| `exposures` | `object[]` | yes | What callers of this project see change. Every kind that applies is listed, on the plan and on the apply answer. |
| `pauseMs` | `integer` | yes | The expected pause, in milliseconds, while the rename holds runs at the fence: the wait cap plus an apply estimate scaled from the rows to rewrite. |
| `cost` | `object` | yes | What the rename spends. Its records, links and terms move by `UPDATE`: no model call, and no record is embedded again unless `reembedRecords` says otherwise. |

### `DELETE /v1/vocabularies/{id}`

Delete one vocabulary with its terms and its links to tables. Refused (409) until `assignedTerms` says what happens to terms records carry. With `?validateOnly=true` it answers whether it would be refused and how far it reaches — tables unlinked, terms removed, records losing a label — writing nothing; read that first. Several vocabularies at once: the vocabularies section of `POST /v1/projects/{nodeId}/document` (preview it with `/plan`).

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `assignedTerms` | `"delete" \| "archive"` | no | What to do with terms that records already carry. Required once any term is assigned — there is no default. Ask `validateOnly=true` to find out whether this delete needs one. |
| `validateOnly` | `"true" \| "false"` | no | Check this delete and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE DELETE, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT THIS DELETE rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `deleted`, `id`, `key`, `touched`, `unlinkedTables`, `deletedTerms`, `archivedTerms`, `removedAssignments`, `qdrantWarning`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |
| `key` | `string` | yes | Key of the vocabulary that was deleted. |
| `warnings` | `object[]` | no | Present when the delete went through but left something to check: `REMOVED_MAY_BE_USED` names a use the platform only guessed. A step that reads the vocabulary's field off records refuses the delete instead (`VOCABULARY_FIELD_STILL_READ`). |
| `touched` | `object[]` | yes | Rows of OTHER resources whose `version` this write moved, with the version each holds now. Empty when the write moved only the resource it addressed. Update the copies you hold before their next PATCH. |
| `unlinkedTables` | `integer` | yes | How many tables stopped surfacing it. |
| `deletedTerms` | `integer` | yes | Terms removed outright. |
| `archivedTerms` | `integer` | yes | Terms archived rather than removed, keeping the labels on existing records. Always zero if you chose to delete them instead. |
| `removedAssignments` | `integer` | yes | Labels taken off real records. Always zero if you chose to archive instead. |
| `qdrantWarning` | `string \| null` | yes | Set when the rows are gone but their vector-store points outlived the sweep. Harmless — a background pass collects them. |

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
| `outlinePath` | `string` | no | Where the step this finding is about sits in the flow's outline, as the change leaves it, such as `each-member › send-note`. Present on a flow finding that names a switched-on step; see `GET /v1/flows/{id}/outline`. |
| `introduced` | `boolean` | no | Present on findings about the STATE a change leaves behind (a flow's health, a schedule's inputs against its flow), judged before and after the change. `true`: this change introduced it. `false`: it was already there, and it does not make `ok` false — fix it when you choose. Absent on a finding about the body itself, which always counts as introduced. |

Each item of `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `resource` | `string` | yes | Which design resource the row belongs to, spelled as the bootstrap read spells its sections — `tables`, `types`, `relations`, … — or, for `terms`, which the bootstrap does not carry, as its route does (`/v1/terms/{id}`). |
| `id` | `string` | yes | The row's id. |
| `version` | `integer` | yes | The row's optimistic-lock version AFTER this write. Replace the version you cached for this row with it; a PATCH sent with the old one is refused with 409. |

Shape 2, with `ok`, `diagnostics`, `complete`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |
| `derived` | `object` | no | What the delete would reach. Present on both arms of a verdict, so a refusal carries the counts behind it. |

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

### `GET /v1/vocabularies/{id}/changes`

The versions of a vocabulary's list, the newest first: who changed it, which terms, and how many records moved. A change that its check proposes is here too, as `planned`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `state` | `"planned" \| "applied" \| "undone" \| "dropped" \| "stale"` | no | Only the changes in this state. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |
| `limit` | `integer` | no | Changes per page. Default: 20. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `changes` | `object[]` | yes | The newest first. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |

Each item of `changes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The change's id. |
| `vocabulary` | `string` | yes | The vocabulary's key. |
| `state` | `"planned" \| "applied" \| "undone" \| "dropped" \| "stale"` | yes | `planned`: it waits for a person. `applied`: the list has it. `undone`: it was taken back. `dropped`: a person said no. `stale`: the list changed before anyone answered. |
| `source` | `"person" \| "api" \| "document" \| "rule" \| "formula" \| "flow" \| "model" \| "user" \| "followed"` | yes | Who made or proposed it: a `person`, the `api`, a project `document`, the vocabulary's own check by its `rule`, a `formula` or a `flow`, an end `user` of the product, or the `followed` list this one copies. |
| `version` | `integer \| null` | yes | The list's version once it was made. Null before that. |
| `needsPerson` | `boolean` | yes | It changes more than a third of the list, so it waits whatever `apply` says. |
| `proposed` | `object[] \| null` | yes | What a check proposed, each naming terms by key. Null for an edit. |
| `terms` | `object[]` | yes | Each term the change touched. Empty until it is made. |
| `moved` | `integer` | yes | How many records it took to another term. |
| `by` | `string \| null` | yes | Who made it: `user:<id>`, `key:<id>` or a part of Kipory. |
| `byName` | `string \| null` | yes | That person's or key's name, in the list of changes. Null for a part of Kipory, or when it is not known. |
| `canUndo` | `boolean` | yes | In the list of changes: it is made, and no later change stands on its terms. False in every other answer. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `decidedAt` | `string \| null` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `undoneAt` | `string \| null` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

### `POST /v1/vocabularies/{id}/changes/{changeId}/apply`

Make a change that a vocabulary's check proposed, as one version of its list. Refused (409) once the list has changed since, or when it no longer fits the list's `size`. With `validateOnly: true` it answers whether it would be refused, writing nothing.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |
| `changeId` | `string` | yes | The change's id. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `validateOnly` | `boolean` | no | Check this and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `id`, `vocabulary`, `state`, `source`, `version`, `needsPerson`, `proposed`, `terms`, `moved`, `by`, `byName`, `canUndo`, `createdAt`, `decidedAt`, `undoneAt`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The change's id. |
| `vocabulary` | `string` | yes | The vocabulary's key. |
| `state` | `"planned" \| "applied" \| "undone" \| "dropped" \| "stale"` | yes | `planned`: it waits for a person. `applied`: the list has it. `undone`: it was taken back. `dropped`: a person said no. `stale`: the list changed before anyone answered. |
| `source` | `"person" \| "api" \| "document" \| "rule" \| "formula" \| "flow" \| "model" \| "user" \| "followed"` | yes | Who made or proposed it: a `person`, the `api`, a project `document`, the vocabulary's own check by its `rule`, a `formula` or a `flow`, an end `user` of the product, or the `followed` list this one copies. |
| `version` | `integer \| null` | yes | The list's version once it was made. Null before that. |
| `needsPerson` | `boolean` | yes | It changes more than a third of the list, so it waits whatever `apply` says. |
| `proposed` | `object[] \| null` | yes | What a check proposed, each naming terms by key. Null for an edit. |
| `terms` | `object[]` | yes | Each term the change touched. Empty until it is made. |
| `moved` | `integer` | yes | How many records it took to another term. |
| `by` | `string \| null` | yes | Who made it: `user:<id>`, `key:<id>` or a part of Kipory. |
| `byName` | `string \| null` | yes | That person's or key's name, in the list of changes. Null for a part of Kipory, or when it is not known. |
| `canUndo` | `boolean` | yes | In the list of changes: it is made, and no later change stands on its terms. False in every other answer. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `decidedAt` | `string \| null` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `undoneAt` | `string \| null` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

Each item of `proposed`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `change` | `"add" \| "merge" \| "move" \| "rename" \| "retire"` | yes | What happens to the term. It says which other fields count. |
| `term` | `string` | no | The key of the term that is merged away, moved, renamed or retired. |
| `name` | `string` | no | `add`: the new term's name. `merge`: a waiting name, in place of `term`. |
| `means` | `string` | no | `add`: what belongs under it, in one sentence. |
| `into` | `string` | no | `merge`: the key of the term that takes its records. |
| `under` | `string` | no | `add`, `move`: the key of the term above. Left out: at the top. |
| `label` | `string` | no | `rename`: the new name. |
| `reason` | `string` | no | Why, for the person who decides. |

Each item of `terms`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The term's id. |
| `label` | `string` | yes | Its label before the change, or after. |
| `what` | `"added" \| "deleted" \| "merged" \| "retired" \| "restored" \| "renamed" \| "moved" \| "edited"` | yes | What happened to the term. |
| `to` | `string \| null` | yes | The new label of a renamed term; the term a merged one went into; the term above a moved one. |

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

### `POST /v1/vocabularies/{id}/changes/{changeId}/drop`

Say no to a change that a vocabulary's check proposed. The list stays as it is, and the next check looks again. With `validateOnly: true` it answers whether it would be refused, writing nothing.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |
| `changeId` | `string` | yes | The change's id. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `validateOnly` | `boolean` | no | Check this and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `id`, `vocabulary`, `state`, `source`, `version`, `needsPerson`, `proposed`, `terms`, `moved`, `by`, `byName`, `canUndo`, `createdAt`, `decidedAt`, `undoneAt`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The change's id. |
| `vocabulary` | `string` | yes | The vocabulary's key. |
| `state` | `"planned" \| "applied" \| "undone" \| "dropped" \| "stale"` | yes | `planned`: it waits for a person. `applied`: the list has it. `undone`: it was taken back. `dropped`: a person said no. `stale`: the list changed before anyone answered. |
| `source` | `"person" \| "api" \| "document" \| "rule" \| "formula" \| "flow" \| "model" \| "user" \| "followed"` | yes | Who made or proposed it: a `person`, the `api`, a project `document`, the vocabulary's own check by its `rule`, a `formula` or a `flow`, an end `user` of the product, or the `followed` list this one copies. |
| `version` | `integer \| null` | yes | The list's version once it was made. Null before that. |
| `needsPerson` | `boolean` | yes | It changes more than a third of the list, so it waits whatever `apply` says. |
| `proposed` | `object[] \| null` | yes | What a check proposed, each naming terms by key. Null for an edit. |
| `terms` | `object[]` | yes | Each term the change touched. Empty until it is made. |
| `moved` | `integer` | yes | How many records it took to another term. |
| `by` | `string \| null` | yes | Who made it: `user:<id>`, `key:<id>` or a part of Kipory. |
| `byName` | `string \| null` | yes | That person's or key's name, in the list of changes. Null for a part of Kipory, or when it is not known. |
| `canUndo` | `boolean` | yes | In the list of changes: it is made, and no later change stands on its terms. False in every other answer. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `decidedAt` | `string \| null` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `undoneAt` | `string \| null` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

Each item of `proposed`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `change` | `"add" \| "merge" \| "move" \| "rename" \| "retire"` | yes | What happens to the term. It says which other fields count. |
| `term` | `string` | no | The key of the term that is merged away, moved, renamed or retired. |
| `name` | `string` | no | `add`: the new term's name. `merge`: a waiting name, in place of `term`. |
| `means` | `string` | no | `add`: what belongs under it, in one sentence. |
| `into` | `string` | no | `merge`: the key of the term that takes its records. |
| `under` | `string` | no | `add`, `move`: the key of the term above. Left out: at the top. |
| `label` | `string` | no | `rename`: the new name. |
| `reason` | `string` | no | Why, for the person who decides. |

Each item of `terms`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The term's id. |
| `label` | `string` | yes | Its label before the change, or after. |
| `what` | `"added" \| "deleted" \| "merged" \| "retired" \| "restored" \| "renamed" \| "moved" \| "edited"` | yes | What happened to the term. |
| `to` | `string \| null` | yes | The new label of a renamed term; the term a merged one went into; the term above a moved one. |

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

### `POST /v1/vocabularies/{id}/changes/{changeId}/undo`

Take back one version of a vocabulary's list: its terms, and the records it moved, are as they were before. Records a person filed since keep their terms. Refused (409) when a later version stands on it: undo that one first. With `validateOnly: true` it answers whether it would be refused, writing nothing.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |
| `changeId` | `string` | yes | The change's id. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `validateOnly` | `boolean` | no | Check this and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `id`, `vocabulary`, `state`, `source`, `version`, `needsPerson`, `proposed`, `terms`, `moved`, `by`, `byName`, `canUndo`, `createdAt`, `decidedAt`, `undoneAt`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The change's id. |
| `vocabulary` | `string` | yes | The vocabulary's key. |
| `state` | `"planned" \| "applied" \| "undone" \| "dropped" \| "stale"` | yes | `planned`: it waits for a person. `applied`: the list has it. `undone`: it was taken back. `dropped`: a person said no. `stale`: the list changed before anyone answered. |
| `source` | `"person" \| "api" \| "document" \| "rule" \| "formula" \| "flow" \| "model" \| "user" \| "followed"` | yes | Who made or proposed it: a `person`, the `api`, a project `document`, the vocabulary's own check by its `rule`, a `formula` or a `flow`, an end `user` of the product, or the `followed` list this one copies. |
| `version` | `integer \| null` | yes | The list's version once it was made. Null before that. |
| `needsPerson` | `boolean` | yes | It changes more than a third of the list, so it waits whatever `apply` says. |
| `proposed` | `object[] \| null` | yes | What a check proposed, each naming terms by key. Null for an edit. |
| `terms` | `object[]` | yes | Each term the change touched. Empty until it is made. |
| `moved` | `integer` | yes | How many records it took to another term. |
| `by` | `string \| null` | yes | Who made it: `user:<id>`, `key:<id>` or a part of Kipory. |
| `byName` | `string \| null` | yes | That person's or key's name, in the list of changes. Null for a part of Kipory, or when it is not known. |
| `canUndo` | `boolean` | yes | In the list of changes: it is made, and no later change stands on its terms. False in every other answer. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `decidedAt` | `string \| null` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `undoneAt` | `string \| null` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

Each item of `proposed`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `change` | `"add" \| "merge" \| "move" \| "rename" \| "retire"` | yes | What happens to the term. It says which other fields count. |
| `term` | `string` | no | The key of the term that is merged away, moved, renamed or retired. |
| `name` | `string` | no | `add`: the new term's name. `merge`: a waiting name, in place of `term`. |
| `means` | `string` | no | `add`: what belongs under it, in one sentence. |
| `into` | `string` | no | `merge`: the key of the term that takes its records. |
| `under` | `string` | no | `add`, `move`: the key of the term above. Left out: at the top. |
| `label` | `string` | no | `rename`: the new name. |
| `reason` | `string` | no | Why, for the person who decides. |

Each item of `terms`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The term's id. |
| `label` | `string` | yes | Its label before the change, or after. |
| `what` | `"added" \| "deleted" \| "merged" \| "retired" \| "restored" \| "renamed" \| "moved" \| "edited"` | yes | What happened to the term. |
| `to` | `string \| null` | yes | The new label of a renamed term; the term a merged one went into; the term above a moved one. |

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

### `POST /v1/vocabularies/{id}/check`

Look at a vocabulary's list now instead of at its own time: which waiting names join and which terms leave, by its `size`. The changes are made or proposed as `apply` says. With `validateOnly: true` it only answers what a check would do. A check that cannot be done is 409, and says why.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `validateOnly` | `boolean` | no | Look, and change and propose nothing: the answer says what a check would do. A flow that keeps the list runs, and its run is charged as any is. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `outcome` | `"nothing" \| "proposed" \| "applied"` | yes | `applied`: the list has the changes. `proposed`: they wait for a person, new names in the list of waiting names. `nothing`: there was nothing to change, or these very changes were turned down before. |
| `changes` | `object[]` | yes | What the check came to, in the order it is made. |
| `needsPerson` | `boolean` | yes | More than a third of the list changes, so a person decides. |

Each item of `changes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `change` | `"add" \| "merge" \| "move" \| "rename" \| "retire"` | yes | What happens to the term. It says which other fields count. |
| `term` | `string` | no | The key of the term that is merged away, moved, renamed or retired. |
| `name` | `string` | no | `add`: the new term's name. `merge`: a waiting name, in place of `term`. |
| `means` | `string` | no | `add`: what belongs under it, in one sentence. |
| `into` | `string` | no | `merge`: the key of the term that takes its records. |
| `under` | `string` | no | `add`, `move`: the key of the term above. Left out: at the top. |
| `label` | `string` | no | `rename`: the new name. |
| `reason` | `string` | no | Why, for the person who decides. |

### `GET /v1/vocabularies/{id}/followers`

The projects whose lists follow this one. Look here before you end its offer or offer it to fewer: each one it does not reach any more keeps its terms as its own.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `followers` | `object[]` | yes | The lists of other projects that follow this one. |

Each item of `followers`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The other project's slug. |
| `vocabulary` | `string` | yes | The key of its vocabulary. |
| `name` | `string` | yes | The project's name. |
| `label` | `string` | yes | Its list's display text. |
| `within` | `string \| null` | yes | The nearest organization that holds both projects. An offer to one below it does not reach this follower. |

### `GET /v1/vocabularies/{id}/names`

The names that records asked for and this vocabulary does not have, those most records ask for first. They wait here while `grow` is on; `state` reads the ones already answered.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `state` | `"waiting" \| "accepted" \| "dismissed"` | no | Which names. `waiting` when left out. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `names` | `object[]` | yes | Those most records ask for first, at most 500. |

Each item of `names`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The name's id. |
| `vocabulary` | `string` | yes | The vocabulary's key. |
| `name` | `string` | yes | The name, as it was first asked for. |
| `means` | `string \| null` | yes | What would belong under it, in the asker's words. |
| `state` | `"waiting" \| "accepted" \| "dismissed"` | yes | `waiting`; `accepted`, once it is a term or another name of one; or `dismissed`, and then no record asks for it again. |
| `under` | `object \| null` | yes | The term it would stand under. Null: at the top. |
| `near` | `object \| null` | yes | A term that may mean the same. Such a name is never added without a person or the project's own flow. |
| `term` | `object \| null` | yes | Once accepted: the term its records are filed under. |
| `records` | `integer` | yes | How many records ask for it now. |
| `suggestedBy` | `string[]` | yes | The slugs of the projects following this list whose people suggested it. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

### `POST /v1/vocabularies/{id}/names/{nameId}`

Answer a waiting name: make it a term (`as: term`), another name of a term (`other-name`), or dismiss it (`dismissed`). Once it is in the list, the records that asked for it are filed under it without asking a model again. With `validateOnly: true` it answers whether it would be refused, writing nothing.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |
| `nameId` | `string` | yes | The waiting name's id. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `as` | `"term" \| "other-name" \| "dismissed" \| "waiting"` | yes | `term`: add it to the list. `other-name`: it is another name of the term `termId`. `dismissed`: no record asks for it again. `waiting`: take back a dismissal. |
| `termId` | `string` | no | With `other-name`: the term it names. |
| `label` | `string` | no | With `term`: a better label. The asked name stays another name of it. |
| `means` | `string` | no | With `term`: what belongs under it, in one sentence. |
| `parentTermId` | `string \| null` | no | With `term`: the term it stands under, or null for the top. Left out: where the name says. |
| `validateOnly` | `boolean` | no | Check this decision and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `id`, `vocabulary`, `name`, `means`, `state`, `under`, `near`, `term`, `records`, `suggestedBy`, `createdAt`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The name's id. |
| `vocabulary` | `string` | yes | The vocabulary's key. |
| `name` | `string` | yes | The name, as it was first asked for. |
| `means` | `string \| null` | yes | What would belong under it, in the asker's words. |
| `state` | `"waiting" \| "accepted" \| "dismissed"` | yes | `waiting`; `accepted`, once it is a term or another name of one; or `dismissed`, and then no record asks for it again. |
| `under` | `object \| null` | yes | The term it would stand under. Null: at the top. |
| `near` | `object \| null` | yes | A term that may mean the same. Such a name is never added without a person or the project's own flow. |
| `term` | `object \| null` | yes | Once accepted: the term its records are filed under. |
| `records` | `integer` | yes | How many records ask for it now. |
| `suggestedBy` | `string[]` | yes | The slugs of the projects following this list whose people suggested it. |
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

### `GET /v1/vocabularies/{id}/picks`

What Kipory's own choice answered for the last records filed in this vocabulary: the term, how sure it was, and whether the record was filed under it. A record left without a term because the choice was less sure than `fileFrom` is here too, which `unsure` does not show. Read it to set `fileFrom` and `sureFrom`. Records a person chose for, and choices a flow made, are left out.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `limit` | `integer` | no | How many records, the last filed first. There is no cursor. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `records` | `object[]` | yes | The records, the last filed first. |

Each item of `records`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `recordId` | `string` | yes | The record's id. |
| `table` | `string` | yes | The key of the record's table. |
| `identity` | `object` | yes | What to call it. |
| `term` | `object \| null` | yes | The term it chose, whether or not the record was filed under it. Null when none fitted. |
| `score` | `number` | yes | How sure it was, 0 to 1. 0 when no term fitted. |
| `filed` | `boolean` | yes | Whether the record is filed under that term. |

### `GET /v1/vocabularies/{id}/suggestions`

The terms this project suggested for the list this vocabulary follows, the newest first, each with the answer it got there. Empty for a list that follows none.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `suggestions` | `object[]` | yes | The newest first, at most 200. |

Each item of `suggestions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The suggestion's id. |
| `name` | `string` | yes | The name, as it was first asked for there. |
| `means` | `string \| null` | yes | What would belong under it. |
| `state` | `"waiting" \| "accepted" \| "dismissed"` | yes | `waiting` for that project; `accepted`, once the list has it; or `dismissed`: it was turned down. |
| `term` | `object \| null` | yes | Once accepted: the term it became, or that has it as another name. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

### `POST /v1/vocabularies/{id}/suggestions`

Suggest a term for the list this vocabulary follows. It waits there with the names that records ask for (`GET /v1/vocabularies/{id}/names`), and that project decides; once it is a term, it arrives here with the next copy. Only the name, what it means and the term above it are sent. A name that was turned down before answers `dismissed`. With `validateOnly: true` it answers whether it would be refused, writing nothing.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `name` | `string` | yes | The term's name. |
| `means` | `string` | no | What belongs under it, in one sentence. |
| `parentTermId` | `string \| null` | no | The term of this vocabulary it would stand under. Left out: at the top. |
| `validateOnly` | `boolean` | no | Check this suggestion and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `id`, `name`, `means`, `state`, `term`, `createdAt`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The suggestion's id. |
| `name` | `string` | yes | The name, as it was first asked for there. |
| `means` | `string \| null` | yes | What would belong under it. |
| `state` | `"waiting" \| "accepted" \| "dismissed"` | yes | `waiting` for that project; `accepted`, once the list has it; or `dismissed`: it was turned down. |
| `term` | `object \| null` | yes | Once accepted: the term it became, or that has it as another name. |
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

### `POST /v1/vocabularies/{id}/terms`

Create terms under this vocabulary — one or up to 500 — as top terms, all under one `parentTermId`, or as a tree in one call: `under` names the `code` of the row a term stands under. Or load a whole ready-made list with `readyMade` (`GET /v1/vocabularies/ready-made`). A term that says what it `means` is filed far better. A `key` you send is honoured; omitted, it is derived from the label. A key the vocabulary already holds is reused and reported `existed` with the label and status it carries (a seed never relabels or revives it), so re-sending a grown list is safe. With `validateOnly: true` it answers each row's key and outcome, writing nothing. To rename, archive, merge or delete one term: `/v1/terms/{id}`. To state the vocabulary's WHOLE term list, removals included: its `terms` in `POST /v1/projects/{nodeId}/document` (preview it with `/plan`).

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `parentTermId` | `string \| null` | no | The term of this vocabulary every row without `under` goes under. Left out or null: they are top terms. |
| `terms` | `object[]` | no | The terms to create, up to 500 per call. Seed a larger vocabulary in successive calls — this endpoint is idempotent, so re-sending a list you have grown is safe. |
| `readyMade` | `"iab-content"` | no | In place of `terms`: load a whole ready-made list, one of `GET /v1/vocabularies/ready-made`. Loaded again, it adds only the terms the vocabulary does not have. |
| `validateOnly` | `boolean` | no | Check this batch and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `vocabulary`, `parentTermId`, `results`, `created`, `existed`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `vocabulary` | `string` | yes | The vocabulary the terms were seeded into. |
| `parentTermId` | `string \| null` | yes | The parent they were nested under, or null for top-level. |
| `results` | `object[]` | yes | One entry per submitted term, in the order you sent them. |
| `created` | `integer` | yes | How many terms were newly inserted. |
| `existed` | `integer` | yes | How many already existed and were reused. |

Each item of `results`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The term's key. |
| `label` | `string` | yes | The label the term carries: the one sent when `created`, the stored one when `existed` — which may differ from what was sent (a seed never relabels; `PATCH /v1/terms/{id}` does). |
| `status` | `"active" \| "archived"` | yes | The status the term carries: `active` when `created`; when `existed`, the stored one — an `archived` term was not revived by the seed (`PATCH /v1/terms/{id}` with `status: "active"` restores it). |
| `termId` | `string` | yes | Id of the term, whether created now or reused. |
| `outcome` | `"created" \| "existed"` | yes | `created` means this call inserted it; `existed` means the key was already there and was reused. `existed` is a normal success, not a partial failure. |

Shape 2, with `ok`, `diagnostics`, `complete`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `ok` | `boolean` | yes | Whether this body would be accepted. False exactly when some finding below has `severity: "error"`. ⚠️ TRUE IS NOT A GUARANTEE OF A SUCCESSFUL WRITE: a uniqueness rule can still refuse it when another write lands first. Read it as a snapshot, and read `complete` beside it. |
| `diagnostics` | `object[]` | yes | Every finding, errors and warnings together, worst first. An empty list with `ok: true` means every rule that could be evaluated passed. |
| `complete` | `boolean` | yes | Whether every rule ran. False means checking stopped early because an earlier finding made the later rules unanswerable — fix what is listed and validate again, because more may appear. ⚠️ A SHORTER LIST IS NOT A HEALTHIER DRAFT. |
| `derived` | `object` | no | What the write WOULD have computed. Present whenever the batch was coherent enough to derive it, which is not the same as `ok`. |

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

### `GET /v1/vocabularies/{id}/unsure`

The records that a model filed in this vocabulary with a score below its `sureFrom` and that nobody looked at, with the terms they got. Filing one by hand (`PUT /v1/records/{id}/vocabularies/{vocabularyKey}`), with the same terms or others, takes it off this list.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `limit` | `integer` | no | How many records, the least sure first. There is no cursor. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `records` | `object[]` | yes | The records, the least sure first. |

Each item of `records`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `recordId` | `string` | yes | The record's id. |
| `table` | `string` | yes | The key of the record's table. |
| `identity` | `object` | yes | What to call it. |
| `terms` | `object[]` | yes | Every term it has in this vocabulary, the surest first. |

### `GET /v1/vocabularies/flows`

List the project's own flows that fit one place of a vocabulary, each with the parameters it takes. `for=pick`: they take `record` and `terms`, answer `filing`, and are named in a table's `uses.vocabularies.<key>.pick.flow`. `for=upkeep`: they take `terms` and `waiting`, answer `changes`, and are named in a vocabulary's `size.keep.flow`. None saves anything itself: Kipory does.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose fitting flows you want. |
| `for` | `"pick" \| "upkeep"` | yes | `pick`: flows that choose a record's terms. `upkeep`: flows that decide which terms a list keeps. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flows` | `object[]` | yes | The project's flows that fit the place and save nothing themselves, by label. |

Each item of `flows`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The flow's id. |
| `key` | `string` | yes | The flow's key: what a table's `uses.vocabularies.<key>.pick.flow`, or a vocabulary's `size.keep.flow`, names. |
| `label` | `string` | yes | The flow's display text. |
| `paramsSchema` | `unknown` | no | The JSON Schema of the flow's `params` input, or null when it takes none. |

### `GET /v1/vocabularies/inbox`

Everything that waits for a person in a project's vocabularies: names that records asked for and no list has, the change each list's own check proposes, how many filings the model was unsure of, and checks that failed. A vocabulary with nothing to look at is left out.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `total` | `integer` | yes | Names and proposals that wait. Unsure filings are not counted. |
| `vocabularies` | `object[]` | yes | The vocabularies with something to look at. |

Each item of `vocabularies`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id. |
| `key` | `string` | yes | The vocabulary's key. |
| `label` | `string` | yes | The vocabulary's label. |
| `names` | `object[]` | yes | The names most records ask for, at most 20. |
| `namesTotal` | `integer` | yes | How many names wait in all. |
| `proposal` | `object \| null` | yes | The change its check proposes, if one waits. |
| `unsure` | `integer` | yes | Records a model filed with a score below the vocabulary's `sureFrom` and nobody looked at. |
| `checkError` | `string \| null` | yes | Why its last check failed. It is tried again by itself. |
| `stoppedFollowing` | `object \| null` | yes | The list it followed until that ended by itself. Its terms stayed and are this project's own since. Null: nothing to tell; send null in a PATCH once it was read. |

### `GET /v1/vocabularies/offered`

List the vocabularies a project may follow: those that other projects offer to an organization above it. Create one here with `follows` and it copies that list, now and whenever it changes there. `levels` are the organizations this project can offer a list of its own to (`offeredTo`).

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project that would follow one. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `levels` | `object[]` | yes | The organizations above this project, the nearest first: how far it can offer a list of its own. |
| `vocabularies` | `object[]` | yes | The lists other projects of the organization offer. State `project` and `vocabulary` of one as `follows` on a create. |

Each item of `levels`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The organization's id: an `offeredTo`. |
| `name` | `string` | yes | The organization's name. |
| `projects` | `integer` | yes | How many other projects are below it. |

Each item of `vocabularies`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The other project's slug. |
| `vocabulary` | `string` | yes | The key of its vocabulary. |
| `label` | `string` | yes | Its display text. |
| `description` | `string \| null` | yes | What the terms are about, in a sentence. Whoever picks among them reads it. |
| `terms` | `integer` | yes | How many terms it has. |

### `GET /v1/vocabularies/ready-made`

List the ready-made lists a vocabulary can start from, each with what it is about, its size, and who publishes it under which licence. Load one with `POST /v1/vocabularies/{id}/terms` and `readyMade`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project that asks. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `lists` | `object[]` | yes | Every list there is. |

Each item of `lists`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `"iab-content"` | yes | What a load names it by. |
| `label` | `string` | yes | What it is called. |
| `description` | `string` | yes | What its terms are about. |
| `terms` | `integer` | yes | How many terms it has. |
| `source` | `object` | yes | Where it comes from. A product that shows the list to others owes its publisher this credit. |
