---
name: kipory-plan
description: Turn a product idea into a Kipory build sheet before anything is authored — every table, type, flow, step, endpoint, page, agent, vocabulary, relation, schedule, trigger, source, event, secret and eval that will exist, each marked buildable-as-configuration or needs-software-written — and stop for the human to reject it cheaply. Use when the user describes what they want to build rather than which call to make, asks whether Kipory can do something, or wants an existing project to grow a new capability (plan it here, then read kipory-evolve before changing what is live). Then kipory-build writes the accepted sheet as one project document and plans it. Not for a single endpoint or flow the user has already specified (kipory-build, kipory-expose).
license: MIT
---

# Plan a project

**This skill is a pointer, not a copy.** The eight-step protocol is served by the deployment you are building on — `references/packs/planning-protocol.md`, live at `GET /v1/capability-packs/planning-protocol` — and that is where it must stay: a second copy would drift toward whichever deployment happened to be in front of the person who wrote it. What this file adds is the order of reads, the three rules agents skip, and a worked build sheet to imitate. The fact most people get wrong: **nothing on the platform stores or executes a build sheet.** It is prose, delivered in the conversation, for a person to say no to. What the platform runs is the **project document** the accepted sheet describes — the same project as one name-addressed file — and it is planned (`POST /v1/projects/{nodeId}/document/plan`) before it is applied. The plan is the second moment a person can say no, and a better-informed one: every row that would be created, changed and removed, every refusal on the path that caused it, and what the change does to stored data, with nothing written. Applying it is ordinary design semantics — every row goes through the same write a person makes by hand, composed into one transaction. There is no privileged path.

## Before the first call

- `kipory-connect` has run: you hold the base URL, a live key and the project's id (from `GET /v1/grant`), and you know whether the project exists.
- If a design for this product already exists (a stack, an architecture, a spec written before Kipory was considered), read `kipory-fit`'s "Arriving late" first. Plan from the outcomes, not from that design's components.
- Read `kipory-connect`'s `references/packs/limits.md` **before decomposing anything**. It is long, so read its headings and the rows your idea touches, each for what it bounds (one value, one record, one run or the project). It is the difference between a plan that can be built and one that dead-ends after three days of work.

## A small product: the short plan

Take this path when the idea needs **at most two tables on a new project** and nothing on this list: an agent, search, a vocabulary, links between records, a schedule or trigger, files, payments, an outside service. A form whose answers a team reads, with a model step that labels them, is one. Skip the sequence below, the eight-step protocol, the limits page and the example sheet.

1. **Read little.** `kipory-connect` holds the document format and every function. Add only the page a part needs: `kipory-ui`'s `references/management-ui.md` for pages the team opens, `references/forms-and-actions.md` there for a form, `kipory docs text.decide` for a pick from a list.
2. **Write the plan in the chat**, in the user's words, about fifteen lines: what is stored (each field, each list's values), what each person can do and where, what runs in between, and what it will not do.
3. **Ask with it only what changes the build**, each question with your recommendation: who may see or send what (anyone, signed-in users, the team); a daily spending limit when anyone may start a paid step; what happens to a record when the model does not answer; whether a sender sees the result.
4. **Stop for the yes.** Then write the document and its checks, and `kipory ship --check` it. Its plan still shows every row and warning: read each one, and stop again when it removes something or differs from what was agreed.
5. **Close with the note below.**

The moment the idea grows past that list, or the project already holds records or callers, change to the sequence.

## The sequence

1. **Fetch the protocol** — the eight-step walk, the five rules, and the build-sheet shape.
2. **If the project exists, read what it already has**: `GET /v1/bootstrap?project={nodeId}`. A plan that re-authors an existing table is wrong before it starts.
3. **Read the whole function catalog** — `kipory-build`'s `references/functions/README.md`, or `GET /v1/functions` — before step 3 of the walk, not a filtered view. A keyword search encodes what you already believe. The first recorded run of this protocol searched for the words it expected, missed a function entirely, and turned what should have been a `seed` row into a `code` row.
4. **Fetch the pack each step points at, when you reach that step** — not all of them up front.
5. **Confirm every fact live** — function keys from `GET /v1/functions`, routes and shapes from `GET /v1/openapi.json`, on this deployment. This is Rule 0 and it is not optional. Models are facts too: `GET /v1/nodes/{nodeId}/task-models` at the project's id lists the task each model step will inherit its model through, and a row with `callable: false` fails every step on that task. Put a binding row in the sheet for each such task the plan uses (`kipory-build`'s `references/models.md`).
6. **Emit the build sheet, then stop.**
7. **When it is accepted, write the document and plan it** — `kipory-build` owns how (its
   `references/packs/project-document.md`: keys not ids, a partial document leaves the rest
   untouched, absence never deletes). **Show the plan, and stop again.** A plan writes nothing,
   so it is as cheap to reject as the sheet was.
8. **Apply it only after the plan was read** — one transaction, however many rows. A project
   that does not exist yet can be created from the document in one call (`POST /v1/projects`
   with `document`): a refused document leaves no project behind.

## The closing note

Every build, small or large, ends with a note to the user, because they agreed to a plan and you settled the rest. Write it in their words, with no key of a flow or a field name, and keep to what is true of this build:

- **What works, and where**: each address they can open or call, and what you proved by calling it.
- **What I chose for you**: each choice they did not make, its value and how to change it. Look for these: who can sign in or sign up; what a visitor with no account can do; the daily spending limit and what happens past it; what is saved when the model fails; the model used and roughly what one call costs; how long anything is kept; the names and lists you wrote yourself.
- **What is not protected or not built**: no spam check on a public form, no email when something arrives, no way to delete a record, a plain address that answers an error because the users' pages are off.
- **What I did not check**: anything you could not run, such as a page seen signed in, or the spending limit being reached.
- **What only you can do**: invite a teammate (in the Kipory app: your account, the organization, **Invite**; an API key cannot), sign in once and open the team's pages, add credits.

Leave out a line that has nothing to say. Never call something checked that you only planned.

## Three the protocol states that an agent most often skims past

**A `code` row is a finding, and it is earned.** The count of them is the number that makes the plan real, so never hide one to keep the sheet tidy. Never write one early either: a row is `code` only after you tried to compose it from what exists, probed the doubt on the live project, and can name the unmet condition in one sentence (the protocol's Rule 4, and `kipory-fit`). A service you would build outside Kipory owes the same proof.

**An empty step is a decision.** An omitted step and a forgotten one look identical to the reader, and the reader is the person who needs to catch your mistake. Write "none, because…".

**The four primitives easy to leave out and expensive to discover later**: a table declared searchable searches with a **search profile** (`project.ai.searchProfiles` — the first searchable table creates `default` when none is stated, so state it to choose the model); a flow calling a paid web vendor, or any outside API through `url.fetch` or `url.send`, may need a **secret**; a threshold you will want to tune belongs in a **project-config namespace**, not baked into a flow; and the **eval cases** in step 8 are the only part of a plan that survives a later rewrite.

## Name each row's feature

A feature is a part of the product a user would name ("Orders", "Billing"); Kipory never makes one. Give every flow, table, vocabulary and project event type on the sheet its feature, as a column or a line under the sheet; endpoints, schedules and triggers follow their flow. On an existing project, read `./kipory features` first and use its keys; a capability that fits none gets a new feature, named on the sheet with its one line. A new project's sheet names its first features: a few, grouped by what a user would name, never one per flow. After the apply they are made and filled in one `./kipory features` file (`kipory-connect`'s `references/features.md`).

## What will bite you

- **Calling a service's event `code` without checking its pack.** "React when something happens at a connected service" is buildable as configuration when the service's pack declares that event (`GET /v1/services/{slug}` lists its events, the account levels each is heard with and how fresh a read one is): the sheet's row is a trigger on `<service>/<event>` with its `watch` settings. Only an event no pack declares is a `code` row.

- **Working around a problem in silence.** When something on Kipory stops you — an unexpected error, a doc that said something untrue, a capability you need that is missing — file a report: `kipory-connect`, "When something stops you".
- **Emitting the sheet and continuing straight into building it.** The sheet exists to be rejected cheaply, and it is only cheap if you stopped and let it be read. The same is true of the plan: applying a document whose plan nobody read spends the one cheap moment the loop has.
- **No one to stop for.** When you were told to build end to end and no person will answer, the stops become records instead of waits. Put the sheet, and later the plan's `diagnostics` and `consequences`, into your report or log. Write down each question you would have asked, with the answer you chose. Then read the plan yourself against the sheet before you apply it. Stop only for something you cannot undo, such as a document that deletes rows.
- **Writing the document with ids.** A document carries names; an id in it is matched only when this project holds a row with it, and otherwise ignored (`ignoredIds`). A document written from another project's export plans cleanly here — its ids are noise, its names are the content.
- **Skipping step 8 because the project is small.** On the short plan the check file you ship with is step 8.
- **Writing "model" on the sheet instead of the function.** A judgement — is it, which one, how much — is a `text.decide` step, which costs a small fraction of a prompt. Only a step that must write words is `text.generate`. Deciding this on the sheet is what keeps a per-record flow cheap (`kipory-build`'s `references/models.md`).
- **A per-user table in a plan a key will execute.** A key's runs are project-owned; a table whose records belong to individual end users takes a new record from a flow it runs only when the step names the person in `userId`, and a read there that names nobody answers everyone's records. If the product has end users who own their data, the sheet needs an endpoint they call signed in (`kipory-expose`), and the plan should say so.
- **Planning a record write as a coded route.** A product's record writes belong in a flow step reached through an endpoint, a schedule or processing; the sheet's exposure step is where the write lives. `POST /v1/records` exists, but it is an operator's one-record correction path (EDITOR, `kipory-data`), not a product's write.
- **A vocabulary whose terms overlap, or say nothing.** Filing is as good as each term's one-sentence `means`. Put the list in the sheet with those sentences, say of each close pair which one wins, and state whether the list may grow (`grow`), how long it may be (`size`) and who answers the names that wait.
- **Forgetting the two hosts.** Every endpoint row in the sheet is served on the project's host — its `baseUrl`, read from `GET /v1/grant` — and everything else the sheet authors is on the api host (`kipory-connect`'s `references/conventions.md`).

## References

| File                                    | What it answers                                        |
| --------------------------------------- | ------------------------------------------------------ |
| `references/packs/planning-protocol.md` | the eight steps, the five rules, the build-sheet shape |
| `references/build-sheet-example.md`     | one complete sheet for a small product, to imitate     |

## Then

`kipory-build` for the document itself — export, plan, apply — and for step 3 when a flow needs
hand-wiring after the apply. By step of the walk:

| Step                                    | Skill                                                                                                                                                                                           |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2 records, 5 classification and linking | `kipory-model`                                                                                                                                                                                  |
| 3 processing — what a step can do       | `kipory-gather` (outside services), `kipory-extract` (files), `kipory-retrieve` (search and answer over the records), `kipory-agents` (an assistant, or work whose steps nobody can write down) |
| 4 exposure                              | `kipory-expose`, for AI apps too; `kipory-ui` for pages Kipory draws; `kipory-site` when the frontend is a web app of its own code                                                              |
| 6 time and reaction, 7 signals          | `kipory-operate`; `kipory-channels` for a Telegram or webhook source and for mail                                                                                                               |
| 8 correctness                           | `kipory-prove`                                                                                                                                                                                  |
| a row that needs a stored credential    | `kipory-secrets`                                                                                                                                                                                |
| seeding or importing the first records  | `kipory-data`                                                                                                                                                                                   |

When the project already holds records or serves callers, read `kipory-evolve` before applying
anything that changes an existing row.
