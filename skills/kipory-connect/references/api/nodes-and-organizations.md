<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Nodes and organisations

The ownership tree: an organisation node holds project nodes, and a grant at a node reaches everything beneath it. Reading or administering a node and its members is a signed-in human's surface; the routes here are the ones an API key can call. A key learns its own grant from `GET /v1/grant`, which takes no id. An agent gets its key by trading the person's one-time code at `POST /v1/agent-pairings/redeem`, which needs no credential.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `POST` | [`/v1/agent-pairings/redeem`](#post-v1-agent-pairings-redeem) |  |
| `GET` | [`/v1/grant`](#get-v1-grant) |  |
| `GET` | [`/v1/nodes/{nodeId}/effective-role`](#get-v1-nodes-nodeid-effective-role) |  |
| `POST` | [`/v1/organizations`](#post-v1-organizations) |  |

### `POST /v1/agent-pairings/redeem`

Trade the one-time code a person gave you for an API key — for a coding agent connecting on their behalf. Needs no credential. The code is made in the Kipory app (`POST /v1/agent-pairings`), works once and for 15 minutes; an unknown, used or expired code is the same 404 `ONE_TIME_CODE_INVALID`, so ask the person for a new one rather than retrying. Too many tries from one address answer 429. With the key, create a project with `POST /v1/projects` and `parentNodeId` set to the `id` of one of the `organizations` answered here; when there are several, ask the person which.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `code` | `string` | yes | The one-time code from the prompt the person gave you: eight characters, shown as `7KQM-R4XW`. Case, dashes and spaces are ignored. |
| `agent` | `string` | yes | What you are, e.g. `Claude Code`: letters, numbers, spaces and `. _ ( ) -` only, at most 60 characters. It names the key, so the person can tell it apart in their key list. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `apiKey` | `string` | yes | Your API key, an **owner** key that never expires, on what the fields below name. Returned exactly once: store it where your project's code reads it (`.env`), never print or commit it, and send it as `Authorization: Bearer <key>`. |
| `baseUrl` | `string` | yes | The account API to call with the key, e.g. to create a project with `POST /v1/projects`. |
| `nodeId` | `string` | yes | The organization or project the agent's key is granted at. With `everyOrganization`, only where the key is kept: one of `organizations`. |
| `organizationName` | `string` | yes | The name of that organization, or of the one the project is in. With `everyOrganization`, read `organizations` instead. |
| `projectName` | `string \| null` | yes | The project's name when the key acts on one project only; otherwise null. |
| `everyOrganization` | `boolean` | yes | True when the key acts on every organization the person owns, new ones included, and stops acting on one they no longer own. |
| `organizations` | `object[]` | yes | The organizations the key acts on, oldest first. Each `id` is a `parentNodeId` for `POST /v1/projects`. Empty for a key on one project. |

Each item of `organizations`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The organization's node id. |
| `name` | `string` | yes | The organization's name. |

### `GET /v1/grant`

What the API key making this call holds: the node it was granted at, its role, and every project it reaches. It takes no id, so it is the first call for a key holder who was not told which project the key is for — `node.id` is that project's id when `node.kind` is `project`, and `projects` lists the choices when the key was granted on an organization. Each project carries `baseUrl`, the address its own API is served at: the endpoints you author answer there, not on this host.
It answers an API key only; a session gets 403 (`details.reason: "not_an_api_key"`). The same grant rides every role-floor 403 as `details.grant`.

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `object` | yes | The key making this call. |
| `node` | `object` | yes | Where the key acts: this node and everything beneath it. With `everyOrganization`, only where the key is kept. |
| `everyOrganization` | `boolean` | yes | True when the key acts on every organization the person who connected you owns, now and later: `organizations` lists them. |
| `role` | `"viewer" \| "editor" \| "admin" \| "owner"` | yes | What the key may do over its whole reach. Reading needs `viewer`, a design change `editor`, anything destructive, structural or spending — including running a flow — `admin`, creating a project `owner`. |
| `organizations` | `object[]` | yes | Every organization the key acts on, oldest first. Empty for a key granted on a project. |
| `projects` | `object[]` | yes | Every live project the key reaches, by slug. One entry for a key granted on a project; empty for a key granted on an organization that has no project yet. |

Each item of `organizations`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The organization's id: the `parentNodeId` to create a project in it. |
| `name` | `string` | yes | The organization's name. |

Each item of `projects`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The project's id. |
| `slug` | `string` | yes | The project's slug. |
| `name` | `string` | yes | The project's display name. |
| `organization` | `string \| null` | yes | The id of the organization the project is in, one of `organizations`; null for a key granted on the project. |
| `baseUrl` | `string \| null` | yes | The base URL the project's own API is served at — where its endpoints, end-user session routes and credit balance answer, NOT this host. Read it; do not build it. Null when this installation publishes no public host (a local API on `localhost`). |
| `kiporyUrl` | `string` | yes | The project's own page in the Kipory app, for a person to open. Not an API address. |

### `GET /v1/nodes/{nodeId}/effective-role`

What another person (`?userId=`) may do at this node, inherited from anywhere above it — `none` when they hold nothing, an ordinary answer. Requires **ADMIN** at the node. Your own role is `role` on `GET /v1/nodes/{nodeId}`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The node to resolve the role at. Not a project id. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `userId` | `string` | yes | WHOSE role to resolve. Not yours — this asks about another user's standing at that node. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The node the role was resolved at. |
| `userId` | `string` | yes | Whose role this is. |
| `role` | `"owner" \| "admin" \| "editor" \| "viewer" \| "none"` | yes | What that user may do at that node, inherited from anywhere above it. `none` is an ORDINARY ANSWER meaning they hold nothing here — not an error, and not a refusal to say. Handle it explicitly. |

### `POST /v1/organizations`

Create an organization under `parent` (the platform root when omitted). Requires **OWNER** at the parent. A top-level one made by a signed-in person is owned by them; one made with the internal token has no people until you invite somebody. Rename it with `PATCH /v1/nodes/{nodeId}`; destroy it with `DELETE /v1/nodes/{nodeId}`. A first project with its own organization is `POST /v1/me/projects`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `name` | `string` | yes | Display name, 1–200 characters. |
| `parent` | `string` | no | Node id to create under. Omit for a top-level organization; pass another organization's node id to nest one beneath it. |

**Response `201`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id — how every route that takes a node addresses it. |
| `name` | `string` | yes | Display name. Not unique, and not how anything addresses it. |
| `kind` | `"organization"` | yes | Always `organization`; present so node shapes are discriminable. |
| `parentId` | `string` | yes | Node id of the parent. Every organization has one — a top-level organization's parent is the installation root. |
| `status` | `"active" \| "archived" \| "suspended"` | yes | This node's OWN status — what was set here, never overwritten by an ancestor. Anything other than `active` restricts what the projects beneath it may do. |
| `effectiveStatus` | `"active" \| "archived" \| "suspended"` | yes | The most restrictive status over this node and everything above it. This is what decides whether work is admitted. When it is stricter than `status`, the restriction was set higher up and is not this node's to lift. |
