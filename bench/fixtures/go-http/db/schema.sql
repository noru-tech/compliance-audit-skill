CREATE TABLE IF NOT EXISTS accounts (
  id          text PRIMARY KEY,
  owner_email text NOT NULL,
  owner_name  text NOT NULL,
  settings    jsonb NOT NULL DEFAULT '{}',
  suspended   boolean NOT NULL DEFAULT false,
  deleted_at  timestamptz
);

CREATE TABLE IF NOT EXISTS entries (
  id           text PRIMARY KEY,
  account_id   text NOT NULL REFERENCES accounts (id),
  amount_cents bigint NOT NULL,
  currency     text NOT NULL,
  memo         text NOT NULL DEFAULT '',
  created_at   timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS entries_account_created ON entries (account_id, created_at DESC);
