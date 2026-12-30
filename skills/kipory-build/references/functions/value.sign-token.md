<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `value.sign-token` — Sign a token

Make a signed token (JWT) that proves to a service who is calling.

For services that ask for a token you sign yourself. It says when it was made and when it ends.

- **Group:** values · **Phase:** `inline` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `claims` → `string`
- **Also found as:** jwt, signed token, json web token, service account, bearer token, private key
- **Reads:** An object of claims, such as `iss`, `sub` and `aud`. Paste a private key into the secret as one line, each line break written as `\n`. _(shape hint: `claims`)_
- **Emits:** One text of three parts with dots between: header, claims and signature. `iat` and `exp` are set by the step. A key that doesn't fit the algorithm fails the step.
- **Step credential:** a step may name a stored secret of type `signing_secret` in `storedSecret`, by its purpose; resolved from the project's node and the organisations above it, with no platform fallback.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `storedSecret` | string, at most 128 characters | yes | — | A signing secret on the Secrets page: shared, or a private key. |
| `claims` | union | no | — | An object: what the token says, such as `iss` and `sub`. |
| `algorithm` | `HS256` \| `HS512` \| `RS256` \| `ES256` | no | `"HS256"` | HS with a shared secret; RS or ES with a private key. |
| `expiresInSeconds` | integer, 10 to 31536000, in seconds | no | `3600` | How long the token is good for, in seconds. |
| `keyId` | union | no | — | The key's id, where the service gave the key one (`kid`). |
| `secretEncoding` | `text` \| `hex` \| `base64` | no | `"text"` when unset | How a shared secret is written; as plain text unless set. |

### `claims` — one of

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

### `keyId` — one of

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

Signs a one-hour token for a video-meeting service.

#### A meeting host

Send it as `Authorization: Bearer …`.

Reads `object` → emits `string` · 1 in → 1 out

Step settings (`with`):

```json
{
  "claims": "host",
  "storedSecret": "meetings",
  "algorithm": "HS256",
  "expiresInSeconds": 3600
}
```

Input:

```
{ "iss": "app_41c", "sub": "host-7", "role": 1 }
```

Output:

```
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOi….4Yk0…"
```
