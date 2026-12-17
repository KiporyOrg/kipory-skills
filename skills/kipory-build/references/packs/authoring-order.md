<!-- generated: kipory-skills references · source: the deployment's capability packs (`GET /v1/capability-packs`) · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Capability pack — Authoring order

> **Source of truth for facts:** endpoint paths & request shapes → live `GET /v1/openapi.json`.
> This pack states which row must exist before which, when a project is authored one call at a
> time. It is the dependency graph the project document (capability pack `project-document` — `GET /v1/capability-packs/project-document`) resolves for you in
> one apply; read it when you are calling the row-level API by hand, or when a create is refused
> because something it names does not exist yet.

## Read this first

Every design row is addressed by its `key` within its project, and a reference names what it holds
by its suffix — `<kind>Key` for a key, `<kind>Id` for a row id. Four kinds of reference carry an
**id**:

- a **flow** — an endpoint's, a trigger's or a schedule's target, a vocabulary's resolver, an
  eval suite's subject and scorers, a table's processing flow;
- a **type** — a table's fields, an event type's payload, a relation's properties, a config
  namespace's fields;
- an **eval suite** — a case's `suiteId`;
- a **search profile** — a table's `search` use, as `profile` (by key; left out, the project's default).

An id exists only after its row is created, so those are the references that force an order.

Two more facts shape the order and are easy to miss:

- **A compound create moves rows you did not address.** `POST /v1/relations` with a `declaration`
  writes the declaration into the table's own row, and with `generate` adds a field to that table's
  type — both rows' `version` moves. The response lists them under `touched` with the version each
  row holds now; update the copies you hold, or the next PATCH you send with the old version is
  refused with `VERSION_CONFLICT`.
- **One cycle exists, and it is resolved by ordering the halves.** A flow's `flow.invoke` step
  names a flow that may itself invoke the first. It is below. A table and a relation make none: a
  link is stated on the relation, which names the tables, and the table's link is derived.

## To create X you need Y first

| To create…                        | You need first…                                                           | Because                                                                                        |
| --------------------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| a table                           | its type (`POST /v1/types`)                                               | the create takes `dataTypeId`; a type cannot be declared inline on the row API                 |
| a table with `uses.vocabularies`  | every vocabulary it names (`POST /v1/vocabularies`)                       | refused with `USES_VOCABULARY_UNKNOWN`                                                         |
| a table with a `search` use       | the profile it names (`POST /v1/search-profiles`), if it names one        | the use carries `profile`; naming none takes the default, made on first need                   |
| a table bound to a flow           | the flow (`POST /v1/flows`)                                               | the binding carries `flowId`                                                                   |
| a relation                        | every table its ends name (`POST /v1/tables`)                             | the pairs are seeded in the create's transaction; a table they name must exist                 |
| a relation with `properties`      | the type for link properties                                              | the create takes `propertiesDataTypeId`; refused with `TYPE_NOT_FOUND`                         |
| a pair added to a relation's ends | the relation and both tables                                              | `PATCH /v1/relations/{id}` restates the ends; both tables must exist                           |
| a child vocabulary                | its parent vocabulary                                                     | the create takes `parent`                                                                      |
| a vocabulary with a resolver      | the resolving flow                                                        | the create takes `resolverFlowId`                                                              |
| a vocabulary's terms              | the vocabulary, and a parent term before its children                     | `POST /v1/vocabularies/{id}/terms` seeds a tree top-down                                       |
| an event type                     | its payload type, if typed — its namespace is a key it carries, not a row | the create takes `categoryKey` and `payloadDataTypeId`                                         |
| a flow's steps                    | the flow (`POST /v1/flows`)                                               | steps are saved on the flow, `PUT /v1/flows/{id}/steps` or `POST /v1/flows/{id}/steps/edit`    |
| a step that reads another's value | that step, written above it in the list                                   | written order is run order; a read of a value given only below is `STEP_READS_LATER`           |
| a `flow.invoke` step              | the flow it invokes, with its inputs and outputs — see the cycle below    | `with: {flow}` names it by key, and the save checks `with: {inputs}` against its signature     |
| an endpoint                       | the flow it serves (`POST /v1/flows`)                                     | the endpoint names the flow it serves                                                          |
| a trigger                         | its flow and its event type                                               | the create takes `flowId`; the event is `categoryKey` + `eventKey`; its `watch` holds a source |
| a schedule                        | its flow                                                                  | the create takes `flowId`                                                                      |
| a source                          | nobody creates one                                                        | a trigger's `watch` or a `source.watch` step holds it, and the first hold seeds its events     |
| an eval suite                     | its subject flow and every scorer flow                                    | the create takes `flowId` and `scorerFlowIds`                                                  |
| an eval case                      | its suite (`POST /v1/eval-suites`)                                        | the create takes `suiteId`                                                                     |
| a config namespace with a type    | its type                                                                  | the create takes `dataTypeId`                                                                  |
| a search profile                  | nothing of yours                                                          | a table's search use names it afterwards                                                       |

## The cycle

**Flow ↔ flow.** Two flows that invoke each other cannot both name the other at creation. Create
both flows first with their `inputs` and `outputs` (a flow row needs no steps), then save each one's
steps: a `flow.invoke` step names its target by key, and both flows exist by then. Save steps after
every flow row exists, always.

## What this order is not

It is not a rule about what a project MAY contain — a table with no vocabularies, a flow nobody
invokes and a relation with one pair are all complete. It is the order in which the row-level API
can accept them. The project document exists so that you need not know it: state the whole project
by key, and `plan` tells you what is unresolved, in one answer.

## Related

- The project document (capability pack `project-document` — `GET /v1/capability-packs/project-document`) — the whole project as one file, resolved in this
  order for you.
- Tables & types (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`) — the type a table needs first.
- Relations & links (capability pack `relations-and-links` — `GET /v1/capability-packs/relations-and-links`) — the declaration that rides on the table.
- Flows & steps (capability pack `flows-and-actions` — `GET /v1/capability-packs/flows-and-actions`) — written order is run order.
- Vocabularies (capability pack `vocabularies` — `GET /v1/capability-packs/vocabularies`) — parents before children, terms after the vocabulary.
