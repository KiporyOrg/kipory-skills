# Reading a page

Read this before choosing how a flow reads a URL: the ways to read a page, and the one that must not come back empty.

## Choosing between the ways to read a page

- **`url.read-article`** when the page is one article and you want its words: a news story, a blog post,
  a feed item's link. It is a ready-made flow of Kipory's: it reads the page plainly first, and uses the
  paid page reader only when that finds too little text. `allowPaidRead: false` never pays;
  `minCharacters` says how short a free read may be. It does not fail on a page without an article:
  `text` is empty and `readBy` is `none`, so test `{filled: article.text}` (a step keyed `article`)
  before a step that reads the text.
- **`url.fetch`** when the URL returns data — an API, an RSS or Atom feed (`responseAs: feed`), a text file. It renders nothing
  and re-encodes nothing. No vendor. A plain GET needs no config; an API that needs more takes
  `query`, `headers`, a POST `body` and a stored key named in `secret` (the `kipory-secrets`
  skill says how to store one). Set `responseAs` to `json` to address an object's fields, or to `json-list` for an API that returns
  a list of objects, which an `each` can then walk. It is a
  read: it may be sent several times and is cached, so a POST here must change nothing.
  <!-- field-ok: body — a `url.fetch` config field, listed on the function's reference page -->
- **`url.metadata`** when you only need the head: title, description, icon. It reads the page's head
  over plain HTTP with no JS render, so it is cheap and it is wrong about pages that build their
  own title in the browser. It is also the liveness check: a site that cannot be reached does not
  fail the step. The output carries `failure.code` instead of `httpStatus`, one of
  `dns-not-found` (the name has no address), `connection-refused` (the host answered that nothing
  listens there), `tls-failed` (the certificate or handshake was refused), `redirect-limit` (more
  redirects than `maxRedirects`, or one that names no target), `timeout` (no answer within
  `timeoutMs`), `connection-reset` (the connection was dropped mid-request) and `unreachable`
  (anything else). Read `failure.code` to store why. `httpStatus` is absent when the site never
  answered, so a step that reads it sits inside an `if` that tests `{has: …}` on it. To stop a flow
  on a dead site, test `{has: meta.failure}` (a step keyed `meta`) in an `if` holding a `fail`: the step
  itself does not fail. An HTTP error such as 404 is an answer: it has `httpStatus` and no
  `failure`. A live page often reads `206`, not `200`, because the function asks for the head of the
  page only: test for a status below 400, or for `failure` being absent, never for `200`. An `if`
  that tests `contentType` sends a dead site to `else`, since the field is absent and every test is
  false on nothing: test `failure` first. Only a missing name and a redirect dead end are
  remembered for the cache period; every other failure is read afresh next time.
- **`url.scrape`** when you need the readable body of a modern page. It renders JavaScript, which is
  why it costs a vendor call and sits in the tightest bucket.
- **`text.extract-article`** after `url.fetch`, when the page is one article: it opens nothing, and
  picks the article's text, title, author and date out of the HTML, with no vendor. A page that
  builds its text in the browser has none for it. For free first, then paid, take
  `url.read-article`, or write it yourself: `recipes.md` (An article: free first, paid when that finds none).
- **`url.fetch-as-file`** when you want the bytes rather than the text — a PDF, an image, an
  archive. It stores them and emits a file reference for `kipory-extract` to open.

`url.send` is not a way to read: it writes to an outside system, and has its own page,
`url-send.md`.

**A page read that must not come back empty** runs `url.scrape` and `url.fetch` side by side in a
`parallel` block on the same `url` and keeps whichever filled, with `$ifEmpty`. Three things make
it work, and `recipes.md` (Scrape with a plain-fetch fallback) has the steps, the
tag-stripping expression and the no-vendor variant:

- coalesce text with text — the scraped `content` against the stripped fetch, never the bare objects;
- put the fetch in a `try`, because `url.fetch` fails its step on a 4xx or an unresolvable address
  and one failed step fails the run; inside `catch`, `error` says which;
- run every step that reads the body inside an `if` that tests `{filled: body}`, model steps
  included — both reads may give nothing.

`url.fetch`, `url.fetch-as-file` and `url.metadata` go through an SSRF guard: they reach the open
web, not the deployment's own network. On `url.fetch` a host name that does not resolve is refused
by the same guard, so a typo in a URL reaches the caller as `400 BAD_REQUEST` "The flow attempted a
blocked network request.", not as a network error. `url.metadata` reports it as a value
(`failure.code: "dns-not-found"`), and `url.fetch-as-file` softens it when its `failureMode` is
`soft`. A private address is refused by all three, always.
