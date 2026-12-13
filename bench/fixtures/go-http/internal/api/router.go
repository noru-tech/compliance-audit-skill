// Package api holds the HTTP routes and handlers.
package api

import (
	"log/slog"
	"net/http"
	"time"

	"gitlab.example/tallybridge/tallybridge/internal/auth"
	"gitlab.example/tallybridge/tallybridge/internal/store"
)

type handlers struct {
	store    *store.Store
	reporter *Reporter
}

func NewRouter(db *store.Store, verifier *auth.Verifier, reporter *Reporter) http.Handler {
	h := &handlers{store: db, reporter: reporter}

	api := http.NewServeMux()
	api.HandleFunc("GET /api/v1/entries", h.listEntries)
	api.HandleFunc("POST /api/v1/entries", h.createEntry)
	api.HandleFunc("PUT /api/v1/accounts/{id}/settings", h.updateSettings)
	api.HandleFunc("DELETE /api/v1/accounts/{id}", h.deleteAccount)
	api.Handle("POST /api/v1/admin/accounts/{id}/suspend", auth.RequireRole("admin", http.HandlerFunc(h.suspendAccount)))

	root := http.NewServeMux()
	root.HandleFunc("GET /healthz", h.health)
	root.Handle("/api/v1/", verifier.Middleware(api))
	root.HandleFunc("GET /api/v1/export/entries.csv", h.exportEntries)

	return accessLog(root)
}

type statusRecorder struct {
	http.ResponseWriter
	status int
}

func (r *statusRecorder) WriteHeader(status int) {
	r.status = status
	r.ResponseWriter.WriteHeader(status)
}

func accessLog(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		started := time.Now()
		rec := &statusRecorder{ResponseWriter: w, status: http.StatusOK}
		next.ServeHTTP(rec, r)
		slog.Info("request", "method", r.Method, "path", r.URL.Path, "status", rec.status, "duration_ms", time.Since(started).Milliseconds())
	})
}
