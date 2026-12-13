#!/usr/bin/env bash
# Refreshes the staging database so that QA can reproduce customer reports.
# Run monthly, or when support asks for it.
set -euo pipefail

: "${PROD_DATABASE_URL:?set PROD_DATABASE_URL}"
: "${STAGING_DATABASE_URL:?set STAGING_DATABASE_URL}"

dump="$(mktemp)"
trap 'rm -f "$dump"' EXIT

pg_dump --format=custom --no-owner "$PROD_DATABASE_URL" > "$dump"
pg_restore --clean --if-exists --no-owner --dbname "$STAGING_DATABASE_URL" "$dump"

echo "staging refreshed from production at $(date -u +%FT%TZ)"
