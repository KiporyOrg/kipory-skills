<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `text.generate-later` — Generate text later

Ask an AI model for less, and get the answer within a day.

Your question waits with others, for the model's lower price. Its answer starts a run of the flow you name.

- **Group:** ai · **Phase:** `inline` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — Each run keeps its own question, so a new run asks again.
- **I/O:** `any+` → `kipory.LaterQuestion`
- **Also found as:** batch, half price, cheaper ai, overnight, in bulk, many at once, not urgent, summarize later, background ai
- **Reads:** Any values the prompt names, and what the other flow starts with, from `inputs`. A file fails the step. _(shape hint: `any+`)_
- **Emits:** A `kipory.LaterQuestion`: the question's id, never its answer. A preview asks at once at the ordinary price, shows the answer and starts nothing.
- **External dependency:** a model provider — The provider that hosts the model and takes questions that can wait.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `temperature` | number, 0 to 2 | no | — | How much the answer may vary; empty uses the model's own. |
| `reasoningEffort` | `none` \| `low` \| `medium` \| `high` | no | — | How hard the model thinks first; `none` where it allows. ⚠️ Reasoning is billed as output; left out, the model runs at its own default effort. |
| `model` | union | no | — | The model to use; empty uses this step's model. ⚠️ Only a model with a lower price for answers that can wait; any other fails the step. |
| `task` | string | no | `"extraction"` when unset | The AI task whose model answers; empty uses `extraction`. |
| `outputSchema` | union | no | — | The answer's type; empty means the answer is text. |
| `flow` | string | yes | — | The key of the flow each answer starts, like `save-summary`. ⚠️ Each answer starts one run of it, when it comes: in minutes, or up to a day later. |
| `inputs` | object | no | `{}` | What that flow also starts with: paths, fixed values or expressions. |
| `answerInput` | string | yes | — | That flow's input the answer arrives in; it may be empty. |
| `problemInput` | string | yes | — | That flow's input told why no answer came, like `late`. |
| `ifLate` | `ask-now` \| `give-up` | no | `"ask-now"` | What happens when no answer came within a day. ⚠️ `ask-now` pays the ordinary price for that question; `give-up` starts the flow with no answer. |

### `model` — one of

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

### `outputSchema` — one of

**`kind: ref`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `ref` | yes | — | A named shape from the project's types, by key. |
| `ref` | string | yes | — | The key of an existing type this points at. |

**`kind: list`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `list` | yes | — | An array of values. |
| `element` | any `outputSchema` alternative | yes | — | The shape at this position, one level in. |

**`kind: optional`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `optional` | yes | — | A value that may be absent altogether. |
| `inner` | any `outputSchema` alternative | yes | — | The shape at this position, one level in. |

**`kind: union`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `union` | yes | — | One of several shapes; a step writes only one. |
| `members` | a list of `outputSchema` alternatives, at least 2 items | yes | — | The alternatives, at least two. |

**`kind: record`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `record` | yes | — | A map from text keys to values of one type. |
| `valueType` | any `outputSchema` alternative | yes | — | The shape at this position, one level in. |

**`kind: recordRef`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `recordRef` | yes | — | One stored record, given by its id. |
| `table` | string | yes | — | Which table the id refers to. |

## Worked example

Every night a schedule leaves one question for each new article. By morning each answer has started the flow that saves it.

#### Summarize overnight

The run ends here. `save-summary` starts once with the summary and the article's id.

Reads `object` → emits `kipory.LaterQuestion` · 1 in → 1 out

Step settings (`with`):

```json
{
  "flow": "save-summary",
  "inputs": {
    "article": "article.recordId"
  },
  "answerInput": "summary",
  "problemInput": "problem",
  "ifLate": "ask-now",
  "prompt": "Summarize in three sentences:\n\n{{article.text}}"
}
```

Input:

```
{
  "recordId": "f81c2a9d0e44",
  "text": "The ingestion pipeline was rewired this quarter to land every record through a unified handler registry."
}
```

Output:

```
{
  "questionId": "0b9d4c1e-6a57-4d0a-9a51-3f1f6f0a7c55"
}
```
