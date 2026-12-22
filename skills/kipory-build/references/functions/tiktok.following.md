<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `tiktok.following` — Fetch who a TikTok account follows

List the accounts that a TikTok account follows.

Give a handle or profile link. Each account comes with handle, name, bio and counts.

- **Origin:** `ability`
- **Group:** social · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string` → `kipory.SocialProfile[]`
- **Also found as:** followed accounts, following list, who they follow
- **Reads:** One TikTok handle, with or without `@`, or a profile link. Results are cached for a day. _(shape hint: `string`)_
- **Emits:** A list of `kipory.SocialProfile`. Empty when the list is hidden or the account cannot be read.
- **Use it:** When a flow needs to see whom an account follows: its interests, partners or the circle around it.
- **When not:** Not for the people who follow it: use tiktok.followers. Not for the account itself: use tiktok.profile.
- **Returns:** One profile per account followed: handle, name, bio, link and counts. 25 unless you ask for more; empty when the list is hidden.
- **Softens these failures:** `vendor-refused`, `rate-limited`, `not-found`, `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Inputs (`with`):** `source`
- **External dependency:** ScrapeCreators — Reads TikTok through ScrapeCreators. Uses a ScrapeCreators API key: the project's own, stored in its secrets, or Kipory's.
- **Credential:** resolved from the secrets vault as type `api_key`, purpose `scrapecreators` (vendor: ScrapeCreators); falls through to the platform's own key when no node holds one.
- **Charged as:** `scrapecreators/credit` per item — one of the vendor's own credits, as each response reports them — an answer served from the vendor's cache takes none; a request takes 1, and an action makes one request per page it reads, at most 25. Each is a row of `GET /v1/nodes/{nodeId}/vendor-prices`, which gives its price in credits and any included units or floor; an action spending a stored vendor key is not charged it.
- **Rate limit:** 120 per min in bucket `scrapecreators`, counted per project — shared with `facebook.ad`, `facebook.ads`, `facebook.page`, `facebook.posts`, `google.ad`, `google.ads`, `instagram.comments`, `instagram.post`, `instagram.posts`, `instagram.profile`, `instagram.search`, `instagram.search-profiles`, `instagram.transcript`, `linkedin.ad`, `linkedin.ads`, `linkedin.company`, `linkedin.post`, `linkedin.posts`, `linkedin.profile`, `reddit.comments`, `reddit.post`, `reddit.posts`, `reddit.search`, `threads.post`, `threads.posts`, `threads.profile`, `threads.search`, `tiktok.ads`, `tiktok.audience`, `tiktok.comments`, `tiktok.followers`, `tiktok.post`, `tiktok.posts`, `tiktok.profile`, `tiktok.search`, `tiktok.transcript`, `x.posts`, `x.profile`, `x.transcript`, `youtube.comments`, `youtube.posts`, `youtube.search`, `youtube.transcript`
- **Queue:** 3 attempts, exponential from 2 s; waits up to 5 min; cache 1 day — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh); an answer that brought nothing (empty, not found, private) is kept 1 hour at most, and one Kipory could not read is never kept

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `maxItems` | integer, more than 0, at most 500 | no | `25` | How many accounts to return, up to 500. ⚠️ Each page read is a separate paid request, so a higher bound costs more. |
| `fields` | string[], at least 1 item | no | — | Keep only these fields of each item (top-level names of its type). Absent: every field. |

## Worked example

Lists the accounts a TikTok account follows.

#### A handle

One entry per account.

Reads `string` → emits `kipory.SocialProfile[]` · 1 in → 1 out

Input:

```
@nasa
```

Output:

```
[
  { "platform": "tiktok", "handle": "fan", "name": "A Fan",
    "url": "https://www.tiktok.com/@fan", "followerCount": 3 }
]
```
