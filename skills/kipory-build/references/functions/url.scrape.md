<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `url.scrape` — Fetch a web page

Read a web page and return its main text and details.

Loads the page in a real browser, so script-built pages work. Results are cached for a day by default.

- **Origin:** `ability`
- **Group:** web · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string` → `kipory.ScrapedPage`
- **Also found as:** scrape, scrape website, crawl, read website, website text
- **Reads:** One URL — the page to scrape. Anything that is not `http` or `https` is refused before a call is spent; an empty slot emits an empty result. _(shape hint: `string`)_
- **Emits:** A `kipory.ScrapedPage`: the page as markdown with metadata. Empty, not a failed run, with a warning: `SCRAPE_FAILED` or `RATE_LIMITED` if unrendered; `NOT_FOUND` or `RESTRICTED`, in the source's words, on 404/403.
- **Softens these failures:** `vendor-refused`, `rate-limited`, `not-found`, `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Inputs (`with`):** `url`
- **External dependency:** Firecrawl — Renders JS-heavy pages via the Firecrawl API. Uses a Firecrawl API key: the project's own, stored in its secrets, or Kipory's.
- **Credential:** one per vendor the step's `vendor.use` names, each resolved from the secrets vault and falling through to Kipory's own accounts when no node holds one: `firecrawl` (the default) — type `api_key`, purpose `firecrawl`; `scrapingbee` — type `api_key`, purpose `scrapingbee`.
- **Vendor settings:** a step may name its vendor in `vendor.use` (`firecrawl`, the default; `scrapingbee`) and say when it may move to the other in `vendor.switch` (`never`, the default; `when-kipory-account-fails`; `when-vendor-fails`) — `action-fields.md` §1. `onTransient` is refused here: this function's vendors are not routed by the platform.
- **Charged as:** with `vendor.use: "firecrawl"` (the default): `firecrawl/scrape` per item — a millionth of a dollar the vendor charged for the page · with `vendor.use: "scrapingbee"`: `scrapingbee/credit` per item — One ScrapingBee credit: a page, a screenshot or a YouTube read takes 5, each page of a web search 10; the answer's Spb-cost header says how many. Each is a row of `GET /v1/nodes/{nodeId}/vendor-prices`, which gives its price in credits and any included units or floor; an action spending a stored vendor key is not charged it. An action its `vendor.switch` moved to another vendor is charged that vendor's rows, not its chosen one's.
- **Rate limit:** 10 per min in bucket `firecrawl`, counted per project — shared with `url.screenshot`
- **Queue:** 3 attempts, exponential from 2 s; waits up to 5 min; cache 1 day — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh); an answer that brought nothing (empty, not found, private) is kept 1 hour at most, and one Kipory could not read is never kept

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `onlyMainContent` | boolean | no | `true` | Strip navigation, footers, and ads — request article body only. |
| `excludeTags` | string[] | no | `[]` | CSS selectors to strip from the page before the text is extracted. ⚠️ For chrome the main-content pass keeps, like a consent banner; for script-injected widgets, use includeTags. |
| `includeTags` | string[] | no | `[]` | CSS selectors to keep, dropping everything else. ⚠️ Narrower than `excludeTags`: leave it empty unless the article's container is known and stable. |
| `mainContentFallbackMinChars` | integer, at least 0, in characters | no | `0` | Below this many characters, also read the whole page; 0 is off. ⚠️ Non-zero bills a second scrape on each page that trips it, keeping the longer; so does an overlay-only result. |
| `timeoutMs` | integer, more than 0, in milliseconds | no | `30000` | Milliseconds to wait for the provider; 1,000 to 136,000. ⚠️ This limits the one page read, not the step's own `timeoutMs` run setting. |
| `fields` | string[], at least 1 item | no | — | Keep only these fields of each item (top-level names of its type). Absent: every field. |

## Worked example

Renders any web page to clean markdown and returns the body alongside the page's metadata.

#### An article

Article page with full OpenGraph metadata.

Reads `string` → emits `string` · 1 in → 1 out

Input:

```
https://example.com/blog/2026/launch
```

Output:

```
{
  "content": "# Launch retrospective — what went well, what didn't\n\nTwo months after the cut-over to the new ingest pipeline, we wrapped up our retrospective. Three things that surprised us…\n\n## What went well\n- Latency under the new fan-out runner held flat at p95 …",
  "meta": {
    "url":         "https://example.com/blog/2026/launch",
    "finalUrl":    "https://example.com/blog/2026/launch",
    "httpStatus":  200,
    "contentType": "text/html; charset=utf-8",
    "title":       "Launch retrospective — what went well, what didn't",
    "author":      "Sam Rivera",
    "publishedAt": "2026-04-12T08:00:00.000Z",
    "siteName":    "Example Engineering",
    "ogImage":     "https://example.com/og/launch.png"
  }
}
```

#### A bare page

Page without OpenGraph tags — `meta` carries only the structural fields; every optional meta tag stays unset.

Reads `string` → emits `string` · 1 in → 1 out

Input:

```
https://wiki.example.org/internal/notes
```

Output:

```
{
  "content": "# Internal notes — Q2 planning\n\nRough capacity numbers below; not yet reviewed.\n\n| Team | Engineers | Slack capacity |\n| ---- | --------- | -------------- |\n| Ingestion | 4 | 0.5 |\n| Search | 3 | 1.0 |\n\nOwner: TBD.",
  "meta": {
    "url":         "https://wiki.example.org/internal/notes",
    "finalUrl":    "https://wiki.example.org/internal/notes",
    "httpStatus":  200,
    "contentType": "text/html"
  }
}
```

#### Bad address

Not an `http` or `https` URL, so it is dropped before any call. The result is empty.

Reads `string` → emits `string` · 1 in → 1 out

Input:

```
ftp://legacy.example.com/old-archive
```

Output:

```
{}
```
