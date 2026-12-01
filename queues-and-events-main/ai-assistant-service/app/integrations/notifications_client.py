import httpx

from app.core.config import (
    NOTIFICATION_SERVICE_URL,
    HTTP_TIMEOUT
)


def get_notifications_by_order_id(
    order_id: str
) -> list[dict]:

    response = httpx.get(
        f"{NOTIFICATION_SERVICE_URL}/api/notifications/order/{order_id}",
        timeout=HTTP_TIMEOUT
    )

    response.raise_for_status()

    return response.json()