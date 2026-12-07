# Components: layout and display

<!-- field-ok: bookId — the worked model's own input -->
<!-- field-ok: addedAt — the worked model's own field -->

The catalog is closed: 23 components, and nothing else is drawn. A name or a setting it does not have is refused, never ignored. This page has the layout and display components, `live` included; `forms-and-actions.md` has `form`, `search`, `filter`, `button`, `link` and `menu`, and `management-ui.md` has `records`, drawn on a management page only.

| Group   | Components                                                                                                                                        |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| layout  | `section`, `columns`, `tabs`, `dialog`                                                                                                            |
| display | `heading`, `text`, `image`, `facts`, `table`, `list`, `timeline`, `stat`, `badge`, `progress`, `alert`, `live`, `records` (management pages only) |
| input   | `form`, `search`, `filter`                                                                                                                        |
| action  | `button`, `link`, `menu`                                                                                                                          |

**A component is a one-key object**: the key is its name, the value its settings. Every component takes `show:` inside its settings (`{ table: { show: …, rows: … } }`); `columns` and `tabs` take it on each column or tab. `heading`, `text` and `alert` have a short form, a bare text, which carries no `show`. Loading, empty and refused states are drawn by the platform the same way everywhere; a component sets only its `empty` text.

**The page these examples sit on** is the worked model's `book` page, here with three state values:

```yaml
book:
  path: /books/{bookId}
  title: "{{book.title}}"
  state: { q: "", stars: 0, shown: all }
  data:
    book: { endpoint: get-book, with: { bookId: path.bookId } }
    reviews: { endpoint: list-reviews, with: { bookId: path.bookId } }
  dialogs:
    recommend:
      title: Recommend {{book.title}}
      body:
        - form:
            {
              endpoint: recommend,
              with: { bookId: path.bookId },
              then: [{ close: recommend }],
            }
  body:
    - heading: "{{book.title}}"
```

Each example below is one body for that page.

## Layout

**`section`** — `title` (word), `body`. A titled group.

```yaml
- section:
    title: About the book
    body:
      - facts: { from: book, fields: [author, year] }
```

**`columns`** — a list of columns, each `span` (1, 2 or 3; default 1), `show`, `body`. They stack on a narrow screen.

```yaml
- columns:
    - span: 2
      body:
        - facts: { from: book }
    - body:
        - button: { label: Recommend, do: [{ open: recommend }] }
```

**`tabs`** — a list of tabs, each `label` (word), `show`, `body`.

```yaml
- tabs:
    - label: Book
      body:
        - facts: { from: book }
    - label: Reviews
      body:
        - list:
            {
              rows: reviews.items,
              title: "{{row.stars}} stars",
              text: "{{row.text}}",
            }
```

**`dialog`** — `title` (word), `body`. Declared under the page's `dialogs` and shown by an `open` action; never placed in a body (`pages-and-values.md`).

## Display

**`heading`** — `text` (word), `level` (1, 2 or 3; default 2). The short form is the text alone.

```yaml
- heading: { text: "{{book.title}}", level: 1 }
- heading: Reviews
```

**`text`** — `text` (word): Markdown with no raw HTML (a tag is shown as text, never drawn). Links go to `https`, `http`, `mailto` or an address of this UI.

```yaml
- text: "Written by **{{book.author}}**. See [the club's site](https://example.com/club)."
```

**`image`** — `src` (data), `alt` (word). `src` is a path to an address, or a literal one.

```yaml
- image:
    {
      src: { literal: "https://example.com/club/banner.png" },
      alt: Reading club,
    }
```

**`facts`** — `from` (data: one object), `fields` (default: every field but the record's processing state), `title` (word: the facts are drawn in a card under it), `labels` (`beside`, the default, or `above` each value). A field is its name, or `{ field, label, format }`, or `{ field, label, go }`: a link to the page `go`, whose address has one parameter, filled by the field's value. With `go`, `text` names another field of the same value shown as the link's text, drawn as a chip (a member's name beside the id that opens the member). `tile: true` on any field draws a tile of initials, coloured from the value's text, before it. A field with no value (missing, null, blank or an empty list) is left out, and facts with none filled draw nothing.

`edit` (a body, usually one form that changes those facts) gives the facts an Edit button. Pressing it draws the body in their place: the facts the form does not change stay as values, each field beside its label, with Cancel beside the form's button. Cancel, or a successful submit, shows the facts again.

```yaml
- facts:
    from: book
    title: About the book
    fields: [author, year]
    edit:
      - form:
          endpoint: update-book
          with: { bookId: path.bookId }
          fields:
            author: { value: book.author }
            year: { value: book.year }
          submit: Save
```

```yaml
- facts:
    from: book
    fields:
      [
        author,
        { field: year, label: Published },
        { field: addedAt, label: Added, format: date },
      ]
```

**`table`** — `rows` (data: a list), `columns` (fields as in `facts`; default: every field), `open` (a `go` a row opens, reading `row`; a row whose columns are all links gets an "Open <row>" link in its first cell, shown when focused), `actions` (entries offered on each row), `buttons` (buttons at the end of each row, reading `row`; one with an `icon` is drawn as the icon alone, named by its label), `empty` (word), and the card it is drawn in: `title` (word; the row count sits beside it), `noun` (word, plural: a footer counts the rows, "12 reviews"), `limit` (1 to 100: that many rows, then "5 of 6 shown · Show all"), `search` (`true` filters the loaded rows by what is typed; `{ into, placeholder }` writes the text into a page state key the page's read passes to its endpoint). A table over `<key>.items` pages with the endpoint's cursor. Inside a `section` the table is drawn in the section's card, with no card of its own.

```yaml
- table:
    title: Reviews
    rows: reviews.items
    columns: [stars, text, { field: addedAt, format: relative }]
    limit: 5
    search: { placeholder: Find a review }
    actions:
      - { label: Recommend the book, do: [{ open: recommend }] }
    empty: No reviews yet.
```

**`list`** — `rows` (data), `title` (word, required), `text`, `meta` (words), `image` (data), `open`, `actions`, `buttons` (as on a `table`), `empty`. Each word reads the row as `row`.

```yaml
- list:
    rows: reviews.items
    title: "{{row.stars}} stars"
    buttons:
      - label: Recommend
        icon: star
        do: [{ open: recommend }]
```

```yaml
- list:
    rows: reviews.items
    title: "{{row.stars}} stars"
    text: "{{row.text|truncate:120}}"
    meta: "{{row.addedAt|relativeDate}}"
    empty: No reviews yet.
```

**`timeline`** — `rows` (data), `text` (word, required), `who` (word), `when` (data, read from the row), `empty`. Rows in time order.

```yaml
- timeline:
    rows: reviews.items
    text: "{{row.stars}} stars: {{row.text}}"
    when: row.addedAt
```

**`stat`** — `label` (word), `value` (data), `format`. One number with its label.

```yaml
- stat: { label: Published, value: book.year }
```

**`badge`** — `value` (data), `tones` (value to `neutral`, `good`, `warn`, `bad` or `accent`; an unlisted value takes the tone its word suggests — done good, cancelled bad, pending warn, scheduled accent — else neutral).

```yaml
- each: reviews.items
  as: review
  body:
    - badge: { value: review.stars, tones: { "5": good, "1": bad } }
```

**`progress`** — `value` (data), `max` (data; default 100), `label` (word). A bar.

```yaml
- progress:
    value: { path: "reviews.items[first].stars", default: 0 }
    max: 5
    label: The latest review's stars
```

**`alert`** — `text` (word), `tone` (default `neutral`). The short form is the text alone.

```yaml
- alert: { text: Every member can read these reviews., tone: warn }
- alert: Reviews are shown newest first.
```

**`show` on any component** — here, a section only the book's owner sees. It hides; the endpoints still decide.

```yaml
- section:
    title: Your book
    show: { eq: [book.mine, true] }
    body:
      - text: You added this book.
```

## `live`: a stream's run

**`live`** — `endpoint` (a streaming endpoint, required), `with` (its inputs), `body`. The one component that may name a stream. It starts once every input the stream requires has a value from `with`, and again when one changes; while it runs it shows the stream's steps by the labels of the project events it reports; when it ends it draws `body` with the stream's answer as `result`. A refusal or a broken stream shows in its place, never a spinner that does not stop. Each required input comes from `with`, and a stream that requires a header input cannot be used. On a public page the stream must be `auth: none`.

```yaml
# book-events: a streaming endpoint added to the worked model, taking bookId
# and answering a summary
- live:
    endpoint: book-events
    with: { bookId: path.bookId }
    body:
      - text: "{{result.summary}}"
```

A stream named anywhere else, or a `live` over an endpoint that is not a stream, is refused with `UI_ENDPOINT_NOT_DRAWABLE` (`checks.md`).
