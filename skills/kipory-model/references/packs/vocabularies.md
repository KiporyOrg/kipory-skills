<!-- generated: kipory-skills references · source: the deployment's capability packs (`GET /v1/capability-packs`) · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Capability pack — Vocabularies

> **Source of truth for facts:** endpoint paths and request shapes → live `GET /v1/openapi.json`
> (design plane); the `record.tag`, `term.list` and `term.search` settings → live `GET /v1/functions`. This pack
> carries judgment, not the field lists.

## What it is

A named list of terms that records are filed under: the topic of a ticket, the category of a
product, the tags of a post. Records that say the same thing differently end up under the same term.

Three parties share the work, and each owns one part:

- **The vocabulary owns the list:** its terms, what each means, whether the list may grow, how long
  it may be.
- **The table owns the filing:** `uses.vocabularies` says which vocabularies its records are filed
  under, and from which fields.
- **Kipory owns the rest:** asking the model, checking the answer, saving it, trying again, keeping a
  person's choice, and undoing a change of the list.

So filing needs no flow. State the list and one line on the table:

```json
{
  "vocabularies": {
    "topic": {
      "label": "Topic",
      "description": "What a support message is about.",
      "terms": [
        {
          "key": "billing",
          "label": "Billing",
          "means": "Payments, invoices, refunds and changing a plan.",
          "alsoCalled": ["invoices", "payments"]
        },
        {
          "key": "sign-in",
          "label": "Sign-in",
          "means": "Getting into the account: passwords, codes, locked accounts."
        }
      ]
    }
  },
  "types": {
    "Message": {
      "type": "object",
      "required": ["subject", "body"],
      "properties": {
        "subject": { "type": "string" },
        "body": { "type": "string" }
      }
    }
  },
  "tables": {
    "Messages": {
      "owner": "project",
      "type": "Message",
      "uses": { "vocabularies": { "topic": { "from": ["subject", "body"] } } }
    }
  }
}
```

Every message created or changed from now on is filed under one topic, a moment after it is saved.
A table has a `description` and no `label`; a vocabulary and each of its terms have a `label`.

## When you need it, and when you don't

- **Against a plain field.** Use a field when a caller or a step just writes the value. Use a
  vocabulary when the value should come from a shared list: with a meaning per term, a tree, counts,
  or names that change without touching the records.
- **Against an `enum` answered by a decision.** A few fixed options that only one flow reads are a
  field of a `text.decide` answer. A vocabulary earns its place when people see or edit the list, when
  records are filtered or counted by it, or when it grows.
- **Against a relation.** When the thing on the other end has its own fields and its own life, it is
  a record, and you want a relation (capability pack `relations-and-links` — `GET /v1/capability-packs/relations-and-links`).

## Write what each term means

⭐ **`means` decides whether filing is right.** On 40 invented support messages, the same list and the
same model filed 21 right with labels alone and 40 with one sentence per term. Say what belongs under
the term, and what goes to its neighbour when the two are close. Where a record may have several terms,
do not send it to the neighbour when it is about both: say in the table's `guidance` to choose each one.

- **`alsoCalled`** holds other names of the same thing. A value equal to one of them is the term, in
  any letter case, without asking a model. A name belongs to one term under one parent
  (`TERM_NAME_TAKEN`).
- **`examples`** are short texts that belong under the term. Add them where the meaning alone keeps
  going wrong.
- **`children`** nest terms inside one vocabulary, to any depth. There is no parent vocabulary: a
  category with topics under it is one list. A record is filed under the most specific term that
  fits, and a question for the upper one can ask for everything `below` it.
- **`code`** is the term's id in an outside list, and **`pinned`** keeps it whatever the size rules
  say.

A term's `key` is optional on `POST /v1/vocabularies/{id}/terms`; the platform makes it from the label.
One you send may use the letters of any script, in words joined by single dashes (`rock-pool`), up to 128
characters. Keys are unique in the vocabulary. A sent key that the list already holds is answered `existed` with
the term as it is: a seed never relabels and never brings back an archived term, so sending a longer
list again is safe.

## The table's line

`uses.vocabularies` is an object, by vocabulary key. The tables pack (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`) has the
rest of `uses`.

| Setting    | What it does                                                                                                                                                                 |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `{}`       | Lists the vocabulary. Only people, keys and flows file records.                                                                                                              |
| `from`     | The fields a record is filed by. Kipory files it when it is created and whenever one of them changes.                                                                        |
| `max`      | The most terms a record may have. 1 when left out: a category. Say 5 for tags: the main term comes first, however sure the model is, and others join it from a score of 0.5. |
| `guidance` | What to look for in this table's records. What a term means belongs on the term.                                                                                             |
| `pick`     | `{ flow, params? }`: your own flow chooses instead of the built-in choice. See [Your own logic](#your-own-logic).                                                            |

⚠️ **A vocabulary the table does not list is not read.** A record answers exactly the vocabularies of
its table, and filing into another one is refused (`RECORD_VOCABULARY_NOT_SURFACED`).

⚠️ **Do not give a vocabulary the key of a field of the table.** A record read carries each vocabulary
under its key, so the term would hide the field. The table is refused with
`USES_VOCABULARY_SHADOWS_FIELD`.

### What happens after the save

Filing runs in the background, after the record is saved, and the save never waits for it. A record
read says how it stands in `filings`: who chose and how sure (`score`), or why it still waits. A
`reason` comes only from your own pick flow; the built-in choice gives none.

- A failed try is made again after 1, 5, 30 and 120 minutes and 12 hours, and then stays `failed`.
- A project out of credits waits: its records are filed once it can pay.
- A list over 40 terms is first narrowed by search to the 40 nearest ones, so its length costs little.
- A record on a processing table is filed when its processing ends, by what the flow wrote.
- Filing that changes a record's terms sends the platform event `record.filed`, so an
  event trigger (capability pack `triggers` — `GET /v1/capability-packs/triggers`) can start a flow. Do not write a flow that polls for terms.

### How sure it must be

Each choice has a score from 0 to 1. Two settings of the vocabulary say what it leads to:

- **`fileFrom`** (0 when left out): a less sure choice is not filed. The record then fits nothing, so a
  growing list asks for a new name. It does not apply to your own pick flow.
- **`sureFrom`** (0.5 when left out): a filing below it is made, and listed for a person under
  `GET /v1/vocabularies/{id}/unsure`.

⭐ **Set them by your own records.** `GET /v1/vocabularies/{id}/picks` lists the last choices with their
scores, those that filed nothing included. `sureFrom` below `fileFrom` is refused
(`VOCABULARY_LIMITS_CROSSED`).

### Records you already have

Changing `from`, or `guidance` or a meaning, files nothing that is stored: it would cost credits
nobody asked for. `GET /v1/record-filings` counts the records of a table by how they stand: `current`; `unfiled`, never filed; `outdated`, filed by
fields or settings that changed since; `failed`; `waiting`; and `locked`, a person's choice. Then:

1. `POST /v1/record-filings/try` shows what up to 20 records would get, beside what they have, and
   saves nothing. `with` tries table settings you have not saved, such as `guidance`, and `terms` a list
   you have not saved, so you can try a vocabulary before you create it.
2. `POST /v1/record-filings` with `validateOnly: true` says how many records and the expected cost.
3. The same call without it files them: `scope: "due"` for those left behind, `"all"` when the terms
   changed. `POST /v1/record-filings/stop` ends it.

<!-- field-ok: outdated — a counter `GET /v1/record-filings` answers -->

## Who may change a filing

⭐ **A person's choice stands.** Once a person files a record, no model, flow, key or `reprocess`
changes it. `PUT /v1/records/{id}/vocabularies/{vocabularyKey}` with `{ termIds }` states a record's
terms in one vocabulary; with `{ release: true }` it gives the choice back to Kipory. A key that tries
to change a person's choice is refused 409 `RECORD_FILING_LOCKED`.

From a flow, use `record.tag`:

- It states the record's **whole** filing in that vocabulary. Terms you leave out are taken off, and an
  empty list clears it. Files under many terms are one step with a list, not a step per term.
- `terms` takes keys, names, or the answers of an AI step. A value the list does not hold is left out
  and reported as a warning (`RECORD_TAG_VALUES_UNKNOWN`), never invented.
- It answers `false` when a person chose the terms before.
- `chosenBy: "user"` says that the product's own signed-in user picked them. Say it only when that is
  true, because nothing automatic changes them afterwards.

What such a user may do is the vocabulary's `endUsers`:

| `endUsers` | The user…                                                                        |
| ---------- | -------------------------------------------------------------------------------- |
| `use`      | chooses among the terms, for everybody                                           |
| `personal` | files for themselves, under terms or names of their own, which nobody else reads |
| `add`      | chooses for everybody, and a new name joins the list at once                     |

## A list that grows, and stays the size you want

`grow: false` (the default) closes the list: a record that fits nothing stays without a term. A closed list
with no term yet is `blocked` until somebody adds the first one, so give it one or two to start.

With `grow: true`, a record that fits nothing asks for a name. **The name waits; it does not join.**
Records that ask for the same name are counted together, so the count is your evidence.
`GET /v1/vocabularies/{id}/names` lists them, and `POST /v1/vocabularies/{id}/names/{nameId}` answers
one: a new term, another name of a term, or dismissed. The records that asked are then filed without
asking a model again.

`size` keeps the list short by a rule:

```json
{
  "grow": true,
  "size": { "max": 30, "keep": "most-used", "window": 90, "check": "weekly" },
  "apply": "ask"
}
```

- On its `check` day, Kipory compares waiting names with the weakest terms. A name takes a place when
  it leads by `margin` (0.2, which is 20%), so two close ones do not swap back and forth.
- **`keep`** decides who stays: `most-used`, `newest`, `{ formula }` or `{ flow }`. A formula is JSONata
  over a term's facts, such as `recordsInWindow * attributes.weight`.
- **A term a person made or pinned always stays**, and so does every term stated in a document or added
  with a key, and a waiting name that somebody accepted by itself. Only terms that a check added can leave. So a `max` below the number of those is refused
  (`VOCABULARY_SIZE_TOO_SMALL`), and a full list refuses a new one (`VOCABULARY_FULL`).
- **`apply: "ask"`** proposes the change to a person; `"auto"` makes it. With `ask` and room in the list,
  the check has nothing to swap: the names go on waiting, and its answer lists them as `proposed`. A change of more than a third
  of the list waits for a person either way.
- `POST /v1/vocabularies/{id}/check` looks now; with `validateOnly: true` it only says what it would do.
- `GET /v1/vocabularies/inbox` is everything that waits for a person, in all lists of the project.

The platform events `vocabulary.name-waits` and `vocabulary.changed` tell a flow about both.

### Every change can be taken back

`GET /v1/vocabularies/{id}/changes` lists the versions of a list: who changed it, which terms, how many
records moved. `POST …/changes/{changeId}/undo` puts terms and records back as they were; records that
a person filed since keep their terms. The newest version goes first: an older one that a later one
stands on is refused (`VOCABULARY_CHANGE_UNDO_REFUSED`). Merging two terms is one such version, so a
wrong merge is not lost work.

## Your own logic

Climb only as far as you need. Each step costs more upkeep than the one before:

1. **Settings:** `max` on the table; `fileFrom`, `size` and `apply` on the vocabulary.
2. **Words:** `means` and `alsoCalled` and `examples` on a term, `guidance` on the table.
3. **A formula** in `size.keep`.
4. **Your own flow** in one of two places. It answers; Kipory checks and saves.
5. **Any flow** that calls `record.tag`, with only `{}` on the table.

| Place      | Named in                            | Takes                                                                         | Answers                           |
| ---------- | ----------------------------------- | ----------------------------------------------------------------------------- | --------------------------------- |
| **pick**   | `uses.vocabularies.<key>.pick.flow` | `record`, `terms`, and `max` and `vocabulary` and `params` if it wants them   | `filing`: `kipory.FilingAnswer[]` |
| **upkeep** | `size.keep.flow`                    | `terms`, `waiting`, and `size` and `vocabulary` and `params` if it wants them | `changes`: `kipory.TermChange[]`  |

- Type the inputs with `kipory.TermChoice[]` for a pick flow's `terms`, and `kipory.TermFacts[]` and
  `kipory.WaitingName[]` for an upkeep flow.
- A pick answer is `{ term }` with the key of a term it was given, or `{ name }` to ask for one the
  list lacks, each with an optional `score` (0 to 1) and `reason`.
- The flow writes nothing. One with a step that writes does not fit, and an edit that stops a named
  flow from fitting is refused (`USES_VOCABULARY_PICK_UNFIT`, `VOCABULARY_KEEP_UNFIT`).
- `GET /v1/vocabularies/flows?for=pick` (or `upkeep`) lists the project's flows that fit.
- The lock, `max`, the protection of people's terms and the third-of-the-list limit hold for your flow
  as for the built-in way. When it fails, the records keep the terms they have and it is tried again;
  the built-in way never steps in quietly.

## Finding and counting by term

A `term` clause works in `record.query`, in a view, and in `POST /v1/records/query`:

```json
{ "kind": "term", "vocabulary": "topic", "slug": ["billing"], "below": true }
```

`below` adds everything under the term. `op: "not-in"` asks for records under none of the terms, and
`op: "none"` for records under no term at all.

⭐ **Filter counts come with the answer.** Add `counts: ["topic"]` to the query and the first page says
how many of all matching records each term has. Do not count in a loop, a query per term. A record
under two terms counts under both, so the numbers do not add up to the total.

## Lists from elsewhere

- **Ready-made:** `GET /v1/vocabularies/ready-made` lists them with their publisher and licence;
  `POST /v1/vocabularies/{id}/terms` with `readyMade` loads one whole.
- **From another project of your organization:** `GET /v1/vocabularies/offered` names the lists offered to
  yours. Create yours with `follows: { project, vocabulary }`: it copies that list now and whenever it
  changes there.
  State no `grow` and no `size` and no `termAttributes`, and edit its terms where they come from
  (`VOCABULARY_FOLLOWED`). For one that is missing, `POST /v1/vocabularies/{id}/suggestions` on yours: it
  waits for a person in the list's own project, and `GET` on the same path says what became of it.
- **To other projects:** `offered: true` lets every project of the top organization follow the list.
  `offeredTo` narrows that to one organization above your project, by an id from `levels` in
  `GET /v1/vocabularies/offered`. `GET /v1/vocabularies/{id}/followers` names who follows. A follower
  that a change no longer reaches keeps the terms as its own list for good, so send the change with
  `validateOnly: true` first: `VOCABULARY_OFFER_ENDS` names them.
- **From a file:** up to 500 rows a call, with `code` and `under` (the `code` of the row above) for a
  tree.

## Is it working?

`GET /v1/vocabularies?project=…&expand=readiness,stats` answers one of four states, worst first:

- **`blocked`**: it cannot file. The list is empty and may not grow.
- **`inert`**: no table lists it.
- **`unproven`**: nothing was filed under it yet, or not for a long time. Normal for a new one.
- **`ready`**: listed, and filing.

Every reason is given, not only the one that set the state. `stats.filed` is the number to watch
afterwards: how many of the model's choices people kept, and how many they corrected.
`GET /v1/vocabularies/{id}/unsure` lists the records that the model filed with a score below `sureFrom`.

## Labels in other languages, and term attributes

A term has one default `label`. When readers read in several languages, give each term `labels`: a
language tag (`he`, `pt-BR`) to text, at most 20. Each is also a name of the term. When a project needs
facts about each term (a `group`, a sort `rank`), declare them on the vocabulary as `termAttributes`,
each a `key`, a `type` (`text`, `number` or `boolean`) and whether it is `required`, and give each term
its `attributes`. Keep both here rather than in a copy in project config, because a copy drifts.

- A value the declaration does not allow is a `422 VALIDATION_FAILED` whose message starts
  `TERM_ATTRIBUTE_INVALID:`. `required` binds what a person or a document writes; a term that joined
  from a waiting name may lack it.
- Dropping an attribute removes its values from every term, and changing its `type` can, so both need
  ADMIN. A document that does either warns `DOCUMENT_DELETE_CASCADED` with the count. Adding one is
  EDITOR.
- A document term that leaves out labels or attributes it holds loses them, and the plan warns
  `FIELD_RESET_TO_DEFAULT` on it.
- A record's term carries `labels` and `attributes` in flows and in API reads, each left out when
  empty. Pick the reader's language in an expression with `$termLabel(term, lang)`: the exact tag, then
  its language (`he-IL` → `he`), then `label`. The platform keeps no language for a person: pass it.

## Renaming a vocabulary

State the new key on the same vocabulary. Never delete it and create another: that strips its terms off
every record.

- **How:** `PATCH /v1/vocabularies/{id}` with the new `key`, or the vocabulary's row in a project
  document stated by its `id` under the new key. Preview with `POST /v1/projects/{nodeId}/document/plan`,
  or with `validateOnly: true` on the PATCH: both answer `renames[]` and write nothing.
- **What moves, in one transaction:** every term with its id, every record's filing, every table's
  `uses.vocabularies` entry, every function setting and every view's `term` clause that names it.
  Nothing is filed again.
- **What it never edits:** expressions and templates that spell the old key. The plan lists each in
  `renames[].candidates`. Change each in the same document, or name its step (`<flowKey>.<stepKey>`) in
  `keepExpressions`. One left unsettled refuses the rename with `RENAME_CANDIDATE_UNRESOLVED`.
- **What breaks:** `renames[].exposures`. An outside caller that filters by `?term=<old>:<slug>` gets
  the answer for a vocabulary the project never had. There is no alias.
- **Who:** ADMIN. New runs wait up to about five seconds while it applies (`renames[].pauseMs`).
- **Refused, and nothing moves:** `RENAME_NAME_TAKEN` when another vocabulary, or a field of a table
  that lists it, has the new key. A change that breaks a caller's contract is refused with 409
  `CONTRACT_BREAK_NOT_ACCEPTED` until `acceptBreaks` names each endpoint or table; an
  endpoint only test users have called (`uncalled` on its row) needs no name.

The inverse rename is the undo.

## What will bite you

- **In a document, `terms` is the whole list.** A term you leave out is removed, and while
  records carry it the apply is refused: archive or merge that one first. To add a few, use `POST /v1/vocabularies/{id}/terms`. Leave `terms` out to keep the
  list as it is, which is what you want for one that grows.
- **Deleting a vocabulary strips its terms off records.** Ask first with `validateOnly=true` in the
  query, with the same query you will delete with: it answers how many tables, terms and records it
  reaches. It is refused while something uses it (`REMOVED_STILL_USED`, or `VOCABULARY_FIELD_STILL_READ`
  for a step that reads it off records), and until `assignedTerms` says what happens to terms that
  records carry.
- **A term is deleted only when nothing points at it.** Otherwise archive it.
  `GET /v1/terms?expand=usage` says so per term in `deleteRefusal`: `null` means it can go.
  `treeCount` there counts the records under the term or anything below it.
- **A list of records shows two terms of each at most.** `termCount` says how many it has; the read of one
  record has them all.
- **`GET /v1/terms` answers one page.** Follow `nextCursor` until it is `null`.
- **Every edit needs the `version` you last read**, of the vocabulary or of the term. A stale one is 409
  `VERSION_CONFLICT`. Filing never moves it.
- **`term.list` gives a flow the list itself**: a page's filter, a form's choices, a tree. It answers
  `kipory.Term` rows by label, each with its `labels`, parent and attributes; `$termLabel(term, lang)`
  picks the label to show. `parentTermId` lists the terms directly under one. More than `limit`
  (200, at most 1 000) come back cut, with the warning `TERM_LIST_CUT`.
- **`term.search` is for finding terms, not for filing.** Use it for a search box over the list. To file
  records, state `from` on the table.
- **Keys cannot be a name every record has**, such as `id`, `status` or `terms`
  (`VOCABULARY_KEY_INVALID`).

## Related

- Tables & types (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`) — `uses.vocabularies` and the rest of a table.
- Relations & links (capability pack `relations-and-links` — `GET /v1/capability-packs/relations-and-links`) — when the value is a record rather than a term.
- Triggers (capability pack `triggers` — `GET /v1/capability-packs/triggers`) — starting a flow when a record was filed or a name waits.
- Flows & steps (capability pack `flows-and-actions` — `GET /v1/capability-packs/flows-and-actions`) — building a pick or an upkeep flow.
- Authoring order (capability pack `authoring-order` — `GET /v1/capability-packs/authoring-order`) — a vocabulary before the table that lists it.
