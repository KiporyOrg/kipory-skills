<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `url.screenshot` — Take a page screenshot

Take a picture of a web page.

Saves the page as a PNG or JPEG. Each fresh shot is paid; repeats within a day are reused.

- **Origin:** `ability`
- **Group:** web · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves this file again under the new attempt's key.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `string` → `file`
- **Also found as:** website screenshot, capture page, page image
- **Reads:** One URL — the page to capture. Anything that is not `http` or `https` is refused before the request goes out. _(shape hint: `string`)_
- **Emits:** A `FileRef` for the captured image, PNG or JPEG. An empty one when there was no URL, or when a failed capture became a warning.
- **Softens these failures:** `rate-limited`, `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Inputs (`with`):** `url`
- **External dependency:** Firecrawl — Renders the page in a headless browser and captures a full-page screenshot via the Firecrawl API. Uses a Firecrawl API key: the project's own, stored in its secrets, or Kipory's.
- **Credential:** one per vendor the step's `vendor.use` names, each resolved from the secrets vault and falling through to Kipory's own accounts when no node holds one: `firecrawl` (the default) — type `api_key`, purpose `firecrawl`; `scrapingbee` — type `api_key`, purpose `scrapingbee`.
- **Vendor settings:** a step may name its vendor in `vendor.use` (`firecrawl`, the default; `scrapingbee`) and say when it may move to the other in `vendor.switch` (`never`, the default; `when-kipory-account-fails`; `when-vendor-fails`) — `action-fields.md` §1. `onTransient` is refused here: this function's vendors are not routed by the platform.
- **Charged as:** with `vendor.use: "firecrawl"` (the default): `firecrawl/screenshot` per item — a millionth of a dollar the vendor charged for the picture · with `vendor.use: "scrapingbee"`: `scrapingbee/credit` per item — One ScrapingBee credit: a page, a screenshot or a YouTube read takes 5, each page of a web search 10; the answer's Spb-cost header says how many. Each is a row of `GET /v1/nodes/{nodeId}/vendor-prices`, which gives its price in credits and any included units or floor; an action spending a stored vendor key is not charged it. An action its `vendor.switch` moved to another vendor is charged that vendor's rows, not its chosen one's.
- **Rate limit:** 10 per min in bucket `firecrawl`, counted per project — shared with `url.scrape`
- **Queue:** 3 attempts, exponential from 2 s; waits up to 2 min; cache 1 day — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh); an answer that brought nothing (empty, not found, private) is kept 1 hour at most, and one Kipory could not read is never kept

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `viewportWidth` | integer, more than 0, in pixels | no | `1280` | Page width in CSS pixels; the whole page height is captured. |
| `format` | `png` \| `jpeg` | no | `"png"` | Image format: PNG is lossless, JPEG is smaller. |
| `jpegQuality` | integer, 1 to 100 | no | `85` | JPEG quality from 1 to 100; used only for JPEG. |
| `maxBytes` | integer, more than 0, at most 100000000, in bytes | no | `10000000` | Largest image in bytes; a bigger one fails. |
| `timeoutMs` | integer, more than 0, in milliseconds | no | `60000` | Milliseconds to wait for the provider; 1,000 to 80,000. ⚠️ This limits the one page read, not the step's own `timeoutMs` run setting. |
| `failureMode` | `hard` \| `soft` | no | `"hard"` | `hard` fails the step; `soft` returns an empty picture and continues. ⚠️ A refused key, an address that is not `http` or `https`, or a storage failure still fails the step. |

## Worked example

Loads the page in a headless browser and captures the whole thing as an image file.

#### As a PNG

Default config — full-page PNG capture at 1280px viewport. Bytes land under the record's storage prefix.

Reads `string` → emits `file` · 1 in → 1 out

Input:

```
https://example.com/blog/2026/launch
```

Output:

```
{
  "key": "files/user/usr_ck.../2026/05/screenshot-12-3f8c1a2b.png",
  "name": "screenshot-example.com.png",
  "mime": "image/png"
}
```

#### As a JPEG

A JPEG instead of a PNG — smaller bytes for high-volume archival flows.

Reads `string` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "format": "jpeg",
  "jpegQuality": 70
}
```

Input:

```
https://news.example.org/articles/feature
```

Output:

```
{
  "key": "files/user/usr_ck.../2026/05/screenshot-22-c1d4f0a2.jpg",
  "name": "screenshot-news.example.org.jpg",
  "mime": "image/jpeg"
}
```

#### Carry on past a failure

Under `failureMode: "soft"`, a failed screenshot gives an empty file reference and a warning; the run goes on.

Reads `string` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "failureMode": "soft"
}
```

Input:

```
https://slow.example.org/very-long-page
```

Output:

```
{
  "key": "",
  "name": "",
  "mime": ""
}
```
