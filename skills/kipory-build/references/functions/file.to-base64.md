<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `file.to-base64` — Write a file as text

Turn a file into base64 text, to send inside an API request.

For services that take a file inside JSON. A download link is lighter where the service accepts one.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `file` → `string`
- **Also found as:** base64, encode a file, data url, file in json, attachment content
- **Reads:** One file of any kind, at most 10 MB. _(shape hint: `file`)_
- **Emits:** One text of letters, digits, `+`, `/` and `=`, with no line breaks. A file too large for a step's value fails the step (`FILE_TOO_LARGE`).
- **Inputs (`with`):** `file`
- **Queue:** 1 attempt, no backoff; waits up to 1 min; cache 1 hour — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `dataUrl` | boolean | no | `false` | Start with `data:<type>;base64,`, as a web page needs it. |

## Worked example

Writes a small picture as text for a service's JSON request.

#### A picture

The picture's bytes as text, its type in front.

Reads `file` → emits `string` · 1 in → 1 out

Step settings (`with`):

```json
{
  "dataUrl": true
}
```

Input:

```
stamp.png (image/png)
```

Output:

```
"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAK…"
```
