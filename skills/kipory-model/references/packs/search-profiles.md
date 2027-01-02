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
- **`splitting`** — `whole` (one piece per record while it fits what the model reads),
  `{ by: structure, longest }` (the default, with 512 tokens), or `{ by: meaning, longest }`.
- **`search.findBy`** — how a search finds when it does not say: `meaning` (the default), `keywords`
  or `both`. On a profile for keywords only the default is `keywords`.
- **`search.rerank`** — whether a search reorders its best results with a second model when it does
  not say: `false` by default. See "Rerank" below.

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
          search: { findBy: both, rerank: true },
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

Both take `clauses`, the conditions a query sets beside its search, with every operator a query
takes, `starts-with` among them.

## Splitting

Text that fits in `longest` stays whole. Longer text is cut at headings, then paragraphs, then
sentences, then words. A search can return the matching piece (`passage`). `longest` is at least 50
and at most what the model reads. **No piece is longer than the model reads, title included:** `whole`
keeps one piece per record while the text fits, and splits a longer one by structure at that limit.

A table has no splitting of its own. A table that needs another split goes on another profile.

### By meaning

`{ by: meaning, longest }` cuts a long text where its subject changes: the profile's model reads its
sentences once and the cut falls between the two most different. Pieces still fit `longest`, and text
that fits stays whole and reads nothing.

- **Indexing reads long text about twice, and any edit reads the whole field again**: its
  sentences, then its pieces. A save that leaves the text alone reads nothing; a search, a passage
  and keywords never read sentences. The figure for a table is its estimate's `sentences`.
- **Only on a profile with a model.** A keywords-only profile is refused, and so is a change to
  keywords only while it splits by meaning (`SEARCH_PROFILE_SPLITTING_NEEDS_MEANING`): split by
  structure first.
- **When to use it:** long texts on several subjects with few headings or paragraphs, written
  once, like digests or articles. Text with headings is cut well by structure, for nothing more.
- **Not for text that keeps growing** (a live transcript, a log): each line added reads every
  sentence again, where by structure embeds the last piece or two. Split those by structure.
- A change to or from it on a profile whose tables hold records builds a new index, like any split;
  its estimate's `sentences` says what reading them costs.

### A title on each piece

A long text cut into pieces loses what it is about. `uses.search.title` names a field whose value is
put before each piece when it is indexed for meaning, so a piece found alone still says whose it is.

- A field key of the table's type, or `null` for none. Left out on a later save: unchanged. On the
  save that first makes the table's search: the field named `title`, else `name`, when it is text
  and not the only searched field.
- It helps meaning only. It is never returned in a passage and never searched by keywords. It counts
  inside the longest piece. A profile for keywords only has none.
- **Changing it writes the table's records into a new index, billed** — only those with a
  non-empty title are embedded again; searches use the old index until the switch (see "A change
  that needs a new index builds one"). Send the table save with `validateOnly: true` first. A bad field is refused as
  `TABLE_SEARCH_TITLE_INVALID`, naming the field and why.
- `GET /v1/tables/{id}?expand=searchIndex` answers `searchedInPart`: records whose text makes more
  than 200 pieces. A search reads the first 200 of them.
  A record names its fields that were cut: `indexCutFields` on a record read, and on each record a
  search trial or a comparison answers. It is written when the record is indexed, so a record last
  indexed before the field existed reads empty until it is indexed again.

### See how records split, before you save

`POST /v1/search-profiles/{id}/split-preview` — `{ table, splitting?, title? }`. It answers how many
records make more than one piece and how many pass 200, and the record with the most pieces, cut as
it would be indexed with its title shown once. A draft `splitting`, and a draft `title`, are used when given.
By structure or whole it calls no model and costs nothing; it reads at most the newest 20,000 records
(`complete: false` says it stopped early). To try a question, use `POST /v1/records/try-search`.

By meaning it answers `price` first (`{ record, field, tokens, credits }`) and no pieces, calling no
model. Send the same body with `read: { record, credits }` from that price to read that record's
sentences and see its pieces (`read: true`); it is charged to the project and needs ADMIN. A price
that moved since is refused on `read`, and nothing is charged. `credits` is null when the model has
no price yet; `read` then sends `credits: null` back.

**A search is charged to the project, whoever asks.** By meaning or by both it embeds the question
(a repeated one is answered from the cache), and a rerank is charged; by keywords with no rerank
it costs nothing. Asked over the API or in
the console (any search of records under `/v1/records`, a run of kept questions, a stored query's preview) it is design-time work: an empty
wallet refuses it 402 `BALANCE_BELOW_SOFT_CAP`, and a project at its design limit 402
`DESIGN_SPEND_CAP_EXCEEDED`, before any model is called.

## Rerank and prefer newer

**Rerank.** A second model reads the best 100 results and puts them in a better order. State
`rerank: true` or `false` on one search (a flow step's clause, a saved query,
`POST /v1/records/query`, `POST /v1/records/try-search`), or set `search.rerank` on the profile.

- **Each search that reranks is charged per search**, a flow step's, an endpoint's and an API
  call's alike: what one costs this project now is `rerankCredits` on `GET /v1/projects/{nodeId}/settings?include=search-profiles`. With
  the project's own key, nothing from Kipory's side. Off by default.
- Scores and `minScore` stay the meaning score; only the order moves. If the second model fails, the
  order stays as it was and the answer says so (`rerank.ran: false`); nothing is charged.
- Not for records like another (`QUERY_RERANK_LIKE_RECORD`). A search inside a linked table, and
  `record.aggregate`, do not rerank.
- On a paused project a search that calls a model is refused `403 PROJECT_PAUSED`, both trying
  routes included, and new embeddings wait until it is continued.
- `try-search` reranks each list when `rerank: true`: up to three searches, each charged.
  `explain-search` reranks only when asked.

**Prefer newer.** `preferNewer: { field, halvesAfterDays }` (1 to 365) nudges newer records up by a
date field: a record's push halves every `halvesAfterDays` days of age. A record with no date keeps
its place. Scores stay the meaning score.

- Only by meaning: refused with `findBy` keywords or both (`QUERY_PREFER_NEWER_NEEDS_MEANING`) and
  with rerank (`QUERY_PREFER_NEWER_WITH_RERANK`). The field must be a date or date-time field
  (`QUERY_PREFER_NEWER_FIELD_NOT_DATE`).
- It is a clause of a stored search, not of the records page or Try a search.
- Turning rerank on, or the profile's `findBy` away from meaning, is refused while a stored search
  has `preferNewer`: change the search first.

## Changing a profile

| Change                             | What happens                                                                                  |
| ---------------------------------- | --------------------------------------------------------------------------------------------- |
| Label, default, `findBy`, `rerank` | Free. Takes effect on the next search (a search that reranks costs credits, see above)        |
| **Add keywords**                   | No record is embedded again; each piece is written again, as vector writes (priced below)     |
| Remove keywords                    | Refused while a stored search asks for them, naming the searches                              |
| `splitting`                        | On a profile a table uses: **builds a new index** beside the one in use (below), and bills it |
| A table's `uses.search.title`      | That table's records with a title are written into a **new index** (below), and billed        |
| A table moved to another profile   | With records: **builds a new index** on the target profile, and bills it                      |
| `model`, adding/removing meaning   | On a profile a table uses: **builds a new index** beside the one in use (below), and bills it |

A change that embeds nothing can still write: adding or taking away keywords writes every piece of
each table again, and vector writes are charged. The dry run (`validateOnly: true`) says it per table
in its `embeds`: `records` and `credits` for what is embedded again, `piecesWritten` and
`writeCredits` for what is written. A record saved with no change to its searched text keeps its
pieces: only what they carry is rewritten, which costs nothing.

While keywords are being added, a search by `keywords` answers 503 `SEARCH_KEYWORDS_NOT_READY`, and
a search by `both` answers by meaning and says so (`keywordsNotReady` in the explanation).

**To try another setting on one table,** create a second profile with the same settings, change it,
and move only that table. The others are not indexed again.

**You pick a model. You never pick a dimension count or a distance metric.** Both come from the
model's catalog row. The model is an id from `GET /v1/ai-models?type=embedding`. Listed is not the
same as working: a provider whose account is out of quota refuses every call. Before you choose,
read `GET /v1/ai-calls?project={nodeId}&origins=all&outcome=error` for recent rows whose `errorCode`
is `quota-exhausted`, `quota-refused` or `account-held`, and prefer a model with none.

## When you need a second profile

Most projects need one. Reach for another when:

- a table holds only codes or names — make it `keywords`: nothing is embedded, and only its pieces are written;
- a table needs another split;
- a table needs another model.

Tables on profiles with **different models cannot be searched in one query.** Tables on different
profiles with the same model can. To search several tables by `keywords` or `both`, every one of
them needs keywords.

⚠️ **Vocabulary terms have their own index, and no search profile touches it.** It uses one shared
model for every project, the platform's `substrate-embedding` task, read at the platform root. See
vocabularies (capability pack `vocabularies` — `GET /v1/capability-packs/vocabularies`).

## The sequence

```
POST   /v1/search-profiles                  create — key, model; the rest has defaults
PATCH  /v1/search-profiles/{id}             change — with `version`; a change that needs a new index builds one
GET    /v1/search-index-builds?project=     the project's builds: state, each table's progress, the estimate
POST   /v1/records/compare-search           one question asked of the old index and the new one
PATCH  /v1/search-index-builds/{id}         `{ version, live: "new" }` switches · `{ version, live: "old" }` goes back
DELETE /v1/search-index-builds/{id}         discard the new index; searches never left the old one
DELETE /v1/search-profiles/{id}             `?validateOnly=true` asks first
```

`version` is the row's lock: send back the value you read, or get 409 `VERSION_CONFLICT`. A customer
never sees an index's name: the profile says whether an index is being built (`build`) or kept
(`kept`), nothing else.

### A change that needs a new index builds one

A new `model`, meaning added or taken away, another `splitting`, a table's `title`, or a table moved
to a profile that already indexes: each writes a **second index** beside the one searches use.
Searches keep using the old index, complete, until the switch: by itself once the new index is
ready (the default), or by a person.
Tables moved together from one profile onto another share one build (its `change.tables` lists
them; a project document moving several is one press). Tables leaving two different profiles cannot:
move the second once searches switched to the first build.

1. **Ask first.** Send the PATCH with `validateOnly: true`. `derived.estimate` is the price: records,
   credits (only text that must be embedded), `storage.writeCredits` (writing every piece of the new
   index), minutes, and the storage the second index holds. The minutes are the sweep's own pace: it
   reads every record of the project, not only the build's tables. It says
   `embeddedTwiceUntilSwitch` when the models differ: the second index is stored and billed while both
   exist. It lists every stored search with a minimum score, because another model scores differently,
   and always says that scores compared in an expression or a config value cannot be listed (a step
   by `flowKey` and `stepKey`, a saved query by its key). `estimate` null means the change builds no
   index; `credits` null means the model has no price yet: the cost is not known, never free.
   `estimate.keptQuestions` (how many questions, how many are embedded, and their credits) is what a switch by itself spends
   first: the tables' kept questions, run once on the new index, charged to the project.
2. **Save.** Say what happens at the end with `indexSwitch`: `"when-ready"` (the default) switches
   by itself once every table is written and the kept questions find their records; `"by-hand"`
   waits for a person to switch. **Ask for `by-hand` when a person wants to compare first.** A table
   save that starts a build answers it in `build`, with its estimate; `uses.search` keeps naming what
   searches use. A table moved into an open build of other tables takes that build's setting; asking
   the other one is refused (`SEARCH_INDEX_BUILD_OPEN`). The build's own setting changes with
   `PATCH /v1/search-index-builds/{id}` `{ version, switchWhenReady }`: an EDITOR may, while the
   index is being written. On a ready build `true` switches now, so it needs ADMIN.
3. **Watch.** `GET /v1/search-index-builds/{id}` gives `searchProfileId`, `state` (`building`,
   `ready`, `switched`), each table's `done` of `of`, `stoppedReason` and `held`. A build that
   stopped for `no-credits` goes on when credits are added; searches use the old index meanwhile.
   A build that would switch by itself waits for a person instead, and says why in `held`
   (`{ reason, message, question, at }`): `kept-question-missed` (a kept question's record is not in
   the new index's list, or it cannot search that question; `question` names it), `kept-questions-not-run` (the run could not be made,
   e.g. the model did not answer), or `search-broken` (the switch would break a stored search). The
   profile's `build` and the table's `building` carry the same `held`. Only a person's switch or discard ends
   the wait: `switchWhenReady: true` on a held build is refused. For `search-broken`, change the stored
   search first; until then the switch is refused too.
4. **Compare.** `POST /v1/records/compare-search` with `{ project, table, text }` answers the old
   and the new list, where each record moved, and, when stored searches set a minimum score, how many
   records each list keeps. Do this on real questions before you switch. A list from an index still
   being written says so (`newIndexComplete: false`). Each record is as `POST /v1/records/query`
   answers it, a failed one with its `failure` (`authoredRefusal` when its flow refused it on purpose). `charged` says what the compare spent: an
   embedding per model, and a rerank per list only when you asked `rerank: true`.
5. **Switch or discard.** `PATCH … { version, live: "new" }` moves every table at once; before the
   index is ready it is refused (`SEARCH_INDEX_NOT_READY`). Before it, check `failed` on each table:
   records that could not be indexed. `DELETE` removes the new index and the build, and changes
   nothing for searches; a second press is 404. Switch pressed twice changes nothing. Both are
   ADMIN. Switching ends going back to an older kept index (`estimate.goingBackEnds`).

In a project document the same happens: applying a profile whose `model` differs from the live one
starts a build. The plan (`?indexSwitch=`) and the apply (`indexSwitch`) take `when-ready` (the
default) or `by-hand`: asked of the plan, its apply keeps it. With the command:
`kipory ship <doc> --index-switch by-hand`. Planning the same document again while its build is open plans no change
and says once that the index is being built (`SEARCH_INDEX_BUILDING`); a document asking for other
settings on that profile, the live ones included, is refused with `SEARCH_INDEX_BUILD_OPEN`, naming
the `DELETE` that discards it. An export states the live settings and nothing of the build.

A second change while a build is open is refused (`SEARCH_INDEX_BUILD_OPEN`): switch or discard
first. A free edit (label, `findBy`, `rerank`, adding keywords) goes into both indexes.

### Going back

After a switch the old index is kept for 7 days (`kept.until` on the profile). `PATCH … { version,
live: "old" }` goes back, and **only records changed since the switch are embedded again**: it is
not a second full index. Only what the build changed goes back (model, split, title, profile): a
search edit made since stays. While a newer build of the profile is open, going back is refused
(`SEARCH_INDEX_BUILD_OPEN`): discard that one first. After the 7 days, or when the old model is
retired, going back is refused (`SEARCH_INDEX_BACK_EXPIRED`, `SEARCH_INDEX_BACK_MODEL_RETIRED`) and
the old index is gone. Each build says how many days it keeps the old index (`keptDays`). Going
back's dry run (`validateOnly: true`) answers `derived.recordsChanged`: the records changed since the
switch, each written into the kept index again.

The search profiles list answers one profile per key: the generation in use.

### Kept questions

A question you want to check before a switch is kept with the record it should find:
`POST /v1/kept-questions` `{ project, table, text, record, field?, findBy? }` (50 a table; the record
must be in the table, and the table must search that way: refused with the search's own code
otherwise). A build that switches by itself runs its tables' kept questions once on the new index
first, charged to the project: all found, or none kept, and it switches; one missed (a deleted
record counts as neither), or a run that could not be made, and it waits for a person (`held`).
Before you switch by hand, run them on both indexes with
`POST /v1/kept-questions/run` `{ project, table, index: "both" }`, after `validateOnly: true` told you
the price (one embedding per distinct question text per model; none for a question by keywords;
`credits` null when a model has no price yet). Each
answers its place on the index in use and on the other one; a deleted record answers `record-gone`
and a question the table can no longer search `not-searchable`, each neither better nor worse.

Deleting a profile no table uses removes its index (`indexesRemoved` in the answer), and an old index
kept for going back with it; the dry run says so. A profile with a build open is refused: discard
the build first.

## When indexing fails

A failure does not show on the profile, the table or the record. When the model refuses (quota,
outage), records stay `indexState: "never"` and the table's `?expand=vectorProgress` keeps a
non-zero `remaining`. After two failures the project's alerts say how many records are not
searchable (`records-not-searchable`). The cause is in the AI-call list:
`GET /v1/ai-calls?project={nodeId}&origins=projection&outcome=error`, then `GET /v1/ai-calls/{id}`
for the message. Failed records are retried, at the latest by the daily sweep (08:00 UTC). To move
to a working model, change `model`: that builds a new index, which you compare and switch to.

A record whose processing step found no vendor to try fails with reason
`FUNCTION_UNAVAILABLE`; nothing was charged.

## Asking before you write — `validateOnly`

Create and PATCH (of a profile, a table or a build) take `validateOnly: true` in the body; a delete takes `?validateOnly=true`. The
write's own checks run, nothing is written, and the answer is **200** with a verdict. Judge by
`severity`, never by `code`. A dry run does not check `version`.

## What the platform refuses

- A model on a profile for keywords only (`SEARCH_PROFILE_MODEL_NOT_USED`), or no model on any
  other (`SEARCH_PROFILE_MODEL_REQUIRED`).
- A second change that builds an index while one is open (`SEARCH_INDEX_BUILD_OPEN`); a switch
  before the index is ready (`SEARCH_INDEX_NOT_READY`); going back after 7 days or to a retired model
  (`SEARCH_INDEX_BACK_EXPIRED`, `SEARCH_INDEX_BACK_MODEL_RETIRED`).
- A 51st kept question on a table (`KEPT_QUESTIONS_FULL`), or one whose record is in another table
  (`KEPT_QUESTION_RECORD_NOT_IN_TABLE`).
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
- **A new index changes nothing until it is switched to.** The profile's `model` still names the old
  one while a build is open. Read `build` on the profile to see one.
- **By default a build switches by itself.** Its only check is the kept questions: a table with none
  switches unchecked. Keep questions before the change, or ask `indexSwitch: "by-hand"` to compare
  first.
- **Scores of another model are not comparable.** A stored search with a minimum score may find more
  or fewer records after a switch: the estimate lists them, and compare shows the effect.

## Related

- Tables & types (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`) — the `uses.search` settings that name a profile.
