<!-- generated: kipory-skills references · source: the deployment's capability packs (`GET /v1/capability-packs`) · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Capability pack — Search profiles

> **Source of truth for facts:** endpoint paths & request shapes → live `GET /v1/openapi.json`.
> This pack carries judgment.

## What it is

A search profile says how the tables on it are indexed and how their searches find. A table with a
field marked `search` is on one profile. The profile holds:

- **`indexedFor`** — `meaning-and-keywords` (the default), `meaning` or `keywords`.
- **`model`** — the embedding model that reads text for meaning. Required, except for `keywords`,
  which uses no model and refuses one.
- **`splitting`** — `whole` (one piece per record), or `{ by: structure, longest }` (the default,
  with 512 tokens).
- **`search.findBy`** — how a search finds when it does not say: `meaning` (the default), `keywords`
  or `both`. On a profile for keywords only the default is `keywords`.

It does not hold the number of results or a minimum score. Each search says those.

In the project document profiles live under `project.ai.searchProfiles`, and one pointer says which
is the default:

```yaml
project:
  ai:
    defaultSearchProfile: default # omitted = the profile keyed `default`
    searchProfiles:
      default: { model: <model id> }
      codes: { indexedFor: keywords, splitting: whole }
      long-text:
        {
          model: <model id>,
          splitting: { by: structure, longest: 400 },
          search: { findBy: both },
        }
```

The row API (`/v1/search-profiles`) uses the same words. A table's `uses.search` names a profile
with `profile: <key>`, or names none and takes the default.

**`default` is a reserved key that always resolves.** Naming it, or leaving `profile` out, on a
project that has no `default` yet creates it: the inherited `embedding` model, meaning and keywords,
split by structure at 512 tokens, found by meaning. So an exported document applies to a fresh
project as it stands. The export states the `default` row only once it differs from what the
platform would make now (`?defaults=show` states it anyway), and `prune` never deletes a hidden row.

`GET /v1/projects/{nodeId}/settings` answers `searchProfiles`: the platform's default, the project's
default key, and each profile with the tables on it and why a delete would be refused.

## How to find: meaning, keywords or both

Index for both and you can choose on each search. Choose by what people type:

| People type                              | `findBy`   |
| ---------------------------------------- | ---------- |
| Names, codes, ids, part numbers          | `keywords` |
| Questions in their own words             | `meaning`  |
| You are not sure, or it is a mix of both | `meaning`  |

Try `both` once you have real questions. It puts the two rankings together, and it is not better by
default. Measured on 40 questions over 12,135 news stories: the right record was in the top five
35 times by meaning, 34 times by both, and 21 times by keywords.

- **Keywords** matches a code whole and in parts, ignoring case: `TS-999` is found by `ts-999` and
  by `999`. It finds words inside Chinese and Japanese text. It does not join word forms (`leak`
  and `leaks` differ) and does not correct typing mistakes. A lone letter is not a word; one Chinese or Japanese character is.
- **Each search reads one field:** the one it names, or the table's default. Every searched field has
  its own keywords. A word that is only in another field is not found.
- **Scores.** A score is the meaning score. By `keywords` every score is null, and `minScore` is
  refused. By `both` a record with no score stays, even under a `minScore`. Read the order as the
  rank; never sort by score yourself.
- **`limit` is the only number of results.** A search inside a linked table has its own `limit`, the
  number of linked records it follows.
- **Records like another** (`likeRecordId`) are found by meaning.

State `findBy` on one search (a flow step, a saved query, `POST /v1/records/query`), or set the
profile's default with `search.findBy`.

### Check it on real records

Do not guess. Both calls answer from what is indexed now.

- `POST /v1/records/try-search` — one question on one table, answered every way its profile
  supports, side by side, with the matching words marked.
- `POST /v1/records/{id}/explain-search` — why one record is, or is not, in a search's results: its
  place and score, not indexed yet, left out by the table's condition, an empty field, under the
  minimum, removed by a condition, or no word in common.

## Splitting

Text that fits in `longest` stays whole. Longer text is cut at headings, then paragraphs, then
sentences, then words. A search can return the matching piece (`passage`). `longest` is at least 50
and at most what the model reads.

A table has no splitting of its own. A table that needs another split goes on another profile.

## Changing a profile

| Change                           | What happens                                                                                                     |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Label, default, `findBy`         | Free. Takes effect on the next search                                                                            |
| **Add keywords**                 | **Free.** No record is embedded again. Searches by meaning answer as before                                      |
| Remove keywords                  | Refused while a stored search asks for them, naming the searches                                                 |
| `splitting`                      | Every table on the profile is indexed again, and billed                                                          |
| `model`, adding/removing meaning | **Fixed while a table uses the profile.** Make another profile and move the tables, or mint a generation (below) |

While keywords are being added, a search by `keywords` answers 503 `SEARCH_KEYWORDS_NOT_READY`, and
a search by `both` answers by meaning and says so (`keywordsNotReady` in the explanation).

**To try another setting on one table,** create a second profile with the same settings, change it,
and move only that table. The others are not indexed again.

**You pick a model. You never pick a dimension count or a distance metric.** Both come from the
model's catalog row. The model is an id from `GET /v1/ai-models?type=embedding`. Listed is not the
same as working: a provider whose account is out of quota refuses every call. Before you choose,
read `GET /v1/ai-calls?project={nodeId}&origins=all&outcome=error` for recent rows whose `errorCode`
is `quota-exhausted` or `quota-refused`, and prefer a model with none.

## When you need a second profile

Most projects need one. Reach for another when:

- a table holds only codes or names — make it `keywords`, and it costs no credits to index;
- a table needs another split;
- a table needs another model.

Tables on profiles with **different models cannot be searched in one query.** Tables on different
profiles with the same model can. To search several tables by `keywords` or `both`, every one of
them needs keywords.

⚠️ **Vocabulary terms have their own index, and no search profile touches it.** It uses one shared
model for every project, the platform's `substrate-embedding` task, read at the platform root. A
vocabulary's `matching: semantic` is that setting, not this one. See
vocabularies (capability pack `vocabularies` — `GET /v1/capability-packs/vocabularies`).

## The sequence

```
POST   /v1/search-profiles                  create — key, model; the rest has defaults
PATCH  /v1/search-profiles/{id}             change in place — with `version`
POST   /v1/search-profiles/{id}/generations next generation: another model (free, does nothing yet)
POST   /v1/search-profiles/{id}/activate    move the tables to it and index again — `{ version }`
DELETE /v1/search-profiles/{id}             one generation; `?validateOnly=true` asks first
```

`generation` is which index this is. `version` is the row's lock: send back the value you read on
PATCH and on activate, or get 409 `VERSION_CONFLICT`.

### A generation is two calls

- **Minting is free.** Nothing points at the new generation, so nothing is indexed. A mint that
  changes neither the model nor `indexedFor` is refused.
- **Activating costs credits.** It moves every table on the key and indexes their records again.
  The new index starts **empty**, so searches return less while it fills. It takes a lock on every
  table it moves: all move or none. It answers `touched`, each moved table with its new version.

**Activating the old generation again is the way back, and it is a second full index.** A record
leaves the old index as it enters the new one.

Deleting a generation removes its index (`indexesRemoved` in the answer).

## When indexing fails

A failure does not show on the profile, the table or the record. When the model refuses (quota,
outage), records stay `indexState: "never"` and the table's `?expand=vectorProgress` keeps a
non-zero `remaining`. After two failures the project's alerts say how many records are not
searchable (`records-not-searchable`). The cause is in the AI-call list:
`GET /v1/ai-calls?project={nodeId}&origins=projection&outcome=error`, then `GET /v1/ai-calls/{id}`
for the message. Failed records are retried, at the latest by the daily sweep (08:00 UTC). To move
to a working model, mint a generation and activate it.

## Asking before you write — `validateOnly`

Create, PATCH and mint take `validateOnly: true` in the body; delete takes `?validateOnly=true`. The
write's own checks run, nothing is written, and the answer is **200** with a verdict. Judge by
`severity`, never by `code`. A dry run does not check `version`.

## What the platform refuses

- A model on a profile for keywords only (`SEARCH_PROFILE_MODEL_NOT_USED`), or no model on any
  other (`SEARCH_PROFILE_MODEL_REQUIRED`).
- A new model, or adding or removing meaning, on a profile a table uses
  (`SEARCH_PROFILE_MODEL_FIXED`).
- Removing what a stored search asks for (`SEARCH_PROFILE_INDEX_IN_USE`).
- Deleting a profile a table uses (`SEARCH_PROFILE_IN_USE`). Read `deleteRefusal` first.
- A search that asks for a way its table's profile does not index (`QUERY_FIND_BY_NOT_INDEXED`).
- More searched fields on one table than `searchFieldsPerTable` (4), with
  `USES_SEARCH_FIELDS_OVER_LIMIT`.

## What will bite you

- **A field keeps its place in the index, and the table is still indexed again.** Marking or
  unmarking any `search` field bills every record of the table again. Send the table save with
  `validateOnly: true` first. Until a newly marked field is indexed, a search naming it answers 503
  with `details.reason: "index-not-built"`.
- **The key is permanent**, lower-case kebab. Change the label instead.
- **The active generation is the one the tables point at**, not the newest.

## Related

- Tables & types (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`) — the `uses.search` settings that name a profile.
