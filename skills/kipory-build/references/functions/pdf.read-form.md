<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `pdf.read-form` — Read a PDF form

Read a PDF form's answers, and list its fields with their choices.

For a form someone filled in on a computer. A form filled by hand is a picture: `document.read-scan` reads it.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `file` → `kipory.PdfForm`
- **Also found as:** pdf form, form fields, filled form, application form, form answers
- **Reads:** One PDF. One locked with a password is refused. _(shape hint: `file`)_
- **Emits:** A `kipory.PdfForm`: `values`, the answers by field name, and `fields`, each with its name, kind, page and choices. A PDF that is no form gives an empty list.
- **Inputs (`with`):** `form`
- **Queue:** 1 attempt, no backoff; waits up to 3 min; cache 1 day — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

_No operator-tunable config._

## Worked example

Reads what a new member filled into a membership form.

#### A filled form

The answers stand in `values`; `fields` says what each field takes.

Reads `file` → emits `kipory.PdfForm` · 1 in → 1 out

Input:

```
membership.pdf (application/pdf)
```

Output:

```
{
  "fields": [
    { "name": "town", "page": 1, "kind": "text", "maxLength": 40, "required": true, "readOnly": false },
    { "name": "plan", "page": 1, "kind": "choice", "options": ["Single", "Family"], "required": true, "readOnly": false },
    { "name": "newsletter", "page": 1, "kind": "checkbox", "required": false, "readOnly": false }
  ],
  "values": { "town": "Haifa", "plan": "Family", "newsletter": true }
}
```
