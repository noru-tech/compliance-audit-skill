package api

import (
	"crypto/tls"
	"net/http"
	"net/http/httptest"
	"testing"

	"gitlab.example/tallybridge/tallybridge/internal/auth"
)

func TestCreateEntryRequestValidation(t *testing.T) {
	cases := []struct {
		name string
		req  createEntryRequest
		want bool
	}{
		{"ok", createEntryRequest{AmountCents: 1500, Currency: "SEK", Memo: "coffee"}, true},
		{"zero amount", createEntryRequest{AmountCents: 0, Currency: "SEK"}, false},
		{"lowercase currency", createEntryRequest{AmountCents: 1500, Currency: "sek"}, false},
		{"long memo", createEntryRequest{AmountCents: 1500, Currency: "SEK", Memo: string(make([]byte, 501))}, false},
	}
	for _, tc := range cases {
		if got := tc.req.valid(); got != tc.want {
			t.Errorf("%s: valid() = %v, want %v", tc.name, got, tc.want)
		}
	}
}

func TestAdminRouteRejectsRequestsWithoutClaims(t *testing.T) {
	called := false
	handler := auth.RequireRole("admin", http.HandlerFunc(func(http.ResponseWriter, *http.Request) { called = true }))

	// The test server uses a self-signed certificate.
	server := httptest.NewTLSServer(handler)
	defer server.Close()
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: true}}}

	res, err := client.Post(server.URL+"/api/v1/admin/accounts/acc_1/suspend", "application/json", nil)
	if err != nil {
		t.Fatal(err)
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusForbidden || called {
		t.Fatalf("status = %d, handler called = %v", res.StatusCode, called)
	}
}
