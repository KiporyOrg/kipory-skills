<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `audio.transcribe` — Transcribe audio

Turn speech in an audio file into text.

Leaving the model empty uses the project's transcription setting. The same file, model and language reuse the previous transcript.

- **Group:** ai · **Phase:** `ingest` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `file` → `string`
- **Also found as:** speech to text, transcription, voice to text, dictation, subtitles
- **Reads:** One audio file. A non-audio mime fails, and a file over the size cap is refused before anything is sent. _(shape hint: `file`)_
- **Emits:** The spoken words as plain text. Empty when there is no file. The same file, model and language reuse the previous transcript.
- **Softens these failures:** `error` — the step does not fail: the run's warnings carry the code with the step's key, and the step may give nothing (`checking.md` §6).
- **Inputs (`with`):** `audio`
- **External dependency:** a model provider — Whichever provider hosts the transcription model this step is set to. The key is resolved per model, so changing the model can change which key it needs.
- **Rate limit:** 50 per min in bucket `audio.transcribe`, counted per project
- **Queue:** 2 attempts, exponential from 2 s; waits up to 10 min; cache no expiry — the function's default; a step replaces it with `reuseResultsForMinutes` (`0` always fetches fresh)

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `model` | string | no | `""` | Which model transcribes; empty uses the project's transcription setting. |
| `language` | string, at least 2 characters, at most 5 characters | no | — | Language code such as `en`; empty means detect it automatically. |
| `maxBytes` | integer, more than 0, at most 100000000, in bytes | no | `25000000` | Largest file to send, in bytes; bigger files are refused. |

## Worked example

Audio in, text out. Video has to be converted first. No file gives an empty text; a file that is no audio fails the step.

#### A voice memo

A short personal recording. The language is detected for you.

Reads `file` → emits `string` · 1 in → 1 out

Input:

```
memos/2026-05-09-followup.m4a (audio/mp4)
```

Output:

```
Quick note before I forget — call Sasha back about the Tuesday slot,
ping the design team about the new onboarding flow, and book the
flight to Berlin for the conference. That's it.
```

#### A podcast clip

A recording with two speakers. Both are transcribed; telling them apart is a later step's job.

Reads `file` → emits `string` · 1 in → 1 out

Input:

```
podcasts/episode-42-clip.mp3 (audio/mpeg)
```

Output:

```
So the question I keep coming back to is: are we measuring the
right thing? Because if you optimize for engagement and your engaged
users are the addicted ones, you've built a slot machine, not a
product. Right, and that's the trap a lot of teams fall into early...
```
