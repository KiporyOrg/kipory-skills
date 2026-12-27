# What each part does, in plain words

Every part of a project shows one text: what the project, a flow, a step, a refusal, a table or a feature does, for people who will never read its configuration. It is the part's own `description` in your document. For a part without one, Kipory may write it from the configuration alone; **you know why the part is there**, so ship the text with the part.

## Where it goes

| Part                                 | Place in the document                 |
| ------------------------------------ | ------------------------------------- |
| the project                          | `project.description`                 |
| a flow                               | `flows.<key>.description`             |
| a step, or a `fail` step (a refusal) | `description` on the step itself      |
| a table                              | `tables.<key>.description`            |
| a vocabulary                         | `vocabularies.<key>.description`      |
| a feature                            | its `line` (`references/features.md`) |

## What makes a text true

- Say what the part does for the people who use the product: "Records the loan", not "record.create on loan".
- **Say the condition.** A step inside an `if` does not always happen: "When a note is given, shortens it to one line."
- For a `fail`, say when the flow refuses: "Refuses when the member already has three open loans."
- Say only what the configuration does. A plan, a hope or a reason belongs in the ship's `--note`, which Kipory's writer is shown when it writes about that change.
- Leave out whether a schedule or trigger is switched on: that changes without the part changing.

An endpoint, schedule or trigger needs none: Kipory's code says what it runs, from the flow's own text. One to three sentences; one is best for a step. Block steps (`if`, `each`, `parallel`, `try`) and `return` need none.

## After each ship

`kipory plan` and `kipory ship` print `texts owed:` with the changed parts whose text is `missing`, or `outdated`: the part changed after its text was written. Then:

1. `kipory texts` prints each one with its place, the text it has now, and the facts to write from, with the conditions the part runs under. `--json` gives the same as data.
2. Write the missing ones, and the outdated ones that are no longer true, into the document, and ship it.
3. An outdated text of the document's own that still holds needs no edit: `kipory texts --true flows.borrow.description,flows.borrow.steps.save.description`. It counts as current until the part changes again. A part that changed after you read it is refused, so you look again.

A text written by Kipory can't be confirmed: leave it, and Kipory writes it again where the project lets it, or ship your own.

**A person's words stay theirs.** `replaces words a person wrote:` in a plan means your document changes or removes a text a person wrote. Keep theirs unless they asked.

A part with `questions` (`GET /v1/descriptions/texts?project={nodeId}`) is one Kipory could not explain from the configuration alone. If you know the answer, write the part's own `description`.

## Over HTTP

`GET /v1/descriptions/texts?project={nodeId}` reads every part's one text, who wrote it and whether it is outdated. `GET /v1/descriptions/owed?project={nodeId}` pages what is owed, and `POST /v1/descriptions/confirm { project, texts: [{ elementRef, asOf }] }` (EDITOR) says a text still holds, with the `asOf` you read beside its facts. `started: false` means the deployment does not keep the project's texts this way yet: nothing is owed.

## When Kipory writes, and who pays

Kipory writes a text only after a person agreed to pay for it, up to a limit a month; what you ship costs no credits. `GET /v1/descriptions/agreement?project={nodeId}` says who pays (`paidBy`), what writing everything that is owed is expected to cost, and what this month has cost. Agreeing (`PUT /v1/descriptions/agreement`) and withdrawing (`DELETE /v1/descriptions/agreement`) are for a signed-in admin: a key gets `403 SESSION_REQUIRED`. Tell the person the expected cost and leave the choice to them.
