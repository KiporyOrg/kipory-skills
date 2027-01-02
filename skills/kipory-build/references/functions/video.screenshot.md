<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `video.screenshot` — Save a picture from a video

Take one still picture out of a video and save it as an image.

For a cover, a preview or a step that reads pictures. It keeps the video's size, upright.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves this picture again under the new attempt's key.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `file` → `file`
- **Also found as:** video thumbnail, video frame, still image, cover picture, poster image, extract frame
- **Reads:** One video file of at most 100 MB: MP4, MOV, WebM, MKV, AVI or GIF. _(shape hint: `file`)_
- **Emits:** One image file as large as the video's picture. A file that holds no readable video fails the step.
- **Inputs (`with`):** `file`
- **Queue:** 1 attempt, no backoff; waits up to 8 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `atSeconds` | union, in seconds | no | `1` when unset | How far into the video, in seconds; 1 unless set. ⚠️ A moment past the end gives the video's last picture. |
| `format` | `jpeg` \| `png` | no | `"jpeg"` | JPEG, or PNG for text and drawings; PNG files are bigger. |

### `atSeconds` — one of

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

Makes the cover of an uploaded clip.

#### A holiday clip

The picture three seconds in.

Reads `file` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "atSeconds": 3,
  "format": "jpeg"
}
```

Input:

```
beach.mp4 (video/mp4)
```

Output:

```
{
  "key": "files/user/ckpg_user_a/beach-still.jpg",
  "name": "beach-still.jpg",
  "mime": "image/jpeg"
}
```
