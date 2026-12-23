<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `image.generate` — Generate an image

Draw a picture from your prompt and return it as a file.

Give it pictures to change or combine them. Each run of the step draws one picture.

- **Group:** ai · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves another picture beside the first.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `any+` → `file`
- **Also found as:** image from text, draw a picture, illustration, edit a photo, cover image, text to image, restyle
- **Reads:** Any values the prompt names, and image files under `images`. A file that is no PNG, JPEG or WebP fails before anything is sent. _(shape hint: `any+`)_
- **Emits:** One image file. A prompt the model's provider refuses fails the step. The same request for the same record reuses its picture for a day.
- **External dependency:** a model provider — Whichever provider hosts the image model this step is set to. The key is resolved per model, so changing the model can change which key it needs.
- **Rate limit:** 50 per min in bucket `image.generate`, counted per project
- **Queue:** 2 attempts, exponential from 2 s; waits up to 16 min; cache 1 day — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `images` | union[] | no | `[]` | PNG, JPEG or WebP pictures to work from; models limit how many. |
| `model` | string | no | `""` | Which model draws; empty uses the project's image setting. |
| `aspectRatio` | `1:1` \| `4:3` \| `3:4` \| `3:2` \| `2:3` \| `5:4` \| `4:5` \| `16:9` \| `9:16` \| `21:9` | no | — | Width to height; empty follows the first picture, else is square. |
| `resolution` | `1K` \| `2K` \| `4K` | no | `"1K"` | How large the picture is; a larger one costs more. ⚠️ Not every model draws every aspect ratio at every resolution; a pair it does not draw is refused. |
| `quality` | `low` \| `medium` \| `high` | no | — | How finely it draws; empty is medium, where the model has levels. |
| `format` | `png` \| `jpeg` \| `webp` | no | `"png"` | The type of file to save. |

### `images` — each item is one of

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

A prompt goes out, a picture comes back as a file. The variants draw one from words and change one that exists.

#### From words

A wide cover picture, drawn from the article's title.

Reads `object` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "aspectRatio": "16:9",
  "resolution": "2K",
  "prompt": "A flat illustration for an article titled {{title}}. No text."
}
```

Input:

```
{
  "title": "How tides work"
}
```

Output:

```
{
  "key": "files/project/prj_ck.../2026/12/image.png",
  "name": "image.png",
  "mime": "image/png"
}
```

#### From a picture

A new file; the photo is unchanged. Its shape follows the photo's.

Reads `file` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "images": [
    "photo"
  ],
  "format": "jpeg",
  "prompt": "Redraw this photo as a watercolour."
}
```

Input:

```
harbour.jpg (image/jpeg)
```

Output:

```
{
  "key": "files/project/prj_ck.../2026/12/image.jpg",
  "name": "image.jpg",
  "mime": "image/jpeg"
}
```
