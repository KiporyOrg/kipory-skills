---
name: kipory-ui
description: Give a Kipory project its own web UI as configuration — the document's `ui` section, with pages built from a closed catalog of components (tables, lists, facts, forms, buttons, tabs, dialogs), a menu and a theme with a logo, drawn by the platform on the project's own host while the API stays on /v1. Use when the user wants people to open the product in a browser, asks for screens, an admin panel or the team's management pages at /admin, a dashboard or a public page to share, when a plan is refused with a UI_ code or a page shows as unavailable, when the pages the platform derives from the endpoints need changing, or when deciding who may sign up (open or invite-only) and whether users can find each other. Not for the endpoints themselves (kipory-expose), not for a web app you build yourself, which Kipory can host (kipory-site), and not for a native app.
license: MIT
---

<!-- field-ok: bookId — the worked model's own input -->
<!-- field-ok: addedAt — the worked model's own field -->
<!-- field-ok: userId — the worked model's own input -->

# A project's own web UI

A project can carry its own web UI in its document. The top-level `ui` section holds pages, a menu and a theme. The platform draws them on the project's own host, signs people in, and calls the project's endpoints as the signed-in person. The fact most people get wrong: **a page reads and writes only through the project's endpoints.** It has no query of its own and no way around a flow. A `show:` hides a control; it never protects anything. The flow behind the endpoint decides who may do what.

## On, off, and the default pages

| The document says | What happens                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| no `ui` key       | nothing changes: a project that has a UI keeps it, one that has none keeps answering as before    |
| `ui: {}`          | the UI is on, with pages the platform derives from the endpoints                                  |
| `ui:` with pages  | the UI is on, with exactly the written pages; nothing is derived unless `automatic` is stated too |
|                   | `ui: off`                                                                                         | the UI is off, and what the section holds is deleted: export first to keep it |

A section is stated whole, like a flow's steps: what it leaves out is dropped. A new project has no `ui`, so nothing opens in a browser until you state one.

**To change one thing, set it; write a page only when a setting is not enough.** `ui.automatic` holds a title, fields, the layout, buttons and more for each derived page, and the rest goes on following the endpoints: `references/automatic-pages.md`. The builder sets the same in the Console: read the section before you state it.

**Where it is served.** One host, the project's (`baseUrl` on `GET /v1/grant`). `/v1/…` stays the API, and every other path opened in a browser is the UI, except a few that answer as before. So a page's path never starts with `/v1`, `/health`, `/llms`, `/_next`, `/_ui`, `/mcp`, `/.well-known`, `/oauth`, `/hooks`, `/public/services` or `/public/logos`.

**`/admin` is the team's.** Beside the users' pages, the host serves a management UI under `/admin` to the members of the organization that owns the project and platform staff, and to no one else: one `records` page per table (every owner's records, changed by role) and pages for the `auth: team` endpoints, derived unless `ui.admin.pages` is written without `ui.admin.automatic`. A users' page never takes an `/admin` path or names a team endpoint. `ui.admin: off` turns it off, and `off: true` inside a written `admin` turns it off and keeps it; `ui.users: off` serves only `/admin`. A team member sees "Manage <project>" with their role at the foot of the users' menu, and "Back to <project>" under `/admin` (`references/management-ui.md`).

## The worked model

**Reading club** has two tables, `book` (shared) and `review` (owned by its writer), and these endpoints:

| Key            | Method | Path                                                | Sign-in  |
| -------------- | ------ | --------------------------------------------------- | -------- |
| `list-books`   | GET    | `/v1/app/books` (takes `q`, `cursor`)               | required |
| `get-book`     | GET    | `/v1/app/books/{bookId}`                            | required |
| `add-book`     | POST   | `/v1/app/books`                                     | required |
| `update-book`  | PATCH  | `/v1/app/books/{bookId}`                            | required |
| `list-reviews` | GET    | `/v1/app/books/{bookId}/reviews`                    | required |
| `add-review`   | POST   | `/v1/app/books/{bookId}/reviews`                    | required |
| `recommend`    | POST   | `/v1/app/books/{bookId}/recommend` (takes `userId`) | required |
| `list-members` | GET    | `/v1/app/members` (takes `q`)                       | required |
| `public-book`  | GET    | `/v1/pub/books/{bookId}`                            | none     |

A list answers `{ items, nextCursor }`; a book carries `id`, `title`, `author`, `year`, `addedAt` and `mine`. Two pages of its `ui` section:

```yaml
ui:
  name: Reading club
  home: books
  menu: [books]
  theme: { accent: "#2f6fed", appearance: auto, radius: medium, font: sans }
  pages:
    books:
      path: /books
      title: Books
      state: { q: "" }
      data:
        books: { endpoint: list-books, with: { q: state.q } }
      body:
        - search: { into: q, placeholder: Find a book }
        - table:
            rows: books.items
            columns:
              [title, author, { field: addedAt, label: Added, format: date }]
            open: { go: book, with: { bookId: row.id } }
            empty: No books yet.
    book:
      path: /books/{bookId}
      title: "{{book.title}}"
      data:
        book: { endpoint: get-book, with: { bookId: path.bookId } }
        reviews: { endpoint: list-reviews, with: { bookId: path.bookId } }
      body:
        - facts: { from: book, fields: [author, year, addedAt] }
        - list:
            rows: reviews.items
            title: "{{row.stars}} stars"
            text: "{{row.text}}"
            empty: No reviews yet.
        - form:
            {
              endpoint: add-review,
              with: { bookId: path.bookId },
              submit: Add review,
            }
```

The search box writes into the page state `q`; the `books` read passes it to `list-books` and is read again when it changes. A row opens the book's page with its id in the address. After the review form succeeds, every read of the page runs again, so the new review appears without a reload.

## How to work

1. **Start from the derived pages.** Ship `ui: {}` and set what you can with `ui.automatic`. For a page that needs more, read what the platform derives: `kipory call - GET /v1/_ui --out ui.json` (the project host, no sign-in). Its `ui.pages` is already in the form the section takes. Copy the page into `pages` under the same key, keep `automatic` stated so that the others stay, and edit. `references/default-ui.md` says how the platform groups endpoints and how to name them. `GET /v1/projects/{nodeId}/ui`, with your key, answers both halves as served.
2. **Plan.** The plan checks every page against the endpoints as that plan would leave them: each endpoint, input, answer field, page, dialog, state key, component and setting must exist. A refusal names the page, the place inside it, and often the near name you meant (`references/checks.md`).
3. **Prove it.** Add a check that the page is drawn: `{ "as": "-", "GET": "/v1/_ui", "expect": { "has": ["ui.pages.book.body"] } }`. A page the platform cannot draw is served as `{ path, broken: true }` and has no `body`. Then open the host in a browser and use the forms as a person would.

## The value rules

Every setting is one of four kinds. The kind decides how a string is read.

| Kind      | Settings                                                                                                           | A string is                                                     | Write a literal as                |
| --------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- | --------------------------------- |
| word      | `title`, `description`, `label`, `text`, `empty`, `confirm`, `submit`, `placeholder`, `meta`, `who`, `alt`, `help` | text, with `{{path}}` and `{{path\|filter}}` filled in          | plain text                        |
| data      | `rows`, `from`, `value`, `src`, `image`, `when`, `max`, `href`, `each`, `to`, every value of a `with:`             | a path                                                          | `{ literal: … }`; numbers, `true` |
| condition | `show`                                                                                                             | not used: a condition is an object, `{ eq: [book.mine, true] }` | inside it, as for data            |
| name      | `endpoint`, `call`, `go`, `open`, `close`, `into`, `set`, `home`, a menu `page`                                    | a key of the project or of this section                         | not needed                        |

A data value takes the document's argument forms: a path, `{ literal: … }`, `{ path: x, optional: true }` or `{ path: x, default: … }`. A path starts at one of these roots:

| Root           | Means                                                                        |
| -------------- | ---------------------------------------------------------------------------- |
| `path.<name>`  | a parameter of this page's address (`path.bookId` on `/books/{bookId}`)      |
| `query.<name>` | a query-string value of the address                                          |
| `state.<key>`  | a page value declared under the page's `state`                               |
| a data key     | the answer of a `data` read of this page or of `ui.data`                     |
| an `as` name   | the item of an enclosing `each`                                              |
| `row`          | the current row inside a `table`, `list` or `timeline`, and in its `actions` |
| `result`       | the answer of the last successful `call` in the same action list             |

A form field's `label` and `help` are plain text, with no fill-ins. A data key, a state key and an `as` are identifiers: letters, digits and `_`.

There are **no expressions and no `matches`** in pages: paths, templates with filters, conditions and formats are the whole language. `references/pages-and-values.md` has templates, filters, conditions and formats in full.

A person may paste a request copied from the App section of the Console. It may ask for a whole page in place of an automatic one (write it under the key it names, with `automatic` stated), or name a part of a page. It names the page by title and address, and the part by its kind, its words and its place ("the list “Covered by” (part 8 of 13)"); find that part in the page's `body`, top to bottom, nested parts counted where they sit.

## Rules that keep the plan clean

- **A bare string in a data setting is a path.** An outside address in a `link` is `href: { literal: "https://…" }`; `href: https://…` reads a path and is refused.
- **Every required input is supplied**: a `data` read and a `call` pass each in `with:`; a `form` supplies it by `with:`, a field's `value`, or a visible field. A page never sends a header input, so an endpoint that requires one is refused wherever a page names it, `with:` included (`UI_INPUT_MISSING`): give the page an endpoint without it.
- **A `go` passes every parameter of the target's address** (`go: book` needs `with: { bookId: … }`).
- **A page reads only GET endpoints**: a `data` read and a `pick`'s list name a GET; a write is a `call` or a `form`.
- **A public page reads only endpoints with `auth: none`**, its public forms' pickers too; its signed-in forms and presses ask for sign-in when used (`references/sign-in-and-sharing.md`).
- **`home` names a page whose path has no `{…}`**: nothing fills its parameters there.
- **Components nest at most four deep**, the page body being the first level. `path`, `query`, `state`, `row` and `result` are not names for a data key, a state key or an `as`.
- **A subscribe or key-only (`auth: key`) endpoint is never used by a page**: not its data, a picker's list, a button's call or a form's endpoint. A visitor has no key; an endpoint people use is `auth: required`, or `none`. A streaming endpoint is drawn by a `live` component and nowhere else (`references/components.md`).

## What will bite you

- **Writing a page without `automatic` turns the rest off.** The derived pages stop the moment `pages` holds a page and `automatic` is not stated. State `automatic: {}` beside it unless the written pages are meant to be all of them.
- **Changing an endpoint a page uses.** A plan that renames or removes an input, a field or an endpoint a written page uses is refused naming the page. Fix the page in the same document; or an admin names it in `acceptBreaks.pages` and visitors see "this page is unavailable" until a later plan fixes it. An endpoint, flow or type saved on its own route, and an endpoint's `DELETE`, are judged the same way (`references/checks.md`).
- **Sign-up is open unless you close it.** Anyone who signs in on the host becomes a user of the project. A tool meant for known people sets `project.identity.signUp: invite-only` (`references/sign-in-and-sharing.md`).
- **Hiding is not refusing.** A role check belongs in the flow; a button behind `show:` still leaves the endpoint callable.

## References

| File                                | What it answers                                                                                          |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `references/pages-and-values.md`    | a page's settings, `data` and `every`, `state`, `dialogs`, `each`; templates, conditions, formats        |
| `references/components.md`          | the layout and display components, `live` included, each with its settings and an example                |
| `references/forms-and-actions.md`   | `form` and its 12 controls, `pick`, `search`, `filter`, `button`, `link`, `menu`, the actions            |
| `references/menu-and-theme.md`      | the menu (items, groups, links, `show`), `home`, `layout`, `ui.data`, the template, the icons, the theme |
| `references/checks.md`              | every `UI_*` code with its fix; breaking a page; `acceptBreaks.pages`; broken pages                      |
| `references/automatic-pages.md`     | settings on derived pages; written ones beside them                                                      |
| `references/default-ui.md`          | how pages are derived from the endpoints, how to name endpoints for it, `GET /v1/_ui`                    |
| `references/sign-in-and-sharing.md` | serving and sign-in, public pages and link previews, `signUp`, `findPeople`, `pick: people`              |
| `references/management-ui.md`       | `/admin`: `ui.admin`, `ui.users`, `records`, team endpoints in pages, the team row, reading it           |

## Then

`kipory-expose` for an endpoint a page needs and does not have, and for sign-in providers. `kipory-evolve` before changing an endpoint that written pages use. `kipory-prove` to keep the pages' endpoints working. `kipory-agents` for an assistant beside the pages. `kipory-site` when the catalog cannot draw what the product needs and you build the frontend yourself.
