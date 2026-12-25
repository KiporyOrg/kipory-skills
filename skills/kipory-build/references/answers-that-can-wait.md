# When the answer can wait: `text.generate-later`

Nobody waits for a nightly summary. `text.generate-later` keeps the question, its run ends, and Kipory asks it together with others at the model's lower price. The answer comes within a day, usually in minutes to hours, and **starts a second flow** with it. So the work is two flows: one asks, one uses the answer.

```yaml
# flow `ask-for-summaries`, started by a schedule each night
- key: ask
  function: text.generate-later
  with:
    prompt: "Summarise in three sentences:\n\n{{article.text}}"
    flow: save-summary
    inputs: { articleId: article.id }
    answerInput: summary
    problemInput: problem
    ifLate: ask-now
```

```yaml
# flow `save-summary`: inputs articleId, summary (optional), problem (an optional string)
- key: save
  if:
    - test: { has: summary }
      steps:
        - key: write
          function: record.update
          with: { recordId: articleId, fields: { summary: summary } }
```

- **The step's value is not the answer.** It is a `kipory.LaterQuestion`, the question's id. Nothing later in the same run can read the answer.
- **`answerInput` and `problemInput` are inputs of the second flow**, both optional ones: exactly one of them arrives. The answer has the step's type (`outputSchema`, or text), so the input is typed the same. `problemInput` gets a word when there is no answer: `late`, `no-credit`, `refused`, `wrong-shape` or `not-answered`. A save checks both names (`FLOW_FILLED_INPUT_INVALID`).
- **Hand the second flow what it needs through `inputs`**: the record's id, not the whole record. A day may pass, so it should read the record again rather than trust a copy.
- **`ifLate`** says what a day without an answer means. `ask-now` (the default) asks once more, at the ordinary price. `give-up` starts the second flow with `late`.
- **The model must have the lower price**: a `laterPricePercent` in `GET /v1/ai-models` (`50` is half), null on a model that has none. Any other model fails the step `LATER_PRICE_MISSING`. Bind the step's `task` to one that has it, or name it in `model`.
- **Text and objects only.** A file fails the step (`LATER_TAKES_NO_FILES`): extract its text first. There are no `vocabularyFields`: resolve terms in the second flow.
- **When not to use it:** a person waits for the answer, a later step of the same run needs it, or the question is a yes/no or a closed pick, which `text.decide` answers at once for less.
- **A preview asks at once, at the ordinary price**, shows the answer and starts nothing. An eval run does the same, so write the evals on `text.generate`'s twin of the prompt, or on the second flow with an answer you give it.
- **At most `runs.waiting-questions` questions wait at once** in a project (10,000 unless Kipory set another); past it the step fails `WAITING_QUESTIONS_OVER_LIMIT`. Ask for a large archive in pages.
- **Follow or stop them** at `GET /v1/later-questions` and `POST /v1/later-questions/stop` (`kipory-diagnose`). An answer is charged to whoever the asking run was charged to. Pausing the project holds them; a question not sent yet costs nothing.
