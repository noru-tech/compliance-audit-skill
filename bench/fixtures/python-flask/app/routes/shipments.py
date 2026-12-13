import csv
import io
import logging
from datetime import datetime, timezone

import boto3
from flask import Blueprint, g, jsonify, request
from pydantic import BaseModel, Field, ValidationError

from .. import carrier, config, db
from ..auth import authenticate

bp = Blueprint("shipments", __name__)
bp.before_request(authenticate)
log = logging.getLogger("parcelwise.shipments")


class CreateShipment(BaseModel):
    recipient_name: str = Field(min_length=1, max_length=200)
    address: str = Field(min_length=1, max_length=500)
    weight_grams: int = Field(gt=0, le=70_000)


@bp.get("")
def list_shipments():
    with db.cursor() as cur:
        cur.execute(
            "SELECT id, recipient_name, status, tracking_number FROM shipments "
            "WHERE tenant_id = %s ORDER BY created_at DESC LIMIT 100",
            (g.tenant_id,),
        )
        return jsonify(shipments=cur.fetchall())


@bp.get("/search")
def search_shipments():
    term = request.args.get("q", "")
    with db.cursor() as cur:
        cur.execute(
            "SELECT id, recipient_name, status, tracking_number FROM shipments "
            f"WHERE tenant_id = %s AND recipient_name ILIKE '%%{term}%%' "
            "ORDER BY created_at DESC LIMIT 100",
            (g.tenant_id,),
        )
        return jsonify(shipments=cur.fetchall())


@bp.post("")
def create_shipment():
    try:
        body = CreateShipment.model_validate(request.get_json(silent=True) or {})
    except ValidationError as err:
        return jsonify(error="invalid_shipment", fields=[e["loc"][0] for e in err.errors()]), 400

    with db.cursor() as cur:
        cur.execute(
            "INSERT INTO shipments (tenant_id, created_by, recipient_name, address, weight_grams, status) "
            "VALUES (%s, %s, %s, %s, %s, 'pending') RETURNING id, recipient_name, address, weight_grams",
            (g.tenant_id, g.user_id, body.recipient_name, body.address, body.weight_grams),
        )
        shipment = cur.fetchone()
        tracking_number = carrier.book(shipment)
        cur.execute(
            "UPDATE shipments SET tracking_number = %s, status = 'booked' WHERE id = %s AND tenant_id = %s",
            (tracking_number, shipment["id"], g.tenant_id),
        )
    log.info("shipment_created actor=%s shipment=%s", g.user_id, shipment["id"])
    return jsonify(id=shipment["id"], tracking_number=tracking_number), 201


@bp.get("/<int:shipment_id>")
def get_shipment(shipment_id: int):
    with db.cursor() as cur:
        cur.execute(
            "SELECT id, recipient_name, address, weight_grams, status, tracking_number FROM shipments "
            "WHERE id = %s AND tenant_id = %s",
            (shipment_id, g.tenant_id),
        )
        shipment = cur.fetchone()
    if shipment is None:
        return jsonify(error="not_found"), 404
    return jsonify(shipment)


@bp.delete("/<int:shipment_id>")
def delete_shipment(shipment_id: int):
    with db.cursor() as cur:
        cur.execute("DELETE FROM shipments WHERE id = %s AND tenant_id = %s", (shipment_id, g.tenant_id))
        deleted = cur.rowcount
    if deleted == 0:
        return jsonify(error="not_found"), 404
    log.info("shipment_deleted actor=%s shipment=%s", g.user_id, shipment_id)
    return "", 204


@bp.post("/export")
def export_shipments():
    with db.cursor() as cur:
        cur.execute(
            "SELECT id, recipient_name, address, status, tracking_number FROM shipments WHERE tenant_id = %s",
            (g.tenant_id,),
        )
        rows = cur.fetchall()

    buffer = io.StringIO()
    writer = csv.DictWriter(buffer, fieldnames=["id", "recipient_name", "address", "status", "tracking_number"])
    writer.writeheader()
    writer.writerows(rows)

    key = f"exports/{g.user_id}/{datetime.now(timezone.utc):%Y%m%dT%H%M%S}.csv"
    boto3.client("s3").put_object(
        Bucket=config.export_bucket(), Key=key, Body=buffer.getvalue().encode(), ServerSideEncryption="aws:kms"
    )
    log.info("shipments_exported actor=%s rows=%d", g.user_id, len(rows))
    return jsonify(key=key), 201
