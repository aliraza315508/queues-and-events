from langchain_core.tools import tool

from app.integrations.notifications_client import (
    get_notifications_by_order_id
)


@tool
def get_notification_status(order_id: str) -> list[dict]:
    """Retrieve notification types and delivery
    statuses associated with an order ID."""

    notifications = get_notifications_by_order_id(
        order_id
    )

    return [
        {
            "id": notification.get("id"),
            "orderId": notification.get("orderId"),
            "notificationType": notification.get(
                "notificationType"
            ),
            "status": notification.get("status"),
            "createdAt": notification.get("createdAt"),
            "updatedAt": notification.get("updatedAt")
        }
        for notification in notifications
    ]