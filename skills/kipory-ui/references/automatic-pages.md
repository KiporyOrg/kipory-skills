# Settings on derived pages, and written pages beside them

Read this when a derived page needs a change: another title, a field less, a list instead of a table. A setting changes one thing and leaves the page derived, so a field added to the endpoint tomorrow still appears.

```yaml
ui:
  automatic:
    books:
      title: Library
      fields: { year: false }
      as: table
      empty: No books yet. Add the first one.
      buttons: { add-book: false }
```

| Setting   | What it does                                                                                              |
| --------- | --------------------------------------------------------------------------------------------------------- |
| `title`   | the page's title, in its header and the menu                                                              |
| `fields`  | by name: `false` leaves one out, `true` shows one the page leaves out; a field not named follows the page |
| `as`      | `table` or `list`, for the page's main rows                                                               |
| `empty`   | what those rows say while there are none                                                                  |
| `buttons` | by endpoint key, always `false`: the button and its dialog go. The endpoint still answers                 |
| `menu`    | `false` leaves the page out of the menu; links still open it                                              |

The team's pages take the same under `ui.admin.automatic`. `GET /v1/projects/{nodeId}/ui` lists every derived page under `automatic`, with its key, what can be set on it (`choices`) and what is set (`settings`). A setting for something that is gone changes nothing and refuses nothing.

## A written page among derived ones

With `automatic` stated, even as `{}`, derived pages stay beside the pages you write. A written page takes the place of the derived one with its key; any other key is a page more. Without `automatic`, the written pages are all there is.

```yaml
ui:
  automatic: {}
  pages:
    about:
      path: /about
      title: About
      access: public
      body: [{ text: We read together. }]
```

A written page with `off: true` is kept in the document and not served, and the derived one is back in its place. To switch a whole half off and keep it, state `users: off`, or `off: true` inside `admin` (`management-ui.md`).
