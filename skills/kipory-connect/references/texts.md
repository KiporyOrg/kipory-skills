# What each part does, in plain words

Every part of a project shows one text: what the project, a flow, a step, a refusal, a table or a feature does, for people who will never read its configuration. It is the part's own `description` in your document. For a part without one, Kipory may write it from the configuration alone; **you know why the part is there**, so ship the text of the project, each flow, table, vocabulary and feature with the part.

**Steps and refusals are optional.** What they do follows from their configuration, and your text there keeps Kipory from writing one. Write one when you know something the configuration doesn't show, and leave the others out: Kipory writes the rest once the project's admin agreed to its price. Never fill them in with a script. A text that only repeats the step's key or the refusal's message counts as none.

It is not decoration: the product's people read it in Studio instead of the configuration.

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
- **Say who or what is left out.** When a step reads only some states, name them: "Reminds everyone with a booked place; people on the waiting list get nothing", not "Reminds every visitor".
- Don't state a use the flow doesn't check. A flow that changes the skill of any open booking is not "for bookings the model was unsure about".
- Say only what the configuration does. A plan, a hope or a reason belongs in the ship's `--note`, which Kipory's writer is shown when it writes about that change.
- Leave out whether a schedule or trigger is switched on: that changes without the part changing.

**The project's own text tells what its features do.** Making the first set of features, or changing them, makes it `outdated`, so run `kipory texts` after that too, and confirm it or write it again.

An endpoint, schedule or trigger needs none: Kipory's code says what it runs, from the flow's own text. One to three sentences. Block steps (`if`, `each`, `parallel`, `try`) and `return` need none.

## After each ship

A ship ends by saying how many the whole project owes; a step or a refusal counts only when it carries a text of yours and changed since.

`kipory plan` and `kipory ship` print `texts owed:` with the changed parts whose text is `missing`, or `outdated`: the part changed after its text was written. Then:

1. `kipory texts` prints each one with its place, the text it has now, and the facts to write from, with the conditions the part runs under. `--json` gives the same as data.
2. Write the missing ones, and the outdated ones that are no longer true, into the document, and ship it.
3. Read each outdated text beside its facts. One of the document's own that still holds needs no edit: `kipory texts --true flows.borrow.description,flows.borrow.steps.save.description`. It counts as current until the part changes again. A part that changed after you read it is refused, so you look again.

A text written by Kipory can't be confirmed: leave it, and Kipory writes it again where the project lets it, or ship your own.

Don't leave an outdated text standing: where an admin agreed to the price, Kipory writes that part again at their cost and shows its text instead of yours.

**A person's words stay theirs.** `replaces words a person wrote:` in a plan means your document changes or removes a text a person wrote. Keep theirs unless they asked.

A part with `questions` (`GET /v1/descriptions/texts?project={nodeId}`) is one Kipory could not explain from the configuration alone. If you know the answer, write the part's own `description`.

## Over HTTP

`GET /v1/descriptions/texts?project={nodeId}` reads every part's one text, who wrote it and whether it is outdated. `GET /v1/descriptions/owed?project={nodeId}` pages what is owed, and `POST /v1/descriptions/confirm { project, texts: [{ elementRef, asOf }] }` (EDITOR) says a text still holds, with the `asOf` you read beside its facts.

Once a person agreed to Kipory's writing, Kipory also tells the whole project as one text in chapters. `GET /v1/descriptions/story?project={nodeId}` reads it, each sentence with what it rests on and whether it is behind the configuration; `GET /v1/descriptions/story/contents?project={nodeId}` reads only its opening and its chapter titles. Read it for what a project you did not build does as a whole; nobody edits it.

## When Kipory writes, and who pays

Kipory writes a text only after a person agreed to pay for it, up to a limit a month; what you ship costs no credits. `GET /v1/descriptions/agreement?project={nodeId}` says who pays (`paidBy`), what writing everything that is owed is expected to cost, and what this month has cost. `secondLook` says whether another AI call checks each text about a flow, and what it adds. Agreeing (`PUT /v1/descriptions/agreement`) and withdrawing (`DELETE /v1/descriptions/agreement`) are for a signed-in admin: a key gets `403 SESSION_REQUIRED`. Tell the person the expected cost and leave the choice to them.
