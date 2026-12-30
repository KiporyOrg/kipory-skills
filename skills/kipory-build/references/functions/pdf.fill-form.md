<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `pdf.fill-form` — Fill a PDF form

Write answers into the fields of a PDF form, in any language.

For official forms and applications. `pdf.read-form` lists a form's fields and what each one takes.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `idempotent-side-effect`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `may-repeat` — A new run that keeps the record's files saves this file again under the new attempt's key.
- **Not undone when a run fails:** `file` — The file's bytes are stored while the step runs. A later attempt of the run stores them again under its own key; a file no record keeps is removed by the platform later. Doing it twice is not harmless; a failed run lists it in `closing.unstagedEffects`.
- **I/O:** `file` → `file`
- **Also found as:** pdf form, fill in a form, application form, tax form, government form, form fields
- **Reads:** One PDF with form fields. A text field takes a text or number, a box true or false, a choice one of its options. _(shape hint: `file`)_
- **Emits:** A `FileRef` for the filled PDF, saved to storage. An answer the field can't take fails the step (`FORM_ANSWER_REFUSED`); one the form has no field for only warns.
- **Inputs (`with`):** `form`
- **Queue:** 2 attempts, exponential from 1 s; waits up to 3 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `values` | union | yes | — | An object: each answer under its field's name in the form. |
| `lock` | boolean | no | `false` | Make the answers part of the page, so nobody can edit them. |
| `name` | union | no | — | The new file's name; unset, the form's own. |

### `values` — one of

- `string`
- `number`
- `boolean`

**An object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**An object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

### `name` — one of

- `string`
- `number`
- `boolean`

**An object with `literal`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `literal` | any | yes | — |  |

**An object with `expr`**

| Member | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `expr` | string | yes | — |  |

## Worked example

Fills a membership form with what a new member told the site.

#### A membership form

The name and town stand in their fields, the newsletter box is ticked, and nobody can change them any more.

Reads `file` → emits `file` · 1 in → 1 out

Step settings (`with`):

```json
{
  "values": "answers",
  "lock": true
}
```

Input:

```
membership.pdf (application/pdf)
```

Output:

```
{
  "key": "files/project/prj_ck.../runs/run_ck.../pdf-3f8c1a2b.pdf",
  "name": "membership.pdf",
  "mime": "application/pdf"
}
```
