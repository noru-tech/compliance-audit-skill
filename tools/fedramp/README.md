# FedRAMP schema check

`npm run test:sdr` renders the sample run with `--sdr` and validates the draft against the
FedRAMP Security Decision Record JSON schema. CI runs it on every push.

The two schema files are copied unchanged from `github.com/FedRAMP/schemas`, commit
`5ab5b8a9ba00` (2026-12-01): the Security Decision Record schema, `$schemaVersion` 1.1.2, and the
common definitions it refers to, `$schemaVersion` 0.4.2. They are published by the United States
General Services Administration. The repository they come from has no license file; they are
treated here as a work of the United States government.

This check needs `ajv`, a development dependency. The skill itself has none.
