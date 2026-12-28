<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `video.render` — Make a video

Fill one of your video designs and return an MP4 file.

Every video of a design looks the same and holds its own texts, numbers, pictures and sound.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves another video beside the first.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `any+` → `file`
- **Also found as:** video from a template, mp4, animated report, social clip, video ad, slideshow with music, motion graphics
- **Reads:** Any values the design's blanks ask for. Pictures and sounds are files. _(shape hint: `any+`)_
- **Emits:** One MP4 file. A blank with no value, or with the wrong kind of value, fails the step before anything is drawn, and the failure names it.
- **Queue:** 1 attempt, no backoff; waits up to 18 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `design` | string, at most 60 characters | yes | — | The key of one of the project's video designs, like `weekly-report`. |
| `values` | object | no | `{}` | What fills each of the design's blanks, by the blank's key. |

## Worked example

The design stays as it is; each run gives it new values.

#### A weekly report

A 12-second video with this week's numbers.

Reads `object` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "design": "weekly-report",
  "values": {
    "shop": "shop",
    "total": "total"
  }
}
```

Input:

```
{
  "shop": "Bean Corner",
  "total": 18420
}
```

Output:

```
{
  "key": "files/project/prj_ck.../2026/12/weekly-report.mp4",
  "name": "weekly-report.mp4",
  "mime": "video/mp4"
}
```
