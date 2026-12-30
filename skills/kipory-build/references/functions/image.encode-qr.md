<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `image.encode-qr` — Make a QR code

Turn a link or a text into a QR code picture.

For tickets, menus and payment links. Black on white with the white edge that phones need.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves this file again under the new attempt's key.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `string` → `file`
- **Also found as:** qr code, generate qr, barcode, ticket code, link as a picture
- **Reads:** One text: a web link, `WIFI:…` details, a contact or plain words in any language. _(shape hint: `text`)_
- **Emits:** A `FileRef` for the picture, saved to storage. A text too long for a code fails the step (`QR_TOO_LONG`): 2,331 Latin letters at `M`, about half in Hebrew.
- **Inputs (`with`):** `text`
- **Queue:** 2 attempts, exponential from 1 s; waits up to 3 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `format` | `png` \| `svg` | no | `"png"` | `png` for screens and email, `svg` for print at any size. |
| `size` | integer, 100 to 2000, in pixels | no | `512` | How wide and high the picture is, in pixels. |
| `correction` | `L` \| `M` \| `Q` \| `H` | no | `"M"` | What may be covered: L 7%, M 15%, Q 25%, H 30%. |
| `name` | union | no | — | The file's name; its ending is added when missing. |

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

Makes the code for a guest's ticket from its link.

#### A ticket's link

A square picture that opens the link when scanned.

Reads `string` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "format": "png",
  "size": 512,
  "correction": "M"
}
```

Input:

```
https://example.com/t/9f2a1c
```

Output:

```
{
  "key": "files/project/prj_ck.../runs/run_ck.../qr-3f8c1a2b.png",
  "name": "qr-code.png",
  "mime": "image/png"
}
```
