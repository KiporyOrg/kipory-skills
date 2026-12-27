# File records under terms

Read this when records need a topic, a category or tags. `references/packs/vocabularies.md` has what each setting means; this is the order to do it in, and how to know that it works.

## The steps

1. **Write the list with meanings.** One sentence per term on what belongs under it. Where two are close, say which one wins ("a charge after cancelling is Billing, not Cancelling"). One list can be a tree: nest with `children`.
2. **Put the line on the table:** `uses.vocabularies: { topic: { from: [subject, body] } }`. Name the fields a person would read to decide, and no others: each is read, and paid for, on every filing. `uses` is sent whole, so read it first and add to it.
3. **Try it on stored records:** `POST /v1/record-filings/try` with the table, the vocabulary and up to 20 record ids. It answers the terms each would get, with a score and a reason, and saves nothing. When one is wrong, change that term's `means` or `alsoCalled`, not the table's `guidance`, and try again.
4. **Create one record and read it.** Filing comes a moment after the save, so read again until `filings` says who chose. `waiting` with a reason is normal for some seconds. Do not poll from a flow: the platform event of the vocabularies pack tells it, through an event trigger.
5. **File the records you already have**, if any. `POST /v1/record-filings` with `validateOnly: true` says how many and the expected cost: tell the person before you send it without. `POST /v1/record-filings/stop` ends one that is running.
6. **Ask whether it works:** `GET /v1/vocabularies/{id}?expand=readiness,stats`. `readiness.reasons` names what is missing, and `stats.filed` counts how many choices people kept and corrected.

## Which way for which wish

| The person says                                    | Do                                                                                            |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| "Put each one in a category"                       | `from`, and leave `max` out (1)                                                               |
| "Tag them"                                         | `from` and `max: 5`                                                                           |
| "New topics should appear by themselves"           | `grow: true`. A new name waits for a person, unless `size` and `apply: auto` say how it joins |
| "Keep it at 30, the ones people use"               | `size: { max: 30 }`; `keep: newest`, a formula or your own flow for another rule              |
| "I choose them by hand"                            | `{}` on the table, and `PUT /v1/records/{id}/vocabularies/{vocabularyKey}`                    |
| "My users tag their own things"                    | `endUsers: personal`, and a flow with `record.tag`, `chosenBy: user`                          |
| "The category follows from a rule, not from words" | a flow that calls `record.tag`, with `{}` on the table                                        |
| "Our own logic picks, the rest stays as it is"     | `pick: { flow }`: it takes `record` and `terms`, answers `filing`, and writes nothing         |
| "Show how many there are of each"                  | `counts: [topic]` on the records query, not a query per term                                  |

## Looking after a list

- **See what waits:** `GET /v1/vocabularies/inbox`, new names and proposed changes over all lists of the project.
- **Let the size rule look now:** `POST /v1/vocabularies/{id}/check`, first with `validateOnly: true`.
- **Answer a proposed change:** `POST /v1/vocabularies/{id}/changes/{changeId}/apply`, or `POST /v1/vocabularies/{id}/changes/{changeId}/drop` for no. It is the person's call: show them the terms it names first.
- **Go back:** `GET /v1/vocabularies/{id}/changes` lists the versions, and `POST /v1/vocabularies/{id}/changes/{changeId}/undo` takes back the newest.
- **See where the model was unsure:** `GET /v1/vocabularies/{id}/unsure`, records filed with a score below the list's `sureFrom` (0.5 unless set). Several under one term mean its `means` needs work.
- **Set how sure it must be:** `GET /v1/vocabularies/{id}/picks` has the model's last choices with their scores. Read where the wrong ones start: a list's `fileFrom` leaves a record under it without a term, and `sureFrom` lists the ones between for a person.
- **A known outside list:** `GET /v1/vocabularies/ready-made` has them, with the licence to show the person.
- **A list another project of the organization offers:** `GET /v1/vocabularies/offered?project=` names them; create yours with `follows`, and it changes when theirs does.
- **A term that a followed list lacks:** `POST /v1/vocabularies/{id}/suggestions` on yours sends it to the project that keeps the list, and people there decide. `GET /v1/vocabularies/{id}/suggestions` says what became of each. Only the text you type is sent, no records.
- **Offer your own:** `offered: true`, with `offeredTo` for one organization above yours instead of all. `GET /v1/vocabularies/{id}/followers` names who follows. Offering it to fewer lets some of them go for good: send `validateOnly: true` first, and show the person the projects its warning names.
- **Your own flow:** `GET /v1/vocabularies/flows?for=pick` (or `upkeep`) lists the project's flows that fit.

## What goes wrong

- **Nothing is filed.** No `from` on the table, an empty list with `grow: false`, or a project out of credits. `readiness` and the record's `filings` say which.
- **One record keeps its old terms.** A person chose them. Nothing automatic changes that until `{ release: true }`.
- **A key is refused `409 RECORD_FILING_LOCKED`.** The same, met by a key.
- **A change is refused `VOCABULARY_FULL`.** The list is at `size.max`: archive one, or raise it.
- **`VOCABULARY_FOLLOWED`.** The list belongs to another project. Change its terms there, or suggest the missing one.
- **A term edit answers `409 VERSION_CONFLICT`.** Read the term's `version` from `GET /v1/terms` (paged: walk `after`) and send it again.
