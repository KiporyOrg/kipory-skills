---
name: kipory-extract
description: Turn a file a Kipory project holds into something a flow can use — the text of a PDF, Word or PowerPoint file, the words of a scan or photo of paper (OCR), Excel and CSV rows, a saved email's fields, the files inside a zip or an email, a rendered page image, image dimensions and EXIF, a decoded QR code, an audio transcript (speech to text), a text file's contents, a signed download link, or size and hash. Also detecting a text's language and pulling regex matches out of it. Use when a flow receives a document, image or recording rather than text, when a scanned PDF yields no text, when a transcript is slow or empty, or when extracted text has to be made safe for a prompt. Not for uploading or attaching the file (kipory-data), downloading one (kipory-gather), or splitting and indexing the text (kipory-model, kipory-retrieve).
license: MIT
---

# Turn a file into something a flow can use

A file arrives as a reference, not as content — from an upload (`kipory-data`), from
`url.fetch-as-file` (`kipory-gather`), or attached to a record. Every function here takes that
reference and produces text, data or another file. None of them read a file the project does not
already hold.

**The fact most people get wrong: `pdf.parse` extracts _embedded_ text, and a scanned document has
none.** It returns a `kipory.PdfDocument` whose `text` is `""`, and a flow that treats empty as "no
content" throws away every scanned page it will ever be given. `document.read-scan` reads those pages.

## Before the first call

- **A file reference comes from somewhere.** Upload and attachment live in `kipory-data`; downloading
  from the web is `url.fetch-as-file` in `kipory-gather`. A file a caller sends as base64 inside JSON becomes one
  with `file.from-base64`; never decode a PDF or image with `$base64decode`, which reads text only.
- **Confirm each function's config live** with `GET /v1/functions/{key}`.
- **The file functions run in the ingest phase** — queued and cached on the input (a file one
  makes in a run with no record is never cached) — with
  `file.download-url` the exception, which is inline because signing a link calls nothing. How
  many attempts each makes is on its function page (the PDF, metadata and stats functions make one).
  The cache has **no expiry by default**: the same file and settings return the previous result
  indefinitely, with no model or vendor call — the step still adds its compute time
  (`kipory-operate`). Set the step's `reuseResultsForMinutes` to bound it; `0` always runs fresh.
  An eval run of a suite with `subjectUncached: true` (the default) looks nothing up and still
  stores its result (`kipory-prove`).
  The text functions further down are inline, so they have neither a queue nor a cache.

## What each one is for

| Function                | Takes                                  | Gives back                              | Reach for it when                          |
| ----------------------- | -------------------------------------- | --------------------------------------- | ------------------------------------------ |
| `document.read-page`    | TXT, Markdown, PDF, EPUB, DOCX or PPTX | ordered entries with source locations   | a long document, or citing passages        |
| `document.read-scan`    | a PDF or picture of paper              | the words, and the unread places        | the text is in the pixels                  |
| `pdf.parse`             | a PDF                                  | embedded text + properties              | the PDF was generated, not scanned         |
| `pdf.screenshot`        | a PDF                                  | one page rendered as an image file      | a model or a person has to see it          |
| `file.read-rows`        | an Excel or CSV file                   | rows by column name, with row numbers   | a table has to become records              |
| `file.read-text`        | any file                               | UTF-8 contents                          | it is text already                         |
| `email.read-file`       | an .eml or .msg file                   | sender, subject, text, attachment names | someone sends a saved email                |
| `file.unpack`           | a zip or a saved email                 | the files inside, as a list             | each file inside needs its own steps       |
| `file.write-rows`       | a list of objects                      | an Excel file                           | people want the rows in a spreadsheet      |
| `file.write-text`       | text, such as `text.csv`'s             | a CSV, text, JSON or other text file    | a text has to be downloaded or emailed     |
| `pdf.from-markdown`     | Markdown, with pictures and rows       | a PDF with a logo and page numbers      | a report, an invoice, a letter             |
| `audio.transcribe`      | audio                                  | the spoken words                        | a recording has to become searchable       |
| `audio.write-subtitles` | a speaker transcript with times        | an SRT or VTT file                      | a video needs subtitles                    |
| `audio.metadata`        | audio                                  | duration, codec, tags                   | you need length or format without decoding |
| `image.metadata`        | an image                               | dimensions, EXIF, IPTC, XMP             | when and where a photo was taken           |
| `image.resize`          | an image                               | a smaller image file                    | before a vision model, or before storing   |
| `image.decode-qr`       | an image                               | what the code encodes                   | a ticket, a label, a scanned link          |
| `file.stats`            | any file                               | size, content hash, last-modified       | de-duplicating, or detecting a change      |
| `file.download-url`     | any file                               | a signed link                           | a client has to fetch the bytes itself     |
| `file.copy`             | any file                               | a new file holding the same bytes       | a record needs its own copy of a file      |

A still from a video: `video.screenshot`. To fill or join files: `references/document-flows.md`.

## Reading a document

For a long file, start `document.read-page` with just `file`. Save the entries and `nextCursor`
together. While `done` is false, pass that cursor as `cursor` with the same file. In entry order,
join only the `text` entries without adding separators. Check `summary.coverage` on the last page
before treating the document as complete. A batch can cross printed pages.

One question decides: **is the text in the file, or in the picture?**

```
pdf.parse → text?  ── yes ──→ the flow's `body` output            (a generated PDF)
                 └─ no  ──→ document.read-scan → its `text` → the same output
```

The platform splits and indexes that output itself once the table gives it a `search` use
(`kipory-model`); the flow has no splitting or embedding step.

`pdf.parse` tells you which case you are in rather than erroring. `text` empty with `pageCount`
set is a scan; `text` empty with `isEncrypted: true` is a locked file; `text` empty with neither
means the parser could not read the file — the step warns `PDF_PARSE_FAILED`, and the empty result
is not cached, so a later run reads the file again. The warning does not fail the step: in a record's
processing flow the record still goes `ready`, with an empty body and no `statusError`, and the only
trace is a `warned` entry in that run's timeline (`GET /v1/runs/{runId}/timeline`), whose
`detail.message` says what the parser reported. To fail the
record with a reason instead, end that path in a `fail` step (`references/document-flows.md` has
the flow). Branch on the case with an `if`.

`document.read-scan` runs without a model: ten languages, up to four named at once, up to 20 pages a
read. It does not read handwriting; it **marks** a page with writing it could not turn into words
(`needsReview`, `unreadAreas`), so check that before you trust an amount or a name. For such a page,
render it with `pdf.screenshot` and let a vision model read it: one page a step, each a separate
model call with its own bill (`references/document-flows.md`).

These functions make a single attempt and wait up to three minutes. They do not retry, because a
file that failed to parse will fail again identically.

`text.compare` finds what changed between two texts, no model.

## Shaping what comes out

Three text functions matter more than their size suggests:

- **`text.sanitize`** wraps each body in a `<doc>` block carrying a nonce, so a prompt can tell the
  model that everything inside is data and not instruction. **Extracted text is untrusted** — a PDF
  someone uploaded can contain a paragraph addressed to your model. Run it through this before it
  reaches a prompt. It takes a **list** of `{ id, text }` items, not a string, and cuts each body
  at 4 000 characters unless `maxCharsPerItem` is raised — `kipory-retrieve` owns the contract,
  the nonce included.
- **`text.match`** pulls regex matches out of the text in `with.text`,
  ordered and optionally deduped. It is the cheap, deterministic alternative to asking a model for
  the invoice numbers.
- **`text.detect-language`** returns an ISO 639-1 code with no model call at all, or an empty string
  when it cannot tell — under 12 letters, or when no language leads the next clearly (`minLetters`,
  `minAccuracy`). Store the empty string honestly rather than defaulting to English. It emits no
  score, and a short, name-heavy headline can come back confidently wrong: where a wrong language
  is costly, ask a `text.decide` enum field the same question and keep the detector's answer only
  when both agree.

`text.chunk` cuts a long text into pieces for a step that handles one at a time: at headings and
paragraphs (`by: structure`), where the subject changes (`by: meaning`, a model call), or every so
many tokens. It can give each piece its headings and pages: `references/document-flows.md`,
"Splitting a long text". Indexing needs none — the platform splits a `search` field itself
(`kipory-model`).

## What will bite you

- **Working around a problem in silence.** When something on Kipory stops you — an unexpected error, a doc that said something untrue, a capability you need that is missing — file a report: `kipory-connect`, "When something stops you".
- **`file.download-url` signs a link that does not expire by default.** It grants read access to the
  object's bytes for as long as it lives, and nothing is called to create it — the link is signed
  locally, so it exists the moment the step runs. Bind its lifetime — `neverExpires: false`, and
  `ttlSeconds` (5 minutes when unset, 7 days at most) — whenever the link leaves your own system.
  A link to a run's working file is the exception: it ends with the file (below).
- **A file a step produces outside a record's processing flow is a working file.** In a run an
  endpoint, a schedule or a trigger started, `url.screenshot`, `url.fetch-as-file`, `pdf.screenshot`,
  `image.resize` and the steps that make a file hand theirs to the steps after them, and the file is
  removed when the run ends. The step that produced it then carries a `warned` entry in the run's timeline
  (`detail.kind: "file-not-kept"`); it is a statement, not a failure. Besides an
  email, a `file.download-url` step in the same run takes the file out of it, and decides how long:
  - **By default the file stays 7 days** from the moment it was produced, then a daily pass removes
    it. Its link ends with it, `neverExpires` or not, and once the file is gone the link answers
    410 `FILE_REMOVED`. The producing step carries a `warned` note
    (`detail.kind: "file-link-ends"`) with the date, and a plan warns of it first
    (`RUN_FILE_LINK_ENDS`).
  - **`keep: true` keeps it for good** in the project's files (`GET /v1/files?project=<node>`),
    charged as held storage until you `DELETE /v1/files/{id}`. Its link then never expires unless
    you set a lifetime.

  A record write (`fileIds`) does not take a working file: it is a flow's output, not an input. The
  file belongs to the signed-in person the run acts for, and to the project when there is none (an
  API key, a public endpoint, a schedule, a trigger). A failed run keeps none of its files, kept or
  not. To keep a file with a record, produce it in that table's processing flow: it stays with the
  record. A preview's files live 7 days.

- **Copy a stored file with `file.copy`**, never by downloading its link: `url.fetch-as-file` refuses
  the platform's own links. Making and emailing files: `references/document-flows.md`.
- **`file.read-text` cuts a long text, and fails only on a file over its size cap.** One step value
  holds 500,000 characters: a longer text is cut there, ends in `[TRUNCATED]`, and the run carries a
  warning but succeeds. Read a long document in pages with `document.read-page` instead.
- **A spreadsheet's cell comes as the file holds it.** A price typed as text in Excel is text, and every
  value of a CSV file is: turn it into a number in the flow, with the decimal comma in mind.
- **An old `.xls`, `.doc` or `.ppt` file is refused.** Ask for the file saved as `.xlsx`, `.docx` or
  `.pptx`.
- **`file.stats` downloads the object to hash it.** It is not a metadata peek; it costs a read of the
  whole file. Use it when the hash is the point, not as a cheap existence check.
- **`image.metadata` does not fail on a corrupt image.** It comes back with `byteSize` and nothing
  else, while a valid image with no EXIF still reports `dimensions`, `format` and `byteSize`. Branch
  on `dimensions` being present to tell "not a readable image" from "no camera metadata".
- **`audio.transcribe` waits up to ten minutes.** It is the longest-running function here by a wide
  margin, and a synchronous endpoint sitting in front of it will time out long before it finishes.
  Put transcription behind an asynchronous endpoint or a schedule — see `kipory-expose`.
- **A transcript is cached on the file, the model and the language together.** Changing the language
  hint re-transcribes from scratch and bills again.
- **`image.decode-qr` returns only web links unless `requireUrl` is turned off.** A QR code carrying
  a plain payload — a ticket id, a serial — comes back empty until you say so.
- **Every metadata function returns independently optional fields.** An audio file with no tags still
  reports its length; a photo stripped of EXIF still reports its dimensions. Branch on the field you
  need, never on the object being non-empty.
- **Resize before a vision model, not after.** The model bills on what you send it, and a phone
  photo is several times larger than any vision step needs.

## References

| File                           | What it answers                                                     |
| ------------------------------ | ------------------------------------------------------------------- |
| `references/document-flows.md` | the PDF, scan, image, email, zip and audio pipelines, making a file |

Per-function config tables live with the function catalog in `kipory-build`.

## Then

`kipory-data` for how a file got here — uploading, attaching to a record, and what the project
already holds. `kipory-gather` when the file has to be downloaded first. `kipory-model` to make the
extracted text searchable (a `search` use on the processed field), then `kipory-retrieve` to answer
from it. `kipory-build` for the flow, and for the branch that decides which extraction path a file
takes. `kipory-operate` for what a vision or transcription step cost. `kipory-diagnose` when a step produced empty output and you need
to see what it actually emitted.
