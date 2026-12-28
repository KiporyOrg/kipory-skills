# Agents

An agent is a model that works in turns with instructions, files, skills and flows of the project as its tools: the document's `agents`, `harnesses` and `skills` (`packs/project-document.md`). Everything it does is a setting, and one you leave out is its harness's. A plan past the project's `agents.per-project` limit says `AGENT_LIMIT_REACHED`; where the limit is 0, agents are not switched on there. An agent has no price of its own: its model calls and the flows it runs cost credits as they do in a flow.

What it may keep, and what its people were told, the team reads and corrects by its own routes (`api/agents.md`):

- **Notes.** `GET /v1/agent-notes` lists the project's notes, those that wait for your yes, and the notes about people in a file with `team: true`. `POST /v1/agent-notes/{id}/decide` takes a waiting one in or throws it away, `POST /v1/agent-notes` adds one of yours, `DELETE /v1/agent-notes/{id}` removes one.
- **Conversations.** `GET /v1/agent-chats` lists an agent's conversations, `GET /v1/agent-chats/{id}` reads one with every step, its time and cost. One begun while `conversations.team` was off shows no word of it. The AI calls of a person's conversation are always logged without words. A flow it runs as a tool is a run like any other: the team reads what the agent gave it.

## Give one a job

A flow's step `agent.start` gives an agent work with nobody in a chat: put the flow on a schedule, a trigger or an endpoint. Use an agent on the `background@1` harness.

- **The step.** `agent`, `task` and `inputs` say who works on what. `flow` names the flow the job's end starts, `answerInput` its input for the answer, and `problemInput` its input for the reason there is none; both are optional inputs. Work that is not done fills `problemInput`, and `answerInput` too when the agent wrote a draft. The problem is a word: `stopped` (a person stopped it), `not-started` (its agent is gone or off), or why it ended, like `not-done`, `model-unavailable`, `credits`, `time`, `no-reply`. The step gives a job's id, never the answer: the job starts after the run saves.
- **Done.** `done.list` holds what must be true of the answer. A model checks each one, and the agent tries again while one is untrue. A sentence about a case that may not happen must allow for that, such as "… ; an answer without a change is right too", or the model finds it untrue. After its last try the job ends as not done, and the flow gets the draft with the problem.
- **Helpers.** `helpers` lets it split its work among copies of itself. They can't ask, change anything or split further.
- **A question.** A tool that asks first waits for your team: `POST /v1/agent-chats/{id}/answer` says yes or no, `POST /v1/agent-chats/{id}/stop` ends the job. `tell` says who gets the email.

`GET /v1/agent-chats` lists jobs beside conversations. Preview the flow first: a preview checks the step and gives no job.

## Change one without its people noticing

An apply of the document is live at once. To try first, work on a draft:

1. **Draft.** `PUT /v1/agent-drafts` with the agent as the document writes it, and the `version` you read (`null` for the first); `POST /v1/agent-drafts/discard` throws it away. It may name flows and skills that don't exist yet. `GET /v1/ready-agents` holds agents to start from, with the tools they need.
2. **Try.** `POST /v1/agent-tries` with `on: "draft"` and a message; read it at `GET /v1/agent-tries/{id}` until every turn has an `endedAt`. A tool that writes is not called: the step says what it would have been called with. `POST /v1/agent-tries/{id}/stop` ends its turn, and `POST /v1/agent-tries/from` plays a kept conversation again from one of its messages. A try costs credits like a conversation.
3. **Test.** `POST /v1/agent-tests` keeps messages and what must be true: a tool called, or not, it `ended` by itself, or a sentence a model judges. `POST /v1/agent-tests/run` plays them on the draft or the live agent, `GET /v1/agent-tests` says what went wrong.
4. **Publish.** Plan and apply a document that states this one agent (`references/document.md`). The draft goes with it.

`GET /v1/agent-versions` lists what was live, `GET /v1/agent-figures` the last 30 days, `GET /v1/agent-harnesses` each harness with every value in force.
