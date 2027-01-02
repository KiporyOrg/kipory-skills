<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Services

Kipory's catalog services and a project's own connections, one line each: what the service does, the account its functions run on, its lowest price on Kipory's account and whether the project can use it now; one service's functions with what each needs. A project can switch a service, or one of its functions, off: it leaves the function list and search, a plan refuses a step on it, and a run refuses it before any outside call. A project or an organization can register its own sign-in app for a service's sign-in family, which that family's sign-ins then use instead of Kipory's (445). The accounts a project or an organization holds on a service that signs in are read here too, with their status and which account each is, and a person's own accounts counted by status; an admin signs the project's or the organization's account in (a person connects their own on the project's host) or ends one. No token is ever answered. ADMIN switches, registers and signs in, VIEWER reads.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/nodes/{nodeId}/accounts`](#get-v1-nodes-nodeid-accounts) |  |
| `DELETE` | [`/v1/nodes/{nodeId}/accounts/{service}`](#delete-v1-nodes-nodeid-accounts-service) |  |
| `POST` | [`/v1/nodes/{nodeId}/accounts/{service}/authorizations`](#post-v1-nodes-nodeid-accounts-service-authorizations) |  |
| `GET` | [`/v1/nodes/{nodeId}/service-switches`](#get-v1-nodes-nodeid-service-switches) |  |
| `PUT` | [`/v1/nodes/{nodeId}/service-switches/{service}`](#put-v1-nodes-nodeid-service-switches-service) |  |
| `DELETE` | [`/v1/nodes/{nodeId}/service-switches/{service}`](#delete-v1-nodes-nodeid-service-switches-service) |  |
| `PUT` | [`/v1/nodes/{nodeId}/service-switches/{service}/{function}`](#put-v1-nodes-nodeid-service-switches-service-function) |  |
| `DELETE` | [`/v1/nodes/{nodeId}/service-switches/{service}/{function}`](#delete-v1-nodes-nodeid-service-switches-service-function) |  |
| `GET` | [`/v1/nodes/{nodeId}/sign-in-apps`](#get-v1-nodes-nodeid-sign-in-apps) |  |
| `PUT` | [`/v1/nodes/{nodeId}/sign-in-apps/{family}`](#put-v1-nodes-nodeid-sign-in-apps-family) |  |
| `DELETE` | [`/v1/nodes/{nodeId}/sign-in-apps/{family}`](#delete-v1-nodes-nodeid-sign-in-apps-family) |  |
| `POST` | [`/v1/nodes/{nodeId}/sign-in-apps/{family}/incoming-secret`](#post-v1-nodes-nodeid-sign-in-apps-family-incoming-secret) |  |
| `POST` | [`/v1/nodes/{nodeId}/sign-in-apps/{family}/verification`](#post-v1-nodes-nodeid-sign-in-apps-family-verification) |  |
| `GET` | [`/v1/projects/{nodeId}/accounts`](#get-v1-projects-nodeid-accounts) |  |
| `DELETE` | [`/v1/projects/{nodeId}/accounts/{service}`](#delete-v1-projects-nodeid-accounts-service) |  |
| `POST` | [`/v1/projects/{nodeId}/accounts/{service}/authorizations`](#post-v1-projects-nodeid-accounts-service-authorizations) |  |
| `DELETE` | [`/v1/projects/{nodeId}/accounts/{service}/people/{userId}`](#delete-v1-projects-nodeid-accounts-service-people-userid) |  |
| `GET` | [`/v1/service-jobs`](#get-v1-service-jobs) |  |
| `GET` | [`/v1/services`](#get-v1-services) |  |
| `GET` | [`/v1/services/{slug}`](#get-v1-services-slug) |  |
| `GET` | [`/v1/services/{slug}/icon`](#get-v1-services-slug-icon) |  |
| `GET` | [`/v1/services/{slug}/jobs/{job}`](#get-v1-services-slug-jobs-job) |  |

### `GET /v1/nodes/{nodeId}/accounts`

The accounts the organization holds itself on outside services, each with its status and which account it is. A project under it that uses the service at project level, and holds no account of its own, uses this one. No token is ever answered. VIEWER at the organization.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The organization's node id. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `held` | `object[]` | yes | The project's own accounts, one per family it uses at project level, and the organization's that apply. |
| `services` | `object[]` | yes | Every service the project uses, with whose account it uses. |
| `people` | `object[]` | yes | A page of people's accounts. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |
| `paging` | `object` | yes | Where this page of people's accounts sits among every one the project holds. |

Each item of `held`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `service` | `string` | yes | The service's slug (`parcel-mail`), a connection's, or the name of a key each person has of their own. |
| `family` | `string` | yes | The sign-in family. |
| `level` | `"project" \| "organization"` | yes | Who holds it: the project, or its organization. |
| `status` | `"connected" \| "needs-reconnect" \| "needs-more-access" \| "sign-in-unreachable" \| "revoked"` | yes | Where an account stands: `connected`; `needs-reconnect` (the provider refused the saved sign-in, or a campaign asked for a new one: sign in again); `needs-more-access` (a step needs permissions the sign-in did not give: sign in again to allow them); `sign-in-unreachable` (the sign-in server did not answer; Kipory keeps trying); `revoked` (staff revoked it: sign in again). |
| `accountLabel` | `string \| null` | yes | Which account it is, as the provider names it (`studio@parcel.example`); null when the provider named none. |
| `reason` | `string \| null` | yes | Why the account is not `connected`, in one sentence; null when it is. |
| `since` | `string` | yes | When the account took this status. |
| `providerEvents` | `boolean` | yes | Whether a disconnect has something to tell the provider for this account: event subscriptions made with it, or an app installation the service removes. A disconnect tells the provider to stop sending them unless asked not to (`stopProviderEvents=false`). |

Each item of `services`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `service` | `string` | yes | The service's slug (`parcel-mail`), a connection's, or the name of a key each person has of their own. |
| `family` | `string` | yes | The sign-in family the service signs in by (`parcel`): the key of its sign-in apps (`GET /v1/nodes/{nodeId}/sign-in-apps`). |
| `mode` | `"user" \| "project"` | yes | Whose account a project's steps use on a service: `user` (the person the run acts for; never falls back to the project's) or `project` (the project's, then the organization's). |
| `people` | `object` | yes | How many people's accounts are in each status. |

Each item of `people`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `userId` | `string` | yes | The person whose own account it is. |
| `service` | `string` | yes | The service's slug (`parcel-mail`), a connection's, or the name of a key each person has of their own. |
| `status` | `"connected" \| "needs-reconnect" \| "needs-more-access" \| "sign-in-unreachable" \| "revoked"` | yes | Where an account stands: `connected`; `needs-reconnect` (the provider refused the saved sign-in, or a campaign asked for a new one: sign in again); `needs-more-access` (a step needs permissions the sign-in did not give: sign in again to allow them); `sign-in-unreachable` (the sign-in server did not answer; Kipory keeps trying); `revoked` (staff revoked it: sign in again). |
| `accountLabel` | `string \| null` | yes | Which account it is, as the provider names it; null when the provider named none. |
| `since` | `string` | yes | When the account took this status. |
| `providerEvents` | `boolean` | yes | Whether a disconnect has something to tell the provider for this account: event subscriptions made with it, or an app installation the service removes. A disconnect tells the provider to stop sending them unless asked not to (`stopProviderEvents=false`). |

### `DELETE /v1/nodes/{nodeId}/accounts/{service}`

End the organization's own account on a service: it stops being used at once; in the background the service is asked to stop sending events about it and its sign-in is revoked at the provider (`stopProviderEvents=false`: revoked at once, the service's subscriptions left). ADMIN at the organization. 404 when it holds none.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The organization's node id. |
| `service` | `string` | yes | The service's slug (`parcel-mail`), a connection's, or the name of a key each person has of their own. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `stopProviderEvents` | `"true" \| "false"` | no | Default `true`: the account stops being used at once and is gone from every read; in the background Kipory asks the service to stop sending events about it, then revokes its sign-in at the provider, with retries, and deletes it. `false`: the sign-in is revoked and deleted at once, and the service's subscriptions are left as they are. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The service whose account ended. |
| `deleted` | `true` | yes | Its sign-in is gone and is being revoked at the provider. |

### `POST /v1/nodes/{nodeId}/accounts/{service}/authorizations`

Sign the organization's own account on a service in: answers the provider's sign-in address to open. A person only (an API key is 403 `sign-in-needs-a-person`); ADMIN at the organization. 409 `account-level-not-offered` when the service offers no organization account; 409 `sign-in-switched-off`; 422 `needs-own-app`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The organization's node id. |
| `service` | `string` | yes | The service's slug (`parcel-mail`), a connection's, or the name of a key each person has of their own. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `before` | `object` | no | Values the sign-in asks before it opens (a shop's subdomain), by variable name. |

**Response `201`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `signIn` | `object` | yes | Where the admin signs in. |

### `GET /v1/nodes/{nodeId}/service-switches`

The services and service functions this project switched off, and Kipory's own services staff switched off above it. Requires **VIEWER** on the project's node. A switched-off function is left out of the function list and search, refused by a plan (`FUNCTION_SWITCHED_OFF`) and refused at run before any outside call.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's node. ⚠️ A node id, not a project id. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `switches` | `object[]` | yes | The project's own switches, by service then function. |
| `inherited` | `object[]` | yes | Services switched off above the project: Kipory's own that staff switched off, which no project switch can turn on. |

Each item of `switches`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `service` | `string` | yes | The slug of one of Kipory's services. |
| `function` | `string \| null` | yes | The one function switched off; null: the whole service. |
| `reason` | `string \| null` | yes | Why it was switched off; null when nobody said. |
| `nodeId` | `string` | yes | The project's node the switch is held at. |
| `by` | `string` | yes | Who switched it off. |
| `since` | `string` | yes | When it was switched off. |

Each item of `inherited`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `service` | `string` | yes | The slug of one of Kipory's services. |
| `at` | `"kipory"` | yes | Who switched it off: `kipory` (staff). |

### `PUT /v1/nodes/{nodeId}/service-switches/{service}`

Switch a whole service off for this project: every one of its functions is left out of lists and search, refused by a new or changed step of a plan and refused at run. A service that is another way to pay for this one (`ways` on the service) goes off with it. Answers `consequences`: the flows that will fail (by name), and the tables, endpoints, tools, schedules, triggers and event sources they stop, and the accounts held. `validateOnly: true` answers them and switches nothing off (`switch: null`). Idempotent: a second PUT answers the same switch with its `reason` replaced. Requires **ADMIN**. 404 `SERVICE_NOT_FOUND` for a service not in the project's catalog. Back on is `DELETE`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's node. ⚠️ A node id, not a project id. |
| `service` | `string` | yes | The slug of one of Kipory's services. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `reason` | `string` | no | Why it is switched off, at most 200 characters; shown beside the switch. A second PUT replaces it. |
| `validateOnly` | `boolean` | no | `true`: switch nothing off; answer what switching it off would stop (`consequences`), with `switch: null`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `switch` | `object \| null` | yes | The switch held now; null on `validateOnly`. |
| `consequences` | `object` | yes | What switching it off stops, by name. |

### `DELETE /v1/nodes/{nodeId}/service-switches/{service}`

Switch a whole service back on for this project (its functions switched off one by one stay off), answering `{id: <service>, deleted: true}`. Requires **ADMIN**. 404 when the project holds no such switch.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's node. ⚠️ A node id, not a project id. |
| `service` | `string` | yes | The slug of one of Kipory's services. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | What was switched back on: the service's slug, or the function's key. |
| `deleted` | `true` | yes | The switch is gone. |
| `resumed` | `object` | yes | What resumed by itself; a row another switch still stops stays paused. |

### `PUT /v1/nodes/{nodeId}/service-switches/{service}/{function}`

Switch one of a service's functions off for this project, as the whole-service `PUT` does for all of them, answering what it stops (`consequences`); `validateOnly: true` answers them and switches nothing off. Requires **ADMIN**. 404 `FUNCTION_NOT_FOUND` when the function is not the service's own.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's node. ⚠️ A node id, not a project id. |
| `service` | `string` | yes | The slug of one of Kipory's services. |
| `function` | `string` | yes | One of the service's functions, `<service>.<verb>`. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `reason` | `string` | no | Why it is switched off, at most 200 characters; shown beside the switch. A second PUT replaces it. |
| `validateOnly` | `boolean` | no | `true`: switch nothing off; answer what switching it off would stop (`consequences`), with `switch: null`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `switch` | `object \| null` | yes | The switch held now; null on `validateOnly`. |
| `consequences` | `object` | yes | What switching it off stops, by name. |

### `DELETE /v1/nodes/{nodeId}/service-switches/{service}/{function}`

Switch one function back on for this project, answering `{id: <function>, deleted: true}`. Requires **ADMIN**. 404 when the project holds no such switch.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's node. ⚠️ A node id, not a project id. |
| `service` | `string` | yes | The slug of one of Kipory's services. |
| `function` | `string` | yes | One of the service's functions, `<service>.<verb>`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | What was switched back on: the service's slug, or the function's key. |
| `deleted` | `true` | yes | The switch is gone. |
| `resumed` | `object` | yes | What resumed by itself; a row another switch still stops stays paused. |

### `GET /v1/nodes/{nodeId}/sign-in-apps`

The sign-in apps registered at this organization or project, and for every sign-in family the own app that applies here — this node's, else the nearest above it; null means sign-ins here use Kipory's app where the family offers one. Each family carries the callback address to register as the app's redirect URI at the provider. A client secret is never shown, only `hasSecret`. To register an app, `PUT /v1/nodes/{nodeId}/sign-in-apps/{family}`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The organization or project whose sign-in apps these are. A project's id is its node id. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `apps` | `object[]` | yes | The apps registered at this node. |
| `families` | `object[]` | yes | Every family, with the app that applies at this node. |

Each item of `apps`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `family` | `string` | yes | The sign-in family's slug, lower-kebab, at most 40: what a service names in `signIn.family`, and the last segment of its callback address `/v1/oauth/callback/<family>`. |
| `holder` | `string` | yes | The node holding the app: the system root (Kipory's), an organization or a project. |
| `clientId` | `string` | yes | The app's client id at the provider (public). |
| `hasSecret` | `boolean` | yes | Whether a client secret is stored (it is never shown). |
| `name` | `string \| null` | yes | The public name customers install it by; null for an app nobody installs. |
| `status` | `"active" \| "disabled"` | yes | `disabled`: no sign-in uses it. |

Each item of `families`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `family` | `string` | yes | The sign-in family's slug, lower-kebab, at most 40: what a service names in `signIn.family`, and the last segment of its callback address `/v1/oauth/callback/<family>`. |
| `name` | `string` | yes | The family's name as its sign-in page shows it (`Google`). |
| `installs` | `boolean` | yes | Customers install the family's app: registering one needs `installed` and a client secret. |
| `applies` | `object \| null` | yes | The nearest own app that applies here (this node's, then its organization's); null: Kipory's, where it offers one. |
| `callbackUrl` | `string` | yes | The address to register as the app's redirect URI at the provider (`https://<api host>/v1/oauth/callback/<family>`). |

### `PUT /v1/nodes/{nodeId}/sign-in-apps/{family}`

Register or replace this organization's or project's own app for a sign-in family: its client id and, for a confidential client, its client secret, which is stored in the vault and never shown again (send none for a public client; a secret stored before is then removed). For a family whose customers install its app, also `installed`: its public name and its private key, write-only too. Sign-ins of accounts held here, and below an organization, use it before Kipory's app; a project's app wins over its organization's. Register the family's callback address (`GET /v1/nodes/{nodeId}/sign-in-apps`) at the provider. ADMIN at the node.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The organization or project whose sign-in apps these are. A project's id is its node id. |
| `family` | `string` | yes | The sign-in family's slug, lower-kebab, at most 40: what a service names in `signIn.family`, and the last segment of its callback address `/v1/oauth/callback/<family>`. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `clientId` | `string` | yes | The app's client id at the provider (public). |
| `clientSecret` | `string` | no | The app's client secret at the provider. Write-only: it is stored in the vault and never shown again. Absent for a public client. |
| `installed` | `object` | no | For a family whose customers install its app, and only for one: what installs it and mints its tokens. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `family` | `string` | yes | The sign-in family's slug, lower-kebab, at most 40: what a service names in `signIn.family`, and the last segment of its callback address `/v1/oauth/callback/<family>`. |
| `holder` | `string` | yes | The node holding the app: the system root (Kipory's), an organization or a project. |
| `clientId` | `string` | yes | The app's client id at the provider (public). |
| `hasSecret` | `boolean` | yes | Whether a client secret is stored (it is never shown). |
| `name` | `string \| null` | yes | The public name customers install it by; null for an app nobody installs. |
| `status` | `"active" \| "disabled"` | yes | `disabled`: no sign-in uses it. |

### `DELETE /v1/nodes/{nodeId}/sign-in-apps/{family}`

Remove this organization's or project's own app for a sign-in family, and its stored secret. Every account signed in with it moves to `needs-reconnect` with "your own app was removed" — its next sign-in uses the next app that applies. ADMIN at the node.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The organization or project whose sign-in apps these are. A project's id is its node id. |
| `family` | `string` | yes | The sign-in family's slug, lower-kebab, at most 40: what a service names in `signIn.family`, and the last segment of its callback address `/v1/oauth/callback/<family>`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The family whose app at this node was removed. |
| `deleted` | `true` | yes | Always `true`: the route answers 200 only on success. |
| `reconnect` | `integer` | yes | How many accounts signed in with the removed app now need a new sign-in. |

### `POST /v1/nodes/{nodeId}/sign-in-apps/{family}/incoming-secret`

Store the signing secret the provider shows for this organization's or project's own app: its incoming address is minted on first use and kept, and the answer gives the URL to paste into the provider. Calls signed with the secret are heard for the accounts signed in through this app, and no others. Write-only — no read shows it; setting it again replaces it, and the one it replaces keeps verifying for 24 hours. A provider that sends a token to be pasted back instead: `POST /v1/nodes/{nodeId}/sign-in-apps/{family}/verification`. Register the app itself: `PUT /v1/nodes/{nodeId}/sign-in-apps/{family}`. ADMIN at the node.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The organization or project whose sign-in apps these are. A project's id is its node id. |
| `family` | `string` | yes | The sign-in family's slug, lower-kebab, at most 40: what a service names in `signIn.family`, and the last segment of its callback address `/v1/oauth/callback/<family>`. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `secret` | `string` | yes | The signing secret the service shows for the app. Stored write-only: no read shows it. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `address` | `string` | yes | The app's incoming address: 32 characters of lowercase base32. |
| `url` | `string` | yes | The whole URL to give the service: `<api>/hooks/<address>`. |
| `rotated` | `boolean` | yes | Whether this replaced a secret the app already had. |
| `previousValidUntil` | `string \| null` | yes | Until when the replaced secret still verifies (24 hours); null when none was replaced. |

### `POST /v1/nodes/{nodeId}/sign-in-apps/{family}/verification`

Take the one-time token the provider sends your own app's incoming address for a person to paste back in its console. `open` mints the address on first use and takes a token for an hour; `read` shows the one that arrived, once; `confirm`, after the provider accepted it, makes it the app's signing secret. Until then it verifies no call. A provider that shows its signing secret instead: `POST /v1/nodes/{nodeId}/sign-in-apps/{family}/incoming-secret`. 409 when none is open, read or left to confirm. ADMIN at the node.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The organization or project whose sign-in apps these are. A project's id is its node id. |
| `family` | `string` | yes | The sign-in family's slug, lower-kebab, at most 40: what a service names in `signIn.family`, and the last segment of its callback address `/v1/oauth/callback/<family>`. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `step` | `"open" \| "read" \| "confirm"` | yes | `open`: take a token on the address for an hour (what it held is dropped). `read`: show the token that arrived, once; paste it in the provider's console. `confirm`: the provider accepted it, so it is now the address's signing secret. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `state` | `"waiting" \| "read" \| "confirmed"` | yes | `waiting`: none has arrived. `read`: `value` holds it, shown this once. `confirmed`: calls signed with it are heard. |
| `value` | `string \| null` | yes | What the provider sent, only in the one `read` that shows it: paste it in the provider's console. |
| `url` | `string` | yes | The address to register at the provider, as a whole URL. |
| `openUntil` | `string \| null` | yes | Until when one is taken, shown and confirmed; null once confirmed. |

### `GET /v1/projects/{nodeId}/accounts`

The accounts the project's steps use on outside services: the ones the project holds itself (one per sign-in it uses at project level) and its organization's that apply, each with its status and which account it is; per service, whose account it uses and how many people's own accounts are in each status; and a page of people's accounts. No token is ever answered. Sign the project's account in with `POST …/accounts/{service}/authorizations`; a person connects their own on the project's host.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |
| `limit` | `integer` | no | How many people's accounts per page (1–200, default 50). |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `held` | `object[]` | yes | The project's own accounts, one per family it uses at project level, and the organization's that apply. |
| `services` | `object[]` | yes | Every service the project uses, with whose account it uses. |
| `people` | `object[]` | yes | A page of people's accounts. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |
| `paging` | `object` | yes | Where this page of people's accounts sits among every one the project holds. |

Each item of `held`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `service` | `string` | yes | The service's slug (`parcel-mail`), a connection's, or the name of a key each person has of their own. |
| `family` | `string` | yes | The sign-in family. |
| `level` | `"project" \| "organization"` | yes | Who holds it: the project, or its organization. |
| `status` | `"connected" \| "needs-reconnect" \| "needs-more-access" \| "sign-in-unreachable" \| "revoked"` | yes | Where an account stands: `connected`; `needs-reconnect` (the provider refused the saved sign-in, or a campaign asked for a new one: sign in again); `needs-more-access` (a step needs permissions the sign-in did not give: sign in again to allow them); `sign-in-unreachable` (the sign-in server did not answer; Kipory keeps trying); `revoked` (staff revoked it: sign in again). |
| `accountLabel` | `string \| null` | yes | Which account it is, as the provider names it (`studio@parcel.example`); null when the provider named none. |
| `reason` | `string \| null` | yes | Why the account is not `connected`, in one sentence; null when it is. |
| `since` | `string` | yes | When the account took this status. |
| `providerEvents` | `boolean` | yes | Whether a disconnect has something to tell the provider for this account: event subscriptions made with it, or an app installation the service removes. A disconnect tells the provider to stop sending them unless asked not to (`stopProviderEvents=false`). |

Each item of `services`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `service` | `string` | yes | The service's slug (`parcel-mail`), a connection's, or the name of a key each person has of their own. |
| `family` | `string` | yes | The sign-in family the service signs in by (`parcel`): the key of its sign-in apps (`GET /v1/nodes/{nodeId}/sign-in-apps`). |
| `mode` | `"user" \| "project"` | yes | Whose account a project's steps use on a service: `user` (the person the run acts for; never falls back to the project's) or `project` (the project's, then the organization's). |
| `people` | `object` | yes | How many people's accounts are in each status. |

Each item of `people`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `userId` | `string` | yes | The person whose own account it is. |
| `service` | `string` | yes | The service's slug (`parcel-mail`), a connection's, or the name of a key each person has of their own. |
| `status` | `"connected" \| "needs-reconnect" \| "needs-more-access" \| "sign-in-unreachable" \| "revoked"` | yes | Where an account stands: `connected`; `needs-reconnect` (the provider refused the saved sign-in, or a campaign asked for a new one: sign in again); `needs-more-access` (a step needs permissions the sign-in did not give: sign in again to allow them); `sign-in-unreachable` (the sign-in server did not answer; Kipory keeps trying); `revoked` (staff revoked it: sign in again). |
| `accountLabel` | `string \| null` | yes | Which account it is, as the provider names it; null when the provider named none. |
| `since` | `string` | yes | When the account took this status. |
| `providerEvents` | `boolean` | yes | Whether a disconnect has something to tell the provider for this account: event subscriptions made with it, or an app installation the service removes. A disconnect tells the provider to stop sending them unless asked not to (`stopProviderEvents=false`). |

### `DELETE /v1/projects/{nodeId}/accounts/{service}`

End the project's own account on a service: it stops being used at once; in the background the service is asked to stop sending events about it and its sign-in is revoked at the provider (`stopProviderEvents=false`: revoked at once, the service's subscriptions left). Steps that use it then fail `account-not-connected` (or use the organization's account, when it holds one). ADMIN on the project. 404 when the project holds none.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |
| `service` | `string` | yes | The service's slug (`parcel-mail`), a connection's, or the name of a key each person has of their own. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `stopProviderEvents` | `"true" \| "false"` | no | Default `true`: the account stops being used at once and is gone from every read; in the background Kipory asks the service to stop sending events about it, then revokes its sign-in at the provider, with retries, and deletes it. `false`: the sign-in is revoked and deleted at once, and the service's subscriptions are left as they are. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The service whose account ended. |
| `deleted` | `true` | yes | Its sign-in is gone and is being revoked at the provider. |

### `POST /v1/projects/{nodeId}/accounts/{service}/authorizations`

Sign the project's own account on a service in: answers the provider's sign-in address to open. Kipory asks only the permissions the project's steps use. Afterwards the browser comes back to the project's page with `?signed-in=1` or `?error=<code>`. A person only (an API key is 403 `sign-in-needs-a-person`); ADMIN on the project. 409 `account-level-not-offered` when the project uses the service with each person's own account (each connects their own) or the service offers no project account; 409 `sign-in-switched-off`; 422 `needs-own-app` when no app may ask what the steps need.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |
| `service` | `string` | yes | The service's slug (`parcel-mail`), a connection's, or the name of a key each person has of their own. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `before` | `object` | no | Values the sign-in asks before it opens (a shop's subdomain), by variable name. |

**Response `201`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `signIn` | `object` | yes | Where the admin signs in. |

### `DELETE /v1/projects/{nodeId}/accounts/{service}/people/{userId}`

End one person's own account on a service in this project (FR-033): it stops being used at once; in the background the service is asked to stop sending events about it and the sign-in is revoked at the provider (`stopProviderEvents=false`: at once, subscriptions left); they can connect again. ADMIN on the project. 404 when they have none.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |
| `service` | `string` | yes | The service's slug (`parcel-mail`), a connection's, or the name of a key each person has of their own. |
| `userId` | `string` | yes | The person whose account ends. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `stopProviderEvents` | `"true" \| "false"` | no | Default `true`: the account stops being used at once and is gone from every read; in the background Kipory asks the service to stop sending events about it, then revokes its sign-in at the provider, with retries, and deletes it. `false`: the sign-in is revoked and deleted at once, and the service's subscriptions are left as they are. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The service whose account ended. |
| `deleted` | `true` | yes | Its sign-in is gone and is being revoked at the provider. |
| `userId` | `string` | yes | The person whose own account ended. |

### `GET /v1/service-jobs`

What outside services do here, by job: each job with the services that have a function for it, the functions, their account and lowest price on Kipory's account, how many of the service's features for the job are not here, and, with `?project=` (VIEWER on it), whether the project can use them now. Start here to choose a service; one service's job whole is `GET /v1/services/{slug}/jobs/{job}`. A project's own connections are filed under no job.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | no | Read the directory for this project — its node id — so each line says whether the project can use the service now (`here`) and its connections are listed too. Requires VIEWER on the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `jobs` | `object[]` | yes | Every job a listed service, or a function of Kipory's that runs an AI model, does here, in the fields' own order. |
| `vendors` | `object[]` | yes | The name and mark of every vendor this answer names by id, by id. A model provider is not listed. |

Each item of `jobs`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The job's stable name: `read-pages`. |
| `label` | `string` | yes | The job as a person reads it. |
| `field` | `object` | yes | One field of work. |
| `means` | `string` | yes | What belongs under the job. |
| `services` | `object[]` | yes | The services with a function for it, by name. |
| `models` | `object \| null` | yes | Kipory's own functions for it that run the AI model a step names; no service's, so no service's page lists them. Null when there is none. |

Each item of `vendors`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `vendor` | `string` | yes | The vendor's id (its row's slug). |
| `name` | `string` | yes | The vendor's name, as the vendor writes it. |
| `iconSvg` | `string \| null` | yes | The vendor's mark as one standalone `<svg>` document — checked when written to hold no script, event handler or outside reference — or `null` when its row records none. |

### `GET /v1/services`

Every service a builder can use, one line each, by name: Kipory's catalog services — what each does, the account its functions run on, its lowest price on Kipory's account, how many functions it has — and, with `?project=` (VIEWER on it), the connections that project reaches, each line saying whether the project can use it now (`here`). `q` narrows to names, slugs and summaries holding it, `job` to the services with a function for one job, `field` to a field of work. One service's functions are `GET /v1/services/{slug}`.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | no | Read the directory for this project — its node id — so each line says whether the project can use the service now (`here`) and its connections are listed too. Requires VIEWER on the project. |
| `q` | `string` | no | Only the services whose name, slug or one-line summary holds these words, case aside. |
| `job` | `string` | no | Only the services with a function for this job, by key: `read-pages`. A search match and a service's `jobs` name the keys. A key no service has a function for answers none. |
| `field` | `"models" \| "audio" \| "media" \| "web" \| "social" \| "places" \| "messages" \| "docs" \| "customers" \| "money" \| "code" \| "own"` | no | Only the services whose main or other field of work this is: `web`, `messages`. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |
| `limit` | `integer` | no | Services per page; at most 500, 100 when left out. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `services` | `object[]` | yes | This page's services, by name (case aside), then slug. |
| `vendors` | `object[]` | yes | The name and mark of every vendor this answer names by id, by id. A model provider is not listed. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |
| `paging` | `object` | yes | Where this page sits among the services. |

Each item of `services`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `slug` | `string` | yes | The service's slug: its functions' first word. |
| `name` | `string` | yes | The service's name. |
| `iconUrl` | `string \| null` | yes | Where its mark is served (`GET /v1/services/{slug}/icon`); null for none. |
| `kind` | `"catalog" \| "connection"` | yes | `catalog` — one of Kipory's services; `connection` — a service this project, or its organization, connected itself. |
| `summary` | `string` | yes | What the service does, in one line. |
| `profile` | `object \| null` | yes | What it is for and what it gives. Null for a connection: Kipory files only its own services. |
| `account` | `"none" \| "kipory" \| "own-key" \| "sign-in" \| "mixed"` | yes | The account its functions run on, when they all share one — `none`, `kipory` (Kipory's account), `own-key`, `sign-in` — else `mixed`. |
| `from` | `object \| null` | yes | The lowest price among its functions on Kipory's account, per call or per 100 items; null when none has a Kipory price (its functions run on the customer's own account, which the vendor bills, or the price is not known). A charge per call on top of a price per item is not in it: the function's own card says it (`cost.onKipory.plusPerCall`). |
| `functions` | `integer` | yes | How many shown functions it serves: its own, and the shared ones (`url.scrape`, `x.posts`) it can serve. |
| `ways` | `"sign-in" \| "own-key" \| "kipory"[]` | no | For a service sold several ways (a plan beside an API account), listed as one: the ways to pay, in the order a step tries them; `GET /v1/services/{slug}` says each one's state. Absent for any other. |
| `here` | `object` | no | With `project`: `ready` when every function is (for a service with `ways`, when any of them can pay for some of it now: each function says its own), `switched-off` when the project or Kipory switched it off, else `needs-setup` with its first missing need (how to fix it: `here.missing` on its functions). `availability`: `unavailable` when none of its functions can be served now (as when the project's vendor choice leaves this service out), `limited` when some cannot, else `working`; absent when no vendor serves them. Absent without `project`. |

Each item of `vendors`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `vendor` | `string` | yes | The vendor's id (its row's slug). |
| `name` | `string` | yes | The vendor's name, as the vendor writes it. |
| `iconSvg` | `string \| null` | yes | The vendor's mark as one standalone `<svg>` document — checked when written to hold no script, event handler or outside reference — or `null` when its row records none. |

### `GET /v1/services/{slug}`

One service's line, the jobs it does, then its functions by key, each with its needs card (its account, cost, effect and, with `?project=`, whether the project can run it now). A service switched off for the project still answers, each card saying so and where to switch it back on. 404 `SERVICE_NOT_FOUND` for a service not in the directory.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `slug` | `string` | yes | The service's slug, as its line names it. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | no | Read the directory for this project — its node id — so each line says whether the project can use the service now (`here`) and its connections are listed too. Requires VIEWER on the project. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |
| `limit` | `integer` | no | Functions per page; at most 500, 100 when left out. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `slug` | `string` | yes | The service's slug: its functions' first word. |
| `name` | `string` | yes | The service's name. |
| `iconUrl` | `string \| null` | yes | Where its mark is served (`GET /v1/services/{slug}/icon`); null for none. |
| `kind` | `"catalog" \| "connection"` | yes | `catalog` — one of Kipory's services; `connection` — a service this project, or its organization, connected itself. |
| `summary` | `string` | yes | What the service does, in one line. |
| `profile` | `object \| null` | yes | What it is for and what it gives. Null for a connection: Kipory files only its own services. |
| `account` | `"none" \| "kipory" \| "own-key" \| "sign-in" \| "mixed"` | yes | The account its functions run on, when they all share one — `none`, `kipory` (Kipory's account), `own-key`, `sign-in` — else `mixed`. |
| `from` | `object \| null` | yes | The lowest price among its functions on Kipory's account, per call or per 100 items; null when none has a Kipory price (its functions run on the customer's own account, which the vendor bills, or the price is not known). A charge per call on top of a price per item is not in it: the function's own card says it (`cost.onKipory.plusPerCall`). |
| `here` | `object` | no | With `project`: `ready` when every function is (for a service with `ways`, when any of them can pay for some of it now: each function says its own), `switched-off` when the project or Kipory switched it off, else `needs-setup` with its first missing need (how to fix it: `here.missing` on its functions). `availability`: `unavailable` when none of its functions can be served now (as when the project's vendor choice leaves this service out), `limited` when some cannot, else `working`; absent when no vendor serves them. Absent without `project`. |
| `ways` | `object[]` | no | For a service sold several ways, listed as one: each way to pay, in the order a step tries them. A step uses the first that is ready and can do the job. Absent for any other. |
| `events` | `object[]` | yes | The events it reports that a trigger can listen to; none when it reports none. |
| `functions` | `object[]` | yes | This page of the functions it serves, by key — its own and the shared ones — each with its needs card as this service serves it; with `project`, each card says whether the project can run it now. `paging.total` counts them all. |
| `jobs` | `object[]` | yes | The jobs it does: which functions here do each, which other services do it too, and how much of it is not here. Those with a function come first; the same on every page. Empty for a connection. |
| `proofs` | `object[]` | yes | Each function on this page of a Kipory service, in the same order: how it is tested and how often, its last passing test, and how often its real calls succeeded over 30 days. Empty for a connection: its tests are its organization's. |
| `vendors` | `object[]` | yes | The name and mark of every vendor this answer names by id, by id. A model provider is not listed. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |
| `paging` | `object` | yes | Where this page sits among its functions. |

Each item of `ways`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The way's own key: `<service>:<kind>`, as `paidBy` names it. |
| `kind` | `"sign-in" \| "own-key" \| "kipory"` | yes | `sign-in`: the customer's own plan, signed in to; `own-key`: the customer's own API key; `kipory`: Kipory's account, charged in Kipory credits. |
| `service` | `string` | yes | The catalog service behind it, by slug: where its account is signed in to, or the purpose its key is stored under. |
| `name` | `string` | yes | That service's own name. |
| `functions` | `integer` | yes | How many of the functions it can pay for. |
| `state` | `"ready" \| "needs-setup" \| "unavailable" \| "unreadable"` | no | With `project`: whether the project can pay this way now. `unavailable`: nothing the project does would make it ready. Absent without `project`. |

Each item of `events`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The event's key inside the service; a trigger names it `<service>/<event>`. |
| `label` | `string \| null` | yes | The event's name, when its pack gives one. |
| `kind` | `"webhook" \| "poll"` | yes | `webhook`: the service calls; `poll`: Kipory reads the service on a clock. |
| `accounts` | `"user" \| "project"[]` | yes | The account levels the event can be heard with: each person's own, or the project's. |
| `freshnessMinutes` | `integer \| null` | yes | A read on a clock: the most minutes an event can wait before it is read; null when the service calls. |
| `catchUp` | `boolean` | yes | Whether what a lapse missed is read back; without it a lapse is told as `platform/events.gap`. |

Each item of `functions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The function's key — the value a step's `functionKey` stores to select it. |
| `origin` | `"code" \| "ability"` | yes | `code`: a function this deployment ships. `ability`: one whose contract is data, added with no deploy; it is listed here once shown, and steps use it like any other. |
| `copySource` | `"kipory" \| "vendor"` | yes | Whose words the title, description and help are: Kipory's, or the vendor's as it wrote them. |
| `title` | `string` | yes | Its display name. |
| `description` | `string` | yes | What it does. |
| `detailedDescription` | `string` | yes | What the one sentence in `description` left out: caveats, cost, failure and ordering. A short paragraph, drawn apart from `description`. |
| `icon` | `string` | yes | A name for the glyph that stands for this function, authored beside it on its own descriptor. An OPEN vocabulary: a client resolves it through a table with a fallback and must render something for a name it does not know. |
| `group` | `"ai" \| "values" \| "web" \| "social" \| "files" \| "records" \| "vocabularies" \| "run" \| "send" \| "services" \| "connections"` | yes | The group it belongs to — one of `groups[]`. |
| `family` | `string` | yes | The family it belongs to, a key of its group's `families` (`posts-of-an-account`). A family with one member is drawn as that function. |
| `phase` | `"ingest" \| "inline" \| "control"` | yes | When in a run this function executes. It constrains where a step using it can sit in a flow. |
| `effectClass` | `"read" \| "idempotent-side-effect" \| "record-mutation"` | yes | What kind of effect running it has — whether it writes anything durable, and what. Whether a re-run repeats the write is `run.retry`. |
| `facts` | `object` | yes | What the function says of itself. Read it, not the function's key, to know what a step on it does. |
| `editor` | `object` | yes | What a step editor must ask the operator for this function: which work surface to show, whether a prompt and a model are required, and where this function's inputs and output slot come from. Always fully populated — a function that declares nothing is served the platform defaults, so a client never applies a default of its own. |
| `glance` | `object` | yes | What goes in, what the step does, what comes out — in plain words. |
| `groupWord` | `string` | yes | The word this function's group is shown by ("Records" for `records`), the same as on `groups[]`. |
| `searchWords` | `string[]` | yes | The words a customer types for what this function does — tasks, outcomes, everyday terms. Match them to find a function by intent; they may be shown. |
| `searchProductNames` | `string[]` | yes | Other products' names a customer may type for what this function does ("chatgpt"). Match them; never show them. Empty when none. |
| `essentials` | `object[]` | yes | The settings that matter, in reading order: every required one, then those that change the result. Empty when none is worth a card. |
| `emits` | `string` | no | What it produces, in prose. |
| `reads` | `string` | no | What it consumes, in prose. |
| `inputHint` | `string` | no | A short hint at the input shape — "string", "file", "slot map". |
| `requiredApiKey` | `string` | no | The vendor key this function needs at run time, as a phrase to read ("a Firecrawl API key"). Present means the function CANNOT run without one: the project's own, stored in its secrets, or the platform's. The exact credential to store is `credential`. |
| `externalDep` | `object` | no | An outside service this function depends on, when it needs one. |
| `followsTaskModel` | `boolean` | yes | True when the model this function runs on is decided by the step's `taskKey` binding, so changing that binding moves this step. False when the function uses no model at all, or picks one a task binding cannot move. |
| `attachesFiles` | `boolean` | yes | True when this function attaches a file-shaped input to what the model is sent — no `{{placeholder}}` names it, and the step's prompt is not where it is wired. False when a file input is refused outright, and for every function that calls no model. |
| `templateFilters` | `object[]` | yes | The `{{slot\|filter}}` suffixes this function's templates may use, sorted by name and already narrowed to what its own save would accept. A function that caches its results omits the clock-reading filters. |
| `config` | `object[]` | yes | The settings a step using this function can tune. Empty for functions with nothing to configure. |
| `configConstraints` | `object[]` | no | Rules about SEVERAL config settings at once, which no single field carries. Absent means this function declares none. The platform checks the same list when a step is saved. |
| `inputs` | `string[]` | yes | The names a step gives this function's inputs by, under its `with`, in position order: `{"function": "text.generate", "with": {"text": {"path": "post.body"}}}`. Each is typed by the input it stands for in `io`. Empty when the function reads no input by name. A `with` holds these, the `config` settings and the `llm.fields` names, nothing else. |
| `llm` | `object` | no | Present for a function that calls a model with a template a step writes. |
| `io` | `object` | yes | Input and output as comparable tokens, beside the prose in `reads` / `emits`. |
| `rateLimit` | `object` | no | How fast it may call upstream, and whose allowance that spends. Absent means it declares no limit and counts into no bucket -- which is NOT the same as being free. |
| `credential` | `object` | no | The secret-vault credential this function resolves before calling its vendor. Absent means it asks the vault for nothing -- true of every pure-CPU function, and ALSO of the AI ones: a model call uses the key stored under the provider that serves its model, when there is one. For a function whose vendor is chosen per step, the DEFAULT vendor's -- see `providers`. |
| `charges` | `object` | no | The vendor operations a step on this function is charged under, beside its compute. Absent means it bills no vendor fetch — true of every pure-CPU function and of the AI ones, whose model calls are priced by `GET /v1/nodes/{nodeId}/model-prices`. A step spending a stored vendor key is not charged these. For a function whose vendor is chosen per step, the DEFAULT vendor's — see `providers`. |
| `stepCredentials` | `object[]` | no | Present when a STEP may name stored secrets of its own, one entry per config field. Unlike `credential`, the purpose is the author's: store a secret of this type under any purpose, and write that purpose in the config field. A stored `http_credential` says where in the request it goes and which hosts may receive it; a `proxy` is one the customer rents; a `signing_secret` is never sent. |
| `providers` | `object` | no | Present only when each step chooses the vendor (its `vendor.use`): every vendor it may name and the credential each spends. Absent means the function has one vendor, the one `credential` names. |
| `queue` | `object` | no | Retry and cache policy. Present only for `ingest` functions; an inline or control function runs in the pipeline with neither. |
| `run` | `object` | yes | How a step using this function is run: what its time limit bounds, where the default comes from, and any limit the function keeps whatever the step says. Always present. |
| `service` | `object \| null` | yes | The service whose function this is (a service function, group `services`); null for a code or capability function. |
| `needs` | `object` | yes | What the function needs before a run can succeed, built from its rows on every read. |
| `shared` | `object \| null` | yes | Null for the service's own function. For a function several services can serve (`url.scrape`, `x.posts`): the others that serve it. Its needs card is this service's: its key, its price, whether it can serve now. |
| `paidBy` | `string[]` | no | For a service with `ways`: the ways that can pay for this function, by key, in the order a step tries them. Its needs card is the first ready one's, else the first one's. |
| `job` | `string \| null` | yes | The one job the function is filed under, by key. Null: nobody has filed it yet, or it is a connection's. |
| `leavesOut` | `string[]` | yes | What the function leaves out of the features of this service it does. |

Each item of `jobs`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The job's stable name: `read-pages`. |
| `label` | `string` | yes | The job as a person reads it. |
| `means` | `string` | yes | What belongs under the job. |
| `field` | `object` | yes | One field of work. |
| `functions` | `string[]` | yes | The functions here that do it with this service, by key; empty when the service can do it and Kipory has no function for it. |
| `alsoDoneBy` | `string[]` | yes | The other services with a function for the same job, by slug. |
| `notHere` | `integer` | yes | How many of the service's features for this job no function here does. Its card (`GET /v1/services/{slug}/jobs/{job}`) names them and what to do instead. |
| `anotherWay` | `integer` | yes | How many of `notHere` can be done here in another way. |

Each item of `proofs`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `action` | `string` | yes | The function, by key. |
| `tested` | `object` | yes | How it is tested. |
| `lastPassedAt` | `string \| null` | yes | When a test of it last passed; null before any. |
| `successRate` | `number \| null` | yes | The share of judged calls answered over the window; null under 20 judged calls. |
| `judgedCalls` | `integer` | yes | Real calls counted over the window: a refused key, an empty account, a rate limit or a pause counts neither way. |
| `windowDays` | `30` | yes | The window, in days. |

Each item of `vendors`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `vendor` | `string` | yes | The vendor's id (its row's slug). |
| `name` | `string` | yes | The vendor's name, as the vendor writes it. |
| `iconSvg` | `string \| null` | yes | The vendor's mark as one standalone `<svg>` document — checked when written to hold no script, event handler or outside reference — or `null` when its row records none. |

### `GET /v1/services/{slug}/icon`

A catalog service's mark, one standalone SVG (`image/svg+xml`), held to the icon allow-list as it is served. 404 when the service has none.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `slug` | `string` | yes | The service's slug, as its line names it. |

**Response `200`**

_No fields._

### `GET /v1/services/{slug}/jobs/{job}`

One job of one service, whole: the functions that do it here, each with when to use it and what it needs, what they leave out, and the service's features for the job that no function here does, each with another way to do it where one is known. The jobs a service does are `jobs` on `GET /v1/services/{slug}`. 404 `SERVICE_NOT_FOUND` for a service not in the directory, or a job it does not do.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `slug` | `string` | yes | The service's slug, as its line names it. |
| `job` | `string` | yes | The job's key, as the service's `jobs` name it. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | no | Read the directory for this project — its node id — so each line says whether the project can use the service now (`here`) and its connections are listed too. Requires VIEWER on the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `service` | `object` | yes | The service. |
| `job` | `object` | yes | One job the service does. |
| `uses` | `object[]` | yes | The functions that do the job with this service, each with its account, cost and, with `project`, whether the project can run it now. |
| `limits` | `object[]` | yes | What those functions leave out of the features they do. |
| `notHere` | `object[]` | yes | The service's features for this job that no function here does: those with another way to do them here first, then those that could be integrated, then those that cannot. |
| `proofs` | `object[]` | yes | How each function of `uses` is tested and how often its real calls succeeded over 30 days, in the same order. |
| `vendors` | `object[]` | yes | The name and mark of every vendor this answer names by id, by id. A model provider is not listed. |

Each item of `uses`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The function, as a step names it. |
| `title` | `string` | yes | Its name. |
| `description` | `string` | yes | What it does. |
| `when` | `string \| null` | yes | When it is the one to use; null when not written. |
| `whenNot` | `string \| null` | yes | When it is not; null when not written. |
| `alsoServedBy` | `string[]` | yes | The other services that serve this same function, by slug. |
| `needs` | `object` | yes | What the function needs before a run can succeed, built from its rows on every read. |

Each item of `limits`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `function` | `string` | yes | The function, by key. |
| `says` | `string` | yes | The service's feature, in one line. |
| `lacks` | `string` | yes | What of it the function does not do. |

Each item of `notHere`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `says` | `string` | yes | What the service can do, in one line. |
| `partOf` | `string \| null` | yes | The feature it is an option of, by name; null for a feature of its own. |
| `instead` | `string \| null` | yes | How to do the same in Kipory today. Null: no way is written down. |
| `cannotWhy` | `string \| null` | yes | Why Kipory cannot integrate it, so waiting for it is no use. Null: it could be integrated. |

Each item of `proofs`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `action` | `string` | yes | The function, by key. |
| `tested` | `object` | yes | How it is tested. |
| `lastPassedAt` | `string \| null` | yes | When a test of it last passed; null before any. |
| `successRate` | `number \| null` | yes | The share of judged calls answered over the window; null under 20 judged calls. |
| `judgedCalls` | `integer` | yes | Real calls counted over the window: a refused key, an empty account, a rate limit or a pause counts neither way. |
| `windowDays` | `30` | yes | The window, in days. |

Each item of `vendors`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `vendor` | `string` | yes | The vendor's id (its row's slug). |
| `name` | `string` | yes | The vendor's name, as the vendor writes it. |
| `iconSvg` | `string \| null` | yes | The vendor's mark as one standalone `<svg>` document — checked when written to hold no script, event handler or outside reference — or `null` when its row records none. |
