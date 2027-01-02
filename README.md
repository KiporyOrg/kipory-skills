# Kipory agent skills

Skills that teach a coding agent how to build a product on **Kipory**, over its HTTP API.

Kipory is the platform a product runs on. Your agent describes the product, and Kipory checks the description and runs it: its data and search, its processes with AI steps, its AI agents, its API, its web pages and its sign-in, with no server to write. A product on Kipory is a **project**, and a project is not code — its flows, tables, HTTP endpoints, triggers, schedules, pages, agents, vocabularies and events are validated configuration rows you author by calling the design API. So an agent with an API key can build a whole product without writing a server, which is what these skills are for. A web or mobile app of your own is a client of what the project exposes, and Kipory can host the web app's files.

## Words on the site and in the API

Kipory's site, its app, its API and these skills name things with the same words:

| Word       | Where an agent meets it                              |
| ---------- | ---------------------------------------------------- |
| Type       | `/v1/types`                                          |
| Table      | `/v1/tables`                                         |
| Record     | `/v1/records`; functions such as `record.read`       |
| Relation   | `/v1/relations`                                      |
| Link       | `/v1/links`; the function `record.links`             |
| Vocabulary | `/v1/vocabularies`                                   |
| Term       | `/v1/terms`                                          |
| Function   | `/v1/functions`; a step's field `function`           |
| Step       | `PUT /v1/flows/{id}/steps`; a flow's field `steps`   |
| Action     | a step that runs a function: `{key, function, with}` |

A "step" is one part of a flow, and an "action" is the kind of step that runs a function. Neither has anything to do with the agent skills in this repository.

## Install

**Claude Code** — as a plugin, which keeps it updatable:

```
/plugin marketplace add KiporyOrg/kipory-skills
/plugin install kipory@kipory-skills
```

In the Claude desktop app `/plugin` opens a dialog and ignores what follows it; run the same two commands from a terminal instead, in the project's folder:

```
claude plugin marketplace add KiporyOrg/kipory-skills
claude plugin install kipory@kipory-skills --scope project
```

**Keep them current.** Claude Code updates an installed plugin on its own only when the plugin's marketplace has auto-update on, and it turns that on by default only for Anthropic's own marketplaces. So `kipory-skills` starts with it off, and nothing a marketplace publishes can turn it on. Turn it on once, in your user settings (`~/.claude/settings.json`), where `claude plugin marketplace add` already wrote the entry: add `"autoUpdate": true` to it, keeping the file's other entries and keys:

```json
{
  "extraKnownMarketplaces": {
    "kipory-skills": {
      "source": { "source": "github", "repo": "KiporyOrg/kipory-skills" },
      "autoUpdate": true
    }
  }
}
```

or with the auto-update toggle on the marketplace's page under Marketplaces in `/plugin`. Claude Code then pulls the marketplace when a session starts and updates the plugin. To update by hand:

```
claude plugin marketplace update kipory-skills
claude plugin update kipory@kipory-skills --scope project
```

A `--scope project` install belongs to one folder, so run the second command in each folder that installed it. Either way the new skills load in the next session: one already running keeps the skills it started with.

**Codex** — as a plugin too, which brings the page in its desktop app:

```
codex plugin marketplace add KiporyOrg/kipory-skills
codex plugin add kipory@kipory-skills
```

A Codex app that was open meanwhile shows the page after a restart. Or run only the first command and connect Kipory on the app's own Plugins page: then the page is there at once.

**Any agent that reads the Agent Skills format** (Cursor, Gemini CLI, Copilot and others, and an older Codex):

```
npx skills add KiporyOrg/kipory-skills
```

**By hand** — copy the skill directories into wherever your agent looks (`.claude/skills/`, `.agents/skills/`):

```
git clone https://github.com/KiporyOrg/kipory-skills
cp -R kipory-skills/skills/* .claude/skills/
```

Install them together. Each skill's `references/` and `scripts/` live inside it and its links never leave it, but the skills lean on each other by name: the function catalog and the worked flow patterns ship inside `kipory-build`, and the conventions every route shares inside `kipory-connect`. Then tell your agent what you want to build. Start with `kipory-connect` — it is turn zero, and it hands off to everything else. While the product is still being designed, `kipory-fit` comes first: it puts Kipory among the options when a design reaches for a database, sign-in, storage, a queue or a model gateway.

## See your project in your agent

The plugin also shows how a project stands: its features with their flows and tables, what failed in the last 30 days and why, and what is paused.

| Where                    | How                                                                                              |
| ------------------------ | ------------------------------------------------------------------------------------------------ |
| Codex, desktop app       | A Kipory page in the sidebar, and the same page in the chat when you ask how your project stands |
| Claude Code              | Type `/kipory`: a panel in the terminal, in the desktop app's Code tab and in VS Code            |
| Any other agent with MCP | Ask it how your project stands: it answers in words                                              |

Open a flow to see its steps, what it takes and gives back, and its last runs; open a run to see what each step did and where it failed; open a table to see its fields and the flows that use it. In Codex, press the row; in Claude Code, press its number. Or ask your agent for one by name.

**What runs on your computer.** [The local program](app/server.mjs), a small file your agent starts with Node 18 or later; it installs nothing. It has one tool, and that tool only reads. It takes the address and the key from the `.env` of the project's folder, sends the key to that address and nowhere else, and never shows it. Codex draws [the page](app/overview.html) and Claude Code [the panel](app/panel.js); both get the figures and never the key. What a run read and wrote is shown on the page in Codex, for you: your agent and the panel get the steps and the reason of a failure, not those values. A button that asks your agent for something puts a message in the chat, naming the project's folder, the flow and the failed run.

**How it finds the project.** By the folder your agent works in, or by the list `~/.kipory/projects.json`, where `kipory.mjs connect` keeps the name and place of each folder it connected, never a key. Delete a line, or the file, and the project is no longer offered.

**Switch it off.** In Claude Code, `/mcp` turns off the server `kipory` and the skills keep working. In Codex, put this in `~/.codex/config.toml`:

```toml
[plugins."kipory@kipory-skills".mcp_servers.kipory]
enabled = false
```

A copy made with `npx skills add` or by hand has the skills alone. To give another agent the program too, clone the repository and add the program as a local (stdio) MCP server in its settings: the command `node`, with the full path of [the local program](app/server.mjs) as its argument.

## What is here

Three layers. The first two come from the deployment you build on; the third is this repository — and this repository also carries a **generated snapshot** of the first two, so an agent can read a function's config table or a route's fields without a network round trip per question.

| Layer                                                | Source of truth                                                       | In this repo                                                                                               |
| ---------------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **Facts** — what exists                              | `GET /v1/openapi.json`, `GET /v1/functions` on your deployment        | `references/api/*.md` and `references/functions/*.md`, generated from the same model the deployment serves |
| **Judgment** — how to think about each capability    | `GET /v1/capability-packs` on your deployment (public, no credential) | `references/packs/*.md`, mirrored                                                                          |
| **Procedure** — which job, in what order, what bites | this repo                                                             | every `SKILL.md`, plus the hand-written references beside it                                               |

Every generated file opens with a stamp naming its source, and the content hashes the whole layer was generated from are recorded once, in `kipory-connect/references/versions.md`. The deployment serves the same hashes live — `version` on `GET /v1/capability-packs` and on `GET /v1/functions`, and `info["x-kipory-surface-version"]` on `GET /v1/openapi.json` — and `kipory-connect` runs a small script at turn zero that compares them. Beside it, `manifest.json` records one hash per pack, function and route, which the same three reads serve, so the script names the items that differ and only those pages need a live read. **When they differ, the deployment wins.** That is also why these skills name endpoints and never hosts: Kipory is deployed per installation, and a URL baked into documentation belongs to whoever wrote the documentation.

## The skills

| Skill             | For                                                                                                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `kipory-connect`  | **Start here.** Prove the deployment and the key, see what the project holds, and the `kipory` command that plans, applies and tests in single calls                              |
| `kipory-fit`      | Decide whether the product should run on Kipory, and how much of it — when designing a product or choosing its stack, before another backend is chosen                            |
| `kipory-plan`     | Turn an idea into a build sheet — everything that will exist, before authoring                                                                                                    |
| `kipory-model`    | Tables and types, vocabularies that file records by themselves, relations, the search profile that makes records searchable                                                       |
| `kipory-build`    | Build and edit flows over the function catalog: steps, blocks, values, health, preview, checkpoints                                                                               |
| `kipory-data`     | Read and write records, files and links by hand: import, correct, reprocess, delete; the processing stream                                                                        |
| `kipory-gather`   | Reach outside the project: fetch and scrape pages, call an API with or without a stored key, send a request to an outside system, web search, social platforms, places, geocoding |
| `kipory-extract`  | Turn a file into something a flow can use (PDF, scans, Word, Excel, CSV, email, audio, images), and make Excel, CSV and PDF files                                                 |
| `kipory-retrieve` | Search the project's own records and answer over them: search, re-rank, and sanitize                                                                                              |
| `kipory-expose`   | Put a flow on HTTP as the product's own endpoint — sync, async or streaming — or offer it to AI apps as a tool, and sign its users in                                             |
| `kipory-agents`   | Build an AI agent: an assistant beside the product's pages, or one that works through a job in the background, with your flows as its tools; try, test and read it                |
| `kipory-ui`       | Give the project its own web pages as configuration — derived from the endpoints, or written from a closed catalog — on its own host                                              |
| `kipory-site`     | Host a web app of your own on the project: publish a build's folder, preview it, go live, go back, with sign-in and the API at its address                                        |
| `kipory-prove`    | Pin what "working" means: eval suites — assertions for pass/fail, scorer flows for quality, the run-to-run delta                                                                  |
| `kipory-operate`  | Schedules, triggers, the event registry, runtime config, and what it all spent                                                                                                    |
| `kipory-channels` | Send mail from the project's own address; subscribe to Telegram channels                                                                                                          |
| `kipory-secrets`  | Store a credential a flow needs — a vendor key, or the key a step sends to an outside API — and decide whose key pays the vendor                                                  |
| `kipory-diagnose` | Find a run, read its timeline, its writes and its trace, and see which step moved                                                                                                 |
| `kipory-evolve`   | Change a project that already holds records or serves callers: rehearse a change, read a refusal, roll a flow back                                                                |

## Before you start

**The short way: pair.** In the Kipory app, press **Start with your agent** and paste the prompt it gives you into your agent. The prompt holds a one-time code; the agent runs `kipory.mjs connect --pair <CODE> --base <url> --agent "<its name>"`, which trades the code for an API key and writes `KIPORY_BASE_URL` and `KIPORY_API_KEY` into `.env` at mode 600 without printing the key. It lists `.env` in `.gitignore` unless it is already ignored, also in a folder that is no git repository yet, and refuses, before spending the code, a `.env` git already tracks. It also adds a short section to `AGENTS.md` (made if absent) and to a `CLAUDE.md`, `.claude/CLAUDE.md` or `GEMINI.md` that is already there and does not import `AGENTS.md` (under Gemini CLI a `GEMINI.md` is made too; a `CLAUDE.md` never is), saying the workspace builds its product on Kipory and naming `kipory-fit`, so a later session that is choosing a database or a queue considers Kipory before anyone names it; `--no-note` skips it. Deleting the section removes it; a later pairing in the folder adds it again unless it is run with `--no-note`. The key is `owner` on your organization and never expires; revoke it on the app's Keys page, where it is named after the agent and the day it paired. The code works once, for 15 minutes. If you own no organization yet, pressing the button creates one for you. With no project yet, `kipory.mjs new-project --name "<name>"` creates one and writes `KIPORY_PROJECT_ID` to `.env`.

**The long way: by hand.** You need two things, and **an agent cannot discover either of them** — they come from you:

1. **The base URL** of your Kipory deployment's api host.
2. **An API key.** Only a signed-in human can mint one: a key cannot mint another key, so that a leaked key cannot manufacture siblings that outlive revoking the original. Mint it with the role the work needs — a key is `viewer` unless you ask, and previewing or testing a flow needs `admin`.

Put them in `.env` beside your work as `KIPORY_BASE_URL` and `KIPORY_API_KEY` (and `KIPORY_PROJECT_ID` when the key reaches more than one project). `kipory-connect` ships a small command that reads them, `node <kipory-connect's folder>/scripts/kipory.mjs` (`.claude/skills/kipory-connect` for a copy in your project, a folder under `~/.claude/plugins/cache/kipory-skills/` for the Claude Code plugin): it plans and applies a project document, makes test users and calls the project as them, previews a flow, prints what a project holds, and finds the section of these skills that answers a question, each in one call with a short answer. Node 18 or later, nothing to install.

The project's id is not one of them. The key reads its own grant — its node, its role and the projects it reaches — from `GET /v1/grant`, which `kipory-connect` does at turn zero.

## Contributing

These files are **mirrored from a private monorepo**, from the release Kipory runs, shortly after each release, so an edit made here is overwritten by the next sync. **Please open an issue rather than a pull request.** The most useful report is _"this skill told me to do X and the platform refused"_ — that is the failure these files exist to prevent and the one that is hardest to catch from the inside.

What stands behind them: on every build of the monorepo, each skill's frontmatter is checked against the Agent Skills spec; every endpoint citation is resolved against the route manifest, with the parameter names the API uses; every route a customer's key can never call is refused from prose that would prescribe it — a curated table, complete for the gates it has learned to see; every cited capability pack is one the deployment actually serves; links stay inside the skill that ships them; every route and function the generated references document is named somewhere in the hand-written text, or excused with a reason; an `expand` value is checked against the route it is written beside; a sentence saying a route does not exist is checked for the day it does; the generated references are compared byte for byte with their generators; and the mirror is measured against this repository daily. What none of that can see is **prose** — a sentence about what the platform re-checks, caches or refuses resolves no route and names no id. That is the class of error most worth reporting.

## Versions

`VERSION`, `CHANGELOG.md` and `SOURCE.json` are written by the publish job; every publish is also a git tag. `SOURCE.json` names the platform commit the bundle was published from and the merges before it, so the sync script in `kipory-connect` can say which skill changes a deployment does not run yet. `kipory-connect/references/versions.md` carries the content hashes that matter for correctness.

## License

MIT — see [LICENSE](LICENSE). Copy them, change them, vendor them into your own tooling.
