<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `web.search` — Search the web

Search the web and return the results.

Reads pages until it has about `maxResults`; each page is charged. A search that runs out returns what it read.

- **Origin:** `ability`
- **Group:** web · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string` → `kipory.WebSearchResults`
- **Also found as:** search online, search engine, look up online, find on the web
- **Reads:** One search query. Each page of results read is charged; a page holds about ten, often fewer, so up to two more than one per ten results are read. _(shape hint: `string`)_
- **Emits:** A `kipory.WebSearchResults`. Warns `TRUNCATED` when time or pages ran out well short, `NO_RESULTS` with no value when nothing is found or kept, and `SEARCH_FAILED` when it could not be made.
- **Softens these failures:** `rate-limited`, `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Inputs (`with`):** `query`
- **External dependency:** Apify — Runs Apify's `google-search-scraper` actor. Actor runs are billed and queued by Apify, not by this platform. Uses an Apify API key: the project's own, stored in its secrets, or Kipory's.
- **Credential:** one per vendor the step's `vendor.use` names, each resolved from the secrets vault and falling through to Kipory's own accounts when no node holds one: `apify` (the default) — type `api_key`, purpose `apify`; `scrapingbee` — type `api_key`, purpose `scrapingbee`.
- **Vendor settings:** a step may name its vendor in `vendor.use` (`apify`, the default; `scrapingbee`) and say when it may move to the other in `vendor.switch` (`never`, the default; `when-kipory-account-fails`; `when-vendor-fails`) — `action-fields.md` §1. `onTransient` is refused here: this function's vendors are not routed by the platform.
- **Charged as:** with `vendor.use: "apify"` (the default): `apify/web-search-usage` per item — a millionth of a dollar the vendor charged for the run · with `vendor.use: "scrapingbee"`: `scrapingbee/credit` per item — One ScrapingBee credit: a page, a screenshot or a YouTube read takes 5, each page of a web search 10; the answer's Spb-cost header says how many. Each is a row of `GET /v1/nodes/{nodeId}/vendor-prices`, which gives its price in credits and any included units or floor; an action spending a stored vendor key is not charged it. An action its `vendor.switch` moved to another vendor is charged that vendor's rows, not its chosen one's.
- **Rate limit:** 30 per min in bucket `apify`, counted per project — shared with `place.details`, `place.reviews`, `place.search`, `telegram.search-channels`, `web.rankings`, `web.traffic`, `x.posts`
- **Queue:** 3 attempts, exponential from 2 s; waits up to 5 min; cache 1 day — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh); an answer that brought nothing (empty, not found, private) is kept 1 hour at most, and one Kipory could not read is never kept

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `maxResults` | union | no | — | The most results to return, from 1 to 50; default 10. ⚠️ Each page read is charged, even for a search finding nothing, which is kept 30 minutes; `maxPages` caps them. |
| `maxPages` | integer, more than 0, at most 7 | no | — | The most result pages to read, each charged; omit to fill `maxResults`. ⚠️ Past its last real match the engine pads pages, so a page mostly off-query ends the search. |
| `countryCode` | `af` \| `al` \| `dz` \| `as` \| `ad` \| `ao` \| `ai` \| `aq` \| `ag` \| `ar` \| `am` \| `aw` \| `au` \| `at` \| `az` \| `bs` \| `bh` \| `bd` \| `bb` \| `by` \| `be` \| `bz` \| `bj` \| `bm` \| `bt` \| `bo` \| `ba` \| `bw` \| `bv` \| `br` \| `io` \| `bn` \| `bg` \| `bf` \| `bi` \| `kh` \| `cm` \| `ca` \| `cv` \| `ky` \| `cf` \| `td` \| `cl` \| `cn` \| `cx` \| `cc` \| `co` \| `km` \| `cg` \| `cd` \| `ck` \| `cr` \| `ci` \| `hr` \| `cu` \| `cy` \| `cz` \| `dk` \| `dj` \| `dm` \| `do` \| `ec` \| `eg` \| `sv` \| `gq` \| `er` \| `ee` \| `et` \| `fk` \| `fo` \| `fj` \| `fi` \| `fr` \| `gf` \| `pf` \| `tf` \| `ga` \| `gm` \| `ge` \| `de` \| `gh` \| `gi` \| `gr` \| `gl` \| `gd` \| `gp` \| `gu` \| `gt` \| `gn` \| `gw` \| `gy` \| `ht` \| `hm` \| `va` \| `hn` \| `hk` \| `hu` \| `is` \| `in` \| `id` \| `ir` \| `iq` \| `ie` \| `il` \| `it` \| `jm` \| `jp` \| `jo` \| `kz` \| `ke` \| `ki` \| `kp` \| `kr` \| `kw` \| `kg` \| `la` \| `lv` \| `lb` \| `ls` \| `lr` \| `ly` \| `li` \| `lt` \| `lu` \| `mo` \| `mk` \| `mg` \| `mw` \| `my` \| `mv` \| `ml` \| `mt` \| `mh` \| `mq` \| `mr` \| `mu` \| `yt` \| `mx` \| `fm` \| `md` \| `mc` \| `mn` \| `me` \| `ms` \| `ma` \| `mz` \| `mm` \| `na` \| `nr` \| `np` \| `nl` \| `an` \| `nc` \| `nz` \| `ni` \| `ne` \| `ng` \| `nu` \| `nf` \| `mp` \| `no` \| `om` \| `pk` \| `pw` \| `ps` \| `pa` \| `pg` \| `py` \| `pe` \| `ph` \| `pn` \| `pl` \| `pt` \| `pr` \| `qa` \| `re` \| `ro` \| `ru` \| `rw` \| `sh` \| `kn` \| `lc` \| `pm` \| `vc` \| `ws` \| `sm` \| `st` \| `sa` \| `sn` \| `rs` \| `sc` \| `sl` \| `sg` \| `sk` \| `si` \| `sb` \| `so` \| `za` \| `gs` \| `es` \| `lk` \| `sd` \| `sr` \| `sj` \| `sz` \| `se` \| `ch` \| `sy` \| `tw` \| `tj` \| `tz` \| `th` \| `tl` \| `tg` \| `tk` \| `to` \| `tt` \| `tn` \| `tr` \| `tm` \| `tc` \| `tv` \| `ug` \| `ua` \| `ae` \| `gb` \| `us` \| `um` \| `uy` \| `uz` \| `vu` \| `ve` \| `vn` \| `vg` \| `vi` \| `wf` \| `eh` \| `ye` \| `zm` \| `zw` \| `uk` | no | — | Two-letter country to search from, like `us`; empty means United States. ⚠️ The United Kingdom is gb; uk is read as gb. |
| `languageCode` | `af` \| `sq` \| `sm` \| `ar` \| `az` \| `eu` \| `be` \| `bn` \| `bh` \| `bs` \| `bg` \| `ca` \| `zh-CN` \| `zh-TW` \| `hr` \| `cs` \| `da` \| `nl` \| `en` \| `eo` \| `et` \| `fo` \| `fi` \| `fr` \| `fy` \| `gl` \| `ka` \| `de` \| `el` \| `gu` \| `iw` \| `hi` \| `hu` \| `is` \| `id` \| `ia` \| `ga` \| `it` \| `ja` \| `jw` \| `kn` \| `ko` \| `la` \| `lv` \| `lt` \| `mk` \| `ms` \| `ml` \| `mt` \| `mr` \| `ne` \| `no` \| `nn` \| `oc` \| `fa` \| `pl` \| `pt-BR` \| `pt-PT` \| `pa` \| `ro` \| `ru` \| `gd` \| `sr` \| `si` \| `sk` \| `sl` \| `es` \| `su` \| `sw` \| `sv` \| `tl` \| `ta` \| `te` \| `th` \| `ti` \| `tr` \| `uk` \| `ur` \| `uz` \| `vi` \| `cy` \| `xh` \| `zu` \| `he` \| `jv` \| `nb` \| `fil` | no | — | The search's interface language, like `en`; empty uses the default. ⚠️ Chinese and Portuguese name their variant: zh-CN, zh-TW, pt-BR or pt-PT. |
| `resultsLanguage` | `ar` \| `bg` \| `ca` \| `cs` \| `da` \| `de` \| `el` \| `en` \| `es` \| `et` \| `fi` \| `fr` \| `hr` \| `hu` \| `id` \| `is` \| `it` \| `iw` \| `ja` \| `ko` \| `lt` \| `lv` \| `nl` \| `no` \| `pl` \| `pt` \| `ro` \| `ru` \| `sk` \| `sl` \| `sr` \| `sv` \| `th` \| `tr` \| `uk` \| `zh-CN` \| `zh-TW` \| `he` | no | — | Return only pages written in this language, like `en`. |
| `since` | `day` \| `week` \| `month` \| `year` | no | — | Return only results from the last day, week, month or year. |
| `after` | string | no | — | Return only results from this day on, as `YYYY-MM-DD`. |
| `before` | string | no | — | Return only results up to this day, as `YYYY-MM-DD`. |
| `sites` | string[], 1 to 20 items | no | — | Keep only results on these hosts, subdomains included. ⚠️ Hosts join the query while its 32 words allow; a result these filters drop is still charged. |
| `excludeSites` | string[], 1 to 20 items | no | — | Leave out results on these hosts and their subdomains. |
| `includeUrlContains` | string[], 1 to 20 items | no | — | Keep only results whose address contains one of these texts. |
| `excludeUrlContains` | string[], 1 to 20 items | no | — | Leave out results whose address contains any of these texts. ⚠️ A result this leaves out is still charged with its page and can buy another; `dropped` counts them. |
| `fields` | string[], at least 1 item | no | — | Keep only these fields of each item (top-level names of its type). Absent: every field. |

### `maxResults` — one of

- `string`, at most 512 characters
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

Runs one search and returns the organic results with the related searches beside them. Ads are dropped.

#### A topic search

One page was enough for ten results, so one page is charged. `hasMore` says more exist.

Reads `string` → emits `kipory.WebSearchResults` · 1 in → 1 out

Input:

```
artemis program launch schedule
```

Output:

```
{
  "query": "artemis program launch schedule",
  "results": [
    { "title": "Artemis — NASA", "url": "https://nasa.gov/artemis", "snippet": "…", "position": 1 }
  ],
  "pagesRead": 1,
  "hasMore": true,
  "dropped": 0,
  "relatedSearches": ["artemis 3 launch date"],
  "questions": [{ "question": "When is the next Artemis launch?" }]
}
```
