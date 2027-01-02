<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `agent.ask` — Ask an agent, and wait

An agent works on a task, and the flow goes on with its answer.

The run rests while the agent works; unanswered, `status` is `no-answer`. With `person`, it answers a visitor, remembering earlier messages.

- **Group:** run · **Phase:** `control` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `a task and values` → `kipory.AgentAnswer`
- **Also found as:** agent, wait for an agent, agent's answer, ai worker, research and go on, ask an assistant, sub-agent, whatsapp bot, answer customers, chatbot
- **Reads:** The task, and the values the agent works with, from `inputs`. _(shape hint: `a task and values`)_
- **Emits:** A `kipory.AgentAnswer`: how the job ended in `status`, and the agent's `answer`. A preview gives no job and answers `done` with a stand-in text.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `agent` | string | yes | — | The key of the agent, like `contract-reader`. ⚠️ The agent acts for the person this run acts for, or for the project when it acts for nobody. |
| `task` | union | yes | — | What it has to do: a fixed text, slot path or expression. |
| `inputs` | object | no | `{}` | Values it gets with its task: paths, fixed values or expressions. |
| `person` | union | no | — | Who writes from outside: a path to their phone number or account. |
| `waitFor` | integer, at least 1 | no | `7` | How long to wait for its answer, at most 30 days. ⚠️ Say what happens when it is not done: test `status` for `done` before you use `answer`. |
| `unit` | `minutes` \| `hours` \| `days` | no | `"days"` | What `waitFor` counts: minutes, hours or days. |

### `task` — one of

- `string`
- `number`
- `boolean`

**An object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**An object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

### `person` — one of

- `string`
- `number`
- `boolean`

**An object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**An object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

## Worked example

A flow saves a contract, asks an agent which terms are unusual, and writes to the client with what it found.

#### Read a contract

The agent was done after four minutes.

Reads `object` → emits `kipory.AgentAnswer` · 1 in → 1 out

Step settings (`with`):

```json
{
  "agent": "contract-reader",
  "task": {
    "literal": "Which terms of this contract are unusual?"
  },
  "inputs": {
    "contract": "contract.text"
  },
  "waitFor": 2,
  "unit": "hours"
}
```

Input:

```
{
  "client": "Paper Mill",
  "text": "This agreement…"
}
```

Output:

```
{
  "status": "done",
  "answer": "Two terms are unusual: …"
}
```
