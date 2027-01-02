# Features: the parts of the product

A **feature** is a part of the product a user would name: "Orders", "Billing", "Newsletter". It has a `key` (a lowercase letter, then lowercase letters, digits or `-`, 40 characters at most; `none` and `shared` are taken), a `name`, one `line` saying what belongs in it, and an `icon`. Features are not configuration: no flow reads them, no version moves, and a document never holds them. They are how a person, and the next agent, find their way around the project.

**You make them.** Kipory never makes a feature; it may suggest a first set, which a person confirms (below). On a project with features, you keep them true: after each ship, every flow, table, vocabulary and project event type you added has a home.

## What takes a home

- **A flow, a table, a vocabulary and one of the project's own event types** each take one **home**: the feature it is there for. Name it `<kind>:<key>` as your document does; an event type is `event-type:<category>/<key>`.
- **An endpoint, a schedule and a trigger follow their flow.** Stating a home for one is refused, naming the flow to place instead (`HOME_FOLLOWS`), and the whole write stores nothing. A step follows its flow too, an evaluation suite the flow it evaluates, a relation its table: never name those in a features file.
- **The platform's own event types** (`platform/…`, listed under `no feature` by `./kipory picture`) are never placed: never name them in a write.
- **`also`**: an element may also serve other features, kept until cleared; an endpoint, a schedule and a trigger take `also` too. `GET /v1/features` answers `limits`: `features` (the most a project keeps), `relatedPerElement` and `entriesPerWrite`. Read them; do not guess.

## The first map, on a project with none

`./kipory features` answers `no features yet`. The first time you change such a project, make its first set:

1. Read what it holds: `./kipory picture --kind flow`, then `--kind table`, `--kind vocabulary`, `--kind event-type`. One kind at a time keeps a big project's answer small.
2. Group by what a user would name, never by kind of element: a few features, each holding several flows and the tables they write. Not one feature per flow, not "Tables" and "Flows".
3. Write one file that makes the features and gives every flow, table, vocabulary and project event type its home, then run `./kipory features first-map.json`. Check it first with `--dry-run`.

**A set Kipory suggested may wait there already.** `GET /v1/features/suggestion?project=<nodeId>` with an EDITOR key answers `state`. On `ready`, a person paid for it and has not confirmed it: tell them it waits on Studio's first page, and ask before you make a set of your own, because the first feature anyone makes discards it. Asked to finish it for them, send its `features` and `homes`, corrected, as your file. `DELETE /v1/features/suggestion?project=<nodeId>` discards it. Only a signed-in person asks for one (`POST /v1/features/suggestion`, an ADMIN, for credits); you do the same for free.

## A product Kipory made from a person's words

In an empty project a person may tell Studio what they need, and Kipory makes the first flows and tables. You build the same yourself, for free, so never start one: `POST /v1/making`, `POST /v1/making/answers`, `POST /v1/making/try` and `POST /v1/making/open` need a signed-in person.

- **Before you build in an empty project**, read `GET /v1/making?project=<nodeId>`. On `asking`, `questions` or `making`, a person is waiting for theirs: ask before you add anything. `DELETE /v1/making?project=<nodeId>` gives it up, which only they decide.
- **On `ready`**, `GET /v1/making/moments?project=<nodeId>` tells what each person sees: every page, email and refusal, in order. Read it before you change such a product. `POST /v1/making/moments` tells one flow the same way with steps nobody saved yet.
- **It stands closed until a person opens it**, so an endpoint of it that asks for a sign-in is no fault. `GET /v1/making/sign?project=<nodeId>` gives its address as a QR code to print.

## One file: make, set, clear

<!-- prettier-ignore -->
```json
{ "features": [
    { "key": "orders", "name": "Orders", "line": "Taking, paying for and tracking an order", "icon": "shopping-cart" },
    { "key": "gift-wrap", "name": "Gift wrap", "line": "Orders wrapped as gifts", "icon": "gift" } ],
  "homes": { "flow:place-order": "orders", "table:order": "orders", "event-type:order/placed": "orders",
             "flow:wrap-order": "gift-wrap", "flow:price-wrap": "gift-wrap", "vocabulary:wrap-style": "gift-wrap" },
  "also": { "flow:wrap-order": "orders", "endpoint:shop-home": ["orders", "gift-wrap"] },
  "clear": [ "flow:internal-probe",
             { "element": "table:wrap-note", "role": "also", "feature": "orders" } ] }
```

- `features` makes each one new to the project; one it already has, stated the same, is left as it is. Give each the `icon` closest to what it is about (`gift`, `newspaper`, `users`…): a refusal lists every name.
- `homes` sets each element's one home, replacing the one it had. `also` adds related features, one or a list.
- `clear` takes `"<kind>:<key>"` to remove a home, or `{"element", "role": "also", "feature"}` to stop naming one related feature. **A cleared home stays cleared**: Kipory's placing leaves that element out of every feature until someone gives it a home again. Clear a home only when the element belongs nowhere, and one a person chose only when they ask. A deleted element needs no `clear`.
- `"import": true` says the file copies a map made elsewhere (another project, a list the person gave you): it is recorded as an import, not as your own judgment.
- `--dry-run` says whether the write would be accepted and which homes it would keep (below).
- The write needs an EDITOR key and is all or nothing. For one or two elements, flags do the same: `./kipory features --home flow:<key>=<feature> --also endpoint:<key>=<feature>`.

## After each ship

After the apply, `./kipory ship` lists the flows, tables, vocabularies and project event types that have no feature, or, on a project with none, prints the `no features yet` line. What someone took out of every feature is not listed: leave it out (`signs.leftOut` in `./kipory picture --json`). Give each one listed a home in one `./kipory features` call. A new capability that fits no feature gets its own, made in the same file. A shared helper flow lives where it is mostly used, with `also` for the others.

**A replaced element keeps its place.** When a flow, table, vocabulary or event type is deleted and one of the same kind and key is created, the new one takes the old one's home and related features, and is left out when the old one was. Make it again soon after the delete: Kipory forgets the home of an element that stays gone. When a replaced element ends up under `no feature yet`, give it a home. A renamed table or flow is the same element and keeps its home.

## A person's choices win

Setting a home with an API key, or with `import`, never moves one a person set or looked at. The reply lists what it left where it was under `kept`, and `./kipory features` prints them. Tell the user; move one only when they ask, with a file naming the element under both `clear` and `homes`. `clear` does remove a person's home, and deleting a feature moves or releases all of its homes: ask first. A person who states a home Kipory placed marks it looked at.

The same holds for a feature itself: when its `madeBy` is `person`, or its `lookedAt` is set (`./kipory features --json`), leave its name, line and icon alone unless the person asks.

## Placing: what Kipory files by itself

When placing and descriptions are both on (`placingEnabled` and `describerEnabled`, in the project's settings) and the project has at least one feature, Kipory may file a flow, table, vocabulary or project event type nobody placed into the existing feature it fits best, marked `placed by Kipory`. It may answer that none fits, it places a limited number a day, and a batch whose answer it could not use twice is asked again only when those elements or the features change. So it may leave some unplaced, and it never makes a feature: give what you ship its home yourself. `./kipory picture --set-by ai --looked false` lists what Kipory placed and no person has looked at.

## Changing features

- **Make one alone**: `POST /v1/features` with `project`, `key`, `name`, `line` and `icon`. Left without a `key`, Kipory makes one from the name, but homes name features by key: pass your own.
- **Rename, reword, a new icon**: `POST /v1/features` with `project`, the `key`, `name` and `line` (both, every time), `icon` if it changes (left out, it stays), and the `version` from `./kipory features --json`. A stale `version` is `409 VERSION_CONFLICT` with the feature as stored in `details.current`. The `line` is what Kipory reads when it places, so say what belongs there.
- **A key cannot be renamed**: a `POST /v1/features` with another key makes a second feature. To move to a new key, make the new feature, then remove the old one with its members moved: `DELETE /v1/features/{id}?moveTo=<new feature id>` (ids from `./kipory features --json`).
- **Merge two features** the same way: delete one with `?moveTo=` the other. Its home members move; the `also` links naming it are dropped, so note the ones added by hand first (`./kipory picture` shows `(also <key> by hand)`) and state those again on the other. An `(also <key>)` without `by hand` is worked out from what the element uses: never state it.
- **Delete**: `DELETE /v1/features/{id}` needs an ADMIN key; an editor key is refused, so ask the person. A feature with members needs `?moveTo=<id>` or `?release=true` (its members are left with no home). Add `&validateOnly=true` to see whether it would be accepted, storing nothing.

## Which read

- **`./kipory features`**: the features, one line each. The cheapest read; read it before you plan. `--json` adds ids, versions and `limits`.
- **`./kipory picture`**: every element with its tags and one sentence, by feature, with what has no home under `no feature`. On a big project it is large: read `features` first, then narrow it with `--feature <key>`, `--feature none` (only what has no home) or `--kind flow`.
- **`./kipory explained`**: how each feature works, start to finish: the tables its work is most about, where that work comes from (a message, a clock, a call, another feature), what moves it from table to table, the features it hands work to, and Kipory's sentence about it once written (one written before the last change says so). Read it before changing how a feature works, not to learn where things live.

The routes are `GET /v1/features`, `POST /v1/features`, `POST /v1/features/homes` (what the command sends; `validateOnly` for `--dry-run`), `DELETE /v1/features/{id}`, `GET /v1/projects/{nodeId}/picture` and `GET /v1/projects/{nodeId}/explained`, on `references/api/projects.md`.
