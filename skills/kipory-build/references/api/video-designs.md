<!-- generated: kipory-skills references · source: the deployment's route manifest and OpenAPI document · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Video designs

The looks of a project's videos. Kipory's AI writes a design from plain words and names its blanks; a step fills them with `video.render`. Writing one and changing one answer 202 at once and take minutes, so read the design until its version is `ready`.

Fields are listed one level deep with the text the API itself carries; a response field that is a list of objects also lists the fields of each item. The full shape of every request and response is `GET /v1/openapi.json` on the deployment you are building on, and it wins if the two disagree.

## Routes

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | [`/v1/video-designs`](#get-v1-video-designs) |  |
| `POST` | [`/v1/video-designs`](#post-v1-video-designs) |  |
| `GET` | [`/v1/video-designs/{key}`](#get-v1-video-designs-key) |  |
| `PATCH` | [`/v1/video-designs/{key}`](#patch-v1-video-designs-key) |  |
| `DELETE` | [`/v1/video-designs/{key}`](#delete-v1-video-designs-key) |  |
| `POST` | [`/v1/video-designs/{key}/tries`](#post-v1-video-designs-key-tries) |  |
| `GET` | [`/v1/video-designs/{key}/tries/{id}`](#get-v1-video-designs-key-tries-id) |  |
| `POST` | [`/v1/video-designs/{key}/use`](#post-v1-video-designs-key-use) |  |
| `POST` | [`/v1/video-designs/{key}/versions`](#post-v1-video-designs-key-versions) |  |

### `GET /v1/video-designs`

A project's video designs (`?project=<nodeId>`), each with its versions, the blanks a step fills and the flows that use it.

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `designs` | `object[]` | yes | The one changed last first. |

Each item of `designs`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The design's key: what a step's `design` names. |
| `title` | `string` | yes | What people call it. |
| `current` | `integer \| null` | yes | The version that videos are made with; null before one is ready. |
| `usedBy` | `object[]` | yes | The flows that make videos with it. |
| `versions` | `object[]` | yes | Newest first. |
| `createdAt` | `string` | yes | When its first version was asked for. |

### `POST /v1/video-designs`

Ask Kipory's AI for a new video design. It writes one, draws a sample and repairs what fails, which takes minutes and costs credits. Read the design until its version is `ready`; the first one is in use at once. A step makes videos with it: `video.render`.

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `request` | `string` | yes | What the video should look like and show, in your own words, and what changes from video to video. |
| `shape` | `"wide" \| "tall" \| "square"` | no | 1920 x 1080, 1080 x 1920 or 1080 x 1080. |
| `seconds` | `integer` | no | How long every video is. |
| `title` | `string` | yes | What you call it, such as `Weekly report`. |
| `key` | `string` | no | Left out, it is made from the title. |

**Response `202`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The design's key: what a step's `design` names. |
| `number` | `integer` | yes | The version being written; it takes minutes. |

### `GET /v1/video-designs/{key}`

One video design, with its versions.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The design's key: what a step's `design` names. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The design's key: what a step's `design` names. |
| `title` | `string` | yes | What people call it. |
| `current` | `integer \| null` | yes | The version that videos are made with; null before one is ready. |
| `usedBy` | `object[]` | yes | The flows that make videos with it. |
| `versions` | `object[]` | yes | Newest first. |
| `createdAt` | `string` | yes | When its first version was asked for. |

Each item of `usedBy`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The flow's id. |
| `label` | `string` | yes | The flow's name. |

Each item of `versions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `number` | `integer` | yes | Its number, counted from 1. |
| `status` | `"writing" \| "ready" \| "failed"` | yes | Only a `ready` one can be put in use. |
| `request` | `string` | yes | What was asked for. |
| `from` | `integer \| null` | yes | The version it changed, if any. |
| `width` | `number \| null` | yes | In pixels. |
| `height` | `number \| null` | yes | In pixels. |
| `seconds` | `number \| null` | yes | How long its videos are. |
| `blanks` | `object[]` | yes | What a step's `values` fill, by the blank's key. |
| `sampleValues` | `object` | yes | The made-up values its sample shows, by the blank's key. |
| `sampleUrl` | `string \| null` | yes | The sample video. The address ends in 6 h. |
| `posterUrl` | `string \| null` | yes | A picture of it. The address ends in 6 h. |
| `problem` | `string \| null` | yes | Why it `failed`, in words for the person who asked. |
| `createdBy` | `object` | yes | Who asked for it. |
| `createdAt` | `string` | yes | When it was asked for. |

### `PATCH /v1/video-designs/{key}`

Rename a video design. Its key stays.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The design's key: what a step's `design` names. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `title` | `string` | yes | The new title. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The design's key: what a step's `design` names. |
| `title` | `string` | yes | What people call it. |
| `current` | `integer \| null` | yes | The version that videos are made with; null before one is ready. |
| `usedBy` | `object[]` | yes | The flows that make videos with it. |
| `versions` | `object[]` | yes | Newest first. |
| `createdAt` | `string` | yes | When its first version was asked for. |

Each item of `usedBy`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The flow's id. |
| `label` | `string` | yes | The flow's name. |

Each item of `versions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `number` | `integer` | yes | Its number, counted from 1. |
| `status` | `"writing" \| "ready" \| "failed"` | yes | Only a `ready` one can be put in use. |
| `request` | `string` | yes | What was asked for. |
| `from` | `integer \| null` | yes | The version it changed, if any. |
| `width` | `number \| null` | yes | In pixels. |
| `height` | `number \| null` | yes | In pixels. |
| `seconds` | `number \| null` | yes | How long its videos are. |
| `blanks` | `object[]` | yes | What a step's `values` fill, by the blank's key. |
| `sampleValues` | `object` | yes | The made-up values its sample shows, by the blank's key. |
| `sampleUrl` | `string \| null` | yes | The sample video. The address ends in 6 h. |
| `posterUrl` | `string \| null` | yes | A picture of it. The address ends in 6 h. |
| `problem` | `string \| null` | yes | Why it `failed`, in words for the person who asked. |
| `createdBy` | `object` | yes | Who asked for it. |
| `createdAt` | `string` | yes | When it was asked for. |

### `DELETE /v1/video-designs/{key}`

Delete a video design with all its versions. Refused while a flow makes videos with it. The videos made with it stay.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The design's key: what a step's `design` names. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `deleted` | `true` | yes | Always `true` — the route answers 200 only on success. |
| `id` | `string` | yes | The key of the design that was removed. |

### `POST /v1/video-designs/{key}/tries`

Draw a design with values of your own, to see how it copes. Nothing is saved in the project.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The design's key: what a step's `design` names. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `number` | `integer` | no | The one in use when left out. |
| `values` | `object` | yes | Your own texts, numbers and lists, by the blank's key. What you leave out keeps the sample's value; pictures and sounds always do. |

**Response `202`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | Read it until it is done. |

### `GET /v1/video-designs/{key}/tries/{id}`

Whether a try is drawn, and its video.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The design's key: what a step's `design` names. |
| `id` | `string` | yes | The try's id. |

**Query**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `status` | `"working" \| "ready" \| "failed"` | yes | Ask again while it is `working`. |
| `url` | `string \| null` | yes | The video, once ready. The address ends in 6 h. |
| `problem` | `string \| null` | yes | Why it failed. |

### `POST /v1/video-designs/{key}/use`

Make videos with this version from now on. A flow's `values` must fill its blanks, so compare them first when they changed.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The design's key: what a step's `design` names. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `number` | `integer` | yes | A `ready` version. |

**Response `200`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The design's key: what a step's `design` names. |
| `title` | `string` | yes | What people call it. |
| `current` | `integer \| null` | yes | The version that videos are made with; null before one is ready. |
| `usedBy` | `object[]` | yes | The flows that make videos with it. |
| `versions` | `object[]` | yes | Newest first. |
| `createdAt` | `string` | yes | When its first version was asked for. |

Each item of `usedBy`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | `string` | yes | The flow's id. |
| `label` | `string` | yes | The flow's name. |

Each item of `versions`:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `number` | `integer` | yes | Its number, counted from 1. |
| `status` | `"writing" \| "ready" \| "failed"` | yes | Only a `ready` one can be put in use. |
| `request` | `string` | yes | What was asked for. |
| `from` | `integer \| null` | yes | The version it changed, if any. |
| `width` | `number \| null` | yes | In pixels. |
| `height` | `number \| null` | yes | In pixels. |
| `seconds` | `number \| null` | yes | How long its videos are. |
| `blanks` | `object[]` | yes | What a step's `values` fill, by the blank's key. |
| `sampleValues` | `object` | yes | The made-up values its sample shows, by the blank's key. |
| `sampleUrl` | `string \| null` | yes | The sample video. The address ends in 6 h. |
| `posterUrl` | `string \| null` | yes | A picture of it. The address ends in 6 h. |
| `problem` | `string \| null` | yes | Why it `failed`, in words for the person who asked. |
| `createdBy` | `object` | yes | Who asked for it. |
| `createdAt` | `string` | yes | When it was asked for. |

### `POST /v1/video-designs/{key}/versions`

Ask Kipory's AI to change a video design. It writes a new version, which takes minutes and costs credits; videos are made with the one in use until you put the new one in use.

**Path parameters**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The design's key: what a step's `design` names. |

**Request body**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `project` | `string` | yes | Node id of the project. |
| `request` | `string` | yes | What should change, in your own words. |
| `from` | `integer` | no | The version to change; the one in use when left out. |

**Response `202`**

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `key` | `string` | yes | The design's key: what a step's `design` names. |
| `number` | `integer` | yes | The version being written; it takes minutes. |
