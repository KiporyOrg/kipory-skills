<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `place.reviews` — Fetch place reviews

Read what people wrote about a place on the map.

Give a place ID or map link, not a name. Newest first by default; cached for a day.

- **Origin:** `ability`
- **Group:** web · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string` → `kipory.PlaceReviews`
- **Also found as:** ratings, customer reviews, star rating, business reviews
- **Reads:** One place: a place ID or a full map link. A name alone returns nothing, with a warning. _(shape hint: `string`)_
- **Emits:** `kipory.PlaceReviews` — the place and its reviews. A place with no reviews comes back empty, and that answer is cached.
- **Softens these failures:** `rate-limited`, `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Inputs (`with`):** `place`
- **External dependency:** Apify — Runs an Apify actor that reads the place's reviews. Actor runs are billed and queued by Apify, not by this platform. Uses an Apify API key: the project's own, stored in its secrets, or Kipory's.
- **Credential:** resolved from the secrets vault as type `api_key`, purpose `apify` (vendor: Apify); falls through to the platform's own key when no node holds one.
- **Charged as:** `apify/place-reviews-usage` per item — a millionth of a dollar the vendor charged for the run. Each is a row of `GET /v1/nodes/{nodeId}/vendor-prices`, which gives its price in credits and any included units or floor; an action spending a stored vendor key is not charged it.
- **Rate limit:** 30 per min in bucket `apify`, counted per project — shared with `place.details`, `place.search`, `telegram.search-channels`, `web.rankings`, `web.search`, `web.traffic`, `x.posts`
- **Queue:** 3 attempts, exponential from 2 s; waits up to 5 min; cache 1 day — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh); an answer that brought nothing (empty, not found, private) is kept 1 hour at most, and one Kipory could not read is never kept

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `maxReviews` | integer, 1 to 1000 | no | `100` | How many reviews to return, up to 1000; each one is charged. ⚠️ Every review returned is charged, and a larger pull takes longer. |
| `sort` | `newest` \| `most-relevant` \| `highest` \| `lowest` | no | `"newest"` | Which reviews come first: newest, most relevant, highest or lowest rated. |
| `since` | string | no | — | Return only reviews published on or after this date, like `2026-09-01`. |
| `language` | string, at least 2 characters | no | `"en"` | Language for translated review text, as a code like `en` or `de`. |
| `origin` | `all` \| `google` | no | `"all"` | `all` adds reviews from other review sites; `google` keeps only its own. |
| `includeReviewerDetails` | boolean | no | `false` | Include each reviewer's name, profile link and photo, and the review's link. ⚠️ Reviewer names, profiles and photos are personal data; turn this on only with a lawful reason. |
| `fields` | string[], at least 1 item | no | — | Keep only these fields of each item (top-level names of its type). Absent: every field. |

## Worked example

Reads the latest reviews of one place, without saying who wrote them.

#### The 20 newest reviews

Reviewer names and profiles are left out unless the step asks for them.

Reads `string` → emits `kipory.PlaceReviews` · 1 in → 1 out

Step settings (`with`):

```json
{
  "maxReviews": 20,
  "sort": "newest"
}
```

Input:

```
ChIJx0000000000000000000000
```

Output:

```
{
  "place": { "placeId": "ChIJx0000000000000000000000", "name": "Blue Door Cafe", "rating": 4.6, "reviewCount": 812 },
  "reviews": [
    { "reviewId": "r1", "stars": 5, "text": "Best pastel de nata on the street.", "publishedAt": "2026-09-28T09:14:00.000Z", "likesCount": 2 },
    { "reviewId": "r2", "stars": 3, "text": "Good coffee, slow service.", "publishedAt": "2026-09-27T16:40:00.000Z", "likesCount": 0 }
  ]
}
```
