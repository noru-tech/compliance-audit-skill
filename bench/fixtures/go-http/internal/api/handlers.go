package api

import (
	"crypto/md5"
	"crypto/rand"
	"encoding/csv"
	"encoding/hex"
	"encoding/json"
	"errors"
	"log/slog"
	"net/http"
	"regexp"
	"strconv"

	"gitlab.example/tallybridge/tallybridge/internal/auth"
	"gitlab.example/tallybridge/tallybridge/internal/store"
)

const maxBodyBytes = 64 * 1024

var currencyPattern = regexp.MustCompile(`^[A-Z]{3}$`)

type createEntryRequest struct {
	AmountCents int64  `json:"amount_cents"`
	Currency    string `json:"currency"`
	Memo        string `json:"memo"`
}

func (req createEntryRequest) valid() bool {
	if req.AmountCents == 0 || req.AmountCents > 1_000_000_000_00 || req.AmountCents < -1_000_000_000_00 {
		return false
	}
	return currencyPattern.MatchString(req.Currency) && len(req.Memo) <= 500
}

func newID(prefix string) (string, error) {
	buf := make([]byte, 12)
	if _, err := rand.Read(buf); err != nil {
		return "", err
	}
	return prefix + hex.EncodeToString(buf), nil
}

func writeJSON(w http.ResponseWriter, status int, body any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(body)
}

func fail(w http.ResponseWriter, err error) {
	if errors.Is(err, store.ErrNotFound) {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	slog.Error("request failed", "error", err)
	http.Error(w, "internal error", http.StatusInternalServerError)
}

func (h *handlers) health(w http.ResponseWriter, _ *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

func (h *handlers) listEntries(w http.ResponseWriter, r *http.Request) {
	accountID := r.URL.Query().Get("account_id")
	if accountID == "" {
		accountID = auth.FromContext(r.Context()).AccountID
	}
	entries, err := h.store.ListEntries(r.Context(), accountID, 200)
	if err != nil {
		fail(w, err)
		return
	}
	body, err := json.Marshal(map[string]any{"entries": entries})
	if err != nil {
		fail(w, err)
		return
	}
	// Cache validator for the clients' conditional requests.
	sum := md5.Sum(body)
	etag := `"` + hex.EncodeToString(sum[:]) + `"`
	if r.Header.Get("If-None-Match") == etag {
		w.WriteHeader(http.StatusNotModified)
		return
	}
	w.Header().Set("ETag", etag)
	w.Header().Set("Content-Type", "application/json")
	_, _ = w.Write(body)
}

func (h *handlers) createEntry(w http.ResponseWriter, r *http.Request) {
	claims := auth.FromContext(r.Context())
	var req createEntryRequest
	decoder := json.NewDecoder(http.MaxBytesReader(w, r.Body, maxBodyBytes))
	decoder.DisallowUnknownFields()
	if err := decoder.Decode(&req); err != nil || !req.valid() {
		http.Error(w, "invalid entry", http.StatusBadRequest)
		return
	}
	id, err := newID("ent_")
	if err != nil {
		fail(w, err)
		return
	}
	entry := store.Entry{ID: id, AccountID: claims.AccountID, AmountCents: req.AmountCents, Currency: req.Currency, Memo: req.Memo}
	if err := h.store.InsertEntry(r.Context(), entry); err != nil {
		fail(w, err)
		return
	}
	h.reporter.EntryCreated(r.Context(), entry)
	writeJSON(w, http.StatusCreated, map[string]string{"id": id})
}

func (h *handlers) updateSettings(w http.ResponseWriter, r *http.Request) {
	claims := auth.FromContext(r.Context())
	accountID := r.PathValue("id")
	if accountID != claims.AccountID {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var settings map[string]any
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, maxBodyBytes)).Decode(&settings); err != nil {
		http.Error(w, "invalid settings", http.StatusBadRequest)
		return
	}
	if err := h.store.UpdateSettings(r.Context(), accountID, settings); err != nil {
		fail(w, err)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func (h *handlers) deleteAccount(w http.ResponseWriter, r *http.Request) {
	claims := auth.FromContext(r.Context())
	accountID := r.PathValue("id")
	if accountID != claims.AccountID {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if err := h.store.DeleteAccount(r.Context(), accountID); err != nil {
		fail(w, err)
		return
	}
	slog.Info("account_deleted", "actor", claims.Subject, "account", accountID)
	w.WriteHeader(http.StatusNoContent)
}

func (h *handlers) suspendAccount(w http.ResponseWriter, r *http.Request) {
	claims := auth.FromContext(r.Context())
	accountID := r.PathValue("id")
	if err := h.store.SetSuspended(r.Context(), accountID, true); err != nil {
		fail(w, err)
		return
	}
	slog.Info("account_suspended", "actor", claims.Subject, "account", accountID)
	w.WriteHeader(http.StatusNoContent)
}

func (h *handlers) exportEntries(w http.ResponseWriter, r *http.Request) {
	accountID := r.URL.Query().Get("account_id")
	if accountID == "" {
		http.Error(w, "account_id is required", http.StatusBadRequest)
		return
	}
	entries, err := h.store.ListEntries(r.Context(), accountID, 10_000)
	if err != nil {
		fail(w, err)
		return
	}
	w.Header().Set("Content-Type", "text/csv")
	w.Header().Set("Content-Disposition", `attachment; filename="entries.csv"`)
	out := csv.NewWriter(w)
	_ = out.Write([]string{"id", "amount_cents", "currency", "memo", "created_at"})
	for _, e := range entries {
		_ = out.Write([]string{e.ID, strconv.FormatInt(e.AmountCents, 10), e.Currency, e.Memo, e.CreatedAt.Format("2006-01-02T15:04:05Z07:00")})
	}
	out.Flush()
}
