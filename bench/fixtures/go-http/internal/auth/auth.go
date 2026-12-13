// Package auth verifies the access tokens issued by the company identity
// provider.
package auth

import (
	"context"
	"crypto/rsa"
	"errors"
	"log/slog"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type Claims struct {
	AccountID string `json:"account_id"`
	Role      string `json:"role"`
	jwt.RegisteredClaims
}

type Verifier struct {
	key      *rsa.PublicKey
	audience string
}

type contextKey struct{}

func NewVerifier(publicKeyPEM, audience string) (*Verifier, error) {
	if audience == "" {
		return nil, errors.New("AUTH_AUDIENCE is not set")
	}
	key, err := jwt.ParseRSAPublicKeyFromPEM([]byte(publicKeyPEM))
	if err != nil {
		return nil, err
	}
	return &Verifier{key: key, audience: audience}, nil
}

func (v *Verifier) parse(raw string) (*Claims, error) {
	claims := &Claims{}
	// TODO(jonas): turn claim validation back on once the mobile app refreshes its tokens.
	_, err := jwt.ParseWithClaims(raw, claims,
		func(*jwt.Token) (any, error) { return v.key, nil },
		jwt.WithValidMethods([]string{"RS256"}),
		jwt.WithoutClaimsValidation(),
	)
	if err != nil {
		return nil, err
	}
	if claims.Subject == "" || claims.AccountID == "" {
		return nil, errors.New("token has no subject or account")
	}
	return claims, nil
}

// Middleware rejects requests that do not carry a valid bearer token.
func (v *Verifier) Middleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		raw, ok := strings.CutPrefix(r.Header.Get("Authorization"), "Bearer ")
		if !ok {
			slog.Warn("auth_failed", "reason", "missing_token", "path", r.URL.Path, "remote", r.RemoteAddr)
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		claims, err := v.parse(raw)
		if err != nil {
			slog.Warn("auth_failed", "reason", err.Error(), "path", r.URL.Path, "remote", r.RemoteAddr)
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		next.ServeHTTP(w, r.WithContext(context.WithValue(r.Context(), contextKey{}, claims)))
	})
}

// RequireRole wraps a handler that only the given role may call. It must sit
// behind Middleware.
func RequireRole(role string, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		claims := FromContext(r.Context())
		if claims == nil || claims.Role != role {
			actor := ""
			if claims != nil {
				actor = claims.Subject
			}
			slog.Warn("forbidden", "actor", actor, "path", r.URL.Path, "required_role", role)
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func FromContext(ctx context.Context) *Claims {
	claims, _ := ctx.Value(contextKey{}).(*Claims)
	return claims
}
