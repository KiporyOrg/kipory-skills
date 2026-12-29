// kipory records — put records into a table, look at them and take them out
// again, for trying a project (`kipory.mjs` runs it; its help says the
// commands). Node 18+, no deps.

import { existsSync, readFileSync } from "node:fs";

/** What one `POST /v1/records/bulk` takes: items, and bytes well under the API's body limit. */
const BLOCK_ITEMS = 500;
const BLOCK_BYTES = 700_000;
const DELETES_AT_ONCE = 6;
const PAGE = 100;
/** How often a refused-for-now request is sent again, and the longest wait it is told. */
const BUSY_TRIES = 8;
const BUSY_WAIT_MAX_S = 60;
const REASONS_SHOWN = 5;

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** The rows in blocks, each one change set. */
const blocksOf = (rows) => {
  const blocks = [];
  let block = [];
  let bytes = 0;
  for (const row of rows) {
    const size = Buffer.byteLength(JSON.stringify(row));
    if (
      block.length > 0 &&
      (block.length === BLOCK_ITEMS || bytes + size > BLOCK_BYTES)
    ) {
      blocks.push(block);
      block = [];
      bytes = 0;
    }
    block.push(row);
    bytes += size;
  }
  if (block.length > 0) blocks.push(block);
  return blocks;
};

const rowsOf = (file, { usage, isGenerator, runGenerator }) => {
  if (!file)
    throw usage(
      "records import takes the table and a file: records import books books.json",
    );
  if (!existsSync(file)) throw usage(`no such file: ${file}`);
  let rows;
  if (isGenerator(file)) rows = runGenerator(file, "list of records");
  else
    try {
      rows = JSON.parse(readFileSync(file, "utf8"));
    } catch (err) {
      throw usage(`${file} is not JSON: ${err.message}`);
    }
  if (!Array.isArray(rows))
    throw usage(
      `${file} holds no list: write [{"title": "Dune"}, …], one object of the table's fields per record`,
    );
  const odd = rows.findIndex(
    (r) => r === null || typeof r !== "object" || Array.isArray(r),
  );
  if (odd >= 0)
    throw usage(
      `${file}: record ${odd + 1} is no object of the table's fields`,
    );
  if (rows.length === 0) throw usage(`${file} holds no record`);
  return rows;
};

export const records = async (tools, [verb, table, file, ...more]) => {
  const { ok, out, usage, refused, projectId, asJson, flags } = tools;
  const pause = (ms) => new Promise((go) => setTimeout(go, ms));
  /** One design-API request, sent again when the API asks for a pause. */
  const api = async (...request) => {
    for (let i = 1; ; i++) {
      const res = await tools.api(...request);
      if (res.status !== 429 || i === BUSY_TRIES) return res;
      const asked = Number(res.headers["retry-after"]);
      const seconds = Number.isFinite(asked) && asked > 0 ? asked : i;
      await pause(Math.min(seconds, BUSY_WAIT_MAX_S) * 1000);
    }
  };
  const TAKES = {
    list: ["user"],
    import: ["user", "hold"],
    clear: ["user", "confirm", "dry-run"],
  };
  if (!Object.hasOwn(TAKES, verb ?? ""))
    throw usage(
      `unknown command records ${verb ?? ""}; it is records list <table>, records import <table> <file> or records clear <table>`,
    );
  if (!table) throw usage(`records ${verb} takes the table's key`);
  for (const flag of ["user", "hold", "confirm", "dry-run"])
    if (flags.has(flag) && !TAKES[verb].includes(flag))
      throw usage(`--${flag} does not go with records ${verb}`);

  const project = await projectId();
  const page = async (more = {}) => {
    const query = new URLSearchParams({ project, table, ...more });
    return ok(
      await api("GET", `/v1/records?${query}`),
      `reading the table ${table}`,
    );
  };
  const perPerson = (contract) => contract.owner === "user";
  const testUsers = async () =>
    ok(
      await api("GET", `/v1/test-users?project=${encodeURIComponent(project)}`),
      "reading the test users",
    ).testUsers;
  const named = flags.get("user");
  /** The test user `--user` names: made when it isn't there yet, only for an import. */
  const owner = async () => {
    if (named === undefined) return undefined;
    if (verb === "import") return tools.testUser(named);
    const known = tools.knownUsers(project)[named]?.id;
    const found = (await testUsers()).find((u) =>
      known === undefined ? u.name === named : u.id === known,
    );
    if (!found) throw refused(`no test user ${named} in this project`);
    return found.id;
  };
  /** Every record of the table one owner has, or of the whole table. */
  const everyRecord = async (ownerId) => {
    const found = [];
    let after;
    do {
      const got = await page({
        limit: String(PAGE),
        ...(ownerId === undefined ? {} : { owner: ownerId }),
        ...(after ? { after } : {}),
      });
      found.push(...got.records);
      after = got.nextCursor;
    } while (after);
    return found;
  };

  const list = async () => {
    const id = await owner();
    const got = await page({
      limit: String(PAGE),
      ...(id === undefined ? {} : { owner: id }),
    });
    if (asJson) return out(JSON.stringify(got, null, 2));
    const names = new Map(
      perPerson(got.contract)
        ? (await testUsers()).map((u) => [u.id, u.name])
        : [],
    );
    for (const r of got.records) {
      const whose =
        r.owner.userId === null
          ? ""
          : `  of ${names.get(r.owner.userId) ?? r.owner.userId}`;
      out(
        `${r.id}  ${r.status}  ${tools.cut(tools.oneLine(r.preview ?? ""), 100)}${whose}`,
      );
    }
    out(
      got.nextCursor
        ? `the newest ${got.records.length}${got.paging?.total ? ` of ${got.paging.total}` : ""}; --json has the cursor for more`
        : plural(got.records.length, "record"),
    );
  };

  const importRows = async () => {
    const rows = rowsOf(file, tools);
    const { contract } = await page({ limit: "1" });
    if (perPerson(contract) && named === undefined)
      throw usage(
        `each record of ${table} belongs to a person: say whose these are with --user alice, a test user`,
      );
    if (!perPerson(contract) && named !== undefined)
      throw usage(
        `the records of ${table} belong to the project, not to a person: leave --user out`,
      );
    const userId = await owner();
    const sum = { created: 0, updated: 0, unchanged: 0 };
    const ids = [];
    let done = 0;
    for (const block of blocksOf(rows)) {
      const res = await api("POST", "/v1/records/bulk", {
        project,
        items: block.map((data) => ({
          table,
          data,
          ...(userId === undefined ? {} : { userId }),
          ...(contract.naturalKeyField === null
            ? {}
            : { onKeyTaken: "update" }),
          ...(flags.get("hold") === true ? { process: "later" } : {}),
        })),
      });
      if (res.status < 200 || res.status >= 300)
        throw refused(stopped(res, done, block.length, contract));
      for (const key of Object.keys(sum)) sum[key] += res.json[key];
      ids.push(...res.json.items.map((i) => i.id));
      done += block.length;
    }
    if (asJson) return out(JSON.stringify({ ...sum, ids }));
    out(
      `${table}: ${sum.created} created, ${sum.updated} updated, ${sum.unchanged} already there`,
    );
    if (contract.flow && flags.get("hold") !== true && sum.created > 0)
      out(
        `flow ${contract.flow.key} runs for each new record: kipory runs ${contract.flow.key} --wait 120`,
      );
  };
  /** Why an import ended early: which records are at fault, and what is stored. */
  const stopped = (res, done, sent, contract) => {
    const issues = res.json?.details?.issues ?? [];
    const lines = issues.slice(0, REASONS_SHOWN).map((i) => {
      const at = /^items\.(\d+)/.exec(i.path ?? "");
      const where = at ? `record ${done + Number(at[1]) + 1}: ` : "";
      return `  ${where}${tools.oneLine(i.message ?? i.code ?? "")}`;
    });
    if (issues.length > REASONS_SHOWN)
      lines.push(`  and ${issues.length - REASONS_SHOWN} more`);
    // 503 is the one refusal after the write: those records are stored.
    const stored = res.status === 503 ? done + sent : done;
    const again =
      contract.naturalKeyField === null
        ? "take those out of the file before you send it again: this table has no natural key, so a record may be stored twice"
        : "repair the file and send it whole: a record already there is updated";
    return [
      `importing into ${table}: ${tools.refusal(res)}`,
      ...lines,
      stored === 0
        ? "nothing was stored"
        : `the first ${stored} are stored; ${again}`,
    ].join("\n");
  };

  /**
   * The records a clear takes out, and how many of the table stay. Unless
   * told otherwise only what this folder made: a table that looks like test
   * data to the one who tidies up may hold what people wrote.
   */
  const toClear = async () => {
    const { contract, paging } = await page({ limit: "1" });
    const all = flags.get("confirm");
    if (file !== undefined) {
      if (all !== undefined || named !== undefined)
        throw usage(
          "records clear takes ids, --user or --confirm: one of the three",
        );
      return { found: [file, ...more].map((id) => ({ id })), stay: 0 };
    }
    if (perPerson(contract)) {
      if (all !== undefined)
        throw usage(
          `each record of ${table} belongs to a person: records clear ${table} takes out those of this folder's test users, --user alice one's`,
        );
      const owners =
        named === undefined
          ? Object.values(tools.knownUsers(project)).map((u) => u.id)
          : [await owner()];
      const found = [];
      for (const id of owners) found.push(...(await everyRecord(id)));
      return { found, stay: Math.max(0, (paging?.total ?? 0) - found.length) };
    }
    if (named !== undefined)
      throw usage(
        `the records of ${table} belong to the project, not to a person: leave --user out`,
      );
    const every = await everyRecord();
    const found = every.filter(tools.madeHere());
    const stay = every.length - found.length;
    if (all === undefined) return { found, stay };
    if (all !== String(every.length))
      throw usage(
        `${table} holds ${plural(every.length, "record")}, and ${stay} of them this folder did not make: people may have written them, and they cannot be brought back. Only if nobody uses this project yet: records clear ${table} --confirm ${every.length}`,
      );
    return { found: every, stay: 0 };
  };
  const clear = async () => {
    const { found, stay } = await toClear();
    const staying =
      stay === 0
        ? undefined
        : `  ${plural(stay, "other")} stay${stay === 1 ? "s" : ""}: not made by this folder's calls, so people may have written them. One you know you made: records clear ${table} <id>`;
    if (flags.get("dry-run") === true) {
      if (asJson)
        return out(JSON.stringify({ wouldDelete: found.length, stay }));
      out(`would delete ${plural(found.length, "record")} of ${table}`);
      if (staying) out(staying);
      return;
    }
    const others = new Map();
    let deleted = 0;
    /** One round over the records: those refused, each with its reason. */
    const round = async (list) => {
      const left = [];
      const queue = [...list];
      const work = async () => {
        for (let r = queue.shift(); r; r = queue.shift()) {
          const res = await api(
            "DELETE",
            `/v1/records/${encodeURIComponent(r.id)}`,
          );
          // Gone with another record that was deleted before it.
          if (res.status === 404 && r.createdAt) deleted++;
          else if (res.status === 409 || res.status === 404)
            left.push({ ...r, why: res });
          else {
            const answer = ok(res, `deleting ${r.id} of ${table}`);
            deleted++;
            for (const e of answer.effects) {
              if (e.table === table) continue;
              const what = `${e.policy === "delete" ? "deleted" : "changed"} in ${e.table}`;
              others.set(what, (others.get(what) ?? 0) + e.count);
            }
          }
        }
      };
      await Promise.all(Array.from({ length: DELETES_AT_ONCE }, work));
      return left;
    };
    let left = await round(found);
    // A record another one of the same table named may go once that one is gone.
    while (left.length > 0) {
      const before = left.length;
      left = await round(left);
      if (left.length === before) break;
    }
    if (asJson) out(JSON.stringify({ deleted, refused: left.length, stay }));
    else {
      out(`deleted ${plural(deleted, "record")} of ${table}`);
      for (const [what, count] of others) out(`  and ${count} ${what}`);
      if (staying) out(staying);
    }
    if (left.length > 0)
      throw refused(
        [
          `${plural(left.length, "record")} of ${table} stay:`,
          ...left
            .slice(0, REASONS_SHOWN)
            .map((r) => `  ${r.id}: ${tools.refusal(r.why)}`),
        ].join("\n"),
      );
  };

  return { list, import: importRows, clear }[verb]();
};
