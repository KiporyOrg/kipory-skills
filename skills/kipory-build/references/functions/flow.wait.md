<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `flow.wait` — Wait, then go on

Stop here and go on later: after a time, at a date, or when called.

What the run did so far is saved first. Nothing runs or costs while it waits.

- **Group:** run · **Phase:** `control` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `until and wakeName` → `kipory.WaitResult`
- **Also found as:** wait, delay, pause, sleep, remind later, follow up days later, until a date
- **Reads:** Reads the date in `until` and the name in `wakeName`; `for` is a fixed number. _(shape hint: `until and wakeName`)_
- **Emits:** A `kipory.WaitResult`: whether the time came or another flow woke it, with what that flow passed on. A preview doesn't wait.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `for` | integer, at least 1 | no | — | How long to wait, in the chosen unit; at most 30 days. ⚠️ Over 30 seconds: only among the flow's own steps or in an `if`, where no caller waits for the answer. |
| `unit` | `seconds` \| `minutes` \| `hours` \| `days` | no | `"minutes"` | What the wait is counted in: seconds, minutes, hours or days. |
| `until` | union | no | — | A date and time to wait for, instead of a length. |
| `wakeName` | union | no | — | A name another flow can call to end the wait sooner. ⚠️ Make it yours to find again, like `order-` and the order's id; at most 200 characters. |

### `until` — one of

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

### `wakeName` — one of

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

A flow sends an offer, waits three days, and then looks whether it was accepted before it reminds.

#### Three days

Three days later the same run goes on with its next step.

Reads `object` → emits `kipory.WaitResult` · 1 in → 1 out

Step settings (`with`):

```json
{
  "for": 3,
  "unit": "days"
}
```

Input:

```
{
  "id": "of_12",
  "to": "customer"
}
```

Output:

```
{
  "endedBy": "time"
}
```
