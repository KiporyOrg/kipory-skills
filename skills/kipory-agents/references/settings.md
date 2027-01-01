# An agent's settings

A **harness** is how the work is run; an **agent** is built on one. Kipory has two harness templates, `assistant@1` for a person who waits and `background@1` for a job. A template never changes under your agent: other values would be another version of it. `GET /v1/agent-harnesses` answers each harness with every value in force.

Three layers, each stating only what differs from the one below it: the template, a harness of yours, the agent. An agent may set every group its harness may, but `limits` and `toolRules` only tighter (`AGENT_LOOSENS_HARNESS`); to loosen one, write a harness:

```yaml
harnesses:
  trusted:
    from: background@1
    toolRules: { writes: run } # tools that write run by themselves
    limits: { modelCalls: 60, seconds: 1800, credits: 200000 }
agents:
  sorter:
    harness: trusted
    models: { main: creator/model, backup: other/model }
    instructions: Put each message in the place the file `categories` names.
    files:
      categories:
        text: "- billing: invoices, prices, payments\n- delivery: where a parcel is"
    tools:
      sort-message:
      delete-message: { writes: ask } # this one still waits for a yes
```

## What the two templates set

| Setting                                       | `assistant@1`                                | `background@1`          |
| --------------------------------------------- | -------------------------------------------- | ----------------------- |
| `limits.modelCalls`, `toolCalls`, in one turn | 20, 40                                       | 200, 500                |
| `limits.seconds`, one turn                    | 300                                          | 7,200                   |
| `limits.callSeconds`, one model call          | 120                                          | 600                     |
| `limits.atLimit`                              | `answer` with what there is                  | the same                |
| `toolRules.writes`, a tool that writes        | `ask` the person                             | `propose` to the team   |
| `thinking.main`                               | `low`                                        | `auto`, the model's own |
| `memory.files`                                | `about-you`, one a person                    | none                    |
| `conversations`                               | kept 90 days, team can't read                | the same                |
| `questions`                                   | lapse after 7 days, one mail after 2 minutes | the same                |
| `done.tries`                                  | 3                                            | 3                       |
| `helpers.most`                                | 0                                            | 0                       |
| `tell.when`                                   | `problems`                                   | `problems`              |

## The groups

| Group           | Sets                                                                                                                                                                                                                                                              |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `limits`        | when a turn stops: `modelCalls`, `toolCalls`, `seconds`, `callSeconds`, `sameCall` (the same tool with the same input, this often), `credits` (none stated, only the project's own limits hold). `atLimit`: `answer`, `ask` whether to go on, or `stop`           |
| `toolRules`     | `writes`: `run`, `ask` or `propose`; `readsTogether`, reading tools at the same time; `tries` of a tool that failed for a passing reason                                                                                                                          |
| `thinking`      | `main` and `small`, a level the catalog lists for the model (`reasoningEfforts`), or `auto`. Less gives the first words sooner                                                                                                                                    |
| `memory`        | up to 12 files of notes by name: `of` a `person` or the `project`, `remember` (what belongs in it, which the model reads), `write` (`self`, `ask`, `propose`, `off`), `read` (`at-start`, `when-needed`), `max` characters, `team`, `keep`. `null` takes one away |
| `conversations` | `keep`: days such as `90d`, or `until-deleted`; `team`: whether your team reads them. It counts for those that begin from then on, and the person is told                                                                                                         |
| `questions`     | `lapseAfter` and `mailAfter`, as `30m`, `2h` or `7d`; `mailAfter: "off"` sends none                                                                                                                                                                               |
| `chat`          | `greeting`, up to four `suggestions`, `files` a message may carry (0 for none), `fileKinds` such as `image/*`                                                                                                                                                     |
| `person`        | `passOn`: the address a conversation goes to when the agent can't help and the person says yes                                                                                                                                                                    |
| `ownTools`      | Kipory's own tools, `on` or `off`: `read_file`, `remember`, `forget`, `pass_on`, `give_to_helper`. No tool of yours may take these names                                                                                                                          |
| `done`          | `list`, up to ten sentences that must be true of the answer; `tries`; `claims`, whether a model compares the answer with the agent's steps (`off`, `note`, `repair`)                                                                                              |
| `helpers`       | `most`, how many one turn may have; `atOnce`                                                                                                                                                                                                                      |
| `tell`          | `email` and `when` (`problems`, `always`, `never`): who hears how a job ended or that it waits. The mail holds none of the job's words                                                                                                                            |
| `context`       | when a long conversation is made shorter (`compactAt`), what stays word for word (`keep`), and when a tool's result becomes a file (`largeResult`, in tokens)                                                                                                     |
| `texts`         | your words in place of Kipory's sentences to the model, such as `sentAt` or `nobodyThere`                                                                                                                                                                         |

## Rules on one tool

`rules` on a tool of the agent hold every call of it before it runs, whatever the model decided. The model reads them beside what the tool does, and a refused call tells it which rule stopped it. Up to ten on one tool:

```yaml
tools:
  find-order:
  refund-order:
    rules:
      - { rule: at-most, input: amount, value: 50, above: ask }
      - { rule: after, tool: find-order, same: orderNumber }
      - { rule: times, most: 1 }
```

| Rule      | Holds                                                                                                                                      |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `at-most` | the number in `input` to `value`. Above it the call is refused, or with `above: ask` a person is asked, also where the tool runs by itself |
| `after`   | the tool until another one worked in the same conversation. `same` names an input both tools have, and its value must be the same          |
| `times`   | how often it runs in one conversation, however long. One that failed counts, because it may have done part of its work                     |

A tool that writes still asks as `toolRules.writes` says: to let it run by itself up to 50, build the agent on a harness with `writes: run`. A rule that names an input or a tool that is not there is refused at save (`AGENT_SETTING_UNFIT`). A helper never gets a tool with `after` or `times`: it has a conversation of its own.

## Instructions, files, skills

- **`instructions`** are read at the start of every turn: who the agent is, how it works, what it never does.
- **`files`** are the agent's own texts. `read: when-needed` leaves one closed until the agent opens it, and then `about` must say what it holds (`AGENT_SETTING_UNFIT`).
- **`skills`** are the project's: `{ description, text }` under the document's `skills`, how one kind of work is done. An agent lists the ones it may open and sees only their descriptions until then. A change to a skill reaches every agent that lists it.
- Together, what is read at the start may take at most half of what the main model reads at once.

## Moments: your flow decides

A harness (never an agent) may name flows under `moments`. Each takes only the inputs listed, and any other required input is refused (`AGENT_FLOW_UNFIT`).

| Moment           | Its flow takes            | Answers                                         | If it fails                |
| ---------------- | ------------------------- | ----------------------------------------------- | -------------------------- |
| `beforeModel`    | `message`, `modelCalls`   | `add`: words the model reads next               | nothing is added           |
| `beforeTool`     | `tool`, `input`           | `allow`, and `reason` when it refuses           | the tool is refused        |
| `afterTool`      | `tool`, `input`, `result` | one text, read in the result's place            | the result is not shown    |
| `beforeRemember` | `file`, `note`, `said`    | `allow`; `note` in other words; `reason`        | nothing is kept            |
| `afterAnswer`    | `answer`                  | `add`: words that send the agent on, or nothing | the answer stands          |
| `contextFull`    | `transcript`              | one text, the notes that replace the old part   | Kipory writes the notes    |
| `atEnd`          | `answer`, `status`        | nothing                                         | the turn stays as it ended |
| `passOn`         | `conversation`, `reason`  | nothing                                         |                            |

Use `beforeTool` for what must hold and a tool's `rules` can't say, such as "no refund on a Sunday": a sentence in the instructions is advice to a model, a flow is not. `afterTool` can take personal data out of a result before the model reads it.
