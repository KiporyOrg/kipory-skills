<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `youtube.search` — Search YouTube videos

Find YouTube videos that match a search.

Sorted by relevance or views. Each video has title, channel, thumbnail, length, view count and rough time.

- **Origin:** `ability`
- **Group:** social · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string` → `kipory.SocialPost[]`
- **Also found as:** find youtube videos, youtube results, video search
- **Reads:** One search phrase. Results are cached for a day. _(shape hint: `string`)_
- **Emits:** A list of `kipory.SocialPost`. Empty when nothing matches.
- **Softens these failures:** `vendor-refused`, `rate-limited`, `not-found`, `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Inputs (`with`):** `source`
- **External dependency:** ScrapeCreators — Reads YouTube through ScrapeCreators. Uses a ScrapeCreators API key: the project's own, stored in its secrets, or Kipory's.
- **Credential:** one per vendor the step's `vendor.use` names, each resolved from the secrets vault and falling through to Kipory's own accounts when no node holds one: `scrapecreators` (the default) — type `api_key`, purpose `scrapecreators`; `scrapingbee` — type `api_key`, purpose `scrapingbee`.
- **Vendor settings:** a step may name its vendor in `vendor.use` (`scrapecreators`, the default; `scrapingbee`) and say when it may move to the other in `vendor.switch` (`never`, the default; `when-kipory-account-fails`; `when-vendor-fails`) — `action-fields.md` §1. `onTransient` is refused here: this function's vendors are not routed by the platform.
- **Charged as:** with `vendor.use: "scrapecreators"` (the default): `scrapecreators/credit` per item — one of the vendor's own credits, as each response reports them — an answer served from the vendor's cache takes none; a request takes 1, and an action makes one request per page it reads, at most 25 · with `vendor.use: "scrapingbee"`: `scrapingbee/credit` per item — One ScrapingBee credit: a page, a screenshot or a YouTube read takes 5, each page of a web search 10; the answer's Spb-cost header says how many. Each is a row of `GET /v1/nodes/{nodeId}/vendor-prices`, which gives its price in credits and any included units or floor; an action spending a stored vendor key is not charged it. An action its `vendor.switch` moved to another vendor is charged that vendor's rows, not its chosen one's.
- **Rate limit:** 120 per min in bucket `scrapecreators`, counted per project — shared with `facebook.ad`, `facebook.ads`, `facebook.page`, `facebook.posts`, `google.ad`, `google.ads`, `instagram.comments`, `instagram.post`, `instagram.posts`, `instagram.profile`, `instagram.search`, `instagram.search-profiles`, `instagram.transcript`, `linkedin.ad`, `linkedin.ads`, `linkedin.company`, `linkedin.post`, `linkedin.posts`, `linkedin.profile`, `reddit.comments`, `reddit.post`, `reddit.posts`, `reddit.search`, `threads.post`, `threads.posts`, `threads.profile`, `threads.search`, `tiktok.ads`, `tiktok.audience`, `tiktok.comments`, `tiktok.followers`, `tiktok.following`, `tiktok.post`, `tiktok.posts`, `tiktok.profile`, `tiktok.search`, `tiktok.transcript`, `x.posts`, `x.profile`, `x.transcript`, `youtube.comments`, `youtube.posts`, `youtube.transcript`
- **Queue:** 3 attempts, exponential from 2 s; waits up to 5 min; cache 1 day — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh); an answer that brought nothing (empty, not found, private) is kept 1 hour at most, and one Kipory could not read is never kept

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `maxItems` | integer, more than 0, at most 100 | no | `20` | How many videos to return, up to 100. ⚠️ Each page read is a separate paid request, so a higher bound costs more. |
| `sort` | `relevance` \| `popular` | no | `"relevance"` | Most relevant first, or most viewed first. |
| `uploaded` | `today` \| `this_week` \| `this_month` \| `this_year` | no | — | Only videos uploaded within this window; empty searches all time. |
| `fields` | string[], at least 1 item | no | — | Keep only these fields of each item (top-level names of its type). Absent: every field. |

## Worked example

Finds YouTube videos that match a phrase.

#### A phrase

One entry per matching video.

Reads `string` → emits `kipory.SocialPost[]` · 1 in → 1 out

Input:

```
rocket launch
```

Output:

```
[
  { "platform": "youtube", "id": "dQw4w9WgXcQ", "title": "Launch day",
    "author": { "handle": "NASA", "name": "NASA" },
    "counts": { "views": 1200 } }
]
```
