# A code by email, and your own sign-in application

Which ways a project offers, and the flow of a sign-in per kind of client: [sign-in.md](sign-in.md).

## A code by email

The person types their address, gets six digits, types them, and is signed in. It is free, for you and for them. `GET /v1/auth/signin/email` opens Kipory's own page for it; to ask in your own page, call two routes on the project host:

1. `POST /v1/auth/email/start { email, callbackUrl?, state?, codeChallenge? }` sends the code and answers `{ attempt, expiresAt }`. The three optional fields mean what they mean on the sign-in link. Keep `attempt` in the page.
2. `POST /v1/auth/email/verify { attempt, code }` answers `{ redirectTo }`: send the browser there. The session cookie is set, or `redirectTo` carries the one-time `?code=` of an own domain or a native app ([sign-in.md](sign-in.md)).

- **A code works once, for 10 minutes and five tries.** A wrong, used or expired one is the same 401 `SIGN_IN_CODE_INVALID`: let the person try again, and offer a new code.
- **The answer to `start` never says whether the address has an account.** Don't promise that it does.
- One address gets 5 codes an hour and 10 a day; past a limit the answer is 429 with when to try again. A 503 means the code was not sent.
- On an invite-only project an address nobody invited gets 403 `PROJECT_ACCESS_UNAVAILABLE`, after the right code.
- A hosted app (`kipory-site`) links to `/v1/auth/signin/email` and does not call the two routes: they answer on the project's platform host.

## Your own OAuth application

By default people sign in through the platform's application, and see its name on the way. Google and GitHub take your own:

1. Create an OAuth client in Google's console, or an OAuth App in GitHub's developer settings, and add `<api base URL>/v1/auth/callback/google` (or `…/github`) as its redirect URI — the callback is served on the api host, not the project's.
2. Store the client with `POST /v1/secrets`: type `oauth_client`, purpose `google` or `github`, on the project's node or an ancestor (`kipory-secrets`; `GET /v1/secrets/catalog` gives the value's fields).
3. Set `"credentials": "byo"` on that provider in `authConfig`.

With `byo` and no usable secret, its sign-in is refused — `providerStatus` reads `refused` with `no-credential` — and is never served by the platform's application instead. Read `providerStatus` before saving: its `credential.state` says whether a client already resolves for the project, on its own node or above it.

**Apple in a browser with your own application** needs a Services ID at Apple with `<api base URL>/v1/auth/callback/apple` as its return URL, its `apple_signin` secret, and `servicesId` beside `"credentials": "byo"`. Microsoft has no `byo`: whoever runs a Microsoft directory can write any address in it, so the platform's application asks Microsoft to vouch for each one.

**Apple inside your iOS app with your own signing key** is `"credentials": "byo"` on `apple`, with a secret of type `apple_signin`, purpose `apple`, on the project's node or an ancestor (`kipory-secrets`; `GET /v1/secrets/catalog` gives the value's fields). Inside an app, unlike in a browser, Apple `byo` with no usable secret still signs people in — the identity token is checked against `bundleId` alone — but the platform then cannot capture the Apple grant, so it cannot revoke it later.
