<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `pdf.parse` — Extract text from a PDF

Pull the text and document details out of a PDF.

A scan gives empty text: `document.read-scan` reads those. A locked file is flagged, and non-PDFs fail.

- **Group:** files · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `file` → `kipory.PdfDocument`
- **Also found as:** read a pdf, pdf text, parse pdf, pdf to text
- **Reads:** One PDF file. A non-PDF mime fails rather than being guessed at — route them elsewhere upstream. _(shape hint: `file`)_
- **Emits:** A `kipory.PdfDocument`. Empty text: with `pageCount`, a scan; with `isEncrypted`, locked; with neither, unreadable, missing or past its limits — warns `PDF_PARSE_FAILED`, uncached. No file named: empty, no warning.
- **Softens these failures:** `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Inputs (`with`):** `file`
- **Queue:** 1 attempt, no backoff; waits up to 3 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `maxPages` | integer, more than 0 | no | — | Read text from this many first pages; empty means all. |

## Worked example

One pass over the file gives both its text and its metadata. The variants show a text PDF, a scan, and a locked one.

#### A research paper

A PDF with a real text layer: the prose, the page count and the metadata come out of one pass.

Reads `file` → emits `kipory.PdfDocument` · 1 in → 1 out

Input:

```
papers/attention-is-all-you-need.pdf (application/pdf)
```

Output:

```
{
  "text": "Attention Is All You Need\n\nAbstract\nThe dominant sequence transduction models are based on complex recurrent or convolutional neural networks...",
  "pageCount": 15,
  "pdfTitle": "Attention Is All You Need",
  "pdfAuthor": "Ashish Vaswani et al.",
  "pdfSubject": "Neural Information Processing Systems",
  "pdfKeywords": ["attention", "transformer", "sequence-to-sequence"],
  "pdfCreator": "LaTeX with hyperref",
  "pdfProducer": "pdfTeX-1.40.21",
  "pdfCreatedAt": "2017-06-12T18:43:00.000Z",
  "pdfModifiedAt": "2023-08-02T14:01:11.000Z",
  "pdfVersion": "1.5"
}
```

#### A scanned PDF

A scan has no text layer, so the text is empty — the page count and metadata still come through.

Reads `file` → emits `kipory.PdfDocument` · 1 in → 1 out

Input:

```
scans/legal/contract-2024-signed.pdf (application/pdf)
```

Output:

```
{
  "text": "",
  "pageCount": 12,
  "pdfProducer": "Canon iR-ADV C5560"
}
```

#### A locked PDF

A locked file cannot be read. The flag distinguishes that from an ordinary empty result.

Reads `file` → emits `kipory.PdfDocument` · 1 in → 1 out

Input:

```
contracts/nda-locked.pdf (application/pdf)
```

Output:

```
{
  "text": "",
  "isEncrypted": true
}
```
