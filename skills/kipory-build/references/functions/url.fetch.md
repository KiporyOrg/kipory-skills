<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `url.fetch` — Fetch text from a web address

Download the text behind a web address.

Reads JSON, plain text or an XML feed. A 4xx answer fails the step; its failure value carries the `httpStatus`.

- **Group:** web · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string` → `string`
- **Also found as:** http, api call, json, rest api, get request, download text, rss feed, atom feed
- **Reads:** One `http` or `https` URL; another scheme, or a private or unresolvable address, is a blocked request. The answer is reused for a day; to poll, set `reuseResultsForMinutes: 0`. _(shape hint: `string`)_
- **Emits:** The body as text, an object (`json`), a list (`json-list`) or a `kipory.Feed` (`feed`). Empty with a warning on no URL or a 5xx; a 4xx fails (`feed`: any error).
- **Softens these failures:** `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Inputs (`with`):** `url`
- **External dependency:** the open web — Fetches whatever the URL points at, through the SSRF guard. No vendor — the site itself is the dependency. A service that needs a key takes a stored request credential, named in `secret`.
- **Step credential:** a step may name a stored secret of type `http_credential` in `secret`, by its purpose; resolved from the project's node and the organisations above it, with no platform fallback.
- **Step credential:** a step may name a stored secret of type `proxy` in `proxy`, by its purpose; resolved from the project's node and the organisations above it, with no platform fallback.
- **Rate limit:** 60 per min in bucket `outbound-request`, counted per project and host addressed — shared with `url.fetch-as-file`
- **Queue:** 3 attempts, exponential from 500 ms; waits up to 1 min; cache 1 day — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `timeoutMs` | integer, more than 0, in milliseconds | no | `15000` | Request timeout in milliseconds. ⚠️ This limits the one request, not the step's own `timeoutMs` run setting. |
| `maxBytes` | integer, more than 0, at most 100000000, in bytes | no | `5000000` | Reject responses larger than this many bytes. ⚠️ A body too long for its slot is cut to fit and ends in `[TRUNCATED]`. |
| `maxRedirects` | integer, 0 to 10 | no | `3` | Maximum HTTP redirect hops to follow. |
| `method` | `GET` \| `POST` | no | `"GET"` when unset | GET (default), or POST for a service that only answers POST. ⚠️ A POST may be sent several times and cached, so use it only where it changes nothing. |
| `query` | object | no | — | Query parameters for the address by name; an empty value omits one. |
| `headers` | object | no | — | Headers by name; an empty value omits one; credentials go in `secret`. |
| `body` | union | no | — | The request body, usually built by an earlier step. |
| `bodyAs` | `json` \| `form` \| `text` | no | `"json"` when unset | How to send the body: `json` (default), `form` or `text`. ⚠️ Under `json` a string is sent quoted; for your own text use `text` and `contentType`. |
| `contentType` | string, at most 128 characters | no | — | The content type of a `text` body. |
| `secret` | string, at most 128 characters | no | — | The name of a stored request credential to send. ⚠️ Sent only over `https`; if the credential lists hosts, any other host fails. |
| `bearer` | union | no | — | A token this run made or fetched, sent as `Authorization: Bearer`. ⚠️ Goes only to the address you name, over `https`; for a key you keep, use `secret`. |
| `userAgent` | `kipory` \| `browser` | no | `"kipory"` when unset | `kipory`, the default, or `browser` for a site refusing Kipory's reader. |
| `proxy` | string, at most 128 characters | no | — | The name of a stored proxy to send the request through. ⚠️ For `https` addresses only, and the traffic counts on your own proxy plan. |
| `proxyCountry` | string | no | — | Two letters, like `DE`: the country the proxy sends it from. ⚠️ Works when the stored proxy's user name holds `{country}`, and only for a country your plan has. |
| `responseAs` | `text` \| `json` \| `json-list` \| `feed` | no | `"text"` when unset | `text` (default), `json` (object), `json-list` (list) or `feed` (RSS or Atom). ⚠️ Under `json` a list arrives under `value`; `json-list` and `feed` fail on any other answer, and `feed` on a 5xx. |
| `maxItems` | integer, 1 to 300 | no | `100` when unset | Under `feed`, how many items to keep, in the feed's order. ⚠️ 100 unless set; a feed value over the run's value cap fails the step. |
| `fullItems` | boolean | no | `false` when unset | Under `feed`, also give each item's article, author, categories and comments page. ⚠️ Many feeds carry only a teaser, and items past what the step's value holds come without a `text`. |

### `body` — one of

- `string`, at most 4096 characters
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

### `bearer` — one of

- `string`, at most 4096 characters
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

A plain GET for a JSON or text endpoint. For a web page, use `url.scrape` instead.

#### A JSON API

Typical JSON endpoint — body returned as raw text (no parsing).

Reads `string` → emits `string` · 1 in → 1 out

Input:

```
https://api.example.com/v1/users/42
```

Output:

```
{
  "id": 42,
  "name": "Sam Rivera",
  "team": "ingestion",
  "createdAt": "2025-11-03T14:21:00.000Z"
}
```

#### A text file

Plain text endpoint — robots.txt, sitemap, etc.

Reads `string` → emits `string` · 1 in → 1 out

Input:

```
https://example.com/robots.txt
```

Output:

```
User-agent: *
Disallow: /admin/
Disallow: /internal/
Allow: /

Sitemap: https://example.com/sitemap.xml
```

#### Bad address

Non-`http(s)` URL — refused before any request fires. The step fails, and an endpoint over it answers 400.

Reads `string` → emits `string` · 1 in → (empty)

Input:

```
data:text/plain;base64,SGVsbG8=
```

Output:

```

```
