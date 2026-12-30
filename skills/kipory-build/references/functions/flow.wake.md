<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `flow.wake` — Wake waiting flows

Let every run that waits for a name go on, and pass it values.

It wakes the runs already waiting, once this run saves. A run that fails wakes nobody.

- **Group:** run · **Phase:** `inline` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A wait ends once: a run started again wakes only the runs that began to wait since.
- **I/O:** `the name and data` → `kipory.WakeSent`
- **Also found as:** wake, resume, continue a waiting flow, signal, payment arrived, stop waiting
- **Reads:** Reads the name, and the values in `data`. _(shape hint: `the name and data`)_
- **Emits:** A `kipory.WakeSent` with the name that was called. It doesn't say how many runs waited; a preview wakes nobody.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `name` | union | yes | — | The name the waiting flow gave in `wakeName`. |
| `data` | object | no | `{}` | Values to pass on; the waiting flow reads them in `data`. |

### `name` — one of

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

When a payment arrives, a second flow wakes the order that waits for it.

#### A payment arrived

The order's run goes on and reads the amount.

Reads `object` → emits `kipory.WakeSent` · 1 in → 1 out

Step settings (`with`):

```json
{
  "name": "payment.orderName",
  "data": {
    "amount": "payment.amount"
  }
}
```

Input:

```
{
  "orderName": "order-1042",
  "amount": 60
}
```

Output:

```
{
  "name": "order-1042"
}
```
