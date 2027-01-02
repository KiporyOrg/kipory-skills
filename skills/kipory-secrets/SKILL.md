---
name: kipory-secrets
description: Store the credentials a Kipory project's flows need — vendor API keys, a request credential for a service with no function of its own, a webhook's signing secret, a key each person has of their own, your own Google or GitHub OAuth client or Apple sign-in key — in the node-scoped vault, so a web-fetching function spends the project's own key and its vendor bills the project. Use when a flow needs a credential, a function reports a missing API key, or deciding who pays a vendor. A key stored under an AI provider's id (`openai`, `anthropic`…) serves every AI call to that provider, at no model price. A request credential (`http_credential`) is named in the `secret` of a `url.fetch`, `url.fetch-as-file` or `url.send` step; a signing secret (`signing_secret`) in the `storedSecret` of `request.verify-signature`. Not for choosing which source function to use (kipory-gather), not for end-user sign-in itself (kipory-expose), not for what a run cost (kipory-operate).
license: MIT
---

# Store a credential

The vault holds anything a project needs and nobody should read back. **AI calls read it too, and that is where most of the money is.** An `api_key` whose purpose is an AI provider's id (`openai`, `anthropic`, `google`, `xai`, `openrouter`, `cohere`, `typesafe`) serves every AI call to that provider — generation, embedding, transcription, images, reranking, decisions. The provider invoices you and the platform charges compute only, as for a web-fetch vendor.

## Before the first call

- Fetch the judgment: `references/packs/secrets.md`, or live at `GET /v1/capability-packs/secrets`.
- Confirm which vendor a function wants from `GET /v1/functions/{key}` — the entry names the credential type and purpose it resolves — before storing anything on that vendor's account.
- Read `GET /v1/secrets/catalog` before composing a value. It returns each supported type with its field keys and says which fields are secret; the value is a flat object of those keys — `{ "apiKey": "…" }` for `api_key` — and a deployment can support types this file has never heard of. A value that does not fit is a 422 naming every failing key, each also in `details.issues` with its `path` under `value`. A type's `purposePlaceholder` (`firecrawl` on `api_key`) is an example for a form, not a list of vendors the platform reads your key for; `GET /v1/secrets/resolution` is that list.

## How a credential is chosen

The key is looked for in three places, in order: **your node's vault**, then the **nearest ancestor node**, then the **platform's own key**. Whichever answers first is the one that gets spent. On the first two the vendor bills you directly; on the third you are spending the platform's key at the platform's price. A key of your own means the platform does not also charge its own price for the call, an AI call included. A request credential (`http_credential`) has only the first two: with none stored and switched on, a `url.fetch` or `url.fetch-as-file` step fails `api-key-missing`, and a `url.send` request is not delivered, with nothing in the run to say so.

A key of your own is also the way off the platform's account. The platform holds its own accounts at each vendor it pays for (a service that takes only your own key has none) for every project — it may hold several at one vendor, and a call moves to the next on empty credit, a refused key or a spend limit — and they can all run out: a step that fetches from that vendor then fails with `detail.phase: "platform-fault"` and "The platform's … account is out of credits … This is a platform fault, not a fault in the flow" — not charged, and not something a flow can fix (the step inside a `try`, or an `each` whose `maxFailedBranches` or `maxFailedShare` lets it go, can only carry on past it). The project is told: a trigger on `platform/vendor.unavailable` fires once when that account stops serving, and `platform/vendor.available` once when it serves again; a project that already stores its own key hears it too, with a message saying it is not affected. Storing your own `api_key` under that vendor's name as purpose moves the step onto your account from the next call, with no flow edit. From then on a refused key or an empty account is yours: the step fails `api-key-missing` or `quota-exhausted`, and is charged as any failed step; an empty account also sets the run's `failure.reason` to `OWN_KEY_OUT_OF_CREDIT`. An AI provider's key works the same way, with one difference: **when your account there runs out of money, the call goes on with the platform's account and your credits**, and your own is asked again a few minutes later. To have it fail instead, `PATCH /v1/secrets/{id}` `{ "whenEmpty": "stop" }`. A refused key, a spend limit you set there and a rate limit always fail the call, and so does an answer that does not say whether the account is empty (Google and xAI). The key follows the provider that serves the model: a model reached through `openrouter` needs an `openrouter` key.

Bringing your own key removes the platform's price for the call, **not the cost of the run**. The compute is charged either way — the time the run's steps ran, in milliseconds, summed into one charge per run attempt — so a flow with no paid call still costs its compute. A step answered from its function's cache makes no vendor call on anyone's key and still pays the compute of its lookup (`kipory-operate` has the billing detail).

A step that can reach more than one vendor resolves **each vendor's key separately**. An `x.posts` or `youtube.transcript` step moves to another vendor only as its `vendor.switch` allows (`never` by default; `when-kipory-account-fails`; `when-vendor-fails`), and a switched step is billed by the vendor that answered: with your own key for one vendor only, a switch spends Kipory's key at the next. Store a key for each vendor the step can reach, or leave `vendor.switch` at `never` (`kipory-gather`).

## A key each person has of their own

When every person of the project has an account of their own at a service (each shop its own key at a carrier), declare it in the document as `requires.personKeys.<name>` — `title`, the one `host` it may be sent to, the `header`, optionally `scheme` and a `help` link — and name it in the step's `secret` like any request credential. The person pastes the key on Kipory's own page: `POST /v1/me/accounts/{service}/connect-link` on the project's host makes the link, `GET /v1/me/accounts` says whether theirs is connected. **Never take such a key through an endpoint, a form of your own or a table**: every flow and trace could read it. The flow states `caller: user`; on a clock, `flow.start-per-person` with `people: { kind: with-key, key: <name> }`. The whole of it: `references/packs/secrets.md`, "Each person's own key". Where each person's service has an address of its own (a shop, their own server), state `personHost: {}` in place of `host`: the person types it with the key, and the step's `url` is the path alone (`/api/parcels`).

## A connection's key

A connection (`kipory-gather`'s `references/connections.md`) takes its credential in its own
`POST /v1/nodes/{nodeId}/connections` call, not through `/v1/secrets`: the key is stored in the
vault of the **node the connection is held at** — its project or its organization — under the
connection's own purpose (`connection-<slug>`), and a new one is given with
`PATCH …/connections/{slug}` `{ credential, version }`, which tests every function on it before
keeping it. A public server's connection (`{ "kind": "none" }`) keeps no key at all. None of the
three places above applies to it: its functions send the key held with the connection and only
that — never another node's entry under the same purpose, never Kipory's — so without it a step
fails, and it never falls through to the platform's account. The API bills your own account; the
step still pays its compute. Its daily tests, when turned on where it is held, run on that key too,
never on Kipory's. Deleting the connection removes the key.

## The sequence

```
GET    /v1/secrets/catalog          the supported types and their fields
GET    /v1/secrets?node=…           one node's own credentials — metadata only
GET    /v1/secrets/resolution?node=… which record each credential resolves to at that node, who holds it, who pays
POST   /v1/secrets                  store one: node + type + purpose + value → 201
PUT    /v1/secrets/{id}             rotate the value in place
PATCH  /v1/secrets/{id}             { enabled: false } stop using it — the one above takes over
                                    { enabled: true }  use it again
                                    { whenEmpty: "stop" | "kipory" } an AI provider's key: when your account is empty
DELETE /v1/secrets/{id}             remove it → { id, deleted: true }
```

A secret is identified by the node it hangs on, its **type**, and a **purpose** you choose. When a function says the key is missing, the failure names the vendor it wanted: store a credential whose purpose is that vendor's name, on the node the flow runs under or any ancestor of it, then run again. There is nothing to redeploy and no flow edit to make.

A project document never carries a value. Its export lists, under `requires.secrets`, each stored credential its steps name as `<type>/<purpose>` (`api_key/firecrawl`); a plan warns about one the vault does not hold, and the apply ignores the list. Credentials the platform supplies, and an optional vendor key of your own, are not listed. Sign-in with your own app (`project.identity.providers.google.oauthApp: own`) reads `oauth_client/google` from the vault, GitHub's `oauth_client/github`.

## What will bite you

**What will bite you** — where a secret is used, upserts, node scope, disable and suspension, ADMIN writes, push keys, and the coverage read: `references/pitfalls.md`.

## References

| File                            | What it answers                                                                        |
| ------------------------------- | -------------------------------------------------------------------------------------- |
| `references/packs/secrets.md`   | the judgment: which tier's key pays, why disable defers upward, why nothing reads back |
| `references/api/secrets.md`     | every route's fields, the catalog shape                                                |
| `references/store-purchases.md` | checking an App Store or Google Play purchase, and sending a token the flow made       |
| `references/pitfalls.md`        | what will bite you when storing a credential                                           |

## Then

`kipory-build` — the flow whose function needed the credential. `kipory-diagnose` — the run's steps and the flow's trace, to see what the function emitted once the key was in place; there is no success flag on a trace, and tracing is sampled, so absence of evidence is not evidence the call failed. `kipory-operate` for what the run then cost. `kipory-expose` when the credential is your own Google sign-in client (type `oauth_client`, purpose `google`) or your own Apple sign-in key (type `apple_signin`, purpose `apple`): its `references/sign-in.md` has the rest of that setup. `kipory-gather` for which vendor each source function spends.
