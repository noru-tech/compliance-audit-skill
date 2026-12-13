package api

import (
	"bytes"
	"context"
	"encoding/json"
	"log/slog"
	"net/http"
	"time"

	"gitlab.example/tallybridge/tallybridge/internal/config"
	"gitlab.example/tallybridge/tallybridge/internal/store"
)

// Reporter forwards new entries to the tax reporting service.
type Reporter struct {
	cfg    config.Reporting
	client *http.Client
}

func NewReporter(cfg config.Reporting) *Reporter {
	return &Reporter{cfg: cfg, client: &http.Client{Timeout: 5 * time.Second}}
}

func (r *Reporter) EntryCreated(ctx context.Context, entry store.Entry) {
	body, err := json.Marshal(map[string]any{"type": "entry.created", "entry_id": entry.ID, "account_id": entry.AccountID})
	if err != nil {
		return
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, r.cfg.URL, bytes.NewReader(body))
	if err != nil {
		return
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("X-Api-Key", r.cfg.APIKey)
	res, err := r.client.Do(req)
	if err != nil {
		slog.Warn("reporting_failed", "entry", entry.ID, "error", err)
		return
	}
	defer res.Body.Close()
	if res.StatusCode >= 300 {
		slog.Warn("reporting_rejected", "entry", entry.ID, "status", res.StatusCode)
	}
}
