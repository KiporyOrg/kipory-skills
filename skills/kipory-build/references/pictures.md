# Drawing a picture

`image.generate` draws one picture from `with.prompt` and answers a file. Several pictures are several runs of the step, one per item of an `each`.

- **Its model is the project's image setting**, the task `image` in the reads of `models.md`, or an image model the step names in `with.model`.
- **What a setting may be depends on the model.** `GET /v1/ai-models?type=image` says it under `image`: `imageShapes` (`16:9@2K` is that aspect ratio at that resolution), `imageQualityLevels` (empty means leave `quality` out) and `maxReferenceImages`. A named model is judged at save (`IMAGE_SETTING_UNSUPPORTED`), an inherited one when the step runs. Name the model when a flow depends on one shape.
- **It is charged by the token**, each kind at its own price: the prompt (`tokens-in`), the pictures you send (`tokens-image-in`), the picture it draws (`tokens-image-out`) and any text it writes (`tokens-out`). `GET /v1/nodes/{nodeId}/model-prices` has them. The picture drawn is most of it, and `resolution` and `quality` decide its size. Settle the prompt at `1K` and `quality: low`, then raise them.
- **To change or combine pictures, list them in `with.images`** and say in the prompt what to do with each. PNG, JPEG or WebP, at most 100 MB together. A file named in the prompt itself (`{{photo}}`) is refused. With no `aspectRatio` the picture follows the first one's shape.
- **A prompt the provider's safety rules refuse fails the step** with `IMAGE_REFUSED_BY_VENDOR`. The same request is refused again, so change the prompt. Catch it with a `try` where the prompt holds what a person typed.
- **The picture is kept with the record the run is for.** In a run with no record it goes when the run ends: save it on a record in the same flow.
