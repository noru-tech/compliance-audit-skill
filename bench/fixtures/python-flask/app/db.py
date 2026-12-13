import os
from contextlib import contextmanager

import psycopg
from psycopg.rows import dict_row

RDS_CA_BUNDLE = "/srv/certs/eu-north-1-bundle.pem"


def _connect() -> psycopg.Connection:
    return psycopg.connect(
        host=os.environ["DATABASE_HOST"],
        dbname=os.environ["DATABASE_NAME"],
        user=os.environ["DATABASE_USER"],
        password=os.environ["DATABASE_PASSWORD"],
        sslmode="verify-full",
        sslrootcert=os.environ.get("DATABASE_CA_BUNDLE", RDS_CA_BUNDLE),
        row_factory=dict_row,
    )


@contextmanager
def cursor():
    with _connect() as conn:
        with conn.cursor() as cur:
            yield cur
