// Kipory's panel in Claude Code, opened with /kipory.
// Built from Kipory's own source: an edit here is overwritten by the next release.


// ../spec/dist/src/views/row-words.js
var rowWords = (row, functions) => {
  if (row.function !== void 0)
    return Object.hasOwn(functions, row.function) ? functions[row.function].title : row.function;
  if (row.kind === "action")
    return row.words ?? "";
  return [row.kind, row.words].filter(Boolean).join(" · ");
};

// ../spec/dist/src/views/run-words.js
var RUN_WORDS = {
  running: { label: "Still running", did: "is still running" },
  ok: { label: "Finished", did: "finished" },
  failed: { label: "Failed", did: "failed" },
  cancelled: { label: "Stopped", did: "was stopped" },
  unclosed: { label: "No end recorded", did: "has no recorded end" }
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
  ...(n.lists ?? []).flatMap((list2) => everyNode(list2.nodes)),
  ...everyNode(n.called?.nodes ?? [])
]);

// ../spec/dist/src/views/overview-words.js
var number = (n) => n.toLocaleString("en-US");
var count = (n, one) => `${number(n)} ${one}${n === 1 ? "" : "s"}`;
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
  const state2 = WORST.find((s) => parts.some((p) => p.state === s));
  if (state2 === void 0)
    return null;
  const one = parts.find((p) => p.state === state2);
  const idle = parts.some((p) => p.state === "no-runs");
  if (state2 === "passed" && idle) {
    const flows = parts.filter((p) => p.kind === "flow");
    const passed = flows.filter((p) => p.state === "passed").length;
    return {
      text: `${number(passed)} of ${number(flows.length)} passed`,
      tone: "good"
    };
  }
  return partWord(state2 === "failed" ? { ...one, failures: together(parts) } : one);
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
    return `${count(runs.failed, "run")} failed ${last}.`;
  if (runs.total === 0)
    return `No runs ${last}.`;
  return `${count(runs.total, "run")} ${last}, ${runs.failed === 0 ? "none failed" : `${number(runs.failed)} failed`}.`;
};
var overviewOf = (data) => {
  const { features, loose } = data;
  const every = [...features, loose];
  const parts = every.flatMap((f) => f.parts);
  const starters = ["schedule", "trigger"].flatMap((kind2) => {
    const n = parts.filter((p) => p.kind === kind2).length;
    return n === 0 ? [] : [count(n, kind2)];
  });
  const flows = parts.filter((p) => p.kind === "flow").length;
  const tables = every.reduce((n, f) => n + f.tables.length, 0);
  const holds = [
    count(flows, "flow"),
    ...starters,
    count(tables, "table"),
    ...features.length === 0 ? [] : [count(features.length, "feature")]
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
  ) : waiting > 0 ? `${waiting} of ${count(features.length, "feature")} ${verb(waiting)} you${alone > 0 ? `, and ${alone} in no feature` : ""}.` : `${alone} of ${count(loose.parts.length, "part")} ${kind === "features" ? "in no feature " : ""}${verb(alone)} you.`;
  return { holds, headline, runs: runsWords(data), kind, needs, calm };
};

// src/say.ts
var count2 = (n, one, many = `${one}s`) => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;
var lower = (words) => /^(Today|Yesterday)\b/.test(words) ? words[0].toLowerCase() + words.slice(1) : words;

// src/open-words.ts
var failedWords = (flow) => {
  const failed = flow.failures.reduce((n, f) => n + f.runs, 0);
  if (failed === 0) return null;
  const of = flow.runs === null || flow.runs < failed ? count2(failed, "run") : `${failed} of ${count2(flow.runs, "run")}`;
  return `${of} in real use failed in the last ${flow.days} days`;
};
var whyFailed = (flow) => partReason({
  key: flow.key,
  name: flow.name,
  kind: "flow",
  state: "failed",
  failures: flow.failures
});

// src/panel-open.ts
var cut = (text, most) => text.length > most ? `${text.slice(0, most - 1)}…` : text;
var title = (from, name) => ({
  said: [[`‹ ${cut(from, 40)} / ${cut(name, 60)}`, "strong"]]
});
var WIDTH = 64;
var beside = (text, before) => cut(text, Math.max(16, WIDTH - before.length));
var REASON = 150;
var quiet = (text) => ({ said: [[text, "neutral"]] });
var TONE = {
  ok: "good",
  failed: "bad",
  running: "neutral",
  cancelled: "warn",
  unclosed: "warn"
};
var flowLines = (flow, low) => {
  const stepLine = (name, words) => ({
    said: [[name], [beside(words, name), "neutral"]]
  });
  const stepLines = (rows, depth) => rows.flatMap((row) => [
    stepLine(
      `${"  ".repeat(depth)}${row.key}`,
      `${row.off === true ? "off, " : ""}${rowWords(row, flow.outline.functions)}`
    ),
    ...(row.lists ?? []).flatMap((list2) => [
      ...list2.label === void 0 ? [] : [quiet(`${"  ".repeat(depth + 1)}${cut(list2.label, 60)}`)],
      ...stepLines(list2.steps, depth + (list2.label === void 0 ? 1 : 2))
    ])
  ]);
  const steps = [quiet("Its steps"), ...stepLines(flow.outline.steps, 1)];
  const ran = flow.last?.lines ?? [];
  const runs = ran.length === 0 ? [
    quiet(
      flow.last === null ? "Its runs could not be read." : `No runs in the last ${flow.days} days.`
    )
  ] : [
    ...low ? [] : [quiet("Last runs")],
    ...ran.slice(0, low ? 5 : 9).map((run, at) => ({
      opens: { kind: "run", key: run.id, name: run.when, at },
      said: [
        [RUN_WORDS[run.outcome].label, TONE[run.outcome]],
        [[run.by, run.took].filter(Boolean).join(", "), "neutral"]
      ]
    }))
  ];
  const failed = failedWords(flow);
  const why = whyFailed(flow);
  return {
    head: [
      title(flow.project, flow.name),
      ...flow.about === void 0 || low ? [] : [quiet(flow.about)],
      ...failed === null ? [] : [{ said: [[`${failed}.`]] }],
      ...failed === null || why === null ? [] : [{ said: [[low ? cut(why, REASON) : why, "bad"]] }]
    ],
    // A long list of steps would push the runs out of sight.
    lines: low || steps.length > 12 ? [...runs, ...steps] : [...steps, ...runs]
  };
};
var MARKS = {
  ran: ["✓", "good"],
  failed: ["✗", "bad"],
  open: ["…", "neutral"],
  "not-run": ["○", "neutral"],
  "not-reached": ["○", "neutral"],
  "not-in-log": ["?", "neutral"],
  none: ["·", "neutral"]
};
var ENDS = {
  open: "no outcome recorded",
  "not-run": "not run",
  "not-reached": "not reached",
  "not-in-log": "not in the log"
};
var runLines = (run, low) => {
  const nodeLines = (nodes, depth) => nodes.flatMap((node) => {
    const failedIn = node.state === "none" && everyNode((node.lists ?? []).flatMap((list2) => list2.nodes)).some(
      (n) => n.state === "failed"
    );
    const [mark, tone] = failedIn ? MARKS.failed : MARKS[node.state];
    const end = [
      ...node.items === void 0 ? [] : [itemsWords(node.items)],
      ...node.took === void 0 ? [] : [node.took],
      ...ENDS[node.state] === void 0 ? [] : [ENDS[node.state]]
    ].join(", ");
    return [
      {
        said: [
          [`${"  ".repeat(depth)}${mark}`, tone],
          tone === "neutral" ? [node.key, tone] : [node.key],
          ...end === "" ? [] : [[end, "neutral"]]
        ]
      },
      ...(node.lists ?? []).flatMap(
        (list2) => nodeLines(list2.nodes, depth + 1)
      ),
      ...node.called === void 0 ? [] : nodeLines(node.called.nodes, depth + 1)
    ];
  });
  const { failed, reason, steps } = run;
  return {
    head: [
      title(run.flow?.name ?? run.project, lower(run.when)),
      {
        said: failed === void 0 ? [[RUN_WORDS[steps.outcome].label, TONE[steps.outcome]]] : [[`${failed}.`]]
      },
      ...reason === void 0 ? [] : [{ said: [[low ? cut(reason, REASON) : reason, "bad"]] }],
      ...low ? [] : [quiet(run.line)]
    ],
    lines: [
      ...steps.nodes.length === 0 ? [quiet("Its steps are no longer kept.")] : nodeLines(steps.nodes, 0),
      ...steps.cut && steps.nodes.length > 0 ? [quiet("The run's log was cut: some steps are not in it.")] : [],
      ...low ? [quiet(run.line)] : []
    ]
  };
};
var tableLines = (table, low) => {
  const wide = Math.min(
    24,
    Math.max(0, ...table.fields.map((f) => f.name.length))
  );
  return {
    head: [
      title(table.project, table.name),
      {
        said: [
          [
            `${count2(table.records, "record")}, ${count2(table.fields.length, "field")}`
          ]
        ]
      },
      ...table.about === void 0 || low ? [] : [quiet(table.about)]
    ],
    lines: [
      ...table.fields.map((field) => ({
        said: [
          [`  ${field.name.padEnd(wide)}`],
          [
            [
              field.holds,
              ...field.required === true ? ["required"] : []
            ].join(", "),
            "neutral"
          ]
        ]
      })),
      ...table.usedBy === null || table.usedBy.length === 0 ? [] : [
        quiet("Used by"),
        ...table.usedBy.map((flow, at) => ({
          opens: { kind: "flow", key: flow.key, name: flow.name, at },
          said: [[flow.does, "neutral"]]
        }))
      ]
    ]
  };
};

// src/shown.ts
var partOf = (shown) => {
  switch (shown.state) {
    case "flow":
    case "table":
      return { kind: shown.state, key: shown.data.key };
    case "run":
      return { kind: "run", key: shown.data.id };
    case "gone":
      return shown.part;
    default:
      return void 0;
  }
};
var isOpened = (shown) => shown.state === "flow" || shown.state === "run" || shown.state === "table";
var above = (shown) => shown.state === "run" && shown.data.flow !== null ? {
  to: shown.data.flow.name,
  part: { kind: "flow", key: shown.data.flow.key }
} : { to: shown.data.project };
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
var quoted = (text) => JSON.stringify(text.replace(/\s+/g, " ").slice(0, 120));
var DIAGNOSE = "Use the kipory-diagnose skill. Say what went wrong and how you would repair it, before you change anything.";
var partText = (opened, at) => {
  switch (opened.state) {
    case "flow": {
      const { key, failures } = opened.data;
      const own = failures.find((f) => f.side === "yours") ?? failures[0];
      return own === void 0 ? `Read the flow ${key} of ${at}, and tell me in plain words what it does. Change nothing yet.` : `Look into why the flow ${key} failed in ${at}: ${own.runs} failed${own.run === void 0 ? "" : `, the latest is run ${own.run}`}. ${DIAGNOSE}`;
    }
    case "run": {
      const { id, flow, failed } = opened.data;
      const run = `run ${id}${flow === null ? "" : ` of the flow ${flow.key}`} of ${at}`;
      return failed === void 0 ? `Read ${run}, and tell me in plain words what it did. Change nothing yet.` : `Look into why ${run} failed. ${DIAGNOSE}`;
    }
    case "table":
      return `Read the table ${opened.data.key} of ${at}, and tell me in plain words what it holds and what uses it. Change nothing yet.`;
  }
};
var askText = (ask2, place, data, opened) => {
  const name = data?.name ?? opened?.data.project;
  const at = `the Kipory project ${name === void 0 ? "" : `${quoted(name)} `}in ${quoted(place.folder)}`;
  switch (ask2.for) {
    case "connect":
      return `Kipory refused the key of ${at}. Connect it again with the kipory-connect skill, and tell me what I need to do.`;
    case "first":
      return `Help me build the first flow of ${at}. Ask me what it should do, then use the kipory-plan and kipory-build skills.`;
    case "sort":
      return `Sort the flows and tables of ${at} into features, with \`kipory.mjs features\` from the kipory-connect skill. Show me the features before you save them.`;
    case "part":
      return opened === void 0 ? "" : partText(opened, at);
    case "feature": {
      const of = ask2.feature === "" ? data?.loose : data?.features.find((f) => f.key === ask2.feature);
      const failed = (of?.parts ?? []).filter(
        (p) => p.failures?.some((f) => f.side === "yours")
      );
      return [
        `Look into what failed in ${at}. Use the kipory-diagnose skill. Say what went wrong and how you would repair it, before you change anything.`,
        ...failed.slice(0, 5).map((part) => {
          const own = part.failures?.find((f) => f.side === "yours");
          return `- ${part.kind} ${part.key}: ${own?.runs ?? 0} failed${own?.run === void 0 ? "" : `, the latest is run ${own.run}`}`;
        })
      ].join("\n");
    }
  }
};

// src/panel.ts
var ID = "kipory";
var SERVER = "plugin:kipory:kipory";
var state = { trail: [], problem: null, busy: false, press: 0 };
var NINE = 9;
var COLOR = {
  bad: { color: "red" },
  warn: { color: "yellow" },
  good: { color: "green" },
  neutral: { dimColor: true }
};
function again($) {
  $.ui.invalidate("ui.render");
}
async function toTop($) {
  try {
    await $.ui.scroll({ in: ID, to: "start" });
  } catch {
  }
}
function shownIn(answer) {
  const { content } = answer;
  const shown = JSON.parse(content.at(-1).text);
  if (shown.state === void 0) throw new Error("no answer");
  return shown;
}
var samePart = (a, b) => a?.kind === b?.kind && a?.key === b?.key;
async function load($, place = {}, part, instead = false) {
  const mine = ++state.press;
  state.busy = true;
  again($);
  try {
    const args = JSON.parse(
      JSON.stringify({
        folder: place.folder,
        project: place.project,
        ...part === void 0 ? {} : { [part.kind]: part.key }
      })
    );
    const shown = shownIn(await $.mcp.call(SERVER, "kipory_overview", args));
    if (mine !== state.press) return;
    const last = state.trail.at(-1);
    const next = { shown, list: null, from: 0 };
    const same = last !== void 0 && samePart(partOf(last.shown), part) && !last.list;
    const listed = last?.list != null && shown.state === "overview";
    state.trail = last === void 0 || part === void 0 ? [next, ...listed ? [{ ...last, shown, from: 0 }] : []] : same || instead ? [...state.trail.slice(0, -1), next] : [...state.trail, next];
    state.problem = null;
    if (!same && !listed) void toTop($);
  } catch {
    if (mine !== state.press) return;
    state.problem = "The plugin's local program did not answer. /mcp says whether it runs.";
  }
  state.busy = false;
  again($);
}
function list($, view, go) {
  state.trail = [...go ? state.trail : state.trail.slice(0, -1), view];
  again($);
  void toTop($);
}
function back($, shown) {
  state.problem = null;
  if (state.trail.length > 1) {
    state.press += 1;
    state.busy = false;
    state.trail = state.trail.slice(0, -1);
    again($);
    void toTop($);
    return void 0;
  }
  return shown === null ? void 0 : load($, shown.place, above(shown).part, true);
}
async function ask($, what, place) {
  const shown = state.trail.at(-1)?.shown;
  const text = askText(
    what,
    place,
    shown?.state === "overview" ? shown.data : void 0,
    shown !== void 0 && isOpened(shown) ? shown : void 0
  );
  const filled = await $.prompt.fill({ text, mode: "insert" }).catch(() => void 0);
  if (filled?.isFilled === false || filled === void 0) {
    state.problem = "The request could not be put in the prompt.";
    again($);
    return;
  }
  await $.ui.close({ id: ID });
}
var SHORT = 60;
var NAME = 44;
var short = (name, most = SHORT) => name.length > most ? `${name.slice(0, most - 1)}…` : name;
var numbered = (cards) => cards.flatMap((card) => card.shown.filter(needsYou)).filter((part) => part.kind === "flow").slice(0, NINE);
function opener($, { Button, Text }, at, name, place, part) {
  return at < 0 || at >= NINE ? Text({ children: [`    ${name}`] }) : Button({
    key: `open-${at + 1}`,
    hotkey: `${at + 1}`,
    plain: true,
    label: name,
    onPress: () => load($, place, part)
  });
}
function cardLines($, ui, card, place, numbers, low) {
  const { Box, Text } = ui;
  const loud = card.shown.filter(needsYou);
  return Box({
    flexDirection: "column",
    children: [
      ...low ? [] : [Text({ bold: true, children: [card.name] })],
      ...loud.flatMap((part) => {
        const word = partWord(part);
        const why = partReason(part);
        const name = !low ? short(part.name, NAME) : short(card.key === "" ? part.name : `${card.name}: ${part.name}`);
        return [
          Box({
            flexDirection: "row",
            columnGap: 2,
            children: [
              opener($, ui, numbers.indexOf(part), name, place, {
                kind: "flow",
                key: part.key
              }),
              ...word === null ? [] : [Text({ ...COLOR[word.tone], children: [word.text] })]
            ]
          }),
          ...why === null ? [] : [Text({ dimColor: true, children: [`    ${why}`] })]
        ];
      })
    ]
  });
}
var partsIn = (data) => {
  const all = [...data.features, data.loose];
  return {
    flows: all.flatMap((f) => f.parts).filter((p) => p.kind === "flow"),
    tables: all.flatMap((f) => f.tables)
  };
};
function lastRow($, { Box, Button, Link }, first, read, href) {
  return Box({
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: 2,
    children: [
      ...first,
      ...read === null ? [] : [
        Button({
          key: "again",
          hotkey: "r",
          plain: true,
          label: "Read again",
          onPress: () => load($, read.place, read.part)
        })
      ],
      ...href === void 0 ? [] : [Link({ href, label: "Open in Kipory" })]
    ]
  });
}
function backButton($, ui, shown) {
  return ui.Button({
    key: "back",
    hotkey: "b",
    plain: true,
    label: "Back",
    onPress: () => back($, shown)
  });
}
function listButtons($, ui, shown, on) {
  const { flows, tables } = partsIn(shown.data);
  return [
    ["flows", "f", "All flows", flows.length],
    ["tables", "t", "Tables", tables.length]
  ].flatMap(
    ([kind, hotkey, label, held]) => held === 0 || kind === on ? [] : [
      ui.Button({
        key: kind,
        hotkey,
        plain: true,
        label,
        onPress: () => list($, { shown, list: kind, from: 0 }, on === null)
      })
    ]
  );
}
function overviewBody($, ui, shown, low) {
  const { Text } = ui;
  const { data, place } = shown;
  const said = overviewOf(data);
  const empty = said.kind === "empty";
  const calm = said.calm.length;
  const numbers = numbered(said.needs);
  const press = (key, hotkey, label, what) => ui.Button({
    key,
    hotkey,
    plain: true,
    label: low ? label[0].toUpperCase() + label.slice(1) : `Ask Claude to ${label}`,
    onPress: () => ask($, what, place)
  });
  return {
    head: [
      Text({ bold: true, children: [low ? short(data.name) : data.name] }),
      Text({
        children: [
          empty ? "Nothing is built here yet." : `${said.headline} ${said.runs}`
        ]
      })
    ],
    lines: [
      ...said.needs.map((card) => cardLines($, ui, card, place, numbers, low)),
      ...said.kind === "loose" ? [
        Text({
          dimColor: true,
          children: [
            `${said.holds}, and none of it is in a feature, a part of your product, yet.`
          ]
        })
      ] : calm === 0 || empty ? [] : [
        Text({
          dimColor: true,
          children: [
            `${calm} ${said.needs.length > 0 ? "more " : ""}with nothing to do.`
          ]
        })
      ]
    ],
    buttons: [
      ...empty ? [press("first", "1", "build the first flow", { for: "first" })] : [],
      ...said.kind === "loose" ? [press("sort", "s", "sort it into features", { for: "sort" })] : [],
      lastRow(
        $,
        ui,
        listButtons($, ui, shown, null),
        { place, part: void 0 },
        data.href
      )
    ]
  };
}
function listBody($, ui, view, low) {
  const { Box, Text } = ui;
  const { shown, list: kind, from } = view;
  const { flows, tables } = partsIn(shown.data);
  const rows = kind === "flows" ? flows.map((flow) => {
    const word = partWord(flow);
    return {
      key: flow.key,
      name: flow.name,
      said: word === null ? {} : { ...COLOR[word.tone], text: word.text }
    };
  }) : tables.map(({ key, name, records }) => ({
    key,
    name,
    said: records === void 0 ? {} : { dimColor: true, text: count2(records, "record") }
  }));
  const nine = rows.slice(from, from + NINE);
  const title2 = kind === "flows" ? "Flows" : "Tables";
  const more = rows.length > NINE;
  return {
    head: [
      Text({
        bold: true,
        children: [`‹ ${short(shown.data.name)} / ${title2}`]
      }),
      ...more ? [
        Text({
          dimColor: true,
          children: [
            `${from + 1} to ${from + nine.length} of ${rows.length}`
          ]
        })
      ] : []
    ],
    tight: true,
    lines: nine.map(({ key, name, said }, at) => {
      const { text, ...look } = said;
      return Box({
        flexDirection: "row",
        columnGap: 2,
        children: [
          opener(
            $,
            ui,
            key === void 0 ? -1 : at,
            short(name, NAME),
            shown.place,
            {
              kind: kind === "flows" ? "flow" : "table",
              key: key ?? ""
            }
          ),
          ...text === void 0 ? [] : [Text({ ...look, children: [text] })]
        ]
      });
    }),
    buttons: [
      lastRow(
        $,
        ui,
        [
          ...more ? [
            ui.Button({
              key: "next",
              hotkey: "n",
              plain: true,
              label: from + NINE < rows.length ? "Next" : "From the first",
              onPress: () => list(
                $,
                {
                  ...view,
                  from: from + NINE < rows.length ? from + NINE : 0
                },
                false
              )
            })
          ] : [],
          backButton($, ui, null),
          ...listButtons($, ui, shown, kind)
        ],
        { place: shown.place, part: void 0 },
        low ? void 0 : shown.data.href
      )
    ]
  };
}
var TONES = {
  ...COLOR,
  strong: { bold: true }
};
function openedBody($, ui, shown, low) {
  const { Box, Text } = ui;
  const { place } = shown;
  const { href } = shown.data;
  const failed = shown.state === "flow" ? shown.data.failures.length > 0 : shown.state === "run" && shown.data.failed !== void 0;
  const { head, lines } = shown.state === "flow" ? flowLines(shown.data, low) : shown.state === "run" ? runLines(shown.data, low) : tableLines(shown.data, low);
  const drawLine = (line) => {
    const said = line.said.map(
      ([text, tone]) => Text({ ...tone === void 0 ? {} : TONES[tone], children: [text] })
    );
    return line.opens === void 0 ? Box({ flexDirection: "row", columnGap: 2, children: said }) : Box({
      flexDirection: "row",
      columnGap: 2,
      children: [
        opener($, ui, line.opens.at, line.opens.name, place, {
          kind: line.opens.kind,
          key: line.opens.key
        }),
        ...said
      ]
    });
  };
  return {
    head: head.map(drawLine),
    tight: true,
    lines: [
      ...lines.map(drawLine),
      // A terminal writes the address out: a line that the steps need more.
      ...low && href !== void 0 ? [ui.Link({ href, label: "Open in Kipory" })] : []
    ],
    buttons: [
      lastRow(
        $,
        ui,
        [
          ui.Button({
            key: "ask",
            hotkey: "a",
            plain: true,
            label: low ? "Ask Claude" : failed ? "Ask Claude to look into it" : "Ask Claude about it",
            onPress: () => ask($, { for: "part" }, place)
          }),
          backButton($, ui, shown)
        ],
        { place, part: partOf(shown) },
        low ? void 0 : href
      )
    ]
  };
}
function otherBody($, { Text, Button }, shown) {
  const { title: title2, line } = shownWords(shown);
  const place = "place" in shown ? shown.place : void 0;
  const picks = shown.state === "choose" ? shown.projects.slice(0, 9) : [];
  return {
    head: [
      Text({
        bold: true,
        ...place === void 0 ? {} : { color: "red" },
        children: [title2]
      }),
      Text({ dimColor: true, children: [line] })
    ],
    lines: [],
    buttons: [
      ...picks.map(
        (one, at) => Button({
          key: `open-${at + 1}`,
          hotkey: `${at + 1}`,
          plain: true,
          // The folder's own name: a whole path wraps in a narrow pane.
          label: `${one.name}  ${one.folder.split(/[\\/]/).at(-1)}`,
          onPress: () => load($, one)
        })
      ),
      ...shown.state === "refused" ? [
        Button({
          key: "connect",
          hotkey: "1",
          plain: true,
          label: "Ask Claude to connect again",
          onPress: () => ask($, { for: "connect" }, shown.place)
        })
      ] : [],
      ...shown.state === "choose" ? [] : [
        Button({
          key: "again",
          hotkey: "r",
          plain: true,
          label: shown.state === "gone" ? "Open the overview" : "Read again",
          onPress: () => load($, place)
        })
      ]
    ]
  };
}
function draw($, event, low) {
  const ui = $.ui.resolve(event);
  const { Box, Text } = ui;
  const { problem, busy } = state;
  const view = state.trail.at(-1);
  const column = (rowGap, children) => Box({ flexDirection: "column", rowGap, children });
  const said = problem === null ? [] : [Text({ color: "red", children: [problem] })];
  if (view === void 0)
    return column(
      1,
      said.length > 0 ? said : [Text({ children: ["Reading the project…"] })]
    );
  if (busy) said.push(Text({ dimColor: true, children: ["Reading…"] }));
  const { shown } = view;
  const { head, lines, buttons, tight } = isOpened(shown) ? openedBody($, ui, shown, low) : shown.state !== "overview" ? otherBody($, ui, shown) : view.list === null ? overviewBody($, ui, shown, low) : listBody($, ui, { ...view, shown }, low);
  const gap = low ? 0 : 1;
  return column(gap, [
    column(0, [...said, ...head]),
    // On a terminal this part scrolls, so the buttons are never cut off.
    ...lines.length === 0 ? [] : [
      Box({
        flexDirection: "column",
        rowGap: tight === true ? 0 : gap,
        overflowY: "scroll",
        children: lines
      })
    ],
    low ? Box({
      flexDirection: "row",
      flexWrap: "wrap",
      columnGap: 2,
      children: buttons
    }) : column(0, buttons)
  ]);
}
function register(on) {
  on("session.start", async ($, event, next) => {
    await $.command.register({
      name: ID,
      description: "Show how your Kipory project stands",
      immediate: true
    });
    return next(event);
  });
  on("command.run", { command: ID }, async ($) => {
    state.problem = null;
    await $.ui.open({
      id: ID,
      title: "Kipory",
      focus: true,
      closeOnEscape: true,
      columns: 70,
      rows: 24
    });
    await load($);
    return {};
  });
  on(
    "ui.render",
    { component: "Pane" },
    ($, event, next) => event.requestId === ID ? draw($, event, event.props?.placement === "inline") : next(event)
  );
}
export {
  register
};
