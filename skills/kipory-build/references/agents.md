# Agents

An agent is a model that works in turns with instructions, files, skills and flows of the project as its tools: the document's `agents`, `harnesses` and `skills` (`packs/project-document.md`). Everything it does is a setting, and one you leave out is its harness's. Agents are off until Kipory's staff switch them on for a project; a plan then says `AGENT_LIMIT_REACHED`.

What it may keep, and what its people were told, the team reads and corrects by its own routes (`api/agents.md`):

- **Notes.** `GET /v1/agent-notes` lists the project's notes, those that wait for your yes, and the notes about people in a file with `team: true`. `POST /v1/agent-notes/{id}/decide` takes a waiting one in or throws it away, `POST /v1/agent-notes` adds one of yours, `DELETE /v1/agent-notes/{id}` removes one.
- **Conversations.** `GET /v1/agent-chats` lists those begun while `conversations.team` was on, `GET /v1/agent-chats/{id}` reads one. An earlier one stays its person's alone.
