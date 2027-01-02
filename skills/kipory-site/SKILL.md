---
name: kipory-site
description: Publish a static web app of your own (React, Vue, Svelte, Astro, plain HTML) on a Kipory project, served by Kipory at the project's own web address beside its API — `kipory site publish dist`, a preview address for each version, go live, go back, take offline. Use when the product's frontend is built with your own code and needs hosting, when that app must sign people in or call the project's endpoints, when setting up its local development, when a version is refused with SITE_VERSION_REFUSED, or when choosing between a hosted app and pages as configuration. Not for pages written in the project document (kipory-ui), not for the endpoints the app calls (kipory-expose), and not for an app that needs a server of its own to render pages.
license: MIT
---

<!-- key-unreachable-ok: GET /v1/me — the app calls it with its visitor's own session, never the builder's key -->

# Host your own frontend

A project can serve a static web app: the folder of files a build writes. Kipory gives the project one web address, answers `/v1/…` there with the project's API, and every other path with your files. The fact most people get wrong: **the app calls the API on its own address.** `fetch("/v1/app/books")` works as it stands, with the signed-in person's cookie. There is no API address to configure, no CORS and no token to keep.

## Which frontend

| The product needs                                                                      | Use                                                                                              |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| An admin panel for the team                                                            | the pages at `/admin` that Kipory derives (`kipory-ui`)                                          |
| Lists, forms, a dashboard, a public page, soon and with no frontend code to look after | pages as configuration (`kipory-ui`)                                                             |
| Its own design, its own interactions, a landing page, a component library              | a hosted app, this skill                                                                         |
| Server rendering, a Node server, or a build that must run for each request             | a host that runs servers; it calls the endpoints from your own domain (`kipory-expose`, sign-in) |

They live side by side. Hosted files have addresses of their own; the configured pages and `/admin` stay on the project's API host. Common sets are a hosted app for customers and `/admin` for the team, or a hosted landing page in front of configured pages. The builder chooses each part in the Console under App; going live switches that part to your own files.

**Kipory never runs your code**: no build and no server rendering. You build, on your machine or in CI, and publish the result. A framework with a static export works in that mode (Next.js with `output: "export"`, SvelteKit with its static adapter, Astro, Vite).

## Before the first call

- `kipory-connect` has run, so `./kipory` works in this folder. Publishing needs a key of role EDITOR or higher.
- The endpoints the app calls exist and answer (`kipory-expose`). Try one as a person: `./kipory call alice GET <its path>`.
- `./kipory site` prints the app's address, or says that this Kipory hosts no apps. Take the address from there, never by guessing.

## Publish

```
npm run build
./kipory site publish dist                       # a new version, with a preview address
./kipory site publish dist --live --note "New checkout"   # the same, and visitors get it now
./kipory site                                    # the address, the versions, what the plan has left
./kipory site live 7                             # visitors get version 7
./kipory site back                               # the version that was live before
./kipory site offline                            # stop serving; the versions stay
./kipory site publish landing/dist --landing     # the same commands for the landing page
./kipory site off                                # not your own files any more; everything is kept, `site on` brings it back
```

**Two sets of files.** The web app is what people use; the landing page (`--landing` on any command) is what anyone sees first. Each has its own versions and its own live one. With a landing page live, it has the project's main address and the web app is at `app--<project>.…`; without one, the main address is the web app. So link from the landing page to the app with the address `./kipory site` prints, and never write the main address into the app as its own. A project with no landing page and pages by Kipory sends the main address straight to those pages.

Name the folder the build writes (`dist`, `build`, `out`), never the source folder. Only files Kipory does not hold yet are sent. A published version never changes; going live and going back move one pointer and take effect on the next page load.

⚠️ **A preview runs against the project's live API and data.** It is unlisted, not protected: anybody with the link opens it. An app whose tests write or delete is better tried on a second project.

The commands are these routes, for a pipeline without the command: `GET /v1/projects/{nodeId}/site`, `POST /v1/projects/{nodeId}/site/versions`, a `PUT` of each file to the link it answers, `POST /v1/projects/{nodeId}/site/versions/{number}/finish`, then `PATCH /v1/projects/{nodeId}/site`. `GET /v1/projects/{nodeId}/site/events` says who did what, and `GET /v1/projects/{nodeId}/app` which parts the project has and where each opens. Every field: `references/api/hosted-app.md`.

## Call the API

```js
const res = await fetch("/v1/app/books");
if (res.status === 401) showSignIn();
```

- **Relative paths, always.** The same build then works on the live address, on every preview and in local development.
- **Never put an API key in the app.** Everything in the folder is public. A file that holds a Kipory key refuses the whole version, but no check knows every other service's key: a call that needs one belongs in a flow (`kipory-secrets`).
- Refusals, streams, paging and rate limits are as for any caller: `kipory-expose`, `references/consumer.md` and `references/errors.md`.
- An endpoint a visitor may call before signing in states `auth: none`, or `auth: optional` when it answers signed-in people more (`kipory-expose`).

## Sign people in

```html
<a href="/v1/auth/signin/google?callbackUrl=/books">Sign in with Google</a>
<a href="/v1/auth/signout?callbackUrl=/">Sign out</a>
```

These are links the browser follows, never a `fetch`. `callbackUrl` is a path of the app; nothing has to be registered, and `appDomain` stays unset. The person comes back with a cookie that scripts cannot read and that works for this project only. `GET /v1/me` answers who is signed in, or 401. A sign-in that fails comes back to `/?error=<code>`: show a sentence and the link again.

Who may sign up, which providers are on, and a suspended member are the project's settings, and hold here unchanged (`kipory-expose`, `references/sign-in.md`). `GET /v1/auth/ways` answers the ones that work here, each with its `label` and `path`: draw a link for each rather than Google alone. A code by email is one of them, on a page of Kipory's. Build no password form: Kipory has no passwords, and Kipory's staff look at an app that shows one.

A preview has a sign-in of its own: being signed in on the live address does not carry over.

## Which file answers a path

1. The file itself, then the path with `.html`, then `index.html` in that folder.
2. Otherwise `404.html` with status 404, when the folder has one.
3. Otherwise `/index.html` with status 200, so a single-page app's router answers it.
4. A path that names a file type (`/logo.png`) and has no file is a plain 404.

So a single-page app needs no setting, and must **not** ship a `404.html` (some templates do). A site of many pages should. Build for the root of the address: a base path such as `/app/` breaks the links.

Files a build tool names by their content (`index-BkQ3x1aZ.js`) are kept by browsers for a year; every other file is asked for again each time. There is no settings file for redirects or headers.

## Local development

Have the development server pass `/v1` on to the project and sign it in as a test user. The worked Vite setup: `references/local-development.md`.

## A link back to the app

`projectInfo.appUrl` in a flow is the app's live address, for a link in a mail or a push: `{{projectInfo.appUrl}}/orders/{{order.id}}` (`kipory-build`). It has no slash at its end.

## What will bite you

- **`SITE_VERSION_REFUSED`** lists every problem at once, each with its file: no `index.html`, too large, too many files, a name starting `.env`, a Kipory key inside, or a path under `/v1` or `/oauth/accounts`, which stay Kipory's. The command prints them all; nothing was published.
- **Nothing checks the app against the endpoints.** Renaming an endpoint's field breaks the app without a warning at the plan. Add the new field, publish the app, then remove the old one, and remember the visitors who still have yesterday's page open (`kipory-evolve`).
- **The project document does not hold the app.** A plan, an apply, an export and a rollback of the document never touch it, and going back to an earlier version of the app does not take a changed endpoint back.
- **The last 10 versions of each part are kept**, and the live one. `site live` cannot reach an older one: keep the source in git.
- **Storage and monthly traffic come from the plan**, for all the customer's projects together. From 80% `./kipory site` says so. A publish that does not fit removes this project's oldest versions first; past the traffic, pages show a notice until the month ends or the plan grows, and `/v1` goes on. Keep video and downloads in the project's files (`kipory-data`), not in the folder.
- **Kipory's staff can block an app** that harms visitors. `./kipory site` then prints the reason; answer with `./kipory report`. The first version that goes live is looked at, and nothing waits for it.
- **A service worker keeps serving old pages** by its own rules. Leave it out unless the app must work offline.

## Check it

1. Open the preview address and walk the main path: load, sign in, one write, reload on an inner page, sign out.
2. Look at the browser's console and network list: no 404 for a script, no call to `localhost`.
3. Then `./kipory site live <number>`, open the live address, and keep the number it replaced: `./kipory site back` is the way back.

## References

| File                              | What it answers                                                              |
| --------------------------------- | ---------------------------------------------------------------------------- |
| `references/local-development.md` | a development server that calls the project as a test user; publishing in CI |
| `references/api/hosted-app.md`    | every field of the reads, the publish and the switch of versions             |

## Then

`kipory-expose` for an endpoint the app needs and does not have, and for the sign-in settings. `kipory-prove` to keep those endpoints answering as the app expects. `kipory-diagnose` when a call from the app fails. `kipory-ui` when people should talk to an AI assistant: its panel (`kipory-agents`) stands beside the pages Kipory draws, not in a hosted app.
