<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `url.read-article` — Read an article

Read the article behind a link: its text, title, author and date.

Opens the page plainly first, for free. Uses the paid page reader only when that finds too little text.

- **Origin:** `ability`
- **Kipory flow:** its work is Kipory's flow `kipory-read-article`, kept up to date for every project. Each step inside runs and is charged as its own; `GET /v1/functions/url.read-article` answers those steps under `flow`.
- **Group:** web · **Phase:** `control` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string` → `url.ReadArticle`
- **Also found as:** article text, read a news story, news article, blog post, reader mode, page behind a link
- **Reads:** The link is `url`, a path to an earlier value or a fixed one. The other settings hold plain values. _(shape hint: `string`)_
- **Emits:** One `url.ReadArticle`: `text` is empty and `readBy` is `none` when neither read found one. `author`, `publishedAt` and `language` come from a free read only.
- **Use it:** When you have a link to a news story, a blog post or any page with one main text, and want its words.
- **When not:** Not for a page that is no article, such as a price list or a search result: url.scrape reads those. Not for a feed: url.fetch gives its items.
- **Returns:** The article's text, how it was read (`free`, `paid` or `none`), and its title, author, date, site and language where the page says them.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `url` | union | yes | — | The address of the article's page. |
| `allowPaidRead` | boolean | no | `true` | Use the paid page reader when the free read falls short. ⚠️ Turned off, a page that builds its text in the browser gives an empty text. |
| `minCharacters` | integer, 1 to 100000, in characters | no | `500` | The shortest free text that still counts as the article. |

### `url` — one of

- `string`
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

Reads a news page for free, and a page built in the browser with the paid reader.

#### A news page

The plain read was enough, so no service was paid.

Reads `string` → emits `string` · 1 in → 1 out

Input:

```
https://harbournotes.example.com/harbour-reopens
```

Output:

```
{
  "text": "The harbour opened again on Monday, four months after the storm.\n\nFerries leave every hour.",
  "readBy": "free",
  "title": "Harbour reopens",
  "author": "Dana Levi",
  "publishedAt": "2026-12-01T09:30:00.000Z",
  "siteName": "Harbour Notes",
  "language": "en"
}
```

#### A page built in the browser

The plain read held no article, so the paid page reader opened it.

Reads `string` → emits `string` · 1 in → 1 out

Input:

```
https://weekly.example.com/issues/48
```

Output:

```
{
  "text": "# Issue 48\n\nThis week: three ways to store solar power overnight.",
  "readBy": "paid",
  "title": "Issue 48",
  "siteName": "Weekly"
}
```

#### No article there

Neither read found one: the text is empty, and the run goes on.

Reads `string` → emits `string` · 1 in → 1 out

Step settings (`with`):

```json
{
  "allowPaidRead": false
}
```

Input:

```
https://weekly.example.com/login
```

Output:

```
{
  "text": "",
  "readBy": "none"
}
```
