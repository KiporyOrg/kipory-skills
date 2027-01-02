# The management UI at `/admin`

<!-- field-ok: status — the example's own input -->
<!-- field-ok: salesReports — an example table key -->
<!-- key-unreachable-ok: GET /v1/_ui/admin — a team member's browser session reads it; named so a builder knows what /admin is drawn from, never for the builder's key -->
<!-- key-unreachable-ok: GET /v1/_ui/admin/records/{id}/changes — the records page's change list reads it in a team member's browser; named so a builder knows what each `by` kind means, never for the builder's key -->
<!-- field-ok: userInfo — the flow provider slot a run reads its signed-in person from, not a wire field -->
<!-- field-ok: teamInfo — the flow provider slot a team endpoint's run reads its caller from, not a wire field -->

Every project whose UI is on serves two UIs on its host. The users' UI is the section's top-level pages. The **management UI under `/admin` is the team's**: the people who run the product, members of the organization that owns the project, and platform staff (Kipory's own), who sit on every project's team. A seat on the project alone is not the team. It is drawn for a team member only. A signed-out visitor is sent to sign in and back to the same address. A signed-in person who is not on the team, a user of the product included, is sent to `/`.

## On, off, written or derived

| The section says                            | `/admin`                                                                                  |
| ------------------------------------------- | ----------------------------------------------------------------------------------------- |
| no `admin`                                  | on, derived: one records page per table, plus the team endpoints' pages                   |
| `admin: { pages: { … } }`                   | exactly the written pages; nothing is derived                                             |
| `admin: { automatic: { … }, pages: { … } }` | the derived pages with your settings, and the written ones beside them                    |
| `admin: { off: true, … }`                   | not served; what is written is kept                                                       |
| `admin: { home: …, menu: [ … ] }`           | derived pages, with the home or menu you name                                             |
| `admin: off`                                | not served; `/admin` is a users' address no page may take                                 |
| `users: off`                                | only `/admin`; `/` answers as a project with no UI. What is written for the users is kept |
| `ui: off`                                   | both UIs off                                                                              |

`name` and `theme` are stated once, at the top, and both UIs use them. **Each UI is decided on its own**: writing management pages leaves the users' pages derived, and writing users' pages leaves `/admin` derived.

## The derived pages

- **Tables.** One page per table at `/admin/tables/<table>`, keyed `table-<table>`, holding a `records` of that table and titled by its key in words, in the plural (`salesReports` is "Sales reports", `book` "Books"), with the table's description under the title. In a `website` the page reads like mail: the records on the left, the chosen one whole on the right.
- **The overview.** `/admin` opens on each table with its number of records and the newest ones, unless a page of yours is at `/admin`.
- **Working data.** A table whose records have no name to show, and that no endpoint lists by its name, is work of your flows (a sent reminder, a part of a text): it stands apart, at the end of the menu and of the overview.
- **Team endpoints.** The `auth: team` endpoints are grouped and placed by the same rules as the users' pages (`references/default-ui.md`), with a leading `admin` word dropped from each path, after a namespace word too, and `/admin` put in front: `/v1/admin/reports` and `/v1/app/admin/reports` both give `/admin/reports`, never `/admin/admin/reports`. A key the users' UI also derives becomes `admin-<key>`.
- **The menu** lists the endpoints' pages first, then a "Tables" group and, when there is any, a "Working data" one.

A users' UI never derives a page for a team endpoint, and a users' page that would start with `/admin` moves under `/app`.

## Written management pages

Write them as users' pages are written, under `ui.admin.pages`, with the same catalog, value rules and checks, plus `records`:

```yaml
ui:
  name: Reading club
  admin:
    home: queue
    menu: [queue]
    pages:
      queue:
        path: /admin/queue
        title: Queue
        data:
          reports:
            { endpoint: list-reports, with: { status: { literal: open } } }
        body:
          - table: { rows: reports.items, columns: [title] }
          - records: { table: book }
```

Here `list-reports` is a team endpoint (`auth: team`) at `/v1/admin/reports`. The users' UI of this section is still derived from the other endpoints.

What the plan holds to:

- **A management page's path starts with `/admin`**, and a users' page's never does; either mistake is `UI_PATH_INVALID` naming the page.
- **A page key is unique across both UIs**, so `acceptBreaks.pages` names one page: a key written in both `pages` and `admin.pages` is `UI_VALUE_INVALID`. A written key always wins over a derived one: a derived users' page whose key you wrote under `admin.pages` takes `<key>-2`, its links and menu items with it, so a new endpoint never breaks a written management page.
- **A management page may use `team`, `required` and `none` endpoints.** A `team` endpoint's call acts for the project, as a key's does: no `userInfo`, every person's records, paid as the project, with the member named in `teamInfo`. A `required` endpoint's call acts as the member, one more user. A `none` endpoint is public and reads no credential: its run has no user. `auth: key` is refused in both UIs. A users' page naming a team endpoint is `UI_ENDPOINT_TEAM_ONLY`.
- **Platform staff with no seat on the project reach the `records` pages, `team` endpoints, public (`none`) ones and a form's file upload.** A file they upload is the project's, so a `team` endpoint's flow can attach it to a record. So is a file any team member uploads on a form of the management pages: the form asks for the upload with `forTeam: true` (editor or above, at most 25 MB), since a team call acts for nobody and reads only the project's files. A team viewer cannot upload on a management page. A `required` endpoint a written page names, and the people picker on any form, a team endpoint's included, answer them 403 until they hold a seat on the project. A member of the organization is not limited this way.
- **`ui.admin`'s `home`, `menu` and every `go` in its pages name management pages only.**
- **A break is judged as for users' pages**: a plan that renames an input a management page passes is refused naming the page until an admin names it in `acceptBreaks.pages`; the page is then served as `{ path, broken: true }` (`references/checks.md`).

## `records`

One table's records, on a management page only (on a users' page it is `UI_COMPONENT_UNKNOWN`).

| Setting   | Value                                                                                              |
| --------- | -------------------------------------------------------------------------------------------------- |
| `table`   | required: a table key of the project (an unknown one is refused)                                   |
| `columns` | the field names to show, in that order, at least one; default: the columns the record list answers |
| `search`  | `false` hides the search box; default `true`                                                       |
| `show`    | a condition, as on every component                                                                 |

It lists every owner's records, paged and searchable. A row opens the record's page one segment under the table's records page: the first page with no `{param}` in its path that lists the table, a page other than `/admin` itself first (`/admin/tables/book/<id>`; a written page at that address wins). A row on any other page listing that table (`/admin` included) opens at that same address, never one segment under its own page. The record's page shows its fields, links and files, any file opened whoever owns it, and its changes, newest first, each with what, when and by whom, never the values a change replaced. `GET /v1/_ui/admin/records/{id}/changes` answers `{ items, paging, nextCursor, prevCursor }`, walked with `after` (older) or `before` (newer), and each change's `by` is one of: `person` (`id`, `name`), `run` (`runId`), `undo` (`runId`, and `person` when one asked), `rewind` (`person` when one asked), `unnamed` (no person and no run: a key's change, or one the platform made), or `erased` (a person whose data was removed). The controls follow the member's team role: a viewer reads, an editor creates, changes and asks for "Process again" (drawn only when the table's records are processed by a flow), an admin deletes. A control the role cannot use is not drawn, and the request is refused anyway. A hand change, here or in the operator app, names its person on the record's history: a record's create, change, process again, merge and delete, one record or in bulk, its links, its terms, a file removed from it (`part: "file"`), a vocabulary deleted or a term merged, and an undo or a rewind. Attaching or detaching a file is not listed.

## Switching, and reading it

A team member sees "Manage <project>" with their role at the foot of the users' UI menu, a link to `/admin`, and "Back to <project>" in `/admin`, a link to `/`. The row is in the side menu on a wide screen and in the menu drawer on a phone; a `top` layout, or a menu with no items but `foot` pages, keeps it as a small link in the top bar ("Manage · Editor"). Under `/admin` a "Manage" mark stands beside the project's name and the member's role beside their account, wherever the account is drawn. No one else sees any of these. With `users: off` there is no `/`: no way back is drawn (the role still shows), sign-out returns to `/admin`, and a signed-in person off the team sees a page saying the pages are for the project's team.

`GET /v1/_ui/admin` on the project host, signed in as a team member, answers `{ version, role, ui, surface }`: the member's `role`, the management UI in the form the section takes (`ui.derived` says whether it was derived) and the surface with its `tables`. It answers 401 signed out, 403 to anyone off the team (`TEAM_ONLY`), to a key (`END_USER_REQUIRED`) and to a session your app's server was handed for the person (`SESSION_SCOPED_TO_PROJECT`), and 404 when `admin` is `off`. `GET /v1/_ui`, the users' read, never names a management page, a team endpoint or a table, so a check that reads it proves nothing about `/admin`: open the host's `/admin` in a browser as a member of the organization.
