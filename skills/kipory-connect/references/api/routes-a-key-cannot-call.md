<!-- generated: kipory-skills references · source: the deployment's route manifest · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Routes an API key cannot call

A key is a machine principal: it carries a grant (one node, one role) and no person. Every route below is in your API reference and refuses a key whatever its grant. Do not prescribe them, and do not read a refusal from one of them as a broken key.

## Routes that need a signed-in person

The management pages at /admin are drawn for a signed-in member of the project's team; a key reaches the same records through GET /v1/records and its siblings.

- `DELETE /v1/_ui/admin/records/{…}`
- `GET /v1/_ui/admin`
- `GET /v1/_ui/admin/files/{…}/download-url`
- `GET /v1/_ui/admin/records`
- `GET /v1/_ui/admin/records/{…}`
- `GET /v1/_ui/admin/records/{…}/changes`
- `GET /v1/_ui/admin/tables`
- `PATCH /v1/_ui/admin/records/{…}`
- `POST /v1/_ui/admin/records`
- `POST /v1/_ui/admin/records/{…}/reprocess`

Finding other users is something a signed-in person does from the project's own pages; a key acts for the project, not a person.

- `GET /v1/_ui/people`

Your own charges belong to a signed-in person. Read a run's cost at `GET /v1/runs/{runId}/spend` and a project's at `GET /v1/projects/{nodeId}/usage`.

- `GET /v1/credits/events`

Key management needs a signed-in person, so a leaked key cannot mint siblings that outlive revoking it. The human mints your key and tells you its node, role and expiry.

- `DELETE /v1/keys/{…}`
- `GET /v1/keys`
- `GET /v1/keys/spend`
- `PATCH /v1/keys/{…}`
- `POST /v1/keys`

The keys a person minted. A key has no minter.

- `GET /v1/keys/mine`

`/v1/me` is the signed-in person, and a key has no person.

- `DELETE /v1/me`
- `DELETE /v1/me/identities/{…}`
- `GET /v1/me`
- `GET /v1/me/identities`
- `GET /v1/me/projects`
- `GET /v1/me/stats`
- `PATCH /v1/me`

A signed-in person's alerts; a key has no person.

- `GET /v1/me/alerts`

What waits for a signed-in person over all their projects; a key acts for one project and reads `GET /v1/run-waits` and `GET /v1/runs`.

- `GET /v1/me/approvals`
- `GET /v1/me/issues`
- `GET /v1/me/run-summary`

A signed-in person's profile; a key has no person.

- `GET /v1/me/profile`
- `PATCH /v1/me/profile`

Sessions belong to a signed-in person; a key holds none.

- `DELETE /v1/me/sessions/{…}`
- `GET /v1/me/sessions`

Reading or changing the organisation tree is a signed-in person's surface. Your own reach is in the bootstrap's `tenancy` section.

- `DELETE /v1/nodes/{…}`
- `GET /v1/nodes/{…}`
- `PATCH /v1/nodes/{…}`
- `PATCH /v1/nodes/{…}/status`

A node's member roster lists people, which is a signed-in person's surface. Your own reach is in the bootstrap's `tenancy` section.

- `DELETE /v1/nodes/{…}/members/{…}`
- `GET /v1/nodes/{…}/members`
- `PATCH /v1/nodes/{…}/members/{…}`
- `POST /v1/nodes/{…}/members`

A project's teammates are people, which is a signed-in person's surface.

- `DELETE /v1/nodes/{…}/teammates/{…}`
- `GET /v1/nodes/{…}/teammates`
- `PATCH /v1/nodes/{…}/teammates/{…}`

A phone signed in to Kipory Remote is a person's; a key has none.

- `DELETE /v1/me/phones/{…}`
- `PATCH /v1/me/phones/{…}`

A one-time code for a coding agent is made by a signed-in person in the Kipory app; the agent trades it at `POST /v1/agent-pairings/redeem`, which needs no credential.

- `GET /v1/agent-pairings/places`
- `GET /v1/agent-pairings/{…}`
- `POST /v1/agent-pairings`

A device belongs to a signed-in person in the project; a key acts for the project and holds no device.

- `DELETE /v1/devices/{…}`
- `GET /v1/devices`
- `POST /v1/devices`

A person approves, lists and removes the AI apps they connected; a key acts for the project and holds none. How many apps are connected to a project is GET /v1/projects/{nodeId}/connected-apps.

- `DELETE /v1/me/connected-apps/{…}`
- `GET /v1/me/connected-apps`
- `POST /v1/me/authorize-requests/{…}/decision`

A person's first-project path. A key creates a project with `POST /v1/projects` and an explicit `parentNodeId`.

- `POST /v1/me/projects`

Seating a person is a human act: a credential that could invite someone could build a way around its own revocation.

- `DELETE /v1/nodes/{…}/invites/{…}`
- `GET /v1/nodes/{…}/invites`
- `POST /v1/nodes/{…}/invites`

Buying credits or a plan, changing or cancelling the plan, pay as you go, its invoices and its card, the warning settings, running again what was missed while out of credits, and asking an admin for credits are for a person signed in to the Kipory app, on the organization's Billing page. Read what was bought on `GET /v1/organizations/{nodeId}/billing`, and what was missed on `GET /v1/organizations/{nodeId}/billing/missed`.

- `GET /v1/organizations/{…}/billing/card`
- `PATCH /v1/organizations/{…}/billing/plan`
- `PATCH /v1/organizations/{…}/billing/settings`
- `POST /v1/organizations/{…}/billing/ask`
- `POST /v1/organizations/{…}/billing/card-form`
- `POST /v1/organizations/{…}/billing/checkout`
- `POST /v1/organizations/{…}/billing/invoices`
- `POST /v1/organizations/{…}/billing/missed/replays`
- `POST /v1/organizations/{…}/billing/portal`
- `PUT /v1/organizations/{…}/billing/pay-as-you-go`

Suspending a member or erasing their account is a human act, refused to a key for the same reason as invites.

- `POST /v1/projects/{…}/members/{…}/account-deletion`
- `PUT /v1/projects/{…}/members/{…}/standing`
