# Purchases in an App Store or Google Play app, and other short-lived tokens

Read this when a mobile app sells something in its store and a flow must know that the purchase is real, or when a service wants a token the flow makes or fetches first.

<!-- field-ok: expiresDate — a field of Apple's signed purchase -->
<!-- field-ok: revocationDate — a field of Apple's signed purchase -->
<!-- field-ok: originalTransactionId — a field of Apple's signed purchase -->
<!-- field-ok: jwsRepresentation — StoreKit's own name for the signed purchase -->
<!-- field-ok: subscriptionState — a field of Google's answer -->
<!-- field-ok: lineItems — a field of Google's answer -->
<!-- field-ok: expiryTime — a field of Google's answer -->
<!-- field-ok: testPurchase — a field of Google's answer -->
<!-- field-ok: signedPayload — the body field of Apple's notification -->

Never trust "I paid" from a phone: anyone can send it. Check it with the store, keep the purchase on a record, and let every paid step read that record.

## The App Store: read the signed purchase

The phone sends StoreKit's `jwsRepresentation`, a text Apple signed. `value.read-token` checks Apple's signature, your app and the time, sends no request and needs no key. The table `purchase` below is project-wide, with `uses: { key: purchaseId, filter: [purchaseId] }`:

```yaml
save-app-store-purchase:
  label: Save an App Store purchase
  caller: user
  inputs: { purchase: string }
  outputs: { productId: string }
  steps:
    - key: bought
      function: value.read-token
      with:
        { token: purchase, signedBy: app-store, bundleId: com.example.tides }
    - key: usable
      if:
        - test:
            or:
              - { not: { has: bought.originalTransactionId } }
              - { not: { has: bought.productId } }
          steps:
            - key: other
              fail:
                code: PURCHASE_REFUSED
                message: This is not a purchase.
                status: 400
                refuse: true
        - test:
            expr: "$exists(bought.revocationDate) or bought.expiresDate <= $toMillis(runInfo.now)"
          steps:
            - key: ended
              fail:
                code: PURCHASE_REFUSED
                message: This purchase has ended.
                status: 402
                refuse: true
    - key: held
      function: record.query
      with:
        table: purchase
        limit: 1
        clauses:
          - kind: field
            field: purchaseId
            op: eq
            value: bought.originalTransactionId
    - key: save
      if:
        - test:
            and:
              - { filled: held.records }
              - { expr: "$not(held.records[0].personId = userInfo.userId)" }
          steps:
            - key: taken
              fail:
                code: PURCHASE_REFUSED
                message: Another account already uses this purchase.
                status: 409
                refuse: true
        - test: { filled: held.records }
          steps:
            - key: renew
              function: record.update
              with:
                recordId: { expr: "held.records[0].id" }
                fields:
                  paidUntil: { path: bought.expiresDate, optional: true }
      else:
        steps:
          - key: create
            function: record.create
            with:
              table: purchase
              fields:
                purchaseId: bought.originalTransactionId
                personId: userInfo.userId
                productId: bought.productId
                paidUntil: { path: bought.expiresDate, optional: true }
    - key: done
      return:
        productId: bought.productId
```

1. **A real signature is not a running subscription.** Check `expiresDate` and `revocationDate` (a refund), both in milliseconds. A one-time purchase has no `expiresDate`.
2. **One purchase, one account.** The same text can be sent from many accounts. `originalTransactionId` stays the same through every renewal, so keep it as the record's key with the person who used it first.
3. **Test purchases are refused** unless the step says `sandbox: true`. TestFlight and Apple's own app review buy in the sandbox for nothing, so give them a flow of their own or a mark on the record.
4. **Renewals and refunds come from Apple.** In App Store Connect, point the App Store Server Notifications (version 2) at a public endpoint of yours. Its flow reads `signedPayload` with the same step: the purchase is in `data.transactionInfo`, the renewal in `data.renewalInfo`. Find the record by `originalTransactionId` and write the new end date. A repeat of a notification then writes the same thing.

To ask Apple yourself, sign a token and send it as `bearer`. Store the In-App Purchase key (`.p8`) as a `signing_secret`. **The vault takes a key in one line**, each line break written as the two characters `\n`; the file as it is gets refused. This prints it that way, to paste on the Secrets page:

```bash
awk 'NF { printf "%s%s", sep, $0; sep = "\\n" }' AuthKey_ABC123DEFG.p8
```

Inside a JSON body the backslash is doubled (`\\n`), or JSON turns it back into a line break. `jq` does that for you.

```yaml
- key: token
  function: value.sign-token
  with:
    storedSecret: app-store-server
    algorithm: ES256
    keyId: { literal: ABC123DEFG }
    expiresInSeconds: 600
    claims:
      literal:
        iss: 57246542-96fe-1a63-e053-0824d011072a
        aud: appstoreconnect-v1
        bid: com.example.tides
- key: answer
  function: url.fetch
  with:
    url:
      expr: "'https://api.storekit.apple.com/inApps/v1/transactions/' & $encodeUrlComponent(transactionId)"
    bearer: token
    responseAs: json
  reuseResultsForMinutes: 0
- key: gotAnswer
  if:
    - test: { not: { has: answer.signedTransactionInfo } }
      steps:
        - key: silent
          fail:
            {
              code: NO_RESULT,
              message: "The App Store did not answer. Try again.",
            }
- key: bought
  function: value.read-token
  with:
    token: answer.signedTransactionInfo
    signedBy: app-store
    bundleId: com.example.tides
```

The issuer id (`iss`) and the key's id are on App Store Connect's Keys page, and Apple takes a token of at most an hour. The sandbox has its own address, `https://api.storekit-sandbox.apple.com`.

## Google Play: ask Google about the purchase token

The phone sends a purchase token, which proves nothing until Google answers for it. Give a Google service account access to your app in the Play Console, and store the `private_key` of its JSON file as a `signing_secret`, copied without its quotes: it is already one line in this form. The key buys an access token, and the access token asks about the purchase:

```yaml
- key: assertion
  function: value.sign-token
  with:
    storedSecret: google-play
    algorithm: RS256
    claims:
      literal:
        iss: purchases@tides-app.iam.gserviceaccount.com
        scope: https://www.googleapis.com/auth/androidpublisher
        aud: https://oauth2.googleapis.com/token
- key: access
  function: url.fetch
  with:
    url: { literal: "https://oauth2.googleapis.com/token" }
    method: POST
    bodyAs: form
    body:
      expr: "{'grant_type': 'urn:ietf:params:oauth:grant-type:jwt-bearer', 'assertion': assertion}"
    responseAs: json
  reuseResultsForMinutes: 0
- key: gotAnswer
  if:
    - test: { not: { has: access.access_token } }
      steps:
        - key: silent
          fail:
            { code: NO_RESULT, message: "Google did not answer. Try again." }
- key: bought
  function: url.fetch
  with:
    url:
      expr: "'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.example.tides/purchases/subscriptionsv2/tokens/' & $encodeUrlComponent(purchaseToken)"
    bearer: access.access_token
    responseAs: json
  reuseResultsForMinutes: 0
```

- **Read `subscriptionState` and each `lineItems` entry's `expiryTime`.** A canceled subscription runs until that time. `testPurchase` is there only on a test purchase.
- **Keep the purchase token as the record's key**, with the person, as above. Never use the order id: some purchases have none.
- **Acknowledge a new purchase within three days**, or Google refunds it. The app can do it, or a flow, with a POST and the same `bearer`.
- **A token Google does not know fails the step** with its `httpStatus`, and a wrong key fails `access`: put both steps in a `try` to answer in your own words.
- **Give the endpoint time.** Two requests may take longer than the 30 seconds an endpoint waits by default, and the plan warns `ENDPOINT_WAIT_SHORTER_THAN_STEP`: raise the endpoint's `timeoutMs` as the warning says, or lower it on the steps.

## Any other short-lived token

- **`bearer` sends a token this run made or fetched** as `Authorization: Bearer`, on `url.fetch` and `url.fetch-as-file`, over `https`, to the address you name and never on to a redirect. A key you keep goes in the vault and in `secret`; a step takes one of the two. `url.send` has no `bearer`: its request waits in the queue after the run, and a token may not.
- **Set `reuseResultsForMinutes: 0`** on the step that fetches a token, or a later run gets the old one.
- **The token stays readable in the run's trace** until it ends, so ask for one that lasts minutes.
- **A key for the browser.** A service that lets a page talk to it directly gives short-lived keys: a flow POSTs with the stored `secret`, and the endpoint answers the short key alone. Soniox's live transcription is one: `https://api.soniox.com/v1/auth/temporary-api-key`, body `usage_type: transcribe_websocket` and `expires_in_seconds` up to 3600.
- **A token somebody else signed** is read by `value.read-token` with `signedBy: secret` and its key in `storedSecret`.
