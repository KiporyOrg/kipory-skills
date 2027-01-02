# Changelog

One entry per publish. The version is also a git tag on this repository.

## 1.20270102.120950 — 2027-01-02

Synced from the Kipory monorepo at `4d4c2bfcd`.

Functions added: `term.list`, `text.extract-article`, `url.read-article`, `value.read-token`, `video.screenshot`.

Routes added: `DELETE /v1/agent-telegram/{key}`, `DELETE /v1/making/`, `DELETE /v1/me/phones/{id}`, `DELETE /v1/visitor/chats/{chatId}`, `GET /v1/agent-telegram/{key}`, `GET /v1/making/`, `GET /v1/making/moments`, `GET /v1/making/sign`, `GET /v1/me/approvals`, `GET /v1/me/issues`, `GET /v1/me/run-summary`, `GET /v1/projects/{nodeId}/app`, `GET /v1/projects/{nodeId}/members/{userId}`, `GET /v1/visitor/assistant`, `GET /v1/visitor/chats`, `GET /v1/visitor/chats/{chatId}`, `GET /v1/visitor/chats/{chatId}/stream`, `PATCH /v1/me/phones/{id}`, `POST /v1/auth/remote/exchange`, `POST /v1/making/`, `POST /v1/making/answers`, `POST /v1/making/moments`, `POST /v1/making/open`, `POST /v1/making/try`, `POST /v1/me/visitor-chats`, `POST /v1/runs/{runId}/explain`, `POST /v1/visitor/chats`, `POST /v1/visitor/chats/{chatId}/messages`, `POST /v1/visitor/chats/{chatId}/questions/{questionId}`, `POST /v1/visitor/chats/{chatId}/stop`, `POST /v1/visitor/talks`, `PUT /v1/agent-telegram/{key}`.

- changed: `.claude-plugin/plugin.json`
- added: `.codex-plugin/mcp.json`
- changed: `.codex-plugin/plugin.json`
- changed: `README.md`
- added: `app/overview.html`
- added: `app/panel.js`
- added: `app/server.mjs`
- added: `claude-code/hooks.json`
- changed: `skills/kipory-agents/SKILL.md`
- changed: `skills/kipory-agents/references/api/agents.md`
- changed: `skills/kipory-agents/references/settings.md`
- changed: `skills/kipory-agents/references/try-and-watch.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/agent.ask.md`
- changed: `skills/kipory-build/references/functions/record.aggregate.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- added: `skills/kipory-build/references/functions/term.list.md`
- added: `skills/kipory-build/references/functions/text.extract-article.md`
- changed: `skills/kipory-build/references/functions/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- added: `skills/kipory-build/references/functions/url.read-article.md`
- added: `skills/kipory-build/references/functions/value.read-token.md`
- added: `skills/kipory-build/references/functions/video.screenshot.md`
- changed: `skills/kipory-build/references/learned.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/queries.md`
- changed: `skills/kipory-build/references/videos.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/reports.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/features.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-connect/scripts/records.mjs`
- changed: `skills/kipory-connect/scripts/site.mjs`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-diagnose/references/api/emails.md`
- changed: `skills/kipory-diagnose/references/api/run-waits.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/how-a-run-closed.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/errors.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/pitfalls.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-fit/SKILL.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/api/services.md`
- changed: `skills/kipory-gather/references/reading-a-page.md`
- changed: `skills/kipory-gather/references/recipes.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/packs/search-profiles.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-retrieve/references/pipeline.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`
- changed: `skills/kipory-secrets/references/pitfalls.md`
- added: `skills/kipory-secrets/references/store-purchases.md`
- changed: `skills/kipory-site/SKILL.md`
- changed: `skills/kipory-site/references/api/hosted-app.md`
- changed: `skills/kipory-ui/SKILL.md`
- added: `skills/kipory-ui/references/automatic-pages.md`
- changed: `skills/kipory-ui/references/checks.md`
- changed: `skills/kipory-ui/references/default-ui.md`
- changed: `skills/kipory-ui/references/management-ui.md`

## 1.20270101.105914 — 2027-01-01

Synced from the Kipory monorepo at `90d29a8b6`.

Functions added: `agent.ask`.

Routes added: `GET /v1/auth/callback/apple`, `GET /v1/auth/callback/github`, `GET /v1/auth/callback/microsoft`, `GET /v1/auth/signin/apple`, `GET /v1/auth/signin/email`, `GET /v1/auth/signin/github`, `GET /v1/auth/signin/microsoft`, `GET /v1/auth/ways`, `POST /v1/auth/callback/apple`, `POST /v1/auth/email/start`, `POST /v1/auth/email/verify`, `POST /v1/records/fill`.

- changed: `skills/kipory-agents/SKILL.md`
- changed: `skills/kipory-agents/references/settings.md`
- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/agent.ask.md`
- changed: `skills/kipory-build/references/functions/file.read-text.md`
- changed: `skills/kipory-build/references/functions/record.aggregate.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/utilities.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/expand.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/run-waits.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- added: `skills/kipory-expose/references/ways.md`
- changed: `skills/kipory-gather/references/api/services.md`
- changed: `skills/kipory-gather/references/services.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`
- changed: `skills/kipory-secrets/references/pitfalls.md`
- changed: `skills/kipory-site/SKILL.md`
- changed: `skills/kipory-ui/references/sign-in-and-sharing.md`

## 1.20261230.112620 — 2026-12-30

Synced from the Kipory monorepo at `c4ceaf66d`.

Functions added: `document.fill-template`, `file.pack`, `file.to-base64`, `flow.wait`, `flow.wake`, `image.encode-qr`, `pdf.fill-form`, `pdf.merge`, `pdf.read-form`, `pdf.split`, `person.ask`, `text.compare`, `text.hash`, `value.sign-token`.

Routes added: `GET /v1/asked-questions/{token}`, `GET /v1/emails/`, `GET /v1/emails/{id}`, `GET /v1/run-waits/`, `POST /v1/asked-questions/{token}/answer`, `POST /v1/run-waits/stop`, `POST /v1/run-waits/{id}/answer`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/audio.transcribe.md`
- added: `skills/kipory-build/references/functions/document.fill-template.md`
- changed: `skills/kipory-build/references/functions/email.send.md`
- changed: `skills/kipory-build/references/functions/file.download-url.md`
- added: `skills/kipory-build/references/functions/file.pack.md`
- added: `skills/kipory-build/references/functions/file.to-base64.md`
- added: `skills/kipory-build/references/functions/flow.wait.md`
- added: `skills/kipory-build/references/functions/flow.wake.md`
- added: `skills/kipory-build/references/functions/image.encode-qr.md`
- changed: `skills/kipory-build/references/functions/image.metadata.md`
- added: `skills/kipory-build/references/functions/pdf.fill-form.md`
- added: `skills/kipory-build/references/functions/pdf.merge.md`
- added: `skills/kipory-build/references/functions/pdf.read-form.md`
- added: `skills/kipory-build/references/functions/pdf.split.md`
- added: `skills/kipory-build/references/functions/person.ask.md`
- added: `skills/kipory-build/references/functions/text.compare.md`
- added: `skills/kipory-build/references/functions/text.hash.md`
- added: `skills/kipory-build/references/functions/value.sign-token.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/texts.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- added: `skills/kipory-diagnose/references/api/emails.md`
- added: `skills/kipory-diagnose/references/api/run-waits.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/how-a-run-closed.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/pitfalls.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`
- changed: `skills/kipory-secrets/references/pitfalls.md`

## 1.20261229.231905 — 2026-12-29

`kipory records clear` now takes out only the records its own folder's calls, imports and test users made. Before, it could clear a shared table whole, records of real people included. Update now if you installed version 1.20261229.130003.

- changed: `skills/kipory-build/references/learned.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-connect/scripts/records.mjs`

## 1.20261229.130003 — 2026-12-29

Synced from the Kipory monorepo at `ba26d7a7b`.

Routes added: `DELETE /v1/features/suggestion`, `DELETE /v1/nodes/{nodeId}/logo`, `GET /v1/agent-pairings/places`, `GET /v1/descriptions/story`, `GET /v1/descriptions/story/contents`, `GET /v1/features/suggestion`, `GET /v1/service-jobs/`, `GET /v1/services/{slug}/jobs/{job}`, `POST /v1/features/suggestion`, `POST /v1/flows/{id}/steps/propose`, `PUT /v1/nodes/{nodeId}/logo`.

- changed: `.agents/plugins/marketplace.json`
- added: `.claude-plugin/icon.png`
- changed: `.claude-plugin/marketplace.json`
- changed: `.claude-plugin/plugin.json`
- changed: `.codex-plugin/plugin.json`
- changed: `README.md`
- added: `skills/kipory-agents/SKILL.md`
- changed: `skills/kipory-build/references/api/agents.md`
- added: `skills/kipory-agents/references/example.md`
- added: `skills/kipory-agents/references/settings.md`
- added: `skills/kipory-agents/references/try-and-watch.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/action-inputs.md`
- removed: `skills/kipory-build/references/agents.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/api/steps.md`
- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/event.emit.md`
- added: `skills/kipory-build/references/learned.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/pitfalls.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/features.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/texts.md`
- changed: `skills/kipory-connect/references/turn-zero.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- added: `skills/kipory-connect/scripts/records.mjs`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/csv-import.md`
- changed: `skills/kipory-data/references/files-and-imports.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-evolve/references/refusals-and-cascades.md`
- changed: `skills/kipory-evolve/references/rehearsals.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/mcp-tools.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/pitfalls.md`
- changed: `skills/kipory-fit/SKILL.md`
- changed: `skills/kipory-gather/references/api/services.md`
- changed: `skills/kipory-gather/references/services.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-model/references/pitfalls.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`
- changed: `skills/kipory-site/SKILL.md`
- changed: `skills/kipory-ui/SKILL.md`
- changed: `skills/kipory-ui/references/checks.md`
- changed: `skills/kipory-ui/references/menu-and-theme.md`
- changed: `skills/kipory-ui/references/pages-and-values.md`

## 1.20261228.101520 — 2026-12-28

Synced from the Kipory monorepo at `477efaf91`.

- changed: `skills/kipory-build/references/agents.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-build/references/record-query.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-gather/references/api/services.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261228.73625 — 2026-12-28

Synced from the Kipory monorepo at `ece00735b`.

Functions added: `video.render`.

Routes added: `DELETE /v1/shown-people/{id}`, `DELETE /v1/video-designs/{key}`, `GET /v1/shown-people/`, `GET /v1/video-designs/`, `GET /v1/video-designs/{key}`, `GET /v1/video-designs/{key}/tries/{id}`, `PATCH /v1/video-designs/{key}`, `POST /v1/video-designs/`, `POST /v1/video-designs/{key}/tries`, `POST /v1/video-designs/{key}/use`, `POST /v1/video-designs/{key}/versions`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- added: `skills/kipory-build/references/api/video-designs.md`
- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/video.render.md`
- changed: `skills/kipory-build/references/queries.md`
- changed: `skills/kipory-build/references/record-query.md`
- added: `skills/kipory-build/references/videos.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/texts.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/files-and-imports.md`
- changed: `skills/kipory-data/references/undo-and-rewind.md`
- changed: `skills/kipory-fit/SKILL.md`
- changed: `skills/kipory-ui/references/default-ui.md`
- changed: `skills/kipory-ui/references/pages-and-values.md`

## 1.20261228.60710 — 2026-12-28

Synced from the Kipory monorepo at `c6493ea2d`.

Functions added: `file.write-rows`, `file.write-text`, `pdf.from-markdown`.

- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/email.send.md`
- added: `skills/kipory-build/references/functions/file.write-rows.md`
- added: `skills/kipory-build/references/functions/file.write-text.md`
- added: `skills/kipory-build/references/functions/pdf.from-markdown.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`
- changed: `skills/kipory-ui/references/default-ui.md`

## 1.20261227.204432 — 2026-12-27

Synced from the Kipory monorepo at `0933cdf5d`.

- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/pitfalls.md`
- changed: `skills/kipory-ui/SKILL.md`
- changed: `skills/kipory-ui/references/default-ui.md`
- changed: `skills/kipory-ui/references/management-ui.md`
- changed: `skills/kipory-ui/references/menu-and-theme.md`
- changed: `skills/kipory-ui/references/sign-in-and-sharing.md`

## 1.20261227.185755 — 2026-12-27

Synced from the Kipory monorepo at `4221cf18e`.

- changed: `skills/kipory-build/references/agents.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-fit/SKILL.md`

## 1.20261227.174401 — 2026-12-27

Synced from the Kipory monorepo at `149b4b56a`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261227.162422 — 2026-12-27

Synced from the Kipory monorepo at `8f264db31`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/functions/flow.start-per-person.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/outbound-requests.md`
- changed: `skills/kipory-gather/references/api/services.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261227.120950 — 2026-12-27

Synced from the Kipory monorepo at `982ff8898`.

Functions added: `agent.start`.

Routes added: `POST /v1/agent-chats/{id}/answer`, `POST /v1/agent-chats/{id}/stop`.

- changed: `skills/kipory-build/references/agents.md`
- changed: `skills/kipory-build/references/api/agents.md`
- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/agent.start.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`

## 1.20261227.53919 — 2026-12-27

Synced from the Kipory monorepo at `db48e2164`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261227.40010 — 2026-12-27

Synced from the Kipory monorepo at `4b953e783`.

Routes added: `DELETE /v1/descriptions/agreement`, `GET /v1/descriptions/agreement`, `GET /v1/descriptions/owed`, `GET /v1/descriptions/texts`, `GET /v1/vocabularies/{id}/followers`, `GET /v1/vocabularies/{id}/suggestions`, `POST /v1/descriptions/confirm`, `POST /v1/vocabularies/{id}/suggestions`, `PUT /v1/descriptions/agreement`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/action-inputs.md`
- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/session-start.md`
- added: `skills/kipory-connect/references/texts.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-model/references/vocabulary-setup.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-ui/references/forms-and-actions.md`

## 1.20261227.11339 — 2026-12-27

Synced from the Kipory monorepo at `056f92da1`.

Routes added: `DELETE /v1/agent-tests/{id}`, `GET /v1/agent-drafts/`, `GET /v1/agent-figures/`, `GET /v1/agent-harnesses/`, `GET /v1/agent-tests/`, `GET /v1/agent-tries/{id}`, `GET /v1/agent-versions/`, `GET /v1/agent-versions/{number}`, `GET /v1/ready-agents/`, `GET /v1/vocabularies/{id}/picks`, `PATCH /v1/agent-tests/{id}`, `POST /v1/agent-drafts/discard`, `POST /v1/agent-tests/`, `POST /v1/agent-tests/run`, `POST /v1/agent-tries/`, `POST /v1/agent-tries/from`, `POST /v1/agent-tries/{id}/stop`, `PUT /v1/agent-drafts/`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/agents.md`
- changed: `skills/kipory-build/references/api/agents.md`
- changed: `skills/kipory-build/references/functions/document.read-scan.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-model/references/vocabulary-setup.md`

## 1.20261226.222629 — 2026-12-26

Synced from the Kipory monorepo at `1efbe71c2`.

- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-channels/references/pitfalls.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-diagnose/references/api/mail-messages.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`

## 1.20261226.211512 — 2026-12-26

Synced from the Kipory monorepo at `0ec3a1f69`.

Routes added: `DELETE /v1/agent-notes/{id}`, `GET /v1/agent-chats/`, `GET /v1/agent-chats/{id}`, `GET /v1/agent-notes/`, `GET /v1/me/assistant`, `POST /v1/agent-notes/`, `POST /v1/agent-notes/{id}/decide`.

- changed: `README.md`
- changed: `skills/kipory-build/SKILL.md`
- added: `skills/kipory-build/references/agents.md`
- added: `skills/kipory-build/references/api/agents.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/functions/text.decide.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-expose/references/errors.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/search-profiles.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261226.153525 — 2026-12-26

Synced from the Kipory monorepo at `ab1ec5102`.

Functions added: `document.read-scan`, `email.read-file`, `file.read-rows`, `file.unpack`.

Routes added: `DELETE /v1/me/chats/{chatId}`, `DELETE /v1/me/notes`, `DELETE /v1/me/notes/{noteId}`, `GET /v1/me/chats`, `GET /v1/me/chats/{chatId}`, `GET /v1/me/chats/{chatId}/stream`, `GET /v1/me/notes`, `PATCH /v1/me/notes`, `POST /v1/me/chats`, `POST /v1/me/chats/{chatId}/messages`, `POST /v1/me/chats/{chatId}/questions/{questionId}`, `POST /v1/me/chats/{chatId}/stop`.

- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/document.read-page.md`
- added: `skills/kipory-build/references/functions/document.read-scan.md`
- added: `skills/kipory-build/references/functions/email.read-file.md`
- added: `skills/kipory-build/references/functions/file.read-rows.md`
- added: `skills/kipory-build/references/functions/file.unpack.md`
- changed: `skills/kipory-build/references/functions/pdf.parse.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/csv-import.md`
- changed: `skills/kipory-data/references/files-and-imports.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-ui/references/checks.md`
- changed: `skills/kipory-ui/references/menu-and-theme.md`

## 1.20261226.115647 — 2026-12-26

Synced from the Kipory monorepo at `fe584b646`.

Functions added: `audio.write-subtitles`.

- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/audio.write-subtitles.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`

## 1.20261226.44809 — 2026-12-26

Synced from the Kipory monorepo at `0c4735489`.

Functions added: `record.tag`.

Functions removed: `term.upsert`, `vocabulary.aggregate`, `vocabulary.resolve`.

Routes added: `GET /v1/record-filings/`, `GET /v1/vocabularies/flows`, `GET /v1/vocabularies/inbox`, `GET /v1/vocabularies/offered`, `GET /v1/vocabularies/ready-made`, `GET /v1/vocabularies/{id}/changes`, `GET /v1/vocabularies/{id}/names`, `GET /v1/vocabularies/{id}/unsure`, `POST /v1/record-filings/`, `POST /v1/record-filings/stop`, `POST /v1/record-filings/try`, `POST /v1/vocabularies/{id}/changes/{changeId}/apply`, `POST /v1/vocabularies/{id}/changes/{changeId}/drop`, `POST /v1/vocabularies/{id}/changes/{changeId}/undo`, `POST /v1/vocabularies/{id}/check`, `POST /v1/vocabularies/{id}/names/{nameId}`.

Routes removed: `GET /v1/vocabularies/resolvers`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/answers-that-can-wait.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/fan-out.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/record.aggregate.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- added: `skills/kipory-build/references/functions/record.tag.md`
- changed: `skills/kipory-build/references/functions/term.search.md`
- removed: `skills/kipory-build/references/functions/term.upsert.md`
- changed: `skills/kipory-build/references/functions/text.generate.md`
- removed: `skills/kipory-build/references/functions/vocabulary.aggregate.md`
- removed: `skills/kipory-build/references/functions/vocabulary.resolve.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/authoring-order.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/record-query.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/expand.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-reprocess.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-data/references/reading-records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- removed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/search-profiles.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-model/references/pitfalls.md`
- changed: `skills/kipory-model/references/vocabulary-setup.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261226.15352 — 2026-12-26

Synced from the Kipory monorepo at `5b043c2c4`.

Routes added: `GET /v1/flows/{id}/step-counts`.

- changed: `.agents/plugins/marketplace.json`
- changed: `.claude-plugin/marketplace.json`
- changed: `.claude-plugin/plugin.json`
- changed: `.codex-plugin/plugin.json`
- changed: `README.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/turn-zero.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-connect/scripts/site.mjs`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`
- changed: `skills/kipory-fit/SKILL.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-site/references/local-development.md`

## 1.20261225.225735 — 2026-12-25

Synced from the Kipory monorepo at `44a8dc770`.

Routes added: `DELETE /v1/nodes/{nodeId}/teammates/{userId}`, `GET /v1/auth/site-finish`, `GET /v1/nodes/{nodeId}/teammates`, `GET /v1/projects/{nodeId}/site`, `GET /v1/projects/{nodeId}/site/events`, `GET /v1/projects/{nodeId}/usage/month`, `PATCH /v1/nodes/{nodeId}/teammates/{userId}`, `PATCH /v1/projects/{nodeId}/site`, `POST /v1/projects/{nodeId}/site/versions`, `POST /v1/projects/{nodeId}/site/versions/{number}/finish`.

- changed: `README.md`
- changed: `skills/kipory-build/references/action-inputs.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- added: `skills/kipory-connect/scripts/site.mjs`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/pitfalls.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-fit/SKILL.md`
- changed: `skills/kipory-gather/references/api/services.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/spend-reads.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- added: `skills/kipory-site/SKILL.md`
- added: `skills/kipory-site/references/api/hosted-app.md`
- added: `skills/kipory-site/references/local-development.md`
- changed: `skills/kipory-ui/SKILL.md`
- changed: `skills/kipory-ui/references/sign-in-and-sharing.md`

## 1.20261225.195244 — 2026-12-25

Synced from the Kipory monorepo at `8fff190dc`.

Routes added: `POST /v1/flows/{id}/decision-questions`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/steps.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/text.decide.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-model/references/pitfalls.md`
- changed: `skills/kipory-plan/SKILL.md`

## 1.20261225.170720 — 2026-12-25

Synced from the Kipory monorepo at `fd770625f`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261225.11854 — 2026-12-25

Synced from the Kipory monorepo at `ea7ad5709`.

Functions added: `text.generate-later`.

Routes added: `GET /v1/later-questions/`, `POST /v1/later-questions/stop`.

- changed: `skills/kipory-build/SKILL.md`
- added: `skills/kipory-build/references/answers-that-can-wait.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/text.generate-later.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/undo-and-rewind.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- added: `skills/kipory-diagnose/references/api/later-questions.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/how-a-run-closed.md`
- changed: `skills/kipory-fit/SKILL.md`

## 1.20261225.3914 — 2026-12-25

Synced from the Kipory monorepo at `5df0e6ead`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`

## 1.20261224.231909 — 2026-12-24

Synced from the Kipory monorepo at `281332d43`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-operate/references/api/spend.md`

## 1.20261224.214540 — 2026-12-24

Synced from the Kipory monorepo at `db11a339e`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/action-inputs.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/text.decide.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-build/references/utilities.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-fit/SKILL.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/pitfalls.md`

## 1.20261224.192223 — 2026-12-24

Synced from the Kipory monorepo at `63af54857`.

- changed: `skills/kipory-connect/references/api/reports.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-fit/SKILL.md`
- changed: `skills/kipory-gather/references/api/services.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261224.171558 — 2026-12-24

Synced from the Kipory monorepo at `71d1285eb`.

- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/fan-out.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/how-a-run-closed.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-gather/references/connections.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/pitfalls.md`

## 1.20261224.155325 — 2026-12-24

Synced from the Kipory monorepo at `8742e73ac`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261224.104611 — 2026-12-24

Synced from the Kipory monorepo at `d3e52925d`.

- changed: `skills/kipory-connect/references/refusal-codes.md`

## 1.20261224.82017 — 2026-12-24

Synced from the Kipory monorepo at `5a3e3d0b7`.

- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261224.52338 — 2026-12-24

Synced from the Kipory monorepo at `e3a154905`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-fit/SKILL.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`

## 1.20261224.32233 — 2026-12-24

Synced from the Kipory monorepo at `6a4432de6`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`

## 1.20261224.21234 — 2026-12-24

Synced from the Kipory monorepo at `a91138aef`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/api/services.md`

## 1.20261224.656 — 2026-12-24

Synced from the Kipory monorepo at `0491d7659`.

- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-gather/references/api/services.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`
- changed: `skills/kipory-secrets/references/pitfalls.md`

## 1.20261223.204239 — 2026-12-23

Synced from the Kipory monorepo at `7369b4b46`.

- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/balance.md`
- changed: `skills/kipory-operate/references/packs/credits.md`

## 1.20261223.182552 — 2026-12-23

Synced from the Kipory monorepo at `72438b8ac`.

- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/term.search.md`
- changed: `skills/kipory-build/references/functions/text.chunk.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261223.144417 — 2026-12-23

Synced from the Kipory monorepo at `a98217f10`.

Routes added: `GET /v1/projects/{nodeId}/work`.

- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/search-profiles.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/pitfalls.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261223.122633 — 2026-12-23

Synced from the Kipory monorepo at `be07f482c`.

- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-build/references/functions/youtube.transcript.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261223.90227 — 2026-12-23

Synced from the Kipory monorepo at `dcdb8bb16`.

- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/platform-status.md`
- changed: `skills/kipory-model/references/packs/search-profiles.md`
- changed: `skills/kipory-model/references/pitfalls.md`
- changed: `skills/kipory-model/references/search-profile-setup.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-secrets/SKILL.md`

## 1.20261223.65441 — 2026-12-23

Synced from the Kipory monorepo at `1b457af94`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`
- changed: `skills/kipory-secrets/references/pitfalls.md`

## 1.20261223.60537 — 2026-12-23

Synced from the Kipory monorepo at `b6d5fafb3`.

Functions added: `image.generate`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/image.generate.md`
- changed: `skills/kipory-build/references/functions/text.decide.md`
- changed: `skills/kipory-build/references/models.md`
- added: `skills/kipory-build/references/pictures.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261222.235147 — 2026-12-22

Synced from the Kipory monorepo at `7721a2eb9`.

- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-gather/references/api/services.md`
- changed: `skills/kipory-gather/references/services.md`

## 1.20261222.151442 — 2026-12-22

Synced from the Kipory monorepo at `fcd437667`.

- changed: `skills/kipory-build/references/functions/tiktok.followers.md`
- changed: `skills/kipory-build/references/functions/tiktok.following.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261222.142551 — 2026-12-22

Synced from the Kipory monorepo at `d0f8dc213`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261222.121705 — 2026-12-22

Synced from the Kipory monorepo at `7b1a9993a`.

Routes added: `GET /v1/organizations/{nodeId}/billing/missed`, `GET /v1/organizations/{nodeId}/standing`, `PATCH /v1/organizations/{nodeId}/billing/settings`, `POST /v1/organizations/{nodeId}/billing/ask`, `POST /v1/organizations/{nodeId}/billing/missed/replays`.

- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/balance.md`

## 1.20261222.65314 — 2026-12-22

Synced from the Kipory monorepo at `fb98eba29`.

- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-build/references/functions/youtube.transcript.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`

## 1.20261221.214746 — 2026-12-21

Synced from the Kipory monorepo at `f89bcb6e5`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/functions/x.posts.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/api/services.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-gather/references/services.md`
- changed: `skills/kipory-model/references/packs/search-profiles.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`
- changed: `skills/kipory-ui/SKILL.md`
- changed: `skills/kipory-ui/references/checks.md`
- changed: `skills/kipory-ui/references/pages-and-values.md`

## 1.20261221.102130 — 2026-12-21

Synced from the Kipory monorepo at `a4831ad2d`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-model/references/api/search-profiles.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/packs/search-profiles.md`
- changed: `skills/kipory-model/references/search-profile-setup.md`
- changed: `skills/kipory-operate/references/balance.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/spend-reads.md`

## 1.20261221.65636 — 2026-12-21

Synced from the Kipory monorepo at `ed94cf571`.

- changed: `README.md`
- changed: `skills/kipory-connect/references/turn-zero.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`

## 1.20261221.62611 — 2026-12-21

Synced from the Kipory monorepo at `c9cebbe3b`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`
- changed: `skills/kipory-secrets/references/pitfalls.md`

## 1.20261221.43605 — 2026-12-21

Synced from the Kipory monorepo at `7f7912b8c`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261221.32905 — 2026-12-21

Synced from the Kipory monorepo at `e5cd2beb9`.

- changed: `.agents/plugins/marketplace.json`
- changed: `.claude-plugin/marketplace.json`
- changed: `.claude-plugin/plugin.json`
- changed: `.codex-plugin/plugin.json`
- changed: `README.md`
- changed: `skills/kipory-build/references/functions/file.read-text.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/turn-zero.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-extract/SKILL.md`
- added: `skills/kipory-fit/SKILL.md`
- changed: `skills/kipory-model/references/packs/search-profiles.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-retrieve/references/pitfalls.md`

## 1.20261220.13212 — 2026-12-20

Synced from the Kipory monorepo at `ccf8b7e2b`.

- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/credits.md`

## 1.20261219.232758 — 2026-12-19

Synced from the Kipory monorepo at `55a9b0713`.

Functions added: `document.read-page`.

- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/document.read-page.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-extract/SKILL.md`

## 1.20261219.223735 — 2026-12-19

Synced from the Kipory monorepo at `dbe7e022d`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/expand.md`
- added: `skills/kipory-connect/references/features.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`

## 1.20261219.201354 — 2026-12-19

Synced from the Kipory monorepo at `25c31dbb9`.

Routes added: `DELETE /v1/kept-questions/{id}`, `DELETE /v1/search-index-builds/{id}`, `GET /v1/kept-questions/`, `GET /v1/search-index-builds/`, `GET /v1/search-index-builds/{id}`, `PATCH /v1/search-index-builds/{id}`, `POST /v1/kept-questions/`, `POST /v1/kept-questions/run`, `POST /v1/records/compare-search`, `POST /v1/search-profiles/{id}/split-preview`.

Routes removed: `POST /v1/search-profiles/{id}/activate`, `POST /v1/search-profiles/{id}/generations`.

- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/functions/record.aggregate.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/record-query.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/rehearsals.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/search-profiles.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/packs/search-profiles.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/pitfalls.md`
- changed: `skills/kipory-model/references/search-profile-setup.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-retrieve/references/pitfalls.md`

## 1.20261219.170820 — 2026-12-19

Synced from the Kipory monorepo at `1aa5f1bfa`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/spend.md`

## 1.20261218.204639 — 2026-12-18

Synced from the Kipory monorepo at `8334052f8`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261218.160821 — 2026-12-18

Synced from the Kipory monorepo at `5e9bcc4f5`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/connections.md`
- changed: `skills/kipory-gather/references/url-send.md`

## 1.20261218.83554 — 2026-12-18

Synced from the Kipory monorepo at `412187785`.

- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261217.222900 — 2026-12-17

Synced from the Kipory monorepo at `33b14bf6d`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261217.210853 — 2026-12-17

Synced from the Kipory monorepo at `8ee8fa8d6`.

Routes added: `DELETE /v1/search-profiles/{id}`, `GET /v1/search-profiles/`, `GET /v1/search-profiles/{id}`, `PATCH /v1/search-profiles/{id}`, `POST /v1/records/try-search`, `POST /v1/records/{id}/explain-search`, `POST /v1/search-profiles/`, `POST /v1/search-profiles/{id}/activate`, `POST /v1/search-profiles/{id}/generations`.

Routes removed: `DELETE /v1/embeddings/{id}`, `GET /v1/embeddings/`, `GET /v1/embeddings/{id}`, `PATCH /v1/embeddings/{id}`, `POST /v1/embeddings/`, `POST /v1/embeddings/{id}/activate`, `POST /v1/embeddings/{id}/generations`.

- changed: `README.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/record.aggregate.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/authoring-order.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/queries.md`
- changed: `skills/kipory-build/references/query-endpoints.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-build/references/record-query.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/expand.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-data/references/sharing-records.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/rehearsals.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/tools.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-gather/references/url-send.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- removed: `skills/kipory-model/references/embedding-profile-setup.md`
- removed: `skills/kipory-model/references/packs/embeddings.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- added: `skills/kipory-model/references/packs/search-profiles.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/pitfalls.md`
- added: `skills/kipory-model/references/search-profile-setup.md`
- changed: `skills/kipory-operate/references/spend-reads.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-retrieve/references/like-a-record.md`
- changed: `skills/kipory-retrieve/references/pipeline.md`
- changed: `skills/kipory-retrieve/references/pitfalls.md`
- changed: `skills/kipory-ui/references/checks.md`
- changed: `skills/kipory-ui/references/sign-in-and-sharing.md`

## 1.20261217.155034 — 2026-12-17

Synced from the Kipory monorepo at `f4cb48954`.

- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`

## 1.20261217.150615 — 2026-12-17

Synced from the Kipory monorepo at `ff2dcb599`.

Routes added: `GET /v1/organizations/{nodeId}/billing/card`, `PATCH /v1/organizations/{nodeId}/billing/plan`, `POST /v1/organizations/{nodeId}/billing/card-form`, `POST /v1/organizations/{nodeId}/billing/invoices`, `PUT /v1/organizations/{nodeId}/billing/pay-as-you-go`.

- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/turn-zero.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/errors.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/balance.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/pitfalls.md`

## 1.20261217.124143 — 2026-12-17

Synced from the Kipory monorepo at `506fcdc99`.

Routes added: `DELETE /v1/features/{id}`, `GET /v1/features/`, `GET /v1/projects/{nodeId}/explained`, `GET /v1/projects/{nodeId}/picture`, `POST /v1/features/`, `POST /v1/features/homes`.

- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/spend-reads.md`

## 1.20261217.92855 — 2026-12-17

Synced from the Kipory monorepo at `a2b3a11e8`.

- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-channels/references/pitfalls.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/api/services.md`
- changed: `skills/kipory-gather/references/services.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`

## 1.20261217.11900 — 2026-12-17

Synced from the Kipory monorepo at `18bdcaa90`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`

## 1.20261215.111601 — 2026-12-15

Synced from the Kipory monorepo at `44328ef5a`.

Routes added: `POST /v1/nodes/{nodeId}/connections/{slug}/abilities/{operation}/calls`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/api/connections.md`
- changed: `skills/kipory-gather/references/connections-sign-in.md`
- added: `skills/kipory-gather/references/connections-testing.md`
- changed: `skills/kipory-gather/references/connections.md`

## 1.20261214.232855 — 2026-12-14

Synced from the Kipory monorepo at `4b6e5de22`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/api/connections.md`

## 1.20261212.143508 — 2026-12-12

Synced from the Kipory monorepo at `a186da396`.

- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/record-query.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`

## 1.20261212.132350 — 2026-12-12

Synced from the Kipory monorepo at `9b392d8a5`.

- changed: `skills/kipory-build/references/functions/facebook.ad.md`
- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/facebook.page.md`
- changed: `skills/kipory-build/references/functions/facebook.posts.md`
- changed: `skills/kipory-build/references/functions/file.download-url.md`
- changed: `skills/kipory-build/references/functions/google.ad.md`
- changed: `skills/kipory-build/references/functions/google.ads.md`
- changed: `skills/kipory-build/references/functions/instagram.comments.md`
- changed: `skills/kipory-build/references/functions/instagram.post.md`
- changed: `skills/kipory-build/references/functions/instagram.posts.md`
- changed: `skills/kipory-build/references/functions/instagram.profile.md`
- changed: `skills/kipory-build/references/functions/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/functions/instagram.search.md`
- changed: `skills/kipory-build/references/functions/instagram.transcript.md`
- changed: `skills/kipory-build/references/functions/linkedin.ad.md`
- changed: `skills/kipory-build/references/functions/linkedin.ads.md`
- changed: `skills/kipory-build/references/functions/linkedin.company.md`
- changed: `skills/kipory-build/references/functions/linkedin.post.md`
- changed: `skills/kipory-build/references/functions/linkedin.posts.md`
- changed: `skills/kipory-build/references/functions/linkedin.profile.md`
- changed: `skills/kipory-build/references/functions/location.resolve.md`
- changed: `skills/kipory-build/references/functions/place.details.md`
- changed: `skills/kipory-build/references/functions/place.reviews.md`
- changed: `skills/kipory-build/references/functions/place.search.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.enqueue-process.md`
- changed: `skills/kipory-build/references/functions/reddit.comments.md`
- changed: `skills/kipory-build/references/functions/reddit.post.md`
- changed: `skills/kipory-build/references/functions/reddit.posts.md`
- changed: `skills/kipory-build/references/functions/reddit.search.md`
- changed: `skills/kipory-build/references/functions/telegram.search-channels.md`
- changed: `skills/kipory-build/references/functions/threads.post.md`
- changed: `skills/kipory-build/references/functions/threads.posts.md`
- changed: `skills/kipory-build/references/functions/threads.profile.md`
- changed: `skills/kipory-build/references/functions/threads.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.ads.md`
- changed: `skills/kipory-build/references/functions/tiktok.audience.md`
- changed: `skills/kipory-build/references/functions/tiktok.comments.md`
- changed: `skills/kipory-build/references/functions/tiktok.followers.md`
- changed: `skills/kipory-build/references/functions/tiktok.following.md`
- changed: `skills/kipory-build/references/functions/tiktok.post.md`
- changed: `skills/kipory-build/references/functions/tiktok.posts.md`
- changed: `skills/kipory-build/references/functions/tiktok.profile.md`
- changed: `skills/kipory-build/references/functions/tiktok.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.transcript.md`
- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-build/references/functions/web.rankings.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/functions/web.traffic.md`
- changed: `skills/kipory-build/references/functions/x.posts.md`
- changed: `skills/kipory-build/references/functions/x.profile.md`
- changed: `skills/kipory-build/references/functions/x.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.channel.md`
- changed: `skills/kipory-build/references/functions/youtube.comments.md`
- changed: `skills/kipory-build/references/functions/youtube.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-build/references/functions/youtube.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.trending.md`
- changed: `skills/kipory-build/references/functions/youtube.video.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/expand.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/files-and-imports.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/balance.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/pitfalls.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/pitfalls.md`

## 1.20261212.115947 — 2026-12-12

Synced from the Kipory monorepo at `e0e09b49b`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261212.92214 — 2026-12-12

Synced from the Kipory monorepo at `968d4d64b`.

Routes added: `GET /v1/organizations/{nodeId}/billing`, `POST /v1/organizations/{nodeId}/billing/checkout`, `POST /v1/organizations/{nodeId}/billing/portal`.

- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/turn-zero.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/errors.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/balance.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/pitfalls.md`

## 1.20261211.11833 — 2026-12-11

Synced from the Kipory monorepo at `9aeb60316`.

- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-evolve/references/refusals-and-cascades.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-gather/references/reading-a-page.md`
- changed: `skills/kipory-gather/references/recipes.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261210.191025 — 2026-12-10

Synced from the Kipory monorepo at `e291b29c4`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261210.133538 — 2026-12-10

Synced from the Kipory monorepo at `112e1b72b`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261210.41209 — 2026-12-10

Synced from the Kipory monorepo at `dd503368f`.

- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-gather/references/connections.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/pitfalls.md`
- changed: `skills/kipory-operate/references/spend-reads.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/pitfalls.md`
- changed: `skills/kipory-retrieve/references/pitfalls.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261210.33326 — 2026-12-10

Synced from the Kipory monorepo at `90bb05241`.

- changed: `skills/kipory-build/references/functions/pdf.parse.md`
- changed: `skills/kipory-build/references/functions/pdf.screenshot.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261210.23023 — 2026-12-10

Synced from the Kipory monorepo at `c0a4983be`.

- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/email.send.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`

## 1.20261210.11149 — 2026-12-10

Synced from the Kipory monorepo at `a9f4b99af`.

Routes added: `GET /v1/projects/{nodeId}/ui`.

- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-ui/SKILL.md`

## 1.20261209.173413 — 2026-12-09

Synced from the Kipory monorepo at `01332b5a5`.

Routes added: `GET /v1/projects/{nodeId}/usage/standing`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/spend.md`

## 1.20261209.130103 — 2026-12-09

Synced from the Kipory monorepo at `e82d4963a`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-ui/SKILL.md`
- changed: `skills/kipory-ui/references/checks.md`
- changed: `skills/kipory-ui/references/default-ui.md`
- changed: `skills/kipory-ui/references/forms-and-actions.md`
- changed: `skills/kipory-ui/references/menu-and-theme.md`
- changed: `skills/kipory-ui/references/pages-and-values.md`
- changed: `skills/kipory-ui/references/sign-in-and-sharing.md`

## 1.20261209.120743 — 2026-12-09

Synced from the Kipory monorepo at `abb560690`.

Routes added: `GET /v1/agent-pairings/{id}`, `POST /v1/agent-pairings/`, `POST /v1/agent-pairings/redeem`.

- changed: `README.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/turn-zero.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`

## 1.20261209.82209 — 2026-12-09

Synced from the Kipory monorepo at `0dab78ed1`.

- changed: `skills/kipory-build/references/utilities.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261208.174458 — 2026-12-08

Synced from the Kipory monorepo at `1686deb70`.

Routes added: `GET /v1/flows/{id}/step-runs`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/api/steps.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`

## 1.20261207.141518 — 2026-12-07

Synced from the Kipory monorepo at `75bd43acc`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261207.93056 — 2026-12-07

Synced from the Kipory monorepo at `ce227eac3`.

- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-ui/SKILL.md`
- changed: `skills/kipory-ui/references/checks.md`
- changed: `skills/kipory-ui/references/components.md`
- changed: `skills/kipory-ui/references/default-ui.md`
- changed: `skills/kipory-ui/references/forms-and-actions.md`
- changed: `skills/kipory-ui/references/management-ui.md`
- changed: `skills/kipory-ui/references/menu-and-theme.md`
- changed: `skills/kipory-ui/references/pages-and-values.md`

## 1.20261207.84017 — 2026-12-07

Synced from the Kipory monorepo at `fdf30f8e1`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`

## 1.20261206.130855 — 2026-12-06

Synced from the Kipory monorepo at `b390b9945`.

- changed: `skills/kipory-build/references/action-inputs.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/api/steps.md`
- changed: `skills/kipory-build/references/functions/push.send.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/mcp-tools.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/embeddings.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`
- changed: `skills/kipory-prove/references/api/evals.md`

## 1.20261206.104331 — 2026-12-06

Synced from the Kipory monorepo at `159dfe4bf`.

- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`

## 1.20261205.183522 — 2026-12-05

Synced from the Kipory monorepo at `cd6ee53e7`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/api/steps.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/fan-out.md`
- changed: `skills/kipory-build/references/functions/expressions.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/queries.md`
- changed: `skills/kipory-build/references/query-endpoints.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-build/references/utilities.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/mcp-tools.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/pitfalls.md`
- changed: `skills/kipory-gather/references/connections.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261205.152058 — 2026-12-05

Synced from the Kipory monorepo at `cb167f78e`.

- changed: `skills/kipory-connect/references/refusal-codes.md`

## 1.20261205.60447 — 2026-12-05

Synced from the Kipory monorepo at `5566aa235`.

- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261204.232507 — 2026-12-04

Synced from the Kipory monorepo at `895014008`.

- changed: `skills/kipory-build/references/action-inputs.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/audio.metadata.md`
- changed: `skills/kipory-build/references/functions/facebook.ad.md`
- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/facebook.page.md`
- changed: `skills/kipory-build/references/functions/facebook.posts.md`
- changed: `skills/kipory-build/references/functions/file.stats.md`
- changed: `skills/kipory-build/references/functions/flow.continue.md`
- changed: `skills/kipory-build/references/functions/flow.start-per-person.md`
- changed: `skills/kipory-build/references/functions/google.ad.md`
- changed: `skills/kipory-build/references/functions/google.ads.md`
- changed: `skills/kipory-build/references/functions/image.metadata.md`
- changed: `skills/kipory-build/references/functions/instagram.comments.md`
- changed: `skills/kipory-build/references/functions/instagram.post.md`
- changed: `skills/kipory-build/references/functions/instagram.posts.md`
- changed: `skills/kipory-build/references/functions/instagram.profile.md`
- changed: `skills/kipory-build/references/functions/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/functions/instagram.search.md`
- changed: `skills/kipory-build/references/functions/linkedin.ad.md`
- changed: `skills/kipory-build/references/functions/linkedin.ads.md`
- changed: `skills/kipory-build/references/functions/linkedin.company.md`
- changed: `skills/kipory-build/references/functions/linkedin.post.md`
- changed: `skills/kipory-build/references/functions/linkedin.posts.md`
- changed: `skills/kipory-build/references/functions/linkedin.profile.md`
- changed: `skills/kipory-build/references/functions/location.resolve.md`
- changed: `skills/kipory-build/references/functions/pdf.parse.md`
- changed: `skills/kipory-build/references/functions/place.details.md`
- changed: `skills/kipory-build/references/functions/place.reviews.md`
- changed: `skills/kipory-build/references/functions/place.search.md`
- changed: `skills/kipory-build/references/functions/push.send.md`
- changed: `skills/kipory-build/references/functions/record.aggregate.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.link-assert.md`
- changed: `skills/kipory-build/references/functions/record.link-counts.md`
- changed: `skills/kipory-build/references/functions/record.link-retract.md`
- changed: `skills/kipory-build/references/functions/record.links.md`
- changed: `skills/kipory-build/references/functions/record.merge.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/functions/record.shares.md`
- changed: `skills/kipory-build/references/functions/reddit.comments.md`
- changed: `skills/kipory-build/references/functions/reddit.post.md`
- changed: `skills/kipory-build/references/functions/reddit.posts.md`
- changed: `skills/kipory-build/references/functions/reddit.search.md`
- changed: `skills/kipory-build/references/functions/source.unwatch.md`
- changed: `skills/kipory-build/references/functions/source.watch.md`
- changed: `skills/kipory-build/references/functions/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/functions/telegram.search-channels.md`
- changed: `skills/kipory-build/references/functions/term.search.md`
- changed: `skills/kipory-build/references/functions/term.upsert.md`
- changed: `skills/kipory-build/references/functions/text.decide.md`
- changed: `skills/kipory-build/references/functions/text.rerank.md`
- changed: `skills/kipory-build/references/functions/threads.post.md`
- changed: `skills/kipory-build/references/functions/threads.posts.md`
- changed: `skills/kipory-build/references/functions/threads.profile.md`
- changed: `skills/kipory-build/references/functions/threads.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.ads.md`
- changed: `skills/kipory-build/references/functions/tiktok.audience.md`
- changed: `skills/kipory-build/references/functions/tiktok.comments.md`
- changed: `skills/kipory-build/references/functions/tiktok.followers.md`
- changed: `skills/kipory-build/references/functions/tiktok.following.md`
- changed: `skills/kipory-build/references/functions/tiktok.post.md`
- changed: `skills/kipory-build/references/functions/tiktok.posts.md`
- changed: `skills/kipory-build/references/functions/tiktok.profile.md`
- changed: `skills/kipory-build/references/functions/tiktok.search.md`
- changed: `skills/kipory-build/references/functions/url.metadata.md`
- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/vocabulary.aggregate.md`
- changed: `skills/kipory-build/references/functions/vocabulary.resolve.md`
- changed: `skills/kipory-build/references/functions/web.rankings.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/functions/web.traffic.md`
- changed: `skills/kipory-build/references/functions/x.posts.md`
- changed: `skills/kipory-build/references/functions/x.profile.md`
- changed: `skills/kipory-build/references/functions/youtube.channel.md`
- changed: `skills/kipory-build/references/functions/youtube.comments.md`
- changed: `skills/kipory-build/references/functions/youtube.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-build/references/functions/youtube.trending.md`
- changed: `skills/kipory-build/references/functions/youtube.video.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/connections.md`
- changed: `skills/kipory-gather/references/recipes.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261204.193258 — 2026-12-04

Synced from the Kipory monorepo at `9f1e1b9fc`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-gather/references/api/services.md`

## 1.20261204.112758 — 2026-12-04

Synced from the Kipory monorepo at `95395b6dd`.

- changed: `skills/kipory-build/references/functions/image.decode-qr.md`
- changed: `skills/kipory-build/references/functions/pdf.screenshot.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261204.34600 — 2026-12-04

Synced from the Kipory monorepo at `f054f8996`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-ui/references/forms-and-actions.md`
- changed: `skills/kipory-ui/references/management-ui.md`

## 1.20261203.233954 — 2026-12-03

Synced from the Kipory monorepo at `886737617`.

- changed: `skills/kipory-build/references/functions/term.upsert.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261202.182221 — 2026-12-02

Synced from the Kipory monorepo at `06b767643`.

- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/errors.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/pitfalls.md`
- changed: `skills/kipory-ui/SKILL.md`
- changed: `skills/kipory-ui/references/management-ui.md`

## 1.20261202.141348 — 2026-12-02

Synced from the Kipory monorepo at `5cf500c0e`.

Functions added: `file.from-base64`.

- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/expressions.md`
- added: `skills/kipory-build/references/functions/file.from-base64.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-extract/SKILL.md`

## 1.20261202.90802 — 2026-12-02

Synced from the Kipory monorepo at `e4dce315f`.

Routes added: `DELETE /v1/me/accounts/{service}`, `DELETE /v1/nodes/{nodeId}/accounts/{service}`, `DELETE /v1/nodes/{nodeId}/service-switches/{service}`, `DELETE /v1/nodes/{nodeId}/service-switches/{service}/{function}`, `DELETE /v1/nodes/{nodeId}/sign-in-apps/{family}`, `DELETE /v1/projects/{nodeId}/accounts/{service}`, `DELETE /v1/projects/{nodeId}/accounts/{service}/people/{userId}`, `GET /v1/event-subscriptions/`, `GET /v1/event-subscriptions/{id}`, `GET /v1/me/accounts`, `GET /v1/nodes/{nodeId}/accounts`, `GET /v1/nodes/{nodeId}/service-switches`, `GET /v1/nodes/{nodeId}/sign-in-apps`, `GET /v1/oauth/callback/{family}`, `GET /v1/projects/{nodeId}/accounts`, `GET /v1/services/`, `GET /v1/services/{slug}`, `GET /v1/services/{slug}/icon`, `PATCH /v1/event-subscriptions/{id}`, `POST /v1/event-subscriptions/{id}/rotate-address`, `POST /v1/event-subscriptions/{id}/verification`, `POST /v1/me/accounts/{service}/connect-link`, `POST /v1/nodes/{nodeId}/accounts/{service}/authorizations`, `POST /v1/nodes/{nodeId}/sign-in-apps/{family}/incoming-secret`, `POST /v1/nodes/{nodeId}/sign-in-apps/{family}/verification`, `POST /v1/projects/{nodeId}/accounts/{service}/authorizations`, `POST /v1/sources/{id}/signing-secret`, `PUT /v1/nodes/{nodeId}/service-switches/{service}`, `PUT /v1/nodes/{nodeId}/service-switches/{service}/{function}`, `PUT /v1/nodes/{nodeId}/sign-in-apps/{family}`.

- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/facebook.ad.md`
- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/facebook.page.md`
- changed: `skills/kipory-build/references/functions/facebook.posts.md`
- changed: `skills/kipory-build/references/functions/file.read-text.md`
- changed: `skills/kipory-build/references/functions/google.ad.md`
- changed: `skills/kipory-build/references/functions/google.ads.md`
- changed: `skills/kipory-build/references/functions/instagram.comments.md`
- changed: `skills/kipory-build/references/functions/instagram.post.md`
- changed: `skills/kipory-build/references/functions/instagram.posts.md`
- changed: `skills/kipory-build/references/functions/instagram.profile.md`
- changed: `skills/kipory-build/references/functions/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/functions/instagram.search.md`
- changed: `skills/kipory-build/references/functions/linkedin.ad.md`
- changed: `skills/kipory-build/references/functions/linkedin.ads.md`
- changed: `skills/kipory-build/references/functions/linkedin.company.md`
- changed: `skills/kipory-build/references/functions/linkedin.post.md`
- changed: `skills/kipory-build/references/functions/linkedin.posts.md`
- changed: `skills/kipory-build/references/functions/linkedin.profile.md`
- changed: `skills/kipory-build/references/functions/location.resolve.md`
- changed: `skills/kipory-build/references/functions/place.details.md`
- changed: `skills/kipory-build/references/functions/place.reviews.md`
- changed: `skills/kipory-build/references/functions/place.search.md`
- changed: `skills/kipory-build/references/functions/reddit.comments.md`
- changed: `skills/kipory-build/references/functions/reddit.post.md`
- changed: `skills/kipory-build/references/functions/reddit.posts.md`
- changed: `skills/kipory-build/references/functions/reddit.search.md`
- changed: `skills/kipory-build/references/functions/source.unwatch.md`
- changed: `skills/kipory-build/references/functions/source.watch.md`
- changed: `skills/kipory-build/references/functions/telegram.search-channels.md`
- changed: `skills/kipory-build/references/functions/threads.post.md`
- changed: `skills/kipory-build/references/functions/threads.posts.md`
- changed: `skills/kipory-build/references/functions/threads.profile.md`
- changed: `skills/kipory-build/references/functions/threads.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.ads.md`
- changed: `skills/kipory-build/references/functions/tiktok.audience.md`
- changed: `skills/kipory-build/references/functions/tiktok.comments.md`
- changed: `skills/kipory-build/references/functions/tiktok.followers.md`
- changed: `skills/kipory-build/references/functions/tiktok.following.md`
- changed: `skills/kipory-build/references/functions/tiktok.post.md`
- changed: `skills/kipory-build/references/functions/tiktok.posts.md`
- changed: `skills/kipory-build/references/functions/tiktok.profile.md`
- changed: `skills/kipory-build/references/functions/tiktok.search.md`
- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-build/references/functions/web.rankings.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/functions/web.traffic.md`
- changed: `skills/kipory-build/references/functions/x.posts.md`
- changed: `skills/kipory-build/references/functions/x.profile.md`
- changed: `skills/kipory-build/references/functions/youtube.channel.md`
- changed: `skills/kipory-build/references/functions/youtube.comments.md`
- changed: `skills/kipory-build/references/functions/youtube.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-build/references/functions/youtube.trending.md`
- changed: `skills/kipory-build/references/functions/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-channels/SKILL.md`
- added: `skills/kipory-channels/references/api/event-subscriptions.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/api/connections.md`
- added: `skills/kipory-gather/references/api/services.md`
- changed: `skills/kipory-gather/references/connections-sign-in.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- added: `skills/kipory-gather/references/services.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261201.122402 — 2026-12-01

Synced from the Kipory monorepo at `30571261f`.

Routes added: `GET /v1/records/{id}/changes`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/reading-records.md`
- changed: `skills/kipory-ui/references/management-ui.md`

## 1.20261130.220804 — 2026-11-30

Synced from the Kipory monorepo at `f55713ea9`.

Routes added: `DELETE /v1/_ui/admin/records/{id}`, `GET /v1/_ui/admin`, `GET /v1/_ui/admin/files/{id}/download-url`, `GET /v1/_ui/admin/records`, `GET /v1/_ui/admin/records/{id}`, `GET /v1/_ui/admin/records/{id}/changes`, `GET /v1/_ui/admin/tables`, `PATCH /v1/_ui/admin/records/{id}`, `POST /v1/_ui/admin/records`, `POST /v1/_ui/admin/records/{id}/reprocess`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/errors.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/pitfalls.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-ui/SKILL.md`
- changed: `skills/kipory-ui/references/checks.md`
- added: `skills/kipory-ui/references/management-ui.md`

## 1.20261130.124547 — 2026-11-30

Synced from the Kipory monorepo at `2f1347d1c`.

- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/reports.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`

## 1.20261130.100233 — 2026-11-30

Synced from the Kipory monorepo at `74d7fb7ab`.

- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`

## 1.20261129.123618 — 2026-11-29

Synced from the Kipory monorepo at `46575500d`.

- changed: `skills/kipory-build/references/action-inputs.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/query-endpoints.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/errors.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/pitfalls.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-expose/references/tools.md`
- changed: `skills/kipory-gather/references/recipes.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-ui/SKILL.md`
- changed: `skills/kipory-ui/references/checks.md`
- changed: `skills/kipory-ui/references/default-ui.md`
- changed: `skills/kipory-ui/references/menu-and-theme.md`
- changed: `skills/kipory-ui/references/pages-and-values.md`

## 1.20261127.210639 — 2026-11-27

Synced from the Kipory monorepo at `6dbe23023`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/bulk-reprocess.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/spend.md`

## 1.20261127.101833 — 2026-11-27

Synced from the Kipory monorepo at `c89ecb7ac`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-ui/references/checks.md`
- changed: `skills/kipory-ui/references/default-ui.md`
- changed: `skills/kipory-ui/references/forms-and-actions.md`
- changed: `skills/kipory-ui/references/sign-in-and-sharing.md`

## 1.20261126.173620 — 2026-11-26

Synced from the Kipory monorepo at `2e6e860d0`.

- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/tools.md`

## 1.20261126.134136 — 2026-11-26

Synced from the Kipory monorepo at `eb3a1267d`.

Routes added: `GET /v1/_ui/`, `GET /v1/_ui/people`.

- changed: `README.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/api/steps.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-evolve/references/pitfalls.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/mcp-tools.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/pitfalls.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- added: `skills/kipory-ui/SKILL.md`
- added: `skills/kipory-ui/references/checks.md`
- added: `skills/kipory-ui/references/components.md`
- added: `skills/kipory-ui/references/default-ui.md`
- added: `skills/kipory-ui/references/forms-and-actions.md`
- added: `skills/kipory-ui/references/menu-and-theme.md`
- added: `skills/kipory-ui/references/pages-and-values.md`
- added: `skills/kipory-ui/references/sign-in-and-sharing.md`

## 1.20261125.225452 — 2026-11-25

Synced from the Kipory monorepo at `ef05e34e5`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/tools.md`

## 1.20261125.185721 — 2026-11-25

Synced from the Kipory monorepo at `82680f9e4`.

Routes added: `DELETE /v1/mcp-tools/{id}`, `DELETE /v1/me/connected-apps/{id}`, `GET /v1/authorize-requests/{id}`, `GET /v1/mcp-tools/`, `GET /v1/mcp-tools/{id}`, `GET /v1/me/connected-apps`, `GET /v1/projects/{nodeId}/connected-apps`, `GET /v1/projects/{nodeId}/connected-apps/decisions`, `PATCH /v1/mcp-tools/{id}`, `POST /v1/mcp-tools/`, `POST /v1/me/authorize-requests/{id}/decision`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/api/steps.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/queries.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/rejected-requests.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- added: `skills/kipory-expose/references/api/mcp-tools.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/pitfalls.md`
- added: `skills/kipory-expose/references/tools.md`
- changed: `skills/kipory-gather/references/url-send.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`

## 1.20261124.101918 — 2026-11-24

Synced from the Kipory monorepo at `eb282d1dc`.

- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261124.83446 — 2026-11-24

Synced from the Kipory monorepo at `c32fce763`.

- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-connect/SKILL.md`

## 1.20261123.213058 — 2026-11-23

Synced from the Kipory monorepo at `01ba6dbce`.

Functions added: `record.shares`, `text.match`.

Functions removed: `record.grants`, `record.list`, `record.teardown`, `request.refuse`, `state.read`, `state.write`, `telegram.stats`, `term.threshold-gate`, `text.extract`, `value.first-non-empty`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/action-inputs.md`
- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/steps.md`
- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/fan-out.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/audio.transcribe.md`
- changed: `skills/kipory-build/references/functions/email.send.md`
- changed: `skills/kipory-build/references/functions/event.emit.md`
- changed: `skills/kipory-build/references/functions/expressions.md`
- changed: `skills/kipory-build/references/functions/facebook.ad.md`
- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/facebook.page.md`
- changed: `skills/kipory-build/references/functions/facebook.posts.md`
- changed: `skills/kipory-build/references/functions/flow.continue.md`
- changed: `skills/kipory-build/references/functions/flow.invoke.md`
- changed: `skills/kipory-build/references/functions/flow.start-per-person.md`
- changed: `skills/kipory-build/references/functions/google.ad.md`
- changed: `skills/kipory-build/references/functions/google.ads.md`
- changed: `skills/kipory-build/references/functions/instagram.comments.md`
- changed: `skills/kipory-build/references/functions/instagram.post.md`
- changed: `skills/kipory-build/references/functions/instagram.posts.md`
- changed: `skills/kipory-build/references/functions/instagram.profile.md`
- changed: `skills/kipory-build/references/functions/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/functions/instagram.search.md`
- changed: `skills/kipory-build/references/functions/instagram.transcript.md`
- changed: `skills/kipory-build/references/functions/linkedin.ad.md`
- changed: `skills/kipory-build/references/functions/linkedin.ads.md`
- changed: `skills/kipory-build/references/functions/linkedin.company.md`
- changed: `skills/kipory-build/references/functions/linkedin.post.md`
- changed: `skills/kipory-build/references/functions/linkedin.posts.md`
- changed: `skills/kipory-build/references/functions/linkedin.profile.md`
- changed: `skills/kipory-build/references/functions/list.concat.md`
- changed: `skills/kipory-build/references/functions/location.resolve.md`
- changed: `skills/kipory-build/references/functions/place.details.md`
- changed: `skills/kipory-build/references/functions/place.reviews.md`
- changed: `skills/kipory-build/references/functions/place.search.md`
- changed: `skills/kipory-build/references/functions/push.send.md`
- removed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/functions/record.grants.md`
- removed: `skills/kipory-build/references/functions/record.teardown.md`
- changed: `skills/kipory-build/references/functions/reddit.comments.md`
- changed: `skills/kipory-build/references/functions/reddit.post.md`
- changed: `skills/kipory-build/references/functions/reddit.posts.md`
- changed: `skills/kipory-build/references/functions/reddit.search.md`
- removed: `skills/kipory-build/references/functions/request.refuse.md`
- changed: `skills/kipory-build/references/functions/request.verify-signature.md`
- changed: `skills/kipory-build/references/functions/source.unwatch.md`
- changed: `skills/kipory-build/references/functions/source.watch.md`
- removed: `skills/kipory-build/references/functions/state.read.md`
- removed: `skills/kipory-build/references/functions/state.write.md`
- changed: `skills/kipory-build/references/functions/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/functions/telegram.search-channels.md`
- removed: `skills/kipory-build/references/functions/telegram.stats.md`
- changed: `skills/kipory-build/references/functions/term.search.md`
- removed: `skills/kipory-build/references/functions/term.threshold-gate.md`
- changed: `skills/kipory-build/references/functions/term.upsert.md`
- changed: `skills/kipory-build/references/functions/text.chunk.md`
- changed: `skills/kipory-build/references/functions/text.csv.md`
- changed: `skills/kipory-build/references/functions/text.decide.md`
- changed: `skills/kipory-build/references/functions/text.detect-language.md`
- changed: `skills/kipory-build/references/functions/text.interpolate.md`
- changed: `skills/kipory-build/references/functions/text.extract.md`
- changed: `skills/kipory-build/references/functions/text.sanitize.md`
- changed: `skills/kipory-build/references/functions/threads.post.md`
- changed: `skills/kipory-build/references/functions/threads.posts.md`
- changed: `skills/kipory-build/references/functions/threads.profile.md`
- changed: `skills/kipory-build/references/functions/threads.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.ads.md`
- changed: `skills/kipory-build/references/functions/tiktok.audience.md`
- changed: `skills/kipory-build/references/functions/tiktok.comments.md`
- changed: `skills/kipory-build/references/functions/tiktok.followers.md`
- changed: `skills/kipory-build/references/functions/tiktok.following.md`
- changed: `skills/kipory-build/references/functions/tiktok.post.md`
- changed: `skills/kipory-build/references/functions/tiktok.posts.md`
- changed: `skills/kipory-build/references/functions/tiktok.profile.md`
- changed: `skills/kipory-build/references/functions/tiktok.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.transcript.md`
- changed: `skills/kipory-build/references/functions/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-build/references/functions/url.metadata.md`
- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-build/references/functions/url.send.md`
- changed: `skills/kipory-build/references/functions/value.build.md`
- removed: `skills/kipory-build/references/functions/value.first-non-empty.md`
- changed: `skills/kipory-build/references/functions/value.transform.md`
- changed: `skills/kipory-build/references/functions/vocabulary.aggregate.md`
- changed: `skills/kipory-build/references/functions/vocabulary.resolve.md`
- changed: `skills/kipory-build/references/functions/web.rankings.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/functions/web.traffic.md`
- changed: `skills/kipory-build/references/functions/x.posts.md`
- changed: `skills/kipory-build/references/functions/x.profile.md`
- changed: `skills/kipory-build/references/functions/x.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.channel.md`
- changed: `skills/kipory-build/references/functions/youtube.comments.md`
- changed: `skills/kipory-build/references/functions/youtube.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-build/references/functions/youtube.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.trending.md`
- changed: `skills/kipory-build/references/functions/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/queries.md`
- changed: `skills/kipory-build/references/query-endpoints.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-build/references/record-query.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-build/references/utilities.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-data/references/in-flow-reprocess.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-data/references/sharing-records.md`
- changed: `skills/kipory-diagnose/references/trace-values.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/recipes.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-gather/references/url-send.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-model/references/pitfalls.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`

## 1.20261123.95502 — 2026-11-23

Synced from the Kipory monorepo at `ad797666b`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-model/references/packs/embeddings.md`
- changed: `skills/kipory-model/references/pitfalls.md`
- changed: `skills/kipory-retrieve/SKILL.md`

## 1.20261122.203647 — 2026-11-22

Synced from the Kipory monorepo at `d540f0000`.

- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/embedding-profile-setup.md`
- changed: `skills/kipory-model/references/packs/embeddings.md`
- changed: `skills/kipory-model/references/pitfalls.md`

## 1.20261122.114817 — 2026-11-22

Synced from the Kipory monorepo at `87a0f204f`.

- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/functions/audio.transcribe.md`
- changed: `skills/kipory-build/references/functions/email.send.md`
- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/file.copy.md`
- changed: `skills/kipory-build/references/functions/file.download-url.md`
- changed: `skills/kipory-build/references/functions/file.read-text.md`
- changed: `skills/kipory-build/references/functions/flow.invoke.md`
- changed: `skills/kipory-build/references/functions/google.ads.md`
- changed: `skills/kipory-build/references/functions/image.metadata.md`
- changed: `skills/kipory-build/references/functions/image.resize.md`
- changed: `skills/kipory-build/references/functions/instagram.comments.md`
- changed: `skills/kipory-build/references/functions/linkedin.ads.md`
- changed: `skills/kipory-build/references/functions/pdf.screenshot.md`
- changed: `skills/kipory-build/references/functions/place.reviews.md`
- changed: `skills/kipory-build/references/functions/place.search.md`
- changed: `skills/kipory-build/references/functions/push.send.md`
- changed: `skills/kipory-build/references/functions/record.aggregate.md`
- changed: `skills/kipory-build/references/functions/record.append.md`
- changed: `skills/kipory-build/references/functions/record.count.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.delete.md`
- changed: `skills/kipory-build/references/functions/record.enqueue-process.md`
- changed: `skills/kipory-build/references/functions/record.link-assert.md`
- changed: `skills/kipory-build/references/functions/record.link-counts.md`
- changed: `skills/kipory-build/references/functions/record.link-retract.md`
- changed: `skills/kipory-build/references/functions/record.links.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.merge.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/functions/record.teardown.md`
- changed: `skills/kipory-build/references/functions/record.update.md`
- changed: `skills/kipory-build/references/functions/request.refuse.md`
- changed: `skills/kipory-build/references/functions/request.verify-signature.md`
- changed: `skills/kipory-build/references/functions/source.unwatch.md`
- changed: `skills/kipory-build/references/functions/source.watch.md`
- changed: `skills/kipory-build/references/functions/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/functions/term.search.md`
- changed: `skills/kipory-build/references/functions/term.threshold-gate.md`
- changed: `skills/kipory-build/references/functions/text.chunk.md`
- changed: `skills/kipory-build/references/functions/text.csv.md`
- changed: `skills/kipory-build/references/functions/text.detect-language.md`
- changed: `skills/kipory-build/references/functions/text.extract.md`
- changed: `skills/kipory-build/references/functions/text.generate.md`
- changed: `skills/kipory-build/references/functions/text.rerank.md`
- changed: `skills/kipory-build/references/functions/text.sanitize.md`
- changed: `skills/kipory-build/references/functions/tiktok.ads.md`
- changed: `skills/kipory-build/references/functions/tiktok.transcript.md`
- changed: `skills/kipory-build/references/functions/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-build/references/functions/url.metadata.md`
- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-build/references/functions/url.send.md`
- changed: `skills/kipory-build/references/functions/value.build.md`
- changed: `skills/kipory-build/references/functions/value.first-non-empty.md`
- changed: `skills/kipory-build/references/functions/value.transform.md`
- changed: `skills/kipory-build/references/functions/vocabulary.aggregate.md`
- changed: `skills/kipory-build/references/functions/vocabulary.resolve.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/functions/youtube.channel.md`
- changed: `skills/kipory-build/references/functions/youtube.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.trending.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261122.70533 — 2026-11-22

Synced from the Kipory monorepo at `79a02a397`.

- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/balance.md`
- changed: `skills/kipory-operate/references/packs/credits.md`

## 1.20261122.51831 — 2026-11-22

Synced from the Kipory monorepo at `052458cf7`.

- changed: `skills/kipory-build/references/action-inputs.md`
- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/errors.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261122.33601 — 2026-11-22

Synced from the Kipory monorepo at `548dab2e4`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/api/connections.md`
- added: `skills/kipory-gather/references/connections-sign-in.md`
- changed: `skills/kipory-gather/references/connections.md`
- changed: `skills/kipory-secrets/SKILL.md`

## 1.20261121.191256 — 2026-11-21

Synced from the Kipory monorepo at `0ac4f4434`.

Functions removed: `record.view`.

Routes added: `DELETE /v1/embeddings/{id}`, `DELETE /v1/tables/{id}/queries/{key}`, `DELETE /v1/tables/{id}/selections/{key}`, `GET /v1/embeddings/`, `GET /v1/embeddings/{id}`, `GET /v1/projects/{nodeId}/mail`, `GET /v1/projects/{nodeId}/requires`, `GET /v1/tables/{id}/queries`, `GET /v1/tables/{id}/queries/{key}`, `GET /v1/tables/{id}/selections`, `GET /v1/tables/{id}/selections/{key}`, `PATCH /v1/embeddings/{id}`, `PATCH /v1/tables/{id}/queries/{key}`, `PATCH /v1/tables/{id}/selections/{key}`, `POST /v1/embeddings/`, `POST /v1/embeddings/{id}/activate`, `POST /v1/embeddings/{id}/generations`, `POST /v1/tables/{id}/queries`, `POST /v1/tables/{id}/queries/{key}/preview`, `POST /v1/tables/{id}/selections`, `PUT /v1/projects/{nodeId}/mail`.

Routes removed: `DELETE /v1/embedding-profiles/{id}`, `DELETE /v1/relation-pairings/{id}`, `DELETE /v1/sources/{id}`, `GET /v1/embedding-profiles/`, `GET /v1/embedding-profiles/{id}`, `GET /v1/relation-pairings/`, `GET /v1/relation-pairings/{id}`, `PATCH /v1/embedding-profiles/{id}`, `PATCH /v1/sources/{id}`, `POST /v1/embedding-profiles/`, `POST /v1/embedding-profiles/{id}/activate`, `POST /v1/embedding-profiles/{id}/generations`, `POST /v1/relation-pairings/`, `POST /v1/sources/`, `POST /v1/views/{key}/preview`.

- changed: `README.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/action-inputs.md`
- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/api/steps.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/fan-out.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/email.send.md`
- changed: `skills/kipory-build/references/functions/list.concat.md`
- changed: `skills/kipory-build/references/functions/record.aggregate.md`
- changed: `skills/kipory-build/references/functions/record.append.md`
- changed: `skills/kipory-build/references/functions/record.count.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- removed: `skills/kipory-build/references/functions/record.view.md`
- changed: `skills/kipory-build/references/functions/term.search.md`
- changed: `skills/kipory-build/references/functions/term.threshold-gate.md`
- changed: `skills/kipory-build/references/functions/term.upsert.md`
- changed: `skills/kipory-build/references/functions/text.decide.md`
- changed: `skills/kipory-build/references/functions/text.generate.md`
- changed: `skills/kipory-build/references/functions/value.transform.md`
- changed: `skills/kipory-build/references/functions/vocabulary.aggregate.md`
- changed: `skills/kipory-build/references/functions/vocabulary.resolve.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/authoring-order.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- added: `skills/kipory-build/references/queries.md`
- added: `skills/kipory-build/references/query-endpoints.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-build/references/record-query.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-build/references/utilities.md`
- removed: `skills/kipory-build/references/view-endpoints.md`
- removed: `skills/kipory-build/references/views.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-channels/references/pitfalls.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/expand.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/bulk-reprocess.md`
- changed: `skills/kipory-data/references/csv-import.md`
- changed: `skills/kipory-data/references/files-and-imports.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-data/references/reading-records.md`
- changed: `skills/kipory-data/references/sharing-records.md`
- changed: `skills/kipory-diagnose/references/api/rejected-requests.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-diagnose/references/how-a-run-closed.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-evolve/references/pitfalls.md`
- changed: `skills/kipory-evolve/references/refusals-and-cascades.md`
- changed: `skills/kipory-evolve/references/rehearsals.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/pitfalls.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-gather/references/recipes.md`
- changed: `skills/kipory-gather/references/url-send.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/embedding-profile-setup.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-model/references/pitfalls.md`
- changed: `skills/kipory-model/references/vocabulary-setup.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/balance.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/pitfalls.md`
- changed: `skills/kipory-operate/references/spend-reads.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-retrieve/references/like-a-record.md`
- changed: `skills/kipory-retrieve/references/pipeline.md`
- changed: `skills/kipory-retrieve/references/pitfalls.md`
- changed: `skills/kipory-secrets/SKILL.md`

## 1.20261120.222740 — 2026-11-20

Synced from the Kipory monorepo at `f06f7d8db`.

Routes added: `GET /v1/record-reprocesses/{id}`, `PATCH /v1/record-reprocesses/{id}`, `POST /v1/record-reprocesses/`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- added: `skills/kipory-data/references/bulk-reprocess.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-evolve/references/refusals-and-cascades.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261120.141804 — 2026-11-20

Synced from the Kipory monorepo at `bb9220250`.

- changed: `skills/kipory-build/references/functions/flow.invoke.md`
- changed: `skills/kipory-build/references/functions/record.aggregate.md`
- changed: `skills/kipory-build/references/functions/record.append.md`
- changed: `skills/kipory-build/references/functions/record.count.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/functions/vocabulary.aggregate.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/views.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/sharing-records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-evolve/references/refusals-and-cascades.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/pitfalls.md`

## 1.20261120.61852 — 2026-11-20

Synced from the Kipory monorepo at `e1ee94237`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`

## 1.20261120.1059 — 2026-11-20

Synced from the Kipory monorepo at `0d9548909`.

- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/events.md`

## 1.20261119.211836 — 2026-11-19

Synced from the Kipory monorepo at `1babbc0c7`.

- changed: `skills/kipory-build/references/api/steps.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/view-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`

## 1.20261119.184701 — 2026-11-19

Synced from the Kipory monorepo at `b3266a00d`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/expand.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-evolve/references/refusals-and-cascades.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261119.150948 — 2026-11-19

Synced from the Kipory monorepo at `b99a892c5`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261119.141533 — 2026-11-19

Synced from the Kipory monorepo at `fb2fc8b5f`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`

## 1.20261119.120703 — 2026-11-19

Synced from the Kipory monorepo at `a716d1508`.

- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`

## 1.20261119.104149 — 2026-11-19

Synced from the Kipory monorepo at `82cf24c7e`.

- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261119.20332 — 2026-11-19

Synced from the Kipory monorepo at `0cf8180c1`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/api/connections.md`
- changed: `skills/kipory-gather/references/connections.md`

## 1.20261119.12503 — 2026-11-19

Synced from the Kipory monorepo at `7076edefe`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/action-inputs.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261118.224438 — 2026-11-18

Synced from the Kipory monorepo at `77559019f`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261118.205451 — 2026-11-18

Synced from the Kipory monorepo at `d1a81967b`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`

## 1.20261118.120437 — 2026-11-18

Synced from the Kipory monorepo at `58c852a9f`.

Routes added: `GET /v1/api-endpoints/{id}/contract-history`.

- changed: `skills/kipory-connect/references/expand.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/errors.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`

## 1.20261117.190232 — 2026-11-17

Synced from the Kipory monorepo at `5e2fad4e7`.

- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-evolve/references/pitfalls.md`
- changed: `skills/kipory-evolve/references/rehearsals.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`

## 1.20261117.100949 — 2026-11-17

Synced from the Kipory monorepo at `6606dc88c`.

- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261117.34546 — 2026-11-17

Synced from the Kipory monorepo at `88e1efad3`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-evolve/references/pitfalls.md`
- changed: `skills/kipory-evolve/references/rehearsals.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`

## 1.20261117.13651 — 2026-11-17

Synced from the Kipory monorepo at `595895c10`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-build/references/utilities.md`
- changed: `skills/kipory-build/references/views.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261115.180937 — 2026-11-15

Synced from the Kipory monorepo at `9d264ed64`.

- changed: `skills/kipory-connect/SKILL.md`

## 1.20261115.152934 — 2026-11-15

Synced from the Kipory monorepo at `5d33a3484`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/api/connections.md`

## 1.20261115.141651 — 2026-11-15

Synced from the Kipory monorepo at `aef00dc9b`.

- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/record-query.md`
- changed: `skills/kipory-build/references/views.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261115.92337 — 2026-11-15

Synced from the Kipory monorepo at `f8652ba78`.

- changed: `skills/kipory-build/references/functions/image.metadata.md`
- changed: `skills/kipory-build/references/functions/record.count.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.teardown.md`
- changed: `skills/kipory-build/references/functions/text.extract.md`
- changed: `skills/kipory-build/references/functions/youtube.channel.md`
- changed: `skills/kipory-build/references/functions/youtube.video.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/pitfalls.md`
- changed: `skills/kipory-secrets/SKILL.md`

## 1.20261114.171241 — 2026-11-14

Synced from the Kipory monorepo at `1cff75ea2`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`

## 1.20261114.72811 — 2026-11-14

Synced from the Kipory monorepo at `b155994b8`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-retrieve/references/pipeline.md`

## 1.20261113.181514 — 2026-11-13

Synced from the Kipory monorepo at `65c592a2f`.

- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/functions/expressions.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261113.91107 — 2026-11-13

Synced from the Kipory monorepo at `5bcb4a02f`.

Functions added: `text.csv`.

- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/text.csv.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`

## 1.20261113.83112 — 2026-11-13

Synced from the Kipory monorepo at `840473ec3`.

- changed: `skills/kipory-build/references/functions/facebook.ad.md`
- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/facebook.page.md`
- changed: `skills/kipory-build/references/functions/facebook.posts.md`
- changed: `skills/kipory-build/references/functions/google.ad.md`
- changed: `skills/kipory-build/references/functions/google.ads.md`
- changed: `skills/kipory-build/references/functions/instagram.comments.md`
- changed: `skills/kipory-build/references/functions/instagram.post.md`
- changed: `skills/kipory-build/references/functions/instagram.posts.md`
- changed: `skills/kipory-build/references/functions/instagram.profile.md`
- changed: `skills/kipory-build/references/functions/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/functions/instagram.search.md`
- changed: `skills/kipory-build/references/functions/instagram.transcript.md`
- changed: `skills/kipory-build/references/functions/linkedin.ad.md`
- changed: `skills/kipory-build/references/functions/linkedin.ads.md`
- changed: `skills/kipory-build/references/functions/linkedin.company.md`
- changed: `skills/kipory-build/references/functions/linkedin.post.md`
- changed: `skills/kipory-build/references/functions/linkedin.posts.md`
- changed: `skills/kipory-build/references/functions/linkedin.profile.md`
- changed: `skills/kipory-build/references/functions/location.resolve.md`
- changed: `skills/kipory-build/references/functions/place.details.md`
- changed: `skills/kipory-build/references/functions/place.reviews.md`
- changed: `skills/kipory-build/references/functions/place.search.md`
- changed: `skills/kipory-build/references/functions/reddit.comments.md`
- changed: `skills/kipory-build/references/functions/reddit.post.md`
- changed: `skills/kipory-build/references/functions/reddit.posts.md`
- changed: `skills/kipory-build/references/functions/reddit.search.md`
- changed: `skills/kipory-build/references/functions/telegram.search-channels.md`
- changed: `skills/kipory-build/references/functions/threads.post.md`
- changed: `skills/kipory-build/references/functions/threads.posts.md`
- changed: `skills/kipory-build/references/functions/threads.profile.md`
- changed: `skills/kipory-build/references/functions/threads.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.ads.md`
- changed: `skills/kipory-build/references/functions/tiktok.audience.md`
- changed: `skills/kipory-build/references/functions/tiktok.comments.md`
- changed: `skills/kipory-build/references/functions/tiktok.followers.md`
- changed: `skills/kipory-build/references/functions/tiktok.following.md`
- changed: `skills/kipory-build/references/functions/tiktok.post.md`
- changed: `skills/kipory-build/references/functions/tiktok.posts.md`
- changed: `skills/kipory-build/references/functions/tiktok.profile.md`
- changed: `skills/kipory-build/references/functions/tiktok.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.transcript.md`
- changed: `skills/kipory-build/references/functions/web.rankings.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/functions/web.traffic.md`
- changed: `skills/kipory-build/references/functions/x.posts.md`
- changed: `skills/kipory-build/references/functions/x.profile.md`
- changed: `skills/kipory-build/references/functions/x.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.channel.md`
- changed: `skills/kipory-build/references/functions/youtube.comments.md`
- changed: `skills/kipory-build/references/functions/youtube.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-build/references/functions/youtube.transcript.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261113.61734 — 2026-11-13

Synced from the Kipory monorepo at `5f3310837`.

- changed: `skills/kipory-build/references/functions/flow.start-per-person.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/sign-in.md`

## 1.20261113.53403 — 2026-11-13

Synced from the Kipory monorepo at `e26e81f97`.

Routes added: `GET /v1/outbound-requests/`, `GET /v1/outbound-requests/{id}`.

- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/functions/request.verify-signature.md`
- changed: `skills/kipory-build/references/functions/url.send.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- added: `skills/kipory-diagnose/references/api/outbound-requests.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/url-send.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261113.43613 — 2026-11-13

Synced from the Kipory monorepo at `020753df6`.

Routes added: `GET /v1/functions/search`.

Routes removed: `POST /v1/functions/missed-searches`.

- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261113.22147 — 2026-11-13

Synced from the Kipory monorepo at `ad3711555`.

- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261113.5307 — 2026-11-13

Synced from the Kipory monorepo at `b570b76c6`.

Routes added: `GET /v1/oauth/callback`, `GET /v1/oauth/client-metadata.json`, `POST /v1/nodes/{nodeId}/connections/{slug}/authorizations`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/api/connections.md`
- changed: `skills/kipory-gather/references/connections.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/pitfalls.md`

## 1.20261112.232314 — 2026-11-12

Synced from the Kipory monorepo at `5c157eabd`.

- changed: `skills/kipory-evolve/SKILL.md`

## 1.20261112.70229 — 2026-11-12

Synced from the Kipory monorepo at `615456bfb`.

- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261112.55958 — 2026-11-12

Synced from the Kipory monorepo at `834ba0fbc`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261112.45509 — 2026-11-12

Synced from the Kipory monorepo at `56a6bdb98`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/api/connections.md`
- changed: `skills/kipory-gather/references/connections.md`

## 1.20261111.215951 — 2026-11-11

Synced from the Kipory monorepo at `ccd3d2dab`.

- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-retrieve/SKILL.md`

## 1.20261111.210812 — 2026-11-11

Synced from the Kipory monorepo at `3552c3afc`.

- changed: `skills/kipory-build/references/utilities.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261111.154217 — 2026-11-11

Synced from the Kipory monorepo at `0b346f8e8`.

- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/connections.md`

## 1.20261111.143828 — 2026-11-11

Synced from the Kipory monorepo at `e5d3fec75`.

- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/functions/request.verify-signature.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`
- changed: `skills/kipory-secrets/references/pitfalls.md`

## 1.20261111.134228 — 2026-11-11

Synced from the Kipory monorepo at `a6e2afedc`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261111.115431 — 2026-11-11

Synced from the Kipory monorepo at `894773044`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/pitfalls.md`

## 1.20261111.103357 — 2026-11-11

Synced from the Kipory monorepo at `b6554563b`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/trace-values.md`

## 1.20261111.71134 — 2026-11-11

Synced from the Kipory monorepo at `63b12ac07`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-retrieve/references/like-a-record.md`
- changed: `skills/kipory-retrieve/references/pipeline.md`
- changed: `skills/kipory-retrieve/references/pitfalls.md`

## 1.20261111.13448 — 2026-11-11

Synced from the Kipory monorepo at `1f019a947`.

Routes added: `DELETE /v1/nodes/{nodeId}/connections/{slug}`, `GET /v1/nodes/{nodeId}/connections`, `GET /v1/nodes/{nodeId}/connections/{slug}`, `PATCH /v1/nodes/{nodeId}/connections/{slug}`, `PATCH /v1/nodes/{nodeId}/connections/{slug}/abilities/{operation}`, `PATCH /v1/nodes/{nodeId}/connections/{slug}/daily-tests`, `POST /v1/nodes/{nodeId}/connections`, `POST /v1/nodes/{nodeId}/connections/{slug}/checks`, `POST /v1/nodes/{nodeId}/connections/{slug}/refresh`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- added: `skills/kipory-gather/references/api/connections.md`
- added: `skills/kipory-gather/references/connections.md`
- changed: `skills/kipory-secrets/SKILL.md`

## 1.20261111.4450 — 2026-11-11

Synced from the Kipory monorepo at `1c892b326`.

- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/refusals-and-cascades.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261110.224642 — 2026-11-10

Synced from the Kipory monorepo at `5593fa328`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/turn-zero.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- removed: `skills/kipory-connect/scripts/upgrade-document.mjs`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-diagnose/references/trace-values.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/refusals-and-cascades.md`
- changed: `skills/kipory-evolve/references/rolling-back.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/references/balance.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/pitfalls.md`

## 1.20261110.181405 — 2026-11-10

Synced from the Kipory monorepo at `c874ed3db`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261110.153633 — 2026-11-10

Synced from the Kipory monorepo at `b20948a5c`.

- changed: `skills/kipory-build/references/functions/text.generate.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261110.91734 — 2026-11-10

Synced from the Kipory monorepo at `9de7093e7`.

- changed: `skills/kipory-build/references/fan-out.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`

## 1.20261110.82308 — 2026-11-10

Synced from the Kipory monorepo at `87bb66046`.

- changed: `skills/kipory-build/references/functions/location.resolve.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-gather/references/sources.md`

## 1.20261109.183300 — 2026-11-09

Synced from the Kipory monorepo at `6f1258759`.

Functions removed: `flow.dispatch`, `flow.fan-out`, `flow.loop`, `flow.loop-end`, `flow.merge`.

Routes added: `GET /v1/flows/conditions`, `POST /v1/flows/{id}/steps/edit`, `POST /v1/flows/{id}/steps/{key}/evaluate`, `POST /v1/flows/{id}/steps/{key}/interpolate`, `POST /v1/flows/{id}/steps/{key}/preview`, `PUT /v1/flows/{id}/steps`.

Routes removed: `DELETE /v1/actions/{id}`, `GET /v1/actions/`, `GET /v1/actions/condition-operators`, `GET /v1/actions/input-options`, `GET /v1/actions/takers`, `GET /v1/actions/{id}`, `GET /v1/flows/{id}/scope`, `PATCH /v1/actions/{id}`, `POST /v1/actions/`, `POST /v1/actions/batch`, `POST /v1/actions/evaluate`, `POST /v1/actions/interpolate`, `POST /v1/actions/preview`, `POST /v1/actions/{id}/duplicate`.

- changed: `README.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/action-inputs.md`
- changed: `skills/kipory-build/references/answers.md`
- removed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- added: `skills/kipory-build/references/api/steps.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-build/references/fan-out.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/audio.metadata.md`
- changed: `skills/kipory-build/references/functions/audio.transcribe.md`
- changed: `skills/kipory-build/references/functions/email.send.md`
- changed: `skills/kipory-build/references/functions/event.emit.md`
- changed: `skills/kipory-build/references/functions/expressions.md`
- changed: `skills/kipory-build/references/functions/facebook.ad.md`
- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/facebook.page.md`
- changed: `skills/kipory-build/references/functions/facebook.posts.md`
- changed: `skills/kipory-build/references/functions/file.copy.md`
- changed: `skills/kipory-build/references/functions/file.download-url.md`
- changed: `skills/kipory-build/references/functions/file.read-text.md`
- changed: `skills/kipory-build/references/functions/file.stats.md`
- changed: `skills/kipory-build/references/functions/flow.continue.md`
- removed: `skills/kipory-build/references/functions/flow.dispatch.md`
- removed: `skills/kipory-build/references/functions/flow.fan-out.md`
- changed: `skills/kipory-build/references/functions/flow.invoke.md`
- removed: `skills/kipory-build/references/functions/flow.loop-end.md`
- removed: `skills/kipory-build/references/functions/flow.loop.md`
- removed: `skills/kipory-build/references/functions/flow.merge.md`
- changed: `skills/kipory-build/references/functions/flow.start-per-person.md`
- changed: `skills/kipory-build/references/functions/google.ad.md`
- changed: `skills/kipory-build/references/functions/google.ads.md`
- changed: `skills/kipory-build/references/functions/image.decode-qr.md`
- changed: `skills/kipory-build/references/functions/image.metadata.md`
- changed: `skills/kipory-build/references/functions/image.resize.md`
- changed: `skills/kipory-build/references/functions/instagram.comments.md`
- changed: `skills/kipory-build/references/functions/instagram.post.md`
- changed: `skills/kipory-build/references/functions/instagram.posts.md`
- changed: `skills/kipory-build/references/functions/instagram.profile.md`
- changed: `skills/kipory-build/references/functions/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/functions/instagram.search.md`
- changed: `skills/kipory-build/references/functions/instagram.transcript.md`
- changed: `skills/kipory-build/references/functions/linkedin.ad.md`
- changed: `skills/kipory-build/references/functions/linkedin.ads.md`
- changed: `skills/kipory-build/references/functions/linkedin.company.md`
- changed: `skills/kipory-build/references/functions/linkedin.post.md`
- changed: `skills/kipory-build/references/functions/linkedin.posts.md`
- changed: `skills/kipory-build/references/functions/linkedin.profile.md`
- changed: `skills/kipory-build/references/functions/list.concat.md`
- changed: `skills/kipory-build/references/functions/location.resolve.md`
- changed: `skills/kipory-build/references/functions/pdf.parse.md`
- changed: `skills/kipory-build/references/functions/pdf.screenshot.md`
- changed: `skills/kipory-build/references/functions/place.details.md`
- changed: `skills/kipory-build/references/functions/place.reviews.md`
- changed: `skills/kipory-build/references/functions/place.search.md`
- changed: `skills/kipory-build/references/functions/push.send.md`
- changed: `skills/kipory-build/references/functions/record.aggregate.md`
- changed: `skills/kipory-build/references/functions/record.append.md`
- changed: `skills/kipory-build/references/functions/record.count.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.delete.md`
- changed: `skills/kipory-build/references/functions/record.enqueue-process.md`
- changed: `skills/kipory-build/references/functions/record.grant.md`
- changed: `skills/kipory-build/references/functions/record.grants.md`
- changed: `skills/kipory-build/references/functions/record.link-assert.md`
- changed: `skills/kipory-build/references/functions/record.link-counts.md`
- changed: `skills/kipory-build/references/functions/record.link-retract.md`
- changed: `skills/kipory-build/references/functions/record.links.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.merge.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/functions/record.revoke.md`
- changed: `skills/kipory-build/references/functions/record.teardown.md`
- changed: `skills/kipory-build/references/functions/record.update.md`
- changed: `skills/kipory-build/references/functions/record.view.md`
- changed: `skills/kipory-build/references/functions/reddit.comments.md`
- changed: `skills/kipory-build/references/functions/reddit.post.md`
- changed: `skills/kipory-build/references/functions/reddit.posts.md`
- changed: `skills/kipory-build/references/functions/reddit.search.md`
- changed: `skills/kipory-build/references/functions/request.refuse.md`
- changed: `skills/kipory-build/references/functions/request.verify-signature.md`
- changed: `skills/kipory-build/references/functions/source.unwatch.md`
- changed: `skills/kipory-build/references/functions/source.watch.md`
- changed: `skills/kipory-build/references/functions/state.read.md`
- changed: `skills/kipory-build/references/functions/state.write.md`
- changed: `skills/kipory-build/references/functions/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/functions/telegram.search-channels.md`
- changed: `skills/kipory-build/references/functions/telegram.stats.md`
- changed: `skills/kipory-build/references/functions/term.search.md`
- changed: `skills/kipory-build/references/functions/term.threshold-gate.md`
- changed: `skills/kipory-build/references/functions/term.upsert.md`
- changed: `skills/kipory-build/references/functions/text.chunk.md`
- changed: `skills/kipory-build/references/functions/text.decide.md`
- changed: `skills/kipory-build/references/functions/text.detect-language.md`
- changed: `skills/kipory-build/references/functions/text.extract.md`
- changed: `skills/kipory-build/references/functions/text.generate.md`
- changed: `skills/kipory-build/references/functions/text.interpolate.md`
- changed: `skills/kipory-build/references/functions/text.rerank.md`
- changed: `skills/kipory-build/references/functions/text.sanitize.md`
- changed: `skills/kipory-build/references/functions/threads.post.md`
- changed: `skills/kipory-build/references/functions/threads.posts.md`
- changed: `skills/kipory-build/references/functions/threads.profile.md`
- changed: `skills/kipory-build/references/functions/threads.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.ads.md`
- changed: `skills/kipory-build/references/functions/tiktok.audience.md`
- changed: `skills/kipory-build/references/functions/tiktok.comments.md`
- changed: `skills/kipory-build/references/functions/tiktok.followers.md`
- changed: `skills/kipory-build/references/functions/tiktok.following.md`
- changed: `skills/kipory-build/references/functions/tiktok.post.md`
- changed: `skills/kipory-build/references/functions/tiktok.posts.md`
- changed: `skills/kipory-build/references/functions/tiktok.profile.md`
- changed: `skills/kipory-build/references/functions/tiktok.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.transcript.md`
- changed: `skills/kipory-build/references/functions/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-build/references/functions/url.metadata.md`
- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-build/references/functions/url.send.md`
- changed: `skills/kipory-build/references/functions/value.build.md`
- changed: `skills/kipory-build/references/functions/value.first-non-empty.md`
- changed: `skills/kipory-build/references/functions/value.transform.md`
- changed: `skills/kipory-build/references/functions/vocabulary.aggregate.md`
- changed: `skills/kipory-build/references/functions/vocabulary.resolve.md`
- changed: `skills/kipory-build/references/functions/web.rankings.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/functions/web.traffic.md`
- changed: `skills/kipory-build/references/functions/x.posts.md`
- changed: `skills/kipory-build/references/functions/x.profile.md`
- changed: `skills/kipory-build/references/functions/x.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.channel.md`
- changed: `skills/kipory-build/references/functions/youtube.comments.md`
- changed: `skills/kipory-build/references/functions/youtube.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-build/references/functions/youtube.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.trending.md`
- changed: `skills/kipory-build/references/functions/youtube.video.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/authoring-order.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-build/references/record-query.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-build/references/utilities.md`
- changed: `skills/kipory-build/references/view-endpoints.md`
- changed: `skills/kipory-build/references/views.md`
- changed: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-channels/references/pitfalls.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/conventions.md`
- removed: `skills/kipory-connect/references/format-9-renames.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/turn-zero.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-connect/scripts/upgrade-document.mjs`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/csv-import.md`
- changed: `skills/kipory-data/references/files-and-imports.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-data/references/in-flow-reprocess.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-data/references/reading-records.md`
- changed: `skills/kipory-data/references/sharing-records.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/mail-messages.md`
- changed: `skills/kipory-diagnose/references/api/platform-status.md`
- changed: `skills/kipory-diagnose/references/api/pushes.md`
- changed: `skills/kipory-diagnose/references/api/rejected-requests.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-diagnose/references/how-a-run-closed.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-diagnose/references/trace-values.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-evolve/references/pitfalls.md`
- changed: `skills/kipory-evolve/references/refusals-and-cascades.md`
- changed: `skills/kipory-evolve/references/rehearsals.md`
- changed: `skills/kipory-evolve/references/rolling-back.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/errors.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/pitfalls.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-gather/references/reading-a-page.md`
- changed: `skills/kipory-gather/references/recipes.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-gather/references/url-send.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/embedding-profile-setup.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-model/references/pitfalls.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/balance.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/pitfalls.md`
- changed: `skills/kipory-operate/references/spend-reads.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/assertions.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/pitfalls.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-retrieve/references/like-a-record.md`
- changed: `skills/kipory-retrieve/references/pipeline.md`
- changed: `skills/kipory-retrieve/references/pitfalls.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`
- changed: `skills/kipory-secrets/references/pitfalls.md`

## 1.20261109.161933 — 2026-11-09

Synced from the Kipory monorepo at `f6f343aa8`.

Functions added: `facebook.ad`, `google.ad`, `instagram.transcript`, `linkedin.ads`, `linkedin.post`, `reddit.post`, `threads.post`, `tiktok.ads`, `tiktok.transcript`, `x.transcript`.

- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/facebook.ad.md`
- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/facebook.page.md`
- changed: `skills/kipory-build/references/functions/facebook.posts.md`
- added: `skills/kipory-build/references/functions/google.ad.md`
- changed: `skills/kipory-build/references/functions/google.ads.md`
- changed: `skills/kipory-build/references/functions/instagram.comments.md`
- changed: `skills/kipory-build/references/functions/instagram.post.md`
- changed: `skills/kipory-build/references/functions/instagram.posts.md`
- changed: `skills/kipory-build/references/functions/instagram.profile.md`
- changed: `skills/kipory-build/references/functions/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/functions/instagram.search.md`
- added: `skills/kipory-build/references/functions/instagram.transcript.md`
- changed: `skills/kipory-build/references/functions/linkedin.ad.md`
- added: `skills/kipory-build/references/functions/linkedin.ads.md`
- changed: `skills/kipory-build/references/functions/linkedin.company.md`
- added: `skills/kipory-build/references/functions/linkedin.post.md`
- changed: `skills/kipory-build/references/functions/linkedin.posts.md`
- changed: `skills/kipory-build/references/functions/linkedin.profile.md`
- changed: `skills/kipory-build/references/functions/reddit.comments.md`
- added: `skills/kipory-build/references/functions/reddit.post.md`
- changed: `skills/kipory-build/references/functions/reddit.posts.md`
- changed: `skills/kipory-build/references/functions/reddit.search.md`
- added: `skills/kipory-build/references/functions/threads.post.md`
- changed: `skills/kipory-build/references/functions/threads.posts.md`
- changed: `skills/kipory-build/references/functions/threads.profile.md`
- changed: `skills/kipory-build/references/functions/threads.search.md`
- added: `skills/kipory-build/references/functions/tiktok.ads.md`
- changed: `skills/kipory-build/references/functions/tiktok.audience.md`
- changed: `skills/kipory-build/references/functions/tiktok.comments.md`
- changed: `skills/kipory-build/references/functions/tiktok.followers.md`
- changed: `skills/kipory-build/references/functions/tiktok.following.md`
- changed: `skills/kipory-build/references/functions/tiktok.post.md`
- changed: `skills/kipory-build/references/functions/tiktok.posts.md`
- changed: `skills/kipory-build/references/functions/tiktok.profile.md`
- changed: `skills/kipory-build/references/functions/tiktok.search.md`
- added: `skills/kipory-build/references/functions/tiktok.transcript.md`
- changed: `skills/kipory-build/references/functions/x.profile.md`
- added: `skills/kipory-build/references/functions/x.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.comments.md`
- changed: `skills/kipory-build/references/functions/youtube.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261109.153147 — 2026-11-09

Synced from the Kipory monorepo at `c8f37988e`.

- changed: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/endpoint-answers.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/sharing-records.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`

## 1.20261109.124850 — 2026-11-09

Synced from the Kipory monorepo at `ce78ef3a3`.

- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-operate/references/api/spend.md`

## 1.20261109.65144 — 2026-11-09

Synced from the Kipory monorepo at `cd31378de`.

- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`

## 1.20261108.204222 — 2026-11-08

Synced from the Kipory monorepo at `2828ab189`.

Functions added: `facebook.posts`, `linkedin.ad`, `linkedin.company`, `linkedin.posts`, `linkedin.profile`, `reddit.comments`, `reddit.posts`, `threads.posts`, `threads.profile`, `threads.search`, `tiktok.audience`, `tiktok.followers`, `tiktok.following`, `tiktok.post`.

- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/facebook.page.md`
- added: `skills/kipory-build/references/functions/facebook.posts.md`
- changed: `skills/kipory-build/references/functions/google.ads.md`
- changed: `skills/kipory-build/references/functions/instagram.comments.md`
- changed: `skills/kipory-build/references/functions/instagram.post.md`
- changed: `skills/kipory-build/references/functions/instagram.posts.md`
- changed: `skills/kipory-build/references/functions/instagram.profile.md`
- changed: `skills/kipory-build/references/functions/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/functions/instagram.search.md`
- added: `skills/kipory-build/references/functions/linkedin.ad.md`
- added: `skills/kipory-build/references/functions/linkedin.company.md`
- added: `skills/kipory-build/references/functions/linkedin.posts.md`
- added: `skills/kipory-build/references/functions/linkedin.profile.md`
- added: `skills/kipory-build/references/functions/reddit.comments.md`
- added: `skills/kipory-build/references/functions/reddit.posts.md`
- changed: `skills/kipory-build/references/functions/reddit.search.md`
- added: `skills/kipory-build/references/functions/threads.posts.md`
- added: `skills/kipory-build/references/functions/threads.profile.md`
- added: `skills/kipory-build/references/functions/threads.search.md`
- added: `skills/kipory-build/references/functions/tiktok.audience.md`
- changed: `skills/kipory-build/references/functions/tiktok.comments.md`
- added: `skills/kipory-build/references/functions/tiktok.followers.md`
- added: `skills/kipory-build/references/functions/tiktok.following.md`
- added: `skills/kipory-build/references/functions/tiktok.post.md`
- changed: `skills/kipory-build/references/functions/tiktok.posts.md`
- changed: `skills/kipory-build/references/functions/tiktok.profile.md`
- changed: `skills/kipory-build/references/functions/tiktok.search.md`
- changed: `skills/kipory-build/references/functions/x.profile.md`
- changed: `skills/kipory-build/references/functions/youtube.comments.md`
- changed: `skills/kipory-build/references/functions/youtube.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261108.194103 — 2026-11-08

Synced from the Kipory monorepo at `66c5faa6c`.

Routes added: `GET /v1/projects/{nodeId}/document/summary`.

- changed: `README.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/action-fields.md`
- added: `skills/kipory-build/references/action-inputs.md`
- added: `skills/kipory-build/references/answers.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- added: `skills/kipory-build/references/endpoint-answers.md`
- added: `skills/kipory-build/references/fan-out.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.delete.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- added: `skills/kipory-build/references/record-query.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-build/references/row-by-row.md`
- added: `skills/kipory-build/references/utilities.md`
- added: `skills/kipory-build/references/view-endpoints.md`
- added: `skills/kipory-build/references/views.md`
- added: `skills/kipory-build/references/which-function.md`
- changed: `skills/kipory-channels/SKILL.md`
- added: `skills/kipory-channels/references/pitfalls.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/conventions.md`
- added: `skills/kipory-connect/references/expand.md`
- changed: `skills/kipory-connect/references/manifest.json`
- added: `skills/kipory-connect/references/turn-zero.md`
- changed: `skills/kipory-connect/references/versions.md`
- added: `skills/kipory-connect/scripts/kipory.mjs`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/csv-import.md`
- added: `skills/kipory-data/references/files-and-imports.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- added: `skills/kipory-data/references/in-flow-reprocess.md`
- added: `skills/kipory-data/references/reading-records.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- added: `skills/kipory-diagnose/references/how-a-run-closed.md`
- added: `skills/kipory-diagnose/references/trace-values.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- added: `skills/kipory-evolve/references/pitfalls.md`
- added: `skills/kipory-evolve/references/refusals-and-cascades.md`
- added: `skills/kipory-evolve/references/rehearsals.md`
- added: `skills/kipory-evolve/references/rolling-back.md`
- changed: `skills/kipory-expose/SKILL.md`
- added: `skills/kipory-expose/references/account.md`
- changed: `skills/kipory-expose/references/consumer.md`
- added: `skills/kipory-expose/references/errors.md`
- added: `skills/kipory-expose/references/pitfalls.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- added: `skills/kipory-gather/references/reading-a-page.md`
- added: `skills/kipory-gather/references/recipes.md`
- changed: `skills/kipory-gather/references/sources.md`
- added: `skills/kipory-gather/references/url-send.md`
- changed: `skills/kipory-model/SKILL.md`
- added: `skills/kipory-model/references/embedding-profile-setup.md`
- added: `skills/kipory-model/references/pitfalls.md`
- added: `skills/kipory-model/references/vocabulary-setup.md`
- changed: `skills/kipory-operate/SKILL.md`
- added: `skills/kipory-operate/references/balance.md`
- changed: `skills/kipory-operate/references/pitfalls.md`
- added: `skills/kipory-operate/references/spend-reads.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`
- changed: `skills/kipory-prove/SKILL.md`
- added: `skills/kipory-prove/references/pitfalls.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- added: `skills/kipory-retrieve/references/like-a-record.md`
- added: `skills/kipory-retrieve/references/pitfalls.md`
- changed: `skills/kipory-secrets/SKILL.md`
- added: `skills/kipory-secrets/references/pitfalls.md`

## 1.20261108.152409 — 2026-11-08

Synced from the Kipory monorepo at `2017f951e`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261108.114957 — 2026-11-08

Synced from the Kipory monorepo at `5f606c602`.

- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261108.101422 — 2026-11-08

Synced from the Kipory monorepo at `6f752a178`.

- changed: `skills/kipory-data/references/sharing-records.md`

## 1.20261107.190604 — 2026-11-07

Synced from the Kipory monorepo at `544a65073`.

Functions added: `record.grants`.

- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/record.grant.md`
- added: `skills/kipory-build/references/functions/record.grants.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.revoke.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-data/references/sharing-records.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261106.162753 — 2026-11-06

Synced from the Kipory monorepo at `071dca9d1`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/sharing-records.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-retrieve/SKILL.md`

## 1.20261106.155620 — 2026-11-06

Synced from the Kipory monorepo at `d2265a217`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261106.43008 — 2026-11-06

Synced from the Kipory monorepo at `512a9ae06`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261106.34500 — 2026-11-06

Synced from the Kipory monorepo at `1a7f36fa0`.

Functions added: `request.refuse`, `request.verify-signature`.

- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/request.refuse.md`
- added: `skills/kipory-build/references/functions/request.verify-signature.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`

## 1.20261105.152321 — 2026-11-05

Synced from the Kipory monorepo at `eef62f797`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261105.105609 — 2026-11-05

Synced from the Kipory monorepo at `86ce1813c`.

- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261104.232333 — 2026-11-04

Synced from the Kipory monorepo at `3fb1a00b6`.

- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261104.182926 — 2026-11-04

Synced from the Kipory monorepo at `99661285d`.

- changed: `skills/kipory-build/references/functions/place.details.md`
- changed: `skills/kipory-build/references/functions/place.reviews.md`
- changed: `skills/kipory-build/references/functions/place.search.md`
- changed: `skills/kipory-build/references/functions/telegram.search-channels.md`
- changed: `skills/kipory-build/references/functions/web.rankings.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/functions/web.traffic.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261104.112952 — 2026-11-04

Synced from the Kipory monorepo at `8c53c8ed0`.

Functions added: `record.grant`, `record.revoke`.

Routes added: `POST /v1/projects/{nodeId}/rewind`, `POST /v1/runs/{runId}/undo`.

- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/record.aggregate.md`
- added: `skills/kipory-build/references/functions/record.grant.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- added: `skills/kipory-build/references/functions/record.revoke.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/quickstart-document.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- added: `skills/kipory-data/references/sharing-records.md`
- added: `skills/kipory-data/references/undo-and-rewind.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261103.151622 — 2026-11-03

Synced from the Kipory monorepo at `ae65fe45c`.

- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261103.132450 — 2026-11-03

Synced from the Kipory monorepo at `45de622be`.

- changed: `skills/kipory-build/references/functions/record.count.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261103.111848 — 2026-11-03

Synced from the Kipory monorepo at `46c691c7a`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/pitfalls.md`

## 1.20261103.92336 — 2026-11-03

Synced from the Kipory monorepo at `045ea4e84`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261102.222905 — 2026-11-02

Synced from the Kipory monorepo at `af3adcf45`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/pitfalls.md`

## 1.20261102.212559 — 2026-11-02

Synced from the Kipory monorepo at `768ece34d`.

Functions added: `flow.continue`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/flow.continue.md`
- changed: `skills/kipory-build/references/functions/flow.fan-out.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- added: `skills/kipory-build/references/quickstart-document.md`
- added: `skills/kipory-build/references/row-by-row.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- added: `skills/kipory-connect/references/session-start.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261102.173659 — 2026-11-02

Synced from the Kipory monorepo at `4a2a93408`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261101.190057 — 2026-11-01

Synced from the Kipory monorepo at `a9a9efcbe`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/x.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.transcript.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/upgrade-document.mjs`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261101.110221 — 2026-11-01

Synced from the Kipory monorepo at `6af6fbbd9`.

- changed: `skills/kipory-build/references/functions/expressions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261031.221207 — 2026-10-31

Synced from the Kipory monorepo at `d390f5027`.

- changed: `skills/kipory-build/references/functions/expressions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261031.213640 — 2026-10-31

Synced from the Kipory monorepo at `a4fb82f29`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261031.202941 — 2026-10-31

Synced from the Kipory monorepo at `bf26ba652`.

- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`

## 1.20261031.171253 — 2026-10-31

Synced from the Kipory monorepo at `6148c8667`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261031.151024 — 2026-10-31

Synced from the Kipory monorepo at `063b8ec7f`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/functions/value.transform.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/reports.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`

## 1.20261031.130634 — 2026-10-31

Synced from the Kipory monorepo at `d401a9d8d`.

- changed: `skills/kipory-build/references/functions/record.update.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261031.61324 — 2026-10-31

Synced from the Kipory monorepo at `102b3b014`.

Functions removed: `facebook.ad`, `facebook.posts`, `google.ad`, `instagram.transcript`, `linkedin.ad`, `linkedin.ads`, `linkedin.company`, `linkedin.post`, `linkedin.posts`, `linkedin.profile`, `reddit.comments`, `reddit.post`, `reddit.posts`, `threads.post`, `threads.posts`, `threads.profile`, `threads.search`, `tiktok.ad`, `tiktok.ads`, `tiktok.audience`, `tiktok.followers`, `tiktok.following`, `tiktok.post`, `tiktok.transcript`, `x.transcript`.

- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/functions/README.md`
- removed: `skills/kipory-build/references/functions/facebook.ad.md`
- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/facebook.page.md`
- removed: `skills/kipory-build/references/functions/facebook.posts.md`
- removed: `skills/kipory-build/references/functions/google.ad.md`
- changed: `skills/kipory-build/references/functions/google.ads.md`
- changed: `skills/kipory-build/references/functions/instagram.comments.md`
- changed: `skills/kipory-build/references/functions/instagram.post.md`
- changed: `skills/kipory-build/references/functions/instagram.posts.md`
- changed: `skills/kipory-build/references/functions/instagram.profile.md`
- changed: `skills/kipory-build/references/functions/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/functions/instagram.search.md`
- removed: `skills/kipory-build/references/functions/instagram.transcript.md`
- removed: `skills/kipory-build/references/functions/linkedin.ad.md`
- removed: `skills/kipory-build/references/functions/linkedin.ads.md`
- removed: `skills/kipory-build/references/functions/linkedin.company.md`
- removed: `skills/kipory-build/references/functions/linkedin.post.md`
- removed: `skills/kipory-build/references/functions/linkedin.posts.md`
- removed: `skills/kipory-build/references/functions/linkedin.profile.md`
- removed: `skills/kipory-build/references/functions/reddit.comments.md`
- removed: `skills/kipory-build/references/functions/reddit.post.md`
- removed: `skills/kipory-build/references/functions/reddit.posts.md`
- changed: `skills/kipory-build/references/functions/reddit.search.md`
- removed: `skills/kipory-build/references/functions/threads.post.md`
- removed: `skills/kipory-build/references/functions/threads.posts.md`
- removed: `skills/kipory-build/references/functions/threads.profile.md`
- removed: `skills/kipory-build/references/functions/threads.search.md`
- removed: `skills/kipory-build/references/functions/tiktok.ad.md`
- removed: `skills/kipory-build/references/functions/tiktok.ads.md`
- removed: `skills/kipory-build/references/functions/tiktok.audience.md`
- changed: `skills/kipory-build/references/functions/tiktok.comments.md`
- removed: `skills/kipory-build/references/functions/tiktok.followers.md`
- removed: `skills/kipory-build/references/functions/tiktok.following.md`
- removed: `skills/kipory-build/references/functions/tiktok.post.md`
- changed: `skills/kipory-build/references/functions/tiktok.posts.md`
- changed: `skills/kipory-build/references/functions/tiktok.profile.md`
- changed: `skills/kipory-build/references/functions/tiktok.search.md`
- removed: `skills/kipory-build/references/functions/tiktok.transcript.md`
- changed: `skills/kipory-build/references/functions/x.profile.md`
- removed: `skills/kipory-build/references/functions/x.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.comments.md`
- changed: `skills/kipory-build/references/functions/youtube.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261030.234017 — 2026-10-30

Synced from the Kipory monorepo at `515052ce3`.

- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261029.130823 — 2026-10-29

Synced from the Kipory monorepo at `b72642695`.

- changed: `skills/kipory-build/references/functions/record.update.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261029.24739 — 2026-10-29

Synced from the Kipory monorepo at `41eee9f81`.

Functions added: `record.merge`.

Routes added: `POST /v1/records/{id}/merge`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/record.merge.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/api/failures.md`

## 1.20261028.214936 — 2026-10-28

Synced from the Kipory monorepo at `875f01433`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- added: `skills/kipory-build/references/functions/expressions.md`
- changed: `skills/kipory-build/references/functions/value.transform.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`

## 1.20261028.211154 — 2026-10-28

Synced from the Kipory monorepo at `232c96c1a`.

Functions added: `record.aggregate`.

Routes added: `POST /v1/records/aggregate`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/record.aggregate.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261027.204607 — 2026-10-27

Synced from the Kipory monorepo at `68f9dee64`.

- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261027.175629 — 2026-10-27

Synced from the Kipory monorepo at `03b46e676`.

- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/functions/record.view.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/format-9-renames.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/upgrade-document.mjs`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`

## 1.20261027.154813 — 2026-10-27

Synced from the Kipory monorepo at `c30c0650e`.

- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-diagnose/references/api/platform-status.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`

## 1.20261027.124731 — 2026-10-27

Synced from the Kipory monorepo at `6d47bd5bb`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/functions/flow.fan-out.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`

## 1.20261027.110629 — 2026-10-27

Synced from the Kipory monorepo at `2c9d10b94`.

- changed: `skills/kipory-build/references/functions/email.send.md`
- changed: `skills/kipory-build/references/functions/event.emit.md`
- changed: `skills/kipory-build/references/functions/list.concat.md`
- changed: `skills/kipory-build/references/functions/place.search.md`
- changed: `skills/kipory-build/references/functions/push.send.md`
- changed: `skills/kipory-build/references/functions/record.append.md`
- changed: `skills/kipory-build/references/functions/record.count.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.delete.md`
- changed: `skills/kipory-build/references/functions/record.enqueue-process.md`
- changed: `skills/kipory-build/references/functions/record.link-assert.md`
- changed: `skills/kipory-build/references/functions/record.link-counts.md`
- changed: `skills/kipory-build/references/functions/record.link-retract.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/functions/record.teardown.md`
- changed: `skills/kipory-build/references/functions/record.update.md`
- changed: `skills/kipory-build/references/functions/source.unwatch.md`
- changed: `skills/kipory-build/references/functions/source.watch.md`
- changed: `skills/kipory-build/references/functions/term.search.md`
- changed: `skills/kipory-build/references/functions/term.threshold-gate.md`
- changed: `skills/kipory-build/references/functions/term.upsert.md`
- changed: `skills/kipory-build/references/functions/text.generate.md`
- changed: `skills/kipory-build/references/functions/text.rerank.md`
- changed: `skills/kipory-build/references/functions/text.sanitize.md`
- changed: `skills/kipory-build/references/functions/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-build/references/functions/url.send.md`
- changed: `skills/kipory-build/references/functions/value.build.md`
- changed: `skills/kipory-build/references/functions/value.first-non-empty.md`
- changed: `skills/kipory-build/references/functions/value.transform.md`
- changed: `skills/kipory-build/references/functions/vocabulary.aggregate.md`
- changed: `skills/kipory-build/references/functions/vocabulary.resolve.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261027.90023 — 2026-10-27

Synced from the Kipory monorepo at `576c1e462`.

Functions added: `value.build`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/email.send.md`
- changed: `skills/kipory-build/references/functions/event.emit.md`
- changed: `skills/kipory-build/references/functions/flow.invoke.md`
- changed: `skills/kipory-build/references/functions/flow.loop-end.md`
- changed: `skills/kipory-build/references/functions/flow.loop.md`
- changed: `skills/kipory-build/references/functions/flow.start-per-person.md`
- changed: `skills/kipory-build/references/functions/list.concat.md`
- changed: `skills/kipory-build/references/functions/place.search.md`
- changed: `skills/kipory-build/references/functions/push.send.md`
- changed: `skills/kipory-build/references/functions/record.append.md`
- changed: `skills/kipory-build/references/functions/record.count.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.delete.md`
- changed: `skills/kipory-build/references/functions/record.enqueue-process.md`
- changed: `skills/kipory-build/references/functions/record.link-assert.md`
- changed: `skills/kipory-build/references/functions/record.link-counts.md`
- changed: `skills/kipory-build/references/functions/record.link-retract.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/functions/record.teardown.md`
- changed: `skills/kipory-build/references/functions/record.update.md`
- changed: `skills/kipory-build/references/functions/source.unwatch.md`
- changed: `skills/kipory-build/references/functions/source.watch.md`
- changed: `skills/kipory-build/references/functions/term.search.md`
- changed: `skills/kipory-build/references/functions/term.threshold-gate.md`
- changed: `skills/kipory-build/references/functions/term.upsert.md`
- changed: `skills/kipory-build/references/functions/text.generate.md`
- changed: `skills/kipory-build/references/functions/text.rerank.md`
- changed: `skills/kipory-build/references/functions/text.sanitize.md`
- changed: `skills/kipory-build/references/functions/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-build/references/functions/url.send.md`
- added: `skills/kipory-build/references/functions/value.build.md`
- changed: `skills/kipory-build/references/functions/value.first-non-empty.md`
- changed: `skills/kipory-build/references/functions/vocabulary.aggregate.md`
- changed: `skills/kipory-build/references/functions/vocabulary.resolve.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- added: `skills/kipory-connect/references/format-9-renames.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/upgrade-document.mjs`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-retrieve/references/pipeline.md`

## 1.20261026.230926 — 2026-10-26

Synced from the Kipory monorepo at `4957739cb`.

Functions added: `record.view`.

Routes added: `POST /v1/views/{key}/preview`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- added: `skills/kipory-build/references/functions/record.view.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`

## 1.20261026.220814 — 2026-10-26

Synced from the Kipory monorepo at `2343f7800`.

- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/failures.md`

## 1.20261026.192310 — 2026-10-26

Synced from the Kipory monorepo at `75a0686dc`.

- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261026.175830 — 2026-10-26

Synced from the Kipory monorepo at `4e91ab5e1`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`

## 1.20261026.144621 — 2026-10-26

Synced from the Kipory monorepo at `86f11be61`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261026.123126 — 2026-10-26

Synced from the Kipory monorepo at `9a01cf2b4`.

- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/notices.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`

## 1.20261026.112103 — 2026-10-26

Synced from the Kipory monorepo at `65bb00eab`.

- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261025.221810 — 2026-10-25

Synced from the Kipory monorepo at `58386fa94`.

- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/functions/value.transform.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261025.193038 — 2026-10-25

Synced from the Kipory monorepo at `084883bcf`.

- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261025.174607 — 2026-10-25

Synced from the Kipory monorepo at `2f4c28aec`.

- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/packs/events.md`

## 1.20261025.165450 — 2026-10-25

Synced from the Kipory monorepo at `0d9c7945a`.

- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261025.153810 — 2026-10-25

Synced from the Kipory monorepo at `4f4db7871`.

- changed: `README.md`
- changed: `skills/kipory-connect/SKILL.md`

## 1.20261025.101628 — 2026-10-25

Synced from the Kipory monorepo at `cc7761dd4`.

Routes added: `POST /v1/actions/evaluate`.

- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/functions/value.transform.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`

## 1.20261024.234827 — 2026-10-24

Synced from the Kipory monorepo at `6de53c72f`.

- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261024.215113 — 2026-10-24

Synced from the Kipory monorepo at `439d9b652`.

Routes added: `GET /v1/projects/{nodeId}/map`, `GET /v1/projects/{nodeId}/references`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`

## 1.20261024.192519 — 2026-10-24

Synced from the Kipory monorepo at `41ee60e0c`.

Routes added: `GET /v1/notices/`, `GET /v1/notices/{id}`.

- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- added: `skills/kipory-connect/references/api/notices.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`

## 1.20261024.172522 — 2026-10-24

Synced from the Kipory monorepo at `7fc7bd74d`.

- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261024.164834 — 2026-10-24

Synced from the Kipory monorepo at `56dd8a217`.

- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/upgrade-document.mjs`
- changed: `skills/kipory-evolve/SKILL.md`

## 1.20261024.132353 — 2026-10-24

Synced from the Kipory monorepo at `294cb071a`.

Routes added: `GET /v1/projects/{nodeId}/document/plans/{planId}`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`

## 1.20261024.100347 — 2026-10-24

Synced from the Kipory monorepo at `1bbd2ec27`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261024.81946 — 2026-10-24

Synced from the Kipory monorepo at `9c1e19ffc`.

- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261024.10922 — 2026-10-24

Synced from the Kipory monorepo at `8cb3aa813`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/functions/flow.fan-out.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261024.2526 — 2026-10-24

Synced from the Kipory monorepo at `638e38e04`.

Routes added: `GET /v1/flows/{id}/outline`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`

## 1.20261023.64413 — 2026-10-23

Synced from the Kipory monorepo at `4e98745ab`.

Routes added: `GET /v1/failed-runs/summary`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261022.192621 — 2026-10-22

Synced from the Kipory monorepo at `832839b2b`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-prove/references/api/evals.md`

## 1.20261021.94317 — 2026-10-21

Synced from the Kipory monorepo at `821152e4d`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/spend.md`

## 1.20261021.92523 — 2026-10-21

Synced from the Kipory monorepo at `d15065c43`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261020.181257 — 2026-10-20

Synced from the Kipory monorepo at `63f3f83b4`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261020.122150 — 2026-10-20

Synced from the Kipory monorepo at `bc082be03`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`

## 1.20261020.114418 — 2026-10-20

Synced from the Kipory monorepo at `28701a479`.

- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/platform-status.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261018.154924 — 2026-10-18

Synced from the Kipory monorepo at `213698c72`.

- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-build/references/functions/value.transform.md`
- changed: `skills/kipory-build/references/functions/youtube.video.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`

## 1.20261018.74611 — 2026-10-18

Synced from the Kipory monorepo at `ae54ff0fd`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/consumer.md`

## 1.20261018.70656 — 2026-10-18

Synced from the Kipory monorepo at `49f43c556`.

- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261017.221506 — 2026-10-17

Synced from the Kipory monorepo at `bb10707ed`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/spend.md`

## 1.20261017.203612 — 2026-10-17

Synced from the Kipory monorepo at `d67d27e7b`.

- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`

## 1.20261017.200312 — 2026-10-17

Synced from the Kipory monorepo at `ab9c620a8`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-secrets/SKILL.md`

## 1.20261017.190956 — 2026-10-17

Synced from the Kipory monorepo at `cac191430`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261017.182819 — 2026-10-17

Synced from the Kipory monorepo at `1eab17225`.

Routes added: `GET /v1/reports/`, `GET /v1/reports/{id}`, `POST /v1/reports/`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/SKILL.md`
- added: `skills/kipory-connect/references/api/reports.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/pitfalls.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-secrets/SKILL.md`

## 1.20261017.173630 — 2026-10-17

Synced from the Kipory monorepo at `3f2f30123`.

- changed: `skills/kipory-build/references/functions/x.posts.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261017.171814 — 2026-10-17

Synced from the Kipory monorepo at `98fc85614`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261017.162704 — 2026-10-17

Synced from the Kipory monorepo at `c2cbb4dc5`.

- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`

## 1.20261017.152050 — 2026-10-17

Synced from the Kipory monorepo at `99e988266`.

- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-prove/SKILL.md`

## 1.20261017.135814 — 2026-10-17

Synced from the Kipory monorepo at `db6427370`.

- changed: `skills/kipory-build/references/functions/audio.transcribe.md`
- changed: `skills/kipory-build/references/functions/file.copy.md`
- changed: `skills/kipory-build/references/functions/file.read-text.md`
- changed: `skills/kipory-build/references/functions/image.resize.md`
- changed: `skills/kipory-build/references/functions/pdf.screenshot.md`
- changed: `skills/kipory-build/references/functions/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-build/references/functions/url.metadata.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261017.123925 — 2026-10-17

Synced from the Kipory monorepo at `4e81834b2`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/platform-status.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`

## 1.20261017.120218 — 2026-10-17

Synced from the Kipory monorepo at `35d8fe2ee`.

- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-connect/scripts/upgrade-document.mjs`
- changed: `skills/kipory-diagnose/references/api/platform-status.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-gather/references/pitfalls.md`

## 1.20261017.113747 — 2026-10-17

Synced from the Kipory monorepo at `9bca455f8`.

Routes added: `DELETE /v1/test-users/{id}`, `GET /v1/test-users/`, `POST /v1/test-users/`, `POST /v1/test-users/{id}/sessions`.

- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/functions/flow.fan-out.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/mail-messages.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-retrieve/SKILL.md`

## 1.20261017.110456 — 2026-10-17

Synced from the Kipory monorepo at `cec748e77`.

- changed: `skills/kipory-build/references/functions/record.enqueue-process.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-evolve/references/change-order.md`

## 1.20261017.94618 — 2026-10-17

Synced from the Kipory monorepo at `c08ef1b10`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261016.25241 — 2026-10-16

Synced from the Kipory monorepo at `ed40b7cf2`.

Routes added: `POST /v1/auth/mobile/exchange`.

- changed: `skills/kipory-build/references/functions/flow.dispatch.md`
- changed: `skills/kipory-build/references/functions/flow.loop-end.md`
- changed: `skills/kipory-build/references/functions/text.extract.md`
- changed: `skills/kipory-build/references/functions/url.fetch-as-file.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/sign-in.md`

## 1.20261015.191733 — 2026-10-15

Synced from the Kipory monorepo at `0ff8c6c9b`.

- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/functions/text.generate.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-operate/references/when-a-run-fails.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261015.182311 — 2026-10-15

Synced from the Kipory monorepo at `2fe107d3b`.

- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/rejected-requests.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/spend.md`

## 1.20261015.143906 — 2026-10-15

Synced from the Kipory monorepo at `c1eb3e324`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`

## 1.20261015.123140 — 2026-10-15

Synced from the Kipory monorepo at `cc5397fee`.

- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.enqueue-process.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/pitfalls.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/pitfalls.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261015.122809 — 2026-10-15

Synced from the Kipory monorepo at `5ccbf6e7c`.

- changed: `skills/kipory-connect/SKILL.md`

## 1.20261015.115218 — 2026-10-15

Synced from the Kipory monorepo at `bbab8a133`.

- changed: `skills/kipory-build/references/functions/file.read-text.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261015.103000 — 2026-10-15

Synced from the Kipory monorepo at `e6b0bcfd9`.

- changed: `README.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/audio.transcribe.md`
- changed: `skills/kipory-build/references/packs/authoring-order.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- added: `skills/kipory-connect/references/refusal-codes.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-connect/scripts/upgrade-document.mjs`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/csv-import.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/mail-messages.md`
- changed: `skills/kipory-diagnose/references/api/pushes.md`
- changed: `skills/kipory-diagnose/references/api/rejected-requests.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/pitfalls.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`

## 1.20261015.65403 — 2026-10-15

Synced from the Kipory monorepo at `53dca092d`.

- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261015.22947 — 2026-10-15

Synced from the Kipory monorepo at `bb3f9f019`.

Routes added: `GET /v1/flows/{id}/value-recording`, `PATCH /v1/flows/{id}/value-recording`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`

## 1.20261015.712 — 2026-10-15

Synced from the Kipory monorepo at `1300cb66a`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`

## 1.20261014.223658 — 2026-10-14

Synced from the Kipory monorepo at `bc0012478`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`

## 1.20261014.220158 — 2026-10-14

Synced from the Kipory monorepo at `5b9ce7661`.

- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.update.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`

## 1.20261014.204447 — 2026-10-14

Synced from the Kipory monorepo at `6dfaf73ed`.

Routes added: `GET /v1/projects/{nodeId}/limits`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/functions/audio.transcribe.md`
- changed: `skills/kipory-build/references/functions/facebook.ad.md`
- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/facebook.page.md`
- changed: `skills/kipory-build/references/functions/facebook.posts.md`
- changed: `skills/kipory-build/references/functions/file.read-text.md`
- changed: `skills/kipory-build/references/functions/flow.fan-out.md`
- changed: `skills/kipory-build/references/functions/flow.loop.md`
- changed: `skills/kipory-build/references/functions/google.ad.md`
- changed: `skills/kipory-build/references/functions/google.ads.md`
- changed: `skills/kipory-build/references/functions/instagram.comments.md`
- changed: `skills/kipory-build/references/functions/instagram.post.md`
- changed: `skills/kipory-build/references/functions/instagram.posts.md`
- changed: `skills/kipory-build/references/functions/instagram.profile.md`
- changed: `skills/kipory-build/references/functions/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/functions/instagram.search.md`
- changed: `skills/kipory-build/references/functions/instagram.transcript.md`
- changed: `skills/kipory-build/references/functions/linkedin.ad.md`
- changed: `skills/kipory-build/references/functions/linkedin.ads.md`
- changed: `skills/kipory-build/references/functions/linkedin.company.md`
- changed: `skills/kipory-build/references/functions/linkedin.post.md`
- changed: `skills/kipory-build/references/functions/linkedin.posts.md`
- changed: `skills/kipory-build/references/functions/linkedin.profile.md`
- changed: `skills/kipory-build/references/functions/location.resolve.md`
- changed: `skills/kipory-build/references/functions/place.details.md`
- changed: `skills/kipory-build/references/functions/place.reviews.md`
- changed: `skills/kipory-build/references/functions/place.search.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/reddit.comments.md`
- changed: `skills/kipory-build/references/functions/reddit.post.md`
- changed: `skills/kipory-build/references/functions/reddit.posts.md`
- changed: `skills/kipory-build/references/functions/reddit.search.md`
- changed: `skills/kipory-build/references/functions/telegram.search-channels.md`
- changed: `skills/kipory-build/references/functions/term.search.md`
- changed: `skills/kipory-build/references/functions/text.decide.md`
- changed: `skills/kipory-build/references/functions/text.generate.md`
- changed: `skills/kipory-build/references/functions/text.rerank.md`
- changed: `skills/kipory-build/references/functions/threads.post.md`
- changed: `skills/kipory-build/references/functions/threads.posts.md`
- changed: `skills/kipory-build/references/functions/threads.profile.md`
- changed: `skills/kipory-build/references/functions/threads.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.ad.md`
- changed: `skills/kipory-build/references/functions/tiktok.ads.md`
- changed: `skills/kipory-build/references/functions/tiktok.audience.md`
- changed: `skills/kipory-build/references/functions/tiktok.comments.md`
- changed: `skills/kipory-build/references/functions/tiktok.followers.md`
- changed: `skills/kipory-build/references/functions/tiktok.following.md`
- changed: `skills/kipory-build/references/functions/tiktok.post.md`
- changed: `skills/kipory-build/references/functions/tiktok.posts.md`
- changed: `skills/kipory-build/references/functions/tiktok.profile.md`
- changed: `skills/kipory-build/references/functions/tiktok.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.transcript.md`
- changed: `skills/kipory-build/references/functions/url.metadata.md`
- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-build/references/functions/web.rankings.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/functions/web.traffic.md`
- changed: `skills/kipory-build/references/functions/x.posts.md`
- changed: `skills/kipory-build/references/functions/x.profile.md`
- changed: `skills/kipory-build/references/functions/x.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.channel.md`
- changed: `skills/kipory-build/references/functions/youtube.comments.md`
- changed: `skills/kipory-build/references/functions/youtube.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-build/references/functions/youtube.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.trending.md`
- changed: `skills/kipory-build/references/functions/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261014.200401 — 2026-10-14

Synced from the Kipory monorepo at `92ab27bfe`.

- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/functions/record.enqueue-process.md`
- changed: `skills/kipory-build/references/functions/record.update.md`
- changed: `skills/kipory-build/references/functions/text.generate.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`

## 1.20261014.191844 — 2026-10-14

Synced from the Kipory monorepo at `67f0428a1`.

- changed: `README.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- added: `skills/kipory-data/references/pitfalls.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- added: `skills/kipory-diagnose/references/pitfalls.md`
- added: `skills/kipory-diagnose/references/reading-the-timeline.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-gather/SKILL.md`
- added: `skills/kipory-gather/references/pitfalls.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- added: `skills/kipory-operate/references/pitfalls.md`
- changed: `skills/kipory-operate/references/spend.md`
- added: `skills/kipory-operate/references/when-a-run-fails.md`

## 1.20261014.180227 — 2026-10-14

Synced from the Kipory monorepo at `270f9e4d9`.

- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.update.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261014.165859 — 2026-10-14

Synced from the Kipory monorepo at `8d3849dcc`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/term.upsert.md`
- changed: `skills/kipory-build/references/functions/value.transform.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/csv-import.md`

## 1.20261014.93727 — 2026-10-14

Synced from the Kipory monorepo at `79b3787de`.

- changed: `skills/kipory-build/references/functions/email.send.md`
- changed: `skills/kipory-build/references/functions/push.send.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/spend.md`

## 1.20261014.82910 — 2026-10-14

Synced from the Kipory monorepo at `2f52b2300`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261014.71620 — 2026-10-14

Synced from the Kipory monorepo at `3f14ae676`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`

## 1.20261014.55833 — 2026-10-14

Synced from the Kipory monorepo at `95b48375d`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261014.50824 — 2026-10-14

Synced from the Kipory monorepo at `d67597bc5`.

- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/mail-messages.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261013.171057 — 2026-10-13

Synced from the Kipory monorepo at `4c8e9082f`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261013.163536 — 2026-10-13

Synced from the Kipory monorepo at `aa35c802a`.

- changed: `skills/kipory-expose/references/consumer.md`

## 1.20261013.152723 — 2026-10-13

Synced from the Kipory monorepo at `954c98dca`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`

## 1.20261013.142437 — 2026-10-13

Synced from the Kipory monorepo at `69bc4d061`.

- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-retrieve/SKILL.md`

## 1.20261013.115436 — 2026-10-13

Synced from the Kipory monorepo at `44882c472`.

- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/mail-messages.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261013.113424 — 2026-10-13

Synced from the Kipory monorepo at `d272344dc`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261013.105129 — 2026-10-13

Synced from the Kipory monorepo at `23f05ebe7`.

- changed: `skills/kipory-retrieve/SKILL.md`

## 1.20261013.94032 — 2026-10-13

Synced from the Kipory monorepo at `aad96130f`.

- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-retrieve/SKILL.md`

## 1.20261013.90820 — 2026-10-13

Synced from the Kipory monorepo at `be7537a27`.

Functions removed: `text.embed`, `text.embed-sparse`, `vector.fetch`, `vector.point-id`, `vector.search`, `vector.upsert`.

Routes removed: `GET /v1/vector-collections/`, `GET /v1/vector-collections/{name}`, `GET /v1/vector-collections/{name}/points`, `POST /v1/vector-collections/{name}/search`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/flow.invoke.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/functions/record.teardown.md`
- changed: `skills/kipory-build/references/functions/term.search.md`
- changed: `skills/kipory-build/references/functions/term.threshold-gate.md`
- changed: `skills/kipory-build/references/functions/term.upsert.md`
- removed: `skills/kipory-build/references/functions/text.embed-sparse.md`
- removed: `skills/kipory-build/references/functions/text.embed.md`
- changed: `skills/kipory-build/references/functions/text.rerank.md`
- removed: `skills/kipory-build/references/functions/vector.fetch.md`
- removed: `skills/kipory-build/references/functions/vector.point-id.md`
- removed: `skills/kipory-build/references/functions/vector.search.md`
- removed: `skills/kipory-build/references/functions/vector.upsert.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/upgrade-document.mjs`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-retrieve/SKILL.md`

## 1.20261013.63336 — 2026-10-13

Synced from the Kipory monorepo at `fa4e26e7d`.

- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`

## 1.20261013.51623 — 2026-10-13

Synced from the Kipory monorepo at `b4f8decfd`.

Routes added: `GET /v1/mail-messages/`, `GET /v1/mail-messages/{id}`.

- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/email.send.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- added: `skills/kipory-diagnose/references/api/mail-messages.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261012.224403 — 2026-10-12

Synced from the Kipory monorepo at `9d7688339`.

Routes added: `DELETE /v1/metadata/{id}`, `GET /v1/actions/takers`, `GET /v1/metadata/`, `POST /v1/functions/missed-searches`, `POST /v1/metadata/`.

- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/audio.metadata.md`
- changed: `skills/kipory-build/references/functions/audio.transcribe.md`
- changed: `skills/kipory-build/references/functions/email.send.md`
- changed: `skills/kipory-build/references/functions/event.emit.md`
- changed: `skills/kipory-build/references/functions/facebook.ad.md`
- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/facebook.page.md`
- changed: `skills/kipory-build/references/functions/facebook.posts.md`
- changed: `skills/kipory-build/references/functions/file.copy.md`
- changed: `skills/kipory-build/references/functions/file.download-url.md`
- changed: `skills/kipory-build/references/functions/file.read-text.md`
- changed: `skills/kipory-build/references/functions/file.stats.md`
- changed: `skills/kipory-build/references/functions/flow.dispatch.md`
- changed: `skills/kipory-build/references/functions/flow.fan-out.md`
- changed: `skills/kipory-build/references/functions/flow.invoke.md`
- changed: `skills/kipory-build/references/functions/flow.loop-end.md`
- changed: `skills/kipory-build/references/functions/flow.loop.md`
- changed: `skills/kipory-build/references/functions/flow.merge.md`
- changed: `skills/kipory-build/references/functions/flow.start-per-person.md`
- changed: `skills/kipory-build/references/functions/google.ad.md`
- changed: `skills/kipory-build/references/functions/google.ads.md`
- changed: `skills/kipory-build/references/functions/image.decode-qr.md`
- changed: `skills/kipory-build/references/functions/image.metadata.md`
- changed: `skills/kipory-build/references/functions/image.resize.md`
- changed: `skills/kipory-build/references/functions/instagram.comments.md`
- changed: `skills/kipory-build/references/functions/instagram.post.md`
- changed: `skills/kipory-build/references/functions/instagram.posts.md`
- changed: `skills/kipory-build/references/functions/instagram.profile.md`
- changed: `skills/kipory-build/references/functions/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/functions/instagram.search.md`
- changed: `skills/kipory-build/references/functions/instagram.transcript.md`
- changed: `skills/kipory-build/references/functions/linkedin.ad.md`
- changed: `skills/kipory-build/references/functions/linkedin.ads.md`
- changed: `skills/kipory-build/references/functions/linkedin.company.md`
- changed: `skills/kipory-build/references/functions/linkedin.post.md`
- changed: `skills/kipory-build/references/functions/linkedin.posts.md`
- changed: `skills/kipory-build/references/functions/linkedin.profile.md`
- changed: `skills/kipory-build/references/functions/list.concat.md`
- changed: `skills/kipory-build/references/functions/location.resolve.md`
- changed: `skills/kipory-build/references/functions/pdf.parse.md`
- changed: `skills/kipory-build/references/functions/pdf.screenshot.md`
- changed: `skills/kipory-build/references/functions/place.details.md`
- changed: `skills/kipory-build/references/functions/place.reviews.md`
- changed: `skills/kipory-build/references/functions/place.search.md`
- changed: `skills/kipory-build/references/functions/push.send.md`
- changed: `skills/kipory-build/references/functions/record.append.md`
- changed: `skills/kipory-build/references/functions/record.count.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.delete.md`
- changed: `skills/kipory-build/references/functions/record.enqueue-process.md`
- changed: `skills/kipory-build/references/functions/record.link-assert.md`
- changed: `skills/kipory-build/references/functions/record.link-counts.md`
- changed: `skills/kipory-build/references/functions/record.link-retract.md`
- changed: `skills/kipory-build/references/functions/record.links.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/functions/record.teardown.md`
- changed: `skills/kipory-build/references/functions/record.update.md`
- changed: `skills/kipory-build/references/functions/reddit.comments.md`
- changed: `skills/kipory-build/references/functions/reddit.post.md`
- changed: `skills/kipory-build/references/functions/reddit.posts.md`
- changed: `skills/kipory-build/references/functions/reddit.search.md`
- changed: `skills/kipory-build/references/functions/source.unwatch.md`
- changed: `skills/kipory-build/references/functions/source.watch.md`
- changed: `skills/kipory-build/references/functions/state.read.md`
- changed: `skills/kipory-build/references/functions/state.write.md`
- changed: `skills/kipory-build/references/functions/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/functions/telegram.search-channels.md`
- changed: `skills/kipory-build/references/functions/telegram.stats.md`
- changed: `skills/kipory-build/references/functions/term.search.md`
- changed: `skills/kipory-build/references/functions/term.threshold-gate.md`
- changed: `skills/kipory-build/references/functions/term.upsert.md`
- changed: `skills/kipory-build/references/functions/text.chunk.md`
- changed: `skills/kipory-build/references/functions/text.decide.md`
- changed: `skills/kipory-build/references/functions/text.detect-language.md`
- changed: `skills/kipory-build/references/functions/text.embed-sparse.md`
- changed: `skills/kipory-build/references/functions/text.embed.md`
- changed: `skills/kipory-build/references/functions/text.extract.md`
- changed: `skills/kipory-build/references/functions/text.generate.md`
- changed: `skills/kipory-build/references/functions/text.interpolate.md`
- changed: `skills/kipory-build/references/functions/text.rerank.md`
- changed: `skills/kipory-build/references/functions/text.sanitize.md`
- changed: `skills/kipory-build/references/functions/threads.post.md`
- changed: `skills/kipory-build/references/functions/threads.posts.md`
- changed: `skills/kipory-build/references/functions/threads.profile.md`
- changed: `skills/kipory-build/references/functions/threads.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.ad.md`
- changed: `skills/kipory-build/references/functions/tiktok.ads.md`
- changed: `skills/kipory-build/references/functions/tiktok.audience.md`
- changed: `skills/kipory-build/references/functions/tiktok.comments.md`
- changed: `skills/kipory-build/references/functions/tiktok.followers.md`
- changed: `skills/kipory-build/references/functions/tiktok.following.md`
- changed: `skills/kipory-build/references/functions/tiktok.post.md`
- changed: `skills/kipory-build/references/functions/tiktok.posts.md`
- changed: `skills/kipory-build/references/functions/tiktok.profile.md`
- changed: `skills/kipory-build/references/functions/tiktok.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.transcript.md`
- changed: `skills/kipory-build/references/functions/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-build/references/functions/url.metadata.md`
- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-build/references/functions/url.send.md`
- changed: `skills/kipory-build/references/functions/value.first-non-empty.md`
- changed: `skills/kipory-build/references/functions/value.transform.md`
- changed: `skills/kipory-build/references/functions/vector.fetch.md`
- changed: `skills/kipory-build/references/functions/vector.point-id.md`
- changed: `skills/kipory-build/references/functions/vector.search.md`
- changed: `skills/kipory-build/references/functions/vector.upsert.md`
- changed: `skills/kipory-build/references/functions/vocabulary.aggregate.md`
- changed: `skills/kipory-build/references/functions/vocabulary.resolve.md`
- changed: `skills/kipory-build/references/functions/web.rankings.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/functions/web.traffic.md`
- changed: `skills/kipory-build/references/functions/x.posts.md`
- changed: `skills/kipory-build/references/functions/x.profile.md`
- changed: `skills/kipory-build/references/functions/x.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.channel.md`
- changed: `skills/kipory-build/references/functions/youtube.comments.md`
- changed: `skills/kipory-build/references/functions/youtube.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-build/references/functions/youtube.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.trending.md`
- changed: `skills/kipory-build/references/functions/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/rejected-requests.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20261012.200114 — 2026-10-12

Synced from the Kipory monorepo at `51546aa4d`.

- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-retrieve/SKILL.md`

## 1.20261012.193440 — 2026-10-12

Synced from the Kipory monorepo at `baab55f83`.

Functions added: `flow.start-per-person`, `push.send`.

Routes added: `DELETE /v1/devices/{id}`, `GET /v1/devices/`, `GET /v1/pushes/`, `POST /v1/devices/`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/email.send.md`
- added: `skills/kipory-build/references/functions/flow.start-per-person.md`
- added: `skills/kipory-build/references/functions/push.send.md`
- changed: `skills/kipory-build/references/functions/record.append.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.delete.md`
- changed: `skills/kipory-build/references/functions/record.enqueue-process.md`
- changed: `skills/kipory-build/references/functions/record.link-assert.md`
- changed: `skills/kipory-build/references/functions/record.link-retract.md`
- changed: `skills/kipory-build/references/functions/record.teardown.md`
- changed: `skills/kipory-build/references/functions/record.update.md`
- changed: `skills/kipory-build/references/functions/source.unwatch.md`
- changed: `skills/kipory-build/references/functions/source.watch.md`
- changed: `skills/kipory-build/references/functions/url.send.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- added: `skills/kipory-diagnose/references/api/pushes.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261012.184736 — 2026-10-12

Synced from the Kipory monorepo at `58c6be344`.

- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/functions-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`

## 1.20261012.103736 — 2026-10-12

Synced from the Kipory monorepo at `fb004370a`.

- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261012.100701 — 2026-10-12

Synced from the Kipory monorepo at `f47408a46`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261012.91503 — 2026-10-12

Synced from the Kipory monorepo at `659c953e6`.

Functions added: `file.copy`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/actions.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/file.copy.md`
- changed: `skills/kipory-build/references/functions/record.update.md`
- changed: `skills/kipory-build/references/functions/telegram.search-channels.md`
- changed: `skills/kipory-build/references/functions/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-build/references/functions/url.metadata.md`
- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/assertions.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261012.80647 — 2026-10-12

Synced from the Kipory monorepo at `3065b7327`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`

## 1.20261012.65949 — 2026-10-12

Synced from the Kipory monorepo at `fd1791e4d`.

Routes added: `GET /v1/failed-runs/`, `GET /v1/projects/{nodeId}/alerts`, `POST /v1/platform-events/test`, `POST /v1/schedules/{id}/resume`, `POST /v1/triggers/{id}/resume`.

- changed: `skills/kipory-build/references/action-fields.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/functions/flow.fan-out.md`
- changed: `skills/kipory-build/references/functions/flow.merge.md`
- changed: `skills/kipory-build/references/functions/image.resize.md`
- changed: `skills/kipory-build/references/functions/pdf.screenshot.md`
- changed: `skills/kipory-build/references/functions/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-build/references/functions/vector.upsert.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-operate/SKILL.md`
- added: `skills/kipory-operate/references/api/failures.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/spend.md`

## 1.20261011.132409 — 2026-10-11

Synced from the Kipory monorepo at `b45f0c33d`.

Functions added: `record.link-counts`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/record.link-counts.md`
- changed: `skills/kipory-build/references/functions/source.unwatch.md`
- changed: `skills/kipory-build/references/functions/source.watch.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/in-flow-record-functions.md`

## 1.20261011.70925 — 2026-10-11

Synced from the Kipory monorepo at `3682616df`.

- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/record.count.md`
- changed: `skills/kipory-build/references/functions/record.link-assert.md`
- changed: `skills/kipory-build/references/functions/record.link-retract.md`
- changed: `skills/kipory-build/references/functions/record.links.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/upgrade-document.mjs`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`

## 1.20261010.214825 — 2026-10-10

Synced from the Kipory monorepo at `f99bdb19b`.

- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-prove/SKILL.md`

## 1.20261010.190837 — 2026-10-10

Synced from the Kipory monorepo at `49ad3d596`.

- changed: `skills/kipory-build/references/functions/vector.search.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261010.164625 — 2026-10-10

Synced from the Kipory monorepo at `7903be2a8`.

- changed: `.agents/plugins/marketplace.json`
- changed: `.claude-plugin/marketplace.json`
- changed: `.claude-plugin/plugin.json`
- changed: `.codex-plugin/plugin.json`
- changed: `README.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/functions/README.md`
- changed: `skills/kipory-build/references/functions/audio.metadata.md`
- changed: `skills/kipory-build/references/functions/audio.transcribe.md`
- changed: `skills/kipory-build/references/functions/email.send.md`
- changed: `skills/kipory-build/references/functions/event.emit.md`
- changed: `skills/kipory-build/references/functions/facebook.ad.md`
- changed: `skills/kipory-build/references/functions/facebook.ads.md`
- changed: `skills/kipory-build/references/functions/facebook.page.md`
- changed: `skills/kipory-build/references/functions/facebook.posts.md`
- changed: `skills/kipory-build/references/functions/file.download-url.md`
- changed: `skills/kipory-build/references/functions/file.read-text.md`
- changed: `skills/kipory-build/references/functions/file.stats.md`
- changed: `skills/kipory-build/references/functions/flow.dispatch.md`
- changed: `skills/kipory-build/references/functions/flow.fan-out.md`
- changed: `skills/kipory-build/references/functions/flow.invoke.md`
- changed: `skills/kipory-build/references/functions/flow.loop-end.md`
- changed: `skills/kipory-build/references/functions/flow.loop.md`
- changed: `skills/kipory-build/references/functions/flow.merge.md`
- changed: `skills/kipory-build/references/functions/google.ad.md`
- changed: `skills/kipory-build/references/functions/google.ads.md`
- changed: `skills/kipory-build/references/functions/image.decode-qr.md`
- changed: `skills/kipory-build/references/functions/image.metadata.md`
- changed: `skills/kipory-build/references/functions/image.resize.md`
- changed: `skills/kipory-build/references/functions/instagram.comments.md`
- changed: `skills/kipory-build/references/functions/instagram.post.md`
- changed: `skills/kipory-build/references/functions/instagram.posts.md`
- changed: `skills/kipory-build/references/functions/instagram.profile.md`
- changed: `skills/kipory-build/references/functions/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/functions/instagram.search.md`
- changed: `skills/kipory-build/references/functions/instagram.transcript.md`
- changed: `skills/kipory-build/references/functions/linkedin.ad.md`
- changed: `skills/kipory-build/references/functions/linkedin.ads.md`
- changed: `skills/kipory-build/references/functions/linkedin.company.md`
- changed: `skills/kipory-build/references/functions/linkedin.post.md`
- changed: `skills/kipory-build/references/functions/linkedin.posts.md`
- changed: `skills/kipory-build/references/functions/linkedin.profile.md`
- changed: `skills/kipory-build/references/functions/list.concat.md`
- changed: `skills/kipory-build/references/functions/location.resolve.md`
- changed: `skills/kipory-build/references/functions/pdf.parse.md`
- changed: `skills/kipory-build/references/functions/pdf.screenshot.md`
- changed: `skills/kipory-build/references/functions/place.details.md`
- changed: `skills/kipory-build/references/functions/place.reviews.md`
- changed: `skills/kipory-build/references/functions/place.search.md`
- changed: `skills/kipory-build/references/functions/record.append.md`
- changed: `skills/kipory-build/references/functions/record.count.md`
- changed: `skills/kipory-build/references/functions/record.create.md`
- changed: `skills/kipory-build/references/functions/record.delete.md`
- changed: `skills/kipory-build/references/functions/record.enqueue-process.md`
- changed: `skills/kipory-build/references/functions/record.link-assert.md`
- changed: `skills/kipory-build/references/functions/record.link-retract.md`
- changed: `skills/kipory-build/references/functions/record.links.md`
- changed: `skills/kipory-build/references/functions/record.list.md`
- changed: `skills/kipory-build/references/functions/record.query.md`
- changed: `skills/kipory-build/references/functions/record.read.md`
- changed: `skills/kipory-build/references/functions/record.teardown.md`
- changed: `skills/kipory-build/references/functions/record.update.md`
- changed: `skills/kipory-build/references/functions/reddit.comments.md`
- changed: `skills/kipory-build/references/functions/reddit.post.md`
- changed: `skills/kipory-build/references/functions/reddit.posts.md`
- changed: `skills/kipory-build/references/functions/reddit.search.md`
- changed: `skills/kipory-build/references/functions/source.unwatch.md`
- changed: `skills/kipory-build/references/functions/source.watch.md`
- changed: `skills/kipory-build/references/functions/state.read.md`
- changed: `skills/kipory-build/references/functions/state.write.md`
- changed: `skills/kipory-build/references/functions/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/functions/telegram.search-channels.md`
- changed: `skills/kipory-build/references/functions/telegram.stats.md`
- changed: `skills/kipory-build/references/functions/term.search.md`
- changed: `skills/kipory-build/references/functions/term.threshold-gate.md`
- changed: `skills/kipory-build/references/functions/term.upsert.md`
- changed: `skills/kipory-build/references/functions/text.chunk.md`
- changed: `skills/kipory-build/references/functions/text.decide.md`
- changed: `skills/kipory-build/references/functions/text.detect-language.md`
- changed: `skills/kipory-build/references/functions/text.embed-sparse.md`
- changed: `skills/kipory-build/references/functions/text.embed.md`
- changed: `skills/kipory-build/references/functions/text.extract.md`
- changed: `skills/kipory-build/references/functions/text.generate.md`
- changed: `skills/kipory-build/references/functions/text.interpolate.md`
- changed: `skills/kipory-build/references/functions/text.rerank.md`
- changed: `skills/kipory-build/references/functions/text.sanitize.md`
- changed: `skills/kipory-build/references/functions/threads.post.md`
- changed: `skills/kipory-build/references/functions/threads.posts.md`
- changed: `skills/kipory-build/references/functions/threads.profile.md`
- changed: `skills/kipory-build/references/functions/threads.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.ad.md`
- changed: `skills/kipory-build/references/functions/tiktok.ads.md`
- changed: `skills/kipory-build/references/functions/tiktok.audience.md`
- changed: `skills/kipory-build/references/functions/tiktok.comments.md`
- changed: `skills/kipory-build/references/functions/tiktok.followers.md`
- changed: `skills/kipory-build/references/functions/tiktok.following.md`
- changed: `skills/kipory-build/references/functions/tiktok.post.md`
- changed: `skills/kipory-build/references/functions/tiktok.posts.md`
- changed: `skills/kipory-build/references/functions/tiktok.profile.md`
- changed: `skills/kipory-build/references/functions/tiktok.search.md`
- changed: `skills/kipory-build/references/functions/tiktok.transcript.md`
- changed: `skills/kipory-build/references/functions/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/functions/url.fetch.md`
- changed: `skills/kipory-build/references/functions/url.metadata.md`
- changed: `skills/kipory-build/references/functions/url.scrape.md`
- changed: `skills/kipory-build/references/functions/url.screenshot.md`
- changed: `skills/kipory-build/references/functions/url.send.md`
- changed: `skills/kipory-build/references/functions/value.first-non-empty.md`
- changed: `skills/kipory-build/references/functions/value.transform.md`
- changed: `skills/kipory-build/references/functions/vector.fetch.md`
- changed: `skills/kipory-build/references/functions/vector.point-id.md`
- changed: `skills/kipory-build/references/functions/vector.search.md`
- changed: `skills/kipory-build/references/functions/vector.upsert.md`
- changed: `skills/kipory-build/references/functions/vocabulary.aggregate.md`
- changed: `skills/kipory-build/references/functions/vocabulary.resolve.md`
- changed: `skills/kipory-build/references/functions/web.rankings.md`
- changed: `skills/kipory-build/references/functions/web.search.md`
- changed: `skills/kipory-build/references/functions/web.traffic.md`
- changed: `skills/kipory-build/references/functions/x.posts.md`
- changed: `skills/kipory-build/references/functions/x.profile.md`
- changed: `skills/kipory-build/references/functions/x.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.channel.md`
- changed: `skills/kipory-build/references/functions/youtube.comments.md`
- changed: `skills/kipory-build/references/functions/youtube.posts.md`
- changed: `skills/kipory-build/references/functions/youtube.search.md`
- changed: `skills/kipory-build/references/functions/youtube.transcript.md`
- changed: `skills/kipory-build/references/functions/youtube.trending.md`
- changed: `skills/kipory-build/references/functions/youtube.video.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/flows-and-actions.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-retrieve/SKILL.md`

## 1.20261010.102936 — 2026-10-10

Synced from the Kipory monorepo at `13e6ed1dc`.

- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261010.75128 — 2026-10-10

Synced from the Kipory monorepo at `2dac14773`.

Functions added: `source.unwatch`, `source.watch`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/functions/README.md`
- added: `skills/kipory-build/references/functions/source.unwatch.md`
- added: `skills/kipory-build/references/functions/source.watch.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261009.202827 — 2026-10-09

Synced from the Kipory monorepo at `ddb44fd19`.

Routes renamed: `DELETE /v1/steps/{id}` → `DELETE /v1/actions/{id}`, `GET /v1/handlers/` → `GET /v1/functions/`, `GET /v1/handlers/{key}` → `GET /v1/functions/{key}`, `GET /v1/runs/{runId}/steps` → `GET /v1/runs/{runId}/timeline`, `GET /v1/runs/{runId}/steps/stream` → `GET /v1/runs/{runId}/timeline/stream`, `GET /v1/steps/` → `GET /v1/actions/`, `GET /v1/steps/condition-operators` → `GET /v1/actions/condition-operators`, `GET /v1/steps/input-options` → `GET /v1/actions/input-options`, `GET /v1/steps/{id}` → `GET /v1/actions/{id}`, `PATCH /v1/steps/{id}` → `PATCH /v1/actions/{id}`, `POST /v1/steps/` → `POST /v1/actions/`, `POST /v1/steps/batch` → `POST /v1/actions/batch`, `POST /v1/steps/interpolate` → `POST /v1/actions/interpolate`, `POST /v1/steps/preview` → `POST /v1/actions/preview`, `POST /v1/steps/{id}/duplicate` → `POST /v1/actions/{id}/duplicate`.

- changed: `README.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/step-fields.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facebook.ad.md`
- changed: `skills/kipory-build/references/handlers/facebook.ads.md`
- changed: `skills/kipory-build/references/handlers/facebook.page.md`
- changed: `skills/kipory-build/references/handlers/facebook.posts.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/google.ad.md`
- changed: `skills/kipory-build/references/handlers/google.ads.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/instagram.comments.md`
- changed: `skills/kipory-build/references/handlers/instagram.post.md`
- changed: `skills/kipory-build/references/handlers/instagram.posts.md`
- changed: `skills/kipory-build/references/handlers/instagram.profile.md`
- changed: `skills/kipory-build/references/handlers/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/handlers/instagram.search.md`
- changed: `skills/kipory-build/references/handlers/instagram.transcript.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ad.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ads.md`
- changed: `skills/kipory-build/references/handlers/linkedin.company.md`
- changed: `skills/kipory-build/references/handlers/linkedin.post.md`
- changed: `skills/kipory-build/references/handlers/linkedin.posts.md`
- changed: `skills/kipory-build/references/handlers/linkedin.profile.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/place.details.md`
- changed: `skills/kipory-build/references/handlers/place.reviews.md`
- changed: `skills/kipory-build/references/handlers/place.search.md`
- changed: `skills/kipory-build/references/handlers/record.append.md`
- changed: `skills/kipory-build/references/handlers/record.count.md`
- changed: `skills/kipory-build/references/handlers/record.create.md`
- changed: `skills/kipory-build/references/handlers/record.delete.md`
- changed: `skills/kipory-build/references/handlers/record.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/record.link-assert.md`
- changed: `skills/kipory-build/references/handlers/record.link-retract.md`
- changed: `skills/kipory-build/references/handlers/record.links.md`
- changed: `skills/kipory-build/references/handlers/record.list.md`
- changed: `skills/kipory-build/references/handlers/record.query.md`
- changed: `skills/kipory-build/references/handlers/record.read.md`
- changed: `skills/kipory-build/references/handlers/record.teardown.md`
- changed: `skills/kipory-build/references/handlers/record.update.md`
- changed: `skills/kipory-build/references/handlers/reddit.comments.md`
- changed: `skills/kipory-build/references/handlers/reddit.post.md`
- changed: `skills/kipory-build/references/handlers/reddit.posts.md`
- changed: `skills/kipory-build/references/handlers/reddit.search.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.search.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.decide.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/threads.post.md`
- changed: `skills/kipory-build/references/handlers/threads.posts.md`
- changed: `skills/kipory-build/references/handlers/threads.profile.md`
- changed: `skills/kipory-build/references/handlers/threads.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ad.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ads.md`
- changed: `skills/kipory-build/references/handlers/tiktok.audience.md`
- changed: `skills/kipory-build/references/handlers/tiktok.comments.md`
- changed: `skills/kipory-build/references/handlers/tiktok.followers.md`
- changed: `skills/kipory-build/references/handlers/tiktok.following.md`
- changed: `skills/kipory-build/references/handlers/tiktok.post.md`
- changed: `skills/kipory-build/references/handlers/tiktok.posts.md`
- changed: `skills/kipory-build/references/handlers/tiktok.profile.md`
- changed: `skills/kipory-build/references/handlers/tiktok.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.transcript.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/url.send.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/vocabulary.aggregate.md`
- changed: `skills/kipory-build/references/handlers/vocabulary.resolve.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/x.profile.md`
- changed: `skills/kipory-build/references/handlers/x.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.comments.md`
- changed: `skills/kipory-build/references/handlers/youtube.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.search.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/authoring-order.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-connect/scripts/upgrade-document.mjs`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/csv-import.md`
- changed: `skills/kipory-data/references/in-flow-record-handlers.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/platform-status.md`
- changed: `skills/kipory-diagnose/references/api/rejected-requests.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/tables.md`
- changed: `skills/kipory-model/references/api/types.md`
- changed: `skills/kipory-model/references/api/vocabularies-and-terms.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/relations-and-links.md`
- changed: `skills/kipory-model/references/packs/tables-and-types.md`
- changed: `skills/kipory-model/references/packs/vocabularies.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/assertions.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-retrieve/references/pipeline.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261008.83447 — 2026-10-08

Synced from the Kipory monorepo at `07c5a66b2`.

Handlers removed: `instagram.related-profiles`.

- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/facebook.ad.md`
- changed: `skills/kipory-build/references/handlers/facebook.ads.md`
- changed: `skills/kipory-build/references/handlers/facebook.page.md`
- changed: `skills/kipory-build/references/handlers/facebook.posts.md`
- changed: `skills/kipory-build/references/handlers/google.ad.md`
- changed: `skills/kipory-build/references/handlers/google.ads.md`
- changed: `skills/kipory-build/references/handlers/instagram.comments.md`
- changed: `skills/kipory-build/references/handlers/instagram.post.md`
- changed: `skills/kipory-build/references/handlers/instagram.posts.md`
- changed: `skills/kipory-build/references/handlers/instagram.profile.md`
- removed: `skills/kipory-build/references/handlers/instagram.related-profiles.md`
- changed: `skills/kipory-build/references/handlers/instagram.search-profiles.md`
- changed: `skills/kipory-build/references/handlers/instagram.search.md`
- changed: `skills/kipory-build/references/handlers/instagram.transcript.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ad.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ads.md`
- changed: `skills/kipory-build/references/handlers/linkedin.company.md`
- changed: `skills/kipory-build/references/handlers/linkedin.post.md`
- changed: `skills/kipory-build/references/handlers/linkedin.posts.md`
- changed: `skills/kipory-build/references/handlers/linkedin.profile.md`
- changed: `skills/kipory-build/references/handlers/reddit.comments.md`
- changed: `skills/kipory-build/references/handlers/reddit.post.md`
- changed: `skills/kipory-build/references/handlers/reddit.posts.md`
- changed: `skills/kipory-build/references/handlers/reddit.search.md`
- changed: `skills/kipory-build/references/handlers/threads.post.md`
- changed: `skills/kipory-build/references/handlers/threads.posts.md`
- changed: `skills/kipory-build/references/handlers/threads.profile.md`
- changed: `skills/kipory-build/references/handlers/threads.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ad.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ads.md`
- changed: `skills/kipory-build/references/handlers/tiktok.audience.md`
- changed: `skills/kipory-build/references/handlers/tiktok.comments.md`
- changed: `skills/kipory-build/references/handlers/tiktok.followers.md`
- changed: `skills/kipory-build/references/handlers/tiktok.following.md`
- changed: `skills/kipory-build/references/handlers/tiktok.post.md`
- changed: `skills/kipory-build/references/handlers/tiktok.posts.md`
- changed: `skills/kipory-build/references/handlers/tiktok.profile.md`
- changed: `skills/kipory-build/references/handlers/tiktok.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.transcript.md`
- changed: `skills/kipory-build/references/handlers/x.profile.md`
- changed: `skills/kipory-build/references/handlers/x.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.comments.md`
- changed: `skills/kipory-build/references/handlers/youtube.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.search.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`

## 1.20261007.234256 — 2026-10-07

Synced from the Kipory monorepo at `00f358eba`.

Handlers renamed: `entity.append` → `record.append`, `entity.count` → `record.count`, `entity.create` → `record.create`, `entity.delete` → `record.delete`, `entity.enqueue-process` → `record.enqueue-process`, `entity.link-assert` → `record.link-assert`, `entity.link-retract` → `record.link-retract`, `entity.links` → `record.links`, `entity.list` → `record.list`, `entity.query` → `record.query`, `entity.read` → `record.read`, `entity.teardown` → `record.teardown`, `entity.update` → `record.update`, `facet.resolve` → `vocabulary.resolve`, `taxonomy.aggregate` → `vocabulary.aggregate`.

Routes renamed: `DELETE /v1/facets/{id}` → `DELETE /v1/vocabularies/{id}`, `DELETE /v1/record-types/{id}` → `DELETE /v1/tables/{id}`, `DELETE /v1/records/{id}/relations/{kind}/{peerRecordId}` → `DELETE /v1/records/{id}/links/{relationKey}/{peerRecordId}`, `DELETE /v1/relation-kind-pairings/{id}` → `DELETE /v1/relation-pairings/{id}`, `DELETE /v1/relation-kinds/{id}` → `DELETE /v1/relations/{id}`, `DELETE /v1/schema-entries/{id}` → `DELETE /v1/types/{id}`, `GET /v1/facets/` → `GET /v1/vocabularies/`, `GET /v1/facets/resolvers` → `GET /v1/vocabularies/resolvers`, `GET /v1/facets/{id}` → `GET /v1/vocabularies/{id}`, `GET /v1/record-types/` → `GET /v1/tables/`, `GET /v1/record-types/{id}` → `GET /v1/tables/{id}`, `GET /v1/records/{id}/relations/{kind}` → `GET /v1/records/{id}/links/{relationKey}`, `GET /v1/relation-kind-pairings/` → `GET /v1/relation-pairings/`, `GET /v1/relation-kind-pairings/{id}` → `GET /v1/relation-pairings/{id}`, `GET /v1/relation-kinds/` → `GET /v1/relations/`, `GET /v1/relation-kinds/{id}` → `GET /v1/relations/{id}`, `GET /v1/relations/` → `GET /v1/links/`, `GET /v1/schema-entries/` → `GET /v1/types/`, `GET /v1/schema-entries/{id}` → `GET /v1/types/{id}`, `PATCH /v1/facets/{id}` → `PATCH /v1/vocabularies/{id}`, `PATCH /v1/record-types/{id}` → `PATCH /v1/tables/{id}`, `PATCH /v1/relation-kinds/{id}` → `PATCH /v1/relations/{id}`, `PATCH /v1/schema-entries/{id}` → `PATCH /v1/types/{id}`, `POST /v1/facets/` → `POST /v1/vocabularies/`, `POST /v1/facets/{id}/terms` → `POST /v1/vocabularies/{id}/terms`, `POST /v1/record-types/` → `POST /v1/tables/`, `POST /v1/records/{id}/relations/{kind}` → `POST /v1/records/{id}/links/{relationKey}`, `POST /v1/relation-kind-pairings/` → `POST /v1/relation-pairings/`, `POST /v1/relation-kinds/` → `POST /v1/relations/`, `POST /v1/schema-entries/` → `POST /v1/types/`, `POST /v1/schema-entries/seed` → `POST /v1/types/seed`, `PUT /v1/records/{id}/facets/{facetKey}` → `PUT /v1/records/{id}/vocabularies/{vocabularyKey}`.

- changed: `.claude-plugin/marketplace.json`
- changed: `.claude-plugin/plugin.json`
- changed: `README.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- removed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/entity.append.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.decide.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- added: `skills/kipory-build/references/handlers/vocabulary.resolve.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/authoring-order.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-build/references/step-fields.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- added: `skills/kipory-connect/scripts/upgrade-document.mjs`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/csv-import.md`
- changed: `skills/kipory-data/references/in-flow-record-handlers.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- added: `skills/kipory-model/references/packs/relations-and-links.md`
- removed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/assertions.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-retrieve/references/pipeline.md`

## 1.20261007.220326 — 2026-10-07

Synced from the Kipory monorepo at `c4e426737`.

Handlers added: `instagram.related-profiles`, `instagram.search`, `instagram.search-profiles`.

- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/facebook.ad.md`
- changed: `skills/kipory-build/references/handlers/facebook.ads.md`
- changed: `skills/kipory-build/references/handlers/facebook.page.md`
- changed: `skills/kipory-build/references/handlers/facebook.posts.md`
- changed: `skills/kipory-build/references/handlers/google.ad.md`
- changed: `skills/kipory-build/references/handlers/google.ads.md`
- changed: `skills/kipory-build/references/handlers/instagram.comments.md`
- changed: `skills/kipory-build/references/handlers/instagram.post.md`
- changed: `skills/kipory-build/references/handlers/instagram.posts.md`
- changed: `skills/kipory-build/references/handlers/instagram.profile.md`
- added: `skills/kipory-build/references/handlers/instagram.related-profiles.md`
- added: `skills/kipory-build/references/handlers/instagram.search-profiles.md`
- added: `skills/kipory-build/references/handlers/instagram.search.md`
- changed: `skills/kipory-build/references/handlers/instagram.transcript.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ad.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ads.md`
- changed: `skills/kipory-build/references/handlers/linkedin.company.md`
- changed: `skills/kipory-build/references/handlers/linkedin.post.md`
- changed: `skills/kipory-build/references/handlers/linkedin.posts.md`
- changed: `skills/kipory-build/references/handlers/linkedin.profile.md`
- changed: `skills/kipory-build/references/handlers/reddit.comments.md`
- changed: `skills/kipory-build/references/handlers/reddit.post.md`
- changed: `skills/kipory-build/references/handlers/reddit.posts.md`
- changed: `skills/kipory-build/references/handlers/reddit.search.md`
- changed: `skills/kipory-build/references/handlers/threads.post.md`
- changed: `skills/kipory-build/references/handlers/threads.posts.md`
- changed: `skills/kipory-build/references/handlers/threads.profile.md`
- changed: `skills/kipory-build/references/handlers/threads.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ad.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ads.md`
- changed: `skills/kipory-build/references/handlers/tiktok.audience.md`
- changed: `skills/kipory-build/references/handlers/tiktok.comments.md`
- changed: `skills/kipory-build/references/handlers/tiktok.followers.md`
- changed: `skills/kipory-build/references/handlers/tiktok.following.md`
- changed: `skills/kipory-build/references/handlers/tiktok.post.md`
- changed: `skills/kipory-build/references/handlers/tiktok.posts.md`
- changed: `skills/kipory-build/references/handlers/tiktok.profile.md`
- changed: `skills/kipory-build/references/handlers/tiktok.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.transcript.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/x.profile.md`
- changed: `skills/kipory-build/references/handlers/x.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.comments.md`
- changed: `skills/kipory-build/references/handlers/youtube.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.search.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`

## 1.20261007.202017 — 2026-10-07

Synced from the Kipory monorepo at `ea2379512`.

Handlers added: `term.search`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- added: `skills/kipory-build/references/handlers/term.search.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-retrieve/references/pipeline.md`

## 1.20261007.195135 — 2026-10-07

Synced from the Kipory monorepo at `61bdfc98f`.

Routes added: `GET /v1/platform-status/`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- added: `skills/kipory-diagnose/references/api/platform-status.md`
- changed: `skills/kipory-gather/SKILL.md`

## 1.20261007.183030 — 2026-10-07

Synced from the Kipory monorepo at `caebe7716`.

- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/facebook.ad.md`
- changed: `skills/kipory-build/references/handlers/facebook.ads.md`
- changed: `skills/kipory-build/references/handlers/facebook.page.md`
- changed: `skills/kipory-build/references/handlers/facebook.posts.md`
- changed: `skills/kipory-build/references/handlers/google.ad.md`
- changed: `skills/kipory-build/references/handlers/google.ads.md`
- changed: `skills/kipory-build/references/handlers/instagram.comments.md`
- changed: `skills/kipory-build/references/handlers/instagram.post.md`
- changed: `skills/kipory-build/references/handlers/instagram.posts.md`
- changed: `skills/kipory-build/references/handlers/instagram.profile.md`
- changed: `skills/kipory-build/references/handlers/instagram.transcript.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ad.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ads.md`
- changed: `skills/kipory-build/references/handlers/linkedin.company.md`
- changed: `skills/kipory-build/references/handlers/linkedin.post.md`
- changed: `skills/kipory-build/references/handlers/linkedin.posts.md`
- changed: `skills/kipory-build/references/handlers/linkedin.profile.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/place.details.md`
- changed: `skills/kipory-build/references/handlers/place.reviews.md`
- changed: `skills/kipory-build/references/handlers/place.search.md`
- changed: `skills/kipory-build/references/handlers/reddit.comments.md`
- changed: `skills/kipory-build/references/handlers/reddit.post.md`
- changed: `skills/kipory-build/references/handlers/reddit.posts.md`
- changed: `skills/kipory-build/references/handlers/reddit.search.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/threads.post.md`
- changed: `skills/kipory-build/references/handlers/threads.posts.md`
- changed: `skills/kipory-build/references/handlers/threads.profile.md`
- changed: `skills/kipory-build/references/handlers/threads.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ad.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ads.md`
- changed: `skills/kipory-build/references/handlers/tiktok.audience.md`
- changed: `skills/kipory-build/references/handlers/tiktok.comments.md`
- changed: `skills/kipory-build/references/handlers/tiktok.followers.md`
- changed: `skills/kipory-build/references/handlers/tiktok.following.md`
- changed: `skills/kipory-build/references/handlers/tiktok.post.md`
- changed: `skills/kipory-build/references/handlers/tiktok.posts.md`
- changed: `skills/kipory-build/references/handlers/tiktok.profile.md`
- changed: `skills/kipory-build/references/handlers/tiktok.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.transcript.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/x.profile.md`
- changed: `skills/kipory-build/references/handlers/x.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.comments.md`
- changed: `skills/kipory-build/references/handlers/youtube.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.search.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/step-fields.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`

## 1.20261007.181231 — 2026-10-07

Synced from the Kipory monorepo at `051d54acb`.

- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-secrets/SKILL.md`

## 1.20261007.170924 — 2026-10-07

Synced from the Kipory monorepo at `c60a68615`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-operate/references/packs/credits.md`

## 1.20261007.161102 — 2026-10-07

Synced from the Kipory monorepo at `e2520b009`.

- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-secrets/SKILL.md`

## 1.20261007.145819 — 2026-10-07

Synced from the Kipory monorepo at `fe223447c`.

- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`

## 1.20261007.104941 — 2026-10-07

Synced from the Kipory monorepo at `77ab8ed9e`.

- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/text.decide.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261007.102737 — 2026-10-07

Synced from the Kipory monorepo at `b5a463504`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/packs/relations.md`

## 1.20261007.101145 — 2026-10-07

Synced from the Kipory monorepo at `d85d62013`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.append.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facebook.ad.md`
- changed: `skills/kipory-build/references/handlers/facebook.ads.md`
- changed: `skills/kipory-build/references/handlers/facebook.page.md`
- changed: `skills/kipory-build/references/handlers/facebook.posts.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/google.ad.md`
- changed: `skills/kipory-build/references/handlers/google.ads.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/instagram.comments.md`
- changed: `skills/kipory-build/references/handlers/instagram.post.md`
- changed: `skills/kipory-build/references/handlers/instagram.posts.md`
- changed: `skills/kipory-build/references/handlers/instagram.profile.md`
- changed: `skills/kipory-build/references/handlers/instagram.transcript.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ad.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ads.md`
- changed: `skills/kipory-build/references/handlers/linkedin.company.md`
- changed: `skills/kipory-build/references/handlers/linkedin.post.md`
- changed: `skills/kipory-build/references/handlers/linkedin.posts.md`
- changed: `skills/kipory-build/references/handlers/linkedin.profile.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/place.details.md`
- changed: `skills/kipory-build/references/handlers/place.reviews.md`
- changed: `skills/kipory-build/references/handlers/place.search.md`
- changed: `skills/kipory-build/references/handlers/reddit.comments.md`
- changed: `skills/kipory-build/references/handlers/reddit.post.md`
- changed: `skills/kipory-build/references/handlers/reddit.posts.md`
- changed: `skills/kipory-build/references/handlers/reddit.search.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.decide.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/threads.post.md`
- changed: `skills/kipory-build/references/handlers/threads.posts.md`
- changed: `skills/kipory-build/references/handlers/threads.profile.md`
- changed: `skills/kipory-build/references/handlers/threads.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ad.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ads.md`
- changed: `skills/kipory-build/references/handlers/tiktok.audience.md`
- changed: `skills/kipory-build/references/handlers/tiktok.comments.md`
- changed: `skills/kipory-build/references/handlers/tiktok.followers.md`
- changed: `skills/kipory-build/references/handlers/tiktok.following.md`
- changed: `skills/kipory-build/references/handlers/tiktok.post.md`
- changed: `skills/kipory-build/references/handlers/tiktok.posts.md`
- changed: `skills/kipory-build/references/handlers/tiktok.profile.md`
- changed: `skills/kipory-build/references/handlers/tiktok.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.transcript.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/url.send.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/x.profile.md`
- changed: `skills/kipory-build/references/handlers/x.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.comments.md`
- changed: `skills/kipory-build/references/handlers/youtube.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.search.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261006.92504 — 2026-10-06

Synced from the Kipory monorepo at `bfc885cde`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/handlers/facebook.ad.md`
- changed: `skills/kipory-build/references/handlers/facebook.ads.md`
- changed: `skills/kipory-build/references/handlers/facebook.page.md`
- changed: `skills/kipory-build/references/handlers/facebook.posts.md`
- changed: `skills/kipory-build/references/handlers/google.ad.md`
- changed: `skills/kipory-build/references/handlers/google.ads.md`
- changed: `skills/kipory-build/references/handlers/instagram.comments.md`
- changed: `skills/kipory-build/references/handlers/instagram.post.md`
- changed: `skills/kipory-build/references/handlers/instagram.posts.md`
- changed: `skills/kipory-build/references/handlers/instagram.profile.md`
- changed: `skills/kipory-build/references/handlers/instagram.transcript.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ad.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ads.md`
- changed: `skills/kipory-build/references/handlers/linkedin.company.md`
- changed: `skills/kipory-build/references/handlers/linkedin.post.md`
- changed: `skills/kipory-build/references/handlers/linkedin.posts.md`
- changed: `skills/kipory-build/references/handlers/linkedin.profile.md`
- changed: `skills/kipory-build/references/handlers/reddit.comments.md`
- changed: `skills/kipory-build/references/handlers/reddit.post.md`
- changed: `skills/kipory-build/references/handlers/reddit.posts.md`
- changed: `skills/kipory-build/references/handlers/reddit.search.md`
- changed: `skills/kipory-build/references/handlers/threads.post.md`
- changed: `skills/kipory-build/references/handlers/threads.posts.md`
- changed: `skills/kipory-build/references/handlers/threads.profile.md`
- changed: `skills/kipory-build/references/handlers/threads.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ad.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ads.md`
- changed: `skills/kipory-build/references/handlers/tiktok.audience.md`
- changed: `skills/kipory-build/references/handlers/tiktok.comments.md`
- changed: `skills/kipory-build/references/handlers/tiktok.followers.md`
- changed: `skills/kipory-build/references/handlers/tiktok.following.md`
- changed: `skills/kipory-build/references/handlers/tiktok.post.md`
- changed: `skills/kipory-build/references/handlers/tiktok.posts.md`
- changed: `skills/kipory-build/references/handlers/tiktok.profile.md`
- changed: `skills/kipory-build/references/handlers/tiktok.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.transcript.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/x.profile.md`
- changed: `skills/kipory-build/references/handlers/x.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.comments.md`
- changed: `skills/kipory-build/references/handlers/youtube.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.search.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-operate/references/spend.md`

## 1.20261005.202957 — 2026-10-05

Synced from the Kipory monorepo at `df6b127b8`.

- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-gather/SKILL.md`

## 1.20261005.201542 — 2026-10-05

Synced from the Kipory monorepo at `4e5b7cbaf`.

Routes added: `GET /v1/nodes/{nodeId}/vendor-prices`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/handlers/facebook.ad.md`
- changed: `skills/kipory-build/references/handlers/facebook.ads.md`
- changed: `skills/kipory-build/references/handlers/facebook.page.md`
- changed: `skills/kipory-build/references/handlers/facebook.posts.md`
- changed: `skills/kipory-build/references/handlers/google.ad.md`
- changed: `skills/kipory-build/references/handlers/google.ads.md`
- changed: `skills/kipory-build/references/handlers/instagram.comments.md`
- changed: `skills/kipory-build/references/handlers/instagram.post.md`
- changed: `skills/kipory-build/references/handlers/instagram.posts.md`
- changed: `skills/kipory-build/references/handlers/instagram.profile.md`
- changed: `skills/kipory-build/references/handlers/instagram.transcript.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ad.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ads.md`
- changed: `skills/kipory-build/references/handlers/linkedin.company.md`
- changed: `skills/kipory-build/references/handlers/linkedin.post.md`
- changed: `skills/kipory-build/references/handlers/linkedin.posts.md`
- changed: `skills/kipory-build/references/handlers/linkedin.profile.md`
- changed: `skills/kipory-build/references/handlers/place.details.md`
- changed: `skills/kipory-build/references/handlers/place.reviews.md`
- changed: `skills/kipory-build/references/handlers/place.search.md`
- changed: `skills/kipory-build/references/handlers/reddit.comments.md`
- changed: `skills/kipory-build/references/handlers/reddit.post.md`
- changed: `skills/kipory-build/references/handlers/reddit.posts.md`
- changed: `skills/kipory-build/references/handlers/reddit.search.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/threads.post.md`
- changed: `skills/kipory-build/references/handlers/threads.posts.md`
- changed: `skills/kipory-build/references/handlers/threads.profile.md`
- changed: `skills/kipory-build/references/handlers/threads.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ad.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ads.md`
- changed: `skills/kipory-build/references/handlers/tiktok.audience.md`
- changed: `skills/kipory-build/references/handlers/tiktok.comments.md`
- changed: `skills/kipory-build/references/handlers/tiktok.followers.md`
- changed: `skills/kipory-build/references/handlers/tiktok.following.md`
- changed: `skills/kipory-build/references/handlers/tiktok.post.md`
- changed: `skills/kipory-build/references/handlers/tiktok.posts.md`
- changed: `skills/kipory-build/references/handlers/tiktok.profile.md`
- changed: `skills/kipory-build/references/handlers/tiktok.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.transcript.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/x.profile.md`
- changed: `skills/kipory-build/references/handlers/x.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.comments.md`
- changed: `skills/kipory-build/references/handlers/youtube.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.search.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/spend.md`

## 1.20261005.195433 — 2026-10-05

Synced from the Kipory monorepo at `5e7e07c7e`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261005.190800 — 2026-10-05

Synced from the Kipory monorepo at `6cfe6fcaf`.

- changed: `README.md`

## 1.20261005.172212 — 2026-10-05

Synced from the Kipory monorepo at `d9a82dd0c`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`

## 1.20261005.160759 — 2026-10-05

Synced from the Kipory monorepo at `9789ebe96`.

- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-expose/SKILL.md`

## 1.20261005.155405 — 2026-10-05

Synced from the Kipory monorepo at `25cc849e8`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/spend.md`

## 1.20261005.151937 — 2026-10-05

Synced from the Kipory monorepo at `b29c1b1f6`.

Handlers added: `facebook.page`, `facebook.posts`.

- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/facebook.ad.md`
- changed: `skills/kipory-build/references/handlers/facebook.ads.md`
- added: `skills/kipory-build/references/handlers/facebook.page.md`
- added: `skills/kipory-build/references/handlers/facebook.posts.md`
- changed: `skills/kipory-build/references/handlers/google.ad.md`
- changed: `skills/kipory-build/references/handlers/google.ads.md`
- changed: `skills/kipory-build/references/handlers/instagram.comments.md`
- changed: `skills/kipory-build/references/handlers/instagram.post.md`
- changed: `skills/kipory-build/references/handlers/instagram.posts.md`
- changed: `skills/kipory-build/references/handlers/instagram.profile.md`
- changed: `skills/kipory-build/references/handlers/instagram.transcript.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ad.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ads.md`
- changed: `skills/kipory-build/references/handlers/linkedin.company.md`
- changed: `skills/kipory-build/references/handlers/linkedin.post.md`
- changed: `skills/kipory-build/references/handlers/linkedin.posts.md`
- changed: `skills/kipory-build/references/handlers/linkedin.profile.md`
- changed: `skills/kipory-build/references/handlers/place.search.md`
- changed: `skills/kipory-build/references/handlers/reddit.comments.md`
- changed: `skills/kipory-build/references/handlers/reddit.post.md`
- changed: `skills/kipory-build/references/handlers/reddit.posts.md`
- changed: `skills/kipory-build/references/handlers/reddit.search.md`
- changed: `skills/kipory-build/references/handlers/threads.post.md`
- changed: `skills/kipory-build/references/handlers/threads.posts.md`
- changed: `skills/kipory-build/references/handlers/threads.profile.md`
- changed: `skills/kipory-build/references/handlers/threads.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ad.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ads.md`
- changed: `skills/kipory-build/references/handlers/tiktok.audience.md`
- changed: `skills/kipory-build/references/handlers/tiktok.comments.md`
- changed: `skills/kipory-build/references/handlers/tiktok.followers.md`
- changed: `skills/kipory-build/references/handlers/tiktok.following.md`
- changed: `skills/kipory-build/references/handlers/tiktok.post.md`
- changed: `skills/kipory-build/references/handlers/tiktok.posts.md`
- changed: `skills/kipory-build/references/handlers/tiktok.profile.md`
- changed: `skills/kipory-build/references/handlers/tiktok.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.transcript.md`
- changed: `skills/kipory-build/references/handlers/x.profile.md`
- changed: `skills/kipory-build/references/handlers/x.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.comments.md`
- changed: `skills/kipory-build/references/handlers/youtube.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.search.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`

## 1.20261005.144000 — 2026-10-05

Synced from the Kipory monorepo at `8df782100`.

- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/rejected-requests.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/spend.md`

## 1.20261005.113033 — 2026-10-05

Synced from the Kipory monorepo at `d0c6fe184`.

- changed: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-build/references/step-fields.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-prove/SKILL.md`

## 1.20261005.103823 — 2026-10-05

Synced from the Kipory monorepo at `4167856c7`.

- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-expose/references/sign-in.md`

## 1.20261005.80423 — 2026-10-05

Synced from the Kipory monorepo at `fa7ddd0f0`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`

## 1.20261004.205803 — 2026-10-04

Synced from the Kipory monorepo at `0160d30cf`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-operate/references/api/spend.md`

## 1.20261004.204319 — 2026-10-04

Synced from the Kipory monorepo at `f986e12df`.

- changed: `skills/kipory-build/references/checking.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`
- changed: `skills/kipory-extract/SKILL.md`

## 1.20261004.202006 — 2026-10-04

Synced from the Kipory monorepo at `a2c443123`.

- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`

## 1.20261004.195034 — 2026-10-04

Synced from the Kipory monorepo at `7c90a47c9`.

- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261004.194911 — 2026-10-04

Synced from the Kipory monorepo at `086bfb733`.

- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-build/references/records-and-endpoints.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/assertions.md`

## 1.20261004.182607 — 2026-10-04

Synced from the Kipory monorepo at `408d5e3d5`.

- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/place.details.md`
- changed: `skills/kipory-build/references/handlers/place.reviews.md`
- added: `skills/kipory-build/references/handlers/place.search.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`

## 1.20261004.160432 — 2026-10-04

Synced from the Kipory monorepo at `f87954bac`.

- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261004.143042 — 2026-10-04

Synced from the Kipory monorepo at `c2110545a`.

- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261004.111135 — 2026-10-04

Synced from the Kipory monorepo at `8485918df`.

- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/facets.md`

## 1.20261004.103306 — 2026-10-04

Synced from the Kipory monorepo at `5d8fbfeb2`.

- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261004.85206 — 2026-10-04

Synced from the Kipory monorepo at `a0152199b`.

- changed: `README.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/api/skills.md`
- added: `skills/kipory-build/references/checking.md`
- added: `skills/kipory-build/references/document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.append.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facebook.ad.md`
- changed: `skills/kipory-build/references/handlers/facebook.ads.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/google.ad.md`
- changed: `skills/kipory-build/references/handlers/google.ads.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/instagram.comments.md`
- changed: `skills/kipory-build/references/handlers/instagram.post.md`
- changed: `skills/kipory-build/references/handlers/instagram.posts.md`
- changed: `skills/kipory-build/references/handlers/instagram.profile.md`
- changed: `skills/kipory-build/references/handlers/instagram.transcript.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ad.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ads.md`
- changed: `skills/kipory-build/references/handlers/linkedin.company.md`
- changed: `skills/kipory-build/references/handlers/linkedin.post.md`
- changed: `skills/kipory-build/references/handlers/linkedin.posts.md`
- changed: `skills/kipory-build/references/handlers/linkedin.profile.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/place.details.md`
- changed: `skills/kipory-build/references/handlers/place.reviews.md`
- changed: `skills/kipory-build/references/handlers/reddit.comments.md`
- changed: `skills/kipory-build/references/handlers/reddit.post.md`
- changed: `skills/kipory-build/references/handlers/reddit.posts.md`
- changed: `skills/kipory-build/references/handlers/reddit.search.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.decide.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/threads.post.md`
- changed: `skills/kipory-build/references/handlers/threads.posts.md`
- changed: `skills/kipory-build/references/handlers/threads.profile.md`
- changed: `skills/kipory-build/references/handlers/threads.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ad.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ads.md`
- changed: `skills/kipory-build/references/handlers/tiktok.audience.md`
- changed: `skills/kipory-build/references/handlers/tiktok.comments.md`
- changed: `skills/kipory-build/references/handlers/tiktok.followers.md`
- changed: `skills/kipory-build/references/handlers/tiktok.following.md`
- changed: `skills/kipory-build/references/handlers/tiktok.post.md`
- changed: `skills/kipory-build/references/handlers/tiktok.posts.md`
- changed: `skills/kipory-build/references/handlers/tiktok.profile.md`
- changed: `skills/kipory-build/references/handlers/tiktok.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.transcript.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/url.send.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/x.profile.md`
- changed: `skills/kipory-build/references/handlers/x.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.comments.md`
- changed: `skills/kipory-build/references/handlers/youtube.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.search.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- added: `skills/kipory-build/references/models.md`
- changed: `skills/kipory-build/references/packs/authoring-order.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- added: `skills/kipory-build/references/records-and-endpoints.md`
- added: `skills/kipory-build/references/step-fields.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/templates.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/csv-import.md`
- changed: `skills/kipory-data/references/in-flow-record-handlers.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/rejected-requests.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- added: `skills/kipory-expose/references/sign-in.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- added: `skills/kipory-operate/references/spend.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-retrieve/references/pipeline.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261004.81359 — 2026-10-04

Synced from the Kipory monorepo at `91c59bbf3`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/packs/credits.md`

## 1.20261004.81004 — 2026-10-04

Synced from the Kipory monorepo at `1b55b50e1`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261003.185149 — 2026-10-03

Synced from the Kipory monorepo at `0ea161c20`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- added: `skills/kipory-build/references/handlers/url.send.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261003.175717 — 2026-10-03

Synced from the Kipory monorepo at `664845be5`.

- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`

## 1.20261003.165746 — 2026-10-03

Synced from the Kipory monorepo at `4bee34ee7`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-handlers.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-prove/references/api/evals.md`

## 1.20261003.163120 — 2026-10-03

Synced from the Kipory monorepo at `534176b4d`.

- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261003.160500 — 2026-10-03

Synced from the Kipory monorepo at `1b907da51`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/credits.md`

## 1.20261003.153919 — 2026-10-03

Synced from the Kipory monorepo at `a7e23f79e`.

- changed: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-prove/references/api/evals.md`

## 1.20261003.151505 — 2026-10-03

Synced from the Kipory monorepo at `594cb3522`.

- changed: `README.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- added: `skills/kipory-connect/references/manifest.json`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`

## 1.20261003.143127 — 2026-10-03

Synced from the Kipory monorepo at `100086da9`.

- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261003.141356 — 2026-10-03

Synced from the Kipory monorepo at `b14dd0413`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/handlers/facebook.ad.md`
- changed: `skills/kipory-build/references/handlers/facebook.ads.md`
- changed: `skills/kipory-build/references/handlers/google.ad.md`
- changed: `skills/kipory-build/references/handlers/google.ads.md`
- changed: `skills/kipory-build/references/handlers/instagram.comments.md`
- changed: `skills/kipory-build/references/handlers/instagram.post.md`
- changed: `skills/kipory-build/references/handlers/instagram.posts.md`
- changed: `skills/kipory-build/references/handlers/instagram.profile.md`
- changed: `skills/kipory-build/references/handlers/instagram.transcript.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ad.md`
- changed: `skills/kipory-build/references/handlers/linkedin.ads.md`
- changed: `skills/kipory-build/references/handlers/linkedin.company.md`
- changed: `skills/kipory-build/references/handlers/linkedin.post.md`
- changed: `skills/kipory-build/references/handlers/linkedin.posts.md`
- changed: `skills/kipory-build/references/handlers/linkedin.profile.md`
- changed: `skills/kipory-build/references/handlers/place.details.md`
- changed: `skills/kipory-build/references/handlers/place.reviews.md`
- changed: `skills/kipory-build/references/handlers/reddit.comments.md`
- changed: `skills/kipory-build/references/handlers/reddit.post.md`
- changed: `skills/kipory-build/references/handlers/reddit.posts.md`
- changed: `skills/kipory-build/references/handlers/reddit.search.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/text.decide.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/threads.post.md`
- changed: `skills/kipory-build/references/handlers/threads.posts.md`
- changed: `skills/kipory-build/references/handlers/threads.profile.md`
- changed: `skills/kipory-build/references/handlers/threads.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ad.md`
- changed: `skills/kipory-build/references/handlers/tiktok.ads.md`
- changed: `skills/kipory-build/references/handlers/tiktok.audience.md`
- changed: `skills/kipory-build/references/handlers/tiktok.comments.md`
- changed: `skills/kipory-build/references/handlers/tiktok.followers.md`
- changed: `skills/kipory-build/references/handlers/tiktok.following.md`
- changed: `skills/kipory-build/references/handlers/tiktok.post.md`
- changed: `skills/kipory-build/references/handlers/tiktok.posts.md`
- changed: `skills/kipory-build/references/handlers/tiktok.profile.md`
- changed: `skills/kipory-build/references/handlers/tiktok.search.md`
- changed: `skills/kipory-build/references/handlers/tiktok.transcript.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/x.profile.md`
- changed: `skills/kipory-build/references/handlers/x.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.comments.md`
- changed: `skills/kipory-build/references/handlers/youtube.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.search.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261003.111315 — 2026-10-03

Synced from the Kipory monorepo at `d12ca494d`.

- changed: `skills/kipory-build/references/handlers/README.md`
- added: `skills/kipory-build/references/handlers/facebook.ad.md`
- added: `skills/kipory-build/references/handlers/facebook.ads.md`
- added: `skills/kipory-build/references/handlers/google.ad.md`
- added: `skills/kipory-build/references/handlers/google.ads.md`
- added: `skills/kipory-build/references/handlers/instagram.comments.md`
- added: `skills/kipory-build/references/handlers/instagram.post.md`
- added: `skills/kipory-build/references/handlers/instagram.posts.md`
- added: `skills/kipory-build/references/handlers/instagram.profile.md`
- added: `skills/kipory-build/references/handlers/instagram.transcript.md`
- added: `skills/kipory-build/references/handlers/linkedin.ad.md`
- added: `skills/kipory-build/references/handlers/linkedin.ads.md`
- added: `skills/kipory-build/references/handlers/linkedin.company.md`
- added: `skills/kipory-build/references/handlers/linkedin.post.md`
- added: `skills/kipory-build/references/handlers/linkedin.posts.md`
- added: `skills/kipory-build/references/handlers/linkedin.profile.md`
- added: `skills/kipory-build/references/handlers/reddit.comments.md`
- added: `skills/kipory-build/references/handlers/reddit.post.md`
- added: `skills/kipory-build/references/handlers/reddit.posts.md`
- added: `skills/kipory-build/references/handlers/reddit.search.md`
- added: `skills/kipory-build/references/handlers/threads.post.md`
- added: `skills/kipory-build/references/handlers/threads.posts.md`
- added: `skills/kipory-build/references/handlers/threads.profile.md`
- added: `skills/kipory-build/references/handlers/threads.search.md`
- added: `skills/kipory-build/references/handlers/tiktok.ad.md`
- added: `skills/kipory-build/references/handlers/tiktok.ads.md`
- added: `skills/kipory-build/references/handlers/tiktok.audience.md`
- added: `skills/kipory-build/references/handlers/tiktok.comments.md`
- added: `skills/kipory-build/references/handlers/tiktok.followers.md`
- added: `skills/kipory-build/references/handlers/tiktok.following.md`
- added: `skills/kipory-build/references/handlers/tiktok.post.md`
- added: `skills/kipory-build/references/handlers/tiktok.posts.md`
- added: `skills/kipory-build/references/handlers/tiktok.profile.md`
- added: `skills/kipory-build/references/handlers/tiktok.search.md`
- added: `skills/kipory-build/references/handlers/tiktok.transcript.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- added: `skills/kipory-build/references/handlers/x.profile.md`
- added: `skills/kipory-build/references/handlers/x.transcript.md`
- added: `skills/kipory-build/references/handlers/youtube.comments.md`
- added: `skills/kipory-build/references/handlers/youtube.posts.md`
- added: `skills/kipory-build/references/handlers/youtube.search.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261002.222015 — 2026-10-02

Synced from the Kipory monorepo at `d61d4e66e`.

- changed: `skills/kipory-build/references/handlers/text.decide.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261002.215939 — 2026-10-02

Synced from the Kipory monorepo at `4edf02819`.

- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`

## 1.20261002.185326 — 2026-10-02

Synced from the Kipory monorepo at `e09c48c6f`.

- changed: `skills/kipory-build/references/handlers/README.md`
- added: `skills/kipory-build/references/handlers/place.details.md`
- added: `skills/kipory-build/references/handlers/place.reviews.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`

## 1.20261002.174355 — 2026-10-02

Synced from the Kipory monorepo at `a3459b6df`.

- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261002.153301 — 2026-10-02

Synced from the Kipory monorepo at `a02cd1ac4`.

- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261002.142505 — 2026-10-02

Synced from the Kipory monorepo at `6216314d5`.

- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/files.md`

## 1.20261002.140236 — 2026-10-02

Synced from the Kipory monorepo at `6f52dd2f4`.

- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`

## 1.20261002.134753 — 2026-10-02

Synced from the Kipory monorepo at `b7bc15115`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`

## 1.20261002.131528 — 2026-10-02

Synced from the Kipory monorepo at `8974e5f3d`.

- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/credits.md`

## 1.20261002.122432 — 2026-10-02

Synced from the Kipory monorepo at `989c2bb3b`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-plan/SKILL.md`

## 1.20261002.62632 — 2026-10-02

Synced from the Kipory monorepo at `12253316f`.

- changed: `README.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.decide.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20261001.221252 — 2026-10-01

Synced from the Kipory monorepo at `5933f99ab`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/api/end-users.md`

## 1.20261001.213930 — 2026-10-01

Synced from the Kipory monorepo at `1fbefffa1`.

- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261001.205456 — 2026-10-01

Synced from the Kipory monorepo at `3760a24fb`.

- changed: `skills/kipory-extract/SKILL.md`

## 1.20261001.200211 — 2026-10-01

Synced from the Kipory monorepo at `8a6f62ff7`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- added: `skills/kipory-data/references/csv-import.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-retrieve/SKILL.md`

## 1.20261001.192141 — 2026-10-01

Synced from the Kipory monorepo at `c1ede5778`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20261001.172848 — 2026-10-01

Synced from the Kipory monorepo at `296d624e9`.

- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20261001.165240 — 2026-10-01

Synced from the Kipory monorepo at `684c8750b`.

- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`

## 1.20261001.155810 — 2026-10-01

Synced from the Kipory monorepo at `0d52b8ca0`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.append.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.decide.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20261001.151414 — 2026-10-01

Synced from the Kipory monorepo at `6450e5703`.

- changed: `README.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- removed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/assertions.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- removed: `skills/kipory-prove/references/packs/flow-test-cases.md`

## 1.20261001.1327 — 2026-10-01

Synced from the Kipory monorepo at `7f52a1679`.

- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260930.201107 — 2026-09-30

Synced from the Kipory monorepo at `d34f9b08b`.

- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260930.185907 — 2026-09-30

Synced from the Kipory monorepo at `6f6e97b0e`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.append.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.decide.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/api/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260930.175357 — 2026-09-30

Synced from the Kipory monorepo at `d7550506d`.

- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`

## 1.20260930.172619 — 2026-09-30

Synced from the Kipory monorepo at `f07c6d533`.

- changed: `skills/kipory-connect/references/versions.md`

## 1.20260930.132329 — 2026-09-30

Synced from the Kipory monorepo at `43eb70c41`.

- changed: `skills/kipory-build/references/packs/authoring-order.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20260930.101802 — 2026-09-30

Synced from the Kipory monorepo at `819aec9fa`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/rejected-requests.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/assertions.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260930.93652 — 2026-09-30

Synced from the Kipory monorepo at `4e3a3049c`.

- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260930.91802 — 2026-09-30

Synced from the Kipory monorepo at `145d57ae2`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-retrieve/SKILL.md`

## 1.20260930.64802 — 2026-09-30

Synced from the Kipory monorepo at `44d5cb86a`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260929.230722 — 2026-09-29

Synced from the Kipory monorepo at `d2ec30aa2`.

- changed: `README.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260929.222247 — 2026-09-29

Synced from the Kipory monorepo at `3a57c7dc4`.

- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-handlers.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-plan/SKILL.md`

## 1.20260929.213437 — 2026-09-29

Synced from the Kipory monorepo at `14cf02cd3`.

- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-operate/references/api/spend.md`

## 1.20260929.180224 — 2026-09-29

Synced from the Kipory monorepo at `94b7e08c7`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`

## 1.20260929.173731 — 2026-09-29

Synced from the Kipory monorepo at `d7f0f43a7`.

- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/templates.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260929.171636 — 2026-09-29

Synced from the Kipory monorepo at `bd9f71a91`.

- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-evolve/SKILL.md`

## 1.20260929.164920 — 2026-09-29

Synced from the Kipory monorepo at `3b0b5d42a`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260929.161847 — 2026-09-29

Synced from the Kipory monorepo at `9d4055a0d`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-prove/references/assertions.md`

## 1.20260929.100019 — 2026-09-29

Synced from the Kipory monorepo at `013afda6f`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`

## 1.20260929.72318 — 2026-09-29

Synced from the Kipory monorepo at `8b41712f0`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/project-document.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/packs/authoring-order.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/rejected-requests.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/assertions.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`

## 1.20260928.215210 — 2026-09-28

Synced from the Kipory monorepo at `b37915515`.

- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-prove/SKILL.md`

## 1.20260928.202355 — 2026-09-28

Synced from the Kipory monorepo at `7f4555eb6`.

- changed: `skills/kipory-data/SKILL.md`

## 1.20260928.190218 — 2026-09-28

Synced from the Kipory monorepo at `855d3c657`.

- changed: `README.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flows.md`
- added: `skills/kipory-build/references/first-flow.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/text.decide.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-data/references/in-flow-record-handlers.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/reading-a-trace.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-extract/SKILL.md`
- changed: `skills/kipory-extract/references/document-flows.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/classification-runtime.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/build-sheet-example.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/assertions.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-retrieve/references/pipeline.md`
- changed: `skills/kipory-secrets/SKILL.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260928.1807 — 2026-09-28

Synced from the Kipory monorepo at `41d5e67e5`.

- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`

## 1.20260928.1555 — 2026-09-28

Synced from the Kipory monorepo at `641ab1c08`.

- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/packs/credits.md`

## 1.20260928.839 — 2026-09-28

Synced from the Kipory monorepo at `de337fee2`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`

## 1.20260928.811 — 2026-09-28

Synced from the Kipory monorepo at `5b8790896`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.append.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260927.1854 — 2026-09-27

Synced from the Kipory monorepo at `7b7bebb2d`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260927.1623 — 2026-09-27

Synced from the Kipory monorepo at `d32b4b7a9`.

- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260927.1557 — 2026-09-27

Synced from the Kipory monorepo at `0f9f60cbd`.

- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/consumer.md`

## 1.20260927.910 — 2026-09-27

Synced from the Kipory monorepo at `7f051ffc6`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- added: `skills/kipory-build/references/handlers/text.decide.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/spend.md`

## 1.20260927.750 — 2026-09-27

Synced from the Kipory monorepo at `fe9a34f2d`.

- changed: `skills/kipory-connect/references/versions.md`

## 1.20260927.558 — 2026-09-27

Synced from the Kipory monorepo at `fb9a26ca5`.

- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260926.2251 — 2026-09-26

Synced from the Kipory monorepo at `3b7e07c66`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260925.929 — 2026-09-25

Synced from the Kipory monorepo at `ea95f3845`.

- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.append.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/in-flow-record-handlers.md`
- changed: `skills/kipory-diagnose/references/api/rejected-requests.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260924.1924 — 2026-09-24

Synced from the Kipory monorepo at `50775e38d`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260924.1654 — 2026-09-24

Synced from the Kipory monorepo at `f559a4818`.

- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-gather/SKILL.md`
- changed: `skills/kipory-gather/references/sources.md`

## 1.20260924.1626 — 2026-09-24

Synced from the Kipory monorepo at `986a4f4de`.

- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/references/api/records.md`
- added: `skills/kipory-diagnose/references/api/rejected-requests.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`

## 1.20260924.1551 — 2026-09-24

Synced from the Kipory monorepo at `cbb4ceb41`.

- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`

## 1.20260924.1446 — 2026-09-24

Synced from the Kipory monorepo at `d50917b23`.

- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260924.1104 — 2026-09-24

Synced from the Kipory monorepo at `78f3102a4`.

- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-operate/references/api/spend.md`

## 1.20260924.552 — 2026-09-24

Synced from the Kipory monorepo at `c0632cea2`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260924.418 — 2026-09-24

Synced from the Kipory monorepo at `c876f5018`.

- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`

## 1.20260923.2301 — 2026-09-23

Synced from the Kipory monorepo at `1a55abb11`.

- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`

## 1.20260923.1936 — 2026-09-23

Synced from the Kipory monorepo at `9bbc47eb6`.

- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260923.1840 — 2026-09-23

Synced from the Kipory monorepo at `5b0d9815f`.

- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-diagnose/SKILL.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`

## 1.20260923.928 — 2026-09-23

Synced from the Kipory monorepo at `98b559817`.

- changed: `skills/kipory-connect/references/versions.md`

## 1.20260922.2223 — 2026-09-22

Synced from the Kipory monorepo at `532bb30c7`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-plan/SKILL.md`

## 1.20260922.1920 — 2026-09-22

Synced from the Kipory monorepo at `6edf9efcd`.

- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`

## 1.20260922.1246 — 2026-09-22

Synced from the Kipory monorepo at `47024b100`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flows.md`
- added: `skills/kipory-build/references/api/project-document.md`
- added: `skills/kipory-build/references/packs/authoring-order.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- added: `skills/kipory-build/references/packs/project-document.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- added: `skills/kipory-connect/references/api/templates.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- added: `skills/kipory-connect/references/packs/templates.md`
- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/SKILL.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`

## 1.20260922.937 — 2026-09-22

Synced from the Kipory monorepo at `15d2eafbc`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260922.833 — 2026-09-22

Synced from the Kipory monorepo at `a249484e5`.

- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260922.446 — 2026-09-22

Synced from the Kipory monorepo at `299f0f278`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-connect/references/versions.md`

## 1.20260921.1526 — 2026-09-21

Synced from the Kipory monorepo at `fcecabb20`.

- changed: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`

## 1.20260921.1507 — 2026-09-21

Synced from the Kipory monorepo at `8ccc4858c`.

- changed: `README.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.append.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- added: `skills/kipory-connect/references/versions.md`
- changed: `skills/kipory-connect/scripts/sync.mjs`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260921.1444 — 2026-09-21

Synced from the Kipory monorepo at `41dac03ba`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260921.1358 — 2026-09-21

Synced from the Kipory monorepo at `64bafac75`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260921.1014 — 2026-09-21

Synced from the Kipory monorepo at `eda53a776`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-evolve/SKILL.md`
- changed: `skills/kipory-evolve/references/change-order.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260921.643 — 2026-09-21

Synced from the Kipory monorepo at `44c88fe7c`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260921.559 — 2026-09-21

Synced from the Kipory monorepo at `a10ea701e`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260921.528 — 2026-09-21

Synced from the Kipory monorepo at `e4bf058d1`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260921.509 — 2026-09-21

Synced from the Kipory monorepo at `272e434ad`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.append.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260920.2229 — 2026-09-20

Synced from the Kipory monorepo at `93e05d211`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260920.1709 — 2026-09-20

Synced from the Kipory monorepo at `a9d2a48a8`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260920.1548 — 2026-09-20

Synced from the Kipory monorepo at `8da28da65`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.append.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260920.1228 — 2026-09-20

Synced from the Kipory monorepo at `fceeff46f`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260920.1143 — 2026-09-20

Synced from the Kipory monorepo at `2cb766935`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/glossary.md`
- changed: `skills/kipory-data/SKILL.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260919.2308 — 2026-09-19

Synced from the Kipory monorepo at `164c195b3`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260919.1308 — 2026-09-19

Synced from the Kipory monorepo at `36c5defd5`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260919.705 — 2026-09-19

Synced from the Kipory monorepo at `c7c51c580`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.append.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260919.634 — 2026-09-19

Synced from the Kipory monorepo at `cc27550eb`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260919.557 — 2026-09-19

Synced from the Kipory monorepo at `71d83d866`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.append.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260918.916 — 2026-09-18

Synced from the Kipory monorepo at `3ac20148b`.

- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260917.1553 — 2026-09-17

Synced from the Kipory monorepo at `660a5f58a`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260917.1431 — 2026-09-17

Synced from the Kipory monorepo at `c93f0fc79`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260917.26 — 2026-09-17

Synced from the Kipory monorepo at `a2a042333`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- added: `skills/kipory-build/references/handlers/entity.append.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- added: `skills/kipory-build/references/handlers/entity.query.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/SKILL.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260916.1629 — 2026-09-16

Synced from the Kipory monorepo at `bb0fb5361`.

- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`

## 1.20260916.908 — 2026-09-16

Synced from the Kipory monorepo at `6f339e1ec`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260916.606 — 2026-09-16

Synced from the Kipory monorepo at `83dd7d0cd`.

- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260915.1258 — 2026-09-15

Synced from the Kipory monorepo at `483cb73de`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260915.1211 — 2026-09-15

Synced from the Kipory monorepo at `291a7466d`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260914.1630 — 2026-09-14

Synced from the Kipory monorepo at `396993a82`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260914.1500 — 2026-09-14

Synced from the Kipory monorepo at `da569a1a8`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260913.1438 — 2026-09-13

Synced from the Kipory monorepo at `fc9ddd622`.

- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`

## 1.20260912.2341 — 2026-09-12

Synced from the Kipory monorepo at `33339c5eb`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260912.1737 — 2026-09-12

Synced from the Kipory monorepo at `31d37e9c6`.

- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260912.1029 — 2026-09-12

Synced from the Kipory monorepo at `c3fa17135`.

- changed: `README.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260912.922 — 2026-09-12

Synced from the Kipory monorepo at `f65327046`.

- changed: `README.md`
- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- removed: `skills/kipory-build/references/handlers/text.validate-citations.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-retrieve/SKILL.md`
- changed: `skills/kipory-retrieve/references/pipeline.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260912.609 — 2026-09-12

Synced from the Kipory monorepo at `f037ad380`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260911.1535 — 2026-09-11

Synced from the Kipory monorepo at `e13419121`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/SKILL.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260911.1408 — 2026-09-11

Synced from the Kipory monorepo at `b348f2193`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/SKILL.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/consumer.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- changed: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260909.2137 — 2026-09-09

Synced from the Kipory monorepo at `84c306f12`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260909.1946 — 2026-09-09

Synced from the Kipory monorepo at `c10a6ae24`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260909.1918 — 2026-09-09

Synced from the Kipory monorepo at `4644f5330`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- changed: `skills/kipory-channels/references/api/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- changed: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`

## 1.20260909.1030 — 2026-09-09

Synced from the Kipory monorepo at `6adddd287`.

- changed: `skills/kipory-build/references/api/flow-checkpoints.md`
- changed: `skills/kipory-build/references/api/flows.md`
- changed: `skills/kipory-build/references/api/handlers-and-models.md`
- changed: `skills/kipory-build/references/api/skills.md`
- changed: `skills/kipory-build/references/handlers/README.md`
- changed: `skills/kipory-build/references/handlers/audio.metadata.md`
- changed: `skills/kipory-build/references/handlers/audio.transcribe.md`
- changed: `skills/kipory-build/references/handlers/email.send.md`
- changed: `skills/kipory-build/references/handlers/entity.count.md`
- changed: `skills/kipory-build/references/handlers/entity.create.md`
- changed: `skills/kipory-build/references/handlers/entity.delete.md`
- changed: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- changed: `skills/kipory-build/references/handlers/entity.link-assert.md`
- changed: `skills/kipory-build/references/handlers/entity.link-retract.md`
- changed: `skills/kipory-build/references/handlers/entity.links.md`
- changed: `skills/kipory-build/references/handlers/entity.list.md`
- changed: `skills/kipory-build/references/handlers/entity.read.md`
- changed: `skills/kipory-build/references/handlers/entity.teardown.md`
- changed: `skills/kipory-build/references/handlers/entity.update.md`
- changed: `skills/kipory-build/references/handlers/event.emit.md`
- changed: `skills/kipory-build/references/handlers/facet.resolve.md`
- changed: `skills/kipory-build/references/handlers/file.download-url.md`
- changed: `skills/kipory-build/references/handlers/file.read-text.md`
- changed: `skills/kipory-build/references/handlers/file.stats.md`
- changed: `skills/kipory-build/references/handlers/flow.dispatch.md`
- changed: `skills/kipory-build/references/handlers/flow.fan-out.md`
- changed: `skills/kipory-build/references/handlers/flow.invoke.md`
- changed: `skills/kipory-build/references/handlers/flow.loop-end.md`
- changed: `skills/kipory-build/references/handlers/flow.loop.md`
- changed: `skills/kipory-build/references/handlers/flow.merge.md`
- changed: `skills/kipory-build/references/handlers/image.decode-qr.md`
- changed: `skills/kipory-build/references/handlers/image.metadata.md`
- changed: `skills/kipory-build/references/handlers/image.resize.md`
- changed: `skills/kipory-build/references/handlers/list.concat.md`
- changed: `skills/kipory-build/references/handlers/location.resolve.md`
- changed: `skills/kipory-build/references/handlers/pdf.parse.md`
- changed: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- changed: `skills/kipory-build/references/handlers/state.read.md`
- changed: `skills/kipory-build/references/handlers/state.write.md`
- changed: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- changed: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- changed: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- changed: `skills/kipory-build/references/handlers/telegram.stats.md`
- changed: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- changed: `skills/kipory-build/references/handlers/term.upsert.md`
- changed: `skills/kipory-build/references/handlers/text.chunk.md`
- changed: `skills/kipory-build/references/handlers/text.detect-language.md`
- changed: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- changed: `skills/kipory-build/references/handlers/text.embed.md`
- changed: `skills/kipory-build/references/handlers/text.extract.md`
- changed: `skills/kipory-build/references/handlers/text.generate.md`
- changed: `skills/kipory-build/references/handlers/text.interpolate.md`
- changed: `skills/kipory-build/references/handlers/text.rerank.md`
- changed: `skills/kipory-build/references/handlers/text.sanitize.md`
- changed: `skills/kipory-build/references/handlers/text.validate-citations.md`
- changed: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- changed: `skills/kipory-build/references/handlers/url.fetch.md`
- changed: `skills/kipory-build/references/handlers/url.metadata.md`
- changed: `skills/kipory-build/references/handlers/url.scrape.md`
- changed: `skills/kipory-build/references/handlers/url.screenshot.md`
- changed: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- changed: `skills/kipory-build/references/handlers/value.transform.md`
- changed: `skills/kipory-build/references/handlers/vector.fetch.md`
- changed: `skills/kipory-build/references/handlers/vector.point-id.md`
- changed: `skills/kipory-build/references/handlers/vector.search.md`
- changed: `skills/kipory-build/references/handlers/vector.upsert.md`
- changed: `skills/kipory-build/references/handlers/web.rankings.md`
- changed: `skills/kipory-build/references/handlers/web.search.md`
- changed: `skills/kipory-build/references/handlers/web.traffic.md`
- changed: `skills/kipory-build/references/handlers/x.posts.md`
- changed: `skills/kipory-build/references/handlers/youtube.channel.md`
- changed: `skills/kipory-build/references/handlers/youtube.transcript.md`
- changed: `skills/kipory-build/references/handlers/youtube.trending.md`
- changed: `skills/kipory-build/references/handlers/youtube.video.md`
- changed: `skills/kipory-build/references/packs/flow-checkpoints.md`
- changed: `skills/kipory-build/references/packs/flows-and-skills.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-channels/SKILL.md`
- changed: `skills/kipory-channels/references/api/managed-email-addresses.md`
- added: `skills/kipory-channels/references/api/sources.md`
- removed: `skills/kipory-channels/references/api/telegram-subscriptions.md`
- added: `skills/kipory-channels/references/packs/sources.md`
- changed: `skills/kipory-connect/references/api/bootstrap.md`
- changed: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- changed: `skills/kipory-connect/references/api/platform-reads.md`
- changed: `skills/kipory-connect/references/api/projects.md`
- changed: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- changed: `skills/kipory-connect/references/conventions.md`
- changed: `skills/kipory-connect/references/packs/limits.md`
- changed: `skills/kipory-connect/references/packs/project-provisioning.md`
- changed: `skills/kipory-connect/references/packs/readme.md`
- changed: `skills/kipory-data/references/api/files.md`
- changed: `skills/kipory-data/references/api/ingest.md`
- changed: `skills/kipory-data/references/api/records.md`
- changed: `skills/kipory-diagnose/references/api/runs.md`
- changed: `skills/kipory-diagnose/references/api/traces.md`
- changed: `skills/kipory-expose/references/api/api-endpoints.md`
- changed: `skills/kipory-expose/references/api/end-users.md`
- changed: `skills/kipory-expose/references/api/route-enablement.md`
- changed: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- changed: `skills/kipory-model/references/api/embedding-profiles.md`
- changed: `skills/kipory-model/references/api/facets-and-terms.md`
- changed: `skills/kipory-model/references/api/record-types.md`
- changed: `skills/kipory-model/references/api/relations.md`
- changed: `skills/kipory-model/references/api/schema-entries.md`
- changed: `skills/kipory-model/references/packs/embedding-profiles.md`
- changed: `skills/kipory-model/references/packs/facets.md`
- changed: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- changed: `skills/kipory-model/references/packs/relations.md`
- changed: `skills/kipory-operate/SKILL.md`
- changed: `skills/kipory-operate/references/api/events.md`
- changed: `skills/kipory-operate/references/api/project-config.md`
- changed: `skills/kipory-operate/references/api/schedules.md`
- changed: `skills/kipory-operate/references/api/spend.md`
- added: `skills/kipory-operate/references/api/triggers.md`
- changed: `skills/kipory-operate/references/packs/credits.md`
- changed: `skills/kipory-operate/references/packs/events.md`
- changed: `skills/kipory-operate/references/packs/project-config.md`
- changed: `skills/kipory-operate/references/packs/schedules.md`
- added: `skills/kipory-operate/references/packs/triggers.md`
- changed: `skills/kipory-plan/references/packs/planning-protocol.md`
- changed: `skills/kipory-prove/references/api/evals.md`
- changed: `skills/kipory-prove/references/api/flow-test-cases.md`
- changed: `skills/kipory-prove/references/packs/evals.md`
- changed: `skills/kipory-prove/references/packs/flow-test-cases.md`
- changed: `skills/kipory-secrets/references/api/secrets.md`
- changed: `skills/kipory-secrets/references/packs/secrets.md`

## 1.20260907.1320 — 2026-09-07

Synced from the Kipory monorepo at `fc03ca409`.

- changed: `README.md`
- changed: `skills/kipory-build/SKILL.md`
- changed: `skills/kipory-build/references/patterns.md`
- changed: `skills/kipory-connect/SKILL.md`
- changed: `skills/kipory-data/SKILL.md`
- added: `skills/kipory-data/references/in-flow-record-handlers.md`
- added: `skills/kipory-evolve/SKILL.md`
- added: `skills/kipory-evolve/references/change-order.md`
- added: `skills/kipory-extract/SKILL.md`
- added: `skills/kipory-extract/references/document-flows.md`
- added: `skills/kipory-gather/SKILL.md`
- added: `skills/kipory-gather/references/sources.md`
- changed: `skills/kipory-model/SKILL.md`
- added: `skills/kipory-model/references/classification-runtime.md`
- added: `skills/kipory-retrieve/SKILL.md`
- added: `skills/kipory-retrieve/references/pipeline.md`

## 1.20260907.1153 — 2026-09-07

Synced from the Kipory monorepo at `bca860ea7`.

- changed: `.agents/plugins/marketplace.json`
- changed: `.claude-plugin/marketplace.json`
- changed: `.claude-plugin/plugin.json`
- changed: `.codex-plugin/plugin.json`

## 1.20260907.1116 — 2026-09-07

Synced from the Kipory monorepo at `5a9056c5e`.

- added: `.agents/plugins/marketplace.json`
- added: `.claude-plugin/marketplace.json`
- added: `.claude-plugin/plugin.json`
- added: `.codex-plugin/plugin.json`
- changed: `README.md`
- added: `skills/kipory-build/SKILL.md`
- added: `skills/kipory-build/references/api/flow-checkpoints.md`
- added: `skills/kipory-build/references/api/flows.md`
- added: `skills/kipory-build/references/api/handlers-and-models.md`
- added: `skills/kipory-build/references/api/skills.md`
- added: `skills/kipory-build/references/handlers/README.md`
- added: `skills/kipory-build/references/handlers/audio.metadata.md`
- added: `skills/kipory-build/references/handlers/audio.transcribe.md`
- added: `skills/kipory-build/references/handlers/email.send.md`
- added: `skills/kipory-build/references/handlers/entity.count.md`
- added: `skills/kipory-build/references/handlers/entity.create.md`
- added: `skills/kipory-build/references/handlers/entity.delete.md`
- added: `skills/kipory-build/references/handlers/entity.enqueue-process.md`
- added: `skills/kipory-build/references/handlers/entity.link-assert.md`
- added: `skills/kipory-build/references/handlers/entity.link-retract.md`
- added: `skills/kipory-build/references/handlers/entity.links.md`
- added: `skills/kipory-build/references/handlers/entity.list.md`
- added: `skills/kipory-build/references/handlers/entity.read.md`
- added: `skills/kipory-build/references/handlers/entity.teardown.md`
- added: `skills/kipory-build/references/handlers/entity.update.md`
- added: `skills/kipory-build/references/handlers/event.emit.md`
- added: `skills/kipory-build/references/handlers/facet.resolve.md`
- added: `skills/kipory-build/references/handlers/file.download-url.md`
- added: `skills/kipory-build/references/handlers/file.read-text.md`
- added: `skills/kipory-build/references/handlers/file.stats.md`
- added: `skills/kipory-build/references/handlers/flow.dispatch.md`
- added: `skills/kipory-build/references/handlers/flow.fan-out.md`
- added: `skills/kipory-build/references/handlers/flow.invoke.md`
- added: `skills/kipory-build/references/handlers/flow.loop-end.md`
- added: `skills/kipory-build/references/handlers/flow.loop.md`
- added: `skills/kipory-build/references/handlers/flow.merge.md`
- added: `skills/kipory-build/references/handlers/image.decode-qr.md`
- added: `skills/kipory-build/references/handlers/image.metadata.md`
- added: `skills/kipory-build/references/handlers/image.resize.md`
- added: `skills/kipory-build/references/handlers/list.concat.md`
- added: `skills/kipory-build/references/handlers/location.resolve.md`
- added: `skills/kipory-build/references/handlers/pdf.parse.md`
- added: `skills/kipory-build/references/handlers/pdf.screenshot.md`
- added: `skills/kipory-build/references/handlers/state.read.md`
- added: `skills/kipory-build/references/handlers/state.write.md`
- added: `skills/kipory-build/references/handlers/taxonomy.aggregate.md`
- added: `skills/kipory-build/references/handlers/telegram.resolve-channel.md`
- added: `skills/kipory-build/references/handlers/telegram.search-channels.md`
- added: `skills/kipory-build/references/handlers/telegram.stats.md`
- added: `skills/kipory-build/references/handlers/term.threshold-gate.md`
- added: `skills/kipory-build/references/handlers/term.upsert.md`
- added: `skills/kipory-build/references/handlers/text.chunk.md`
- added: `skills/kipory-build/references/handlers/text.detect-language.md`
- added: `skills/kipory-build/references/handlers/text.embed-sparse.md`
- added: `skills/kipory-build/references/handlers/text.embed.md`
- added: `skills/kipory-build/references/handlers/text.extract.md`
- added: `skills/kipory-build/references/handlers/text.generate.md`
- added: `skills/kipory-build/references/handlers/text.interpolate.md`
- added: `skills/kipory-build/references/handlers/text.rerank.md`
- added: `skills/kipory-build/references/handlers/text.sanitize.md`
- added: `skills/kipory-build/references/handlers/text.validate-citations.md`
- added: `skills/kipory-build/references/handlers/url.fetch-as-file.md`
- added: `skills/kipory-build/references/handlers/url.fetch.md`
- added: `skills/kipory-build/references/handlers/url.metadata.md`
- added: `skills/kipory-build/references/handlers/url.scrape.md`
- added: `skills/kipory-build/references/handlers/url.screenshot.md`
- added: `skills/kipory-build/references/handlers/value.first-non-empty.md`
- added: `skills/kipory-build/references/handlers/value.transform.md`
- added: `skills/kipory-build/references/handlers/vector.fetch.md`
- added: `skills/kipory-build/references/handlers/vector.point-id.md`
- added: `skills/kipory-build/references/handlers/vector.search.md`
- added: `skills/kipory-build/references/handlers/vector.upsert.md`
- added: `skills/kipory-build/references/handlers/web.rankings.md`
- added: `skills/kipory-build/references/handlers/web.search.md`
- added: `skills/kipory-build/references/handlers/web.traffic.md`
- added: `skills/kipory-build/references/handlers/x.posts.md`
- added: `skills/kipory-build/references/handlers/youtube.channel.md`
- added: `skills/kipory-build/references/handlers/youtube.transcript.md`
- added: `skills/kipory-build/references/handlers/youtube.trending.md`
- added: `skills/kipory-build/references/handlers/youtube.video.md`
- added: `skills/kipory-build/references/packs/flow-checkpoints.md`
- added: `skills/kipory-build/references/packs/flows-and-skills.md`
- added: `skills/kipory-build/references/patterns.md`
- added: `skills/kipory-channels/SKILL.md`
- added: `skills/kipory-channels/references/api/managed-email-addresses.md`
- added: `skills/kipory-channels/references/api/telegram-subscriptions.md`
- added: `skills/kipory-connect/SKILL.md`
- added: `skills/kipory-connect/references/api/bootstrap.md`
- added: `skills/kipory-connect/references/api/nodes-and-organizations.md`
- added: `skills/kipory-connect/references/api/platform-reads.md`
- added: `skills/kipory-connect/references/api/projects.md`
- added: `skills/kipory-connect/references/api/routes-a-key-cannot-call.md`
- added: `skills/kipory-connect/references/conventions.md`
- added: `skills/kipory-connect/references/glossary.md`
- added: `skills/kipory-connect/references/packs/limits.md`
- added: `skills/kipory-connect/references/packs/project-provisioning.md`
- added: `skills/kipory-connect/references/packs/readme.md`
- added: `skills/kipory-connect/scripts/sync.mjs`
- added: `skills/kipory-data/SKILL.md`
- added: `skills/kipory-data/references/api/files.md`
- added: `skills/kipory-data/references/api/ingest.md`
- added: `skills/kipory-data/references/api/records.md`
- added: `skills/kipory-diagnose/SKILL.md`
- added: `skills/kipory-diagnose/references/api/runs.md`
- added: `skills/kipory-diagnose/references/api/traces.md`
- added: `skills/kipory-diagnose/references/reading-a-trace.md`
- added: `skills/kipory-expose/SKILL.md`
- added: `skills/kipory-expose/references/api/api-endpoints.md`
- added: `skills/kipory-expose/references/api/end-users.md`
- added: `skills/kipory-expose/references/api/route-enablement.md`
- added: `skills/kipory-expose/references/consumer.md`
- added: `skills/kipory-expose/references/packs/api-endpoints-anatomy.md`
- added: `skills/kipory-model/SKILL.md`
- added: `skills/kipory-model/references/api/embedding-profiles.md`
- added: `skills/kipory-model/references/api/facets-and-terms.md`
- added: `skills/kipory-model/references/api/record-types.md`
- added: `skills/kipory-model/references/api/relations.md`
- added: `skills/kipory-model/references/api/schema-entries.md`
- added: `skills/kipory-model/references/packs/embedding-profiles.md`
- added: `skills/kipory-model/references/packs/facets.md`
- added: `skills/kipory-model/references/packs/record-types-and-schema-entries.md`
- added: `skills/kipory-model/references/packs/relations.md`
- added: `skills/kipory-operate/SKILL.md`
- added: `skills/kipory-operate/references/api/events.md`
- added: `skills/kipory-operate/references/api/project-config.md`
- added: `skills/kipory-operate/references/api/schedules.md`
- added: `skills/kipory-operate/references/api/spend.md`
- added: `skills/kipory-operate/references/packs/credits.md`
- added: `skills/kipory-operate/references/packs/events.md`
- added: `skills/kipory-operate/references/packs/project-config.md`
- added: `skills/kipory-operate/references/packs/schedules.md`
- added: `skills/kipory-plan/SKILL.md`
- added: `skills/kipory-plan/references/build-sheet-example.md`
- added: `skills/kipory-plan/references/packs/planning-protocol.md`
- added: `skills/kipory-prove/SKILL.md`
- added: `skills/kipory-prove/references/api/evals.md`
- added: `skills/kipory-prove/references/api/flow-test-cases.md`
- added: `skills/kipory-prove/references/assertions.md`
- added: `skills/kipory-prove/references/packs/evals.md`
- added: `skills/kipory-prove/references/packs/flow-test-cases.md`
- added: `skills/kipory-secrets/SKILL.md`
- added: `skills/kipory-secrets/references/api/secrets.md`
- added: `skills/kipory-secrets/references/packs/secrets.md`
- removed: `skills/kipory.build/SKILL.md`
- removed: `skills/kipory.connect/SKILL.md`
- removed: `skills/kipory.diagnose/SKILL.md`
- removed: `skills/kipory.expose/SKILL.md`
- removed: `skills/kipory.model/SKILL.md`
- removed: `skills/kipory.operate/SKILL.md`
- removed: `skills/kipory.plan/SKILL.md`
- removed: `skills/kipory.prove/SKILL.md`
- removed: `skills/kipory.secrets/SKILL.md`