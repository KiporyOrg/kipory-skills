<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `event.emit` — Send an event

Send an event, with its data, to anything listening.

Its payload comes from the run or is fixed. Inside an `each`, elements then run one at a time.

- **Group:** run · **Phase:** `inline` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — Every emission gets a new event id, so a new run publishes the event again and starts every trigger listening for it again.
- **I/O:** `event payload` → `nothing`
- **Also found as:** publish event, notify, trigger, signal, broadcast
- **Reads:** Reads the configured `payload`; its value becomes the event payload (validated against the event type's payload schema). _(shape hint: `event payload`)_
- **Emits:** Nothing — the event goes onto the live stream. The step gives no value for a later step to read.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `category` | string | yes | — | The category of the event to send. |
| `event` | string | yes | — | Which of your project's events to send. |
| `payload` | union | no | — | The event's payload; empty for none. |
| `record` | union | no | — | The record it is about, by id; empty uses the run's own. |

### `payload` — one of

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

### `record` — one of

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

Publishes an event other flows can listen for. Nothing comes back.

#### Event sent

The payload is published under the configured event name. The step writes no slot.

Reads `object` → emits `nothing` · 1 in → (empty)

Step settings (`with`):

```json
{
  "category": "orders",
  "event": "ready",
  "payload": "payload"
}
```

Input:

```
{
  "recordId": "ckwx0a1b2c3d",
  "status": "READY"
}
```

Output:

```

```
