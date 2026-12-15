# Try, test and watch a connection's functions

For a connection (`references/connections.md`) that is already made: call one of its functions by
hand, see how its calls are going, and have each read tested once a day.

## Try a function once

`GET /v1/nodes/{nodeId}/connections/{slug}` answers `takes`: by function key, each setting it takes
(`name`, `type`, `required`, `description`). Call a function that reads, without a flow:

```
POST /v1/nodes/{nodeId}/connections/{slug}/abilities/{operation}/calls
{ "input": { "status": "open" } }   // the whole input; absent, it is called as its test is
```

It runs once on your stored credential, as a step would, and answers `answer` (the items of a
function that answers a list, else its one item), `empty` (your API answered with nothing) and `cut`
(the answer was too large to send whole). Nothing is kept. A function that sends is a 422: it is
never called here. A hidden one is a 409: show it first. A call with no answer is a 424
`CONNECTION_TEST_FAILED` with why.

On a function, `status` is its newest version's and `serves: true` says flows can use it now: a newer
version may be waiting while the earlier one still serves.

## How its calls are going

`GET /v1/nodes/{nodeId}/connections/{slug}` answers `health`: per function, its latest test
(`lastTest`: `passed`, `changed`, `failed` or `skipped`, `daily: true` for a daily test, `false`
for the test made when the function was added or its source changed; `withValues: true` when a
person's passing test from its page used values they gave; `null` when no call ever
tested it, as for a send) and how its calls in the last 24 hours ended, across every project it
serves: `answered` (the API answered, with data or with nothing) and `failed` (every
other end — refused, not found, rate limited, an error, no answer). Counts are requests, so a
list read that pages counts each page. The connection's page shows the same.

**A function that keeps failing in use is hidden.** Once a day, with the drift check (`references/connections.md`),
each shown function whose real calls over the last 7 days number at least 20, of which 95% or more
failed, is hidden: steps already using it keep running, no new step may. Its operation carries
`failingHidden` (`at`, `failed`, `total`) and a `reason`, and the project or organization holding
the connection gets the alert "Failing connected functions hidden"
(`connection-functions-hidden`). Fix the cause, then test it from its page
(`PATCH …/abilities/{operation}` with `"status": "shown"`): a passing test shows it again. This
reads only the calls already made: nothing is called or spent.

## Daily tests, if you want them

`PATCH /v1/nodes/{nodeId}/connections/{slug}/daily-tests` `{ "enabled": true, "version": … }` calls each reading
function once a day, on your key, with the source's examples and defaults — your `testInput` over
them when you showed it with one — (or `input` per operation), and
records whether the answer still has its shape. Off until you turn it on: each test is a real
request your API's account pays for. A function that sends is never tested. Beside a new shape,
the old function keeps the tests it had; the new one is tested on the new shape. A read you add
later is tested too, while they are on.
