<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `flow.start-per-person` — Start a flow for each person

Run a flow once for each person, as that person.

Each run acts for its person; the project pays. They start once this run saves; a failed run starts nobody.

- **Group:** run · **Phase:** `inline` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — Each run stages its own start, so a new run starts everyone's runs again.
- **I/O:** `people and inputs` → `kipory.PeopleStartResult`
- **Also found as:** for each person, run for everyone, per user, start flow for people, everyone's own run
- **Reads:** The people, from `people`, and what every run starts with, from `inputs`. A run that acts for a person, or a set over the limit, fails the step. _(shape hint: `people and inputs`)_
- **Emits:** A `kipory.PeopleStartResult` — how many people the start named. A preview starts nobody and says how many it would have.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `flow` | string | yes | — | The key of the flow each person's run runs, like `daily-digest`. ⚠️ The flow's key (kebab, like `daily-digest`), as `flow.invoke` names it. |
| `inputs` | object | no | `{}` | Each input's value: a slot path, fixed value or expression. |
| `people` | union | yes | — | Whose runs to start. ⚠️ Only from a run that acts for nobody — a schedule, trigger or API key; started runs cannot start more. |

### `people` — one of

**`kind: project`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `project` | yes | — | The project's people; its test users only while `testUsersInStarts` is on. |

**`kind: linked`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `linked` | yes | — | The people who own a record linked to one record. |
| `relationId` | string | yes | — | The relation from the people's records, its near end, to the record. |
| `recordId` | string | yes | — | The id of the record the people link to. |

**`kind: list`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `list` | yes | — | A list of people an earlier step produced. |
| `userIds` | string | yes | — | A list of person ids; ids outside the project are dropped. |

**`kind: with-key`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `kind` | `with-key` | yes | — | The people who stored a working key of their own. |
| `key` | string | yes | — | The key's name in `requires.personKeys`, as the steps' `secret` names it. |

## Worked example

Every morning a schedule starts the digest flow once for each person, so each person's digest is their own record.

#### Everyone in the project

Three people, so three runs start once this run is saved.

Reads `object` → emits `kipory.PeopleStartResult` · 1 in → 1 out

Step settings (`with`):

```json
{
  "flow": "daily-digest",
  "inputs": {
    "firedAt": "schedule.firedAt"
  },
  "people": {
    "kind": "project"
  }
}
```

Input:

```
{
  "firedAt": "2026-10-12T07:00:00Z"
}
```

Output:

```
{
  "people": 3
}
```

#### The followers of a feed

Two people follow the feed, so two runs start.

Reads `object` → emits `kipory.PeopleStartResult` · 1 in → 1 out

Step settings (`with`):

```json
{
  "flow": "new-item-alert",
  "inputs": {
    "feed": "feed"
  },
  "people": {
    "kind": "linked",
    "relationId": "rel_follows",
    "recordId": "feed.recordId"
  }
}
```

Input:

```
{
  "recordId": "f81c2a9d0e44"
}
```

Output:

```
{
  "people": 2
}
```
