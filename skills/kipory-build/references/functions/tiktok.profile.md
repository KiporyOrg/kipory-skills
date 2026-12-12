<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `tiktok.profile` — Fetch a TikTok profile

Look up a TikTok account's details and numbers.

Give a handle or profile link. Returns name, bio, avatar, verified flag, and follower, following and video counts.

- **Origin:** `ability`
- **Group:** social · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string` → `kipory.SocialProfile`
- **Also found as:** tiktok account, creator profile, tiktok bio
- **Reads:** One TikTok handle, with or without `@`, or a profile link. Results are cached for a day. _(shape hint: `string`)_
- **Emits:** A `kipory.SocialProfile`. A bare `{}` when the account does not exist.
- **Softens these failures:** `vendor-refused`, `rate-limited`, `not-found`, `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Inputs (`with`):** `source`
- **External dependency:** ScrapeCreators — Reads TikTok through ScrapeCreators. Uses a ScrapeCreators API key: the project's own, stored in its secrets, or Kipory's.
- **Credential:** resolved from the secrets vault as type `api_key`, purpose `scrapecreators` (vendor: ScrapeCreators); falls through to the platform's own key when no node holds one.
- **Charged as:** `scrapecreators/credit` per item — one of the vendor's own credits, as each response reports them — an answer served from the vendor's cache takes none; a request takes 1, and an action makes one request. Each is a row of `GET /v1/nodes/{nodeId}/vendor-prices`, which gives its price in credits and any included units or floor; an action spending a stored vendor key is not charged it.
- **Rate limit:** 120 per min in bucket `scrapecreators`, counted per project — shared with `facebook.ad`, `facebook.ads`, `facebook.page`, `facebook.posts`, `google.ad`, `google.ads`, `instagram.comments`, `instagram.post`, `instagram.posts`, `instagram.profile`, `instagram.search`, `instagram.search-profiles`, `instagram.transcript`, `linkedin.ad`, `linkedin.ads`, `linkedin.company`, `linkedin.post`, `linkedin.posts`, `linkedin.profile`, `reddit.comments`, `reddit.post`, `reddit.posts`, `reddit.search`, `threads.post`, `threads.posts`, `threads.profile`, `threads.search`, `tiktok.ads`, `tiktok.audience`, `tiktok.comments`, `tiktok.followers`, `tiktok.following`, `tiktok.post`, `tiktok.posts`, `tiktok.search`, `tiktok.transcript`, `x.posts`, `x.profile`, `x.transcript`, `youtube.comments`, `youtube.posts`, `youtube.search`, `youtube.transcript`
- **Queue:** 3 attempts, exponential from 2 s; waits up to 5 min; cache 1 day — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh); an answer that brought nothing (empty, not found, private) is kept 1 hour at most, and one Kipory could not read is never kept

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `fields` | string[], at least 1 item | no | — | Keep only these fields of each item (top-level names of its type). Absent: every field. |

## Worked example

Looks up one public TikTok account from its handle.

#### A handle

The account's identity and its audience counts.

Reads `string` → emits `kipory.SocialProfile` · 1 in → 1 out

Input:

```
@nasa
```

Output:

```
{
  "platform":       "tiktok",
  "handle":         "nasa",
  "name":           "NASA",
  "url":            "https://www.tiktok.com/@nasa",
  "bio":            "Exploring the universe …",
  "verified":       true,
  "followerCount":  4100000,
  "followingCount": 74,
  "postCount":      2017
}
```
