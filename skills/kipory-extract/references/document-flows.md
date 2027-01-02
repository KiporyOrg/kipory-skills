# Document, image and audio pipelines

<!-- field-ok: textLayer — a step key in this example, not a platform field -->

Four shapes. Each starts from a file reference and ends with something a record can hold.

## A PDF becomes searchable text

```yaml
steps:
  - key: parsed
    function: pdf.parse
    with: { file: file }
  - key: textLayer
    if:
      - test: { filled: parsed.text }
        steps:
          - key: hasText
            return: { body: parsed.text }
      - test: { eq: [parsed.isEncrypted, { literal: true }] }
        steps:
          - key: locked
            fail: { code: PDF_LOCKED, message: "The file is locked." }
  - key: scan
    function: document.read-scan
    with: { file: file, languages: [en, de], maxPages: 20 }
  - key: scanned
    return: { body: scan.text }
```

`pdf.parse` gives a `kipory.PdfDocument` object: `text`, `pageCount`, the file's own `pdf*` properties,
and `isEncrypted`. The flow's output is one string, so `return` gives `parsed.text`, never the whole
object. Empty `text` is a **result**, not a failure: `isEncrypted: true` means the file was locked;
empty `text` with no flag means the pages carry no text layer — a scan. A `return` ends the flow,
so the steps below `textLayer` run only for a scan.

`document.read-scan` recognizes the words on each page, with no model call. Name the languages the
pages are in, the main one first: a wrong language gives wrong letters. One read takes up to 20
pages. While `nextCursor` is there, read again with it as `cursor`, in a `repeat` block.

**It says what it could not read.** A page with handwriting, or words too faint, has
`needsReview: true` and its `unreadAreas`; the top-level `needsReview` says whether any page has.
Send such a page, and only that one, to a vision model:

```yaml
- key: picture
  function: pdf.screenshot
  with: { file: file, page: 1 }
- key: careful
  if:
    - test: { has: picture }
      steps:
        - key: words
          function: text.generate
          with: { prompt: "Write out every word on this page. {{picture}}" }
```

`pdf.screenshot` renders the 1-indexed `page` set in `with`, the first by default. A file, or a list
of files, named in the prompt (`{{picture}}`) is attached to the model call: the placeholder renders
`""` in the prompt's text and the file goes as an attachment, so the step's model must read images
(`LLM_MODEL_LACKS_VISION` otherwise). Only a function that hands files to its model takes this —
today `text.generate`; `text.interpolate` refuses a bare file placeholder
(`INTERPOLATE_BARE_STRUCTURED_SLOT`). A page past the end **fails the function** rather than
returning empty, so check `pageCount` first. Each page is a vision model call, so cost scales with
pages rather than documents. `pdf.screenshot` may give nothing, so its readers sit inside `if` with
`{has: picture}`.

Sanitize where a prompt is assembled, not where the text is stored: the `body` a record keeps is
the plain text. `text.sanitize` takes a list of `{ id, text }` items — shape the extracted text
into one with `value.transform` — and cuts each at 4 000 characters unless `maxCharsPerItem` is
raised. `kipory-retrieve` has the full contract.

## An image becomes data

```
file ─┬─ image.metadata  → dimensions, EXIF, IPTC, XMP
      ├─ image.decode-qr → whatever a code in it encodes
      └─ image.resize    → a smaller file → text.generate (vision) → a description
```

These are independent reads of the same file, not a chain — put the ones you need in a `parallel`
block and give what each found through its `out`. Resize before any vision step: the model bills
on what it receives.

`image.metadata` does not fail on a file it downloaded. A valid image with no EXIF still returns
`dimensions`, `format` and `byteSize`; a file that is not a readable image returns `{ byteSize }`
alone; an empty object means the file could not be loaded at all, and no file gives nothing.
Branch on `dimensions` with an `if` that tests `{has: meta.dimensions}` — its absence usually means
an upload went wrong.

A photo of paper is a scan, not a picture to describe: `document.read-scan` takes the image itself,
an iPhone's HEIC too.

## An email or a zip becomes files

`email.read-file` gives a saved email's fields and only names its attachments. `file.unpack` saves
them, and takes a zip the same way:

```yaml
- key: mail
  function: email.read-file
  with: { file: file }
- key: files
  function: file.unpack
  with: { file: file }
- key: read
  each: files
  as: one
  steps:
    - key: stats
      function: file.stats
      with: { file: one }
  out: { bytes: stats.byteSize }
```

A file inside keeps its name and gets the type its bytes show, so an `if` on `one.mime` picks the
function that reads it. A zip inside the zip comes out as a zip: run `file.unpack` on it again. A
picture inside an email's text, such as a logo, is left out unless `inlinePictures: true`. More files
than `maxFiles`, more than 100 MB unpacked, or a password fails the step before a file is saved.

## Audio becomes text

```
file ─┬─ audio.metadata   → duration, codec, tags       (fast, no model)
      └─ audio.transcribe → the spoken words            (slow, a model call)
```

Read the metadata first when the duration decides anything. `audio.transcribe` waits up to ten
minutes and cannot go behind a synchronous endpoint; `kipory-expose` covers the asynchronous and
streaming shapes, and `kipory-operate` covers running it on a schedule instead.

The transcript is cached on the file, the model and the language together, so a re-run makes no
model call — the step still adds its compute time — and a changed language hint is a fresh bill.

## Rows or a text become a file, and leave by email

```yaml
- key: sheet
  function: file.write-rows
  with:
    rows: orders.records
    columns: [id, { field: customer.name, header: Customer }, total]
    name: { literal: orders }
- key: report
  function: pdf.from-markdown
  with: { text: summary, title: { literal: "This week's orders" } }
- key: send
  function: email.send
  with:
    to: member.email
    subject: { literal: "This week's orders" }
    text: { literal: "The report and the rows are attached." }
    attachments: [report, sheet]
```

- **A CSV file is two steps**: `text.csv` makes the text, `file.write-text` with `type: csv` saves it.
- **An email takes 10 files and 10 MB together**, all of the same project. Programs, scripts and web
  pages are refused (`ATTACHMENT_REFUSED`). Send a `file.download-url` link to a larger file.
- **A working file that was emailed stays 7 days**, like one a link was made to.
- **A PDF fetches nothing from the web.** Give its pictures as files in `pictures`; the text places one
  by its name, as a Markdown picture, and the rows with `[[table]]`.

## A template or a form is filled

```yaml
- key: contract
  function: document.fill-template
  with: { template: settings.contractTemplate, values: order }
- key: fields
  function: pdf.read-form
  with: { form: settings.taxForm }
- key: tax
  function: pdf.fill-form
  with: { form: settings.taxForm, values: answers, lock: true }
```

- **The template of `document.fill-template` is a normal .docx.** `{{customer.name}}` takes a value, with the look the place has
  in the file. `{{#lines}}` to `{{/lines}}` repeats what stands between for each item of a list (a whole
  table row too), or keeps it only when the value is true. A picture file among the values is put in as
  a picture.
- **The fields `pdf.fill-form` fills have names only the file knows.** Run `pdf.read-form` once and read
  `fields[].name`, `kind` and `options` before you build `values`; an object inside `values` names the
  fields below it: `address: { town }` is the field `address.town`.
- **Look for the warning `FILL_INCOMPLETE`.** The file is made, but a place had no value, the form had no
  such field, or an answer is longer than its field shows. What a field can't take at all fails the
  step (`FORM_ANSWER_REFUSED`), and so does a PDF with no fields (`FORM_HAS_NO_FIELDS`).

## Files are joined, split, packed or sent as text

- **`pdf.merge` and `file.pack` take `files`**, a list of paths; each is one file or a list of files.
- **`pdf.split` makes a file of every page**, or cuts by `pagesPerFile` or `ranges` (`["1-3", "5", "8-"]`).
  Each new file holds only its own pages, so a payslip can go to its own person.
- **`file.to-base64` is for a service that takes a file inside JSON**, up to 10 MB; where it takes a link,
  `file.download-url` is lighter.
- **`image.encode-qr` turns a link or text into a picture**: PNG for screens, SVG for print.

## A stored file is copied

**Copy a stored file with `file.copy`, never by downloading its link.** `url.fetch-as-file` refuses
the platform's own `/v1/files/raw/…` links (the API's address is private, so the SSRF guard blocks
it). `file.copy` takes the file reference itself, reads the bytes from storage and saves them as a new
file, which a record's processing flow keeps like any file it produced. It copies only files of the
run's own project, person or preview; any other fails `FILE_OUT_OF_SCOPE`, and a reference whose
file is gone fails `FILE_NOT_STORED`. The copy keeps the type stored with the bytes. So keep the
file reference on the record next to any link you make to it.

## Where these attach

The extracted text is only useful if something keeps it. The usual route needs no write step at
all: make the extraction the table's **processing flow**. Its declared output (`body`, say)
becomes the record's processed field, and `uses: { search: [{ field: body, family: processed }] }`
has the platform split and index it — `kipory-build`'s
`references/records-and-endpoints.md` has the whole document, file in and searchable text out.
File-producing steps (`pdf.screenshot`, `image.resize`, `video.screenshot`) work in a project-scoped table's processing
flow; the files they produce are project files and stay with the record. In a run with no record —
an endpoint call, a schedule, a trigger — the same steps work, and their files last only as long as
the run unless a `file.download-url` step makes a link to them (`SKILL.md`, "What will bite you").

Reach past that only when the route does not fit:

- **`record.update`** writes the text onto a record the flow did not get as its input.
- **`text.chunk`** cuts a long text into parts when a step should handle one part at a time —
  summarising a transcript part by part, say ("Splitting a long text", below). Indexing needs
  none of it: the platform splits a `search` field itself.

## Splitting a long text

`text.chunk` gives a list an `each` goes through. `by` says where it cuts:

| `by`               | Cuts                                                       | Costs        | For                                                    |
| ------------------ | ---------------------------------------------------------- | ------------ | ------------------------------------------------------ |
| `tokens` (default) | every `chunkTokens`, mid-sentence too                      | no model     | a text whose pieces are only counted or joined again   |
| `structure`        | at headings, then paragraphs, then sentences               | no model     | almost everything: articles, manuals, scraped pages    |
| `meaning`          | where the subject changes, in a text longer than one chunk | a model call | a text with no paragraphs: a transcript, a flat export |

By `structure` or `meaning`, `chunkTokens` is the longest a chunk may be, a text that fits stays
whole, and a Markdown table or fenced code block is not cut when it fits in what the overlap and
the headings in front leave of a chunk; a longer table is cut between its rows. `overlapTokens` then
carries whole sentences over, none by default. Small neighbouring sections share a chunk unless
`splitAtHeadings` says which heading level always starts a new one.

**One record per section** of a scraped page or a handbook, each knowing where it stood:

```yaml
- key: sections
  function: text.chunk
  with: { text: page.content, by: structure, splitAtHeadings: 2, details: true }
- key: saved
  each: sections
  as: section
  steps:
    - key: article
      function: record.create
      with:
        table: article
        fields:
          {
            title: { expr: '$join(section.headings, " › ")' },
            body: section.text,
            position: section.index,
          }
```

`details: true` gives each chunk as a `kipory.TextPiece`: `index`, `text`, `start`, `end`, `tokens`,
`headings` (outermost first) and, for a paged document, `pages`. Without it the list holds plain text.
A section longer than `chunkTokens` gives several chunks under the same `headings`: raise it when each
section must stay one record.

**Asking a model about each part.** `headingsInText: true` puts the headings a chunk sits under in
front of it, so a prompt over one part still says which chapter it is reading. `fitModel` sizes
chunks to half of what a model reads, in place of `chunkTokens`; the other half is for the prompt
and the answer.

**A stored file.** `text` also takes what `document.read-page` gives: one page, or a list of them in
the order they were read; pages out of order or of two documents are refused. The chunks then follow the document's own headings, `start` and `end` count in the document's
text, and a PDF's chunks name their printed pages. A PDF holds no headings, so its chunks have none:
cut it by `structure` for its sentences, or by `meaning` for its topics. Chunks never join text from
two calls, so give all the pages in one list when a section may run across them.

A text longer than `maxChunks` (30) loses its tail, and the step warns `CHUNK_CAP_HIT` with how much:
raise it for a book. An `each` goes through at most 1,000 items.

## Costs worth knowing before you build

| Step                                     | What it costs                                                                                         |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| every step that runs                     | its compute: the time it ran, to the millisecond, in the run's one compute charge (`kipory-operate`)  |
| `pdf.parse`, `*.metadata`, `file.stats`  | compute only — no model, no vendor                                                                    |
| `file.stats`                             | plus a full read of the object, because it hashes the bytes                                           |
| `*.screenshot` of a file, `image.resize` | compute, then whatever the model that reads the image costs                                           |
| `audio.transcribe`                       | a model call sized by the recording's length                                                          |
| `text.match`, `text.detect-language`     | deterministic — no model call at all                                                                  |
| `text.chunk`                             | compute only; `by: meaning` adds a model reading the text, kept unless `maxChunks` dropped some of it |

The deterministic functions are the ones to reach for first. A regex that finds invoice numbers
costs only its step fee — no model, no vendor — and is repeatable and never hallucinates; asking a
model the same question pays for the model on every run and has to be evaluated (`kipory-prove`)
to be trusted.
