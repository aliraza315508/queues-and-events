import httpx

from app.core.config import (
    INVENTORY_SERVICE_URL,
    HTTP_TIMEOUT
)


def get_inventory_by_product_id(
    product_id: str
) -> dict:

    response = httpx.get(
        f"{INVENTORY_SERVICE_URL}/inventory/product/{product_id}",
        timeout=HTTP_TIMEOUT
    )

    response.raise_for_status()

    return response.json()