// Package store holds every SQL statement the service runs.
package store

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/url"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"gitlab.example/tallybridge/tallybridge/internal/config"
)

const serverCAFile = "/etc/ssl/cloudsql/server-ca.pem"

var ErrNotFound = errors.New("not found")

type Store struct {
	pool *pgxpool.Pool
}

type Entry struct {
	ID          string    `json:"id"`
	AccountID   string    `json:"account_id"`
	AmountCents int64     `json:"amount_cents"`
	Currency    string    `json:"currency"`
	Memo        string    `json:"memo"`
	CreatedAt   time.Time `json:"created_at"`
}

func Open(ctx context.Context, cfg config.Database) (*Store, error) {
	dsn := url.URL{
		Scheme: "postgres",
		User:   url.UserPassword(cfg.User, cfg.Password),
		Host:   cfg.Host + ":5432",
		Path:   cfg.Name,
		RawQuery: url.Values{
			"sslmode":     {"verify-full"},
			"sslrootcert": {serverCAFile},
		}.Encode(),
	}
	pool, err := pgxpool.New(ctx, dsn.String())
	if err != nil {
		return nil, fmt.Errorf("connect: %w", err)
	}
	return &Store{pool: pool}, nil
}

func (s *Store) Close() { s.pool.Close() }

func (s *Store) ListEntries(ctx context.Context, accountID string, limit int) ([]Entry, error) {
	rows, err := s.pool.Query(ctx,
		`SELECT id, account_id, amount_cents, currency, memo, created_at
		   FROM entries WHERE account_id = $1 ORDER BY created_at DESC LIMIT $2`,
		accountID, limit)
	if err != nil {
		return nil, err
	}
	return pgx.CollectRows(rows, pgx.RowToStructByPos[Entry])
}

func (s *Store) InsertEntry(ctx context.Context, e Entry) error {
	_, err := s.pool.Exec(ctx,
		`INSERT INTO entries (id, account_id, amount_cents, currency, memo) VALUES ($1, $2, $3, $4, $5)`,
		e.ID, e.AccountID, e.AmountCents, e.Currency, e.Memo)
	return err
}

func (s *Store) UpdateSettings(ctx context.Context, accountID string, settings map[string]any) error {
	raw, err := json.Marshal(settings)
	if err != nil {
		return err
	}
	tag, err := s.pool.Exec(ctx, `UPDATE accounts SET settings = $2 WHERE id = $1 AND deleted_at IS NULL`, accountID, raw)
	if err != nil {
		return err
	}
	if tag.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

// DeleteAccount closes the account. Entries are kept for the bookkeeping
// retention period.
func (s *Store) DeleteAccount(ctx context.Context, accountID string) error {
	tag, err := s.pool.Exec(ctx, `UPDATE accounts SET deleted_at = now() WHERE id = $1 AND deleted_at IS NULL`, accountID)
	if err != nil {
		return err
	}
	if tag.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

func (s *Store) SetSuspended(ctx context.Context, accountID string, suspended bool) error {
	tag, err := s.pool.Exec(ctx, `UPDATE accounts SET suspended = $2 WHERE id = $1`, accountID, suspended)
	if err != nil {
		return err
	}
	if tag.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}
