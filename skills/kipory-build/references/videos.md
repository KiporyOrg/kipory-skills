# Making videos

`video.render` makes one MP4 from a **video design** and this run's values. The design is the look, shared by every video made from it; its **blanks** are what changes from video to video: texts, numbers, yes-or-nos, pictures, sounds and lists of these.

1. **Ask for the design in words**: `POST /v1/video-designs` with a `title`, a `request`, a `shape` (`wide`, `tall` or `square`) and `seconds`. Say in the request what changes from video to video, because that becomes the blanks. Kipory's AI writes it, draws a sample and repairs what fails. It takes minutes and costs credits.
2. **Read it until its version is `ready`**: `GET /v1/video-designs/{key}`. `blanks` says what a step fills, `sampleUrl` is the sample to look at. A `failed` version says why in `problem`.
3. **Fill it in a flow.** `with.design` is the design's key, and `with.values` holds each blank by its key: a path, `{literal: …}` or `{expr: …}`. A picture or a sound is a file. A list blank takes a list of objects with the keys of its `fields`, at most `most` of them.

- **Every blank needs a value**, except one with `optional: true`: a save that leaves one out, or names a blank the design lacks, is refused. A value that is empty or of the wrong kind when the flow runs fails the step before anything is drawn, and the failure names the blank.
- **Try your own values first**: `POST /v1/video-designs/{key}/tries`, then read the try until it is `ready`. Try the longest name and the largest number you expect. It saves nothing.
- **To change the look, ask for a new version** (`POST /v1/video-designs/{key}/versions`) and say what should change. Videos are made with the old one until `POST /v1/video-designs/{key}/use`. When the new version's `blanks` differ, change the step's `values` too.
- **The design's code is Kipory's**: it is never shown, and you can't bring your own.
- **One video is at most a minute long**, with at most 20 files. The step waits its turn, so a video can take some minutes; run it in a flow nobody waits for.
- **The video is kept with the record the run is for.** In a run with no record it goes when the run ends: save it on a record in the same flow.

## A still picture out of a video

`video.screenshot` saves one picture of a video file as an image: a cover, a preview, or what a vision model looks at. `atSeconds` is the moment, 1 unless set (a video's first picture is often black), and a moment past the end gives the last one. The video is at most 100 MB, and the picture has the video's own size: `image.resize` makes it smaller. Several moments are an `each` over a list of numbers.
