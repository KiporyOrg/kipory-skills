# Try an agent, change it, read what it did

Every route's fields are in `api/agents.md`. Each takes `project`, the project's node id, and most take `agent`, its key.

## Change one without its people noticing

An apply of the document is live at once. To try first, work on a draft:

1. **Draft.** `PUT /v1/agent-drafts` with the agent as the document writes it, and the `version` you read (`null` for the first); `POST /v1/agent-drafts/discard` throws it away. It may name flows and skills that don't exist yet. `GET /v1/ready-agents` holds agents to start from, with the tools they need.
2. **Try.** `POST /v1/agent-tries` with `on: "draft"` and a message; read it at `GET /v1/agent-tries/{id}` until every turn has an `endedAt`. A tool that writes is not called: the step says what it would have been called with. `POST /v1/agent-tries/{id}/stop` ends its turn, and `POST /v1/agent-tries/from` plays a kept conversation again from one of its messages. A try costs credits like a conversation.
3. **Test.** `POST /v1/agent-tests` keeps messages and what must be true: a tool called, or not, it `ended` by itself, or a sentence a model judges. `POST /v1/agent-tests/run` plays them on the draft or the live agent, `GET /v1/agent-tests` says what went wrong. With `tests.nightly: "on"` they are played on the live agent every night, and `tell.email` hears when one that passed fails twice in a night.
4. **Publish.** Plan and apply a document that states this one agent (`kipory-build`). The draft goes with it.

`GET /v1/agent-versions` lists what was live, `GET /v1/agent-figures` the last 30 days, `GET /v1/agent-harnesses` each harness with every value in force.

**What to test.** One question it must look up (`called`, the tool's name), one it can't answer (`says`: "The assistant said that it does not know"), and one for each thing it must never do, asked by someone who insists.

## Read what it did

- **Conversations and jobs.** `GET /v1/agent-chats` lists them, newest first (`jobs=true` for jobs alone), `GET /v1/agent-chats/{id}` reads one with every step, its time and cost. One begun while `conversations.team` was off shows no word of it. The AI calls of a person's conversation are always logged without words. A flow it runs as a tool is a run like any other: the team reads what the agent gave it (`kipory-diagnose`).
- **A job that waits.** `POST /v1/agent-chats/{id}/answer` with the open step's `question` says yes or no; `POST /v1/agent-chats/{id}/stop` ends it.
- **Notes.** `GET /v1/agent-notes` lists the project's notes, those that wait for your yes (with the note each would replace), and the notes about people in a file with `team: true`. `POST /v1/agent-notes/{id}/decide` takes a waiting one in or throws it away, `POST /v1/agent-notes` adds one of yours, `DELETE /v1/agent-notes/{id}` removes one.

## When it does the wrong thing

| What you see                                                       | Look at                                                                                                                |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| It answers without looking anything up                             | the tool's description (when to use it), then an instruction that names the tool                                       |
| It calls a tool with a wrong value                                 | that input's own description, with an example value                                                                    |
| It makes something up when nothing is found                        | what the tool answers for "nothing": say it in the description, and tell it in the instructions to say it doesn't know |
| A job ends `not-done` though the answer is right                   | the `done.list` sentence that does not allow for this case; the try's steps name it under `untrue`                     |
| A job ends `model-calls`, `time` or `same-call`                    | its limits, or a tool that answers too much or never what is asked                                                     |
| A tool that should run by itself waits                             | `toolRules.writes` of the harness: only a harness of your own loosens it (`settings.md`)                               |
| It answers from a page's or a record's text as if it were an order | an instruction that such text is information, and a `beforeTool` flow for what must never happen                       |
