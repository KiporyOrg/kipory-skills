<!-- generated: kipory-skills references · source: the deployment's capability packs (`GET /v1/capability-packs`) · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Capability pack — Secrets

> **Source of truth for facts:** endpoint paths & request shapes → live `GET /v1/openapi.json`.
> This pack carries judgment.

## What it is

A credential vault scoped to a node — an organisation or a project. One secret is identified by three things — the node it
hangs on, a catalog **type**, and a **purpose** you choose — and that triple is unique. The purpose
is what lets one node hold several credentials of the same type: it is the vendor's own name for a
provider key, or a name you invent for a free-form value.

It is the only place a value nobody should be able to read back belongs. Project config is the
resource that looks adjacent and is not: it is typed, tunable and readable by flows in the clear.
The vault is none of those things, deliberately.

<!-- key-unreachable-ok: GET /v1/credits/events — named ONLY to say it refuses an API key, so a reader does not go looking there to confirm a BYOK saving -->

## Why a project wants one at all

A function that calls a paid vendor resolves its key in three tiers, in order:

1. the vault at the run's own node,
2. the nearest ancestor node that holds a matching credential,
3. the platform's shared key, for a service the platform holds an account with.

**The tier that answers decides who pays the vendor.** On the first two the vendor bills you
directly, and the platform does not also charge its own price for a call you have already paid for —
for a web-fetch vendor and for an AI provider alike. On the third you are spending the platform's
key at the platform's price.

⚠️ **Some services take only your own key.** They have no third tier: with none of yours stored and
switched on, the step fails `api-key-missing`. `GET /v1/secrets/resolution` marks them
`fallback: "fails-closed"`. A service's plain request call (`<service>.request`) never runs on the
platform's key either, whatever its key's `fallback` says.

A request credential (`http_credential`, below) has only the first two tiers: the platform holds
none, so with none stored and switched on a read fails `api-key-missing` and a `url.send` request
is not delivered.

⚠️ **This removes the vendor pass-through, not the whole cost of the run.** The run's
compute is charged either way — the time its steps ran, in milliseconds, summed and charged once
per run, so bringing your own key changes who the vendor invoices and does not make the run
free. A model call or a vendor fetch on your own key is recorded at 0 credits;
`GET /v1/credits/events` answers `401` to an API key, which has no user to scope a statement to.

So adding your own key is a billing decision as much as an isolation one, and it is the single
most common reason to touch this surface at all.

## Your own key at an AI provider

**A stored `api_key` whose purpose is an AI provider's id serves every AI call that goes to that
provider**: generation, extraction, embedding, transcription, image generation, re-ranking and
decisions, in a flow step, a record's embedding and a search alike. `GET /v1/secrets/resolution`
lists the purposes: `anthropic`, `openai`, `google`, `xai`, `openrouter`, `cohere`, `typesafe`, `nebius` and
the rest. The provider invoices you, and the platform charges the run's compute only: no model
price and no fee per call.

- **The key follows the provider that serves the model, not the model's creator.** A model reached
  through `openrouter` spends an `openrouter` key; an `anthropic` key does nothing for it. With no
  routing policy, a provider you hold a key for is asked first when several offer the model. A
  routing policy always wins.
- **When your account runs out of money, the call goes on with the platform's account and your
  credits.** That is the default, set per key as `whenEmpty: "kipory"`. Your own account is asked
  again a few minutes later. `PATCH /v1/secrets/{id}` `{ "whenEmpty": "stop" }` makes the call
  fail instead. Replacing the value keeps the choice. Where the platform holds no key for that
  provider, the call fails either way.
- ⛔ **Only an empty account moves a call.** A refused key, a spend limit you set at the provider,
  a rate limit and an unknown model are yours to fix: the call fails and says so, and never spends
  your credits instead. Google and xAI answer an empty account and a used-up quota in the same
  words, so there the call stops rather than guessing.
- **A `text.rerank` step whose key is refused keeps the original order** with the warning
  `RERANK_API_FAILURE`, as it does for any failure at the provider. It does not fail.
- **Work the platform pays for stays on the platform's key**: describing your project's elements,
  a staff preview.
- **A stored key the platform cannot read stops the call** (`platform-fault`). It never moves to
  the platform's account without your word.
- `whenEmpty` is for AI providers only; on another vendor's key it is a 422. It can be sent with
  the key itself, so a project that must never spend credits on a provider says so on the first save.
- **A save asks the provider about the key first, with a free request.** A refused key is a 422
  (`key-refused-by-provider`) and is not stored; on a replace the old one stays. A provider that
  does not answer never blocks a save. The answer's `check` can also say `note: "no-credit"` (the
  key is right, its account is empty) or `"restricted"` (it may not be allowed every call).
- **To learn that a key stopped serving, read `account`, not your runs.** Under the default an
  empty account fails nothing: calls go on and spend credits. `GET /v1/secrets` and
  `/v1/secrets/resolution` carry `account { state, since }` on the key while its provider's last
  word was `empty` or `refused`; it goes with the next call the key serves, with a new value, or
  when the key is switched on again. An empty account found on the save is there from the start.
  ⛔ It does not say every stop: a limit you set at the provider, a cap of the provider's own, a call
  your key may not make, and the quota answers of Google and xAI fail the call and leave no
  `account`. For those, read the failed run.
- In `/v1/secrets/resolution`, `aiProvider: true` marks the keys AI calls run on. No function
  names them in `credential`, so do not read a missing function as an unused key.

Which vendor a given function needs is part of that function's own description — confirm it against
`GET /v1/functions`, never against a pack. The provider keys that resolve this way today are stored
under a purpose matching the vendor's slug, as the function's own description names it. The external
web-fetch vendors today are Firecrawl, Apify, the YouTube Data API, Supadata, ScrapingBee and
ScrapeCreators (`scrapecreators`) — the last for every social-platform
read (`tiktok.profile`, `tiktok.posts`, `tiktok.post`, `tiktok.comments`, `tiktok.search`,
`tiktok.followers`, `tiktok.following`, `tiktok.audience`, `instagram.profile`, `instagram.posts`,
`instagram.post`, `instagram.comments`, `instagram.search`, `instagram.search-profiles`,
`reddit.posts`, `reddit.post`, `reddit.comments`, `reddit.search`, `facebook.page`,
`facebook.posts`, `facebook.ads`, `facebook.ad`, `google.ads`, `google.ad`, `linkedin.profile`,
`linkedin.company`, `linkedin.posts`, `linkedin.post`, `linkedin.ad`, `linkedin.ads`,
`threads.profile`, `threads.posts`, `threads.post`, `threads.search`, `tiktok.transcript`,
`tiktok.ads`, `instagram.transcript`, `x.profile`, `x.transcript`, `youtube.posts`,
`youtube.comments`, `youtube.search`) and for `x.posts` and `youtube.transcript` on a step that
chose it. Each is a credential of the catalog's plain bearer-key type.

**A secret is used only where the platform looks it up: a function that names its purpose, a step
that names it in `secret`, or sign-in.** A vendor with no function of its own is reached with a
request credential on `url.fetch`, `url.fetch-as-file` or `url.send` — see the request credential
below.

⚠️ **A step that can reach two vendors resolves each vendor's key separately.** An `x.posts` or
`youtube.transcript` step whose `vendor.switch` lets it move on asks another vendor when its own
fails, and is billed by the vendor that answered — so your own key for one vendor does not stop the
platform's key being spent for the next. Store a key for each vendor the step can reach, or leave
its `vendor.switch` at `never`.

**Read the function's `credential` field, not its `requiredApiKey`.** A function that resolves a
tenant key carries `credential` — the catalog `type` and the `purpose` to store it under, plus the
vendor's own name for prose. That pair is the thing this surface is addressed by, so it is the
answer to "what do I store, and under what name". `requiredApiKey` beside it is a **phrase for a
person** ("a Firecrawl API key"), not an address; deriving a purpose from it is a guess that has no
reason to keep working.

⚠️ **A function with neither `credential` nor `stepCredentials` names no key of its own.** An AI
function is one: its provider follows from the model, so it uses the key stored under that
provider's id (above). Any other function without both fields uses no key you store, at any price;
there is no error, and every other sign the row is healthy will be present. (`stepCredentials` is
the other way a function reads a key: see the request credential below.)

The `custom` type is in the same position: it stores a value under a name of your choosing, and no
function reads it. Storing an outside service's API key as a `custom` secret does not make that
service reachable from a flow — store it as an `http_credential` instead, and a webhook's signing
secret as a `signing_secret`, and a rented proxy's login as a `proxy`.

## A key for a service that has no function: `http_credential`

A function whose catalog entry carries `stepCredentials` lets a **step** name secrets of its own,
one entry per setting. Today that is `url.fetch`, `url.fetch-as-file` and `url.send` (a request
credential in `secret`), `url.fetch` again (a stored proxy in `proxy`), `url.send` again (a signing secret in `sign.storedSecret`, which signs
the body it sends), `request.verify-signature`, `text.hash`,
`value.sign-token` and `value.read-token` (a signing secret in `storedSecret`). The
purpose is yours to choose; the step writes it in the setting the entry's `configPath` names.

The stored value says where it goes in a request, so the step never does:

| Field       | Required | What it is                                                                                                    |
| ----------- | -------- | ------------------------------------------------------------------------------------------------------------- |
| `value`     | yes      | The key or token, with no line break. Encrypted, never returned.                                              |
| `placement` | yes      | `header` sends it as a request header. `query` puts it in the address.                                        |
| `name`      | yes      | The header or query-parameter name, e.g. `X-Api-Key` or `Authorization`.                                      |
| `scheme`    | no       | One word sent before a header's value with a space, e.g. `Bearer`. With `placement: "header"` only.           |
| `hosts`     | no       | Host names that may receive it, separated by commas. Up to 32 exact names: no scheme, port, path or wildcard. |

The store call, for a key sent as `Authorization: Bearer <the key>` to one host:

```
POST /v1/secrets
{ "node": "<project id>", "type": "http_credential", "purpose": "crm",
  "value": { "value": "<the key>", "placement": "header", "name": "Authorization",
             "scheme": "Bearer", "hosts": "api.crm.example" } }
```

- **Every field is a string.** `hosts` is one string of names separated by commas or spaces, not a
  list; an array is a 422.
- `value` is at least 8 characters, with no line break and no space at either end.
- `name` is up to 128 letters, digits and `-` `_` `.`. As a header it cannot be one the platform
  sets itself (`Host`, `Content-Length`, `Transfer-Encoding`, `Connection`, `User-Agent`,
  `Idempotency-Key`, `Accept-Encoding`).
- `scheme` with `placement: "query"` is a 422.
- `purpose` is up to 128 characters with no space at either end.

The step then sets `with: { secret: crm }`. The request carries `Authorization: Bearer <the key>`; with
`placement: "query"` the address gains `name=<the key>` instead.

⚠️ **Leave `hosts` empty and the secret goes to whatever address a step reads.** Anyone who can edit
a flow in a project the secret reaches can then send it to a server of their own, and read it. List
the service's hosts unless you have a reason not to.

How it behaves:

- A step addressed to a host the secret does not list fails before any request is made.
- It is sent over `https` on the default port only. On a redirect it travels only to a host the
  secret lists; a secret with no host list is sent on the first request alone, and no redirect
  carries it.
- An answer that comes back compressed fails the step: it could not be checked for the value.
- It resolves from the project's node and the organisations above it. Kipory holds none, so
  there is no platform fallback: with none stored and switched on, a read fails `api-key-missing`
  and a `url.send` request is not delivered. A flow whose step names a purpose no node holds
  carries a `STEP_SECRET_NOT_HELD` warning when it is saved.
- `GET /v1/secrets/resolution` does not list it: its purpose is whatever a step names. Check it
  on the node list (`GET /v1/secrets`).
- Replacing the secret replaces every field: enter the hosts again, or they are gone.
- The value never appears in a step's output, a warning, an error or a log line.
- `url.send` reads it when the request is delivered, after the run. A secret removed or narrowed by
  then fails that delivery, the run has already finished, and no read reports it.

**A token this run made or fetched goes in `bearer`, not in the vault.** Some services take no lasting
key: they want a token you sign (`value.sign-token`), or one an earlier `url.fetch` was given. On
`url.fetch` and `url.fetch-as-file` name it as `bearer: token`: it is sent as `Authorization: Bearer`,
over `https`, to the address the step names and on no redirect, and no answer shows it. It is a value
of the run, so the run's trace shows it: ask for one that lasts minutes. A key you keep belongs in
`secret`, and a step takes one of the two. `url.send` takes no `bearer`: its request leaves after the
run.

## Each person's own key: `requires.personKeys`

An `http_credential` is one key for everyone. When every person of the project has an account of
their own at the service, declare the key as each person's own in the project document:

```yaml kipory:request=project-document
kipory: 14
requires:
  personKeys:
    parcel-express:
      title: Parcel Express
      host: api.parcel-express.example
      header: Authorization
      scheme: Bearer
      help: https://parcel-express.example/account/keys
```

When each person's service runs at an address of their own (their shop, their own server), state
`personHost` in place of `host`: `personHost: {}` for any public https address, or
`personHost: { endsWith: .shops.example }` for one service's own. The person types their address on
Kipory's page before the key, and the key goes to that host only. The step then gives the path alone,
`with: { url: /api/parcels, secret: parcel-express }`, and Kipory puts the person's address before it.

`title` is what a person reads. `host` is the one exact host the key may be sent to, `header` the
request header it goes in, `scheme` (optional) one word before it, and `help` (optional) an https
page that says where to find the key. A step names it like any stored credential:
`with: { url: …, secret: parcel-express }` on `url.fetch`, `url.fetch-as-file` or `url.send`.

⛔ **Never ask for the key in a form of your own, and never keep it in a table or a flow input.**
Every flow, trace and reader of that table could read it. The person pastes it on Kipory's page:

1. The page calls `GET /v1/me/accounts` on the project's host with the person's session. An entry
   with `kind: "key"` is a declared key: `status` is null (none yet), `connected` or
   `needs-reconnect`, `accountLabel` its last four characters, `reason` what is wrong.
2. `POST /v1/me/accounts/{service}/connect-link` (`parcel-express` here) with `{ "returnTo": "/settings" }` answers a
   `url`, good once and for ten minutes. Send the browser there. After the save it comes back to
   `/settings?connected=parcel-express`.
3. `DELETE /v1/me/accounts/{service}` deletes the key.

How it behaves:

- A run sends the key of the person it runs for, never the project's and never another person's.
  With none stored, the step fails `account-not-connected` before any request.
- The flow states `caller: user`, or the plan answers `SERVICE_ACCOUNT_NEEDS_PERSON`. On a clock,
  start it once per person: `flow.start-per-person` with
  `people: { kind: with-key, key: parcel-express }` takes only people whose key is connected.
- An answer of 401 marks that person's key `needs-reconnect`; the next accepted call or a new key
  clears it. A 403 fails the step and marks nothing.
- A saved answer (`cache`) read with the key is reused for the same person and key only.
- Change `host` and every stored key stops, `needs-reconnect`, until its person types it
  again on the same page, which shows both addresses.
- With `personHost`, a person who types another address types the key again too. A changed `endsWith`
  stops the keys kept for an address without that ending. A path works only with such a key: without
  one the step fails and says so.
- `PERSON_KEY_NAME_TAKEN`: the name is a service people sign in to, or one the document already
  states an account for. Choose another.
- `GET /v1/secrets` never lists a person's key, and nobody but its person can replace it.

## A proxy to send a request through: `proxy`

Some sites answer by country, or refuse a server's address. A proxy you rent (Webshare is one)
sends the request from an address of its own. Store its login once:

```
POST /v1/secrets
{ "node": "<project id>", "type": "proxy", "purpose": "webshare",
  "value": { "host": "p.webshare.io", "port": "80",
             "username": "yourname-{country}-rotate", "password": "<the proxy's password>" } }
```

A `url.fetch` step then names it: `with: { url: …, proxy: webshare, proxyCountry: DE }`.

- `{country}` in the user name is where the step's country goes, in small letters (`{COUNTRY}` for
  capitals). A step that names no country leaves it out, with the dash before it. A step that names
  one for a proxy without `{country}` fails.
- Only `https` addresses go through a proxy, redirects included: the proxy then sees which host is
  read and nothing of what is said.
- The proxy is always yours, and so is its bill: Kipory has none to fall back to.
- When the proxy refuses, the step fails with its status and its own word for why. A wrong login, or
  no address in that country, fails for good; a busy proxy is tried again.
- A proxy does not change what a site allows. Read its terms, and your proxy provider's.

## A webhook's signing secret: `signing_secret`

A sender that signs its webhooks (a payment provider, a code host, a shop platform) gives you a
signing secret. Store it as a `signing_secret` and a `request.verify-signature` step checks each
call against it, by name:

```
POST /v1/secrets
{ "node": "<project id>", "type": "signing_secret", "purpose": "payments-webhook",
  "value": { "value": "<the signing secret>" } }
```

The step then sets `storedSecret: payments-webhook` instead of `secret`. It names one or the other,
never both: `secret` reads a value the flow holds (a field of a per-sender record, when each sender
has its own secret), `storedSecret` reads the vault when the step runs. A secret written into the
step itself (`{literal: …}`) is refused at save, `ARGUMENT_SECRET_FIXED`: it would sit in the
flow for every editor to read.

- `value` is the secret exactly as the sender shows it, prefix included: at least 8 characters, with
  no line break and no space at either end. `purpose` is up to 128 characters with no space at
  either end.
- It is never sent anywhere, so it has no placement and no hosts. It only checks and makes
  signatures: it is not in the step's output, a trace, a warning, an error or a log line.
- It resolves from the project's node and the organisations above it, never the platform. With none
  stored and switched on, the step fails `api-key-missing` and the endpoint answers an error, not
  401: the fault is the project's, not the caller's. A flow naming a purpose no node holds carries a
  `STEP_SECRET_NOT_HELD` warning when it is saved.
- A request credential of the same name is another secret: a `url.send` credential named
  `payments-webhook` is never read as a signing secret, and the other way round.
- `GET /v1/secrets/resolution` does not list it, as with a request credential: check it on the node
  list.
- The same secret also SIGNS what a flow sends: `url.send` with `sign: { header: "X-Signature",
storedSecret: "payments-webhook" }` puts the HMAC of the exact body it sends in that header (or
  the step's own `secret` inside `sign` for a value the run reads, such as a record's field; a secret
  written into the step is refused, `ARGUMENT_SECRET_FIXED`). It is read when the step runs and leaves only as the
  signature.
- `text.hash` with `storedSecret` gives the HMAC of any text, for a service that wants a signature in
  its own place. `value.sign-token` makes a JSON Web Token: `HS256` and `HS512` take a shared secret,
  `RS256` and `ES256` a private key. Store the key in one line, each line break written as the two
  characters `\n` (in a JSON body `\\n`).
- `value.read-token` checks and reads a JSON Web Token somebody else signed: with `signedBy: secret`
  the key is a `signing_secret` in `storedSecret` (the shared secret, or the signer's public key),
  and with `signedBy: app-store` an App Store purchase or notification is checked against Apple's own
  certificate, with no key stored. A token that does not pass answers 401 `SIGNATURE_INVALID`.

The push keys are named the same way: an `apns_key` or `fcm_service_account` is stored under the
app's bundle id or package name (an `apns_key` may add `:sandbox` or `:production`), read when a push
reaches a device of that app, and not listed by `GET /v1/secrets/resolution`. Saving one asks Apple
or Google once and answers `check { outcome, detail?, at }`: `accepted`, `refused` (stored anyway;
pushes with it will not arrive until it is replaced) or `no-answer`. A refusal never fails the save.

`GET /v1/secrets?node=` carries the verdict recorded about a switched-on push key as `check`, with
`at` the moment it was recorded:

- `refused` comes from a save or from a delivery, with the service's `detail`.
- `accepted` comes from a save, or from the delivery that cleared a refusal. A delivery that simply
  works records nothing, so a key whose save got `no-answer` carries no `check` however many pushes
  it delivers. No `check` is not a failed key.
- A verdict is recorded per project. A project's own list carries its own; for a key stored on an
  organization, add `&project=<the project's node>` to read the verdict recorded in that project.
- Replacing a key or switching it off forgets its verdicts.

In the operator UI a human does all of this on the project's Secrets page, under Push keys.

## A key whose service's address differs per account: `variables`

Some services put each account on its own address — a workspace subdomain, a region. For an
`api_key` of such a service, the create and the rotate take `variables`: the account's values (its
`workspace`, its `region`), checked against what the service declares. A required one missing, a
name the service does not declare, or a value its kind refuses (a host that could name another
host) is 422, naming each; nothing is stored. They are clear text, kept beside the key, never a
secret, and the request is built with them (`{{account.<name>}}`). A rotate replaces them with the
value.

Read what a service's key is made of before you store it: its row in `GET /v1/secrets/resolution`
carries `ownKey { taken, label, inTwoParts, variables }`. `variables` are the ones above, each with
its `title` and an `example`. `inTwoParts: true` means the value is `{ "apiKey", "keyId" }`, an ID
and a secret sent together. `taken: false` means the service connects only by signing in: a key
stored for it is never used.

## Address by node, not by project

Every sibling design resource scopes by project because every one of them belongs to a project. A
secret does not. It attaches to any node and resolves up the ancestor chain, so an
**organisation-level default with a per-project override** is the intended arrangement rather than
an edge case — which is exactly why the field is named for the node.

A project's id is its node id — the `id` its create answered — so for a project-level secret,
`node` is simply the project's id.

## What resolution actually does

- **Nearest wins.** The chain is walked from the node toward the root, and the first _active_
  record matching the type and purpose is the one used.
- **Disabled does not mean off — it means "defer upward."** A disabled record is skipped, so
  disabling a project's override hands the job to the organisation's default. If you meant "this
  project must not use this vendor at all," disabling the project's row does not achieve it, and
  the run will keep succeeding on somebody else's credential.
- **An inactive branch resolves nothing, and runs nothing live.** Effective status is the most
  restrictive over the node and every ancestor, so a suspended or archived organisation anywhere
  up the chain admits no secret at all. While it is not active, every live run — an endpoint
  call, a record's processing, a schedule or trigger run — is refused `403 WORKLOAD_SUSPENDED`
  before any step; a design-time preview is not behind that gate. (A project an admin **paused**
  refuses `403 PROJECT_PAUSED` instead, previews included, and its secrets still resolve.) `GET /v1/secrets/resolution`
  reports `branch-inactive`. Check the branch before you go looking
  for a deleted credential.
- **A secret that cannot be used is skipped, not substituted from an ancestor.** If the applicable
  record exists but cannot be decrypted, it yields nothing of yours: the lookup does not move on to
  a different node's credential and never returns a value that is merely plausible. A vendor call
  then runs on the platform's key at its price, while the resolution read still says `present`; an
  AI call fails instead. A
  Google or GitHub sign-in client in that state refuses the sign-in, and so does an Apple sign-in key
  in a browser; inside an iOS app it still signs people in, and only the later revocation of the Apple
  grant is lost.

## Ask what resolves — do not reconstruct it

`GET /v1/secrets/resolution` answers, for one node, the question the list declines to: for every
credential the platform looks up — each vendor key a function resolves and each sign-in credential
— which record a call there would use. Each key reports a `state` (`present`, `disabled`,
`not-found`, `branch-inactive`), the node holding the record that state is about, `ownStatus` for
the row stored on the node itself (`null` when the node stores none), and, for a vendor key,
`billedBy` — `vendor-to-holder` when the vendor invoices the holder and the platform charges compute
only (an AI provider's key included), `kipory` when the call runs on the platform's key
at the platform's price, `null` when nobody is billed (a sign-in credential, or a service that takes
only your own key while none resolves, since no call is made). It is the same walk
resolution performs, effective-status gate included, and nothing in it is decrypted.

Each key also says what happens when nothing of yours resolves, as `fallback`: `platform-key` — the
call runs on the platform's key and the platform bills it (most vendor keys); `fails-closed` —
nothing takes over: the platform's own credential is never substituted (a service that takes only
your own key, whose step fails; or a sign-in credential: one
project's users are never signed in through another's client). Google and GitHub sign-in is then refused,
and Apple's in a browser; inside an iOS app Apple still signs people in and loses only the later
revocation of the grant.

The list of keys here is the list of vendor and sign-in purposes actually read: one of those
stored under a purpose that appears nowhere in it is never used. A request credential
(`http_credential`), a proxy (`proxy`) and a signing secret (`signing_secret`) are not listed — a
step reads each by the name in its config.

⛔ **Do not rebuild this by listing every ancestor and taking the first active row.** That
reconstruction cannot see the effective-status gate, so it reports a suspended organisation's key
as the one in use when resolution admits nothing at all.

⚠️ **`present` is not proof the value works.** A record that fails to decrypt, or whose value is
not the shape its function expects, still yields nothing of yours at run time — the call runs on the
platform's key instead, or fails for an AI call and for a service that takes only yours — and a metadata read cannot see either. And a holder above your own reach is withheld — its node and name come back null beside a
`present` state — because whether a credential resolves for your node is yours to know and who
holds it above you is not.

## There is no read-back, and that is structural

No response on this surface carries a secret value. Creating takes a value and returns metadata;
rotating takes a value and returns metadata. Plaintext leaves the vault only on the backend
resolution path, and that path has no route — so a stolen session cannot exfiltrate a stored
credential, and neither can you.

**Keep your own copy of anything you store.** The platform cannot tell you later what it holds.

What does come back is `publicMeta`: the part of a value the catalog classifies as non-secret, an
OAuth client id being the usual example. It is returned in the clear, which is why even listing is
a tenant-scoped read rather than a public one.

## Let the catalog tell you the shape

`GET /v1/secrets/catalog` returns every supported type with its fields, and each field declares
whether it is secret. Send a value as a flat object keyed by those field keys; the type's own
parser splits it into the clear part and the encrypted part, and rejects keys it does not know.
The `api_key` type's value is `{ "apiKey": "…" }`. A value that does not fit is a 422 whose message
names every failing field key, and whose `details.issues` carries each with its `path` under
`value`. A type's `purposePlaceholder` is an example word for a form
(`firecrawl` on `api_key`, a purpose the scrape functions read), not a list of vendors that read the
vault: `GET /v1/secrets/resolution` is that list.

The catalog is built to grow — a deployment may support a type this pack has never heard of — so
read it rather than assuming a shape. A type absent from the catalog on your deployment is absent
from the vault too, however well documented it is elsewhere.

## Who may call it

Listing is a viewer-floor call on the node. Every write — create, rotate, switch on or off, delete
— requires admin on that node, which is stricter than the design-mutation floor elsewhere because
whose key pays a vendor is a billing decision.

**Read `GET /v1/grant` before the first write.** It answers what your key holds: `role` must be
`admin` or `owner`, and `node` must be the secret's node or an ancestor of it. A `403` means the
grant is below admin or does not reach that node, and the `grant` inside its `details` repeats what the key
holds. `GET /v1/nodes/{nodeId}/effective-role` does **not** answer this — it requires a `userId`
naming **another user** whose membership you are asking about, and it resolves a person's
membership rather than a key's grant.

## The calls

| To                                   | Call                                               |
| ------------------------------------ | -------------------------------------------------- |
| Learn the supported types and fields | `GET /v1/secrets/catalog`                          |
| List one node's own credentials      | `GET /v1/secrets`                                  |
| See which credential each key uses   | `GET /v1/secrets/resolution`                       |
| Store a new credential               | `POST /v1/secrets`                                 |
| Replace a value in place             | `PUT /v1/secrets/{id}`                             |
| Stop using one, keeping the record   | `PATCH /v1/secrets/{id}` with `{"enabled": false}` |
| Resume using it                      | `PATCH /v1/secrets/{id}` with `{"enabled": true}`  |
| Remove it entirely                   | `DELETE /v1/secrets/{id}` → `{id, deleted: true}`  |

⛔ **Storing a second credential with the same type and purpose on the same node is an UPSERT, not
a refusal.** It replaces the stored value in place and answers `201`, exactly as a rotation would —
and because nothing reads a value back, the value it overwrote is unrecoverable. Treat a repeat
`POST` as destructive and list the node first if you are not certain what is already there. (The
re-save leaves `status` alone, so a record someone disabled stays disabled.)

## Mistakes already made

- **Treating disable as a kill switch.** It is a fallback instruction. The only way to guarantee a
  node uses no credential for a vendor is for no ancestor to hold an active one either.
- **Expecting to read a value back** to copy it somewhere else. Nothing returns it; plan for the
  value to exist only where you first had it.
- **Putting a credential in project config** because that surface is easier to read. It is easier
  to read for everything else too.
- **Assuming project addressing** because every neighbouring resource uses it, then storing an
  organisation-wide key on one project's node where its siblings cannot reach it.

## Related

- Project provisioning (capability pack `project-provisioning` — `GET /v1/capability-packs/project-provisioning`) — finding the node id this surface is
  addressed by.
- Project config (capability pack `project-config` — `GET /v1/capability-packs/project-config`) — the tunable, readable sibling, and the line between them.
- Flows & steps (capability pack `flows-and-actions` — `GET /v1/capability-packs/flows-and-actions`) — the functions that consume a credential, and where a
  missing-key failure surfaces.
- Limits (capability pack `limits` — `GET /v1/capability-packs/limits`) — what the platform will not do for you regardless of whose key pays.
