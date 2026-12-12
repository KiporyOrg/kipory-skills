<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `youtube.video` — Fetch a YouTube video

Look up a YouTube video's details, numbers, and thumbnail.

Takes a video link or id. Each part costs one daily quota unit.

- **Origin:** `ability`
- **Group:** social · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string` → `kipory.YoutubeVideo`
- **Also found as:** video views, video stats, youtube link
- **Reads:** One string naming a video — a full URL in any of its forms, or a bare video id. Anything unrecognisable is dropped without a call. _(shape hint: `string`)_
- **Emits:** A `kipory.YoutubeVideo`. Which fields arrive depends on the parts you asked for, and every one is optional. Empty when it could not be read — missing, private, or refused.
- **Softens these failures:** `rate-limited`, `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Inputs (`with`):** `url`
- **External dependency:** YouTube Data API — Reads video metadata and statistics from the YouTube Data API. Its quota is a shared daily unit budget across every YouTube function. Uses a YouTube Data API key: the project's own, stored in its secrets, or Kipory's.
- **Credential:** resolved from the secrets vault as type `api_key`, purpose `youtube` (vendor: YouTube Data API); falls through to the platform's own key when no node holds one.
- **Charged as:** `youtube/video` (not charged). An action makes no vendor charge; it is charged its compute only.
- **Rate limit:** 60 per min in bucket `youtube`, counted per project — shared with `youtube.channel`, `youtube.trending`
- **Queue:** 2 attempts, exponential from 2 s; waits up to 1 min; cache 7 days — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh); an answer that brought nothing (empty, not found, private) is kept 1 hour at most, and one Kipory could not read is never kept

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `parts` | string[] of `snippet` \| `contentDetails` \| `statistics` \| `status` \| `topicDetails` \| `liveStreamingDetails`, at least 1 item | no | `["snippet","contentDetails","statistics"]` | Which parts to fetch; snippet, content details and statistics by default. ⚠️ Each part costs one quota unit per call, against a daily pool. |
| `fields` | string[], at least 1 item | no | — | Keep only these fields of each item (top-level names of its type). Absent: every field. |

## Worked example

Turns a video URL or id into its metadata and stats — cheap enough to check before paying for a transcript.

#### From a link

The default parts. isShort is checked with YouTube up to three minutes; hasManualCaptions ignores auto-generated captions.

Reads `string` → emits `string` · 1 in → 1 out

Input:

```
https://www.youtube.com/watch?v=dQw4w9WgXcQ
```

Output:

```
{
  "platform": "youtube",
  "id": "dQw4w9WgXcQ",
  "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "title": "Rick Astley - Never Gonna Give You Up (Official Music Video)",
  "author": { "id": "UCuAXFkgsw1L7xaCfnd5JJOw", "name": "Rick Astley" },
  "thumbnailUrl": "https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
  "postedAt":     "2009-10-25T06:57:33Z",
  "durationSec":  213,
  "counts":       { "views": 1500000000 },
  "hasManualCaptions": true,
  "isLive":       false,
  "isShort":      false
}
```

#### From an id

Same video resolved from a bare 11-character id — produces the identical cached row as the URL variant.

Reads `string` → emits `string` · 1 in → 1 out

Input:

```
dQw4w9WgXcQ
```

Output:

```
{
  "platform": "youtube",
  "id": "dQw4w9WgXcQ",
  "title": "Rick Astley - Never Gonna Give You Up (Official Music Video)",
  "durationSec": 213,
  "isShort": false,
  ...
}
```

#### No such video

No such video — deleted, private, or a typo. The result is empty, and that empty result is cached.

Reads `string` → emits `string` · 1 in → 1 out

Input:

```
deletedAbcD
```

Output:

```
{}
```
