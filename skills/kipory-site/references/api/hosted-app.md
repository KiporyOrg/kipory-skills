<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# A project's hosted app

The static web app a builder publishes and Kipory serves at the project's own web address: its versions, the publish in three calls (send the list, upload what is missing, finish), the switch of the live version, and who did what. `kipory site` makes these calls.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/projects/{nodeId}/site`](#get-v1-projects-nodeid-site) |  |
| `PATCH` | [`/v1/projects/{nodeId}/site`](#patch-v1-projects-nodeid-site) |  |
| `GET` | [`/v1/projects/{nodeId}/site/events`](#get-v1-projects-nodeid-site-events) |  |
| `POST` | [`/v1/projects/{nodeId}/site/versions`](#post-v1-projects-nodeid-site-versions) |  |
| `POST` | [`/v1/projects/{nodeId}/site/versions/{number}/finish`](#post-v1-projects-nodeid-site-versions-number-finish) |  |

### `GET /v1/projects/{nodeId}/site`

The project's hosted app: its address, the live version, those kept to go back to, and what the customer's plan includes. To publish, `POST …/site/versions`; to go live, back or offline, `PATCH …/site`; who did what, `GET …/site/events`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `url` | `string \| null` | yes | The live address. Null where this Kipory hosts no apps, and then nothing can be published. |
| `state` | `"empty" \| "offline" \| "live" \| "blocked" \| "disabled"` | yes | `empty` before the first ready version; `offline` with none live; `blocked` or `disabled` by Kipory's staff, and then visitors get a notice whatever is live. |
| `live` | `integer \| null` | yes | The live version's number. |
| `version` | `integer` | yes | The lock: send it back on `PATCH …/site`. It moves when the live version changes and when staff act. 0 before the first publish. |
| `blocked` | `object \| null` | yes | Set while Kipory's staff keep the app from visitors. |
| `versions` | `object[]` | yes | Newest first: the last 10 ready ones, the live one, and those still uploading. |
| `usage` | `object` | yes | What the customer's plan includes and what is used of it. |
| `notice` | `"storage-nearly-full" \| "traffic-nearly-used" \| "traffic-used-up" \| null` | yes | What to act on: from 80% of an amount. `traffic-used-up`: pages answer a notice until the month ends or the plan grows; `/v1` goes on. |

Each item of `versions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `number` | `integer` | yes | The version's number, counted up from 1 in the project. |
| `status` | `"uploading" \| "ready"` | yes | `uploading` until its files were checked by `POST …/site/versions/{number}/finish`; then `ready`, and never changed again. |
| `live` | `boolean` | yes | Whether visitors get this version now. |
| `message` | `string \| null` | yes | What its publisher wrote. |
| `fileCount` | `integer` | yes | How many files it has. |
| `totalBytes` | `integer` | yes | Its files' sizes together. |
| `previewUrl` | `string \| null` | yes | This version's own address, once it is ready. Unlisted, not protected: anybody with the link opens it. It calls the project's live API and data. |
| `flags` | `string[]` | yes | What Kipory's staff looks at when it goes live: `password-field`, `known-brand:<name>`. Nothing waits for them. |
| `publishedBy` | `object` | yes | Who published it: a person or an API key. |
| `createdAt` | `string` | yes | When its publisher started it. |
| `finishedAt` | `string \| null` | yes | When it was ready. |
| `firstLiveAt` | `string \| null` | yes | When it first went live. |

### `PATCH /v1/projects/{nodeId}/site`

Make a ready version the one visitors get, an earlier one to go back, or take the app offline with `live: null`. Visitors get it a second or two later. Answers the app as it stands now.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `integer` | yes | The site's `version` you read (409 when it moved since). |
| `live` | `integer \| null` | yes | The version visitors get from now on, an earlier one to go back; null takes the app offline. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `url` | `string \| null` | yes | The live address. Null where this Kipory hosts no apps, and then nothing can be published. |
| `state` | `"empty" \| "offline" \| "live" \| "blocked" \| "disabled"` | yes | `empty` before the first ready version; `offline` with none live; `blocked` or `disabled` by Kipory's staff, and then visitors get a notice whatever is live. |
| `live` | `integer \| null` | yes | The live version's number. |
| `version` | `integer` | yes | The lock: send it back on `PATCH …/site`. It moves when the live version changes and when staff act. 0 before the first publish. |
| `blocked` | `object \| null` | yes | Set while Kipory's staff keep the app from visitors. |
| `versions` | `object[]` | yes | Newest first: the last 10 ready ones, the live one, and those still uploading. |
| `usage` | `object` | yes | What the customer's plan includes and what is used of it. |
| `notice` | `"storage-nearly-full" \| "traffic-nearly-used" \| "traffic-used-up" \| null` | yes | What to act on: from 80% of an amount. `traffic-used-up`: pages answer a notice until the month ends or the plan grows; `/v1` goes on. |

Each item of `versions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `number` | `integer` | yes | The version's number, counted up from 1 in the project. |
| `status` | `"uploading" \| "ready"` | yes | `uploading` until its files were checked by `POST …/site/versions/{number}/finish`; then `ready`, and never changed again. |
| `live` | `boolean` | yes | Whether visitors get this version now. |
| `message` | `string \| null` | yes | What its publisher wrote. |
| `fileCount` | `integer` | yes | How many files it has. |
| `totalBytes` | `integer` | yes | Its files' sizes together. |
| `previewUrl` | `string \| null` | yes | This version's own address, once it is ready. Unlisted, not protected: anybody with the link opens it. It calls the project's live API and data. |
| `flags` | `string[]` | yes | What Kipory's staff looks at when it goes live: `password-field`, `known-brand:<name>`. Nothing waits for them. |
| `publishedBy` | `object` | yes | Who published it: a person or an API key. |
| `createdAt` | `string` | yes | When its publisher started it. |
| `finishedAt` | `string \| null` | yes | When it was ready. |
| `firstLiveAt` | `string \| null` | yes | When it first went live. |

### `GET /v1/projects/{nodeId}/site/events`

Who published, went live, went back or took the app offline, and what Kipory's staff did, newest first. The app itself is `GET …/site`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `limit` | `integer` | no | How many to answer at most. |
| `after` | `string` | no | The page AFTER this row — pass back the `nextCursor` you were given. Refused together with `before`. |
| `before` | `string` | no | The page BEFORE this row — pass back the `prevCursor` you were given. Refused together with `after`. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `events` | `object[]` | yes | Newest first. |
| `nextCursor` | `string \| null` | yes | Pass back as `after` for the NEXT page along the list's own ordering. NULL means there is nothing further — a short page on its own does not mean the end. |
| `prevCursor` | `string \| null` | yes | Pass back as `before` for the page BEFORE this one. NULL means this is the first page. |
| `paging` | `null` | yes | Always null: the log is walked, never counted. |

Each item of `events`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The entry's id. |
| `kind` | `"published" \| "live" \| "offline" \| "blocked" \| "unblocked" \| "disabled" \| "enabled"` | yes | What happened. `blocked`, `unblocked`, `disabled` and `enabled` are Kipory's staff. |
| `number` | `integer \| null` | yes | The version it was about. |
| `actor` | `string` | yes | `user:<id>`, `key:<id>`, or `staff` for Kipory's own. |
| `reason` | `string \| null` | yes | Why, on a `blocked` entry; else null. |
| `at` | `string` | yes | When it happened. |

### `POST /v1/projects/{nodeId}/site/versions`

Start a version of the project's hosted app from the list of its files. Answers a link for each file Kipory does not hold yet; `PUT` them, then `POST …/site/versions/{number}/finish`. Nothing changes for visitors. Refused whole, before any upload, when a file or the folder breaks a rule (`SITE_VERSION_REFUSED`, `details.problems`) or the plan's storage cannot hold it (402). `kipory site publish <folder>` does all of it.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `files` | `object[]` | yes | Every file of the folder, `index.html` among them. The limits are the project's `site.*` limits. |
| `message` | `string` | no | What changed, for the list of versions. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `object` | yes | One published folder of files. |
| `uploads` | `object[]` | yes | The files Kipory does not hold yet, one entry for equal ones. Upload them all, then `POST …/site/versions/{number}/finish`. |

Each item of `uploads`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `sha256` | `string` | yes | Which bytes to send there. |
| `size` | `integer` | yes | How many bytes that is. |
| `url` | `string` | yes | `PUT` exactly those bytes here, with no other header. Works for an hour. |

### `POST /v1/projects/{nodeId}/site/versions/{number}/finish`

Check every uploaded file against the list and make the version ready: it gets its preview address, and can go live with `PATCH …/site`. The oldest versions past the 10 kept, or past the plan's storage, are deleted; never the live one. Finishing a ready version again answers it unchanged. Answers the app as it stands now.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |
| `number` | `integer` | yes | The version's number, as the start answered it. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `url` | `string \| null` | yes | The live address. Null where this Kipory hosts no apps, and then nothing can be published. |
| `state` | `"empty" \| "offline" \| "live" \| "blocked" \| "disabled"` | yes | `empty` before the first ready version; `offline` with none live; `blocked` or `disabled` by Kipory's staff, and then visitors get a notice whatever is live. |
| `live` | `integer \| null` | yes | The live version's number. |
| `version` | `integer` | yes | The lock: send it back on `PATCH …/site`. It moves when the live version changes and when staff act. 0 before the first publish. |
| `blocked` | `object \| null` | yes | Set while Kipory's staff keep the app from visitors. |
| `versions` | `object[]` | yes | Newest first: the last 10 ready ones, the live one, and those still uploading. |
| `usage` | `object` | yes | What the customer's plan includes and what is used of it. |
| `notice` | `"storage-nearly-full" \| "traffic-nearly-used" \| "traffic-used-up" \| null` | yes | What to act on: from 80% of an amount. `traffic-used-up`: pages answer a notice until the month ends or the plan grows; `/v1` goes on. |

Each item of `versions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `number` | `integer` | yes | The version's number, counted up from 1 in the project. |
| `status` | `"uploading" \| "ready"` | yes | `uploading` until its files were checked by `POST …/site/versions/{number}/finish`; then `ready`, and never changed again. |
| `live` | `boolean` | yes | Whether visitors get this version now. |
| `message` | `string \| null` | yes | What its publisher wrote. |
| `fileCount` | `integer` | yes | How many files it has. |
| `totalBytes` | `integer` | yes | Its files' sizes together. |
| `previewUrl` | `string \| null` | yes | This version's own address, once it is ready. Unlisted, not protected: anybody with the link opens it. It calls the project's live API and data. |
| `flags` | `string[]` | yes | What Kipory's staff looks at when it goes live: `password-field`, `known-brand:<name>`. Nothing waits for them. |
| `publishedBy` | `object` | yes | Who published it: a person or an API key. |
| `createdAt` | `string` | yes | When its publisher started it. |
| `finishedAt` | `string \| null` | yes | When it was ready. |
| `firstLiveAt` | `string \| null` | yes | When it first went live. |
