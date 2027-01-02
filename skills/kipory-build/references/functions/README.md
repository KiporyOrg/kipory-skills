<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# Function catalog

147 customer functions, one page each, listed under the group the catalog files them in. An action in a flow is one of these plus its config. `GET /v1/functions` lists 25 more, marked `run.platformOnly: true`: `changing.brief`, `changing.check`, `description.brief`, `description.brief-flow`, `description.check-flow`, `description.plan`, `description.repair-flow`, `description.write`, `description.write-flow`, `diagnosing.brief`, `diagnosing.check`, `explaining.brief`, `explaining.plan`, `explaining.write`, `making.brief`, `making.check`, `making.write`, `placing.brief`, `placing.plan`, `placing.write`, `story.ask`, `story.plan`, `story.write`, `suggesting.brief`, `suggesting.write`. They run only inside the platform's own flows; a project flow naming one is refused at save, so they have no page here. Confirm the key against `GET /v1/functions` on your deployment before you author an action — the catalog's `version` this was generated from is in kipory-connect/references/versions.md; if the live one differs, the live one wins.

Each line carries the function's phase, then what an action on it spends:

- `ingest` (96) — the heavy, paid, IO-bound actions: cached, retried, and run inside the run that waits on them.
- `inline` (46) — runs synchronously inside the flow engine, in order.
- `control` (5) — steers the run rather than carrying data: branch, fan out, merge, call a sub-flow.
- vendor key — spends a vendor credential: the project's own from its secrets, or the platform's.
- model — calls an AI model.
- model (when it embeds) — calls an embedding model only on a run that has text to embed; the function's page says when.

## Ask a model (`ai`, 6)

_Model calls. Paid; the answer is cached unless told not to._

- [`text.decide`](text.decide.md) — Answer questions with AI · `ingest` · model · `any` → `the step's outputSchema`
- **Generate text** — Prose, a summary or a structured value from a prompt; reads images too
  - [`text.generate`](text.generate.md) — Generate text · `ingest` · model · `any+` → `the step's outputSchema`
  - [`text.generate-later`](text.generate-later.md) — Generate text later · `inline` · model · `any+` → `kipory.LaterQuestion`
- [`text.rerank`](text.rerank.md) — Rank by relevance · `ingest` · vendor key · model · `a question + documents` → `kipory.RerankHit[]`
- [`audio.transcribe`](audio.transcribe.md) — Transcribe audio · `ingest` · model · `file` → `string`
- [`image.generate`](image.generate.md) — Generate an image · `ingest` · model · `any+` → `file`

## Shape values and text (`values`, 12)

_Most value logic is an expression in any setting._

- **Reshape a value** — One expression (transform), one per field (build), or join lists; a signed token
  - [`list.concat`](list.concat.md) — Join into one list · `inline` · `list+` → `a list of the first input's element type`
  - [`value.build`](value.build.md) — Build a value field by field · `inline` · `any+` → `object`
  - [`value.sign-token`](value.sign-token.md) — Sign a token · `inline` · `claims` → `string`
  - [`value.transform`](value.transform.md) — Reshape values · `inline` · `any+` → `object`
- [`text.interpolate`](text.interpolate.md) — Fill a template · `inline` · `any+` → `string`
- **Work on text** — Split, match, compare two versions, detect language, sanitize, CSV; hash or sign a text
  - [`text.chunk`](text.chunk.md) — Split text into chunks · `inline` · model · `string | kipory.DocumentPage | kipory.DocumentPage[]` → `string[]`
  - [`text.compare`](text.compare.md) — Compare two texts · `inline` · `two texts` → `kipory.TextComparison`
  - [`text.csv`](text.csv.md) — Make CSV text · `inline` · `list` → `CSV text`
  - [`text.detect-language`](text.detect-language.md) — Detect language · `inline` · `string` → `string`
  - [`text.hash`](text.hash.md) — Hash a text · `inline` · `string` → `string`
  - [`text.match`](text.match.md) — Pull out matching text · `inline` · `string+` → `string[]`
  - [`text.sanitize`](text.sanitize.md) — Make text safe for a prompt · `inline` · `any+` → `object`

## Web and maps (`web`, 14)

_Read public pages, search the web, look up places. Can be slow and cost money._

- **Read a web page** — Raw JSON, text or a feed (fetch); a rendered page (scrape); its head (metadata); a picture; its file
  - [`text.extract-article`](text.extract-article.md) — Extract the article from a page · `ingest` · `string` → `kipory.Article`
  - [`url.fetch`](url.fetch.md) — Fetch text from a web address · `ingest` · `string` → `string`
  - [`url.fetch-as-file`](url.fetch-as-file.md) — Fetch a web address as a file · `ingest` · `string` → `file`
  - [`url.metadata`](url.metadata.md) — Fetch a page's title and preview · `ingest` · `string` → `kipory.UrlMeta`
  - [`url.read-article`](url.read-article.md) — Read an article · `control` · `string` → `url.ReadArticle`
  - [`url.scrape`](url.scrape.md) — Fetch a web page · `ingest` · vendor key · `string` → `kipory.ScrapedPage`
  - [`url.screenshot`](url.screenshot.md) — Take a page screenshot · `ingest` · vendor key · `string` → `file`
- [`web.search`](web.search.md) — Search the web · `ingest` · vendor key · `string` → `kipory.WebSearchResults`
- **Site figures and reviews** — Top sites; one site's visits and search figures; what people say about a company or app
  - [`web.rankings`](web.rankings.md) — Fetch top websites · `ingest` · vendor key · `string` → `kipory.TopSiteRanking`
  - [`web.traffic`](web.traffic.md) — Fetch website traffic · `ingest` · vendor key · `string` → `kipory.SiteTrafficMetrics`
- **Places** — Find places or hotels, a listing, its reviews; coordinates to a city
  - [`location.resolve`](location.resolve.md) — Find a place from a map point · `ingest` · `kipory.Location` → `kipory.Place`
  - [`place.details`](place.details.md) — Fetch a place · `ingest` · vendor key · `string` → `kipory.PlaceCard`
  - [`place.reviews`](place.reviews.md) — Fetch place reviews · `ingest` · vendor key · `string` → `kipory.PlaceReviews`
  - [`place.search`](place.search.md) — Search for places · `ingest` · vendor key · `string` → `kipory.PlaceCard[]`

## Social and channels (`social`, 51)

_Public accounts, posts, comments and ads on a network. Paid, cached. Pick a family, then a network._

- **Posts of an account** — Recent posts of one account, page or channel
  - [`facebook.posts`](facebook.posts.md) — Fetch a Facebook page's posts · `ingest` · vendor key · `string` → `kipory.SocialPost[]`
  - [`instagram.posts`](instagram.posts.md) — Fetch an Instagram account's posts · `ingest` · vendor key · `string` → `kipory.SocialPost[]`
  - [`linkedin.posts`](linkedin.posts.md) — Fetch a LinkedIn company's posts · `ingest` · vendor key · `string` → `kipory.SocialPost[]`
  - [`reddit.posts`](reddit.posts.md) — Fetch a subreddit's posts · `ingest` · vendor key · `string` → `kipory.SocialPost[]`
  - [`threads.posts`](threads.posts.md) — Fetch a Threads account's posts · `ingest` · vendor key · `string` → `kipory.SocialPost[]`
  - [`tiktok.posts`](tiktok.posts.md) — Fetch a TikTok account's videos · `ingest` · vendor key · `string` → `kipory.SocialPost[]`
  - [`x.posts`](x.posts.md) — Fetch X posts · `ingest` · vendor key · `string` → `kipory.XPost[]`
  - [`youtube.posts`](youtube.posts.md) — Fetch a YouTube channel's videos · `ingest` · vendor key · `string` → `kipory.SocialPost[]`
- **One post** — One post, reel or video by its link
  - [`instagram.post`](instagram.post.md) — Fetch an Instagram post · `ingest` · vendor key · `string` → `kipory.SocialPost`
  - [`linkedin.post`](linkedin.post.md) — Fetch a LinkedIn post · `ingest` · vendor key · `string` → `kipory.SocialPost`
  - [`reddit.post`](reddit.post.md) — Fetch a Reddit post · `ingest` · vendor key · `string` → `kipory.SocialPost`
  - [`threads.post`](threads.post.md) — Fetch a Threads post · `ingest` · vendor key · `string` → `kipory.SocialPost`
  - [`tiktok.post`](tiktok.post.md) — Fetch a TikTok video · `ingest` · vendor key · `string` → `kipory.SocialPost`
  - [`youtube.video`](youtube.video.md) — Fetch a YouTube video · `ingest` · vendor key · `string` → `kipory.YoutubeVideo`
- **One profile** — Account details and counts
  - [`facebook.page`](facebook.page.md) — Fetch a Facebook page · `ingest` · vendor key · `string` → `kipory.FacebookPage`
  - [`instagram.profile`](instagram.profile.md) — Fetch an Instagram profile · `ingest` · vendor key · `string` → `kipory.SocialProfile`
  - [`linkedin.company`](linkedin.company.md) — Fetch a LinkedIn company page · `ingest` · vendor key · `string` → `kipory.SocialProfile`
  - [`linkedin.profile`](linkedin.profile.md) — Fetch a LinkedIn profile · `ingest` · vendor key · `string` → `kipory.SocialProfile`
  - [`threads.profile`](threads.profile.md) — Fetch a Threads profile · `ingest` · vendor key · `string` → `kipory.SocialProfile`
  - [`tiktok.profile`](tiktok.profile.md) — Fetch a TikTok profile · `ingest` · vendor key · `string` → `kipory.SocialProfile`
  - [`x.profile`](x.profile.md) — Fetch an X profile · `ingest` · vendor key · `string` → `kipory.SocialProfile`
  - [`youtube.channel`](youtube.channel.md) — Fetch a YouTube channel · `ingest` · vendor key · `string` → `kipory.YoutubeChannel`
- **Followers and audience** — Who follows, whom it follows, where they are
  - [`tiktok.audience`](tiktok.audience.md) — Fetch a TikTok account's audience · `ingest` · vendor key · `string` → `kipory.SocialAudience`
  - [`tiktok.followers`](tiktok.followers.md) — Fetch a TikTok account's followers · `ingest` · vendor key · `string` → `kipory.SocialProfile[]`
  - [`tiktok.following`](tiktok.following.md) — Fetch who a TikTok account follows · `ingest` · vendor key · `string` → `kipory.SocialProfile[]`
- **Comments** — Comments on a post or video
  - [`instagram.comments`](instagram.comments.md) — Fetch an Instagram post's comments · `ingest` · vendor key · `string` → `kipory.SocialComment[]`
  - [`reddit.comments`](reddit.comments.md) — Fetch a Reddit post's comments · `ingest` · vendor key · `string` → `kipory.SocialComment[]`
  - [`tiktok.comments`](tiktok.comments.md) — Fetch a TikTok video's comments · `ingest` · vendor key · `string` → `kipory.SocialComment[]`
  - [`youtube.comments`](youtube.comments.md) — Fetch a YouTube video's comments · `ingest` · vendor key · `string` → `kipory.SocialComment[]`
- **Search a network** — Posts or accounts matching words
  - [`instagram.search`](instagram.search.md) — Search Instagram posts · `ingest` · vendor key · `string` → `kipory.SocialPost[]`
  - [`instagram.search-profiles`](instagram.search-profiles.md) — Search Instagram accounts · `ingest` · vendor key · `string` → `kipory.SocialProfile[]`
  - [`reddit.search`](reddit.search.md) — Search Reddit posts · `ingest` · vendor key · `string` → `kipory.SocialPost[]`
  - [`threads.search`](threads.search.md) — Search Threads posts · `ingest` · vendor key · `string` → `kipory.SocialPost[]`
  - [`tiktok.search`](tiktok.search.md) — Search TikTok videos · `ingest` · vendor key · `string` → `kipory.SocialPost[]`
  - [`youtube.search`](youtube.search.md) — Search YouTube videos · `ingest` · vendor key · `string` → `kipory.SocialPost[]`
- **Transcripts** — Spoken words in a video
  - [`instagram.transcript`](instagram.transcript.md) — Fetch an Instagram transcript · `ingest` · vendor key · `string` → `string`
  - [`tiktok.transcript`](tiktok.transcript.md) — Fetch a TikTok transcript · `ingest` · vendor key · `string` → `string`
  - [`x.transcript`](x.transcript.md) — Fetch an X transcript · `ingest` · vendor key · `string` → `string`
  - [`youtube.transcript`](youtube.transcript.md) — Fetch a YouTube transcript · `ingest` · vendor key · `string` → `string`
- **Ad libraries** — A company's or a keyword's ads, or one ad
  - [`facebook.ad`](facebook.ad.md) — Fetch a Facebook ad · `ingest` · vendor key · `string` → `kipory.SocialAd`
  - [`facebook.ads`](facebook.ads.md) — Fetch Facebook ads · `ingest` · vendor key · `string` → `kipory.SocialAd[]`
  - [`google.ad`](google.ad.md) — Fetch a Google ad · `ingest` · vendor key · `string` → `kipory.SocialAd`
  - [`google.ads`](google.ads.md) — Fetch Google ads · `ingest` · vendor key · `string` → `kipory.SocialAd[]`
  - [`linkedin.ad`](linkedin.ad.md) — Fetch a LinkedIn ad · `ingest` · vendor key · `string` → `kipory.SocialAd`
  - [`linkedin.ads`](linkedin.ads.md) — Fetch LinkedIn ads · `ingest` · vendor key · `string` → `kipory.SocialAd[]`
  - [`tiktok.ads`](tiktok.ads.md) — Fetch TikTok ads · `ingest` · vendor key · `string` → `kipory.SocialAd[]`
- [`youtube.trending`](youtube.trending.md) — Fetch trending YouTube channels · `ingest` · vendor key · `string` → `kipory.YoutubeTrendingChannels`
- **Telegram channels** — Find, look up, watch or unwatch one
  - [`source.unwatch`](source.unwatch.md) — Stop watching a source · `inline` · `channel and holder` → `kipory.SourceUnwatch`
  - [`source.watch`](source.watch.md) — Watch a source · `inline` · `channel and holder` → `kipory.SourceWatch`
  - [`telegram.resolve-channel`](telegram.resolve-channel.md) — Fetch a Telegram channel · `ingest` · `string` → `kipory.TelegramChannelResolution`
  - [`telegram.search-channels`](telegram.search-channels.md) — Search Telegram channels · `ingest` · vendor key · `string` → `kipory.TelegramChannelSearchResults`

## Files (`files`, 30)

_What a file holds, a new file from it, or a link to it._

- **Read a file** — Words or rows of a document, scan, sheet or email; a PDF form; QR codes; any file as base64
  - [`document.read-page`](document.read-page.md) — Read a document page · `ingest` · `file` → `kipory.DocumentPage`
  - [`document.read-scan`](document.read-scan.md) — Read text from a scan · `ingest` · `file` → `kipory.ScannedText`
  - [`email.read-file`](email.read-file.md) — Read a saved email · `ingest` · `file` → `kipory.EmailFile`
  - [`file.read-rows`](file.read-rows.md) — Read rows from a spreadsheet · `ingest` · `file` → `kipory.TableRows`
  - [`file.read-text`](file.read-text.md) — Read a text file · `ingest` · `file` → `string`
  - [`file.to-base64`](file.to-base64.md) — Write a file as text · `ingest` · `file` → `string`
  - [`image.decode-qr`](image.decode-qr.md) — Scan QR codes · `ingest` · `file` → `string[]`
  - [`pdf.parse`](pdf.parse.md) — Extract text from a PDF · `ingest` · `file` → `kipory.PdfDocument`
  - [`pdf.read-form`](pdf.read-form.md) — Read a PDF form · `ingest` · `file` → `kipory.PdfForm`
- **File details** — Size, hash, dates; image size and EXIF; audio length and tags
  - [`audio.metadata`](audio.metadata.md) — Extract audio details · `ingest` · `file` → `kipory.AudioMetadata`
  - [`file.stats`](file.stats.md) — Extract file details · `ingest` · `file` → `kipory.FileStats`
  - [`image.metadata`](image.metadata.md) — Extract image details · `ingest` · `file` → `kipory.FileMetadata`
- **Make a file** — Excel, CSV or PDF; a QR code, the files inside a zip or email, a smaller image, a copy
  - [`audio.write-subtitles`](audio.write-subtitles.md) — Make a subtitle file · `ingest` · `object` → `file`
  - [`file.copy`](file.copy.md) — Copy a file · `ingest` · `file` → `file`
  - [`file.from-base64`](file.from-base64.md) — Save base64 content as a file · `ingest` · `string` → `file`
  - [`file.unpack`](file.unpack.md) — Unpack a zip or an email · `ingest` · `file` → `file[]`
  - [`file.write-rows`](file.write-rows.md) — Make an Excel file · `ingest` · `list` → `file`
  - [`file.write-text`](file.write-text.md) — Save text as a file · `ingest` · `string` → `file`
  - [`image.encode-qr`](image.encode-qr.md) — Make a QR code · `ingest` · `string` → `file`
  - [`image.resize`](image.resize.md) — Resize an image · `ingest` · `file` → `file`
  - [`pdf.from-markdown`](pdf.from-markdown.md) — Make a PDF · `ingest` · `string` → `file`
  - [`pdf.screenshot`](pdf.screenshot.md) — Save a PDF page as an image · `ingest` · `file` → `file`
  - [`video.render`](video.render.md) — Make a video · `ingest` · `any+` → `file`
  - [`video.screenshot`](video.screenshot.md) — Save a picture from a video · `ingest` · `file` → `file`
- **Fill in a file** — A Word template with {{places}}, or a PDF form with fields
  - [`document.fill-template`](document.fill-template.md) — Fill a Word template · `ingest` · `file` → `file`
  - [`pdf.fill-form`](pdf.fill-form.md) — Fill a PDF form · `ingest` · `file` → `file`
- **Join and split files** — Several PDFs into one, one PDF into several, or files into a zip
  - [`file.pack`](file.pack.md) — Make a zip · `ingest` · `file` → `file`
  - [`pdf.merge`](pdf.merge.md) — Join PDFs into one · `ingest` · `file` → `file`
  - [`pdf.split`](pdf.split.md) — Split a PDF · `ingest` · `file` → `file[]`
- [`file.download-url`](file.download-url.md) — Create a download link · `inline` · `file` → `string`

## Records (`records`, 17)

_Read and change the project's records: their fields, links and shares. Tagging is in Vocabularies._

- **Read records** — By id (read), or by fields, terms, links, meaning or a table's query (query)
  - [`record.query`](record.query.md) — Query records · `inline` · model (when it embeds) · `the values its clauses compare against` → `kipory.RecordQueryPage`
  - [`record.read`](record.read.md) — Read records · `inline` · `any+` → `kipory.RecordRead[]`
- **Count and total** — Count, sum, average, group by
  - [`record.aggregate`](record.aggregate.md) — Total records · `inline` · `the values its clauses compare against` → `kipory.RecordAggregate`
  - [`record.count`](record.count.md) — Count records · `inline` · `user id` → `number`
- **Change records** — Create, update, delete, add history events, merge a duplicate
  - [`record.append`](record.append.md) — Add events to a record · `inline` · `record id + event(s)` → `string`
  - [`record.create`](record.create.md) — Create a record · `inline` · `submission object` → `kipory.RecordCreate`
  - [`record.delete`](record.delete.md) — Delete records · `inline` · `record id list` → `boolean`
  - [`record.merge`](record.merge.md) — Merge records · `inline` · `two record ids` → `kipory.RecordMerge`
  - [`record.update`](record.update.md) — Update a record · `inline` · `record slot + data/derived patches` → `boolean`
- **Links** — Link, unlink, read links, count links
  - [`record.link-assert`](record.link-assert.md) — Link two records · `inline` · `string, string` → `kipory.RelationAssertion`
  - [`record.link-counts`](record.link-counts.md) — Count a record's links · `inline` · `record ids` → `kipory.RecordLinkCount[]`
  - [`record.link-retract`](record.link-retract.md) — Remove a link · `inline` · `string, string` → `kipory.RelationRetraction`
  - [`record.links`](record.links.md) — Read a record's links · `inline` · `string` → `kipory.RecordLink[]`
- **Sharing** — Share, list shares, stop sharing
  - [`record.grant`](record.grant.md) — Share a record · `inline` · `string, string` → `boolean`
  - [`record.revoke`](record.revoke.md) — Stop sharing a record · `inline` · `string, string` → `boolean`
  - [`record.shares`](record.shares.md) — List a record's shares · `inline` · `string` → `kipory.RecordShare[]`
- [`record.enqueue-process`](record.enqueue-process.md) — Queue for processing · `inline` · `record id` → `boolean`

## Vocabularies (`vocabularies`, 3)

_Tag records with terms and read by them._

- [`record.tag`](record.tag.md) — Tag a record · `inline` · `record id + terms` → `boolean`
- [`term.list`](term.list.md) — List a vocabulary's terms · `inline` · `a vocabulary` → `kipory.Term[]`
- [`term.search`](term.search.md) — Search terms by meaning · `inline` · model (when it embeds) · `phrase + vocabulary` → `kipory.TermHit[]`

## Run (`run`, 11)

_Call another flow, start more runs, tell the client, check the caller. Branching and loops are steps._

- [`flow.invoke`](flow.invoke.md) — Run another flow · `control` · `the values its inputs read` → `the called flow's outputs`
- **Start more runs** — The next page in a new run; one run per person
  - [`flow.continue`](flow.continue.md) — Continue with the next page · `inline` · `cursor and inputs` → `kipory.ContinueResult`
  - [`flow.start-per-person`](flow.start-per-person.md) — Start a flow for each person · `inline` · `people and inputs` → `kipory.PeopleStartResult`
- **Wait, then go on** — Until a time, a person's answer or another flow's call
  - [`flow.wait`](flow.wait.md) — Wait, then go on · `control` · `until and wakeName` → `kipory.WaitResult`
  - [`flow.wake`](flow.wake.md) — Wake waiting flows · `inline` · `the name and data` → `kipory.WakeSent`
  - [`person.ask`](person.ask.md) — Ask a person · `control` · `the question and its values` → `kipory.PersonAnswer`
- **Give an agent a job** — One of the project's agents works on it, after the run or while it waits
  - [`agent.ask`](agent.ask.md) — Ask an agent, and wait · `control` · `a task and values` → `kipory.AgentAnswer`
  - [`agent.start`](agent.start.md) — Give an agent a job · `inline` · `a task and values` → `kipory.AgentJob`
- [`event.emit`](event.emit.md) — Send an event · `inline` · `event payload` → `nothing`
- **Check a call's signature** — Verify a webhook's signature; 401 when wrong
  - [`request.verify-signature`](request.verify-signature.md) — Check a call's signature · `inline` · `signed text` → `boolean`
  - [`value.read-token`](value.read-token.md) — Check and read a token · `inline` · `token` → `object`

## Send (`send`, 3)

_Reach a person or a system. Emails, notifications and requests leave once the run is saved._

- **Message a person** — An email or a phone notification
  - [`email.send`](email.send.md) — Send an email · `inline` · `to, subject, text` → `string`
  - [`push.send`](push.send.md) — Send a push notification · `inline` · `people and text` → `kipory.PushSendResult`
- [`url.send`](url.send.md) — Send a request · `inline` · `string` → `boolean`

## Services (`services`, 0)

_An outside service's own functions, one family each._

Every service with its account and price, shared-function vendors too: `kipory services`. A service's functions, own and shared, each with what it needs: `kipory services <slug>`, or `kipory find "<what>"`. Nothing is turned on first: a step on one this project cannot run yet still plans, with a warning naming what to set up.
