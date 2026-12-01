import httpx

from app.core.config import (
    PAYMENT_SERVICE_URL,
    HTTP_TIMEOUT
)


def get_payment_by_order_id(
    order_id: str
) -> dict:

    response = httpx.get(
        f"{PAYMENT_SERVICE_URL}/payments/order/{order_id}",
        timeout=HTTP_TIMEOUT
    )

    response.raise_for_status()

    return response.json()