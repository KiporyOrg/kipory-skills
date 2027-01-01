# Kipory's services: what each needs, and switching one off

A **service** is an outside product Kipory reaches for you: mail, a store, a scraper. Each service
has its own **service functions**, written `<service>.<verb>`, and every one of them can be used
as a step at once. Nothing has to be turned on first. What a service function needs before a run
can succeed — an account, money, a sign-in — is on its **needs card**, and a step on one your
project cannot run yet still plans, with one warning per missing need naming the fix.

## Find a service

`kipory services` lists every service you can use, one line each: what it does, the account its
functions run on, its lowest price on Kipory's account, how many functions it serves, and whether
this project can use it now. A service that serves only **shared functions** — `url.scrape`,
`x.posts`, a function several services can answer — is a line too, counted with its own key, price
and state for each. `kipory services <slug>` lists the functions that service serves, each with
what it does and the one thing missing, or `ready`; a shared one says which other services serve
it (`shared.alsoServedBy`), and its needs card is this service's.

A project whose `project.vendors` leaves a service out still sees its line, with
`here.availability: unavailable`: a step's run will not use it there. `kipory find "<what>"` searches every service at once and
answers in two parts: **Ready now** (the project can run these) and **Needs setup** (each with its
first missing need and where to fix it).

## Choose by need

Functions are grouped by **what you need done** ("Read web pages", "Send messages"), each function
under one need; answers name it by its key, in `job`. When several services could do the work,
compare them by need, not by name:

1. `kipory find "<what>"` — each match names its need, as `job`. When a service has a feature close to the
   ask that no function here does, the answer says so under **Not here** (`notHere`), with how to
   do it in Kipory instead. That is no change of verdict: use the functions it found, or the
   other way it names.
2. `kipory services --for <need>` — the services with a function for it.
3. `kipory services <slug> <need>` — its card: when to use which function and when not, what
   each leaves out, which other services do the same, and the service's features that are not
   here, each with `instead`, or `cannotWhy` when it cannot be integrated.

Read the card before you build on a service from its own documentation: what its documentation
promises may be a feature no function here does. An `instead` of null with no `cannotWhy` means
no function yet: file it with `kipory find "<what>" --report`, or call the service yourself over
a connection.

The routes behind them, all read with `project` (the project's node id) to say what the project
can do now:

- `GET /v1/services` — the directory, by name; `q` keeps the services whose name or summary holds
  the words; `nextCursor` goes in `after` for the next page. With `project`, the project's own
  connections are lines too (`kind: connection`).
- `GET /v1/services/{slug}` — one service's line, then the functions it serves by key, each with
  `needs` and `shared` (null for the service's own), and its `jobs`.
- `GET /v1/service-jobs` — every need with the services that meet it here, side by side, and Kipory's
  own functions for it that run an AI model (`models`): read it when you don't know a need's key.
- `GET /v1/services/{slug}/jobs/{job}` — one need's card. `job` and `field` on `GET /v1/services`
  keep the services that meet a need, or work in a field such as `web` or `messages`; a line's
  `profile` says what the service is for and what it gives.
- `GET /v1/services/{slug}/icon` — the service's mark, an SVG.

## Read a needs card

`needs` sits on every function a list, a search or a service's page answers:

- `account` — `none` (no account), `kipory` (works now on Kipory's account; your own key is
  optional when `ownKey` says so), `own-key` (your key at the service, stored on the Secrets page),
  `sign-in` (a sign-in to the service, by the project or by each user).
- `cost` — `onKipory`, the price per call or per items on Kipory's account (`unknown` when not set
  yet; `plusPerCall`, what one call is charged on top of a price per item, or null) — by default a step tries ONE provider and pays this; `range` only for a step that sets
  `vendor.switch` and several providers serve it in turn: `from` the cheapest single try, `to` the
  dearest providers each tried once (both null when their prices cannot be compared: one charges
  per call, another per item), up to `tries`, and `range.mostPerStep` the most such a step can
  cost — each try is charged at its own provider's price, a try that found nothing only when that
  provider bills an empty result;
  `onOwn: compute-only` when the step can run on your own account: the vendor bills that account
  for the call, and Kipory charges the step's normal cost and no vendor fee; `mostPerStep`, the most one step can cost by default, one provider tried;
  `creditLimit`, the routing order's credit limit for one step (a step stops before a try that
  would take it past the limit, so it costs at most the smaller of the limit and `mostPerStep`;
  a step's own `vendor.maxCredits` sets its own limit instead); `emptyTry: free` when the provider
  a step tries charges nothing for a try that finds nothing, and `range.freeWhenEmpty` how many of
  the range's providers do the same. The card's `says` puts all of it in words.
- `effect` — `none`, `read`, `change` (changes data at the service) or `send` (cannot be taken back).
- `proof` — whether a daily test runs it, and its success over the last 30 days.
- `here` (with `project`) — `ready`, `needs-setup` with `missing` (the first one is the one to do
  first; its `fix.text` names the route an agent calls), `switched-off`, or `unreadable` (ask again).

Every card also says itself in words, in `says`: print that, rather than building sentences.

## Switch a service off for a project

A project admin can switch a whole service, or one of its functions, off for the project. A
switched-off function leaves the project's function list and search, the directory shows its
service as switched off, a plan refuses a step on it (`FUNCTION_SWITCHED_OFF`, naming who switched
it and where to switch it back on), and a run refuses it before any outside call. It takes effect
within seconds.

- `GET /v1/nodes/{nodeId}/service-switches` — the project's own switches, and the services Kipory
  switched off (`inherited`), which no project switch can turn back on.
- `PUT /v1/nodes/{nodeId}/service-switches/{service}` — switch a service off; the body is
  `{ "reason": "…" }` or `{}`. A second `PUT` replaces the reason.
- `PUT /v1/nodes/{nodeId}/service-switches/{service}/{function}` — switch one function off.
- `DELETE /v1/nodes/{nodeId}/service-switches/{service}` and
  `DELETE /v1/nodes/{nodeId}/service-switches/{service}/{function}` — switch it back on.

A switch can only narrow: nothing is off until someone switches it off.

## Your own sign-in app for a service

A service that signs in (an OAuth sign-in rather than a key) uses Kipory's sign-in app unless the
project or its organization registers its own for that sign-in family; that family's sign-ins
then use it.

- `GET /v1/nodes/{nodeId}/sign-in-apps` — the apps held at the node, and per family the one that
  applies there.
- `PUT /v1/nodes/{nodeId}/sign-in-apps/{family}` — register or replace the node's own app for a
  family (ADMIN).
- `DELETE /v1/nodes/{nodeId}/sign-in-apps/{family}` — remove it (ADMIN). The client secret is
  write-only: no read answers it, only whether one is held.
- When the service sends events to the app's one incoming address: store the signing secret the
  provider shows with `POST /v1/nodes/{nodeId}/sign-in-apps/{family}/incoming-secret`, or, when it
  sends a one-time token to paste back, take it with
  `POST /v1/nodes/{nodeId}/sign-in-apps/{family}/verification` (`open`, `read` once, `confirm`)
  (ADMIN). Calls are heard only for the accounts signed in through that app.

## Whose account a service is used on

A service that signs in runs each call on one account: the run's own person's, the project's, the
organization's or Kipory's, as the project document's `requires.services.<slug>.account` says. The
project's and the organization's own accounts, and how many of its people's are in each status, are
read and kept here; no answer ever carries a token.

- `GET /v1/projects/{nodeId}/accounts` — the accounts the project holds itself and its
  organization's that apply, per service whose account it uses and its people's counted by status,
  and a page of people's accounts (`after`/`before`, VIEWER).
- `POST /v1/projects/{nodeId}/accounts/{service}/authorizations` — an admin signs the project's
  account in: it answers the provider's sign-in link to open (ADMIN).
- `DELETE /v1/projects/{nodeId}/accounts/{service}` — end the project's own account (ADMIN).
- `DELETE /v1/projects/{nodeId}/accounts/{service}/people/{userId}` — end one person's own account
  (ADMIN). A person connects their own on the project's host, never through a key.
- `GET /v1/nodes/{nodeId}/accounts`, `POST /v1/nodes/{nodeId}/accounts/{service}/authorizations`
  and `DELETE /v1/nodes/{nodeId}/accounts/{service}` — the same for the organization's own accounts,
  which a project under it uses when it holds none of its own.

## Which vendors a step may use, and whether one can serve it now

A switched step is billed by the vendor that answered: with your own key for one vendor only, a switch spends Kipory's key at the next. Store a key for each vendor you allow, or leave `vendor.switch` at `never`.

A step's `vendor.only` and `vendor.avoid` (lists of vendor names, as `servedBy`
gives them) narrow which vendors it may use; the project's `project.vendors`
holds the same three settings for every step: `{ switch, only, avoid }`. A step's
own `switch` wins, else the project's, else `never`. The vendors a step may use
are those both `only` lists allow (a list left out allows every vendor), less both
`avoid` lists; that set is applied before the platform's order, to every vendor and
every route. A step with no allowed vendor, or a `vendor.use` the lists leave out,
is refused at save with `VENDOR_NOT_ALLOWED`. A plan notes
`STEP_STAYS_ON_ONE_VENDOR` for a step that tries one vendor while the project
allows others: it names them, each one's price and who processes the data, and the
line that lets the step move on. The note never stops a plan.

Whether a function's vendors can serve it now, for your project, is read before a
run: `GET /v1/functions/{key}?project=` gives the needs card's `here.availability`
(`working`, `limited`, `unavailable`) and, on each `servedBy` entry, `serves`, a
`reason` when it cannot (`switched-off`, `paused`, `kipory-account-empty`,
`kipory-account-refused`, `needs-your-key`, `not-allowed-here`) and `retryAt` where
known. A plan warns `FUNCTION_UNAVAILABLE_NOW` for a function none can serve; it
still applies. A run whose step has no vendor to try — each switched off or left
out by your lists — fails `FUNCTION_UNAVAILABLE` with each vendor's reason, not
charged. A step that tried a vendor keeps that vendor's own failure, as before. A
project that ran the function in the last 7 days is told once by
`platform/function.unavailable` and once by `platform/function.available`.
