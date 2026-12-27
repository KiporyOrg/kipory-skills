<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `agent.start` — Give an agent a job

One of the project's agents works on a task after this run.

The job starts once this run saves; a failed run gives none. Its answer can start the flow you name.

- **Group:** run · **Phase:** `inline` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — Each run gives its own job, so a new run gives it again.
- **I/O:** `a task and values` → `kipory.AgentJob`
- **Also found as:** agent, background agent, ai worker, research on a schedule, watch pages, write a report, assign a task
- **Reads:** The task, the values the agent works with, from `inputs`, and what the other flow starts with, from `flowInputs`. _(shape hint: `a task and values`)_
- **Emits:** A `kipory.AgentJob`: the job's id, never its answer. A preview gives no job.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `agent` | string | yes | — | The key of the agent, like `page-watcher`. ⚠️ The agent acts for the person this run acts for, or for the project when it acts for nobody. |
| `task` | union | yes | — | What it has to do: a fixed text, slot path or expression. |
| `inputs` | object | no | `{}` | Values it gets with its task: paths, fixed values or expressions. |
| `flow` | string | no | — | The key of the flow its end starts, like `save-report`. ⚠️ It starts once, when the job ends: in minutes, or later when the agent waits for a person. |
| `flowInputs` | object | no | `{}` | What that flow also starts with. |
| `answerInput` | string | no | — | That flow's input for the agent's answer. |
| `problemInput` | string | no | — | That flow's input for the reason there is no answer. |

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

## Worked example

Every Monday a schedule asks an agent for a report. The flow named in the step saves it when it is done.

#### A weekly report

The run ends here. `save-report` starts once, with the report.

Reads `object` → emits `kipory.AgentJob` · 1 in → 1 out

Step settings (`with`):

```json
{
  "agent": "report-writer",
  "task": {
    "literal": "Write the weekly report on new orders."
  },
  "inputs": {
    "week": "schedule.firedAt"
  },
  "flow": "save-report",
  "flowInputs": {
    "week": "schedule.firedAt"
  },
  "answerInput": "report",
  "problemInput": "problem"
}
```

Input:

```
{
  "firedAt": "2026-10-12T07:00:00Z"
}
```

Output:

```
{
  "jobId": "as_0b9d4c1e-6a57-4d0a-9a51-3f1f6f0a7c55"
}
```
