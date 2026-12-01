import httpx

from app.core.config import (
    CUSTOMER_SERVICE_URL,
    HTTP_TIMEOUT
)


def get_customer_by_id(customer_id: str) -> dict:

    response = httpx.get(
        f"{CUSTOMER_SERVICE_URL}/customers/{customer_id}",
        timeout=HTTP_TIMEOUT
    )

    response.raise_for_status()

    return response.json()


def get_all_customers() -> list[dict]:

    response = httpx.get(
        f"{CUSTOMER_SERVICE_URL}/customers",
        timeout=HTTP_TIMEOUT
    )

    response.raise_for_status()

    return response.json()