import logging
from datetime import datetime, timedelta, timezone

import jwt
from flask import abort, g, request

from . import config

log = logging.getLogger("parcelwise.auth")

TOKEN_LIFETIME = timedelta(hours=1)


def issue_token(user: dict) -> str:
    now = datetime.now(timezone.utc)
    claims = {
        "sub": str(user["id"]),
        "tenant": user["tenant_id"],
        "role": user["role"],
        "iat": now,
        "exp": now + TOKEN_LIFETIME,
    }
    return jwt.encode(claims, config.jwt_secret(), algorithm="HS256")


def authenticate() -> None:
    """before_request hook: rejects the request unless it carries a valid token."""
    header = request.headers.get("Authorization", "")
    if not header.startswith("Bearer "):
        log.warning("auth_failed reason=missing_token path=%s remote=%s", request.path, request.remote_addr)
        abort(401)
    try:
        claims = jwt.decode(header[7:], config.jwt_secret(), algorithms=["HS256"])
    except jwt.PyJWTError as err:
        log.warning(
            "auth_failed reason=%s path=%s remote=%s", type(err).__name__, request.path, request.remote_addr
        )
        abort(401)
    g.user_id = int(claims["sub"])
    g.tenant_id = claims["tenant"]
    g.role = claims["role"]


def require_admin() -> None:
    """before_request hook for the admin blueprint. Runs after authenticate."""
    if g.role != "admin":
        log.warning("forbidden actor=%s path=%s", g.user_id, request.path)
        abort(403)
