# Two read recipes

Read this when building a page read that must not come back empty, or a feed reader: the steps for each.

<!-- field-ok: userInfo — an ambient value the platform fills, not a request field -->

## Scrape with a plain-fetch fallback

A page read that must not come back empty. Run the two sources side by side on the same `url` and
keep whichever filled:

```yaml
- key: read
  parallel:
    - key: scrape
      function: url.scrape
      with: { url: url }
    - key: fetch
      try:
        steps:
          - key: raw
            function: url.fetch
            with: { url: url }
        out: { raw: { path: raw, optional: true } }
      catch: { steps: [] }
  out:
    page: { path: scrape.content, optional: true }
    raw: { path: fetch.raw, optional: true }
- key: body
  function: value.transform
  with:
    expression: >-
      $ifEmpty(read.page, $trim($replace($replace($replace(read.raw,
      /<(script|style)[\s\S]*?<\/(script|style)>/i, " "), /<[^>]+>/, " "), /\s+/, " ")))
- key: summary
  if:
    - test: { filled: body }
      steps:
        - key: keyPoints
          function: text.generate
          with: { prompt: "The key points of {{url}}:\n\n{{body}}" }
      out: { points: keyPoints }
```

1. **Coalesce text with text.** `url.scrape` gives a `kipory.ScrapedPage` object and `url.fetch` the raw
   body as one string, so `body` weighs `content` (the scraped markdown) against the stripped
   fetch, never the bare objects. `$ifEmpty` takes the second when the first is nothing or `""`.
2. **Put the fetch in a `try`.** The two sources fail differently. `url.scrape` turns a vendor
   refusal into a warning and an empty page. `url.fetch` fails its step on a 4xx page, on an address
   that does not resolve and on a refused one, and outside a `try` one failed step fails the whole
   run, even when the scrape beside it worked: a sync endpoint answers `502`
   (`details.phase: "function-error"`, or `"target-unreachable"` for a name that does not resolve),
   or `400` "blocked network request" for a private address. Only a 5xx from the site comes back
   as an empty value with a `FETCH_FAILED` warning. Inside `catch`, `error` says why.
3. **Run every reader of `body` inside `if` with `{filled: body}`**, model steps included. Both
   reads may come back with nothing, and a prompt that also names `url` would otherwise reach the
   model with no page, and the model invents one. The save asks for this guard
   (`STEP_INPUT_MAY_BE_ABSENT`) and its finding carries the edit that adds it.

**With no vendor at all** — no Firecrawl key, or its credit spent — read the page as the next
recipe does and leave its `else` out. A page that builds its text in the browser comes back nearly
empty this way; an `if` on its length that ends in a `fail` step turns that into a clear refusal
(`kipory-build`'s `references/endpoint-answers.md`, endpoint answers and refusals).

## An article: free first, paid when that finds none

`url.read-article` does this in one step. Write it yourself, as below, when you want other rules.

For news, blog posts and other pages that are one text. `text.extract-article` picks the article
out of the HTML a plain fetch gives, with its title, author and date, and leaves the menus and the
footer behind: about half the text of the stripped page above, so half of what a model step reads.
The scrape runs, and is charged, only when the free read found too little:

```yaml
- key: free
  try:
    steps:
      - key: raw
        function: url.fetch
        with: { url: url }
      - key: article
        function: text.extract-article
        with: { html: raw }
    out: { text: { path: article.text, optional: true } }
  catch: { steps: [] }
- key: body
  if:
    - test: { expr: '$length($default(free.text, "")) >= 500' }
      steps: []
      out: { text: { path: free.text, optional: true } }
  else:
    steps:
      - key: page
        function: url.scrape
        with: { url: url }
    out: { text: { path: page.content, optional: true } }
```

- **A short text means the page was not read**: it builds its text in the browser, or shows a
  consent page. 500 characters suits articles; lower it for short news.
- **The `try` is for the site that refuses a plain fetch** (a 401, a 403): it takes the paid read too.
- **A page that is a list** (a home page, a shop's shelf) has no article. Use `url.scrape`.
- Both reads may give nothing, so read `body.text` inside an `if` that tests `{filled: body.text}`.

## Long texts and links, by formula

Two jobs a `value.transform` does with no function of its own.

**Shorten a long text by its start, middle and end**, so an article's conclusion is not what a cut
loses. This keeps 12,000 characters, 40% from the start and 30% each from the middle and the end:

```yaml
- key: short
  function: value.transform
  with:
    expression: >-
      ($n := 12000; $l := $length(body.text); $l <= $n ? body.text :
        $substring(body.text, 0, $n * 0.4) & " … " &
        $substring(body.text, $floor($l / 2 - $n * 0.15), $n * 0.3) & " … " &
        $substring(body.text, $l - $n * 0.3))
```

**One link for one page**: the address without its `#` part, tracking codes and last slash. Store
it beside the link and look items up by it:

```yaml
- key: sameLink
  function: value.transform
  with:
    expression: >-
      ($whole := $split(link, "#")[0]; $parts := $split($whole, "?");
        $kept := $split($parts[1], "&")[$not($contains($, /^(utm_|fbclid=|gclid=)/i))];
        $replace($parts[0], /\/$/, "") &
          ($count($kept) > 0 and $kept[0] != "" ? "?" & $join($kept, "&") : ""))
```

## Reading an RSS or Atom feed

`url.fetch` with `responseAs: feed` reads RSS 2.0, RSS 1.0 and Atom into one `kipory.Feed`:
`{ format, title, link, items: [{ id, title, link, publishedAt, summary }] }`, each field left out
when the feed does not say it. `fullItems: true` adds each item's `text`, `author`, `categories` and
`commentsLink`. An `each` over its items looks each one up, then creates or updates
it, writing the fields by name (an item's `id` is the feed's, and `id` is a record's own):

```yaml
- key: fetch
  function: url.fetch
  with: { url: feedUrl, responseAs: feed }
  reuseResultsForMinutes: 0
- key: perItem
  each: { path: fetch.items, optional: true } # a blank address answers nothing
  as: item
  steps:
    - key: post
      function: value.transform
      with:
        expression: >-
          { "title": item.title, "link": item.link,
            "publishedAt": item.publishedAt, "summary": item.summary }
    - key: store
      if:
        - test: { filled: item.link }
          steps:
            - key: found
              function: record.query
              with:
                table: post
                limit: 1
                clauses:
                  [{ kind: field, field: link, op: eq, value: item.link }]
            - key: write
              if:
                - test: { filled: found.records }
                  steps:
                    - key: update
                      function: record.update
                      with:
                        {
                          recordId: { expr: "found.records[0].id" },
                          data: post,
                        }
              else:
                steps:
                  - key: create
                    function: record.create
                    with: { table: post, data: post }
```

- **A body that is not a feed fails the step** (`invalid-response`, saying why: not well-formed
  XML with its line and column, an HTML page, an empty body), and so does a 5xx from the site — a
  feed that could not be read is never an empty feed. To record it on the source, put the fetch in
  a `try` and write `error.message` in its `catch` (a `lastError` field, say). A 4xx fails it too,
  with `httpStatus` on the failure.
- **`publishedAt` is ISO 8601** (a time with no zone is UTC), or left out when the feed's date is
  not ISO 8601 or RFC 822; `summary` is plain text, markup removed, at most 1,000 characters; a
  `link` is an absolute `http(s)` address (a relative one resolved against the feed's, a permalink
  `guid` standing in for a missing one). The item's `id` is the feed's `guid` or Atom `id`.
- **Whole articles, with `fullItems: true`.** `text` is the longest text the feed carries for the
  item. Many feeds carry the whole article, and then no page has to be opened; others only a teaser,
  so read the page when `text` is short. The texts stop where the step's value is full: a later
  item has no `text`, and is read from its page or on the next poll.
- **Two size limits.** A body over the step's `maxBytes` (5,000,000 by default) fails the step. The
  feed keeps its first `maxItems` items (100 unless set, at most 300); a feed value over the run's
  value cap (500,000 characters unless the deployment set another) fails the step, so a feed of
  long summaries keeps fewer items.
- **A feed server that wants its own `Accept`.** `url.fetch` asks for JSON, XML and text, which a
  feed server accepts. For one that wants a different value, set `with.headers` to
  `{ "Accept": "…" }`; a header the step names replaces the default.
- **Set the fetch step's own cache.** `url.fetch` reuses an answer for 24 hours by default, so a
  poll that leaves `reuseResultsForMinutes` alone reads the same feed all day.
- **Look the link up before you write.** There is no upsert function, and a `key` use does not turn
  a create into an update. <!-- absent-function: record.upsert --> What `record.create` alone does with an item an earlier poll wrote:
  - **Unchanged item, project-wide table**: the record's id comes from its data, so
    `record.create` lands on the record that is already there and adds nothing.
  - **Changed item** (an edited title, a new date): with no `key` use it becomes a second
    record; with a `key` use on the link it is different data under a held key, the create is
    refused `RECORD_NATURAL_KEY_TAKEN`, and the whole poll writes nothing.
  - So match on the link first, as `found` does. Give the link field a `filter` use
    (`kipory-model`) so `found` can filter on it. `record.update` merges the new fields over the
    stored ones. The `store` test skips an item with no link.
  - A `key` use beside the `filter` use (`"uses": ["key", "filter"]`) is a backstop that
    refuses a second record under one link; it is never the update.
  - Store the items in a project-wide table. A scheduled poll has no end user, so a
    `record.create` on a per-user table that names no one is refused there; and inside an `each` a per-user record gets a new id on every run.
  - Match on the link, not on the feed's `<guid>`, which is not always stable between fetches.

  `kipory-build`'s `references/endpoint-answers.md` (§8, natural-key collisions) has the
  refusal's details.

- **A feed is untrusted text** like any fetched page: `text.sanitize` a `summary` or `title` before
  a model reads it, and escape them before a page shows them as HTML (an escaped `<script>` in a
  feed is text, which stays text).
