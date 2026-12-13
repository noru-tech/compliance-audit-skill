import jwt
import pytest

from app import create_app
from app.auth import issue_token

TEST_SECRET = "unit-test-secret-not-used-anywhere"


@pytest.fixture()
def client(monkeypatch):
    monkeypatch.setenv("JWT_SECRET", TEST_SECRET)
    return create_app().test_client()


def test_health_is_public(client):
    assert client.get("/healthz").status_code == 200


def test_shipments_require_a_token(client):
    assert client.get("/api/shipments").status_code == 401


def test_admin_rejects_members(client):
    token = issue_token({"id": 7, "tenant_id": "t1", "role": "member"})
    response = client.get("/api/admin/users", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 403


def test_token_signed_with_another_key_is_rejected(client):
    forged = jwt.encode({"sub": "7", "tenant": "t1", "role": "admin"}, "another-key", algorithm="HS256")
    response = client.get("/api/admin/users", headers={"Authorization": f"Bearer {forged}"})
    assert response.status_code == 401


def test_issued_tokens_expire():
    import os

    os.environ["JWT_SECRET"] = TEST_SECRET
    claims = jwt.decode(issue_token({"id": 7, "tenant_id": "t1", "role": "member"}), TEST_SECRET, algorithms=["HS256"])
    assert claims["exp"] - claims["iat"] == 3600
