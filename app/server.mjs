// Kipory's local program: reads your project with the key in its folder, and changes nothing.
// Built from Kipory's own source: an edit here is overwritten by the next release.


// src/server.ts
import { readFileSync as readFileSync2 } from "node:fs";
import { createInterface } from "node:readline";

// src/project.ts
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
var varsIn = (file) => {
  let text3;
  try {
    text3 = readFileSync(file, "utf8");
  } catch {
    return {};
  }
  const vars = {};
  for (const raw of text3.split(/\r?\n/)) {
    const m = /^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*?)\s*$/.exec(raw);
    if (m) vars[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
  }
  return vars;
};
var doorOf = (vars, folder) => {
  const base = (vars["KIPORY_BASE_URL"] ?? "").replace(/\/+$/, "");
  const key = vars["KIPORY_API_KEY"] ?? "";
  if (key === "" || !/^https?:\/\//.test(base) || !URL.canParse(base))
    return void 0;
  return { folder, base, key, project: vars["KIPORY_PROJECT_ID"] || void 0 };
};
var nameOf = (value, name) => typeof value === "object" && value !== null ? value[name] : void 0;
var keptList = (home) => {
  let list;
  try {
    list = JSON.parse(
      readFileSync(join(home, ".kipory", "projects.json"), "utf8")
    );
  } catch {
    return [];
  }
  return (Array.isArray(list) ? list : []).flatMap((entry) => {
    const folder = nameOf(entry, "folder");
    const env = nameOf(entry, "env");
    const name = nameOf(entry, "name");
    return typeof folder === "string" && isAbsolute(folder) ? [
      {
        folder,
        env: typeof env === "string" ? env : ".env",
        name: typeof name === "string" ? name : basename(folder)
      }
    ] : [];
  });
};
var doorAt = (folder, kept) => {
  const env = kept.find((k) => k.folder === folder)?.env ?? ".env";
  return doorOf(varsIn(resolve(folder, env)), folder);
};
var doorAbove = (from, kept) => {
  for (let at = resolve(from); ; at = dirname(at)) {
    const door = doorAt(at, kept);
    if (door !== void 0) return door;
    if (existsSync(join(at, ".git")) || dirname(at) === at) return void 0;
  }
};
var folderOf = (raw, home = homedir()) => {
  if (typeof raw !== "string" || raw === "") return void 0;
  if (raw.startsWith("file:")) {
    try {
      return fileURLToPath(raw);
    } catch {
      return void 0;
    }
  }
  const path = raw.replace(/^~(?=$|[\\/])/, home);
  return isAbsolute(path) ? path : void 0;
};
var findProject = (asked) => {
  const home = asked.home ?? homedir();
  const kept = keptList(home);
  if (asked.folder !== void 0) {
    const door = doorAbove(asked.folder, kept);
    return door === void 0 ? { doors: [] } : { door };
  }
  const [near] = asked.around.filter((f) => f !== void 0);
  const set = doorOf(asked.env, near ?? home);
  if (set !== void 0) return { door: set };
  for (const folder of asked.around) {
    const door = folder === void 0 ? void 0 : doorAbove(folder, kept);
    if (door !== void 0) return { door };
  }
  const doors = kept.flatMap((k) => {
    const door = doorAt(k.folder, kept);
    return door === void 0 ? [] : [{ ...door, name: k.name }];
  });
  return doors.length === 1 ? { door: doors[0] } : { doors };
};

// src/fields.ts
var asSchema = (value) => typeof value === "object" && value !== null && !Array.isArray(value) ? value : {};
var text = (value) => typeof value === "string" && value !== "" ? value : void 0;
var TYPES = {
  string: "Text",
  integer: "Whole number",
  number: "Number",
  boolean: "Yes or no",
  object: "Several fields"
};
var FORMATS = {
  date: "Date",
  "date-time": "Date and time",
  uri: "Web address",
  email: "Email address"
};
var BUILTINS = {
  string: "Text",
  number: "Number",
  boolean: "Yes or no",
  file: "File",
  object: "Several fields",
  probability: "Chance, from 0 to 1",
  date: "Date",
  datetime: "Date and time"
};
var NONE = /* @__PURE__ */ new Map();
var PLATFORM = /^[bl]_.{8}_(.+)$/;
var named = ({ kind, dataTypeId, $ref }) => kind === "ref" ? text(dataTypeId) : text($ref)?.replace("#/$defs/", "");
var namesOwnType = (raw) => {
  if (typeof raw !== "object" || raw === null) return false;
  const id = Array.isArray(raw) ? void 0 : named(raw);
  return id === void 0 ? Object.values(raw).some(namesOwnType) : !PLATFORM.test(id);
};
var PLURALS = {
  Text: "texts",
  "Whole number": "whole numbers",
  Number: "numbers",
  Date: "dates",
  "Web address": "web addresses",
  "Email address": "email addresses",
  "Several fields": "entries",
  "Date and time": "moments",
  File: "files"
};
var listOf = (item) => {
  const plural = PLURALS[item] ?? item.replace(/^Link(?= to )/, "links").replace(/^Choice(?= of )/, "choices");
  return `List of ${plural}`;
};
var bare = (schema) => {
  const arms = [schema["anyOf"], schema["oneOf"]].find(Array.isArray);
  const real2 = arms?.map(asSchema).filter((arm) => arm["type"] !== "null");
  return real2?.length === 1 ? { ...schema, ...real2[0] } : schema;
};
var choices = (raw) => {
  const { enum: list } = bare(asSchema(raw));
  return Array.isArray(list) ? list.filter((one) => one !== null).map(String) : null;
};
var wrapped = ({ kind, element, inner, table }, types) => {
  switch (kind) {
    case "list":
      return listOf(holds(element, types));
    case "optional":
      return holds(inner, types);
    case "union":
      return "One of several types";
    case "record":
      return "Values by name";
    case "recordRef":
      return `Link to ${String(table)}`;
    default:
      return void 0;
  }
};
var holds = (raw, types = NONE) => {
  const schema = bare(asSchema(raw));
  const id = named(schema);
  if (id !== void 0) {
    const own = types.get(id);
    const name = own?.key ?? PLATFORM.exec(id)?.[1];
    if (own !== void 0 && asSchema(own.definition)["type"] !== "object")
      return holds(own.definition, types);
    return name === void 0 ? "A type of this project" : BUILTINS[name] ?? name;
  }
  const wrap = wrapped(schema, types);
  if (wrap !== void 0) return wrap;
  const record = text(schema["x-record-ref"]);
  if (record !== void 0) return `Link to ${record}`;
  const of = choices(schema);
  if (of !== null) return `Choice of ${of.length}`;
  const type = [schema["type"]].flat().find((one) => one !== "null");
  if (type === "array") return listOf(holds(schema["items"], types));
  const format = FORMATS[String(schema["format"])];
  if (type === "string" && format !== void 0) return format;
  return TYPES[String(type)] ?? (Array.isArray(schema["anyOf"]) || Array.isArray(schema["oneOf"]) ? "One of several types" : "Any value");
};
var aboutField = (raw) => {
  const said = text(asSchema(raw)["description"]);
  const of = choices(raw);
  if (said !== void 0 || of === null) return said;
  const more = of.length - 3;
  return more <= 1 ? of.join(", ") : `${of.slice(0, 3).join(", ")} and ${more} more`;
};

// src/ask.ts
var Refused = class extends Error {
};
var NoAnswer = class extends Error {
};
var Gone = class extends Error {
};
var must = async (get, path) => {
  const { status, json } = await get(path);
  if (status === 401 || status === 403) throw new Refused();
  if (status === 404) throw new Gone();
  if (status !== 200 || typeof json !== "object" || json === null)
    throw new NoAnswer(`It answered ${status}.`);
  return json;
};
var may = async (get, path) => {
  try {
    const { status, json } = await get(path);
    return status === 200 && typeof json === "object" ? json : null;
  } catch {
    return null;
  }
};
var DAYS = 30;
var readTypes = async (get, project, about) => {
  const read = namesOwnType(about) ? await may(get, `/v1/types?project=${project}&provenance=operator`) : null;
  return new Map((read?.types ?? []).map((type) => [type.id, type]));
};
var readRuns = async (get, project) => {
  const path = `/v1/runs?project=${project}&window=${DAYS}d&limit=1&causes=1`;
  try {
    const all = await get(`${path}&flows=1`);
    return all.status === 422 ? await may(get, path) : all.status === 200 && typeof all.json === "object" ? all.json : null;
  } catch {
    return null;
  }
};

// ../spec/dist/src/views/text-line.js
var TEXT_LIMIT = 1e4;
var VALUE_LIMIT = 200;
var cut = (text3, limit) => text3.length > limit ? `${text3.slice(0, limit - 1).replace(/[\uD800-\uDBFF]$/, "")}…` : text3;
var inline = (text3, limit = VALUE_LIMIT) => cut(text3.replace(/\s+/g, " ").replaceAll("|", "/").trim(), limit);
var DEEPEST = 12;
var indented = (depth, text3) => `${"  ".repeat(Math.min(depth, DEEPEST))}${text3}`;
var fitted = (head, lines, limit, [one, many] = ["step is", "steps are"]) => {
  const said = [...head, ""];
  let size = said.join("\n").length;
  let at = 0;
  for (; at < lines.length; at += 1) {
    const { text: text3 } = lines[at];
    if (size + text3.length + 80 > limit)
      break;
    said.push(text3);
    size += text3.length + 1;
  }
  const left = lines.slice(at).filter((line) => line.step).length;
  if (left > 0)
    said.push("", `${left} ${left === 1 ? one : many} left out.`);
  return said.join("\n");
};

// ../spec/dist/src/views/flow-steps.js
var argumentWords = (value) => {
  if (typeof value === "string")
    return value;
  if (typeof value === "number" || typeof value === "boolean")
    return JSON.stringify(value);
  if (value === null || typeof value !== "object" || Array.isArray(value))
    return JSON.stringify(value) ?? "nothing";
  const arg = value;
  if ("literal" in arg)
    return JSON.stringify(arg["literal"]) ?? "nothing";
  if (typeof arg["expr"] === "string")
    return arg["expr"];
  if (typeof arg["path"] === "string") {
    if (arg["optional"] === true)
      return `${arg["path"]} (if there)`;
    if ("default" in arg)
      return `${arg["path"]} (else ${argumentWords(arg["default"])})`;
    return arg["path"];
  }
  return JSON.stringify(value);
};
var COMPARISONS = {
  eq: "=",
  eqIgnoreCase: "= (any case)",
  in: "in",
  inIgnoreCase: "in (any case)",
  gt: ">",
  lt: "<",
  gte: "≥",
  lte: "≤",
  before: "before",
  after: "after",
  startsWith: "starts with",
  contains: "contains",
  containsExactCase: "contains (exact case)",
  matches: "matches"
};
var valueChoiceOf = (branches) => {
  if (branches.length < 2)
    return null;
  const names = branches.map((branch) => {
    const eq = branch.test?.eq;
    return Array.isArray(eq) && typeof eq[0] === "string" ? eq[0] : null;
  });
  const first = names[0];
  return first !== null && first !== void 0 && names.every((n) => n === first) ? `by ${first}` : null;
};
var conditionWords = (test) => {
  if (test === null || typeof test !== "object" || Array.isArray(test))
    return JSON.stringify(test) ?? "nothing";
  const leaf = test;
  if ("has" in leaf)
    return `has ${argumentWords(leaf["has"])}`;
  if ("filled" in leaf)
    return `${argumentWords(leaf["filled"])} is filled`;
  if (typeof leaf["expr"] === "string")
    return leaf["expr"];
  for (const join2 of ["and", "or"]) {
    const parts = leaf[join2];
    if (Array.isArray(parts))
      return parts.map((part) => {
        const words = conditionWords(part);
        return typeof part === "object" && part !== null && ("and" in part || "or" in part) ? `(${words})` : words;
      }).join(` ${join2} `);
  }
  if ("not" in leaf)
    return `not (${conditionWords(leaf["not"])})`;
  for (const [field, sign] of Object.entries(COMPARISONS)) {
    const pair = leaf[field];
    if (Array.isArray(pair) && pair.length === 2)
      return `${argumentWords(pair[0])} ${sign} ${argumentWords(pair[1])}`;
  }
  return JSON.stringify(test);
};
var namesOf = (out) => out !== null && typeof out === "object" && !Array.isArray(out) ? Object.keys(out) : [];
var kindOf = (step) => {
  if ("function" in step)
    return "action";
  if ("if" in step)
    return "if";
  if ("each" in step)
    return "each";
  if ("repeat" in step)
    return "repeat";
  if ("parallel" in step)
    return "parallel";
  if ("try" in step)
    return "try";
  if ("return" in step)
    return "return";
  if ("fail" in step)
    return "fail";
  return "unknown";
};
var NOT_A_KIND = /* @__PURE__ */ new Set([
  ...["key", "description", "enabled", "accept", "out", "steps", "with", "as"],
  ...["else", "catch", "timeoutMs", "tries", "tryDelayMs", "onTransient"],
  ...["onOversize", "reuseResultsForMinutes", "vendor", "modelId"],
  "modelProviders",
  ...["maxItems", "maxParallel", "maxFailedBranches", "maxFailedShare"]
]);
var isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
var areSteps = (value) => Array.isArray(value) && value.length > 0 && value.every((one) => isObject(one) && typeof one["key"] === "string");
var unknownListsIn = (field, value) => {
  if (field === "steps")
    return areSteps(value) ? [{ label: null, steps: value, out: null }] : [];
  if (areSteps(value))
    return value.some((s) => kindOf(s) !== "unknown" || unknownLists(s).length) ? [{ label: field, steps: value, out: null }] : [];
  const holders = Array.isArray(value) ? value : [value];
  return holders.flatMap((one, i) => isObject(one) && areSteps(one["steps"]) ? [
    {
      label: holders.length === 1 ? field : `${field} ${String(i + 1)}`,
      steps: one["steps"],
      out: one["out"]
    }
  ] : []);
};
var unknownLists = (step) => Object.entries(step).flatMap(([field, value]) => unknownListsIn(field, value));
var unknownKindName = (step) => {
  const rank2 = ([field, value]) => unknownListsIn(field, value).length > 0 ? 0 : value !== null && typeof value === "object" ? 1 : 2;
  return Object.entries(step).filter(([field]) => !NOT_A_KIND.has(field)).sort((a, b) => rank2(a) - rank2(b) || (a[0] < b[0] ? -1 : 1))[0]?.[0] ?? "unknown";
};
var count = (n, one, many) => typeof n === "number" ? `${String(n)} ${n === 1 ? one : many}` : null;
var outlineStep = (step, offBy) => {
  const ownEnabled = !("enabled" in step) || step.enabled !== false;
  const enabled = offBy === null && ownEnabled;
  const inner = offBy ?? (ownEnabled ? null : step.key);
  const kind = kindOf(step);
  const list = (label, steps, out, branch = null) => ({
    label,
    steps: steps.map((child) => outlineStep(child, inner)),
    gives: namesOf(out),
    branch
  });
  const base = {
    key: step.key,
    kind,
    enabled,
    ownEnabled,
    offBy,
    switchable: kind !== "return" && kind !== "fail" && kind !== "unknown",
    functionKey: "function" in step ? step.function : null,
    description: "description" in step && typeof step.description === "string" ? step.description : null
  };
  if ("function" in step)
    return { ...base, summary: null, sentence: null, notes: [], lists: [] };
  if ("if" in step)
    return {
      ...base,
      summary: valueChoiceOf(step.if),
      sentence: valueChoiceOf(step.if) !== null ? `Choose a path ${valueChoiceOf(step.if) ?? ""}` : step.if.length === 1 && step.if[0] !== void 0 ? `If ${conditionWords(step.if[0].test)}` : `Choose one of ${String(step.if.length)} paths`,
      notes: [],
      lists: [
        ...step.if.map((branch, i) => list(`${i === 0 ? "when" : "else when"} ${conditionWords(branch.test)}`, branch.steps, branch.out, i)),
        ...step.else === void 0 ? [] : [list("else", step.else.steps, step.else.out, "else")]
      ]
    };
  if ("each" in step)
    return {
      ...base,
      summary: `${argumentWords(step.each)} as ${step.as}`,
      sentence: `For each ${step.as} in ${argumentWords(step.each)}`,
      notes: [
        count(step.maxParallel, "at a time", "at a time"),
        count(step.maxItems, "item at most", "items at most"),
        count(step.maxFailedBranches, "may fail", "may fail"),
        typeof step.maxFailedShare === "number" ? `${String(Math.round(step.maxFailedShare * 100))}% may fail` : null
      ].filter((note) => note !== null),
      lists: [list(null, step.steps, step.out)]
    };
  if ("repeat" in step)
    return {
      ...base,
      summary: `until ${conditionWords(step.repeat.until)}`,
      sentence: `Repeat until ${conditionWords(step.repeat.until)}`,
      notes: [
        `at most ${String(step.repeat.max)} ${step.repeat.max === 1 ? "pass" : "passes"}`,
        ...Object.keys(step.repeat.vars).length === 0 ? [] : [`carries ${Object.keys(step.repeat.vars).join(", ")}`],
        ...step.repeat.onMax === "stop" ? ["stops at the most"] : [],
        ...step.repeat.onPassFail === "stop" ? ["a failed pass stops it"] : []
      ],
      lists: [list(null, step.steps, step.repeat.vars)]
    };
  if ("parallel" in step)
    return {
      ...base,
      summary: "all at once",
      sentence: "Run all at once",
      notes: [],
      lists: [list(null, step.parallel, step.out)]
    };
  if ("try" in step)
    return {
      ...base,
      summary: null,
      sentence: "Try",
      notes: [],
      lists: [
        list("try", step.try.steps, step.try.out, "try"),
        list("if it fails", step.catch.steps, step.catch.out, "catch")
      ]
    };
  if ("return" in step)
    return {
      ...base,
      summary: Object.keys(step.return).length === 0 ? null : Object.entries(step.return).map(([name, value]) => `${name} = ${argumentWords(value)}`).join(", "),
      sentence: null,
      notes: [],
      lists: []
    };
  if (!("fail" in step))
    return {
      ...base,
      summary: unknownKindName(step),
      sentence: null,
      notes: [],
      lists: unknownLists(step).map((of) => list(of.label, of.steps, of.out))
    };
  return {
    ...base,
    summary: `${step.fail.code}${step.fail.status === void 0 ? "" : ` (${String(step.fail.status)})`}: ${typeof step.fail.message === "string" ? step.fail.message : argumentWords(step.fail.message)}`,
    sentence: null,
    notes: [],
    lists: []
  };
};
var flowOutline = (steps) => steps.map((step) => outlineStep(step, null));
var stepLists = (step) => listsOf(step);
var listsOf = (step) => {
  if ("if" in step)
    return [
      ...step.if.map((branch) => branch.steps),
      ...step.else === void 0 ? [] : [step.else.steps]
    ];
  if ("each" in step || "repeat" in step)
    return [step.steps];
  if ("parallel" in step)
    return [step.parallel];
  if ("try" in step)
    return [step.try.steps, step.catch.steps];
  return kindOf(step) === "unknown" ? unknownLists(step).map((of) => of.steps) : [];
};
var functionSteps = (steps) => {
  const found = [];
  const walk = (list, on) => {
    for (const step of list) {
      const enabled = on && (!("enabled" in step) || step.enabled !== false);
      if ("function" in step)
        found.push({
          step,
          enabled
        });
      for (const inner of stepLists(step))
        walk(inner, enabled);
    }
  };
  walk(steps, true);
  return found;
};
var stepByKey = (steps, key) => {
  for (const step of steps) {
    if (step.key === key)
      return step;
    for (const inner of stepLists(step)) {
      const found = stepByKey(inner, key);
      if (found !== void 0)
        return found;
    }
  }
  return void 0;
};

// ../spec/dist/src/views/row-words.js
var rowOfStep = (step, words = step.summary) => {
  if (step.kind === "unknown")
    return { key: step.key, kind: step.summary ?? step.kind };
  return {
    key: step.key,
    kind: step.kind,
    ...step.functionKey === null ? {} : { function: step.functionKey },
    ...words === null ? {} : { words }
  };
};
var rowWords = (row, functions) => {
  if (row.function !== void 0)
    return Object.hasOwn(functions, row.function) ? functions[row.function].title : row.function;
  if (row.kind === "action")
    return row.words ?? "";
  return [row.kind, row.words].filter(Boolean).join(" · ");
};

// ../spec/dist/src/views/flow-outline-words.js
var rowsOf = (steps) => steps.map((step) => ({
  ...rowOfStep(step),
  ...step.description === null ? {} : { description: step.description },
  ...step.notes.length === 0 ? {} : { notes: step.notes },
  ...step.enabled ? {} : { off: true },
  ...step.lists.length === 0 ? {} : {
    lists: step.lists.map((list) => ({
      ...list.label === null ? {} : { label: list.label },
      steps: rowsOf(list.steps)
    }))
  }
}));
var flowOutlineData = (flow, steps, functions) => ({
  flow: { key: flow.key, label: flow.label },
  steps: rowsOf(flowOutline(steps)),
  functions
});
var linesOf = (rows, functions, depth = 0) => rows.flatMap((r) => [
  {
    step: true,
    text: indented(depth, [
      inline(r.key),
      inline(rowWords(r, functions), 600),
      ...(r.notes ?? []).map((note) => inline(note)),
      ...r.off === true ? ["off"] : [],
      inline(r.description ?? "", 400)
    ].filter((part) => part !== "").join(" | "))
  },
  ...(r.lists ?? []).flatMap((list) => [
    ...list.label === void 0 ? [] : [
      {
        step: false,
        text: indented(depth + 1, `${inline(list.label, 600)}:`)
      }
    ],
    ...linesOf(list.steps, functions, depth + (list.label === void 0 ? 1 : 2))
  ])
]);
var flowOutlineText = (said, of, limit) => {
  const lines = linesOf(of.steps, of.functions);
  const total = lines.filter((line) => line.step).length;
  return fitted([
    inline(said.title ?? "") || inline(of.flow.label) || inline(of.flow.key),
    total === 0 ? "It has no steps." : `${total} ${total === 1 ? "step" : "steps"}, in the order they run.`
  ], lines, limit);
};

// ../spec/dist/src/views/run-address.js
var EACH = /^(.+)\[(\d+)\]$/;
var REPEAT = /^(.+)#(\d+)$/;
var PARALLEL = /^([^.]+)\.(.+)$/;
var parseSegment = (text3) => {
  const each = EACH.exec(text3);
  if (each !== null)
    return { kind: "each", key: each[1], index: Number(each[2]) };
  const repeat = REPEAT.exec(text3);
  if (repeat !== null)
    return { kind: "repeat", key: repeat[1], pass: Number(repeat[2]) };
  const parallel = PARALLEL.exec(text3);
  if (parallel !== null)
    return { kind: "parallel", key: parallel[1], child: parallel[2] };
  return { kind: "call", key: text3 };
};
var addressOf = (branchId) => branchId ?? "";
var parseAddress = (address) => addressOf(address) === "" ? [] : addressOf(address).split("/").map(parseSegment);
var deeper = (frame, segment) => frame === "" ? segment : `${frame}/${segment}`;
var segmentUnder = (frame, address) => {
  if (frame === "")
    return address === "" ? null : address.split("/")[0];
  if (!address.startsWith(`${frame}/`))
    return null;
  return address.slice(frame.length + 1).split("/")[0];
};
var itemSegment = (blockKey, index) => `${blockKey}[${String(index)}]`;
var passSegment = (blockKey, pass) => `${blockKey}#${String(pass)}`;
var childSegment = (blockKey, child) => `${blockKey}.${child}`;

// ../spec/dist/src/views/run-outline.js
var indexRows = (rows) => {
  const at = /* @__PURE__ */ new Map();
  const flowsAt = /* @__PURE__ */ new Map();
  for (const row of rows) {
    if (row.stepKey === null || row.flowId === null)
      continue;
    const address = addressOf(row.branchId);
    const key = `${row.flowId} ${address} ${row.stepKey}`;
    (at.get(key) ?? at.set(key, []).get(key)).push(row);
    (flowsAt.get(address) ?? flowsAt.set(address, /* @__PURE__ */ new Set()).get(address)).add(row.flowId);
  }
  const memo = /* @__PURE__ */ new Map();
  const under = (frame) => {
    const known = memo.get(frame);
    if (known !== void 0)
      return known;
    const found = /* @__PURE__ */ new Map();
    for (const row of rows) {
      const segment = segmentUnder(frame, addressOf(row.branchId));
      if (segment === null)
        continue;
      found.set(segment, (found.get(segment) ?? false) || row.outcome === "failed");
    }
    memo.set(frame, found);
    return found;
  };
  return { at, under, flowsAt };
};
var rowOf = (rows) => rows === void 0 || rows.length === 0 ? null : rows.find((r) => r.outcome === "failed") ?? rows.at(-1);
var stateOfRow = (row) => row.outcome === "failed" ? "failed" : row.outcome === "not-run" ? "not-run" : row.outcome === "no-outcome" ? "open" : "ran";
var itemsOf = (index, frame, step) => {
  if (step.kind !== "each" && step.kind !== "repeat")
    return null;
  const pattern = step.kind === "each" ? new RegExp(`^${escapeRegExp(step.key)}\\[(\\d+)\\]$`) : new RegExp(`^${escapeRegExp(step.key)}#(\\d+)$`);
  const items = [];
  const failed = [];
  for (const [segment, failedThere] of index.under(frame)) {
    const match = pattern.exec(segment);
    if (match === null)
      continue;
    const n = Number(match[1]);
    items.push(n);
    if (failedThere)
      failed.push(n);
  }
  const byNumber = (a, b) => a - b;
  return { items: items.sort(byNumber), failed: failed.sort(byNumber) };
};
var escapeRegExp = (text3) => text3.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var blockId = (flowId, frame, key) => `${flowId} ${frame} ${key}`;
var picksFor = (input, row) => {
  if (row === null)
    return {};
  const picks = {};
  let flowId = input.rootFlowId;
  let frame = "";
  const index = indexRows(input.rows);
  for (const segment of parseAddress(row.branchId)) {
    switch (segment.kind) {
      case "each":
        picks[blockId(flowId, frame, segment.key)] = segment.index;
        frame = deeper(frame, itemSegment(segment.key, segment.index));
        break;
      case "repeat":
        picks[blockId(flowId, frame, segment.key)] = segment.pass;
        frame = deeper(frame, passSegment(segment.key, segment.pass));
        break;
      case "parallel":
        frame = deeper(frame, childSegment(segment.key, segment.child));
        break;
      case "call": {
        frame = deeper(frame, segment.key);
        const there = [...index.flowsAt.get(frame) ?? []];
        flowId = there.find((f) => f !== flowId) ?? there[0] ?? flowId;
        break;
      }
    }
  }
  return picks;
};
var runOutline = (input, picks) => {
  const index = indexRows(input.rows);
  const walk = (flowId, frame, steps, unreached, root) => {
    let ended = false;
    return steps.map((step) => {
      const node = nodeOf(flowId, frame, step, unreached, root);
      const gone = node.state === "not-reached" && !unreached && !ended;
      if (node.state === "failed")
        ended = true;
      return gone && input.logCut ? { ...node, state: "not-in-log" } : node;
    });
  };
  const nodeOf = (flowId, frame, step, unreached, root) => {
    const id = blockId(flowId, frame, step.key);
    const row = rowOf(index.at.get(id));
    const found = itemsOf(index, frame, step);
    const items = found === null || step.kind !== "each" && step.kind !== "repeat" ? null : {
      id,
      kind: step.kind,
      items: found.items,
      failed: found.failed,
      chosen: chooseItem(found, picks[id]),
      total: root && frame === "" ? input.totals?.[step.key] ?? null : null
    };
    const ran = row === null || stateOfRow(row) === "ran" || stateOfRow(row) === "open";
    const innerUnreached = unreached || row !== null && !ran || items !== null && items.chosen === null;
    const innerFrame = items === null || items.chosen === null ? frame : deeper(frame, items.kind === "each" ? itemSegment(step.key, items.chosen) : passSegment(step.key, items.chosen));
    const lists = step.lists.map((list) => ({
      label: list.label,
      nodes: step.kind === "parallel" ? list.steps.flatMap((child) => walk(flowId, deeper(frame, childSegment(step.key, child.key)), [child], innerUnreached, false)) : walk(flowId, innerFrame, list.steps, innerUnreached, root && innerFrame === "")
    }));
    const called2 = calledFrom(flowId, frame, step);
    const silent = step.lists.length > 0 || step.kind === "return" || step.kind === "fail";
    const state = row !== null ? stateOfRow(row) : unreached ? "not-reached" : silent ? "none" : "not-reached";
    const failedInside2 = state === "failed" || lists.some((l) => l.nodes.some((n) => n.failedInside)) || (called2?.nodes.some((n) => n.failedInside) ?? false);
    return {
      id,
      flowId,
      address: frame,
      step,
      state,
      row,
      failedInside: failedInside2,
      items,
      lists,
      called: called2
    };
  };
  const calledFrom = (flowId, frame, step) => {
    if (step.lists.length > 0)
      return null;
    const address = deeper(frame, step.key);
    const there = [...index.flowsAt.get(address) ?? []].filter((f) => f !== flowId);
    const calledId = there[0];
    if (calledId === void 0)
      return null;
    const flow = input.flows[calledId] ?? null;
    return {
      flowId: calledId,
      flow,
      address,
      nodes: flow === null ? [] : walk(calledId, address, flowOutline(flow.steps), false, false)
    };
  };
  const rootFlow = input.flows[input.rootFlowId];
  return rootFlow === void 0 ? [] : walk(input.rootFlowId, "", flowOutline(rootFlow.steps), false, true);
};
var chooseItem = (found, picked) => picked !== void 0 && found.items.includes(picked) ? picked : found.failed[0] ?? found.items[0] ?? null;

// ../spec/dist/src/views/step-words.js
var NOT_RUN_WORDS = {
  "branch-not-taken": "its branch was not taken",
  disabled: "turned off",
  "flow-returned": "the flow returned first",
  "block-failed": "a step before it failed",
  caught: "a catch took over",
  "applied-earlier": "applied on an earlier try",
  "run-cancelled": "the run was stopped",
  "run-rests": "the run stopped to wait",
  "before-wait": "done before the wait"
};

// ../spec/dist/src/views/run-data.js
var outlineKeyOf = (node) => node.row === null ? `node:${node.id}` : node.row.id;
var reasonOf = ({ state, row }) => {
  if (row === null)
    return null;
  if (state === "failed")
    return row.reason;
  return state === "not-run" && row.notRun !== null ? NOT_RUN_WORDS[row.notRun] : null;
};
var runDataOf = (nodes, run, tookWords) => {
  const viewNode = (node) => {
    const reason = reasonOf(node);
    const took2 = node.state === "ran" || node.state === "failed" ? tookWords(node.row?.durationMs ?? null) : null;
    return {
      id: outlineKeyOf(node),
      ...rowOfStep(node.step),
      state: node.state,
      ...reason === null ? {} : { reason },
      ...took2 === null ? {} : { took: took2 },
      ...node.items === null ? {} : { items: node.items },
      ...node.lists.length === 0 ? {} : {
        lists: node.lists.map((list) => ({
          ...list.label === null ? {} : { label: list.label },
          nodes: list.nodes.map(viewNode)
        }))
      },
      ...node.called === null ? {} : {
        called: {
          id: node.id,
          ...node.called.flow === null ? {} : { label: node.called.flow.label },
          nodes: node.called.nodes.map(viewNode)
        }
      }
    };
  };
  return { ...run, nodes: nodes.map(viewNode) };
};

// ../spec/dist/src/views/run-words.js
var RUN_WORDS = {
  running: { label: "Still running", did: "is still running" },
  ok: { label: "Finished", did: "finished" },
  failed: { label: "Failed", did: "failed" },
  cancelled: { label: "Stopped", did: "was stopped" },
  unclosed: { label: "No end recorded", did: "has no recorded end" }
};
var stateWords = ({ state, reason }) => {
  switch (state) {
    case "failed":
      return reason ?? "Failed";
    case "not-run":
      return reason === void 0 ? "Not run" : `Not run — ${reason}`;
    case "not-reached":
      return "Not reached";
    case "not-in-log":
      return "Not in the log";
    case "open":
      return "No outcome recorded";
    case "ran":
    case "none":
      return null;
  }
};
var counted = (n) => String(n).replace(/\B(?=(?:\d{3})+$)/g, ",");
var itemWord = (kind, n) => kind === "each" ? `Item ${counted(n + 1)}` : `Pass ${counted(n)}`;
var itemsRan = ({ items, total }) => Math.max(total ?? 0, items.length);
var itemsWords = (of) => [
  of.chosen === null ? `No ${of.kind === "each" ? "item" : "pass"} shown` : `${itemWord(of.kind, of.chosen)} of ${counted(itemsRan(of))}`,
  ...of.failed.length === 0 ? [] : [`${counted(of.failed.length)} failed`]
].join(", ");
var everyNode = (nodes) => nodes.flatMap((n) => [
  n,
  ...(n.lists ?? []).flatMap((list) => everyNode(list.nodes)),
  ...everyNode(n.called?.nodes ?? [])
]);

// ../spec/dist/src/views/run-text.js
var linesOf2 = (nodes, functions, depth = 0) => nodes.flatMap((n) => [
  {
    step: true,
    text: indented(depth, [
      inline(n.key),
      inline(rowWords(n, functions), 600),
      n.state === "ran" ? "ran" : inline(stateWords(n) ?? "", 600),
      inline(n.took ?? ""),
      n.items === void 0 ? "" : itemsWords(n.items)
    ].filter((part) => part !== "").join(" | "))
  },
  ...(n.lists ?? []).flatMap((list) => [
    ...list.label === void 0 ? [] : [
      {
        step: false,
        text: indented(depth + 1, `${inline(list.label, 600)}:`)
      }
    ],
    ...linesOf2(list.nodes, functions, depth + (list.label === void 0 ? 1 : 2))
  ]),
  ...n.called === void 0 ? [] : [
    {
      step: false,
      text: indented(depth + 1, `called ${inline(n.called.label ?? "a flow this run kept no copy of")}:`)
    },
    ...linesOf2(n.called.nodes, functions, depth + 2)
  ]
]);
var named2 = (nodes, most) => {
  const more = nodes.length - most;
  return [
    ...nodes.slice(0, most).map((n) => inline(n.key, 60)),
    ...more > 0 ? [`${more} more`] : []
  ].join(", ");
};
var runText = (said, of, limit) => {
  const every = everyNode(of.nodes);
  const failed = every.filter((n) => n.state === "failed");
  const unreached = every.filter((n) => n.state === "not-reached");
  const title = inline(said.title ?? "");
  return fitted([
    ...title === "" ? [] : [title],
    `The run ${RUN_WORDS[of.outcome].did}.`,
    ...failed.slice(0, 5).map((n) => `${inline(n.key, 60)} failed${n.reason === void 0 ? "" : `: ${inline(n.reason, 600)}`}`),
    ...failed.length > 5 ? [`${failed.length - 5} more failed: ${named2(failed.slice(5), 10)}.`] : [],
    ...unreached.length === 0 ? [] : [`Not reached: ${named2(unreached, 20)}.`],
    ...of.cut ? ["The run's log was cut: some steps are not in it."] : []
  ], linesOf2(of.nodes, of.functions), limit);
};

// ../spec/dist/src/views/overview-words.js
var number = (n) => n.toLocaleString("en-US");
var count2 = (n, one) => `${number(n)} ${one}${n === 1 ? "" : "s"}`;
var SIDE = {
  yours: "",
  service: ", a service's side",
  kipory: ", Kipory's side",
  caller: ", the caller's side"
};
var yours = (part) => part.failures?.some((f) => f.side === "yours") === true;
var needsYou = (part) => part.state === "paused" || part.state === "failed" && yours(part);
var partWord = (part) => {
  switch (part.state) {
    case "failed": {
      const said = (part.failures ?? []).find((f) => f.side === "yours" || !yours(part));
      return {
        text: said === void 0 ? "Failed" : `${number(said.runs)} failed${SIDE[said.side]}`,
        tone: said === void 0 || said.side === "yours" ? "bad" : "warn"
      };
    }
    case "paused":
      return { text: "Paused", tone: "warn" };
    case "off":
      return { text: "Off", tone: "neutral" };
    case "passed":
      return { text: "Passed", tone: "good" };
    case "ran":
      return { text: "Ran", tone: "neutral" };
    case "no-runs":
      return { text: "No runs", tone: "neutral" };
    case "not-read":
      return null;
  }
};
var partReason = (part) => {
  if (part.state !== "failed")
    return part.note ?? null;
  const [first] = [...part.failures ?? []].sort((a, b) => Number(b.side === "yours") - Number(a.side === "yours"));
  if (first === void 0)
    return null;
  const { reason, when } = first;
  if (when === void 0)
    return reason ?? null;
  const last = `Last failed ${when}`;
  return reason === void 0 ? last : `${last}: ${reason}`;
};
var together = (parts) => ["yours", "service", "kipory", "caller"].flatMap((side) => {
  const runs = parts.flatMap((p) => p.failures ?? []).filter((f) => f.side === side).reduce((n, f) => n + f.runs, 0);
  return runs === 0 ? [] : [{ side, runs }];
});
var WORST = [
  "failed",
  "paused",
  "not-read",
  "ran",
  "passed",
  "off",
  "no-runs"
];
var partsWord = (parts) => {
  const state = WORST.find((s) => parts.some((p) => p.state === s));
  if (state === void 0)
    return null;
  const one = parts.find((p) => p.state === state);
  const idle = parts.some((p) => p.state === "no-runs");
  if (state === "passed" && idle) {
    const flows = parts.filter((p) => p.kind === "flow");
    const passed = flows.filter((p) => p.state === "passed").length;
    return {
      text: `${number(passed)} of ${number(flows.length)} passed`,
      tone: "good"
    };
  }
  return partWord(state === "failed" ? { ...one, failures: together(parts) } : one);
};
var PARTS_SHOWN = 3;
var PROBLEMS_SHOWN = 5;
var LOUD = /* @__PURE__ */ new Set(["failed", "paused", "off"]);
var rank = (part) => needsYou(part) ? 0 : LOUD.has(part.state) ? 1 : 2;
var cardOf = (of) => {
  const parts = [...of.parts].sort((a, b) => rank(a) - rank(b));
  const loud = parts.filter((p) => LOUD.has(p.state)).length;
  const room = Math.max(PARTS_SHOWN, Math.min(loud, PROBLEMS_SHOWN));
  const at = parts.length === room + 1 ? parts.length : room;
  return {
    key: of.key,
    name: of.name,
    line: of.line,
    shown: parts.slice(0, at),
    more: parts.slice(at),
    tables: of.tables,
    failed: parts.some((p) => p.state === "failed" && yours(p)),
    paused: parts.filter((p) => p.state === "paused" && p.href !== void 0),
    word: partsWord(of.parts)
  };
};
var runsWords = ({ runs, days }) => {
  if (runs === null)
    return "How its runs went could not be read.";
  const last = `in the last ${days} days`;
  if (runs.total === null)
    return `${count2(runs.failed, "run")} failed ${last}.`;
  if (runs.total === 0)
    return `No runs ${last}.`;
  return `${count2(runs.total, "run")} ${last}, ${runs.failed === 0 ? "none failed" : `${number(runs.failed)} failed`}.`;
};
var overviewOf = (data) => {
  const { features, loose } = data;
  const every = [...features, loose];
  const parts = every.flatMap((f) => f.parts);
  const starters = ["schedule", "trigger"].flatMap((kind2) => {
    const n = parts.filter((p) => p.kind === kind2).length;
    return n === 0 ? [] : [count2(n, kind2)];
  });
  const flows = parts.filter((p) => p.kind === "flow").length;
  const tables = every.reduce((n, f) => n + f.tables.length, 0);
  const holds2 = [
    count2(flows, "flow"),
    ...starters,
    count2(tables, "table"),
    ...features.length === 0 ? [] : [count2(features.length, "feature")]
  ].join(", ");
  const outside = loose.parts.length + loose.tables.length > 0;
  const cards = [
    ...features,
    ...outside ? [{ key: "", name: "In no feature", ...loose }] : []
  ].map(cardOf);
  const needs = cards.filter((c) => c.failed || c.shown.some(needsYou));
  const calm = cards.filter((c) => !needs.includes(c));
  const kind = features.length > 0 ? "features" : outside ? "loose" : "empty";
  const waiting = needs.filter((c) => c.key !== "").length;
  const alone = loose.parts.filter(needsYou).length;
  const verb = (n) => n === 1 ? "needs" : "need";
  const headline = needs.length === 0 ? (
    // Unread runs may hide a failure: then nothing is promised.
    data.runs === null ? "Whether something needs you is not known." : "Nothing needs you."
  ) : waiting > 0 ? `${waiting} of ${count2(features.length, "feature")} ${verb(waiting)} you${alone > 0 ? `, and ${alone} in no feature` : ""}.` : `${alone} of ${count2(loose.parts.length, "part")} ${kind === "features" ? "in no feature " : ""}${verb(alone)} you.`;
  return { holds: holds2, headline, runs: runsWords(data), kind, needs, calm };
};
var tableWords = (tables, most = 6) => {
  const names = tables.slice(0, most).map((t) => cut(t.name, 60));
  const more = tables.length - names.length;
  return more > 0 ? `${names.join(", ")} and ${more} more` : names.join(", ");
};
var moreWords = (parts) => ["flow", "schedule", "trigger"].map((kind) => [parts.filter((p) => p.kind === kind).length, kind]).filter(([n]) => n > 0).map(([n, kind]) => `${n} more ${kind}${n === 1 ? "" : "s"}`).join(", ");
var partLine = (part) => {
  const run = part.failures?.find((f) => f.run !== void 0)?.run;
  return [
    `${part.kind} ${inline(part.key, 80)} (${inline(part.name, 80)})`,
    partWord(part)?.text ?? "",
    inline(partReason(part) ?? "", 300),
    run === void 0 ? "" : `run ${inline(run, 80)}`
  ].filter((said) => said !== "").join(" | ");
};
var overviewText = (data, limit) => {
  const said = overviewOf(data);
  const lines = [];
  const add = (text3, step = false) => lines.push({ text: text3, step });
  for (const card of said.needs) {
    if (lines.length > 0)
      add("");
    add(`${inline(card.name, 80)}:`);
    for (const part of card.shown)
      add(`  ${partLine(part)}`, true);
    const word = partsWord(card.more);
    if (card.more.length > 0)
      add(`  ${moreWords(card.more)}${word === null ? "" : ` | ${word.text}`}`);
    if (card.tables.length > 0)
      add(`  tables: ${inline(tableWords(card.tables), 500)}`);
  }
  if (said.calm.length > 0 && said.kind !== "empty") {
    if (lines.length > 0)
      add("");
    add("Nothing to do:");
    for (const card of said.calm) {
      const word = card.word === null ? "" : ` | ${card.word.text}`;
      add(`  ${inline(card.name, 80)}${word}`, true);
    }
  }
  return fitted([
    inline(data.name),
    said.kind === "empty" ? "Nothing is built here yet." : `${said.headline} ${said.runs}`,
    ...said.kind === "empty" ? [] : [`It holds ${said.holds}.`],
    ...said.kind === "loose" ? ["None of it is in a feature, a part of the product, yet."] : [],
    ...data.href === void 0 ? [] : [`In Kipory: ${data.href}`]
  ], lines, limit, ["line is", "lines are"]);
};

// src/say.ts
var took = (ms) => {
  if (ms === null || !Number.isFinite(ms) || ms < 0) return null;
  if (Math.round(ms) < 1e3) return `${Math.round(ms)}ms`;
  const tenths = (ms / 1e3).toFixed(1);
  if (Number(tenths) < 60) return `${tenths}s`;
  const seconds = Math.round(ms / 1e3);
  const minutes = Math.floor(seconds / 60);
  const two = (n) => String(n).padStart(2, "0");
  return minutes < 60 ? `${minutes}m ${two(seconds % 60)}s` : `${Math.floor(minutes / 60)}h ${two(minutes % 60)}m`;
};
var moment = (at, now) => {
  const then = new Date(at);
  if (Number.isNaN(then.getTime())) return "At an unknown time";
  const day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const today = new Date(now);
  const days = Math.round((day(today) - day(then)) / 864e5);
  const clock = `${String(then.getHours()).padStart(2, "0")}:${String(then.getMinutes()).padStart(2, "0")}`;
  const date = then.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    ...then.getFullYear() === today.getFullYear() ? {} : { year: "numeric" }
  });
  return `${days === 0 ? "Today" : days === 1 ? "Yesterday" : date}, ${clock}`;
};
var count3 = (n, one, many = `${one}s`) => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;
var lower = (words) => /^(Today|Yesterday)\b/.test(words) ? words[0].toLowerCase() + words.slice(1) : words;
var LONGEST = 2e3;
var valueWords = (value) => {
  const text3 = typeof value === "string" ? value : JSON.stringify(value, null, 1) ?? "";
  const flat = typeof value === "string" || text3.length > 120 ? text3 : JSON.stringify(value);
  if (flat === "") return "Empty text";
  return flat.length > LONGEST ? `${flat.slice(0, LONGEST)}…` : flat;
};

// src/run-values.ts
var PATH = /^[A-Za-z_$][\w$]*(\.[\w$]+)*$/;
var NOTHING = /* @__PURE__ */ Symbol("nothing");
var sees = (frame, address) => (frame ?? "") === "" || address === frame || (address ?? "").startsWith(`${frame}/`);
var pairsOf = (values) => Object.entries(values ?? {}).map(([name, value]) => ({
  name,
  words: valueWords(value)
}));
var pathOf = (arg) => {
  if (typeof arg === "string") return PATH.test(arg) ? arg : null;
  const path = typeof arg === "object" && arg !== null && "path" in arg ? arg.path : null;
  return typeof path === "string" && PATH.test(path) ? path : null;
};
var inside = (value, names) => names.reduce(
  (v, name) => typeof v === "object" && v !== null && Object.hasOwn(v, name) ? v[name] : NOTHING,
  value
);
var stepValues = (trace, failed, flows, rootFlowId) => {
  const writes = trace?.stepOutputs?.writes ?? [];
  const scopes = trace?.stepOutputs?.scopes ?? [];
  const wrote = (write) => write.kind === "superseded" ? write.value : write.kind === "current" && Object.hasOwn(trace?.slotOutputs ?? {}, write.slot) ? trace.slotOutputs[write.slot] : NOTHING;
  const named3 = (name, row) => {
    const bound = scopes.filter(
      (s) => s.flowId === row.flowId && sees(s.branchId, row.branchId) && Object.hasOwn(s.values, name)
    );
    if (bound.length > 0)
      return bound.length === 1 ? bound[0].values[name] : NOTHING;
    const given = writes.filter(
      (w) => w.flowId === row.flowId && w.stepKey === name && sees(w.branchId, row.branchId)
    );
    if (given.length > 0)
      return given.length === 1 ? wrote(given[0]) : NOTHING;
    const inputs = trace?.inputs ?? {};
    return row.flowId === rootFlowId && Object.hasOwn(inputs, name) ? inputs[name] : NOTHING;
  };
  const argument = (name, arg, row) => {
    const path = pathOf(arg);
    const from = argumentWords(arg);
    if (path === null)
      return {
        name,
        words: typeof arg === "object" && arg !== null && "expr" in arg ? `Worked out from ${from}` : from
      };
    const [root, ...rest] = path.split(".");
    const value = inside(named3(root, row), rest);
    return {
      name,
      words: value === NOTHING ? `From ${from}` : valueWords(value)
    };
  };
  const givenTo = (step, row) => step === void 0 || !("function" in step) ? [] : Object.entries(step.with ?? {}).map(
    ([name, arg]) => argument(name, arg, row)
  );
  return (row) => {
    if (row.stepKey === null || row.flowId === null) return null;
    const received = failed.find(
      (f) => f.stepKey === row.stepKey && (f.branchId ?? "") === (row.branchId ?? "")
    );
    const step = stepByKey(flows[row.flowId]?.steps ?? [], row.stepKey);
    const given = received !== void 0 ? pairsOf(received.values) : trace === null ? [] : givenTo(step, row);
    const gave = writes.filter(
      (w) => w.flowId === row.flowId && w.stepKey === row.stepKey && (w.branchId ?? "") === (row.branchId ?? "")
    ).map((w) => ({ name: w.slot, value: wrote(w) })).filter((w) => w.value !== NOTHING).map((w) => ({ name: w.name, words: valueWords(w.value) }));
    return given.length + gave.length === 0 ? null : { given, gave };
  };
};

// src/open-run.ts
var outcomeOf = ({ lifecycle, closing }) => {
  if (lifecycle === "in-flight") return "running";
  if (closing === null) return "unclosed";
  const aborted = closing.kind === "run-aborted";
  if (closing.failure?.class === "cancelled" || aborted && closing.failure === null)
    return "cancelled";
  return aborted || closing.verdict === "failed" ? "failed" : "ok";
};
var STARTERS = {
  schedule: ["Schedule", "a schedule"],
  trigger: ["Trigger", "a trigger"],
  endpoint: ["Endpoint", "an endpoint"],
  public: ["Public call", "a public call"],
  record: ["Record", "a record"],
  request: ["Request", "a request"],
  tool: ["Tool", "a tool"],
  agent: ["Agent", "an agent"],
  job: ["Agent's job", "an agent's job"],
  preview: ["Test run", "a try in the editor"],
  eval: ["Evaluation", "an evaluation"],
  answer: ["Later answer", "an answer that came later"],
  wait: ["After a wait", "the end of a wait"],
  vocabulary: ["Vocabulary", "a vocabulary"]
};
var starterOf = ({ source }) => {
  if (source === null) return null;
  const named3 = source.targetId;
  if (named3 !== null && ["endpoint", "request", "public"].includes(source.kind))
    return ["Endpoint", `the endpoint ${named3}`];
  if (named3 !== null && source.kind === "tool")
    return ["Tool", `the tool ${named3}`];
  return STARTERS[source.kind] ?? null;
};
var runLine = (run, now) => ({
  id: run.runId,
  when: moment(run.startedAt, now),
  outcome: outcomeOf(run),
  by: starterOf(run)?.[0] ?? "Unknown start",
  took: took(run.closing?.durationMs ?? null) ?? void 0
});
var OUTCOMES = {
  running: "no-outcome",
  applied: "applied",
  "not-run": "not-run",
  failed: "failed"
};
var isNotRun = (word) => Object.hasOwn(NOT_RUN_WORDS, word);
var rowsOf2 = (step) => {
  const { detail } = step;
  const outcome = OUTCOMES[step.state];
  if (step.state === "warned") return [];
  const notRun = detail?.notRun ?? "";
  const row = {
    id: step.branchId === null ? step.id : `${step.id}:${step.branchId}`,
    stepKey: step.stepKey,
    flowId: step.flowId,
    branchId: step.branchId,
    outcome: outcome === "applied" && detail?.answeredNothing === true ? "gave-nothing" : outcome ?? "other",
    reason: step.state !== "failed" ? null : detail?.message ?? (detail?.messageRepeated === true ? "It failed as it did before in this run." : detail?.phase ?? null),
    notRun: isNotRun(notRun) ? notRun : null,
    durationMs: step.durationMs
  };
  const all = detail?.notRunIn ?? [];
  return all.length === 0 ? [row] : all.map((branchId) => ({
    ...row,
    id: `${step.id}:${branchId}`,
    branchId
  }));
};
var itemOf = (steps, row) => {
  const at = parseAddress(row.branchId).findLast(
    (s) => s.kind === "each" || s.kind === "repeat"
  );
  if (at === void 0 || at.kind !== "each" && at.kind !== "repeat")
    return "";
  const block = everyNode(steps.nodes).find((n) => n.key === at.key)?.items;
  const all = Math.max(block?.total ?? 0, block?.items.length ?? 0);
  return at.kind === "each" ? `, for item ${at.index + 1}${all === 0 ? "" : ` of ${all}`}` : `, in pass ${at.pass}`;
};
var drawn = ({ input, functions }, outcome, picks) => runDataOf(
  runOutline(input, picks),
  { outcome, functions, cut: input.logCut },
  took
);
var failedRow = (run, rows) => {
  const failed = rows.filter((r) => r.outcome === "failed");
  return failed.find((r) => r.stepKey === run.closing?.failure?.stepKey) ?? failed[0] ?? null;
};
var firstPicks = (picture, selected) => picksFor(
  picture.input,
  picture.input.rows.find((r) => r.id === selected) ?? null
);
var openedRun = ({
  run,
  log,
  snapshots,
  trace,
  failedInputs,
  functions,
  now,
  ...of
}) => {
  const last = log?.attempts.at(-1)?.attempt ?? 1;
  const rows = (log?.timeline ?? []).filter((step) => step.attempt === last).flatMap(rowsOf2);
  const flows = Object.fromEntries(
    (snapshots?.snapshots ?? []).map(({ flowId, label, key, steps: steps2 }) => [
      flowId,
      { label, key, steps: steps2 }
    ])
  );
  const rootFlowId = run.flowId ?? "";
  const input = {
    rootFlowId,
    flows,
    rows,
    logCut: log === null || log.truncated || log.olderStepsUnavailable || log.nextCursor !== null
  };
  const outcome = outcomeOf(run);
  const failed = outcome === "failed" ? failedRow(run, rows) : null;
  const picture = { input, functions };
  const steps = drawn(
    picture,
    outcome,
    firstPicks(picture, failed?.id ?? null)
  );
  const values = stepValues(trace, failedInputs, flows, rootFlowId);
  const starter = starterOf(run)?.[1];
  const lasted = took(run.closing?.durationMs ?? null);
  return {
    data: {
      ...of,
      id: run.runId,
      flow: run.flow === null ? null : { key: run.flow.key, name: run.flow.label || run.flow.key },
      when: moment(run.startedAt, now),
      line: [
        starter === void 0 ? "Started" : `Started by ${starter}`,
        ...lasted === null ? [] : [`took ${lasted}`],
        ...last > 1 ? [`tried ${count3(last, "time")}`] : []
      ].join(", "),
      ...outcome !== "failed" ? {} : {
        failed: failed === null ? "This run failed" : `Failed at the step ${failed.stepKey}${itemOf(steps, failed)}`,
        reason: failed?.reason ?? run.closing?.reason ?? void 0
      },
      selected: failed?.id ?? null,
      steps
    },
    picture: {
      ...picture,
      values: Object.fromEntries(
        // The failed first: a long run's values are cut, never its failure's.
        [...rows].sort(
          (a, b) => Number(b.outcome === "failed") - Number(a.outcome === "failed")
        ).slice(0, 400).flatMap((row) => {
          const of2 = values(row);
          return of2 === null ? [] : [[row.id, of2]];
        })
      ),
      received: pairsOf(trace?.inputs),
      unrecorded: trace === null
    }
  };
};
var runTitle = (run) => `Run of ${lower(run.when)}`;

// src/open-table.ts
var DOES = [
  ["works on each new record", ["processes"]],
  ["adds", ["creates", "appends", "writes"]],
  ["changes", ["updates", "links", "unlinks", "tags", "strips", "groups"]],
  ["deletes", ["deletes"]],
  [
    "reads",
    ["reads", "searches", "counts", "aggregates", "filters", "picks", "uses"]
  ]
];
var usedBy = (table, connections, flows) => {
  const to = connections.relations.filter(
    (r) => r.to === `table:${table.id}` && r.through === null && !r.switchedOff
  );
  return flows.flatMap(({ id, key, name }) => {
    const verbs = new Set(
      to.filter((r) => r.from === `flow:${id}`).map((r) => r.verb)
    );
    const does = DOES.filter(([, of]) => of.some((verb) => verbs.has(verb)));
    return does.length === 0 ? [] : [{ key, name, does: does.map(([words]) => words).join(", ") }];
  });
};
var rulesOf = (table, flows) => {
  const flow = flows.find((f) => f.id === table.flowId);
  return [
    ...table.naturalKey === null ? [] : [{ name: table.naturalKey, words: "No two records share one" }],
    {
      name: "Who",
      words: table.owner === "user" ? "Each person sees only their own records" : "The project's own records, one list for all"
    },
    ...table.onSameData === null ? [] : [
      {
        name: "Same data again",
        words: table.onSameData === "keep-every" ? "Each save is a new record" : "The record that is there stays, and none is added"
      }
    ],
    ...table.flowId === null ? [] : [
      {
        name: "New records",
        words: `The flow ${flow?.name ?? "of another project"} works on each`
      }
    ]
  ];
};
var openedTable = ({
  table,
  connections,
  flows,
  types,
  ...of
}) => {
  const filters = new Set(
    (table.uses?.filter ?? []).map(
      (ref) => typeof ref === "string" ? ref : ref.field
    )
  );
  const own = asSchema(table.definition);
  const made = asSchema(table.outputDefinition);
  const needed = new Set([own["required"]].flat());
  const label = connections?.elements.find(
    (e) => e.ref === `table:${table.id}`
  )?.label;
  return {
    ...of,
    key: table.key,
    name: label || table.key,
    about: table.description ?? void 0,
    records: table.recordCount,
    fields: table.contentFields.map(({ name, source }) => {
      const submitted = source === "submission";
      const schema = asSchema((submitted ? own : made)["properties"])[name];
      const maker = source === "computed" ? "Worked out by Kipory" : source === "processed" ? "Filled in by its flow" : void 0;
      return {
        name,
        // A field nobody described is said by who fills it in.
        ...schema === void 0 && maker !== void 0 ? { holds: maker, about: void 0 } : {
          holds: holds(schema, types),
          about: aboutField(schema) ?? maker
        },
        required: submitted ? needed.has(name) : null,
        filters: filters.has(name)
      };
    }),
    usedBy: connections === null ? null : usedBy(table, connections, flows),
    rules: rulesOf(table, flows)
  };
};

// src/overview-data.ts
var MINUTE = 6e4;
var UNITS = [
  [1440 * MINUTE, "day"],
  [60 * MINUTE, "hour"],
  [MINUTE, "minute"]
];
var ago = (at, now) => {
  const past = now - Date.parse(at);
  if (Number.isNaN(past)) return void 0;
  const unit = UNITS.find(([size]) => past >= size);
  if (unit === void 0) return "just now";
  const n = Math.floor(past / unit[0]);
  return `${n} ${unit[1]}${n === 1 ? "" : "s"} ago`;
};
var pageOf = (raw) => {
  if (typeof raw !== "string" || !URL.canParse(raw)) return void 0;
  const { protocol, hostname, href } = new URL(raw);
  const here = hostname === "localhost" || hostname.endsWith(".localhost");
  return protocol === "https:" || protocol === "http:" && here ? href.replace(/\/+$/, "") : void 0;
};
var SIDES = {
  customer: "yours",
  vendor: "service",
  platform: "kipory",
  caller: "caller"
};
var ORDER = ["yours", "service", "kipory", "caller"];
var real = (cause) => cause.runs - cause.testRuns;
var failuresOf = (causes, now) => ORDER.flatMap((side) => {
  const of = causes.filter((c) => (SIDES[c.owner ?? ""] ?? "yours") === side);
  const runs = of.reduce((n, c) => n + real(c), 0);
  if (runs === 0) return [];
  const [last] = [...of].sort(
    (a, b) => Date.parse(b.lastAt) - Date.parse(a.lastAt)
  );
  return [
    {
      runs,
      side,
      reason: last?.message ?? void 0,
      when: last === void 0 ? void 0 : ago(last.lastAt, now),
      run: last?.lastRunId
    }
  ];
});
var flowStand = (key, runs, now) => {
  const causes = (runs?.causes ?? []).filter(
    (c) => c.flowKey === key && real(c) > 0
  );
  const failures = failuresOf(causes, now);
  if (failures.length > 0) return { state: "failed", failures };
  if (runs === null || runs.causes === null || !runs.flows)
    return { state: "not-read" };
  const row = runs.flows.find((f) => f.flowKey === key);
  if (row === void 0 || row.runs - row.testRuns <= 0)
    return { state: "no-runs" };
  return { state: row.failedCalledRuns > 0 ? "ran" : "passed" };
};
var PAUSED = {
  failing: "Its runs kept failing",
  "mostly-failing": "Most of its runs failed"
};
var starterStand = (starter) => {
  if (starter.pauseReason === "service-switched-off")
    return { state: "off", note: "A service it uses is switched off" };
  if (starter.pausedAt !== null)
    return { state: "paused", note: PAUSED[starter.pauseReason ?? ""] };
  return starter.enabled ? null : { state: "off" };
};
var runsOf = (runs) => {
  if (runs === null || runs.causes === null) return null;
  const total = runs.flows?.reduce(
    (n, f) => n + (f.runs - f.calledRuns) - (f.testRuns - f.calledTestRuns),
    0
  ) ?? null;
  return { total, failed: runs.causes.reduce((n, c) => n + real(c), 0) };
};
var overviewData = (answers) => {
  const { project, picture, runs, days, now } = answers;
  const href = pageOf(project.kiporyUrl);
  const at = (page, key) => href === void 0 ? {} : { href: `${href}/${page}/${encodeURIComponent(key)}` };
  const partOf = (e) => {
    const named3 = { key: e.key, name: e.label === "" ? e.key : e.label };
    if (e.kind === "flow")
      return [
        {
          ...named3,
          kind: "flow",
          ...flowStand(e.key, runs, now),
          ...at("flows", e.key)
        }
      ];
    if (e.kind !== "schedule" && e.kind !== "trigger") return [];
    const list = e.kind === "schedule" ? answers.schedules : answers.triggers;
    const starter = list.find((s) => s.key === e.key);
    const stand = starter === void 0 ? null : starterStand(starter);
    return stand === null ? [] : [{ ...named3, kind: e.kind, ...stand, ...at(`${e.kind}s`, e.key) }];
  };
  const tableOf = (e) => e.kind !== "table" ? [] : [
    {
      key: e.key,
      name: e.label === "" ? e.key : e.label,
      records: answers.tables.find((t) => t.key === e.key)?.recordCount
    }
  ];
  const known = new Set(picture.features.map((f) => f.key));
  const holds2 = (feature) => {
    const own = picture.elements.filter((e) => {
      const home = e.home.feature;
      return (home !== null && known.has(home) ? home : null) === feature;
    });
    return { parts: own.flatMap(partOf), tables: own.flatMap(tableOf) };
  };
  return {
    name: project.name,
    href,
    days,
    runs: runsOf(runs),
    features: picture.features.map((f) => ({
      key: f.key,
      name: f.name,
      line: f.line || f.summary || void 0,
      ...holds2(f.key)
    })),
    loose: holds2(null)
  };
};

// src/open.ts
var titlesOf = async (get, steps) => {
  const keys = new Set(
    steps.flatMap((of) => functionSteps(of).map(({ step }) => step.function))
  );
  const found = await Promise.all(
    [...keys].slice(0, 40).map(async (key) => {
      const one = await may(
        get,
        `/v1/functions/${encodeURIComponent(key)}`
      );
      return typeof one?.title === "string" ? [[key, { title: one.title }]] : [];
    })
  );
  return Object.fromEntries(found.flat());
};
var valuesOf = (values, always, types) => Object.entries(values).map(([name, value]) => {
  const what = value.record === void 0 ? holds(value.type, types) : `Link to ${value.record.table}`;
  const about = value.description ?? value.title ?? aboutField(asSchema(value.type)) ?? void 0;
  return {
    name,
    words: [
      value.optional === true || always === "" ? what : `${what}, ${always}`,
      ...about === void 0 ? [] : [about]
    ].join(". ")
  };
});
var flowsOf = async (get, id) => (await must(get, `/v1/flows?project=${id}`)).flows;
var linkTo = (project, page, key) => {
  const href = pageOf(project.kiporyUrl);
  return {
    project: project.name,
    href: href === void 0 ? void 0 : `${href}/${page}/${encodeURIComponent(key)}`
  };
};
var readFlow = async (get, { project, now }, key) => {
  const id = encodeURIComponent(project.id);
  const row = (await flowsOf(get, id)).find((f) => f.key === key);
  if (row === void 0) throw new Gone();
  const [flow, runs, last] = await Promise.all([
    must(
      get,
      `/v1/flows/${encodeURIComponent(row.id)}`
    ),
    readRuns(get, id),
    may(
      get,
      `/v1/runs?project=${id}&flowKey=${encodeURIComponent(key)}&window=${DAYS}d&limit=20`
    )
  ]);
  const name = flow.label || flow.key;
  const ran = runs?.flows?.find((f) => f.flowKey === key);
  const [functions, types] = await Promise.all([
    titlesOf(get, [flow.steps]),
    readTypes(get, id, [flow.inputs, flow.outputs])
  ]);
  return {
    ...linkTo(project, "flows", key),
    key,
    name,
    about: flow.description ?? void 0,
    // As the overview counts: real use, a called flow's runs included.
    runs: runs?.flows ? ran === void 0 ? 0 : ran.runs - ran.testRuns : null,
    days: DAYS,
    failures: flowStand(key, runs, now).failures ?? [],
    outline: flowOutlineData({ key, label: name }, flow.steps, functions),
    last: last === null ? null : {
      lines: last.runs.map((run) => runLine(run, now)),
      total: last.total
    },
    takes: valuesOf(flow.inputs, "required", types),
    gives: valuesOf(flow.outputs, "", types)
  };
};
var readRun = async (get, { project, now }, runId) => {
  const at = `/v1/runs/${encodeURIComponent(runId)}`;
  const of = await must(get, at);
  if (of.project !== project.id) throw new Gone();
  const [log, snapshots, trace] = await Promise.all([
    may(get, `${at}/timeline`),
    may(get, `${at}/flow-snapshots`),
    may(get, `${at}/trace`)
  ]);
  return openedRun({
    ...linkTo(project, "runs", runId),
    run: of.run,
    log,
    snapshots,
    trace,
    failedInputs: of.failedInputs ?? [],
    functions: await titlesOf(
      get,
      (snapshots?.snapshots ?? []).map((s) => s.steps)
    ),
    now
  });
};
var readTable = async (get, { project }, key) => {
  const id = encodeURIComponent(project.id);
  const [{ tables }, flows, connections] = await Promise.all([
    must(
      get,
      `/v1/tables?project=${id}`
    ),
    flowsOf(get, id),
    may(get, `/v1/projects/${id}/connections`)
  ]);
  const row = tables.find((t) => t.key === key);
  if (row === void 0) throw new Gone();
  const table = await may(
    get,
    `/v1/tables/${encodeURIComponent(row.id)}?expand=outputDefinition`
  ) ?? row;
  return openedTable({
    ...linkTo(project, "tables", key),
    table,
    types: await readTypes(get, id, [
      asSchema(table.definition)["properties"],
      asSchema(table.outputDefinition)["properties"]
    ]),
    connections,
    flows: flows.map((f) => ({
      id: f.id,
      key: f.key,
      name: f.label || f.key
    }))
  });
};
var readPart = async (get, {
  part,
  place,
  ...where
}) => {
  switch (part.kind) {
    case "flow":
      return {
        state: "flow",
        place,
        data: await readFlow(get, where, part.key)
      };
    case "run":
      return { state: "run", place, ...await readRun(get, where, part.key) };
    case "table":
      return {
        state: "table",
        place,
        data: await readTable(get, where, part.key)
      };
  }
};

// src/read.ts
var PATIENCE_MS = 2e4;
var getter = (door, fetchOf) => async (path) => {
  let res;
  try {
    res = await fetchOf(`${door.base}${path}`, {
      headers: { authorization: `Bearer ${door.key}` },
      redirect: "manual",
      signal: AbortSignal.timeout(PATIENCE_MS)
    });
  } catch (err) {
    const slow = err instanceof Error && err.name === "TimeoutError";
    const { host } = new URL(door.base);
    throw new NoAnswer(
      slow ? `${host} took longer than ${PATIENCE_MS / 1e3} seconds.` : `${host} could not be reached.`
    );
  }
  let json;
  try {
    json = await res.json();
  } catch {
    json = void 0;
  }
  return { status: res.status, json };
};
var readAll = async (get, project, now) => {
  const id = encodeURIComponent(project.id);
  const [picture, schedules, triggers, tables, runs] = await Promise.all([
    must(get, `/v1/projects/${id}/picture`),
    must(get, `/v1/schedules?project=${id}`),
    must(get, `/v1/triggers?project=${id}`),
    must(get, `/v1/tables?project=${id}`),
    readRuns(get, id)
  ]);
  return {
    project,
    picture,
    runs,
    schedules: schedules.schedules,
    triggers: triggers.triggers,
    tables: tables.tables,
    days: DAYS,
    now
  };
};
var readProject = async (door, {
  project: chosen,
  part,
  fetchOf = fetch,
  now = Date.now()
} = {}) => {
  const { folder } = door;
  const asked = chosen ?? door.project;
  try {
    const get = getter(door, fetchOf);
    const { projects = [] } = await must(
      get,
      "/v1/grant"
    );
    const project = projects.find((p) => p.id === asked) ?? (asked === void 0 && projects.length === 1 ? projects[0] : void 0);
    if (project === void 0)
      return projects.length === 0 ? { state: "none", folder } : {
        state: "choose",
        projects: projects.map(({ id, name }) => ({
          name,
          folder,
          project: id
        }))
      };
    const place = { folder, project: project.id };
    if (part !== void 0)
      return await readPart(get, { project, part, place, now });
    return {
      state: "overview",
      place,
      data: overviewData(await readAll(get, project, now))
    };
  } catch (err) {
    const place = { folder, project: asked };
    if (err instanceof Gone && part !== void 0)
      return { state: "gone", place, part };
    if (err instanceof Refused) return { state: "refused", place };
    return {
      state: "unreachable",
      place,
      why: err instanceof NoAnswer ? err.message : err instanceof Gone ? "It answered 404." : "Its answer could not be read."
    };
  }
};

// src/open-words.ts
var failedWords = (flow) => {
  const failed = flow.failures.reduce((n, f) => n + f.runs, 0);
  if (failed === 0) return null;
  const of = flow.runs === null || flow.runs < failed ? count3(failed, "run") : `${failed} of ${count3(flow.runs, "run")}`;
  return `${of} in real use failed in the last ${flow.days} days`;
};
var whyFailed = (flow) => partReason({
  key: flow.key,
  name: flow.name,
  kind: "flow",
  state: "failed",
  failures: flow.failures
});
var tableLine = (table) => [count3(table.records, "record"), ...table.about ? [table.about] : []].join(
  ". "
);
var called = ({ key, name }) => name === key ? key : `${key} (${name})`;
var pairs = (title, of) => of.length === 0 ? [] : [title, ...of.map(({ name, words }) => `  ${name} | ${words}`)];
var flowText = (flow, limit) => {
  const failed = failedWords(flow);
  const rest = [
    ...failed === null ? [] : [`${failed}. ${whyFailed(flow) ?? ""}`.trim()],
    ...pairs("Takes:", flow.takes),
    ...pairs("Gives back:", flow.gives),
    ...flow.last === null || flow.last.lines.length === 0 ? [] : [
      "Last runs:",
      ...flow.last.lines.slice(0, 10).map(
        (run) => `  run ${run.id} | ${run.when} | ${RUN_WORDS[run.outcome].label} | ${run.by}`
      )
    ]
  ].join("\n");
  const steps = flowOutlineText({}, flow.outline, TEXT_LIMIT);
  return [
    `Flow ${called(flow)}${flow.about === void 0 ? "" : `: ${flow.about}`}`,
    rest,
    steps
  ].filter((part) => part !== "").join("\n\n").slice(0, limit);
};
var tableText = (table, limit) => [
  `Table ${called(table)}: ${tableLine(table)}`,
  [
    `Fields, ${table.fields.length}:`,
    ...table.fields.map(
      (f) => [
        `  ${f.name}`,
        f.holds,
        ...f.required === true ? ["required"] : [],
        ...f.filters ? ["can be filtered by"] : [],
        ...f.about === void 0 ? [] : [f.about]
      ].join(" | ")
    )
  ].join("\n"),
  ...table.usedBy === null || table.usedBy.length === 0 ? [] : [
    [
      "Flows that use it:",
      ...table.usedBy.map((f) => `  ${called(f)} | ${f.does}`)
    ].join("\n")
  ],
  pairs("Rules:", table.rules).join("\n")
].join("\n\n").slice(0, limit);
var openedText = (opened, limit) => {
  switch (opened.state) {
    case "flow":
      return flowText(opened.data, limit);
    case "table":
      return tableText(opened.data, limit);
    case "run": {
      const { data } = opened;
      return [
        `${runTitle(data)}, ${data.id}${data.flow === null ? "" : `, of the flow ${data.flow.key}`}. ${data.line}.`,
        // The steps below it say why.
        ...data.failed === void 0 ? [] : [`${data.failed}.`],
        runText({}, data.steps, TEXT_LIMIT)
      ].join("\n\n").slice(0, limit);
    }
  }
};

// src/shown.ts
var GONE = {
  flow: "This flow is no longer in the project",
  run: "This run is no longer kept",
  table: "This table is no longer in the project"
};
var shownWords = (shown) => {
  switch (shown.state) {
    case "choose":
      return {
        title: "Choose a project",
        line: "A project appears here after your agent has connected it once."
      };
    case "none":
      return shown.folder === void 0 ? {
        title: "No project is connected yet",
        line: "Connect one with the prompt that Start with your agent gives you in the Kipory app."
      } : {
        title: "No project yet",
        line: "This folder's key works, and no project has been made with it."
      };
    case "gone":
      return {
        title: GONE[shown.part.kind],
        line: "The overview shows what the project holds now."
      };
    case "refused":
      return {
        title: "Kipory refused this project's key",
        line: "It was removed or replaced. Your project keeps running."
      };
    case "unreachable":
      return {
        title: "Kipory did not answer",
        line: `${shown.why} How the project stands is not known.`
      };
  }
};
var quoted = (text3) => JSON.stringify(text3.replace(/\s+/g, " ").slice(0, 120));
var shownText = (shown, limit = 6e3) => {
  if (shown.state === "overview")
    return `${overviewText(shown.data, limit - 200)}

Folder: ${shown.place.folder}`;
  if (shown.state === "flow" || shown.state === "run" || shown.state === "table")
    return `${openedText(shown, limit - 200)}

Folder: ${shown.place.folder}`;
  const { title, line } = shownWords(shown);
  if (shown.state !== "choose") return `${title}. ${line}`;
  return [
    `${title}: call this again with one of these.`,
    ...shown.projects.map(
      (p) => `- ${quoted(p.name)}: folder ${quoted(p.folder)}${p.project === void 0 ? "" : `, project ${p.project}`}`
    )
  ].join("\n");
};

// src/server.ts
var PAGE = "ui://kipory/overview";
var PAGE_TYPE = "text/html;profile=mcp-app";
var SANDBOX = "codex/sandbox-state";
var VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
var TOOL = {
  name: "kipory_overview",
  title: "Kipory",
  description: "Shows how the person's Kipory project stands: its features with their flows and tables, what failed in the last 30 days and why, and what is paused. With `flow`, `run` or `table` it opens that one: a flow's steps and last runs, what one run did step by step, or a table's fields. Reads only. Use it when they ask how their Kipory project is doing or to see it. Without `folder` it finds the project of the folder you work in.",
  inputSchema: {
    type: "object",
    properties: {
      folder: {
        type: "string",
        description: "Absolute path of the project's folder on this computer."
      },
      project: {
        type: "string",
        description: "The project's id, when the folder's key reaches several."
      },
      flow: { type: "string", description: "A flow's key: opens that flow." },
      run: { type: "string", description: "A run's id: opens that run." },
      table: {
        type: "string",
        description: "A table's key: opens that table."
      }
    },
    additionalProperties: false
  },
  annotations: {
    readOnlyHint: true,
    destructiveHint: false,
    idempotentHint: true,
    openWorldHint: true
  },
  _meta: {
    ui: { resourceUri: PAGE, visibility: ["model", "app"] },
    "openai/ui": { entrypoints: [{ type: "global" }] }
  }
};
var inside2 = (value, name) => typeof value === "object" && value !== null ? value[name] : void 0;
var text2 = (value) => typeof value === "string" && value !== "" ? value : void 0;
var PICTURE = "kipory/picture";
var partIn = (args) => {
  for (const kind of ["run", "flow", "table"]) {
    const key = text2(inside2(args, kind));
    if (key !== void 0) return { kind, key };
  }
  return void 0;
};
var show = async (params) => {
  const args = params["arguments"];
  const sandbox = inside2(params["_meta"], SANDBOX);
  const named3 = inside2(args, "folder");
  const folder = folderOf(named3);
  if (text2(named3) !== void 0 && folder === void 0)
    return { state: "none" };
  const found = findProject({
    folder,
    around: [
      folderOf(process.env["CLAUDE_PROJECT_DIR"]),
      folderOf(inside2(sandbox, "sandboxCwd")),
      process.cwd()
    ],
    env: process.env
  });
  if ("door" in found)
    return readProject(found.door, {
      project: text2(inside2(args, "project")),
      part: partIn(args)
    });
  return found.doors.length === 0 ? { state: "none" } : {
    state: "choose",
    projects: found.doors.map(({ name, folder: at, project }) => ({
      name,
      folder: at,
      project
    }))
  };
};
var Unknown = class extends Error {
};
var answer = async (method, params, page) => {
  switch (method) {
    case "initialize": {
      const asked = params["protocolVersion"];
      return {
        protocolVersion: VERSIONS.find((v) => v === asked) ?? VERSIONS[0],
        capabilities: {
          tools: {},
          resources: {},
          experimental: { [SANDBOX]: {} },
          extensions: {
            "io.modelcontextprotocol/ui": { mimeTypes: [PAGE_TYPE] }
          }
        },
        serverInfo: { name: "kipory", title: "Kipory", version: "1.0.0" }
      };
    }
    case "ping":
      return {};
    case "tools/list":
      return { tools: [TOOL] };
    case "tools/call": {
      if (params["name"] !== TOOL.name) throw new Unknown("No such tool");
      const { picture, ...shown } = await show(params);
      const words = shownText(shown);
      return {
        content: [{ type: "text", text: words }],
        // An agent that reads the data gets no `content`: the words ride along.
        structuredContent: { words, ...shown },
        ...picture === void 0 ? {} : { _meta: { [PICTURE]: picture } }
      };
    }
    case "resources/list":
      return {
        resources: [{ uri: PAGE, name: "Kipory", mimeType: PAGE_TYPE }]
      };
    case "resources/templates/list":
      return { resourceTemplates: [] };
    case "resources/read":
      if (params["uri"] !== PAGE) throw new Unknown("No such resource");
      return {
        contents: [
          {
            uri: PAGE,
            mimeType: PAGE_TYPE,
            text: page(),
            _meta: {
              ui: { prefersBorder: true },
              "openai/ui": {
                availableDisplayModes: ["inline", "fullscreen"],
                preferredDisplayMode: "inline"
              }
            }
          }
        ]
      };
    default:
      throw new Unknown("Method not found");
  }
};
var pageText = () => readFileSync2(new URL("./overview.html", import.meta.url), "utf8");
var respond = async (line, page = pageText) => {
  let message;
  try {
    message = JSON.parse(line);
  } catch {
    return void 0;
  }
  const id = inside2(message, "id");
  const method = text2(inside2(message, "method"));
  if (id === void 0 || method === void 0) return void 0;
  const params = inside2(message, "params") ?? {};
  const said = await answer(method, params, page).then(
    (result) => ({ result }),
    (err) => ({
      error: err instanceof Unknown ? { code: -32601, message: err.message } : { code: -32603, message: "Kipory's local program failed" }
    })
  );
  return JSON.stringify({ jsonrpc: "2.0", id, ...said });
};
var serve = () => {
  createInterface({ input: process.stdin }).on("line", (line) => {
    void respond(line).then((said) => {
      if (said !== void 0) process.stdout.write(`${said}
`);
    });
  });
};

// src/main.ts
serve();
