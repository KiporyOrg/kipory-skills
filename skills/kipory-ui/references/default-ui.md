# The default UI: pages derived from the endpoints

<!-- field-ok: bookId — the worked model's own input -->
<!-- field-ok: categoryId — an example input name -->
<!-- field-ok: addedAt — the worked model's own field -->
<!-- field-ok: shopId — an example of a project's id field -->
<!-- field-ok: itemIds — an example of a project's id list -->
<!-- field-ok: shopName — an example of a name beside its id -->
<!-- field-ok: priceCents — an example of an amount in hundredths -->
<!-- field-ok: createdAt — an example of a record's created time -->

With the UI on and no pages written (`ui: {}`, or `pages` absent or empty), the platform derives an app from the project's endpoints: lists, a page per record, and forms. Its template follows them too (`menu-and-theme.md`). It reads only each endpoint's method, path, inputs, answer and flow label. The same endpoints give the same pages. Nothing here is enforced: an endpoint named another way is still drawn, as a form or a section.

## How endpoints are grouped

The platform reads each path after `/v1` and its namespace, when it has one: `/v1/app/books/{bookId}` and `/v1/books/{bookId}` are both `books/{bookId}`, and `books` is the collection. The first word is a namespace unless it is a collection itself: an endpoint sits at it (`/v1/feed`), or an id comes right after it (`/v1/books/{bookId}`). Whole collections under the word, each with a path of its own and an id after it (`/v1/app/books` and `/v1/app/books/{bookId}`), keep it a namespace: one is enough beside an endpoint at the word, two beside an id right after it. With both an endpoint and an id it is always a collection. `/v1/app/{slug}` is then a page at `/app/{slug}`, and `/v1/books/by-slug/{slug}` keeps `books`, which says whose slug it is. Only endpoints the UI draws count. How an endpoint's key is spelled never decides its page; of two with one method and path in different namespaces, the signed-in one comes first, then the one whose path sorts first.

**Nothing is guessed about which record a value is.** A link, a row, a button, a form and a picker use a value only when it is surely the one the endpoint takes; otherwise there is no link or button, and a form asks for the value. So name ids the same everywhere and answer them: the rules are under "Opening a row" and "Inputs of a form".

| Method and path (after any namespace) | Becomes                                                                                                                            |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `GET /books`                          | the list page `/books`, in the menu: one card with a search box, the rows and their count                                          |
| `POST /books`                         | on the list page, a "New book" header button that opens the create form in a dialog                                                |
| `GET /books/{bookId}`                 | the record's page `/books/{bookId}`: the facts of its answer, in a "Details" card beside the lists                                 |
| `PATCH /books/{bookId}`               | on the record's page, an Edit header button that opens the form in a dialog, filled from the read                                  |
| `DELETE /books/{bookId}`              | on the record's page, the last entry of the More menu, which asks first and returns to the list; on each list row, a Remove action |
| `GET /books/{bookId}/reviews`         | on the record's page, a "Reviews" card with its first five rows and "Show all" (all its rows when they are cards)                  |
| `POST /books/{bookId}/reviews`        | on the record's page, the one filled header button, "New review"; any other `POST /books/{bookId}/<word>` goes in the More menu    |

The list page's key is the collection (`books`); the record page's is its singular (`book`, `category`, `box`), or `<collection>-item` when the word has no plural ending. A collection with only a `POST` still gets a page in the menu, with its form on the page. A project of nothing but `POST`s with no namespace and no id in their paths (a contact form and a waitlist) is one page at `/` with every form; under a namespace each has its page. No other derived page is at `/`: it opens the home page. A path whose first word is `v1`, `health`, `_next`, `_ui`, `mcp`, `.well-known`, `oauth`, `admin`, `hooks` or one starting `llms` is moved under `/app`. A word that is not plain letters and digits becomes a safe one: `Sales Reports` is `sales-reports`, a name in another script `s` and eight hex digits; a parameter `{book-id}` is `{bookId}`; a second data key of one name takes a digit (`book2`).

**What fills the pages:**

- **Rows.** A list answer is a list, an object with `items`, or an answer with no declared fields (read as `{ items, nextCursor }`). A table shows at most five plain fields of a row (text, number, yes/no): the title field, then up to three others in the answer's order, then one date — `createdAt`, else the first other field named `at` or `…At` — headed without "At" ("Created"; `at` itself is "When"). It skips `id`, a field naming another record by id (`shopId`, `itemIds`), text longer than 200 characters (`maxLength`), `updatedAt` and a second date. A record's page shows every plain field but `id`, ids and the title field (the page's title); text longer than 1000 characters is drawn below, under its label, unless it is a link or a picture.
- **Cards.** A table shows a row's own plain fields only. So rows that have a title and a picture, or whose title is in a nested object (`host: { name }`) and that have at most two plain fields besides ids, are a `list` instead: the title (the row's own, or the nested object's: the one called like the row, else a required one, else the first); a line of text (`summary`, `description`, `excerpt`, `snippet`, `bio`, `about` or `body`, cut at 200 characters); up to two values and a date, only those required and never null; and the first picture. A title that may be missing or null gives way to the text; a row with neither still opens, by an "Open" link. Rows with an amount (`…Cents`), or with no title, stay a table, which draws no picture. A list of cards shows every loaded row, with no "Show all". A derived list has no search box unless its endpoint takes the text.
- **Pictures.** A field named `image`, `picture`, `photo`, `avatar`, `thumbnail`, `poster`, `cover` or `logo`, or ending in one of those words, is a picture when it is a text with `Url` after its name (`avatarUrl`) or `format: uri`, or an object holding its address as `url`. In a record's details the first kind is drawn as a picture; each object's is drawn above the fields beside it, on any page. A table shows only a link to the first kind.
- **Nested records and lists.** When an answer has no name, `id` or page id of its own, the named object called like the record, or carrying its page's id (`{ card: { title, bookId }, quotes: [...] }` on `/books/{bookId}`), is the record: it titles the page and fills its details. Each list of objects an answer holds is a card of its rows, and each object of plain fields a card of facts; inside a record like that, only objects with a name and an id.
- **The look.** A list page shows its row count beside its title and one filled "New …" button; its card has a search box (it sends the text to the list's `q`, `search`, `query` or `text` input when the list takes one, else filters the rows already loaded) and a footer count. A row's name or title gets a tile of initials. A record's page has its list as the first breadcrumb, the tile, a line with "Added <date>" (from `createdAt` or `addedAt`) and its first list's count, then Edit, a More menu and one filled button — "New <child>" for its first list, else Edit. Dates in a list are relative ("3 weeks ago"); on a record's details they are absolute. An empty value in a table shows a grey bullet (•), read aloud as "empty"; a details card leaves an empty field out.
- **Ids.** A field `<x>Id` whose record has a page found by its id (`shopId` and `/shops/{shopId}`, not `/shops/{slug}`) is shown as a link labelled with that record ("Shop") that opens its page; with a `<x>Name` or `<x>Title` beside it (`shopName`), that name is the link, drawn as a chip, and is not shown again; with no page for the record, the name alone. Other ids are not shown, and neither is a field whose name ends in "By" (who added or created something) or in "secret", "password", "token" or "api key" written as one word. A written page can show any of them. A record's processing state, which the platform keeps on a record answered as it is stored, is never shown; a `status` field the project declares is shown, as a badge.
- **Formats.** A field's `format` decides: `date-time`, `date`, `email`, `uri` (a link). With none, the name does: a text field `at` or ending `At` is a date and time, `date` or ending `Date` or `On` a date, `url`, `link` or ending `Url` a link, `email` or ending `Email` a mail link, a number ending `Bytes` a size, a text with an `enum`, or named `status`, `state`, `stage`, `priority` or ending `Status`, a badge toned by its word (done green, cancelled red, pending amber, scheduled in the accent). A number ending `Cents` (`priceCents`) is an amount: two decimals, no currency, headed "Price"; its form field is typed as 45.00 and sent as 4500. A value that is not what its name promises is shown as written.
- **Opening a row.** A row opens its record's page. A row's `id` is the record's id in that record's own list: the path before the id (`/books` for `/books/{bookId}`, `/books/{bookId}/reviews` for `/books/{bookId}/reviews/{reviewId}`), and `/my-books`. Under another record, a field that names the id comes first: rows of `/shelves/{shelfId}/books` that are `{ id, bookId }` open and remove the book by `bookId` (with `{id}` in the path, by `id`). In any other list the row opens the record only by a field that names it: `bookId` (or `book_id`), or an object `book` with its `id`; so `{ id, bookId }` rows of `/books/reviews` open the book by `bookId`. One exception: where a list is called by the collection (`/shops/{shopId}/books`, `/top-books`), or by a word that is no plural under it (`/books/recent`, not `/books/authors`), the row's `id` is used when the row declares something beside `id` and every plain field it declares is one the book's own read or list declares. Answers with no declared fields never are. A page found by another value (`/books/{slug}`) is opened by the field of that name, only in a book's own rows, in rows that pass that same check, or in an object called `book`. A row that cannot open its own record and has no `id` opens the one record a required `<x>Id` names (a feed row with `bookId` opens the book). With none of these, a row titled by a nested object opens that object's record, whether or not the row has an `id`. After a create whose answer carries the value its record's page is found by, that page opens, a child's too, when it reads something by it; otherwise the dialog closes.
- **Titles and labels.** A list page is titled by its collection ("Books"). A record page is titled by the record's first field among `title`, `name`, `displayName`, `question`, `subject`, `label`, `email`, `code`, `url`, `text`. A read that answers its record under one name (a flow returning `{ book: … }`) is read inside it: the facts are `from: book.book`. Answer it bare (`responseBody: book` on the endpoint) and written pages read `book.title`, as the examples here do. A button, a section and a form's title take the flow's label, else the endpoint's key made readable (`add-book` is "Add book"). A long title's button is a short part after a colon, else its first word unless a thing ("Your…"), else "Remove", "Save" or "Send". A delete with no label says "Delete", in a row "Remove". A label over 40 characters gives way to words for the action: "Add book", "Edit book", "Delete book", else the last word of the path (`/books/{bookId}/less` is "Less"). A label or a title is shown as written, `{{` and `<` included. A page of an endpoint's own is titled by the last word of its path, in the singular at one record, so its menu entry is short; where another page has that title, by its short label, else by all the path's words. A child list's section takes its last path word ("Reviews"). An empty list says "No books yet."
- **Inputs of a read.** Each path parameter comes from the page's address, by position. Any other required input, apart from paging (`cursor`, `after`, `limit`, `offset`, `pageSize`), comes from the query string. A read that requires its search text (`q`, `search`, `query` or `text`) has a box for it, wherever it is drawn; it is read once something is typed, and says "Nothing found." when there are no rows. An endpoint that needs a header input is not drawn.
- **Inputs of a form.** A path input comes from the page when the page's address holds that same value. At one address two endpoints may take two values: with `GET /posts/{slug}` and `PATCH /posts/{postId}`, the edit and the delete are given the post's own `id` from the read when its schema requires it; otherwise, like any `GET` that takes the other value, they get a page of their own (`/by-post-id/posts/{postId}`). Every other input is a field, an id the page has not included. On a record's page, the input the page's id fills is shown locked, as a chip with the record's title. An input named `<x>Id` becomes a picker when the project has a list of that collection: `bookId` picks from the `GET /books` endpoint, `categoryId` from `/categories`, but an order item's id not from `/items` when there are `/orders`. That list must need no input beyond paging and have rows with `id`; a public form on a public page picks only from an `auth: none` list. The picker shows the rows' first title field, and searches with its `q`, `search`, `query` or `text` input when it has one.
- **Settings and checks.** A form filled from an object the page reads, sending to its address, is that object's Edit ("Save"), and sends the whole object. A check (a flow labelled "Check: …" or "Checks: …", or a path ending `self-test` or `test-<word>`) goes last on its page, with a plain button.
- **Save, follow, like.** A `POST` and a `DELETE` on one path with an id (`/books/{bookId}/save`), needing no body, are one toggle where the record or row says its state (`savedAt`, `saved`): "Save", pressed "Saved", in the record's header and on each row. Where nothing says it, the `POST` is a More entry whose "Done." notice has an Undo.
- **A record chosen, not typed.** An input `<x>Id` (or `<x>Ids`, several as chips) with no picker is chosen from the one list on the page whose rows carry it as their own id, else from the one list endpoint of those rows that needs nothing but its search text; two that fit alike leave it text.
- **A search's next step.** Where a list needs typed text, a `POST` under it taking that text and answering an id, with one stream taking the id, is a button under the matches that runs both, the stream in a `live`.
- **A file sent as text.** A long text input (`maxLength` 10,000 or more) beside an input of media types, or one described as base64, gets a file picker (`as: file`, `read`).
- **Badges.** A code is shown in words ("BIG-STORY" is "Big story"), except codes like USD, en-US, iOS.
- **Public pages.** A page is public when everything it reads is `auth: none`: its data, its live streams, and the pickers of its public forms. What needs sign-in (a form, toggle, Remove, create) stays on it and asks for sign-in when used. A page that reads nothing is public when one endpoint it uses is. See sign-in-and-sharing.md.
- **Honeypots.** An optional string input, or such a property of an object input, whose `description` starts with "Honeypot" is hidden (`fields: { contactForm.website: { hidden: true } }`): not drawn and not sent.
- **The menu.** Every page that needs no id: pages to browse, then pages that show something; then a "Settings" group (values changed in place) and a "Tools" group (forms alone), a group of one staying with the others; pages of text alone (terms, privacy) as small links at its foot. The first is the home. Each takes an icon its name suggests (people, members: people; events, bookings: a calendar; reminders: a bell; orders: a cart; invoices: a card; "problem reports": help), else no mark.

## What fits no rule

Every endpoint that can be drawn gets a place, in this order. A read joins only a page public exactly when it is; a press needing sign-in joins any page, a public press only a public one; else it gets its own page. A public create beside a signed-in list also gets a public page titled by its label (`Suggest a note` at `/suggest-a-note`).

1. **A `DELETE /books/{bookId}/reviews/{reviewId}`** becomes a row action of the reviews list on the book's page, when its rows carry what the path takes. A delete that needs more than its path is a form instead.
2. **On the page at its own path**, when it may join it: `POST /books/{bookId}` becomes a form in a dialog, opened from the record page's More menu (or its filled button, when that page has no Edit and no create of its first list); `PATCH /books` a form section on the list page.
3. **On the deepest such page its path starts with**: `GET /books/{bookId}/stats/today` becomes a section on the book's page; a `GET` shows its answer, any other method its form (on a record's page, in a dialog). A `GET` goes only on a page that has every id it needs. A form asks for the ids its page has not, unless the rows of a list open that record: then it goes on the record's page.
4. **On a page for the record its ids name**: `GET /books/{bookId}/reviews/{reviewId}/votes` makes the page `/books/{bookId}/reviews/{reviewId}`, "Review", and is drawn on it, as is anything else under that review. The rows of the book's reviews open it.
5. **A page of its own** at its path, keyed by the endpoint: `POST /imports/run` is a form page `/imports/run`, titled "Run", in the menu.

A page needs a way in. One that no menu entry, link or row reaches is linked from a page that has every id its address takes: in that page's own address, in what its reads answer (`bookId`, or a `book` object with an `id`), or in its rows, as a row action. A bare `id` never opens another collection's page, and neither does a `slug`, a `code` or any other value: it opens pages of its own records (`/books/{slug}`, `/books/by-slug/{slug}`), or of one called like it where the project lists those (`tag` opens `/posts/tag/{tag}` beside `/tags`). A page of no collection (`/r/{code}`) is opened from the only records with an `id` that always hold that field. When no page a visitor can reach has them, the page opens only by its address: list those records, or answer their ids. A form for a record (an edit and a delete too) that would be out of reach is also put on the nearest page above it that can be reached, or on a page of its own in the menu, and asks for the ids.

A second list of one collection, or a second read of one record, gets a page of its own with its namespace in front, or its endpoint's key when it has none (a public read at `/v1/pub/books/{bookId}` beside the signed-in one at `/v1/app/books/{bookId}` gets the page `/pub/books/{bookId}`), and the record's page links to its second read ("Public page" for an `auth: none` one) when it has the value that read is found by: one at `/polls/{slug}` needs the poll's answer to carry `slug`.

**Left out:** subscriptions, machine endpoints (public ones that take the raw request body, such as a signed webhook), endpoints that require a header or take an API key only, a callback (a `GET` answering nothing that requires a query value, such as an OAuth `code`), and a stream no search leads to. State `auth: key` on every operator or server endpoint, and the app is left with what its users can do. A check inside the flow that refuses signed-in people does not hide one: the UI cannot see it.

## Naming endpoints so the default UI groups well

- **The collection in the plural, with or without one namespace word before it**: `/v1/app/books` and `/v1/app/books/{bookId}`, or `/v1/books` and `/v1/books/{bookId}`. Put no endpoint at the namespace word itself. Keep each record's own routes at `/<collection>/{<singular>Id}`.
- **Use the same parameter name everywhere** for one record's id (`{bookId}`), and name an input that takes another record's id `<singular>Id` so it is picked from that list. Name a record's id after its collection (`/volumes/{volumeId}`): one named after another word (`{bookId}`) is taken as another record's unless nothing else could be meant, and then rows do not open the record.
- **Put children one level under their record**: `/books/{bookId}/reviews`.
- **Answer lists as `{ items, nextCursor }` with rows that carry `id`**, and a create with the new record's `id` (`kipory-build`'s endpoint answers).
- **Give every flow a label of at most 40 characters** ("Save a book", not what the flow does): it is the header button and the dialog's title, and, at four words or fewer, the form's button.
- **Give records a title field** (`title` or `name`): it titles their page, labels their picker and gives them their tile.
- **Answer the name beside an id** (`shopName` next to `shopId`) to show it as a chip, and name amounts in hundredths `…Cents`.

A page has at most four header buttons; past that, the fourth on go into one "More" menu.

In the worked model `recommend` (`POST /books/{bookId}/recommend`) is an entry of the More menu on the book's page that opens its form, `list-members` a "Members" page in the menu, and `public-book` a public page linked from the book's. The stream `book-events`, which no search leads to, and the signed mail webhook are left out. Its derived list page, as `GET /v1/_ui` returns it:

```yaml
# derived from the Reading club
ui:
  menu: [{ page: books, icon: book }, { page: members, icon: users }]
  pages:
    books:
      path: /books
      title: Books
      state: { search: null }
      data:
        books: { endpoint: list-books, with: { q: state.search } }
      dialogs:
        add:
          title: New book
          body:
            - form:
                endpoint: add-book
                submit: Add a book
                then: [{ go: book, with: { bookId: result.id } }]
      count: books.items
      actions:
        - { label: New book, do: [{ open: add }] }
      body:
        - table:
            rows: books.items
            columns:
              - { field: title, tile: true }
              - author
              - year
              - mine
              - { field: addedAt, label: Added, format: relative }
            open: { go: book, with: { bookId: row.id } }
            empty: No books yet.
            noun: books
            search: { into: search, placeholder: Search books }
```

## Starting from the derived pages

`GET /v1/_ui` on the project's host, with no sign-in, answers what visitors are served: `ui.derived` is `true` while the pages are derived, and `ui.pages` and `ui.menu` are in the form the section takes. Read it with `kipory call - GET /v1/_ui --out ui.json`, copy `pages` and `menu` under `ui:` in the document (leave `derived` out), change what you want, and plan. From then on the written pages are the whole UI: a new endpoint shows up only once a page uses it. The answer also carries `project`, `signIn` (providers and `signUp`), `findPeople`, `surface` (the endpoints the pages name, with their inputs and answers) and a `version` that changes when the project's structure does. It answers 404 while the project has no `ui` section.

With no pages written, `name`, `theme`, `layout`, `home` and `menu` still apply, and `home` and `menu` name derived pages.
