<!-- generated: kipory-skills references · source: the deployment's capability packs (`GET /v1/capability-packs`) · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Capability pack — Project config

> **Source of truth for facts:** endpoint paths & request shapes → live `GET /v1/openapi.json`.
> This pack carries judgment.

## What it is

Where a project's runtime tunables live — thresholds, windows, weights, cadences, toggles. One row
per project and namespace, and each namespace is **typed** by a type you author, whose fields
carry their own defaults.

The load-bearing idea: **what gets stored is only the overrides.** The effective config — your
defaults with the overrides laid over them — is computed when it is read, never written down.
Change a default in the type and every project sees it immediately, except where something
explicitly overrode it. Clearing an override is deleting a key, not writing the default back —
nor writing `null`, which is an override whose value is `null`.

That inversion is what makes config safe to edit. If effective values were stored, every default
change would need a migration across every project that had ever read it.

## When you need it — and when you don't

Reach for it when a flow's behaviour has a number in it that someone will want to change without
rebuilding the flow.

Do **not** use it for:

- **Content.** Records own that. The per-namespace size cap exists precisely to stop config
  quietly becoming storage.
- **Secrets.** Config values surface in flow runs and in operator reads. Anything that must not
  be seen belongs in the secret vault.
- **Per-user state.** That belongs to the user profile or to user-scoped records.

## The sequence

```
GET    /v1/project-config?project=…                  list — every row carries overrides, defaults and effective values
POST   /v1/project-config                            upsert by (project, namespace); `validateOnly: true` checks it
DELETE /v1/project-config/{id}[?validateOnly=true]   remove the row
```

The write is an **upsert on the natural key**, which makes it one idempotent "set the ranking
config" operation rather than a create-or-update dance. Creating requires naming the type it
binds; updating requires the `version` you last read.

⛔ **`data` REPLACES the whole stored override map — it does not merge.** Sending only the key you
meant to change silently deletes every other override in that namespace, and the response looks
exactly like a success because it is one. **Read the row first, merge locally, send the complete
map.** The serialized map is capped at 32 KB, because it is seeded into every flow run: anything
larger is content and belongs in a record.

⭐ **Ask before you write.** `POST /v1/project-config` with `validateOnly: true` runs every rule the
upsert runs — the cap, the type a new namespace needs, the version an existing one needs, the
effective object against its type — writes nothing, and answers **200** with a verdict
`{ok, diagnostics, complete}`; a refusal the write would answer as a 422 comes back as a finding.
It cannot see a stale `version`: that is the write's own lock. `DELETE …?validateOnly=true` does
the same for a removal, which nothing refuses.

⚠️ The flag is the delete's only query parameter, the same one every design delete takes except a
vocabulary's (which also carries `assignedTerms`); anything else in the query is refused.

## How a flow reads it

Through the project provider attribute — `projectInfo.config.<namespace>.<field>`. No step, no
function call; it is resolved once per run and cached for that run.

The map a flow sees is the **effective** one, so a flow picks up a field's default the moment the
type declares it. Each row also carries **`defaults`** — the half of `effective` your overrides did
not supply, lifted by the same rule. To tell a field sitting at its default from one with no default
at all (absent from what the flow reads), read `defaults`; do not re-read the schema's `default`
keywords, which include ones the lift never takes (a nested one, or one behind a `$ref`).

Three corners worth holding:

- **A project with no config reads as empty**, and a missing namespace or field is nothing. A
  required read of nothing fails the step, so read a field that may be missing with
  `{path, optional: true}`, or `{path, default: …}` when the setting has a real fallback.
- **Edits are not live mid-run.** A running flow keeps the snapshot it started with; the next run
  sees the change. This is what makes a run reproducible, but it also means "I changed it and
  nothing happened" is expected for anything already in flight.
- **A namespace whose type was deleted degrades to overrides only** — reads keep working with no
  defaults behind them, and the _next write_ is what tells you, by refusing and naming the
  missing type. The read will not warn you.

## What the platform refuses

- **Deleting a namespace, or dropping a key from its type, that a flow still surely uses is refused** with 422 `VALIDATION_FAILED`; each
  `REMOVED_STILL_USED` diagnostic names the user and its outline path. A use the platform only
  guesses at (a name inside an expression) lets the write through with a `REMOVED_MAY_BE_USED`
  entry in `warnings`. `validateOnly` answers the same verdict as data. Ask
  `GET /v1/projects/{nodeId}/references?of=config:<namespace>` first to see every user.
- **Validation runs against the effective object, not your patch.** A write whose missing required
  fields are covered by schema defaults is accepted. What fails is a required field with neither a
  default nor an override — and the refusal names it. ⚠️ "Partial" here means partial against the
  **schema**, never partial against the **stored row**: see the replacement warning above.
- **Updating requires the version you last read**, and a stale one is refused. Re-read and
  reconcile.
- **A namespace is a member of `kipory.ProjectInfo`'s `config`, so it reaches endpoint and table
  contracts.** Creating one, re-binding its type or deleting it changes what the callers of every
  endpoint and flow-backed table bound to a flow typed by `kipory.ProjectInfo` read. The write is judged
  by the one check every design write runs: the answer lists each change in `contractChanges`
  (`[]` when none moved; a table's row also carries `consequences`, what the change does to its
  stored records, `shape-behind` and `field-values-hidden` among them:
  Tables & types (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`)), and a change that breaks callers — a delete removes the member they
  read — is refused, writing nothing: 403 `CONTRACT_BREAK_FORBIDDEN` below ADMIN, and for an
  admin 409 `CONTRACT_BREAK_NOT_ACCEPTED` until `acceptBreaks: {endpoints, tables, tools, pages}`
  names each broken one by key (`pages`: a written page of the `ui` section; the answer then lists `brokenPages`) (in the POST body, or in the DELETE's optional body); an
  endpoint only test users have called (`uncalled` on its row) needs no name. Both dry runs answer the
  same report plus `permissions`.
- **The type can refuse on the namespace's behalf** — 422
  `TYPE_UNSAFE_FOR_PROJECT_CONFIG` on a `PATCH /v1/types/{id}`. Removing a declared
  field a namespace stores an override for strands that override, and so does closing the type's
  root (`additionalProperties: false`) while a namespace bound to that very type stores a
  top-level key the type does not declare: the namespace's next write would be refused for a value
  it already holds. ⚠️ The closed-root refusal is **flat** — it judges the type as it would be
  stored, so a type already in that state takes no save at all, not even a rename, until the
  override is removed here, the key is declared there, or the root is opened again. The message
  names the namespaces and the keys, and the type's `validateOnly` dry run says the same.

## What will bite you

- **Overriding is per top-level field, and replaces it wholesale.** There is no deep merge —
  deliberately, because a merge makes "remove this nested key" impossible to express. Override a
  nested object and you are responsible for all of its contents.
- **Pin config-sensitive behaviour with a stored test.** If a flow's correctness depends on a
  threshold, a config edit that breaks it should fail a contract suite's case rather than being
  discovered in production behaviour. Config is the easiest thing in a project to change and the
  hardest to notice having changed.

## Related

- Tables & types (capability pack `tables-and-types` — `GET /v1/capability-packs/tables-and-types`) — authoring the type a
  namespace binds.
- Flows & steps (capability pack `flows-and-actions` — `GET /v1/capability-packs/flows-and-actions`) — the steps that read config.
- Eval suites (capability pack `evals` — `GET /v1/capability-packs/evals`) — pinning behaviour that a tunable can move.
