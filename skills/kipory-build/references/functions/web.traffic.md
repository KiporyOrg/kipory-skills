<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `web.traffic` — Fetch website traffic

Look up a website's visits, ranking, and audience by country.

The address is cut to its bare domain. The audience shows where a site's visitors are.

- **Origin:** `ability`
- **Group:** web · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string` → `kipory.SiteTrafficMetrics`
- **Also found as:** visitors, site visits, website traffic stats, monthly visits
- **Reads:** One site URL, reduced to its bare domain. Numbers are monthly, so results are cached for a week by default. _(shape hint: `string`)_
- **Emits:** A `kipory.SiteTrafficMetrics`. Every metric can be null — the upstream hides data for small sites — while `domain` echoes the normalised host. Empty when the domain is unknown.
- **Softens these failures:** `rate-limited`, `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Inputs (`with`):** `source`
- **External dependency:** Apify — Runs Apify's `similarweb-scraper` actor. Actor runs are billed and queued by Apify, not by this platform. Uses an Apify API key: the project's own, stored in its secrets, or Kipory's.
- **Credential:** resolved from the secrets vault as type `api_key`, purpose `apify` (vendor: Apify); falls through to the platform's own key when no node holds one.
- **Charged as:** `apify/web-traffic-usage` per item — a millionth of a dollar the vendor charged for the run. Each is a row of `GET /v1/nodes/{nodeId}/vendor-prices`, which gives its price in credits and any included units or floor; an action spending a stored vendor key is not charged it.
- **Rate limit:** 30 per min in bucket `apify`, counted per project — shared with `place.details`, `place.reviews`, `place.search`, `telegram.search-channels`, `web.rankings`, `web.search`, `x.posts`
- **Queue:** 3 attempts, exponential from 2 s; waits up to 5 min; cache 7 days — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh); an answer that brought nothing (empty, not found, private) is kept 1 hour at most, and one Kipory could not read is never kept

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `fields` | string[], at least 1 item | no | — | Keep only these fields of each item (top-level names of its type). Absent: every field. |

## Worked example

Reads one domain's traffic profile. Any URL on a site reduces to the same domain and the same cached row.

#### A news site

Every metric can be null rather than missing, so a consumer branches on `null` without checking the key exists.

Reads `string` → emits `kipory.SiteTrafficMetrics` · 1 in → 1 out

Input:

```
https://www.nytimes.com
```

Output:

```
{
  "domain":        "nytimes.com",
  "monthlyVisits": 512400000,
  "globalRank":    118,
  "category":      "news_and_media_publishers/news",
  "countryRank":   41,
  "topCountries":  [ { "country": "US", "visitsShare": 0.6412 },
                     { "country": "GB", "visitsShare": 0.0538 } ]
}
```
