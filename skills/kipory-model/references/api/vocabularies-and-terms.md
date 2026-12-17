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
| `POST` | [`/v1/vocabularies/{id}/terms`](#post-v1-vocabularies-id-terms) |  |
| `GET` | [`/v1/vocabularies/resolvers`](#get-v1-vocabularies-resolvers) |  |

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
| `parentId` | `string \| null` | yes | Parent term, for a hierarchical vocabulary. Null for a top-level vocabulary or for a root term. |
| `parentKey` | `string \| null` | yes | Parent's key, hydrated on the LIST read only. Null on single-term mutation responses even when `parentId` is set — absence here does not mean the term has no parent. |
| `parentLabel` | `string \| null` | yes | Parent's label, hydrated on the LIST read only. See `parentKey`. |
| `aliasOfId` | `string \| null` | yes | Set when this term was MERGED into another: it survives as an alias pointing at the canonical term, its records moved onto that term. Null for a normal term. |
| `aliasOfKey` | `string \| null` | yes | Canonical term's key, hydrated on the LIST read only. |
| `aliasOfLabel` | `string \| null` | yes | Canonical term's label, hydrated on the LIST read only. |
| `version` | `integer` | yes | The term's optimistic lock. Send it back on `PATCH /v1/terms/{id}` and `POST /v1/terms/{id}/merge`; a write that changed the term since answers 409 `VERSION_CONFLICT`. Bumped by every author write to the label, status, parent or alias — never by ingest matching the term. |
| `status` | `"active" \| "candidate" \| "archived"` | yes | `active` when the term is part of its vocabulary; `candidate` when ingest minted it onto the record that proposed it but it is NOT yet in the vocabulary (patch it to `active` to admit it); `archived` when withdrawn from use without being deleted. |
| `createdBy` | `"llm" \| "operator" \| "user"` | yes | Who introduced the term: an operator, an end user, or the model during ingest. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `assignmentCount` | `integer` | no | `expand=usage` — records assigned this term, live and archived. Absent unless asked for. |
| `childCount` | `integer` | no | `expand=usage` — terms directly beneath this one. Absent unless asked for. |
| `aliasedByCount` | `integer` | no | `expand=usage` — terms merged INTO this one, i.e. aliases pointing here. Absent unless asked for. |
| `deleteRefusal` | `object \| null` | no | `expand=usage` — why `DELETE /v1/terms/{id}` would refuse this term right now; null when it would be accepted — though the delete also needs the ADMIN role and a project that is not retired. Absent unless asked for — absent is NOT deletable. A reference landing between this read and the delete still refuses it, as `TERM_DELETE_RACE`. |

Each item of `findings`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"dangling-alias" \| "orphan-parent" \| "unattached" \| "duplicate"` | yes | `dangling-alias` — a merged term whose canonical term this project does not hold, so it redirects to nothing. `orphan-parent` — a term whose `parentId` names a term this project does not hold. `unattached` — a term in a vocabulary that nests under another, standing under no parent (no design write can produce it). `duplicate` — canonical terms of one vocabulary and one parent whose labels slugify to the same value, the platform's own label identity. |
| `vocabulary` | `string` | yes | Key of the vocabulary the named terms belong to. |
| `termIds` | `string[]` | yes | The terms this finding names. A `duplicate` finding is ONE colliding group — every id in it slugifies alike — so a vocabulary with two colliding pairs sends two findings. Every other kind is one finding per vocabulary. |

### `PATCH /v1/terms/{id}`

Rename a term (`label`, which re-embeds it for search), set its labels in other languages (`labels`) or its attribute values (`attributes`, checked against the vocabulary's `termAttributes`), archive it (`status: archived`), or restore or admit it (`status: active`) — both in one call is one write. Requires the `version` you last read; a stale one answers 409 `VERSION_CONFLICT`. Restoring a merged alias is refused (409). With `validateOnly: true` it answers whether the patch would be accepted, writing and embedding nothing. To fold one term into another use `POST /v1/terms/{id}/merge`; to remove an unused one, `DELETE /v1/terms/{id}`; to state a vocabulary's whole term list, its `terms` in `POST /v1/projects/{nodeId}/document`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The term's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `label` | `string` | no | Rename the term. A rename re-embeds it for search; a status change alone does not. |
| `labels` | `object` | no | Replace the term's labels in other languages, whole: a language tag (`he`, `pt-BR`) to text. `{}` removes them. Not re-embedded for search. |
| `attributes` | `object` | no | Replace the term's attribute values, whole, checked against its vocabulary's `termAttributes`. `{}` removes them. |
| `status` | `"active" \| "archived"` | no | Change the term's status. `active` both RESTORES an archived term and ADMITS a candidate one into the vocabulary; `archived` withdraws it; restoring or admitting one asks for every required attribute, held or given in `attributes` beside it. `candidate` is not settable — it is where minting puts a term, not a state you move one into. Does not touch the term's entry in the search index. |
| `version` | `integer` | yes | The term's `version` as you last read it. REQUIRED: the patch is refused with 409 `VERSION_CONFLICT` if the term changed since. |
| `validateOnly` | `boolean` | no | Check this patch against the stored term and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve, a `version` the row has moved past — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `term`, `reembedWarning`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `term` | `object` | yes | The term as it now stands. |
| `reembedWarning` | `string \| null` | yes | Non-null when the term was SAVED but its search vector could not be updated. The write succeeded — the row is authoritative — but search will find this term by its old wording until it is re-embedded. |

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

Merge this term INTO `targetTermId`: it survives as an alias of the target, its text still resolving — to the target. Every record that carries this term carries the target instead, moved in the same write, so the alias is left with no assignments. Keep it while any record's source value, or any caller's `term=` filter, still spells its key: that text reaches the target only through the alias row, and once the alias is deleted it resolves to nothing. The target must be an active, canonical term of the same vocabulary and parent. Requires this term's `version` as you last read it; a stale one answers 409 `VERSION_CONFLICT`. There is no undo. To rename instead use `PATCH /v1/terms/{id}`; to remove an unused term, `DELETE /v1/terms/{id}`.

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
| `reembedWarning` | `string \| null` | yes | Non-null when the merge was SAVED but the search vector was not updated. ⚠️ The absorbed term then keeps winning searches against the term that absorbed it, so the merge is invisible to search until a later write touches it. |

### `GET /v1/vocabularies`

List a project's vocabularies — the classification dimensions its records carry — optionally one by `key`, each with the `version` its PATCH takes. `expand` adds per-vocabulary `stats`, `samples`, `readiness` and `wiring`, or the whole substrate's `validator` verdict. The same rows ride `GET /v1/bootstrap`; the authored configuration, terms included, is the vocabularies section of `GET /v1/projects/{nodeId}/document`. A vocabulary's terms: `GET /v1/terms?vocabularyKey=`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose vocabularies to list. Required. |
| `key` | `string` | no | Return only the vocabulary with this exact key. |
| `expand` | `string` | no | Optional expansions, comma-separated. One or more of: stats, samples, validator, readiness, wiring. Each adds a computed field to the response and may cost extra queries, so ask only for what you will read. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `vocabularies` | `object[]` | yes | The project's vocabularies, unpaginated. |
| `validator` | `object \| null` | no | A consistency check across the whole vocabulary, present only when you pass `expand=validator`. **Null means the check could not run — that is `unknown`, not `healthy`.** |

Each item of `vocabularies`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of the vocabulary — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | The vocabulary's key within its project, unique there. Renameable by ADMIN (`PATCH /v1/vocabularies/{id}` with `key`): its terms, their assignments and every reference move with it. |
| `label` | `string` | yes | Display text. Editable — changing it touches nothing but this string. |
| `cardinality` | `"one" \| "many"` | yes | How many terms one record may carry in this vocabulary — exactly one, or any number. Fixed when the vocabulary is created. |
| `termAttributes` | `object[]` | yes | The attributes this vocabulary's terms carry, such as a `group`. Each term's values are checked against it. Removing one removes its values from every term, and changing its type removes the values archived terms hold that no longer fit; both need ADMIN. |
| `parent` | `string \| null` | yes | Key of the vocabulary this one nests under, or null when it stands alone. |
| `mint` | `"none" \| "active" \| "candidate"` | yes | What happens to a value this vocabulary has never seen. `none` drops it and reports it unresolved. `active` mints a term you can match against immediately. `candidate` mints one that stays attached to the record that proposed it but out of the vocabulary until you activate it. |
| `matching` | `"exact" \| "semantic"` | yes | How this vocabulary finds a term you already have. `exact` matches the slugified value and nothing else. `semantic` searches the vocabulary's own terms by meaning, so `ML` can find `machine-learning`; it needs a resolver flow bound. |
| `proposal` | `object \| null` | yes | Settings for how new terms are proposed during ingest. |
| `resolverFlowId` | `string \| null` | yes | The flow that searches this vocabulary for a matching term, or null when none is bound. Required by `matching: semantic` and unused by `exact`; a semantic vocabulary is bound to a platform default at creation. Binding one does NOT change `mint` — the flow reports what it found, and `mint` decides what may be done about a miss. |
| `resolutionParams` | `unknown` | no | Parameters passed to that resolver flow, if any. |
| `createdBy` | `string` | yes | Who created the vocabulary. |
| `version` | `integer` | yes | Increments on every write. Send it back on a PATCH to be refused with 409 if someone else edited the vocabulary in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `lastResolvedAt` | `string \| null` | yes | When a value for this vocabulary was last written to a record. **Null means never observed, which is not the same as never used** — a vocabulary that predates this being recorded reads null however busy it has been, and fills in on its first resolution after that. A preview run does not count: this tracks values that actually landed. |
| `stats` | `object` | no | Term counts, present only when you pass `expand=stats`. Derived from the terms themselves, not stored on the vocabulary. |
| `samples` | `string[]` | no | Up to four example term labels, present only when you pass `expand=samples`. |
| `readiness` | `object` | no | Whether the vocabulary is actually working, present only when you pass `expand=readiness`. Costs two extra queries for the whole list, not per vocabulary. |
| `wiring` | `object[]` | no | Every flow node in this project that feeds the vocabulary, present only when you pass `expand=wiring`. An EMPTY list means no node's configuration names this vocabulary — which is weaker than "nothing fills it": a `vocabulary.resolve` step can still pick the vocabulary up from a slot it discovers at run time, and that path names no vocabulary to scan for. A node whose configuration does not parse contributes nothing. |

### `POST /v1/vocabularies`

Create one vocabulary. With `validateOnly: true` it answers whether the vocabulary would be created and the readiness it would be born in, writing nothing. Add its terms with `POST /v1/vocabularies/{id}/terms`. Several vocabularies at once, with their terms: the vocabularies section of `POST /v1/projects/{nodeId}/document` (preview it with `/plan`).

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project that will own the vocabulary. |
| `key` | `string` | yes | The vocabulary's key, unique within the project. Renameable later, with its terms (`PATCH /v1/vocabularies/{id}` with `key`). camelCase letters and digits starting with a lowercase letter, like `personRole`, up to 64 characters. |
| `label` | `string` | yes | Display text. Editable later with PATCH; the rest of a vocabulary's settings are fixed at creation. |
| `cardinality` | `"one" \| "many"` | yes | How many terms one record may carry in this vocabulary — exactly one, or any number. Fixed when the vocabulary is created. |
| `termAttributes` | `object[]` | no | The attributes this vocabulary's terms carry, such as a `group`: each a key, a type (`text`, `number`, `boolean`) and whether every term must give it. Omit for none. |
| `parent` | `string \| null` | no | Key of a vocabulary to nest this one under. Omit or pass null for a top-level vocabulary. Permanent. |
| `mint` | `"none" \| "active" \| "candidate"` | no | Defaults to `active` when omitted. |
| `matching` | `"exact" \| "semantic"` | no | Defaults to `semantic` when omitted. |
| `proposal` | `object \| null` | no | How ingest may propose new terms for this vocabulary. Omit for the default behaviour. |
| `resolverFlowId` | `string \| null` | no | The flow that searches this vocabulary for a term matching a proposed value. Three distinct choices: OMIT and a `matching: semantic` vocabulary is bound to the platform's default resolver for you; pass null to create it unbound; pass a flow id to bind that one. The id is not checked here — the resolver validates its own inputs when it runs. |
| `resolutionParams` | `object \| null` | no | Parameters for the resolver this vocabulary is bound to — the one `resolverFlowId` names, or the platform's default when it is omitted. Omit it to take that resolver's defaults; null stores none. A bag the resolver does not take is refused 422 naming each key, and a bag sent where no resolver is bound (`matching: exact`, or `resolverFlowId: null`) is refused 422 too. |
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
| `cardinality` | `"one" \| "many"` | yes | How many terms one record may carry in this vocabulary — exactly one, or any number. Fixed when the vocabulary is created. |
| `termAttributes` | `object[]` | yes | The attributes this vocabulary's terms carry, such as a `group`. Each term's values are checked against it. Removing one removes its values from every term, and changing its type removes the values archived terms hold that no longer fit; both need ADMIN. |
| `parent` | `string \| null` | yes | Key of the vocabulary this one nests under, or null when it stands alone. |
| `mint` | `"none" \| "active" \| "candidate"` | yes | What happens to a value this vocabulary has never seen. `none` drops it and reports it unresolved. `active` mints a term you can match against immediately. `candidate` mints one that stays attached to the record that proposed it but out of the vocabulary until you activate it. |
| `matching` | `"exact" \| "semantic"` | yes | How this vocabulary finds a term you already have. `exact` matches the slugified value and nothing else. `semantic` searches the vocabulary's own terms by meaning, so `ML` can find `machine-learning`; it needs a resolver flow bound. |
| `proposal` | `object \| null` | yes | Settings for how new terms are proposed during ingest. |
| `resolverFlowId` | `string \| null` | yes | The flow that searches this vocabulary for a matching term, or null when none is bound. Required by `matching: semantic` and unused by `exact`; a semantic vocabulary is bound to a platform default at creation. Binding one does NOT change `mint` — the flow reports what it found, and `mint` decides what may be done about a miss. |
| `resolutionParams` | `unknown` | no | Parameters passed to that resolver flow, if any. |
| `createdBy` | `string` | yes | Who created the vocabulary. |
| `version` | `integer` | yes | Increments on every write. Send it back on a PATCH to be refused with 409 if someone else edited the vocabulary in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `lastResolvedAt` | `string \| null` | yes | When a value for this vocabulary was last written to a record. **Null means never observed, which is not the same as never used** — a vocabulary that predates this being recorded reads null however busy it has been, and fills in on its first resolution after that. A preview run does not count: this tracks values that actually landed. |
| `stats` | `object` | no | Term counts, present only when you pass `expand=stats`. Derived from the terms themselves, not stored on the vocabulary. |
| `samples` | `string[]` | no | Up to four example term labels, present only when you pass `expand=samples`. |
| `readiness` | `object` | no | Whether the vocabulary is actually working, present only when you pass `expand=readiness`. Costs two extra queries for the whole list, not per vocabulary. |
| `wiring` | `object[]` | no | Every flow node in this project that feeds the vocabulary, present only when you pass `expand=wiring`. An EMPTY list means no node's configuration names this vocabulary — which is weaker than "nothing fills it": a `vocabulary.resolve` step can still pick the vocabulary up from a slot it discovers at run time, and that path names no vocabulary to scan for. A node whose configuration does not parse contributes nothing. |

Each item of `termAttributes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The attribute's key, as a row reads it: `group`. |
| `type` | `"text" \| "number" \| "boolean"` | yes | What its values are: `text`, `number` or `boolean`. |
| `required` | `boolean` | yes | Every term of the vocabulary must give it a value. |

Each item of `wiring`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flowId` | `string` | yes | Id of the flow the step belongs to. |
| `flowKey` | `string` | yes | That flow's key within the project. |
| `flowLabel` | `string` | yes | That flow's label (display text). |
| `stepKey` | `string` | yes | Key of the step that feeds the vocabulary, within its flow: with `flowId`, the step's address. |
| `kind` | `"extracted" \| "proposed" \| "fed"` | yes | How this step feeds the vocabulary. `extracted` — a `text.generate` step lists the vocabulary in `vocabularyFields`, so its value rides that step's structured answer. `proposed` — a `vocabulary.resolve` step lists it in `vocabularyKeys` with no value feeding it, so the step's own model call proposes values. `fed` — a `vocabulary.resolve` step reads its candidates from a value (`deterministic`) and makes no model call for it. |
| `field` | `string \| null` | yes | For `extracted`: the response field that carries the vocabulary's value. Null for the other kinds. |
| `slot` | `string \| null` | yes | For `fed`: the slot the candidates are read from. Null for the other kinds. |
| `declaredOnly` | `boolean` | yes | True when the step's response TYPE marks this vocabulary but the step's stored `vocabularyFields` does not carry it yet — declared, not extracted. Nothing reaches the vocabulary from this row until the step's `vocabularyFields` names it — nothing derives it from the type. Always false for `proposed` and `fed`. |
| `drift` | `string \| null` | yes | Set when this `extracted` step's stored `vocabularyFields` no longer matches the `$vocabulary` markers on its response type: one sentence naming what differs. The same sentence the save-time `LLM_GENERATE_VOCABULARY_FIELDS_DRIFTED` warning carries. Null when they agree, when the type carries no markers, and for `proposed` and `fed`. |

### `GET /v1/vocabularies/{id}`

Read one vocabulary by id, with the `version` its PATCH takes; `expand` adds its `stats`, `samples`, `readiness` and `wiring`. Every vocabulary of a project: `GET /v1/vocabularies?project=` or `GET /v1/bootstrap`. Its terms: `GET /v1/terms?vocabularyKey=`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expand` | `string` | no | Optional expansions, comma-separated. One or more of: stats, samples, validator, readiness, wiring. Each adds a computed field to the response and may cost extra queries, so ask only for what you will read. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of the vocabulary — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | The vocabulary's key within its project, unique there. Renameable by ADMIN (`PATCH /v1/vocabularies/{id}` with `key`): its terms, their assignments and every reference move with it. |
| `label` | `string` | yes | Display text. Editable — changing it touches nothing but this string. |
| `cardinality` | `"one" \| "many"` | yes | How many terms one record may carry in this vocabulary — exactly one, or any number. Fixed when the vocabulary is created. |
| `termAttributes` | `object[]` | yes | The attributes this vocabulary's terms carry, such as a `group`. Each term's values are checked against it. Removing one removes its values from every term, and changing its type removes the values archived terms hold that no longer fit; both need ADMIN. |
| `parent` | `string \| null` | yes | Key of the vocabulary this one nests under, or null when it stands alone. |
| `mint` | `"none" \| "active" \| "candidate"` | yes | What happens to a value this vocabulary has never seen. `none` drops it and reports it unresolved. `active` mints a term you can match against immediately. `candidate` mints one that stays attached to the record that proposed it but out of the vocabulary until you activate it. |
| `matching` | `"exact" \| "semantic"` | yes | How this vocabulary finds a term you already have. `exact` matches the slugified value and nothing else. `semantic` searches the vocabulary's own terms by meaning, so `ML` can find `machine-learning`; it needs a resolver flow bound. |
| `proposal` | `object \| null` | yes | Settings for how new terms are proposed during ingest. |
| `resolverFlowId` | `string \| null` | yes | The flow that searches this vocabulary for a matching term, or null when none is bound. Required by `matching: semantic` and unused by `exact`; a semantic vocabulary is bound to a platform default at creation. Binding one does NOT change `mint` — the flow reports what it found, and `mint` decides what may be done about a miss. |
| `resolutionParams` | `unknown` | no | Parameters passed to that resolver flow, if any. |
| `createdBy` | `string` | yes | Who created the vocabulary. |
| `version` | `integer` | yes | Increments on every write. Send it back on a PATCH to be refused with 409 if someone else edited the vocabulary in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `lastResolvedAt` | `string \| null` | yes | When a value for this vocabulary was last written to a record. **Null means never observed, which is not the same as never used** — a vocabulary that predates this being recorded reads null however busy it has been, and fills in on its first resolution after that. A preview run does not count: this tracks values that actually landed. |
| `stats` | `object` | no | Term counts, present only when you pass `expand=stats`. Derived from the terms themselves, not stored on the vocabulary. |
| `samples` | `string[]` | no | Up to four example term labels, present only when you pass `expand=samples`. |
| `readiness` | `object` | no | Whether the vocabulary is actually working, present only when you pass `expand=readiness`. Costs two extra queries for the whole list, not per vocabulary. |
| `wiring` | `object[]` | no | Every flow node in this project that feeds the vocabulary, present only when you pass `expand=wiring`. An EMPTY list means no node's configuration names this vocabulary — which is weaker than "nothing fills it": a `vocabulary.resolve` step can still pick the vocabulary up from a slot it discovers at run time, and that path names no vocabulary to scan for. A node whose configuration does not parse contributes nothing. |

Each item of `termAttributes`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The attribute's key, as a row reads it: `group`. |
| `type` | `"text" \| "number" \| "boolean"` | yes | What its values are: `text`, `number` or `boolean`. |
| `required` | `boolean` | yes | Every term of the vocabulary must give it a value. |

Each item of `wiring`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flowId` | `string` | yes | Id of the flow the step belongs to. |
| `flowKey` | `string` | yes | That flow's key within the project. |
| `flowLabel` | `string` | yes | That flow's label (display text). |
| `stepKey` | `string` | yes | Key of the step that feeds the vocabulary, within its flow: with `flowId`, the step's address. |
| `kind` | `"extracted" \| "proposed" \| "fed"` | yes | How this step feeds the vocabulary. `extracted` — a `text.generate` step lists the vocabulary in `vocabularyFields`, so its value rides that step's structured answer. `proposed` — a `vocabulary.resolve` step lists it in `vocabularyKeys` with no value feeding it, so the step's own model call proposes values. `fed` — a `vocabulary.resolve` step reads its candidates from a value (`deterministic`) and makes no model call for it. |
| `field` | `string \| null` | yes | For `extracted`: the response field that carries the vocabulary's value. Null for the other kinds. |
| `slot` | `string \| null` | yes | For `fed`: the slot the candidates are read from. Null for the other kinds. |
| `declaredOnly` | `boolean` | yes | True when the step's response TYPE marks this vocabulary but the step's stored `vocabularyFields` does not carry it yet — declared, not extracted. Nothing reaches the vocabulary from this row until the step's `vocabularyFields` names it — nothing derives it from the type. Always false for `proposed` and `fed`. |
| `drift` | `string \| null` | yes | Set when this `extracted` step's stored `vocabularyFields` no longer matches the `$vocabulary` markers on its response type: one sentence naming what differs. The same sentence the save-time `LLM_GENERATE_VOCABULARY_FIELDS_DRIFTED` warning carries. Null when they agree, when the type carries no markers, and for `proposed` and `fed`. |

### `PATCH /v1/vocabularies/{id}`

Relabel a vocabulary, rename its key, declare the attributes its terms carry (`termAttributes`), or change how it admits values (`mint`, `matching`, `proposal`, the resolver binding). A new `key` is a rename: its terms and their assignments keep their ids, the tables surfacing it and every reference move with it, it needs ADMIN, and the answer lists what moved and what breaks (`renames[]`). A rename that changes what the callers of an endpoint or table send or read is answered in `contractChanges`, and one that breaks them is refused (409 `CONTRACT_BREAK_NOT_ACCEPTED`) until `acceptBreaks` names each broken endpoint or table — only an admin of the project may accept (403 `CONTRACT_BREAK_FORBIDDEN` otherwise); a name the project does not have is 422. Requires the `version` you last read; a stale one answers 409 `VERSION_CONFLICT`. With `validateOnly: true` it answers whether the patch would be accepted and what it changes for callers (`contractChanges`, `permissions`), writing nothing. Its terms are written through `POST /v1/vocabularies/{id}/terms` and `/v1/terms/{id}`; several vocabularies at once, through the vocabularies section of `POST /v1/projects/{nodeId}/document` (preview it with `/plan`).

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
| `mint` | `"none" \| "active" \| "candidate" \| null` | no | Change what a value this vocabulary has never seen may become. |
| `matching` | `"exact" \| "semantic" \| null` | no | Change how this vocabulary finds a term you already have. Switching to `semantic` needs a resolver flow bound. |
| `proposal` | `object \| null` | no | Change how ingest may propose new terms. |
| `resolverFlowId` | `string \| null` | no | Bind a different resolver flow, or pass null to unbind. This is what `matching: semantic` dispatches to, and unbinding a semantic vocabulary leaves it unable to resolve at all. It does NOT change `mint` — the flow reports what it found, and `mint` decides what may be done about a miss. |
| `resolutionParams` | `object \| null` | no | Change the parameters passed to that resolver flow. |
| `acceptBreaks` | `object` | no | With a new `key`: the endpoints and tables whose callers the rename may break, by key. The vocabulary's own key moving is no change a caller meets, and an endpoint and a flow-backed table both follow their flow as it is now, so they meet nothing else. Needs an admin of the project. |
| `version` | `integer` | yes | The version you last read. REQUIRED; a stale one is refused 409. A write on another resource can move this version; the response of that write lists the rows it touched under `touched`. |
| `validateOnly` | `boolean` | no | Check this patch against the stored row and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve, a `version` the row has moved past — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `id`, `project`, `key`, `label`, `cardinality`, `termAttributes`, `parent`, `mint`, `matching`, `proposal`, `resolverFlowId`, `createdBy`, `version`, `createdAt`, `updatedAt`, `lastResolvedAt`, `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of the vocabulary — what `{id}` routes address. |
| `project` | `string` | yes | Node id of the owning project. |
| `key` | `string` | yes | The vocabulary's key within its project, unique there. Renameable by ADMIN (`PATCH /v1/vocabularies/{id}` with `key`): its terms, their assignments and every reference move with it. |
| `label` | `string` | yes | Display text. Editable — changing it touches nothing but this string. |
| `cardinality` | `"one" \| "many"` | yes | How many terms one record may carry in this vocabulary — exactly one, or any number. Fixed when the vocabulary is created. |
| `termAttributes` | `object[]` | yes | The attributes this vocabulary's terms carry, such as a `group`. Each term's values are checked against it. Removing one removes its values from every term, and changing its type removes the values archived terms hold that no longer fit; both need ADMIN. |
| `parent` | `string \| null` | yes | Key of the vocabulary this one nests under, or null when it stands alone. |
| `mint` | `"none" \| "active" \| "candidate"` | yes | What happens to a value this vocabulary has never seen. `none` drops it and reports it unresolved. `active` mints a term you can match against immediately. `candidate` mints one that stays attached to the record that proposed it but out of the vocabulary until you activate it. |
| `matching` | `"exact" \| "semantic"` | yes | How this vocabulary finds a term you already have. `exact` matches the slugified value and nothing else. `semantic` searches the vocabulary's own terms by meaning, so `ML` can find `machine-learning`; it needs a resolver flow bound. |
| `proposal` | `object \| null` | yes | Settings for how new terms are proposed during ingest. |
| `resolverFlowId` | `string \| null` | yes | The flow that searches this vocabulary for a matching term, or null when none is bound. Required by `matching: semantic` and unused by `exact`; a semantic vocabulary is bound to a platform default at creation. Binding one does NOT change `mint` — the flow reports what it found, and `mint` decides what may be done about a miss. |
| `resolutionParams` | `unknown` | no | Parameters passed to that resolver flow, if any. |
| `createdBy` | `string` | yes | Who created the vocabulary. |
| `version` | `integer` | yes | Increments on every write. Send it back on a PATCH to be refused with 409 if someone else edited the vocabulary in the meantime. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `lastResolvedAt` | `string \| null` | yes | When a value for this vocabulary was last written to a record. **Null means never observed, which is not the same as never used** — a vocabulary that predates this being recorded reads null however busy it has been, and fills in on its first resolution after that. A preview run does not count: this tracks values that actually landed. |
| `stats` | `object` | no | Term counts, present only when you pass `expand=stats`. Derived from the terms themselves, not stored on the vocabulary. |
| `samples` | `string[]` | no | Up to four example term labels, present only when you pass `expand=samples`. |
| `readiness` | `object` | no | Whether the vocabulary is actually working, present only when you pass `expand=readiness`. Costs two extra queries for the whole list, not per vocabulary. |
| `wiring` | `object[]` | no | Every flow node in this project that feeds the vocabulary, present only when you pass `expand=wiring`. An EMPTY list means no node's configuration names this vocabulary — which is weaker than "nothing fills it": a `vocabulary.resolve` step can still pick the vocabulary up from a slot it discovers at run time, and that path names no vocabulary to scan for. A node whose configuration does not parse contributes nothing. |
| `contractChanges` | `object[]` | yes | Every endpoint and table whose contract this write changes, with each change and its verdict. Empty when the write changes no caller's contract. A breaking row is saved only when an admin of the project names it in `acceptBreaks`. |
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

Each item of `wiring`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `flowId` | `string` | yes | Id of the flow the step belongs to. |
| `flowKey` | `string` | yes | That flow's key within the project. |
| `flowLabel` | `string` | yes | That flow's label (display text). |
| `stepKey` | `string` | yes | Key of the step that feeds the vocabulary, within its flow: with `flowId`, the step's address. |
| `kind` | `"extracted" \| "proposed" \| "fed"` | yes | How this step feeds the vocabulary. `extracted` — a `text.generate` step lists the vocabulary in `vocabularyFields`, so its value rides that step's structured answer. `proposed` — a `vocabulary.resolve` step lists it in `vocabularyKeys` with no value feeding it, so the step's own model call proposes values. `fed` — a `vocabulary.resolve` step reads its candidates from a value (`deterministic`) and makes no model call for it. |
| `field` | `string \| null` | yes | For `extracted`: the response field that carries the vocabulary's value. Null for the other kinds. |
| `slot` | `string \| null` | yes | For `fed`: the slot the candidates are read from. Null for the other kinds. |
| `declaredOnly` | `boolean` | yes | True when the step's response TYPE marks this vocabulary but the step's stored `vocabularyFields` does not carry it yet — declared, not extracted. Nothing reaches the vocabulary from this row until the step's `vocabularyFields` names it — nothing derives it from the type. Always false for `proposed` and `fed`. |
| `drift` | `string \| null` | yes | Set when this `extracted` step's stored `vocabularyFields` no longer matches the `$vocabulary` markers on its response type: one sentence naming what differs. The same sentence the save-time `LLM_GENERATE_VOCABULARY_FIELDS_DRIFTED` warning carries. Null when they agree, when the type carries no markers, and for `proposed` and `fed`. |

Each item of `contractChanges`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `kind` | `"endpoint" \| "table" \| "tool" \| "page"` | yes | Whether `key` names an endpoint, a table, a tool, or a written page of the `ui` section. A `page` row is breaking when the write leaves the page using what the project no longer has: each change names the place in the page (`ui.pages.<key>…`), the `UI_*` code in `keyword` and rule `not-classified`. |
| `key` | `string` | yes | The endpoint's, table's or tool's key, or the page's key. |
| `verdict` | `"safe" \| "breaking"` | yes | `breaking` when any of its changes is breaking, else `safe`. A row whose contract did not change is not listed. |
| `changes` | `object[]` | yes | Each change, ordered by side, then place, then rule, so the plan and the write list them alike. |
| `mustAccept` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` does not name it: the write is refused until it does. |
| `accepted` | `boolean` | yes | `true` when the row breaks and the write's `acceptBreaks` names it. |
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
| `contractChanges` | `object[]` | yes | Every endpoint and table whose contract this write changes, with each change and its verdict. Empty when the write changes no caller's contract. A breaking row is saved only when an admin of the project names it in `acceptBreaks`. |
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
| `kind` | `"restamp" \| "reindex" \| "stream-migration" \| "records-invalid" \| "link-restamp" \| "links-deleted" \| "links-removed" \| "reembed" \| "fields-unset" \| "rename" \| "flows-affected" \| "recompute" \| "reference-policy" \| "shape-behind" \| "field-values-hidden"` | yes | What happens to DATA when this configuration change lands. `restamp`: stored records are re-stamped with new queryable columns. `reindex`: a vector-index reconcile is queued, which may redo nothing or rewrite payloads only. `stream-migration`: stream events move. `link-restamp`: stored links are re-stamped. `links-deleted`: deleting a relation deletes every stored link of it, retracted ones included. `links-removed`: a dropped or re-pointed producer leaves stored links no declaration stands behind, and the link backfill removes them; `rows` counts the records whose processing (`reprocessOn` on a leave) read those links. Their computed values are recomputed, but their processing is not run again: reprocess one on purpose with `POST /v1/records/{id}/reprocess`. `records-invalid`: stored records that already did not fit their type before this change and still do not fit the changed one; nothing changes them, a write that replaces one must make it fit, and a merge is judged only on the fields it writes. A change that would make a fitting record unfit is refused (`TYPE_UNSAFE_FOR_TABLE`), never listed here. `reembed`: the reconcile re-embeds this table's stored records, which spends credits (billed by embedding tokens), because what its search indexes moved. `fields-unset`: the change adds fields the table's stored records do not hold, so a flow or an API read leaves those fields out of those records until each is written. `rename`: stored rows a rename rewrites in place; ids, vectors and stamps are kept. `flows-affected`: the change moves a type that flows this document does not state read or write, so they read and write the new shape too; the message names each one. `recompute`: Kipory computes the table's computed fields for its stored records, in the background and at no charge. `reference-policy`: the change moves what deleting a record does to the stored records naming it — a stated `onTargetDelete`, or the default it falls back to when the field becomes required, becomes the table's key or the reference becomes `scope: lifecycle`; `rows` counts the records naming such a record directly today, and the message says what the delete did and now does, and the most one record has. Records a `delete` takes in turn by their own rules are not counted. It also appears when a reference stops saying `unresolved: allow`, so a write naming a record that does not exist is refused; `rows` is what the last reference sweep counted as naming no record. `shape-behind`: the change moves a table's processed fields, so its records processed before it hold the older shape until each is processed again; `rows` counts them exactly. They stay readable. Bring them all to the current shape with `POST /v1/record-reprocesses` (`scope: "not-current"`), or one with `POST /v1/records/{id}/reprocess`. `field-values-hidden`: the change removes or retypes a processed field, so a record's stored value for it is no longer answered: every value of a removed field, and of a retyped one each value whose JSON kind (text, number, boolean, list, object) the new type no longer allows. A retype that keeps the kind (a length limit, a set of allowed texts) hides nothing and states no such consequence: those values are answered as stored until the record is processed again. `rows` counts the records holding a value that is hidden; the message names the field. The values stay stored and are answered again if the change is undone before the record is processed again. |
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

Delete one vocabulary with its terms and its links to tables. Refused (409) while another vocabulary nests under it, and until `assignedTerms` says what happens to terms records carry. With `?validateOnly=true` it answers whether it would be refused and how far it reaches — tables unlinked, terms removed, records losing a label — writing nothing; read that first. Several vocabularies at once: the vocabularies section of `POST /v1/projects/{nodeId}/document` (preview it with `/plan`).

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

### `POST /v1/vocabularies/{id}/terms`

Create terms under this vocabulary — one or up to 500 — operator-authored and embedded for search, under one `parentTermId` when the vocabulary nests under another. A `key` you send is honoured; omitted, it is derived from the label. A key the vocabulary already holds is reused and reported `existed` with the label and status it carries (a seed never relabels or revives it), so re-sending a grown list is safe. With `validateOnly: true` it answers each row's key and outcome, writing and embedding nothing. To rename, archive, merge or delete one term: `/v1/terms/{id}`. To state the vocabulary's WHOLE term list, removals included: its `terms` in `POST /v1/projects/{nodeId}/document` (preview it with `/plan`).

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The vocabulary's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `parentTermId` | `string \| null` | no | Parent term for every row in this batch. Required when the vocabulary nests under another; must be absent for a top-level vocabulary — a stray parent is refused rather than ignored. |
| `terms` | `object[]` | yes | The terms to create, up to 500 per call. Seed a larger vocabulary in successive calls — this endpoint is idempotent, so re-sending a list you have grown is safe. |
| `validateOnly` | `boolean` | no | Check this batch and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `vocabulary`, `parentTermId`, `results`, `created`, `existed`, `qdrantUpsertFailures`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `vocabulary` | `string` | yes | The vocabulary the terms were seeded into. |
| `parentTermId` | `string \| null` | yes | The parent they were nested under, or null for top-level. |
| `results` | `object[]` | yes | One entry per submitted term, in the order you sent them. |
| `created` | `integer` | yes | How many terms were newly inserted. |
| `existed` | `integer` | yes | How many already existed and were reused. |
| `qdrantUpsertFailures` | `integer` | yes | How many seeded terms have no vector yet. They are saved and authoritative, but will not appear in a vector search until a backfill runs — so a non-zero value here means the seed succeeded and is not yet fully usable. |

Each item of `results`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The term's key. |
| `label` | `string` | yes | The label the term carries: the one sent when `created`, the stored one when `existed` — which may differ from what was sent (a seed never relabels; `PATCH /v1/terms/{id}` does). |
| `status` | `"active" \| "candidate" \| "archived"` | yes | The status the term carries: `active` when `created`; when `existed`, the stored one — an `archived` term was not revived by the seed (`PATCH /v1/terms/{id}` with `status: "active"` restores it). |
| `termId` | `string` | yes | Id of the term, whether created now or reused. |
| `outcome` | `"created" \| "existed"` | yes | `created` means this call inserted it; `existed` means the key was already there and was reused. `existed` is a normal success, not a partial failure. |
| `qdrantError` | `string \| null` | yes | Why this particular term has no vector yet, or null when it landed. The row is live and authoritative either way, but it will not turn up in a vector search until a backfill runs. |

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

### `GET /v1/vocabularies/resolvers`

List the resolver flows a vocabulary in this project may bind — the project's own and the platform's — with the parameter shape each takes. Bind one with `resolverFlowId` on `POST /v1/vocabularies` or `PATCH /v1/vocabularies/{id}`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project whose bindable resolvers you want. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `resolvers` | `object[]` | yes | Every flow this project may bind as a vocabulary resolver, platform offerings first, then your own by name. |

Each item of `resolvers`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The flow's id — what you send as `resolverFlowId` when binding it. |
| `label` | `string` | yes | The flow's display text, for the picker. |
| `key` | `string` | yes | The flow's key within its scope. |
| `scope` | `"project" \| "system"` | yes | `project` is one of your own flows and you can edit it. `system` is a platform offering — bindable by anyone, editable by nobody outside the platform. |
| `paramsSchema` | `unknown` | no | The JSON Schema of this resolver's `params` input — what a `resolutionParams` bag for it must look like. Null when the resolver declares no parameters at all. |
| `paramsKind` | `"thresholds" \| "reuse" \| null` | yes | What this resolver does with a value that is close to a term but not exact, read from the type its `params` input declares. `thresholds` — a `kipory.VocabularyThresholds` bag: at or above the high threshold the top term is reused, at or below the low one a new term is added, and the band between them is handed to a model. `reuse` — a `kipory.VocabularyReuseParams` bag: one threshold, reuse at or above it and add a new term below it, with no model call. Both kinds' parameters are similarity scores between 0 and 1. Null when the resolver declares no parameters, or parameters of any other type — the platform has no reading of those and no default for them. |
| `paramsDefaults` | `object \| null` | yes | The `resolutionParams` bag the platform itself would store when binding this resolver, or null when it has no default of its own — bind it and you must supply the values. |
| `platformDefault` | `boolean` | yes | True for the platform flow the platform itself binds for this kind of resolver when you do not choose one — its marked default, or the only platform flow that fits. False for every other row, including every one of your own flows, and false for all of them when two platform flows fit and none is marked. |
