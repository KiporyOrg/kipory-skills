<!-- generated: kipory-skills references · source: the deployment's capability packs (`GET /v1/capability-packs`) · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Capability pack — Planning protocol

> **Source of truth for facts:** this pack is a protocol, not a reference. Every capability it
> names belongs to another pack, and every fact belongs to the live system. Do not restate
> capability detail here — link to it.

## What it is

The walk from a product idea to a **build sheet**: a complete, reviewable statement of everything
that will exist in a Kipory project, with each line marked buildable-as-configuration or
needs-software-written.

Every other pack is indexed by capability, which assumes you already know which capability you
want. This one runs the other direction — from an idea to the primitives it decomposes into.

What a build sheet states is what Kipory runs for the idea: the processes it runs (flows), the data it
keeps (tables), and the entry points the outside uses (endpoints, tools, triggers, schedules). A
frontend that runs elsewhere, such as a mobile app, is a client of what the project exposes and is not
on the build sheet. The
walk below is in dependency order — records before processing, because a flow reads and writes
typed records — not in order of importance; the processes are the idea.

A web frontend can still be Kipory's to serve: pages stated in the document's `ui` section, or a
**hosted app**, the folder of files a static web app's build writes, published to
`/v1/projects/{nodeId}/site` and served at an address of the project's own with the API and sign-in
beside it. Its code is the builder's, so on the sheet it is one line saying which of the two it is.

## When you need it

At the start, once, before authoring anything. Skip it and the usual failure is not a wrong
decision but an invisible one: a step nobody decided, discovered after three other things were
built on top of it.

---

## Rule 0 — judgment from memory, facts from the live system

You may carry the **shape** of Kipory without looking anything up: what composes with what, what
the invariants are, what is expensive. You may **not** produce a fact from memory.

Before naming a function in a build sheet, confirm it against `GET /v1/functions`. Before naming a
route or an error code, confirm it against `GET /v1/openapi.json`. Both answer for the deployment
you are actually building on, which is the entire point — a pack can only tell you how to think,
never what currently exists.

This is not caution for its own sake. A snapshot of the function catalog once went on naming a key
after the running deployment had already merged it into another key; the plan built on
it burned real calls before anyone noticed. **A remembered function key is not admissible in a
build sheet.**

**Read the whole catalog, never a keyword filter.** The first real run of this protocol searched
the catalog for the words it expected — "twitter", "rss" — reported the filtered view as
confirmed, and missed `url.scrape` entirely. A filter encodes what you already believe; the
catalog's job is to show you what you did not think to ask for. Read the full key list first, then
the entries that matter.

## Rule 1 — the build sheet is for a human to reject

The build sheet is a conversational artifact: prose for a person to read and say no to. It has no
schema and no validator, and it is not what the platform runs.

What the platform runs is a project document (capability pack `project-document` — `GET /v1/capability-packs/project-document`) — the same project, stated
as one key-addressed file. When the sheet is accepted, write the document it describes and
**plan it** (`POST /v1/projects/{nodeId}/document/plan?basedOn=<your read>`). The plan response is
the second moment a person can say no, and a better-informed one: it lists every row that would
be created, changed (field by field) and removed, every refusal on the path that caused it, what
someone else changed after your read (`moved`), how the flows' health moves, and what the change
does to stored data. Nothing has been written when they read it; the apply takes that plan's
`planId` and a note saying why.

What makes that safe: **there is no privileged path.** Applying a document is ordinary design semantics — every row goes through the same write a
person makes by hand, with the same refusals — composed into one transaction. Nothing a document
can do is something the row API cannot, and nothing runs a plan that a person has not seen.

## Rule 2 — ask only what changes the build

The walk has eight steps and most ideas leave several empty. Ask the questions whose answers
change what gets built; infer the rest, and show the inferences in the sheet, where they are cheap
to correct. A question whose every answer produces the same build sheet is a question you already
answered.

## Rule 3 — an empty step is a decision

A step with nothing in it is recorded as **"none, because…"**, never omitted. An omitted step and
a forgotten one are indistinguishable to the reader, and the reader is the person you need to
catch your mistake.

## Rule 4 — a `code` row is earned, and so is a service of your own

The catalog lists functions one at a time, and most outcomes are several of them together with a
table and a schedule. So a missing function is not a missing capability. Before a row is marked
`code`, or a part of the product is placed in a service outside Kipory:

1. **Start from the outcome**, in the user's words, not from the component you would have built.
   "Finishes after the person closed the browser" is an outcome; "a job queue" is a component.
2. **Try to compose it.** Work that outlives one run is records that hold progress plus runs that
   each read what is left: on a clock for everyone, or once per person with
   `flow.start-per-person`. Something larger than one value is many records, read back in order.
   Publishing once is a `record.update` after the counts are checked.
3. **Run the smallest probe that could change the answer** on the live project: a short document,
   planned, applied and called. A probe settles what reading cannot.
4. **Read each limit for what it bounds** — one value, one record, one run or the project
   (Limits (capability pack `limits` — `GET /v1/capability-packs/limits`)). A limit on one value is not a limit on the job.
5. **Name the unmet condition** in one sentence. That sentence is the row's note.
6. **Ask the same proof of the alternative.** A service of your own has to be run, paid for and
   kept; say which requirement forces it.

And one for later: **when a requirement is dropped, walk the sheet again.** A decision outlives
the constraint that justified it unless someone goes back for it. The same holds when Kipory is
raised after a design already exists: plan from the outcomes, list the constraints that design
carries, and ask which of them the person still needs.

---

## The walk

### 1 — Project

Does the project exist? If not, that is turn zero. If it does, record its **id** — the `id` the
create answered. An API key reads it from `GET /v1/grant`: the `id` of `node` when the key was granted at
the project, otherwise one of `projects`. Every route takes that one id.

→ Project provisioning (capability pack `project-provisioning` — `GET /v1/capability-packs/project-provisioning`)

### 2 — Records

What _things_ exist here? Each becomes a **table**: a type plus a descriptor. For each,
decide what fields it carries, whether records are authored by people or produced by the system,
and whether it has a processing flow or is born ready.

This step usually dominates the sheet, and every later step inherits its mistakes.

→ Tables & types (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`)

### 3 — Processing

What happens to those records? Each pipeline becomes a **flow** of **steps**, in the order they
run; an action is the step that runs an existing **function**, and `if`, `each`, `repeat`,
`parallel` and `try` blocks hold the rest.

The decisive question is whether every action maps to a function that already exists — confirmed
live, per Rule 0. A step with no function is not automatically impossible, but it is the moment to
read Limits (capability pack `limits` — `GET /v1/capability-packs/limits`) before going further.

Calling an outside service that has no function of its own is still configuration when it has an
HTTP API and a static key: a `url.fetch` step reads from it, a `url.send` step tells it something
(staged once per run, delivered after the run has saved, its answer never seen by the flow), and
the key is a **secret** row of type `http_credential` that the step names. A request signed
with a private key or needing a token exchanged first, or a write whose answer the flow needs, is
a `code` row; a body signed with a shared secret is `url.send`'s `sign` setting.

**Can the steps be written down?** A flow's steps are fixed when you write them. Where the next step
depends on what the last one found, or a person asks for things in their own words, the row is an
**agent**: a model that works in turns with flows of the project as its tools. It stands beside the
project's pages for the people signed in there (`ui.assistant`), or works on a job that a flow gives it
(`agent.start`) and hands its result to another flow. Its tools are flow rows of this step. State on the
sheet what it may do by itself, what it asks first, and what it must never do. An agent costs more than
a flow that does the same work, so do not choose one for steps you can name.

→ Flows & steps (capability pack `flows-and-actions` — `GET /v1/capability-packs/flows-and-actions`) · Project document (capability pack `project-document` — `GET /v1/capability-packs/project-document`) · Limits (capability pack `limits` — `GET /v1/capability-packs/limits`)

### 4 — Exposure

What can the outside world call? Each answer becomes a **dynamic endpoint** over a flow — sync,
async or streaming — plus the auth that reaches it. Should Claude, ChatGPT or another AI app use the
product too? The same flow is then also a **tool**: a name and a description, no route.

Will people open it in a browser? Then the project carries its own **pages**: the document's `ui`
section, drawn by the platform on the project's host. `ui: {}` derives them from the endpoints;
`ui.automatic` changes a setting on one of them, and a written page can stand beside the rest. Where
the frontend has code of its own, a **hosted app** serves its files beside the API and sign-in, and a
**landing page** of the project's own files can stand in front of either. Say whether sign-up is open or by invitation only.

→ Anatomy of a dynamic endpoint (capability pack `api-endpoints-anatomy` — `GET /v1/capability-packs/api-endpoints-anatomy`)

### 5 — Classification and linking

Do records need filing under a list of terms (**vocabularies**: the table says from which fields), or linking
to each other with typed links (**relations**, each stated from a table's field to a table)? Both are frequently "none" —
say so explicitly. Look first for the ones in disguise: a table of tags, categories or topics, with
merging, nesting or renaming of its own, is a vocabulary; a field that holds another record's id is a
relation. For each vocabulary, state its first terms with what each `means`, whether it may `grow`, its
`size`, and who answers the names that wait.

→ Vocabularies (capability pack `vocabularies` — `GET /v1/capability-packs/vocabularies`) · Relations & links (capability pack `relations-and-links` — `GET /v1/capability-packs/relations-and-links`)

### 6 — Time and reaction

What starts a flow when nobody calls it? Three answers, and each is a row:

- on a clock — a **schedule** bound to a flow;
- when an event is recorded in the project — a **trigger** on that event;
- when something arrives from outside — a trigger that **watches** it; the thing watched is a
  **source**, which writes events, and the trigger holds it.
  `GET /v1/sources/providers` says which providers this deployment accepts
  (`availability: available`); today a Telegram channel and an inbound **webhook**, whose
  sender signs its calls and may post any JSON. A sender that cannot sign, but can send
  `Authorization: Bearer <a project key>` and a body of exactly the fields the flow declares,
  calls an endpoint instead (step 4).

→ Schedules (capability pack `schedules` — `GET /v1/capability-packs/schedules`) · Triggers (capability pack `triggers` — `GET /v1/capability-packs/triggers`) · Sources (capability pack `sources` — `GET /v1/capability-packs/sources`)

### 7 — Signals

Does anything need to report progress or fan-out, to a UI, a subscriber, or an operator? Each
becomes a registered **event**.

→ Events (capability pack `events` — `GET /v1/capability-packs/events`)

### 8 — Correctness

What does "working" mean for each flow? Each answer becomes a case in the flow's **contract
suite** — an eval suite with no scorer flows: a stored input plus assertions, re-run after every
edit. Where the answer is a matter of degree rather than pass/fail, the suite gains a **scorer
flow** instead.

Do not skip this because the project is small. It is what makes the plan checkable rather than
merely written, and the assertions are the only part that survives a later rewrite.

→ Eval suites (capability pack `evals` — `GET /v1/capability-packs/evals`)

---

## The build sheet

One row per object to be built:

| Step | Primitive | Name | Disposition | Notes |
| ---- | --------- | ---- | ----------- | ----- |

- **Step** — which of the eight produced it.
- **Primitive** — table, type, query, selection, search profile, flow, step, agent, skill, harness,
  endpoint, tool, page, hosted app, schedule, trigger (and what it watches), vocabulary, relation, event, project-config namespace, secret,
  task-model binding, eval suite, eval case.
  ⚠️ Four of those are easy to leave out of a sheet and expensive to discover later: a
  table that must be searched another way than the default (another model or split, or keywords only)
  needs a **search profile** of its own to name, a flow calling a paid
  web vendor, or any outside API through `url.fetch` or `url.send`, may need a **secret**, a
  threshold you will want to tune belongs in a **project-config namespace** rather than baked into a
  flow, and the **eval cases** of step 8 are the only part of a plan that survives a later rewrite.
  A fifth is a fact to read rather than a row to invent: a model step inherits its model through a
  task, and `GET /v1/nodes/{nodeId}/task-models` says, per task, whether that model is `callable` on
  this deployment — a task that is not needs a **task-model binding** row.
- **Name** — what it will be called.
- **Disposition** — **`seed`** (design-API configuration, you can build it now) or **`code`**
  (software has to be written: either a platform capability Kipory does not have, or a service of
  your own that Kipory calls).
- **Notes** — for a `seed` row, the function keys or type that matter. For a `code` row, what
  would have to exist and the unmet condition Rule 4 asks for: what was composed or probed, and
  the one sentence that is still not satisfied.

Follow the table with:

1. **Empty steps**, each with its "none, because…".
2. **Open questions** the walk could not close.
3. **The `code` total.** This is the number that makes the plan real. Most of a Kipory project is
   configuration; the `code` rows are where the engineering risk actually lives, and surfacing
   them is the point of the exercise.

## After the build sheet

The sheet is delivered in the conversation. Nothing on the platform stores a plan, so nothing is
left behind when one is rejected — which is what makes rejecting a plan cheap, and why it is worth
writing one before building.

Once it is accepted, the next artifact is the project document (capability pack `project-document` — `GET /v1/capability-packs/project-document`) it
describes, planned before it is applied. A plan writes nothing either, so it is as cheap to reject
as the sheet was.

## Related

- README (capability pack `readme` — `GET /v1/capability-packs/readme`) — the capability index, for when you already know what you need.
- Limits (capability pack `limits` — `GET /v1/capability-packs/limits`) — read before committing to any step-3 decomposition.
