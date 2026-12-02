<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Event subscriptions

How each service event a project's sources watch is heard: one subscription per account that serves the source, made, renewed and removed by Kipory as accounts connect and leave. Read their state, when each renews or next reads, the newest event, a gap that could not be read back and items that could not be recorded. A subscription you set up by hand at the service takes the signing secret it shows; no read shows a secret back.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/event-subscriptions`](#get-v1-event-subscriptions) |  |
| `GET` | [`/v1/event-subscriptions/{id}`](#get-v1-event-subscriptions-id) |  |
| `PATCH` | [`/v1/event-subscriptions/{id}`](#patch-v1-event-subscriptions-id) |  |
| `POST` | [`/v1/event-subscriptions/{id}/rotate-address`](#post-v1-event-subscriptions-id-rotate-address) |  |
| `POST` | [`/v1/event-subscriptions/{id}/verification`](#post-v1-event-subscriptions-id-verification) |  |

### `GET /v1/event-subscriptions`

List one project's event subscriptions (`?project=<nodeId>`, optionally one `source` or `state`), walked on `after` and `before`: how each service event its sources watch is heard — who it was made for, its state, when it renews or next reads, the newest event, a gap that could not be read back, refused calls and items that could not be recorded. No secret, body or item is ever shown; a `manual` subscription's `address` is shown to an EDITOR. One subscription: `GET /v1/event-subscriptions/{id}`. The sources themselves: `GET /v1/sources?project=`. VIEWER.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | The project, by its node id. |
| `source` | `string` | no | Only this source's subscriptions. |
| `state` | `"pending" \| "active" \| "lapsed" \| "failing" \| "needs-reconnect" \| "removing"` | no | Only subscriptions in this state. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |
| `limit` | `integer` | no | Subscriptions per page, 50 by default. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `subscriptions` | `object[]` | yes | This page, in a fixed order. |
| `paging` | `null` | yes | Always `null`: walk by `nextCursor` and `prevCursor`. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |

Each item of `subscriptions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The subscription's id. |
| `version` | `integer` | yes | The lock a change to this subscription takes. |
| `source` | `object` | yes | The source the subscription serves. |
| `service` | `string \| null` | yes | The service's slug; null for a generic webhook. |
| `event` | `string` | yes | The event's key inside the service. |
| `way` | `"api" \| "manual" \| "app" \| "poll"` | yes | How the service tells: Kipory subscribes for you (`api`), you paste the address into the service (`manual`), one address for the service's app (`app`), or Kipory reads the service on a clock (`poll`). |
| `state` | `"pending" \| "active" \| "lapsed" \| "failing" \| "needs-reconnect" \| "removing"` | yes | `active` hears events; `pending` is being made; `failing` retries; `lapsed` ended at the service and is being made again; `needs-reconnect` waits for its account to be connected again; `removing` is being taken down. |
| `person` | `object \| null` | yes | The person whose account it was made with; null for a project's or organization's account. |
| `expiresAt` | `string \| null` | yes | When the service ends it unless renewed; null when it never does. |
| `renewAt` | `string \| null` | yes | When Kipory renews it; null when it is never renewed. |
| `nextPollAt` | `string \| null` | yes | A read on a clock: when it reads next; null otherwise. |
| `freshnessMinutes` | `integer \| null` | yes | A read on a clock: the most minutes an event can wait before it is read; null when the service calls. |
| `lastEventAt` | `string \| null` | yes | The service's time of the newest event recorded; null before any. |
| `gap` | `object \| null` | yes | Events the service may have sent while it was not heard, that could not be read back; null when there is none. |
| `refusedCalls24h` | `integer` | yes | Calls to its address in the last day whose signature was refused. |
| `unreadCalls7d` | `integer` | yes | Items in the last week that could not be recorded. |
| `unreadReasons` | `object[]` | yes | The same, by reason. |
| `lastError` | `string \| null` | yes | What went wrong last, in words; null when nothing did. |
| `address` | `string \| null` | yes | A `manual` subscription's address to paste into the service, shown to an EDITOR; null otherwise. |

### `GET /v1/event-subscriptions/{id}`

Read one event subscription, as `GET /v1/event-subscriptions?project=` lists them. Paste a `manual` subscription's signing secret with `PATCH /v1/event-subscriptions/{id}`; give it a new address with `POST /v1/event-subscriptions/{id}/rotate-address`. VIEWER.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The event subscription's id, as returned when it was created or listed. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The subscription's id. |
| `version` | `integer` | yes | The lock a change to this subscription takes. |
| `source` | `object` | yes | The source the subscription serves. |
| `service` | `string \| null` | yes | The service's slug; null for a generic webhook. |
| `event` | `string` | yes | The event's key inside the service. |
| `way` | `"api" \| "manual" \| "app" \| "poll"` | yes | How the service tells: Kipory subscribes for you (`api`), you paste the address into the service (`manual`), one address for the service's app (`app`), or Kipory reads the service on a clock (`poll`). |
| `state` | `"pending" \| "active" \| "lapsed" \| "failing" \| "needs-reconnect" \| "removing"` | yes | `active` hears events; `pending` is being made; `failing` retries; `lapsed` ended at the service and is being made again; `needs-reconnect` waits for its account to be connected again; `removing` is being taken down. |
| `person` | `object \| null` | yes | The person whose account it was made with; null for a project's or organization's account. |
| `expiresAt` | `string \| null` | yes | When the service ends it unless renewed; null when it never does. |
| `renewAt` | `string \| null` | yes | When Kipory renews it; null when it is never renewed. |
| `nextPollAt` | `string \| null` | yes | A read on a clock: when it reads next; null otherwise. |
| `freshnessMinutes` | `integer \| null` | yes | A read on a clock: the most minutes an event can wait before it is read; null when the service calls. |
| `lastEventAt` | `string \| null` | yes | The service's time of the newest event recorded; null before any. |
| `gap` | `object \| null` | yes | Events the service may have sent while it was not heard, that could not be read back; null when there is none. |
| `refusedCalls24h` | `integer` | yes | Calls to its address in the last day whose signature was refused. |
| `unreadCalls7d` | `integer` | yes | Items in the last week that could not be recorded. |
| `unreadReasons` | `object[]` | yes | The same, by reason. |
| `lastError` | `string \| null` | yes | What went wrong last, in words; null when nothing did. |
| `address` | `string \| null` | yes | A `manual` subscription's address to paste into the service, shown to an EDITOR; null otherwise. |

Each item of `unreadReasons`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `string` | yes | Why they could not be recorded. |
| `count` | `integer` | yes | How many. |

### `PATCH /v1/event-subscriptions/{id}`

Paste the signing secret a service shows for a `manual` subscription's address: calls signed with it are heard from now on (a `pending` one starts listening), and the secret it replaces keeps verifying for 24 hours. Stored write-only: no read shows it. Takes the subscription's `version`; 409 when stale. 422 `EVENT_SUBSCRIPTION_NOT_MANUAL` for a subscription Kipory makes itself. Its address: `GET /v1/event-subscriptions/{id}`. EDITOR.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The event subscription's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `integer` | yes | The subscription's `version`; a stale one is 409. |
| `signingSecret` | `string` | yes | The signing secret the service shows for this address. Stored, never shown again. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The subscription's id. |
| `version` | `integer` | yes | The lock a change to this subscription takes. |
| `source` | `object` | yes | The source the subscription serves. |
| `service` | `string \| null` | yes | The service's slug; null for a generic webhook. |
| `event` | `string` | yes | The event's key inside the service. |
| `way` | `"api" \| "manual" \| "app" \| "poll"` | yes | How the service tells: Kipory subscribes for you (`api`), you paste the address into the service (`manual`), one address for the service's app (`app`), or Kipory reads the service on a clock (`poll`). |
| `state` | `"pending" \| "active" \| "lapsed" \| "failing" \| "needs-reconnect" \| "removing"` | yes | `active` hears events; `pending` is being made; `failing` retries; `lapsed` ended at the service and is being made again; `needs-reconnect` waits for its account to be connected again; `removing` is being taken down. |
| `person` | `object \| null` | yes | The person whose account it was made with; null for a project's or organization's account. |
| `expiresAt` | `string \| null` | yes | When the service ends it unless renewed; null when it never does. |
| `renewAt` | `string \| null` | yes | When Kipory renews it; null when it is never renewed. |
| `nextPollAt` | `string \| null` | yes | A read on a clock: when it reads next; null otherwise. |
| `freshnessMinutes` | `integer \| null` | yes | A read on a clock: the most minutes an event can wait before it is read; null when the service calls. |
| `lastEventAt` | `string \| null` | yes | The service's time of the newest event recorded; null before any. |
| `gap` | `object \| null` | yes | Events the service may have sent while it was not heard, that could not be read back; null when there is none. |
| `refusedCalls24h` | `integer` | yes | Calls to its address in the last day whose signature was refused. |
| `unreadCalls7d` | `integer` | yes | Items in the last week that could not be recorded. |
| `unreadReasons` | `object[]` | yes | The same, by reason. |
| `lastError` | `string \| null` | yes | What went wrong last, in words; null when nothing did. |
| `address` | `string \| null` | yes | A `manual` subscription's address to paste into the service, shown to an EDITOR; null otherwise. |

Each item of `unreadReasons`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `string` | yes | Why they could not be recorded. |
| `count` | `integer` | yes | How many. |

### `POST /v1/event-subscriptions/{id}/rotate-address`

Give a subscription a new address: a `manual` one shows it (paste it into the service), one Kipory makes (`api`) is made again at the service with it. The old address keeps reaching the subscription for 24 hours, then answers 410. Takes the subscription's `version`; 409 when stale. 422 for a subscription with no address of its own (`app`, `poll`). Read it with `GET /v1/event-subscriptions/{id}`. ADMIN.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The event subscription's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `integer` | yes | The subscription's `version`; a stale one is 409. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The subscription's id. |
| `version` | `integer` | yes | The lock a change to this subscription takes. |
| `source` | `object` | yes | The source the subscription serves. |
| `service` | `string \| null` | yes | The service's slug; null for a generic webhook. |
| `event` | `string` | yes | The event's key inside the service. |
| `way` | `"api" \| "manual" \| "app" \| "poll"` | yes | How the service tells: Kipory subscribes for you (`api`), you paste the address into the service (`manual`), one address for the service's app (`app`), or Kipory reads the service on a clock (`poll`). |
| `state` | `"pending" \| "active" \| "lapsed" \| "failing" \| "needs-reconnect" \| "removing"` | yes | `active` hears events; `pending` is being made; `failing` retries; `lapsed` ended at the service and is being made again; `needs-reconnect` waits for its account to be connected again; `removing` is being taken down. |
| `person` | `object \| null` | yes | The person whose account it was made with; null for a project's or organization's account. |
| `expiresAt` | `string \| null` | yes | When the service ends it unless renewed; null when it never does. |
| `renewAt` | `string \| null` | yes | When Kipory renews it; null when it is never renewed. |
| `nextPollAt` | `string \| null` | yes | A read on a clock: when it reads next; null otherwise. |
| `freshnessMinutes` | `integer \| null` | yes | A read on a clock: the most minutes an event can wait before it is read; null when the service calls. |
| `lastEventAt` | `string \| null` | yes | The service's time of the newest event recorded; null before any. |
| `gap` | `object \| null` | yes | Events the service may have sent while it was not heard, that could not be read back; null when there is none. |
| `refusedCalls24h` | `integer` | yes | Calls to its address in the last day whose signature was refused. |
| `unreadCalls7d` | `integer` | yes | Items in the last week that could not be recorded. |
| `unreadReasons` | `object[]` | yes | The same, by reason. |
| `lastError` | `string \| null` | yes | What went wrong last, in words; null when nothing did. |
| `address` | `string \| null` | yes | A `manual` subscription's address to paste into the service, shown to an EDITOR; null otherwise. |

Each item of `unreadReasons`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `string` | yes | Why they could not be recorded. |
| `count` | `integer` | yes | How many. |

### `POST /v1/event-subscriptions/{id}/verification`

Take the one-time token a service sends a `manual` subscription's address for a person to paste back in its console. `open` takes one for an hour; `read` shows the one that arrived, once; `confirm`, after the service accepted it, makes it the subscription's signing secret (a `pending` one starts listening). Until then it verifies no call. A service that shows its signing secret instead: `PATCH /v1/event-subscriptions/{id}`. Takes the subscription's `version`; 409 when stale, or when none is open, read or left to confirm. 422 `EVENT_SUBSCRIPTION_NOT_MANUAL` for a subscription whose address you do not paste. EDITOR.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The event subscription's id, as returned when it was created or listed. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `step` | `"open" \| "read" \| "confirm"` | yes | `open`: take a token on the address for an hour (what it held is dropped). `read`: show the token that arrived, once; paste it in the provider's console. `confirm`: the provider accepted it, so it is now the address's signing secret. |
| `version` | `integer` | yes | The subscription's `version`; a stale one is 409. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `state` | `"waiting" \| "read" \| "confirmed"` | yes | `waiting`: none has arrived. `read`: `value` holds it, shown this once. `confirmed`: calls signed with it are heard. |
| `value` | `string \| null` | yes | What the provider sent, only in the one `read` that shows it: paste it in the provider's console. |
| `url` | `string` | yes | The address to register at the provider, as a whole URL. |
| `openUntil` | `string \| null` | yes | Until when one is taken, shown and confirmed; null once confirmed. |
