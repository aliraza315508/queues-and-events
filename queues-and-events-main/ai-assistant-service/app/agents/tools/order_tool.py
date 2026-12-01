from langchain_core.tools import tool

from app.integrations.orders_client import (
    get_order_by_id
)


@tool
def get_order_status(order_id: str) -> dict:
    """Retrieve order details and current order status
    using the order ID."""

    return get_order_by_id(order_id)