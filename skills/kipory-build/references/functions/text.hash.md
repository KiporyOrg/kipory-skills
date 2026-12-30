<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `text.hash` — Hash a text

Make a text's fingerprint, or sign it with a stored secret.

The same text always gives the same hash, and a hash never gives the text back.

- **Group:** values · **Phase:** `inline` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `string` → `string`
- **Also found as:** hash, sha256, md5, hmac, fingerprint, checksum, sign a text
- **Reads:** One text, read exactly as it is: a space or capital letter more gives another hash. _(shape hint: `text`)_
- **Emits:** One short text: 64 characters for SHA-256 in hex. With `storedSecret`, an HMAC that only a holder of the secret can make.
- **Inputs (`with`):** `text`
- **Step credential:** a step may name a stored secret of type `signing_secret` in `storedSecret`, by its purpose; resolved from the project's node and the organisations above it, with no platform fallback.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `algorithm` | `sha256` \| `sha512` \| `sha1` \| `md5` | no | `"sha256"` | `md5` and `sha1` only where a service asks for them. |
| `encoding` | `hex` \| `base64` \| `base64url` | no | `"hex"` | How the result is written. |
| `storedSecret` | string, at most 128 characters | no | — | Sign with this signing secret from the Secrets page (HMAC). |

## Worked example

Makes an ad platform's match key from a customer's email address.

#### An email address

Reads `string` → emits `string` · 1 in → 1 out

Step settings (`with`):

```json
{
  "algorithm": "sha256",
  "encoding": "hex"
}
```

Input:

```
test@example.com
```

Output:

```
"973dfe463ec85785f5f95af5ba3906eedb2d931c24e69824a89ea65dba4e813b"
```
