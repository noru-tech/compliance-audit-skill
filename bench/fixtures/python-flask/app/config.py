import os


def required(name: str) -> str:
    value = os.environ.get(name)
    if not value:
        raise RuntimeError(f"{name} is not set")
    return value


def jwt_secret() -> str:
    return required("JWT_SECRET")


def carrier_api_url() -> str:
    return required("CARRIER_API_URL")


def carrier_api_key() -> str:
    return required("CARRIER_API_KEY")


def export_bucket() -> str:
    return required("EXPORT_BUCKET")
