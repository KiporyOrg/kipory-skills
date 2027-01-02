<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `text.extract-article` — Extract the article from a page

Pick the article out of a web page's HTML, without menus and footers.

Give it the HTML `url.fetch` returns. A page that builds its text in the browser holds no article.

- **Group:** web · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string` → `kipory.Article`
- **Also found as:** article text, readable text, main content, html to text, remove menus, reader mode
- **Reads:** One string: the page's HTML. The tags matter, so give it the body as fetched, not text already stripped. _(shape hint: `string`)_
- **Emits:** One `kipory.Article`. Its `text` is empty when the page holds no article, and a field the page does not state is left out.
- **Inputs (`with`):** `html`
- **Queue:** 1 attempt, no backoff; waits up to 3 min; cache 1 day — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

_No operator-tunable config._

## Worked example

Keeps a news page's article and drops the rest.

#### A news page

The menu and the footer are gone.

Reads `string` → emits `kipory.Article` · 1 in → 1 out

Input:

```
"<html><nav>Home News Sport</nav><article><h1>Harbour reopens</h1><p>The harbour opened again on Monday…"
```

Output:

```
{
  "text": "The harbour opened again on Monday, four months after the storm.\n\nFerries leave every hour.",
  "title": "Harbour reopens",
  "author": "Dana Levi",
  "publishedAt": "2026-12-01T09:30:00.000Z",
  "siteName": "Harbour Notes",
  "language": "en"
}
```
