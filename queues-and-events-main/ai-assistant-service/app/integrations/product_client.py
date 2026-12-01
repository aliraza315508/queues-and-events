import httpx

from app.core.config import (
    PRODUCT_SERVICE_URL,
    HTTP_TIMEOUT
)


def get_product_by_id(product_id: str) -> dict:

    response = httpx.get(
        f"{PRODUCT_SERVICE_URL}/products/{product_id}",
        timeout=HTTP_TIMEOUT
    )

    response.raise_for_status()

    return response.json()


def get_all_products() -> list[dict]:

    response = httpx.get(
        f"{PRODUCT_SERVICE_URL}/products",
        timeout=HTTP_TIMEOUT
    )

    response.raise_for_status()

    return response.json()