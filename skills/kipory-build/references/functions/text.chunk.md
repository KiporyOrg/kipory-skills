<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `text.chunk` — Split text into chunks

Split long text into smaller pieces, to handle one at a time.

For handling one part at a time. Cuts by length, at headings and paragraphs, or where the subject changes.

- **Group:** values · **Phase:** `inline` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string | kipory.DocumentPage | kipory.DocumentPage[]` → `string[]`
- **Also found as:** split text, chunks, paragraphs, break up text, sections, headings, topics
- **Reads:** One long string, a `kipory.DocumentPage`, or a list of them in order. Empty text gives an empty list. _(shape hint: `string`)_
- **Emits:** An ordered list of chunks, each within `chunkTokens`; with `details`, a list of `kipory.TextPiece`. Stops at `maxChunks`, warning when the tail is dropped.
- **Inputs (`with`):** `text`
- **Rate limit:** 300 per min in bucket `ai-embed`, counted per project — shared with `record.query`, `term.search`

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `by` | `tokens` \| `structure` \| `meaning` | no | `"tokens"` | Where to cut: every so many tokens, by structure, or by meaning. ⚠️ By meaning, a model reads every sentence of a text longer than one chunk, and that costs credits. |
| `encoding` | `cl100k_base` \| `o200k_base` \| `p50k_base` \| `p50k_edit` \| `r50k_base` \| `gpt2` | no | `"cl100k_base"` | The encoding that counts tokens; default `cl100k_base`. |
| `chunkTokens` | integer, more than 0, in tokens | no | `2000` | The longest a chunk may be, in tokens; default 2000. |
| `overlapTokens` | integer, at least 0, in tokens | no | — | Tokens shared by neighbouring chunks; default 200 by tokens, else 0. |
| `maxChunks` | integer, more than 0 | no | `30` | Most chunks to return, default 30; text past it is dropped. |
| `splitAtHeadings` | integer, 1 to 6 | no | — | Start a new chunk at each heading down to this level. |
| `headingsInText` | boolean | no | `false` | Put the headings a chunk sits under in front of it. |
| `details` | boolean | no | `false` | Give each chunk with its headings, position and length. |
| `model` | string | no | — | The model that reads the sentences, by meaning only. |
| `fitModel` | string | no | — | Size chunks to half of what this model reads. |

## Worked example

A fixed-size window slides across the text, and neighbouring chunks share their boundary. The overlap is where the highlight colours blend.

#### Example

Reads `string` → emits `string[]` · 3 chunks · 50 tok · overlap 10

Input:

```
Programmers chunk text into overlapping pieces so that long inputs fit a model's context window without losing continuity.
```

Output:

- Programmers chunk text into overlapping pieces so
- pieces so that long inputs fit a model's context w
- context window without losing continuity.
