<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `person.ask` — Ask a person

Ask one person a question by email, wait, and go on with their answer.

The run is saved and rests. A reminder goes out halfway; with no answer in time, `choice` is `no-answer`.

- **Group:** run · **Phase:** `control` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `the question and its values` → `kipory.PersonAnswer`
- **Also found as:** approve, approval, ask my manager, human in the loop, confirm by email, decision, sign off, review before sending
- **Reads:** Reads the question, the details, whom to ask, and the values in `facts` and `correct`. _(shape hint: `the question and its values`)_
- **Emits:** A `kipory.PersonAnswer`: the pressed button's key in `choice`, the note, and the values as the person left them. A preview asks nobody and takes the first button.
- **External dependency:** Kipory mail — One email with a link, and one reminder halfway, by Kipory's own mail service.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `question` | union | yes | — | The question, in one sentence. |
| `details` | union | no | — | What the person should know before they decide. |
| `email` | union | no | — | The address to ask; whoever opens the link can answer. ⚠️ Anyone with the link can answer; for a decision that matters, ask one of the project's people. |
| `userId` | union | no | — | Or one of the project's people, who signs in to answer. |
| `buttons` | object[], 2 to 4 items | no | `[{"key":"approve","label":"Approve"},{"key":"decline","label":"Decline"}]` | Two to four answers the person can press. |
| `facts` | object | no | `{}` | Values shown beside the question, each under its name. |
| `correct` | object | no | `{}` | Values the person may change before they answer. |
| `note` | `off` \| `optional` \| `required` | no | `"optional"` | Whether the person can, or must, write a note. |
| `waitFor` | integer, at least 1 | no | `7` | How long to wait for an answer, at most 30 days. ⚠️ Say what happens when nobody answers: test `choice` for `no-answer`. |
| `unit` | `minutes` \| `hours` \| `days` | no | `"days"` | What `waitFor` counts: minutes, hours or days. |

### `question` — one of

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

### `details` — one of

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

### `email` — one of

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

### `userId` — one of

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

### `buttons` — each item

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `key` | string | yes | — | What the flow reads as `choice`, like `approve`. |
| `label` | string, at most 40 characters | yes | — | What the person sees. |

## Worked example

A flow reads an invoice, asks the owner whether to pay it, and pays only when they press Approve.

#### Approve an invoice

The owner corrected the amount and pressed Approve.

Reads `object` → emits `kipory.PersonAnswer` · 1 in → 1 out

Step settings (`with`):

```json
{
  "question": "Should we pay this invoice?",
  "email": "ownerEmail",
  "facts": {
    "supplier": "invoice.supplier"
  },
  "correct": {
    "amount": "invoice.amount"
  }
}
```

Input:

```
{
  "supplier": "Paper Mill",
  "amount": 420
}
```

Output:

```
{
  "answered": true,
  "choice": "approve",
  "values": { "amount": 402 }
}
```
