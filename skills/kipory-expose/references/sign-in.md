# Signing end users in

<!-- field-ok: userInfo — an ambient value the platform fills, not a request field -->
<!-- key-unreachable-ok: GET /v1/me — an end user's own session calls it; listed so a product client knows the route, never for the builder's key -->
<!-- key-unreachable-ok: PATCH /v1/me — an end user's own session calls it -->
<!-- key-unreachable-ok: DELETE /v1/me — an end user's own session calls it -->
<!-- key-unreachable-ok: GET /v1/me/stats — an end user's own session calls it -->
<!-- key-unreachable-ok: GET /v1/me/profile — an end user's own session calls it -->
<!-- key-unreachable-ok: PATCH /v1/me/profile — an end user's own session calls it -->
<!-- key-unreachable-ok: GET /v1/me/identities — an end user's own session calls it -->
<!-- key-unreachable-ok: DELETE /v1/me/identities/{provider} — an end user's own session calls it -->
<!-- key-unreachable-ok: GET /v1/me/sessions — an end user's own session calls it -->
<!-- key-unreachable-ok: DELETE /v1/me/sessions/{id} — an end user's own session calls it -->

How the people who use your product get a session, what the session is afterwards, and how they end it. Every sign-in route is served on the **project's host** — `baseUrl`, read from `GET /v1/projects/{nodeId}` or from the project's entry in `GET /v1/grant` (`kipory-connect`'s `references/conventions.md` has the two-hosts rule). The routes that configure sign-in are design routes: the api host, with your key.

Five ways exist: `google`, `apple`, `microsoft`, `github` and `email`, a six-digit code sent to the person's address. Google is on until you change it, the others are off until you turn them on. There is no password, magic-link or anonymous sign-in. **One person is one account per email address**, whichever way they come in.

## Pick the row for your client

Where a path below says `google`, the id of any other way may stand.

| Client                                 | How it signs a user in                                                                                                                                                                                                      | What it holds afterwards    |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| Web app Kipory hosts (`kipory-site`)   | a link to `/v1/auth/signin/google?callbackUrl=/<path>` at its own address — "A hosted app" below                                                                                                                            | a cookie of that address    |
| Web app on the project's platform host | browser to `GET /v1/auth/signin/google` on the project host                                                                                                                                                                 | the session cookie          |
| Web app on your own proven domain      | the same, with `callbackUrl` and `state`, then `POST /v1/auth/handoff/exchange` — "Your own domain" below                                                                                                                   | `session`, sent as a Bearer |
| Native app, Apple                      | the system sheet, then `POST /v1/auth/native/apple { identityToken, authorizationCode, rawNonce, fullName? }` on the project host → `{ session, user }`                                                                     | `session`, sent as a Bearer |
| Native app, any other way              | a browser at `GET /v1/auth/signin/google?callbackUrl=kipory://auth/callback&codeChallenge=<challenge>`, then `POST /v1/auth/mobile/exchange { code, codeVerifier }` on the project host — "Native app, any other way" below | `session`, sent as a Bearer |
| A builder holding only an API key      | makes a test user and gets its session in the same answer — "Test users" below                                                                                                                                              | `session`, sent as a Bearer |

**Ask which ways to draw**: `GET /v1/auth/ways` on the project host answers `{ ways: [{ id, label, path }] }`, the ones that work in a browser there. Draw a link to each `path` with your `callbackUrl`, named "Continue with" and its `label`. `email` opens Kipory's own page for the address and the code; to ask in yours, [ways.md](ways.md).

A session, however it arrived, is one credential: the cookie in a browser, or the opaque `session` string sent as `Authorization: Bearer <session>`. A signed-in user reaches a flow as the ambient value `userInfo`; a run with no user (a key, a schedule) has none, so a flow reads it inside an `if` that tests `{has: userInfo}`, or reads it `optional`.

## Which providers a project offers: `authConfig`

```
GET /v1/projects/{nodeId}/auth-config                        VIEWER — what is stored, what is in force, and what each provider would do
PUT /v1/projects/{nodeId}/auth-config   { authConfig, version } ADMIN — replaces the whole stored document; `version` is what GET answered, else 409
```

The document goes inside `authConfig`:

```json
{
  "authConfig": {
    "providers": {
      "google": { "enabled": true },
      "email": { "enabled": true },
      "apple": { "enabled": true, "bundleId": "com.acme.app" }
    },
    "redirect": {
      "callbackUrl": "https://app.acme.com/welcome",
      "appDomain": "https://app.acme.com"
    }
  }
}
```

| Field                          | Meaning                                                                                                                                                                                                                         |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `providers.<name>.enabled`     | whether the project offers that provider. `<name>` is `google`, `apple`, `microsoft`, `github` or `email`                                                                                                                       |
| `providers.<name>.credentials` | `shared` (the platform's application — the default when absent) or `byo` (your own, stored in your vault). Google, GitHub and Apple take `byo` — [ways.md](ways.md) and "Native app, Apple" below; Microsoft and `email` do not |
| `providers.apple.bundleId`     | your iOS app's bundle id, for sign-in inside it. Apple enabled needs this or a browser sign-in that works; with neither the save is refused with a 422 on `authConfig.providers.apple.bundleId`                                 |
| `providers.apple.servicesId`   | with `byo` only: your Services ID, for Apple in a browser                                                                                                                                                                       |
| `redirect.appDomain`           | the origin your app is served from. Its origin is one sign-in may return to and one that may call the project host from a browser                                                                                               |
| `redirect.callbackUrl`         | where a sign-in lands when the request names no `callbackUrl` of its own — a full URL with its path. Null lands on the app domain's root, and without one on the platform's own landing                                         |

What to know before the write:

- **Both `providers` and `redirect` must be present**, and neither takes an unknown key. With no app of your own, send `"redirect": {}`. The example above names a domain outside the platform's, so on a deployed platform it saves only after that host is claimed ("Your own domain", below).
- **It replaces, never merges.** A provider you omit is disabled. `"authConfig": null` clears the document and goes back to the platform default: Google on, through the platform's application, no origin of yours.
- **Both `redirect` URLs must be deliverable.** On a deployed platform that means `https` and a host that is the platform's base domain or under it — the session cookie reaches nothing else — or the one host the project has claimed as its own domain (below). Anything else is refused at the save, naming the field.
- **Ask first with `validateOnly: true`.** The PUT then answers a verdict at 200 and stores nothing; its `derived.delivery` says, per origin the document names, how a session would reach it — `cookie`, `code` (the one-time handoff, to a proven domain only) or `null`, which means a person signing in would be returned there signed out.
- **Read what is in force, not what you sent.** The GET returns `stored` (your document, or null), `effective` (what sign-in uses) and `providerStatus` — one entry per provider with `signIn`: `shared-app`, `own-app` or `refused`, and for a refusal the `refusal` reason: `provider-off`, `no-bundle-id`, `no-credential` or `no-shared-app` (the platform's own application for it is not set up there). `web` says whether it works in a browser.
- **The project document says the same in `project.identity`** — `providers.google:` (the bare key turns it on; `oauthApp: own` is `byo`), `providers.apple: { bundleId }`, `providers.email:`, `appDomain`, `profile: <type key>` — and it merges where the PUT replaces: a setting the document leaves out is kept, the plan lists it as `kept`, and only `off` (`apple: off`, `appDomain: off`) clears one.
- **`malformed: true` is urgent.** A stored document the platform can no longer read falls back to the default, which switches Google sign-in on. Nothing else reports it.
- **A provider that is off has no routes.** Its paths answer 404 and are left out of that project's `GET /v1/openapi.json`, which is why the other ways' routes are missing there until the document enables them. `GET /v1/coded-routes` lists the path either way.

## A hosted app

`/v1` at the app's own address is the project's API. Signing out is `/v1/auth/signout?callbackUrl=/`.

- **`callbackUrl` is a path of the app.** Nothing is registered: no `appDomain`, state or code. A failed sign-in comes back to `/?error=<code>`.
- **The cookie is this address's alone** and its session is scoped to the project, like an own-domain one. A preview address signs in apart.

## Web app on the platform host

Send the browser to `GET /v1/auth/signin/google` on the project host. Add `callbackUrl=<a URL on your app's origin>` to choose the landing page; its origin must be one the document names (`redirect.appDomain` or the origin of `redirect.callbackUrl`). The browser comes back signed in, holding the session cookie, and every call it makes to the project host carries it. A sign-in that fails does not come back to your `callbackUrl`: a `callbackUrl` the project does not allow is answered with `?error=invalid_callback` on the project's default landing or the platform's own sign-in screen, and a failure at the provider lands on the platform's sign-in screen with `?error=<code>`.

## Your own domain

An app served from a domain outside the platform's cannot receive the cookie. It gets a one-time code instead, which its server exchanges for the session.

1. **Claim the domain.** `PUT /v1/projects/{nodeId}/app-domain { host }` (api host, ADMIN). The answer names a DNS TXT record.
2. **Prove it.** Publish the TXT record, then `POST /v1/projects/{nodeId}/app-domain/verify`. `GET /v1/projects/{nodeId}/app-domain` reads the claim and whether it is verified. A claim that is only pending lets the document name the host and delivers nothing to it.
3. **Name it in `authConfig`** as `redirect.appDomain` (and a `redirect.callbackUrl` on it if the landing is not the root).
4. **Start sign-in from the browser**: `GET /v1/auth/signin/google?callbackUrl=<a URL on your domain>&state=<random>` on the project host. `state` is 16–512 characters your app generates for this sign-in and keeps (in its own cookie, say). It is required for your own domain; without it the browser comes back with `?error=state_required`.
5. **Receive the code.** Sign-in returns to `callbackUrl` with a one-time `?code=`. The state is never echoed.
6. **Exchange it from your server, at once**: `POST /v1/auth/handoff/exchange { code, state }` on the project host → `{ session, expiresAt }`. The code is good for one exchange, for about a minute, on this project's host only, with the `state` the sign-in started with.
7. **Keep `session` server-side** (in your own HttpOnly cookie, say) and send it as a Bearer to the project host. It works there and nowhere else — not on the api host, not on another project — until `expiresAt`.

A `401 HANDOFF_CODE_INVALID` covers every bad code alike — unknown, expired, used, another project's, the wrong state. Send the person through sign-in again; never retry the exchange.

## Native app, Apple

Run the system Sign in with Apple sheet, then post what it returned: `POST /v1/auth/native/apple { identityToken, authorizationCode, rawNonce, fullName? }` on the project host. The answer is `{ session, user }`.

- Give Apple the SHA-256 of your nonce and send the **raw** nonce here; hashing this one breaks sign-in.
- Apple supplies the name only on the first authorization ever. Forward `fullName` then, or it is not recoverable.
- The project's `authConfig` must enable `apple` with the app's `bundleId`. It is not needed for Apple in a browser.
- Your own Apple signing key: [ways.md](ways.md).
- Sent with a session Bearer already present, the call links Apple to that account instead of signing in.

## Native app, any other way

For Google, Microsoft, GitHub and `email` a native app uses the web flow with a deep link. <!-- absent: POST /v1/auth/native/google -->

1. Register the `kipory` URL scheme in the app.
2. For each sign-in, generate a random `codeVerifier` (43–128 characters of `A–Z a–z 0–9 - . _ ~`) and keep it in the app. Its `codeChallenge` is the base64url SHA-256 of it, without padding.
3. Open a browser at `GET /v1/auth/signin/google?callbackUrl=kipory://auth/callback&codeChallenge=<challenge>` on the project host. That literal is the only non-http callback accepted, and a sign-in to it without `codeChallenge` ends at once with `error=code_challenge_required`. The provider asks which account to use, where it can.
4. The sign-in ends by opening the app at `kipory://auth/callback?code=<one-time code>`, or `kipory://auth/callback?error=<code>` when it failed.
5. Post `{ "code": "<code>", "codeVerifier": "<verifier>" }` to `POST /v1/auth/mobile/exchange` on the same project host, within about a minute. It answers `{ "session", "expiresAt" }`. Every bad code — unknown, expired, used, another project's, the wrong verifier — is the same 401 `HANDOFF_CODE_INVALID`: send the person through sign-in again. A body that is not `code` and a well-formed `codeVerifier` alone is a 422, and too many sign-in calls from one address answer 429.
6. Send the `session` as a Bearer to that project's host. It works there and nowhere else.

The code is useless without the verifier, so an app that intercepts the deep link gets nothing.

## Signing out, and the account routes

**Signing out and the account** — `GET /v1/auth/signout`, the `/v1/me` routes, deleting an account with a scoped session and push devices: [account.md](account.md).

## The end-user profile

A project's end users each have a profile, typed by one type the builder connects. Until one is connected there is no profile: `userInfo` carries `userId` alone. These are design routes — the api host, with your key:

| Route                                                                                      | Floor  | What it does                                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------ | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /v1/projects/{nodeId}/profile-schema`                                                 | VIEWER | the type of the project's profiles, or none                                                                                                                                                                                         |
| `PUT /v1/projects/{nodeId}/profile-schema { dataTypeId, connectedDataTypeId, version }`    | EDITOR | connects the type `dataTypeId`; send as `connectedDataTypeId` the `dataTypeId` your last GET answered, and its `version` (null, null when none), else 409 `VERSION_CONFLICT`; re-pointing to another is refused once profiles exist |
| `POST /v1/projects/{nodeId}/profile-schema/starter { key?, connectedDataTypeId, version }` | EDITOR | creates a type from the platform's starter fields under `key` (none: the first free of `UserProfile`, `UserProfile2`, …) and connects it; the same lock as the PUT, else 409 `VERSION_CONFLICT`; refused once profiles exist        |
| `DELETE /v1/projects/{nodeId}/profile-schema`                                              | ADMIN  | disconnects it and keeps the type; stored profiles are left typed by nothing                                                                                                                                                        |
| `GET /v1/users/{userId}/profile?project={nodeId}`                                          | VIEWER | one person's profile                                                                                                                                                                                                                |
| `PATCH /v1/users/{userId}/profile?project={nodeId} { data }`                               | EDITOR | edits it                                                                                                                                                                                                                            |

The person reads and edits the same profile with their session, at `/v1/me/profile` on the project host. User ids come from `GET /v1/users?project={nodeId}` (VIEWER), a picker's list: `id`, `name` and `email`, active people only. Each person's `standing` in the project (`active` or `suspended`), seat `role` (`editor` for every end user) and spend are on `GET /v1/projects/{nodeId}/members` (VIEWER), which lists the suspended too.

**When a person goes, the project is told.** Deleting an account (`DELETE /v1/me`, or the platform's operator on request) ends every seat it holds at once, then erases in the background every record the person owns, their profile and files, and the watches those records held (`kipory-channels`). Leaving the project or being removed from it ends the seat; a project-level deletion (above) also erases what the person made in the project. If they can still reach the project when that erasure runs — seated again, or through an organization — only what they made up to the moment they left goes, and anything newer stays; otherwise everything they made there goes. Either way the project is told within about a minute: the `platform` event `member.left` carries the person's `userId` and why (`left`, `removed`, `account-deleted`), and the person drops out of both lists above. Anything of yours that points at them from a shared record — a copy, a count, a mention — stays until a flow of yours cleans it up: put a trigger on that event (`kipory-operate`'s `references/packs/triggers.md`).

## Test users

To call your product as a person while you build it — two people for an isolation check, one for a flow that reads `userInfo` — make test users with your key. These are design routes, on the api host:

| Route                                    | Floor  | What it does                                                                  |
| ---------------------------------------- | ------ | ----------------------------------------------------------------------------- |
| `POST /v1/test-users { project, name? }` | ADMIN  | makes one and answers `{ user, session, expiresAt }`                          |
| `GET /v1/test-users?project={nodeId}`    | VIEWER | the project's test users, each with its live sessions, and the `limit`        |
| `POST /v1/test-users/{id}/sessions`      | ADMIN  | another session for one of them, when the last expired or for a second caller |
| `DELETE /v1/test-users/{id}`             | ADMIN  | deletes it as an account deletion                                             |

Send the `session` as `Authorization: Bearer <session>` to the **project's host**. It works there and nowhere else, for 7 days, and is refused the account-wide routes like an own-domain session. The test user's `id` is what a flow reads as `userInfo.userId`, and it owns records, calls endpoints, has a profile and may register a device like anyone.

What sets a test user apart:

- **It is not one of your people.** `GET /v1/projects/{nodeId}/members`, `GET /v1/users?project={nodeId}` and their counts leave it out. A `flow.start-per-person` over the whole project starts no run for it, and says how many test users it left out (`testUsersLeftOut`), until you turn on `testUsersInStarts` in the project's settings (`PATCH /v1/projects/{nodeId}/settings`): then every test user gets a run as everyone else does, paid by the project. Turn it off, or delete the test users, before real people use the project. A start or a push that names a test user always reaches it.
- **It costs your project, not a wallet.** It gets no member wallet and no grant; the project pays its runs, and the spend is still attributed to it.
- **It receives no mail.** Its `email` is one the platform made, on a domain that takes none; a mail step sent to it fails with `recipient-is-a-test-user` before anything is queued.
- **It belongs to this project only**, and cannot sign in any of these ways. A project holds at most `limit` of them: 20, or the project's `testUserLimit` setting, up to 100 (`PATCH /v1/projects/{nodeId}/settings { "testUserLimit": 50 }`). Past it the create answers 422 `TEST_USER_LIMIT`, whose `details.setting` names that setting.
- **Deleting one** ends its sessions at once and erases what it owned. The project is told, as for a person who deleted their account: `member.left` with `account-deleted` — so it is how you test a cleanup flow.

`runAsUserId` on an eval suite and on a flow preview takes a test user even before it owns a record (`kipory-prove`).

## What a key cannot do

A key cannot sign a real person in or call any `/v1/me` route. Every person other than a test user is a real one who signed in to the project once; a human who signs in can also hand you their `session`, sent as a Bearer to the project host.

A key calling a product endpoint has no `userInfo` at all, and what that does depends on the flow. One that needs the signed-in user is refused 403 before it runs (`access.requiresUser` says so beforehand): it, or a flow it calls, states `caller: user` or has a step that creates a record for that user, sends them a push, names them with `userInfo` in a read, or reads a `scope: caller` query of people's records. ⚠️ Everything else runs for nobody: a read of a per-user table that names no one answers the key everyone's records, and a change or a delete reaches everyone's.
