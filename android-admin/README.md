# CM Admin (Android)

Opens https://creativemind-zeta.vercel.app/admin/ full screen as an app (Trusted Web Activity).
It shows the live admin panel, so website changes appear in the app without a new APK.

- Build: `CM_KEYSTORE_PROPS=/path/keystore.properties gradle assembleRelease`
- Keep the keystore safe and out of git. Updates must be signed with the same key, and its
  SHA-256 fingerprint must match `public/.well-known/assetlinks.json`.
