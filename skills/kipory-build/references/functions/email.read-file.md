<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `email.read-file` — Read a saved email

Read an email file (.eml or .msg): sender, subject, text, attachment names.

An HTML email gives its words as text. Attachments are only listed: `file.unpack` saves them as files.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `file` → `kipory.EmailFile`
- **Also found as:** eml, msg, outlook, saved email, forwarded email, email attachment
- **Reads:** One .eml or .msg file. A message forwarded inside it is listed among the attachments. _(shape hint: `file`)_
- **Emits:** One `kipory.EmailFile`: `subject`, `from`, `to`, `cc`, `date`, `text` and `attachments`. `textStatus` says whether the text is whole.
- **Inputs (`with`):** `file`
- **Queue:** 1 attempt, no backoff; waits up to 3 min; cache 1 day — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `includeHtml` | boolean | no | `false` | Also return the message's HTML, when it fits beside the text. |

## Worked example

Reads an order someone sent as a saved email.

#### An order with a PDF

The logo in the signature is marked `inline`, so a later step can leave it out.

Reads `file` → emits `kipory.EmailFile` · 1 in → 1 out

Input:

```
order.eml (message/rfc822)
```

Output:

```
{
  "subject": "Order 1147",
  "from": { "name": "Dana Levi", "address": "dana@example.com" },
  "to": [{ "name": "", "address": "orders@example.com" }],
  "cc": [],
  "date": "2026-12-01T09:30:00.000Z",
  "text": "Hello, our order is attached.",
  "textStatus": "complete",
  "attachments": [
    { "name": "order.pdf", "mime": "application/pdf", "bytes": 48213, "inline": false },
    { "name": "logo.png", "mime": "image/png", "bytes": 3120, "inline": true }
  ]
}
```
