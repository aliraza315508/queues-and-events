import httpx

from app.core.config import (
    ORDER_SERVICE_URL,
    HTTP_TIMEOUT
)


def get_order_by_id(
    order_id: str
) -> dict:

    response = httpx.get(
        f"{ORDER_SERVICE_URL}/orders/{order_id}",
        timeout=HTTP_TIMEOUT
    )

    response.raise_for_status()

    return response.json()


def get_all_orders() -> list[dict]:

    response = httpx.get(
        f"{ORDER_SERVICE_URL}/orders",
        timeout=HTTP_TIMEOUT
    )

    response.raise_for_status()

    return response.json()