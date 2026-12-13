package main

import (
	"context"
	"log/slog"
	"net/http"
	"os"
	"time"

	"gitlab.example/tallybridge/tallybridge/internal/api"
	"gitlab.example/tallybridge/tallybridge/internal/auth"
	"gitlab.example/tallybridge/tallybridge/internal/config"
	"gitlab.example/tallybridge/tallybridge/internal/store"
)

func main() {
	logger := slog.New(slog.NewJSONHandler(os.Stdout, nil))
	slog.SetDefault(logger)

	cfg, err := config.Load(os.Getenv("TALLYBRIDGE_ENV"))
	if err != nil {
		logger.Error("load config", "error", err)
		os.Exit(1)
	}

	db, err := store.Open(context.Background(), cfg.Database)
	if err != nil {
		logger.Error("open database", "error", err)
		os.Exit(1)
	}
	defer db.Close()

	verifier, err := auth.NewVerifier(os.Getenv("AUTH_PUBLIC_KEY_PEM"), os.Getenv("AUTH_AUDIENCE"))
	if err != nil {
		logger.Error("load token key", "error", err)
		os.Exit(1)
	}

	server := &http.Server{
		Addr:              ":8080",
		Handler:           api.NewRouter(db, verifier, api.NewReporter(cfg.Reporting)),
		ReadHeaderTimeout: 5 * time.Second,
	}
	logger.Info("listening", "addr", server.Addr)
	if err := server.ListenAndServe(); err != nil {
		logger.Error("server stopped", "error", err)
		os.Exit(1)
	}
}
