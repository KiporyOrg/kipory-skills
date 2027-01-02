// kipory site — publish static files that Kipory serves as the project's web
// app, or with --landing as its landing page (`kipory.mjs` runs it; its help
// says the commands). Node 18+, no deps.

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

/** Files an operating system leaves in a folder, never part of a build. */
const LITTER = new Set([".DS_Store", "Thumbs.db", "desktop.ini"]);
const UPLOADS_AT_ONCE = 8;
const TRIES = 3;

const mb = (bytes) =>
  bytes === 0
    ? "0 KB"
    : bytes < 100_000
      ? `${Math.max(1, Math.round(bytes / 1000))} KB`
      : `${(bytes / 1_000_000).toFixed(1)} MB`;

/** Every file under the folder: its path in the app, size and SHA-256. */
const filesIn = (folder, usage) => {
  const files = [];
  const walk = (at, prefix) => {
    for (const entry of readdirSync(at, { withFileTypes: true })) {
      if (LITTER.has(entry.name)) continue;
      const path = `${prefix}${entry.name}`;
      const full = join(at, entry.name);
      if (entry.isDirectory()) walk(full, `${path}/`);
      else if (entry.isFile()) {
        const bytes = readFileSync(full);
        files.push({
          path: path.normalize("NFC"),
          size: bytes.byteLength,
          sha256: createHash("sha256").update(bytes).digest("hex"),
          full,
        });
      } else
        throw usage(
          `${path} is a link, not a file: publish the folder your build writes`,
        );
    }
  };
  walk(folder, "");
  return files.sort((a, b) => (a.path < b.path ? -1 : 1));
};

const buildFolder = (named, usage) => {
  if (!named)
    throw usage(
      "site publish takes the folder your build writes, such as: site publish dist",
    );
  const folder = resolve(named);
  if (!existsSync(folder) || !statSync(folder).isDirectory())
    throw usage(`no such folder: ${named}`);
  const source = ["node_modules", "package.json", ".git"].find((name) =>
    existsSync(join(folder, name)),
  );
  if (source)
    throw usage(
      `${named} holds ${source}, so it is the source, not the build. Run the build and publish the folder it writes, often dist, build or out`,
    );
  return folder;
};

const upload = async (file, link, refused) => {
  const body = readFileSync(file.full);
  let last = "";
  for (let i = 1; i <= TRIES; i++) {
    try {
      const res = await fetch(link, { method: "PUT", body });
      if (res.ok) return;
      last = `HTTP ${res.status}`;
      // Refused as it is: sending the same again changes nothing.
      if (res.status < 500 && res.status !== 408 && res.status !== 429) break;
    } catch (err) {
      last = String(err?.cause?.code ?? err?.message ?? err);
    }
    if (i < TRIES) await new Promise((go) => setTimeout(go, 500 * i));
  }
  throw refused(
    `${file.path} was not sent (${last}). Nothing changed for visitors; publish again`,
  );
};

const inTurns = async (items, work) => {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: UPLOADS_AT_ONCE }, async () => {
      for (let item = queue.shift(); item; item = queue.shift())
        await work(item);
    }),
  );
};

const NOTICES = {
  "storage-nearly-full":
    "over 80% of your plan's storage for hosted apps is used: past it, the oldest versions go",
  "traffic-nearly-used": "over 80% of this month's traffic is used",
  "traffic-used-up":
    "this month's traffic is used up: visitors get a notice until the 1st, or until you choose a bigger plan",
};
const STATES = {
  empty: "nothing published yet",
  offline: "offline",
  live: "live",
  off: "switched off; the versions are kept",
  blocked: "blocked by Kipory's staff",
  disabled: "turned off for this project by Kipory's staff",
};

const usageLine = (what, amount) =>
  `${what}: ${mb(amount.usedBytes)}${amount.limitBytes === null ? "" : ` of ${mb(amount.limitBytes)}`}${amount.usedBytes === amount.projectBytes ? "" : ` (${mb(amount.projectBytes)} by this project)`}`;

export const site = async (
  { api, ok, out, usage, refused, projectId, asJson, flags },
  [verb, argument],
) => {
  const base = `/v1/projects/${encodeURIComponent(await projectId())}/site`;
  const landing = flags.get("landing") === true;
  const part = landing ? { part: "landing" } : {};
  const address = landing ? `${base}?part=landing` : base;
  /** The reply, or a refusal with every problem of the folder on its own line. */
  const taken = (res, what) => {
    const problems = res.json?.details?.problems;
    if (!Array.isArray(problems) || problems.length < 2) return ok(res, what);
    throw refused(
      [
        `${res.status} ${res.json.code}: nothing was published, for ${problems.length} problems`,
        ...problems.map((p) => `  ${p.path ?? "the folder"}: ${p.message}`),
      ].join("\n"),
    );
  };
  const read = async () => ok(await api("GET", address), `GET ${address}`);

  const say = (app) => {
    if (asJson) return out(JSON.stringify(app, null, 2));
    if (app.url === null) return out("this Kipory hosts no apps");
    out(`${app.url}  ${STATES[app.state] ?? app.state}`);
    if (app.blocked?.reason) out(`  reason: ${app.blocked.reason}`);
    for (const v of app.versions)
      out(
        `${v.live ? "*" : " "} ${v.number}  ${v.createdAt.slice(0, 16).replace("T", " ")}  ${v.fileCount} files, ${mb(v.totalBytes)}${v.message ? `  ${v.message}` : ""}${v.status === "ready" ? `\n     ${v.previewUrl}` : "  (upload not finished)"}`,
      );
    out(usageLine("storage", app.usage.storage));
    out(usageLine("traffic this month", app.usage.traffic));
    if (app.notice) out(`! ${NOTICES[app.notice] ?? app.notice}`);
  };

  const change = async (app, said) =>
    ok(
      await api("PATCH", base, { version: app.version, ...part, ...said }),
      `PATCH ${base}`,
    );
  const setLive = (app, live) => change(app, { live });

  if (verb !== "publish")
    for (const flag of ["live", "note"])
      if (flags.has(flag)) throw usage(`--${flag} goes with site publish`);

  switch (verb) {
    case undefined:
      return say(await read());
    case "publish": {
      const files = filesIn(buildFolder(argument, usage), usage);
      const note = flags.get("note");
      const started = taken(
        await api("POST", `${base}/versions`, {
          ...part,
          files: files.map(({ path, size, sha256 }) => ({
            path,
            size,
            sha256,
          })),
          ...(note === undefined ? {} : { message: note }),
        }),
        `POST ${base}/versions`,
      );
      const bySha = new Map(files.map((file) => [file.sha256, file]));
      await inTurns(started.uploads, (link) =>
        upload(bySha.get(link.sha256), link.url, refused),
      );
      const { number } = started.version;
      let app = taken(
        await api("POST", `${base}/versions/${number}/finish`),
        `POST ${base}/versions/${number}/finish`,
      );
      if (flags.get("live") === true) app = await setLive(app, number);
      if (asJson) return out(JSON.stringify(app, null, 2));
      const version = app.versions.find((v) => v.number === number);
      out(
        `version ${number}: ${files.length} files, ${mb(version.totalBytes)}, ${started.uploads.length} sent`,
      );
      out(`preview ${version.previewUrl}`);
      out(
        version.live
          ? `live    ${app.url}`
          : `visitors see no change until: site live ${number}${landing ? " --landing" : ""}`,
      );
      if (app.notice) out(`! ${NOTICES[app.notice] ?? app.notice}`);
      return;
    }
    case "live": {
      if (!/^[1-9]\d*$/.test(argument ?? ""))
        throw usage("site live takes a version's number: site lists them");
      return say(await setLive(await read(), Number(argument)));
    }
    case "back": {
      const app = await read();
      const before = app.versions
        .filter(
          (v) =>
            v.status === "ready" &&
            v.firstLiveAt !== null &&
            (app.live === null || v.number < app.live),
        )
        .sort((a, b) => b.number - a.number)[0];
      if (!before)
        throw refused(
          "no kept version was live before this one: site lists them, site live <number> takes any",
        );
      return say(await setLive(app, before.number));
    }
    case "offline":
      return say(await setLive(await read(), null));
    case "off":
    case "on":
      return say(await change(await read(), { on: verb === "on" }));
    default:
      throw usage(
        `unknown command site ${verb}; it is site, site publish <folder>, site live <number>, site back, site offline, site off or site on, each with --landing for the landing page`,
      );
  }
};
