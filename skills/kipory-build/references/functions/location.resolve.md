<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `location.resolve` — Find a place from a map point

Turn a map point into a place: city, region, and country.

A point it cannot place comes back empty. Answers are cached, so repeats are free.

- **Origin:** `ability`
- **Group:** web · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `kipory.Location` → `kipory.Place`
- **Also found as:** reverse geocode, coordinates to place, latitude longitude, gps
- **Reads:** One `kipory.Location` — a latitude and a longitude, and nothing else. Coordinates it cannot use come back empty without a call. _(shape hint: `object`)_
- **Emits:** A `kipory.Place`, every field optional as coverage varies. Nothing when no place is known at the point; a failed lookup throws, so the step fails rather than reporting a blank.
- **Inputs (`with`):** `location`
- **External dependency:** OpenStreetMap — Reverse-geocodes through Nominatim, the public OpenStreetMap endpoint: free, no key, one request a second per environment (best effort: while the limiter is down, requests go through). Answers are cached per coordinate, so repeats cost nothing. Place data © OpenStreetMap contributors, under the ODbL: credit it where you show it.
- **Rate limit:** 60 per min in bucket `location.resolve`, counted per project
- **Queue:** 2 attempts, exponential from 5 s; waits up to 1 min; cache 7 days — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh); an answer that brought nothing (empty, not found, private) is kept 1 hour at most, and one Kipory could not read is never kept

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `language` | string, at least 2 characters | no | `"en"` | Language tag for place names, like `en`, or a priority list. ⚠️ Changing this makes the next run fetch every place again. |
| `fields` | string[], at least 1 item | no | — | Keep only these fields of each item (top-level names of its type). Absent: every field. |

## Worked example

Turns one pair of coordinates into a place. Repeated coordinates are answered from cache.

#### A city

Urban coordinate — the lookup returns the full quartet (city, region, country, formatted address).

Reads `kipory.Location` → emits `kipory.Place` · 1 in → 1 out

Input:

```
{
  "lat": 37.8199,
  "lng": -122.4783
}
```

Output:

```
{
  "city": "San Francisco",
  "region": "California",
  "country": "US",
  "formatted": "Golden Gate Bridge, San Francisco, CA, USA"
}
```

#### A remote spot

A remote coordinate with no city or region known — only the country and a formatted name come back.

Reads `kipory.Location` → emits `kipory.Place` · 1 in → 1 out

Input:

```
{
  "lat": -75.2509,
  "lng": -0.0714
}
```

Output:

```
{
  "country": "AQ",
  "formatted": "Antarctica"
}
```
