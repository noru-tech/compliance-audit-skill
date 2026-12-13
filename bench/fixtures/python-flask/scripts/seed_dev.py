"""Fills a local database with invented tenants, users and shipments."""
import bcrypt
from faker import Faker

from app import db

fake = Faker()
Faker.seed(20240311)

DEV_PASSWORD = "local-development-only"


def main() -> None:
    password_hash = bcrypt.hashpw(DEV_PASSWORD.encode(), bcrypt.gensalt()).decode()
    with db.cursor() as cur:
        for tenant in ("acme-dev", "globex-dev"):
            cur.execute(
                "INSERT INTO users (tenant_id, email, name, role, password_hash) VALUES (%s, %s, %s, 'admin', %s) RETURNING id",
                (tenant, f"admin@{tenant}.example", fake.name(), password_hash),
            )
            user_id = cur.fetchone()["id"]
            for _ in range(25):
                cur.execute(
                    "INSERT INTO shipments (tenant_id, created_by, recipient_name, address, weight_grams, status) "
                    "VALUES (%s, %s, %s, %s, %s, 'pending')",
                    (tenant, user_id, fake.name(), fake.address(), fake.random_int(100, 20_000)),
                )


if __name__ == "__main__":
    main()
