<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `email.send` — Send an email

Send one email to one person.

`to`, `subject` and `text` come from the run or are fixed. It sends after the run saves; previews never send.

- **Group:** send · **Phase:** `inline` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — Each run stages its own message, so a new run of the same input sends it again.
- **I/O:** `to, subject, text` → `string`
- **Also found as:** mail, notify by email, email someone, send message, newsletter, attachment
- **Reads:** `to` (any address), `subject` and `text` (plus an optional `html`), each a slot path, fixed value or expression, and optionally `attachments` and one of the project's named senders. _(shape hint: `to, subject, text`)_
- **Emits:** The message's id — not a receipt: it leaves only if the run finishes and saves. Past the project's daily mail cap the step fails (`project-mail-cap-reached`).
- **External dependency:** Kipory mail — Delivered by Kipory's own mail service from the sending address; no key of the project's own.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `sender` | string | no | — | One of the project's senders; left out, its default address. ⚠️ Left out, the default address sends; a sender the project does not name refuses the save. |
| `to` | union | yes | — | The address to send to. ⚠️ One recipient per step; a list here is refused, not fanned out. |
| `subject` | union | yes | — | The subject line. |
| `text` | union | yes | — | The plain-text body, required even with HTML. ⚠️ On a schedule that re-runs every step, this sends again every tick. |
| `html` | union | no | — | Optional HTML version of the message. ⚠️ The plain-text body is still required; an HTML-only message reads blank in text clients. |
| `replyTo` | string | no | — | Optional address replies go to, instead of the sending address. ⚠️ Left empty, replies go to the sending address; only a trigger on emails to the project hears them. |
| `inReplyTo` | union | no | — | The `messageId` of a received email, to answer in its conversation. ⚠️ Mail programs also compare the subject: answer `Lunch` with `Re: Lunch`. |
| `attachments` | union[] | no | — | Files to attach: each value one file, or a list of files. ⚠️ At most 10 files and 10 MB together; programs, scripts and web pages are refused. |

### `to` — one of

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

### `subject` — one of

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

### `text` — one of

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

### `html` — one of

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

### `inReplyTo` — one of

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

### `attachments` — each item is one of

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

Sends one message earlier steps put together and answers its id. It leaves after the run saves; a flow that fails later sends nothing.

#### Run succeeds

The run now owes this message. It leaves once the run saves; the id reads what happened to it.

Reads `{ to, subject, body }` → emits `string` · 1 in → 1 out

Step settings (`with`):

```json
{
  "sender": "digest",
  "to": "draft.to",
  "subject": "draft.subject",
  "text": "draft.body"
}
```

Input:

```
{ "to": "sam@example.com", "subject": "Your weekly digest", "body": "Three new items…" }
```

Output:

```
"7c1f0c9e-3b52-4a5e-9d0a-2f6b8e41a7d3"
```

#### Run fails later

The step succeeded and nothing is sent: a failed run discards what it staged. The id names no message.

Reads `{ to, subject, body }` → emits `string` · 1 in → 1 out

Step settings (`with`):

```json
{
  "sender": "digest",
  "to": "draft.to",
  "subject": "draft.subject",
  "text": "draft.body"
}
```

Input:

```
{ "to": "sam@example.com", "subject": "Your weekly digest", "body": "Three new items…" }
```

Output:

```
"7c1f0c9e-3b52-4a5e-9d0a-2f6b8e41a7d3"
```

#### In a preview

It succeeds and sends nothing. Every real check still runs; a warning says one message would have gone.

Reads `{ to, subject, body }` → emits `string` · 1 in → 1 out

Step settings (`with`):

```json
{
  "sender": "digest",
  "to": "draft.to",
  "subject": "draft.subject",
  "text": "draft.body"
}
```

Input:

```
{ "to": "sam@example.com", "subject": "Your weekly digest", "body": "Three new items…" }
```

Output:

```
"preview-not-sent"
```
