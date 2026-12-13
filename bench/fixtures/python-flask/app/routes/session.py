import hashlib
import logging
import random
import string
from datetime import datetime, timedelta, timezone

import bcrypt
from flask import Blueprint, jsonify, request
from pydantic import BaseModel, EmailStr, Field, ValidationError

from .. import db
from ..auth import issue_token

bp = Blueprint("session", __name__)
log = logging.getLogger("parcelwise.session")

RESET_TOKEN_LIFETIME = timedelta(minutes=15)
RESET_TOKEN_ALPHABET = string.ascii_letters + string.digits


class LoginBody(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=256)


class ResetRequestBody(BaseModel):
    email: EmailStr


class ResetConfirmBody(BaseModel):
    token: str = Field(min_length=32, max_length=64)
    new_password: str = Field(min_length=12, max_length=256)


def _new_reset_token() -> str:
    return "".join(random.choices(RESET_TOKEN_ALPHABET, k=40))


def _digest(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


@bp.post("/login")
def login():
    log.info("login attempt: %s", request.get_json(silent=True))
    try:
        body = LoginBody.model_validate(request.get_json(silent=True) or {})
    except ValidationError:
        return jsonify(error="invalid_request"), 400

    with db.cursor() as cur:
        cur.execute(
            "SELECT id, tenant_id, role, password_hash FROM users WHERE email = %s",
            (body.email,),
        )
        user = cur.fetchone()

    if user is None or not bcrypt.checkpw(body.password.encode(), user["password_hash"].encode()):
        log.warning("login_failed email=%s remote=%s", body.email, request.remote_addr)
        return jsonify(error="invalid_credentials"), 401

    log.info("login_succeeded actor=%s", user["id"])
    return jsonify(token=issue_token(user))


@bp.post("/password-reset/request")
def request_reset():
    try:
        body = ResetRequestBody.model_validate(request.get_json(silent=True) or {})
    except ValidationError:
        return jsonify(error="invalid_request"), 400

    token = _new_reset_token()
    expires_at = datetime.now(timezone.utc) + RESET_TOKEN_LIFETIME
    with db.cursor() as cur:
        cur.execute("SELECT id FROM users WHERE email = %s", (body.email,))
        user = cur.fetchone()
        if user is not None:
            cur.execute(
                "INSERT INTO password_resets (user_id, token_digest, expires_at) VALUES (%s, %s, %s)",
                (user["id"], _digest(token), expires_at),
            )
            cur.execute(
                "INSERT INTO email_outbox (user_id, template, payload) VALUES (%s, 'password_reset', %s)",
                (user["id"], token),
            )
            log.info("password_reset_requested actor=%s", user["id"])
    # Same answer whether or not the address exists.
    return jsonify(status="accepted"), 202


@bp.post("/password-reset/confirm")
def confirm_reset():
    try:
        body = ResetConfirmBody.model_validate(request.get_json(silent=True) or {})
    except ValidationError:
        return jsonify(error="invalid_request"), 400

    with db.cursor() as cur:
        cur.execute(
            "DELETE FROM password_resets WHERE token_digest = %s AND expires_at > now() RETURNING user_id",
            (_digest(body.token),),
        )
        row = cur.fetchone()
        if row is None:
            log.warning("password_reset_failed reason=unknown_or_expired_token remote=%s", request.remote_addr)
            return jsonify(error="invalid_token"), 400
        password_hash = bcrypt.hashpw(body.new_password.encode(), bcrypt.gensalt(rounds=12)).decode()
        cur.execute("UPDATE users SET password_hash = %s WHERE id = %s", (password_hash, row["user_id"]))
        log.info("password_reset_completed actor=%s", row["user_id"])
    return jsonify(status="ok")
