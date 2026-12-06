<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `push.send` — Send a push notification

Notify people on their phones.

Reaches every device the people registered, once the run saves; a failed run notifies nobody. Each device delivery costs credits.

- **Group:** send · **Phase:** `inline` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — Each run stages its own push, so a new run of the same input notifies again.
- **I/O:** `people and text` → `kipory.PushSendResult`
- **Also found as:** push notification, notify, alert phone, send to phone, mobile notification
- **Reads:** The people, from `recipient`, and the title, body, data, collapse key, thread and badge, each from its setting. A payload over the services' size limit fails the step. _(shape hint: `people and text`)_
- **Emits:** A `kipory.PushSendResult` — how many people and devices the push addressed. A preview sends nothing and says what it would have.
- **External dependency:** Apple and Google push — Delivered through Apple's and Google's push services, with the push keys the project stores for its apps.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `recipient` | union | no | `{"kind":"self"}` | Whom to notify; the run's own person unless you name others. ⚠️ A device gets pushes only once its app registered it, through a push key the project stored for that app. |
| `kind` | `alert` \| `background` | no | `"alert"` | `alert` shows title and body; `background` silently wakes the app, data only. |
| `title` | union | no | — | The title; required for an alert. |
| `body` | union | no | — | The body text; required for an alert. |
| `data` | union | no | — | An object of strings the app receives. |
| `collapseKey` | union | no | — | A same-key alert replaces the one shown; at most 64 bytes. ⚠️ On Android only an alert takes the key; a background push shows nothing to replace. |
| `threadId` | union | no | — | Stacks alerts of one thread together; on iPhone only. |
| `badge` | union | no | — | The icon's number, the same for every recipient. ⚠️ One number for every recipient; for a count per person, send one push per person in an `each`. |
| `sound` | `default` \| `none` | no | `"default"` | Whether an alert plays the device's sound. |
| `urgency` | `normal` \| `high` | no | `"normal"` | `high` delivers at once even when the device saves power. ⚠️ Use `high` sparingly. |
| `expiresIn` | integer, 0 to 2419200, in seconds | no | `86400` | Seconds to keep trying an offline device; 0 tries once. |

### `recipient` — one of

**`kind: self`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `self` | yes | — | The person this run acts for; not in a run for nobody. |

**`kind: person`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `person` | yes | — | One person an earlier step names. |
| `userId` | string | yes | — | The person's id. |

**`kind: people`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `people` | yes | — | A list of people an earlier step names. |
| `userIds` | string | yes | — | A list of person ids; ids outside the project are skipped. |

### `title` — one of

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

### `body` — one of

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

### `data` — one of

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

### `collapseKey` — one of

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

### `threadId` — one of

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

### `badge` — one of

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

When a new item lands in a feed a person follows, their phone shows it.

#### The run's own person

One person, three devices — two phones and a tablet.

Reads `object` → emits `kipory.PushSendResult` · 1 in → 1 out

Step settings (`with`):

```json
{
  "recipient": {
    "kind": "self"
  },
  "kind": "alert",
  "title": "item.feed",
  "body": "item.title",
  "sound": "default",
  "urgency": "normal",
  "expiresIn": 86400
}
```

Input:

```
{
  "title": "High water at 06:12",
  "feed": "Harbour daily"
}
```

Output:

```
{
  "people": 1,
  "skipped": 0,
  "devices": 3
}
```
