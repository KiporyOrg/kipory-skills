<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Search profiles

The project's search profiles (`project.ai.searchProfiles`): what their tables are indexed for (`indexedFor`), the embedding model (`model`), how records split (`splitting`) and how a search finds when it does not say (`search.findBy`). Adding keywords is free. The model is fixed while a table uses the profile; a new generation does nothing until it is activated.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/search-profiles`](#get-v1-search-profiles) |  |
| `POST` | [`/v1/search-profiles`](#post-v1-search-profiles) |  |
| `GET` | [`/v1/search-profiles/{id}`](#get-v1-search-profiles-id) |  |
| `PATCH` | [`/v1/search-profiles/{id}`](#patch-v1-search-profiles-id) |  |
| `DELETE` | [`/v1/search-profiles/{id}`](#delete-v1-search-profiles-id) |  |
| `POST` | [`/v1/search-profiles/{id}/activate`](#post-v1-search-profiles-id-activate) |  |
| `POST` | [`/v1/search-profiles/{id}/generations`](#post-v1-search-profiles-id-generations) |  |

### `GET /v1/search-profiles`

List a project's search profiles — every generation of every key, superseded ones included — each with what it is indexed for, its model, how records split and how its searches find, with whether you may delete it now (`canDelete`) and, when you may not, why (`deleteRefusal`). For the whole project's configuration in one read, `GET /v1/bootstrap` (its `project` section's `searchProfiles`) or `GET /v1/projects/{nodeId}/document`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Id of the project node whose search profiles to list. Required. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `searchProfiles` | `object[]` | yes | Every search profile generation in the project, including superseded ones — a key can have several generations and only one is active. |

Each item of `searchProfiles`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of this search profile generation. |
| `project` | `string` | yes | Id of the project node that owns this search profile. |
| `key` | `string` | yes | The search profile's key, shared by every generation of this search profile — the key `project.ai.searchProfiles` and a table's `uses.search.profile` name. Immutable — change the display text through `label` instead. |
| `label` | `string \| null` | yes | Display text, or null if none was set. |
| `generation` | `integer` | yes | Which generation of this search profile key this is. Each generation has its own index, so several can exist at once and only one is active. Minted by `POST /v1/search-profiles/{id}/generations`; never a lock. |
| `version` | `integer` | yes | Increments on every write to this row. Send it back on `PATCH /v1/search-profiles/{id}` and `POST /v1/search-profiles/{id}/activate`; either is refused with 409 `VERSION_CONFLICT` if someone else changed the search profile since you read it. Not the geometry — that is `generation`. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | yes | What the tables on this profile are indexed for: `meaning-and-keywords`, `meaning` or `keywords`. |
| `model` | `string \| null` | yes | Id of the embedding model that reads the text for meaning. Null when the profile is for keywords only, which use no model. |
| `modelDisplayName` | `string \| null` | yes | Display name of that model. Null with no model, or when the model is no longer in the catalog. |
| `longestText` | `integer \| null` | yes | The longest text the model reads, in tokens. Null with no model, or when the catalog does not say. |
| `splitting` | `"whole" \| object` | yes | How records on this profile are split: `whole`, or `{ by: structure, longest }`. Changing it indexes every table on the profile again. |
| `search` | `object` | yes | How a search on these tables finds when it does not say. |
| `searchFieldsPerTable` | `integer` | yes | How many fields of one table on this search profile may be marked `search`. Marking more is refused with `USES_SEARCH_FIELDS_OVER_LIMIT`. |
| `isDefault` | `boolean` | yes | Whether a table's search that names no search profile uses this one (the document's `project.ai.defaultSearchProfile`). At most one search profile per project is the default. |
| `usedByTableCount` | `integer` | yes | How many searchable tables point at this search profile. Deleting a search profile that is still in use is refused. |
| `deleteRefusal` | `object \| null` | yes | Why deleting this search profile would be refused right now, in the delete's own words — or null when nothing about the search profile stands in the way. Null does not mean YOU may delete it: the delete also needs the ADMIN role and a project that is not retired, which the listing's `canDelete` folds in. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `canDelete` | `boolean` | yes | True when you may delete this search profile right now: `deleteRefusal` is null, your role on the project is ADMIN or above, and the project is not retired. A UI affordance, not a permission — the delete re-checks on the server. |

### `POST /v1/search-profiles`

Create a search profile: `indexedFor`, `model`, `splitting` and `search`, as `project.ai.searchProfiles` spells them. Left out, it is indexed for meaning and keywords, splits by structure into pieces of at most 512 tokens, and searches find by meaning; only a profile for keywords needs no `model`. With `validateOnly: true` it answers whether the create would be taken, writing nothing. Several rows at once: `POST /v1/projects/{nodeId}/document` (the `project.ai.searchProfiles` section; `/document/plan` to preview).

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Id of the project node that will own the search profile. |
| `key` | `string` | yes | The search profile's key. Permanent — to change what people read, set `label`. Lowercase letters and digits in words joined by single dashes, like `rock-pool`, up to 64 characters. |
| `label` | `string \| null` | no | Optional display text. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | no | What the tables on this profile are indexed for: `meaning-and-keywords`, `meaning` or `keywords`. Left out: `meaning-and-keywords`. |
| `model` | `string` | no | Id of the embedding model to use — one `GET /v1/ai-models?type=embedding` lists. Required unless `indexedFor` is `keywords`, which uses none and refuses one. |
| `isDefault` | `boolean` | no | Make this the search profile a table's search uses when it names none. Setting it moves the default off whichever search profile currently holds it. |
| `splitting` | `"whole" \| object` | no | How every table on this profile splits its records: `whole`, or `{ by: structure, longest }` with `longest` from 50 to the model's longest text. Left out: by structure, 512 tokens. |
| `search` | `object` | no | How a search on these tables finds when it does not say. Left out: by `meaning`, or by `keywords` on a profile for keywords only. |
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
| `id` | `string` | yes | Unique id of this search profile generation. |
| `project` | `string` | yes | Id of the project node that owns this search profile. |
| `key` | `string` | yes | The search profile's key, shared by every generation of this search profile — the key `project.ai.searchProfiles` and a table's `uses.search.profile` name. Immutable — change the display text through `label` instead. |
| `label` | `string \| null` | yes | Display text, or null if none was set. |
| `generation` | `integer` | yes | Which generation of this search profile key this is. Each generation has its own index, so several can exist at once and only one is active. Minted by `POST /v1/search-profiles/{id}/generations`; never a lock. |
| `version` | `integer` | yes | Increments on every write to this row. Send it back on `PATCH /v1/search-profiles/{id}` and `POST /v1/search-profiles/{id}/activate`; either is refused with 409 `VERSION_CONFLICT` if someone else changed the search profile since you read it. Not the geometry — that is `generation`. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | yes | What the tables on this profile are indexed for: `meaning-and-keywords`, `meaning` or `keywords`. |
| `model` | `string \| null` | yes | Id of the embedding model that reads the text for meaning. Null when the profile is for keywords only, which use no model. |
| `modelDisplayName` | `string \| null` | yes | Display name of that model. Null with no model, or when the model is no longer in the catalog. |
| `longestText` | `integer \| null` | yes | The longest text the model reads, in tokens. Null with no model, or when the catalog does not say. |
| `splitting` | `"whole" \| object` | yes | How records on this profile are split: `whole`, or `{ by: structure, longest }`. Changing it indexes every table on the profile again. |
| `search` | `object` | yes | How a search on these tables finds when it does not say. |
| `searchFieldsPerTable` | `integer` | yes | How many fields of one table on this search profile may be marked `search`. Marking more is refused with `USES_SEARCH_FIELDS_OVER_LIMIT`. |
| `isDefault` | `boolean` | yes | Whether a table's search that names no search profile uses this one (the document's `project.ai.defaultSearchProfile`). At most one search profile per project is the default. |
| `usedByTableCount` | `integer` | yes | How many searchable tables point at this search profile. Deleting a search profile that is still in use is refused. |
| `deleteRefusal` | `object \| null` | yes | Why deleting this search profile would be refused right now, in the delete's own words — or null when nothing about the search profile stands in the way. Null does not mean YOU may delete it: the delete also needs the ADMIN role and a project that is not retired, which the listing's `canDelete` folds in. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `touched` | `object[]` | yes | Rows of OTHER resources whose `version` this write moved, with the version each holds now. Empty when the write moved only the resource it addressed. Update the copies you hold before their next PATCH. |

Each item of `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `resource` | `string` | yes | Which design resource the row belongs to, spelled as the bootstrap read spells its sections — `tables`, `types`, `relations`, … — or, for `terms`, which the bootstrap does not carry, as its route does (`/v1/terms/{id}`). |
| `id` | `string` | yes | The row's id. |
| `version` | `integer` | yes | The row's optimistic-lock version AFTER this write. Replace the version you cached for this row with it; a PATCH sent with the old one is refused with 409. |

### `GET /v1/search-profiles/{id}`

Read one search profile: what it is indexed for (`indexedFor`), its `model` and the longest text that reads, how records split (`splitting`), how a search finds when it does not say (`search.findBy`), how many fields of one table may be marked `search` (`searchFieldsPerTable`), its `generation` and its `version` lock. Every search profile at once: `GET /v1/search-profiles?project=`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The search profile's id, as returned when it was created or listed. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of this search profile generation. |
| `project` | `string` | yes | Id of the project node that owns this search profile. |
| `key` | `string` | yes | The search profile's key, shared by every generation of this search profile — the key `project.ai.searchProfiles` and a table's `uses.search.profile` name. Immutable — change the display text through `label` instead. |
| `label` | `string \| null` | yes | Display text, or null if none was set. |
| `generation` | `integer` | yes | Which generation of this search profile key this is. Each generation has its own index, so several can exist at once and only one is active. Minted by `POST /v1/search-profiles/{id}/generations`; never a lock. |
| `version` | `integer` | yes | Increments on every write to this row. Send it back on `PATCH /v1/search-profiles/{id}` and `POST /v1/search-profiles/{id}/activate`; either is refused with 409 `VERSION_CONFLICT` if someone else changed the search profile since you read it. Not the geometry — that is `generation`. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | yes | What the tables on this profile are indexed for: `meaning-and-keywords`, `meaning` or `keywords`. |
| `model` | `string \| null` | yes | Id of the embedding model that reads the text for meaning. Null when the profile is for keywords only, which use no model. |
| `modelDisplayName` | `string \| null` | yes | Display name of that model. Null with no model, or when the model is no longer in the catalog. |
| `longestText` | `integer \| null` | yes | The longest text the model reads, in tokens. Null with no model, or when the catalog does not say. |
| `splitting` | `"whole" \| object` | yes | How records on this profile are split: `whole`, or `{ by: structure, longest }`. Changing it indexes every table on the profile again. |
| `search` | `object` | yes | How a search on these tables finds when it does not say. |
| `searchFieldsPerTable` | `integer` | yes | How many fields of one table on this search profile may be marked `search`. Marking more is refused with `USES_SEARCH_FIELDS_OVER_LIMIT`. |
| `isDefault` | `boolean` | yes | Whether a table's search that names no search profile uses this one (the document's `project.ai.defaultSearchProfile`). At most one search profile per project is the default. |
| `usedByTableCount` | `integer` | yes | How many searchable tables point at this search profile. Deleting a search profile that is still in use is refused. |
| `deleteRefusal` | `object \| null` | yes | Why deleting this search profile would be refused right now, in the delete's own words — or null when nothing about the search profile stands in the way. Null does not mean YOU may delete it: the delete also needs the ADMIN role and a project that is not retired, which the listing's `canDelete` folds in. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |

### `PATCH /v1/search-profiles/{id}`

Change a search profile: its label, whether it is the project default, keywords, how records split, or how its searches find. A change that moves what is indexed indexes every table on it again; adding keywords costs no credits. The `model`, and whether meaning is indexed, change here only while no table uses the profile and its key has one generation; otherwise they need a new generation (`POST /v1/search-profiles/{id}/generations`). Taking away what a stored search asks for is refused, naming the search. Requires the `version` you read; a stale one is 409 `VERSION_CONFLICT`. With `validateOnly: true` it answers whether the patch would be taken — every table on it planned against the change — and what it would cost: the records of each table that are embedded again, with their credits (`derived.embeds`), writing nothing. Several rows at once: `POST /v1/projects/{nodeId}/document`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The search profile's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `label` | `string \| null` | no | New display text, or null to clear it. |
| `isDefault` | `boolean` | no | Make this the project's default search profile. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | no | What the tables on this profile are indexed for: `meaning-and-keywords`, `meaning` or `keywords`. Adding keywords costs no credits: no record is embedded again, and searches by meaning answer meanwhile. Taking away what a stored search asks for is refused, naming it. Adding or taking away meaning is refused while a table uses the profile or its key has several generations. |
| `model` | `string` | no | Another embedding model. Refused while a table uses the profile or its key has several generations: create another profile and move the tables, or use `POST /v1/search-profiles/{id}/generations`. |
| `splitting` | `"whole" \| object` | no | How every table on this profile splits its records. A change indexes each of them again, and searches use the new pieces as they arrive. |
| `search` | `object` | no | How a search finds when it does not say. A change costs nothing. It is refused when a stored search that states no `findBy` could not find that way. |
| `version` | `integer` | yes | The search profile's `version` as you last read it. REQUIRED: the patch is refused with 409 `VERSION_CONFLICT` if the search profile changed since, so a concurrent edit is never silently overwritten. |
| `validateOnly` | `boolean` | no | Check this patch against the stored row and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `id`, `project`, `key`, `label`, `generation`, `version`, `indexedFor`, `model`, `modelDisplayName`, `longestText`, `splitting`, `search`, `searchFieldsPerTable`, `isDefault`, `usedByTableCount`, `deleteRefusal`, `createdAt`, `updatedAt`, `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique id of this search profile generation. |
| `project` | `string` | yes | Id of the project node that owns this search profile. |
| `key` | `string` | yes | The search profile's key, shared by every generation of this search profile — the key `project.ai.searchProfiles` and a table's `uses.search.profile` name. Immutable — change the display text through `label` instead. |
| `label` | `string \| null` | yes | Display text, or null if none was set. |
| `generation` | `integer` | yes | Which generation of this search profile key this is. Each generation has its own index, so several can exist at once and only one is active. Minted by `POST /v1/search-profiles/{id}/generations`; never a lock. |
| `version` | `integer` | yes | Increments on every write to this row. Send it back on `PATCH /v1/search-profiles/{id}` and `POST /v1/search-profiles/{id}/activate`; either is refused with 409 `VERSION_CONFLICT` if someone else changed the search profile since you read it. Not the geometry — that is `generation`. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | yes | What the tables on this profile are indexed for: `meaning-and-keywords`, `meaning` or `keywords`. |
| `model` | `string \| null` | yes | Id of the embedding model that reads the text for meaning. Null when the profile is for keywords only, which use no model. |
| `modelDisplayName` | `string \| null` | yes | Display name of that model. Null with no model, or when the model is no longer in the catalog. |
| `longestText` | `integer \| null` | yes | The longest text the model reads, in tokens. Null with no model, or when the catalog does not say. |
| `splitting` | `"whole" \| object` | yes | How records on this profile are split: `whole`, or `{ by: structure, longest }`. Changing it indexes every table on the profile again. |
| `search` | `object` | yes | How a search on these tables finds when it does not say. |
| `searchFieldsPerTable` | `integer` | yes | How many fields of one table on this search profile may be marked `search`. Marking more is refused with `USES_SEARCH_FIELDS_OVER_LIMIT`. |
| `isDefault` | `boolean` | yes | Whether a table's search that names no search profile uses this one (the document's `project.ai.defaultSearchProfile`). At most one search profile per project is the default. |
| `usedByTableCount` | `integer` | yes | How many searchable tables point at this search profile. Deleting a search profile that is still in use is refused. |
| `deleteRefusal` | `object \| null` | yes | Why deleting this search profile would be refused right now, in the delete's own words — or null when nothing about the search profile stands in the way. Null does not mean YOU may delete it: the delete also needs the ADMIN role and a project that is not retired, which the listing's `canDelete` folds in. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `touched` | `object[]` | yes | Rows of OTHER resources whose `version` this write moved, with the version each holds now. Empty when the write moved only the resource it addressed. Update the copies you hold before their next PATCH. |
| `rederive` | `object` | no | Present when `indexedFor` or `splitting` changed: which tables followed. |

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
| `derived` | `object` | no | What the save would do. Present when the patch would be taken. Nothing here has happened. |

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

### `DELETE /v1/search-profiles/{id}`

Delete one generation of a search profile, together with the search indexes it owns (`indexesRemoved`). Refused (409) while a searchable table uses it — the list publishes that refusal per search profile as `deleteRefusal`. Deleting an older generation gives up the way back to it. With `?validateOnly=true` it answers whether it would be refused, and warns when indexes would be removed, writing nothing. A whole key, every generation: `POST /v1/projects/{nodeId}/document` with `delete: true`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The search profile's id, as returned when it was created or listed. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `validateOnly` | `"true" \| "false"` | no | Check this delete and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE DELETE, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT THIS DELETE rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

**Response `200`**

One of 2 shapes:

Shape 1, with `deleted`, `id`, `indexesRemoved`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | Id of the row that was removed. |
| `indexesRemoved` | `integer` | yes | How many search indexes this generation owned and the delete removed with it. 0 when it never held a table's records. `DELETE …?validateOnly=true` names the same number in a warning before anything is removed. |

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

### `POST /v1/search-profiles/{id}/activate`

Make this generation the live one for its key: every searchable table on the key moves onto it, and those tables are indexed again. Activating a superseded generation is the rollback. Requires the addressed search profile's `version` (409 `VERSION_CONFLICT` when stale); each moved table's own lock is checked too. Safe to repeat: an already-live generation moves nothing and is answered 200 whatever `version` the retry carries. 409 too when the project default moved while the activation ran. To mint the generation first: `POST /v1/search-profiles/{id}/generations`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The search profile's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `integer` | yes | The addressed search profile's `version` as you last read it. REQUIRED: an activation that moves anything is refused with 409 `VERSION_CONFLICT` if the search profile changed since. Each table it moves keeps its own lock, checked as it moves. An already-active generation moves nothing and is not judged against it, so an identical retry answers the same 200. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `searchProfile` | `object` | yes | The search profile generation that is now active. |
| `movedTables` | `string[]` | yes | Tables moved onto this generation by this call. Empty when it was already the active one — activation is safe to repeat. |
| `touched` | `object[]` | yes | Rows of OTHER resources whose `version` this write moved, with the version each holds now. Empty when the write moved only the resource it addressed. Update the copies you hold before their next PATCH. |

Each item of `touched`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `resource` | `string` | yes | Which design resource the row belongs to, spelled as the bootstrap read spells its sections — `tables`, `types`, `relations`, … — or, for `terms`, which the bootstrap does not carry, as its route does (`/v1/terms/{id}`). |
| `id` | `string` | yes | The row's id. |
| `version` | `integer` | yes | The row's optimistic-lock version AFTER this write. Replace the version you cached for this row with it; a PATCH sent with the old one is refused with 409. |

### `POST /v1/search-profiles/{id}/generations`

Mint the next generation of this search profile's key — a new, INERT row with another `model` or another `indexedFor`; a mint that changes neither is refused (`SEARCH_PROFILE_GENERATION_UNCHANGED`). Nothing is provisioned or reindexed until `POST /v1/search-profiles/{id}/activate` on it. The generation number is allocated for you and takes no lock. With `validateOnly: true` it answers whether the mint would be taken, writing nothing.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The search profile's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `model` | `string` | no | Embedding model for the new generation. Omit to keep the current one. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | no | What the new generation is indexed for. Omit to keep the current setting. |
| `label` | `string \| null` | no | Display text for the new generation. Omit to keep the current one. |
| `validateOnly` | `boolean` | no | Check this new generation against the one it starts from and answer what would happen, writing nothing. 200 with a verdict — see the validate response. ⚠️ THAT IS A VERDICT ABOUT THE BODY, NOT ABOUT EVERY FAILURE: a 4xx still answers 4xx. A refusal the platform makes ABOUT YOUR DRAFT rides the 200; a request it could not look at — an id that addresses nothing, a role it will not serve — answers the status it always did. Default false. |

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
| `id` | `string` | yes | Unique id of this search profile generation. |
| `project` | `string` | yes | Id of the project node that owns this search profile. |
| `key` | `string` | yes | The search profile's key, shared by every generation of this search profile — the key `project.ai.searchProfiles` and a table's `uses.search.profile` name. Immutable — change the display text through `label` instead. |
| `label` | `string \| null` | yes | Display text, or null if none was set. |
| `generation` | `integer` | yes | Which generation of this search profile key this is. Each generation has its own index, so several can exist at once and only one is active. Minted by `POST /v1/search-profiles/{id}/generations`; never a lock. |
| `version` | `integer` | yes | Increments on every write to this row. Send it back on `PATCH /v1/search-profiles/{id}` and `POST /v1/search-profiles/{id}/activate`; either is refused with 409 `VERSION_CONFLICT` if someone else changed the search profile since you read it. Not the geometry — that is `generation`. |
| `indexedFor` | `"meaning-and-keywords" \| "meaning" \| "keywords"` | yes | What the tables on this profile are indexed for: `meaning-and-keywords`, `meaning` or `keywords`. |
| `model` | `string \| null` | yes | Id of the embedding model that reads the text for meaning. Null when the profile is for keywords only, which use no model. |
| `modelDisplayName` | `string \| null` | yes | Display name of that model. Null with no model, or when the model is no longer in the catalog. |
| `longestText` | `integer \| null` | yes | The longest text the model reads, in tokens. Null with no model, or when the catalog does not say. |
| `splitting` | `"whole" \| object` | yes | How records on this profile are split: `whole`, or `{ by: structure, longest }`. Changing it indexes every table on the profile again. |
| `search` | `object` | yes | How a search on these tables finds when it does not say. |
| `searchFieldsPerTable` | `integer` | yes | How many fields of one table on this search profile may be marked `search`. Marking more is refused with `USES_SEARCH_FIELDS_OVER_LIMIT`. |
| `isDefault` | `boolean` | yes | Whether a table's search that names no search profile uses this one (the document's `project.ai.defaultSearchProfile`). At most one search profile per project is the default. |
| `usedByTableCount` | `integer` | yes | How many searchable tables point at this search profile. Deleting a search profile that is still in use is refused. |
| `deleteRefusal` | `object \| null` | yes | Why deleting this search profile would be refused right now, in the delete's own words — or null when nothing about the search profile stands in the way. Null does not mean YOU may delete it: the delete also needs the ADMIN role and a project that is not retired, which the listing's `canDelete` folds in. |
| `createdAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
| `updatedAt` | `string` | yes | An ISO-8601 instant. Responses always carry UTC with a `Z` suffix (e.g. 2026-08-15T12:34:56.789Z); requests may use any valid offset. |
