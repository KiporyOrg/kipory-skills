<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `telegram.search-channels` — Search Telegram channels

Find public Telegram channels that match your search words.

Takes comma-separated search terms. A per-term limit stops one broad term using the whole budget.

- **Origin:** `ability`
- **Group:** social · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string` → `kipory.TelegramChannelSearchResults`
- **Also found as:** find telegram channels, telegram groups, channel search
- **Reads:** One string of comma-separated search terms. The terms are sorted for the cache key, so the same set in any order shares one entry. _(shape hint: `string`)_
- **Emits:** `kipory.TelegramChannelSearchResults` — candidate channels, deduped by username. A bare `{}` when nothing matches.
- **Softens these failures:** `rate-limited`, `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Inputs (`with`):** `terms`
- **External dependency:** Apify — Runs Apify's `telegram-search` actor. Actor runs are billed and queued by Apify, not by this platform. Uses an Apify API key: the project's own, stored in its secrets, or Kipory's.
- **Credential:** resolved from the secrets vault as type `api_key`, purpose `apify` (vendor: Apify); falls through to the platform's own key when no node holds one.
- **Charged as:** `apify/telegram-search-usage` per item — a millionth of a dollar the vendor charged for the run. Each is a row of `GET /v1/nodes/{nodeId}/vendor-prices`, which gives its price in credits and any included units or floor; an action spending a stored vendor key is not charged it.
- **Rate limit:** 30 per min in bucket `apify`, counted per project — shared with `place.details`, `place.reviews`, `place.search`, `web.rankings`, `web.search`, `web.traffic`, `x.posts`
- **Queue:** 3 attempts, exponential from 2 s; waits up to 5 min; cache 7 days — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh); an answer that brought nothing (empty, not found, private) is kept 1 hour at most, and one Kipory could not read is never kept

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `maxChannels` | integer, 1 to 200 | no | `40` | Total channels to return across all terms; cost grows with it. |
| `maxChannelsPerSearchTerm` | integer, 1 to 100 | no | `10` | The most channels one search term may return. |
| `minMembers` | integer, at least 1 | no | — | Keep channels with at least this many members; unknown counts drop out. ⚠️ Channels it leaves out were still returned by the search, and are charged. |
| `skipScam` | boolean | no | — | Leave out channels Telegram marks as a scam or fake. |
| `fields` | string[], at least 1 item | no | — | Keep only these fields of each item (top-level names of its type). Absent: every field. |

## Worked example

Searches public Telegram channels by keyword. Its sibling `telegram.resolve-channel` goes the other way, from a known handle.

#### Two Hebrew terms

Discovery, not ranking. `memberCount` is often absent, and absent means unknown, not zero.

Reads `string` → emits `kipory.TelegramChannelSearchResults` · 1 in → 1 out

Input:

```
חדשות,ישראל
```

Output:

```
{
  "searchTerms": ["חדשות", "ישראל"],
  "channels": [
    { "username": "interil",       "title": "אינטרנט ישראל", "memberCount": 8536 },
    { "username": "hadashot_4you", "title": "חדשות" }
  ]
}
```
