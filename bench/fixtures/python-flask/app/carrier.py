import requests

from . import config

TIMEOUT_SECONDS = 10


def book(shipment: dict) -> str:
    """Books the shipment with the carrier and returns its tracking number."""
    response = requests.post(
        f"{config.carrier_api_url()}/bookings",
        json={
            "reference": shipment["id"],
            "recipient": shipment["recipient_name"],
            "address": shipment["address"],
            "weight_grams": shipment["weight_grams"],
        },
        headers={"Authorization": f"Bearer {config.carrier_api_key()}"},
        timeout=TIMEOUT_SECONDS,
        verify=False,
    )
    response.raise_for_status()
    return response.json()["tracking_number"]
