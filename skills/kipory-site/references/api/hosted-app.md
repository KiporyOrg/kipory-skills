<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# A project's hosted app

The static web app a builder publishes and Kipory serves at the project's own web address: its versions, the publish in three calls (send the list, upload what is missing, finish), the switch of the live version, and who did what. `kipory site` makes these calls.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/projects/{nodeId}/app`](#get-v1-projects-nodeid-app) |  |
| `GET` | [`/v1/projects/{nodeId}/site`](#get-v1-projects-nodeid-site) |  |
| `PATCH` | [`/v1/projects/{nodeId}/site`](#patch-v1-projects-nodeid-site) |  |
| `GET` | [`/v1/projects/{nodeId}/site/events`](#get-v1-projects-nodeid-site-events) |  |
| `POST` | [`/v1/projects/{nodeId}/site/versions`](#post-v1-projects-nodeid-site-versions) |  |
| `POST` | [`/v1/projects/{nodeId}/site/versions/{number}/finish`](#post-v1-projects-nodeid-site-versions-number-finish) |  |

### `GET /v1/projects/{nodeId}/app`

What the project's people open: its landing page, its web app and its admin, whether each is on, who makes it and where it opens. A new project has none. Own files are switched with `PATCH …/site` and published with `POST …/site/versions`; pages by Kipory are the document's `ui` section.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `integer` | yes | The lock: send it back on `PATCH …/site`. One for both parts. It moves when a live version changes, a part is switched on or off, and when staff act. 0 before the first publish. |
| `landing` | `object` | yes | The page at the project's main address, for anyone. |
| `web` | `object` | yes | The app the project's users open. |
| `admin` | `object` | yes | The pages at `/admin`, for the project's team. |

### `GET /v1/projects/{nodeId}/site`

The project's own files, as its web app or, with `part=landing`, its landing page: the address, the live version, those kept to go back to, and what the customer's plan includes. To publish, `POST …/site/versions`; to go live, back or offline, `PATCH …/site`; who did what, `GET …/site/events`.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `part` | `"app" \| "landing"` | no | The web `app`, or the `landing` page. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `part` | `"app" \| "landing"` | yes | Which of the project's own files this is about: the web `app`, or the `landing` page. Each has its own live version. |
| `on` | `boolean` | yes | Whether this part is the project's own files. Switched off, its versions and the one that was live are kept. |
| `url` | `string \| null` | yes | The live address. A landing page has the project's main one, and beside it the web app is at its own, `app--` before it. Null where this Kipory hosts no apps, and then nothing can be published. |
| `state` | `"empty" \| "offline" \| "live" \| "off" \| "blocked" \| "disabled"` | yes | `empty` before the first ready version; `offline` with none live; `off` when the part was switched off; `blocked` or `disabled` by Kipory's staff, and then visitors get a notice whatever is live. |
| `live` | `integer \| null` | yes | The number of the version visitors get now. |
| `version` | `integer` | yes | The lock: send it back on `PATCH …/site`. One for both parts. It moves when a live version changes, a part is switched on or off, and when staff act. 0 before the first publish. |
| `blocked` | `object \| null` | yes | Set while Kipory's staff keep the app from visitors. |
| `versions` | `object[]` | yes | This part's, newest first: the last 10 ready ones, the live one, and those still uploading. |
| `usage` | `object` | yes | What the customer's plan includes and what is used of it. |
| `notice` | `"storage-nearly-full" \| "traffic-nearly-used" \| "traffic-used-up" \| null` | yes | What to act on: from 80% of an amount. `traffic-used-up`: pages answer a notice until the month ends or the plan grows; `/v1` goes on. |

Each item of `versions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `number` | `integer` | yes | The version's number, counted up from 1 in the project, over both parts. |
| `part` | `"app" \| "landing"` | yes | What it is a version of: the web `app`, or the `landing` page. |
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

Make a ready version the one visitors get, an earlier one to go back, or take the part offline with `live: null`. `on` switches the whole part off and keeps its versions, or back on. Visitors get it a second or two later. Answers the part as it stands now.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `version` | `integer` | yes | The site's `version` you read (409 when it moved since). |
| `part` | `"app" \| "landing"` | no | Which part to change: the web `app`, or the `landing` page. |
| `live` | `integer \| null` | no | The version visitors get from now on, an earlier one to go back; null takes the part offline. A part that was off is switched on by it. |
| `on` | `boolean` | no | False switches the part off and keeps its versions: without a landing page the main address goes to the web app, and without own files to the pages by Kipory. True brings it back as it was; it can be said before the first publish, with `version` 0. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `part` | `"app" \| "landing"` | yes | Which of the project's own files this is about: the web `app`, or the `landing` page. Each has its own live version. |
| `on` | `boolean` | yes | Whether this part is the project's own files. Switched off, its versions and the one that was live are kept. |
| `url` | `string \| null` | yes | The live address. A landing page has the project's main one, and beside it the web app is at its own, `app--` before it. Null where this Kipory hosts no apps, and then nothing can be published. |
| `state` | `"empty" \| "offline" \| "live" \| "off" \| "blocked" \| "disabled"` | yes | `empty` before the first ready version; `offline` with none live; `off` when the part was switched off; `blocked` or `disabled` by Kipory's staff, and then visitors get a notice whatever is live. |
| `live` | `integer \| null` | yes | The number of the version visitors get now. |
| `version` | `integer` | yes | The lock: send it back on `PATCH …/site`. One for both parts. It moves when a live version changes, a part is switched on or off, and when staff act. 0 before the first publish. |
| `blocked` | `object \| null` | yes | Set while Kipory's staff keep the app from visitors. |
| `versions` | `object[]` | yes | This part's, newest first: the last 10 ready ones, the live one, and those still uploading. |
| `usage` | `object` | yes | What the customer's plan includes and what is used of it. |
| `notice` | `"storage-nearly-full" \| "traffic-nearly-used" \| "traffic-used-up" \| null` | yes | What to act on: from 80% of an amount. `traffic-used-up`: pages answer a notice until the month ends or the plan grows; `/v1` goes on. |

Each item of `versions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `number` | `integer` | yes | The version's number, counted up from 1 in the project, over both parts. |
| `part` | `"app" \| "landing"` | yes | What it is a version of: the web `app`, or the `landing` page. |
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

Who published, went live, went back, took a part offline or switched it on or off, and what Kipory's staff did, newest first. The app itself is `GET …/site`.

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
| `kind` | `"published" \| "live" \| "offline" \| "on" \| "off" \| "blocked" \| "unblocked" \| "disabled" \| "enabled"` | yes | What happened. `blocked`, `unblocked`, `disabled` and `enabled` are Kipory's staff. |
| `part` | `"app" \| "landing" \| null` | yes | The part it was about; null when it was the whole app. |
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
| `part` | `"app" \| "landing"` | no | What the folder is: the web `app`, or the `landing` page, which opens at the project's main address. |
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

Check every uploaded file against the list and make the version ready: it gets its preview address, and can go live with `PATCH …/site`. The oldest versions past the 10 kept, or past the plan's storage, are deleted; never a live one. Finishing a ready version again answers it unchanged. Answers its part as it stands now.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `nodeId` | `string` | yes | The project's id — its node in the org tree, as `POST /v1/projects` answered it. |
| `number` | `integer` | yes | The version's number, as the start answered it. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `part` | `"app" \| "landing"` | yes | Which of the project's own files this is about: the web `app`, or the `landing` page. Each has its own live version. |
| `on` | `boolean` | yes | Whether this part is the project's own files. Switched off, its versions and the one that was live are kept. |
| `url` | `string \| null` | yes | The live address. A landing page has the project's main one, and beside it the web app is at its own, `app--` before it. Null where this Kipory hosts no apps, and then nothing can be published. |
| `state` | `"empty" \| "offline" \| "live" \| "off" \| "blocked" \| "disabled"` | yes | `empty` before the first ready version; `offline` with none live; `off` when the part was switched off; `blocked` or `disabled` by Kipory's staff, and then visitors get a notice whatever is live. |
| `live` | `integer \| null` | yes | The number of the version visitors get now. |
| `version` | `integer` | yes | The lock: send it back on `PATCH …/site`. One for both parts. It moves when a live version changes, a part is switched on or off, and when staff act. 0 before the first publish. |
| `blocked` | `object \| null` | yes | Set while Kipory's staff keep the app from visitors. |
| `versions` | `object[]` | yes | This part's, newest first: the last 10 ready ones, the live one, and those still uploading. |
| `usage` | `object` | yes | What the customer's plan includes and what is used of it. |
| `notice` | `"storage-nearly-full" \| "traffic-nearly-used" \| "traffic-used-up" \| null` | yes | What to act on: from 80% of an amount. `traffic-used-up`: pages answer a notice until the month ends or the plan grows; `/v1` goes on. |

Each item of `versions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `number` | `integer` | yes | The version's number, counted up from 1 in the project, over both parts. |
| `part` | `"app" \| "landing"` | yes | What it is a version of: the web `app`, or the `landing` page. |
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
