<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `audio.write-subtitles` — Make a subtitle file

Turn a transcript with times into a subtitle file for a video player.

Cuts the talk into subtitles of two short lines. Pass the time of every word for exact cuts.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves this file again under the new attempt's key.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `object` → `file`
- **Also found as:** subtitles, captions file, srt, vtt, closed captions
- **Reads:** The answer of `audio.transcribe-speakers` or `audio.align-text`: an object with `words` or `lines`, each with text, start and end in seconds. Ask for the words to cut exactly. _(shape hint: `object`)_
- **Emits:** A `FileRef` for the subtitle file, saved to storage. An empty one when nothing is said.
- **Inputs (`with`):** `transcript`
- **Queue:** 2 attempts, exponential from 1 s; waits up to 1 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `format` | `srt` \| `vtt` | no | `"srt"` | The kind of file: srt for most players, vtt for web pages. |
| `name` | union | no | — | The file's name; its extension is added when missing. |
| `lineLength` | integer, 20 to 80, in characters | no | `42` | The most characters on one line; a subtitle has two lines. |
| `showSpeakers` | boolean | no | `false` | Whether to write who speaks in front of the words. |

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

Writes the subtitles of a recorded talk, from its transcript, for the video on a web page.

#### A talk with two speakers

The file holds two subtitles. The first is `<v Dana>Welcome back to the show.` from 0.4 to 2.1 seconds.

Reads `object` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "format": "vtt",
  "showSpeakers": true
}
```

Input:

```
{
  "lines": [
    { "speaker": "Dana", "start": 0.4, "end": 2.1, "text": "Welcome back to the show." },
    { "speaker": "Tom", "start": 2.4, "end": 3.6, "text": "Good to be here!" }
  ]
}
```

Output:

```
{
  "key": "files/user/usr_ck.../runs/run_ck.../audio-3f8c1a2b.vtt",
  "name": "subtitles.vtt",
  "mime": "text/vtt"
}
```
