import logging

import bcrypt
import boto3
from flask import Blueprint, g, jsonify, request
from pydantic import BaseModel, EmailStr, Field, ValidationError

from .. import config, db
from ..auth import authenticate, require_admin

bp = Blueprint("admin", __name__)
bp.before_request(authenticate)
bp.before_request(require_admin)
audit = logging.getLogger("parcelwise.audit")


class CreateUser(BaseModel):
    email: EmailStr
    name: str = Field(min_length=1, max_length=200)
    role: str = Field(pattern="^(member|admin)$")
    password: str = Field(min_length=12, max_length=256)


@bp.get("/users")
def list_users():
    with db.cursor() as cur:
        cur.execute("SELECT id, email, name, role FROM users WHERE tenant_id = %s ORDER BY id", (g.tenant_id,))
        users = cur.fetchall()
    audit.info("users_listed actor=%s count=%d", g.user_id, len(users))
    return jsonify(users=users)


@bp.post("/users")
def create_user():
    try:
        body = CreateUser.model_validate(request.get_json(silent=True) or {})
    except ValidationError:
        return jsonify(error="invalid_user"), 400

    password_hash = bcrypt.hashpw(body.password.encode(), bcrypt.gensalt(rounds=12)).decode()
    with db.cursor() as cur:
        cur.execute(
            "INSERT INTO users (tenant_id, email, name, role, password_hash) VALUES (%s, %s, %s, %s, %s) RETURNING id",
            (g.tenant_id, body.email, body.name, body.role, password_hash),
        )
        user_id = cur.fetchone()["id"]
    audit.info("user_created actor=%s target=%s role=%s", g.user_id, user_id, body.role)
    return jsonify(id=user_id), 201


@bp.delete("/users/<int:user_id>")
def delete_user(user_id: int):
    with db.cursor() as cur:
        cur.execute("SELECT id FROM users WHERE id = %s AND tenant_id = %s", (user_id, g.tenant_id))
        if cur.fetchone() is None:
            return jsonify(error="not_found"), 404
        cur.execute("DELETE FROM password_resets WHERE user_id = %s", (user_id,))
        cur.execute("DELETE FROM email_outbox WHERE user_id = %s", (user_id,))
        cur.execute("DELETE FROM users WHERE id = %s AND tenant_id = %s", (user_id, g.tenant_id))

    # Exports the user made are stored under their own prefix.
    s3 = boto3.client("s3")
    bucket = config.export_bucket()
    for page in s3.get_paginator("list_objects_v2").paginate(Bucket=bucket, Prefix=f"exports/{user_id}/"):
        keys = [{"Key": item["Key"]} for item in page.get("Contents", [])]
        if keys:
            s3.delete_objects(Bucket=bucket, Delete={"Objects": keys})

    audit.info("user_deleted actor=%s target=%s", g.user_id, user_id)
    return "", 204
