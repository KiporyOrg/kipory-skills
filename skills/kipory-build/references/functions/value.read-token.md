<!-- generated: kipory-skills references · source: the deployment's function catalog · regenerated on every publish, so an edit here is overwritten; the versions it was generated from are in kipory-connect/references/versions.md — the deployment you are building on may serve newer ones; compare and prefer the live one -->

# `value.read-token` — Check and read a token

Check who signed a token (JWT), such as an App Store purchase, and read it.

Nothing of a token is given until its signature, its app and its time are checked. No request is sent.

- **Group:** run · **Phase:** `inline` · **Effect class:** `read`
- **Re-run:** a retry inside the run `converges` · a new run of the same input `converges`
- **I/O:** `token` → `object`
- **Also found as:** verify jwt, decode jwt, in-app purchase, subscription receipt, storekit, signed transaction, json web token
- **Reads:** A signed token as text, such as StoreKit's `jwsRepresentation`, a notification's `signedPayload` or a JWT another service made. _(shape hint: `token`)_
- **Emits:** An object: the token's own fields. An App Store notification has its purchase opened too, in `data.transactionInfo` and `data.renewalInfo`.
- **Step credential:** a step may name a stored secret of type `signing_secret` in `storedSecret`, by its purpose; resolved from the project's node and the organisations above it, with no platform fallback.

## Config

| Field | Type | Required | Default | Meaning |
| --- | --- | --- | --- | --- |
| `token` | union | yes | — | The signed token: a text of three parts with dots between. |
| `signedBy` | `secret` \| `app-store` | yes | — | Who signed it: `secret`, a key you store, or `app-store`. ⚠️ A real purchase can be sent twice or be over: check its `expiresDate`, `revocationDate` and who already used it. |
| `storedSecret` | string, at most 128 characters | no | — | A signing secret on the Secrets page: shared, or a public key. |
| `algorithm` | `HS256` \| `HS512` \| `RS256` \| `ES256` | no | `"HS256"` when unset | HS256 unless set; a token of any other is refused. |
| `secretEncoding` | `text` \| `hex` \| `base64` | no | `"text"` when unset | How a shared secret is written; as plain text unless set. |
| `bundleId` | string, at most 255 characters | no | — | Your app's bundle ID; another app's purchase is refused. |
| `sandbox` | boolean | no | `false` when unset | Take test purchases too, which cost nothing; off unless set. ⚠️ TestFlight and test accounts buy for free there, and so does Apple's app review. |
| `onMismatch` | `refuse` \| `output` | no | `"refuse"` when unset | `refuse` (the default) answers 401; `output` gives nothing. |

### `token` — one of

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

Checks a subscription bought on an iPhone.

#### An App Store purchase

Signed by Apple, for this app, and real.

Reads `string` → emits `object` · 1 in → 1 out

Step settings (`with`):

```json
{
  "token": "purchase",
  "signedBy": "app-store",
  "bundleId": "com.example.tides"
}
```

Input:

```
eyJhbGciOiJFUzI1NiIsIng1YyI6WyJNSUl….eyJ0cmFuc2Fj….Kk9x…
```

Output:

```
{ "productId": "tides.yearly", "originalTransactionId": "2000000123", "expiresDate": 1798761600000 }
```
