# A search profile's fields, and activation

Read this when you state a search profile, change one, or activate a generation — step 1 of `SKILL.md`'s order, in full. In the project document a profile is a row of `project.ai.searchProfiles` — `{ indexedFor, model, splitting, search, label? }`; the row API (`/v1/search-profiles`) uses the same words. What to choose: `references/packs/search-profiles.md`.

- **`indexedFor`** is `meaning-and-keywords` (the default), `meaning` or `keywords`.
- **`model`** is an embedding model's id from `GET /v1/ai-models?type=embedding` — nothing else lists them. Required, except for `keywords`, which uses no model, costs no credits to index and refuses one. A listed model is not a working one: before you choose, read `GET /v1/ai-calls?project={nodeId}&origins=all&outcome=error` for recent rows with `errorCode: "quota-exhausted"` by provider and pick another provider's model if its account is out.
- **`splitting`** is `whole` (one piece per record) or `{ by: structure, longest }` (the default, 512 tokens). Text that fits stays whole; longer text is cut at headings, paragraphs, then sentences. `longest` is at least 50 and at most what the model reads. A table has no splitting of its own.
- **`search.findBy`** is how a search finds when it does not say: `meaning` (the default), `keywords` or `both`. It must be something `indexedFor` covers.
- **A table marks fields, never index places.** Each `search` field is indexed on its own, and a `search` clause reads one, named in `field`. `searchFieldsPerTable` on the profile's read is how many fields of one table may be marked (4); one more is refused `USES_SEARCH_FIELDS_OVER_LIMIT`.
- **`project.ai.defaultSearchProfile`** names the profile a `search` use gets when it names none; left out, it is the one keyed `default`, and `ai` stated without it keeps the pointer. `default` always resolves: naming it, or naming none, where it does not exist creates it (the inherited embedding model, meaning and keywords, split by structure at 512, found by meaning). The export prints that row, and a table's `profile` line, only once they differ from that.

**Read them all in one call:** `GET /v1/projects/{nodeId}/settings` answers `searchProfiles`: the platform's default, the project's default key, and every profile with its active generation's `id` and `version`, the `tables` on it and `deleteRefusal`.

## Changing one

`PATCH /v1/search-profiles/{id}` with `version` changes the label, the default, `splitting`, `search.findBy` and keywords.

- **Adding keywords is free.** No record is embedded again. Until they are filled, a search by `keywords` answers 503 `SEARCH_KEYWORDS_NOT_READY`, and `both` answers by meaning and says so.
- **Removing keywords** is refused while a stored search asks for them (`SEARCH_PROFILE_INDEX_IN_USE`).
- **Changing `splitting`** indexes every table on the profile again, and bills it.
- **`model`, and adding or removing meaning, are fixed while a table uses the profile** (`SEARCH_PROFILE_MODEL_FIXED`). Make another profile and move the tables, or mint a generation and activate it.

## Activation

Activation moves every table on the key to the addressed generation and indexes their records again. The new index starts empty. It is direction-agnostic: pointing at an old generation is the way back, and it is a second full index, billed again. Its response names `movedTables` and `touched`. An empty `movedTables` means it was already active; repeating is safe.
