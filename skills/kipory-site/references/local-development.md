# Local development and CI

Read this when setting up the app's development server, or when a pipeline should publish it.

## Call the project from the development server

The app calls `/v1/…` on its own address, so the development server passes those calls on. Google sign-in does not come back to `localhost`; a test user stands in for the signed-in person.

1. Take the project's API address, `baseUrl`, from `GET /v1/projects/{nodeId}`.
2. Make a test user: `./kipory user alice`. The command keeps the user's session in `.kipory/users.json`, by project and name, and prints no secret.
3. Pass `/v1` on with that session:

```js
// vite.config.js
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, loadEnv } from "vite";

const PROJECT = "<baseUrl>";
// The folder that holds .env and .kipory: ".." when the app is in a subfolder.
const KIPORY = resolve(import.meta.dirname, ".");

export default defineConfig(({ command, mode }) => {
  if (command !== "serve") return {};
  const env = loadEnv(mode, KIPORY, "");
  const session = () =>
    JSON.parse(readFileSync(resolve(KIPORY, ".kipory/users.json"), "utf8"))[
      env.KIPORY_PROJECT_ID
    ].alice.session;
  session(); // stops here, not at the first call, when alice is missing
  return {
    server: {
      proxy: {
        "/v1": {
          target: PROJECT,
          changeOrigin: true,
          configure: (proxy) =>
            proxy.on("proxyReq", (request) =>
              request.setHeader("authorization", `Bearer ${session()}`),
            ),
        },
      },
    },
  };
});
```

Another development server does the same two things: send `/v1` to that address, and add the header.

- **The session stays in the server's part of the configuration.** Never read it, or `KIPORY_API_KEY`, from the app's own code, and never give either a name that the build puts in the app (Vite's start with `VITE_`): it would be published.
- A session lasts 7 days. After a 401, `./kipory call alice GET <any path of yours>` gets a new one.
- To see the app as a visitor who is not signed in, leave the header out. To see it as somebody else, make `bob`.
- The calls reach the project's live data, as a test user. Use a second project while the app's writes are still being tried.
- Left to check on a preview address: the sign-in and sign-out links, and a reload on an inner page.

## Publish from CI

Keep the key in the pipeline's secrets, never in the repository. It needs the role EDITOR and only this project. Give the job `KIPORY_BASE_URL`, `KIPORY_API_KEY` and `KIPORY_PROJECT_ID`, then:

```
npm ci && npm run build
node <kipory-connect's folder>/scripts/kipory.mjs site publish dist --note "$(git log -1 --format=%s)"
```

It prints the preview address, or exits with an error and publishes nothing. Add `--live` on the main branch only. `--json` prints the whole answer for a script to read.

A project takes 100 publishes in any 24 hours, so publish when a branch is pushed, not for each commit.
