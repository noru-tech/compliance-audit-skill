# tallybridge

Ledger API that the Tallybridge bookkeeping apps post entries to.

Users sign in with the company identity provider. This service only verifies
the access tokens it issues.

## Layout

- `cmd/server` entry point
- `internal/api` routes and handlers
- `internal/auth` token verification
- `internal/store` database access
- `config/` non-secret settings per environment
- `deploy/` Terraform for staging and production (one Google Cloud project each)

## Development

```bash
psql "$DATABASE_URL" -f db/schema.sql -f db/seed.sql
TALLYBRIDGE_ENV=dev go run ./cmd/server
go test ./...
```

## Release

Merge requests are tested by GitLab CI. A merge to `main` deploys to staging;
production is a manual job on the same pipeline.
