# The retrieval pipeline, step by step

Two halves. The write half indexes and is declared; the read half answers and is one step.

## Write half — a record becomes searchable

There is nothing to build: declare `search` in the type's `uses` (`kipory-model`) and the platform
splits and indexes each record, for meaning, keywords or both as the table's search profile says. Indexing is asynchronous: a record of a searchable table
reads `processing` until it is indexed, then `ready`.

## Read half — which records, and how close?

One step. `record.query` with a `search` clause returns the records, ranked, with their fields
and a score for each:

| #   | Function          | Reads                               | Emits                                         | Why it is here                                |
| --- | ----------------- | ----------------------------------- | --------------------------------------------- | --------------------------------------------- |
| 1   | `record.query`    | the question (`text`), or a record  | `records`, `scores`, `bounded`, `explanation` | rank by the phrase, narrowed by exact clauses |
| 2   | `text.rerank`     | question + `{ id, text }[]`         | `{ id, relevance }[]` — no text               | precision the score alone does not give       |
| 3   | `value.transform` | records, or rerank hits + the texts | `{ id, text }[]`                              | pick the text the model should read           |
| 4   | `text.sanitize`   | `items`: `{ id, text }[]`           | `{ id, sanitizedText }[]`, or a string        | retrieved text is untrusted input             |
| 5   | `text.generate`   | question + wrapped sources          | the answer                                    | the answer                                    |

Steps 2–5 are only for an answer a model writes; step 2 is optional among them. A list of matching
records, or a match-or-new decision, is step 1 and a `value.transform`.

- **Step 1** takes the question as text (`text`) or a record id (`likeRecordId`). By meaning or
  both it embeds the phrase with the model the profile names, a model call billed inside the step;
  by keywords, or by record, it calls no model. `limit` (1–100, default 50) is how many come back.
- **`scores`** lists `{ id, score }` in rank order, which is the order of `records`. A score may be
  null. With `passage: true` an entry also carries `passage: { index, text }`, the record's
  best-matching part.
- **Step 3** shapes the rows into `{ id, text }`: the field you want read, or the passage when you
  asked for one. After a re-rank it also joins each rerank hit back to its text by `id`, in rerank
  order — rerank drops the text and sanitize needs it back.
- **Step 4** reads `idField` and `textField` (defaults `id`, `text`) from each item; handed rerank
  hits directly it wraps every source as an empty `<doc>`. It cuts each body at `maxCharsPerItem`
  (4 000 characters by default), so raise it for whole documents. `outputShape: "joined"` emits the
  blocks as one string, ready for a prompt. The skill's main page has the whole contract, the nonce
  included.

## Citing a record

Number the sources, and never have a model copy a record id. An id is 25 characters, and a model that repeats one now and then loses its last character: the answer is right and its citation names no record. Give each row its place in the `value.transform` before `text.sanitize`, ask for that number, and read the record back from the rows:

```yaml
- key: sources
  function: value.transform
  with:
    expression: '$list($map(q.records, function($r, $i) { { "id": $string($i + 1), "text": $r.body } }))'
# … text.sanitize and text.generate, whose output type has `source: number?`
- key: cited
  function: value.transform
  with:
    expression: '($n := reply.source; { "id": $n ? q.records[$n - 1].id : null })'
```

A number outside the list leaves `cited.id` out, so read an absent or null `cited.id` as no source.

## Match or new, by score

The same step answers "is this the thing we already have?". Read the best score and decide in
bands:

| #   | Function          | Reads                                                  | Emits                                      |
| --- | ----------------- | ------------------------------------------------------ | ------------------------------------------ |
| 1   | `record.query`    | the new item's text                                    | the closest records, with `scores`         |
| 2   | `value.transform` | `records`, `scores`, your marks                        | `{ band: "same" \| "ask" \| "new", best }` |
| 3   | `text.decide`     | the candidate and the new item, on `band = "ask"` only | a yes/no with its probability              |

Step 3 sits inside an `if` that tests `{ eq: [match.band, { literal: ask }] }` (the transform keyed
`match`); every test is false on nothing, so a transform that answered nothing asks no model.

Keep the two marks in project config rather than in the expression, so they can be tuned without
editing the flow. `minScore` on the clause removes what is below the low mark before step 2 sees
it.

## Tuning, in the order that pays

1. **How it finds.** `findBy`: `keywords` for names, codes and ids, `meaning` for questions in
   plain words. Compare all three on real questions with `POST /v1/records/try-search`.
2. **Part size.** Too large and the match is diluted; too small and the answer loses context. It
   is the profile's `splitting` (`project.ai.searchProfiles`, `kipory-model`); changing it indexes
   the profile's tables again.
3. **`limit`.** Widen the net before you sharpen it.
4. **`minScore`.** Set it from scores you have looked at, not from a guess: run the query without
   it and read `scores` for matches you know are right and wrong. Not with `keywords`.
5. **Re-rank.** Fixes ordering, not recall: it can only re-order what the search already returned.
6. **`passage`.** Hands the model the part that matched instead of the whole document; it does not
   change which records come back.

Pin the quality first with an eval suite (`kipory-prove`), or every one of these is a guess whose
effect nobody measured.
