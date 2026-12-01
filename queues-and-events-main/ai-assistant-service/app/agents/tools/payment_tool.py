from langchain_core.tools import tool

from app.integrations.payments_client import (
    get_payment_by_order_id
)


@tool
def get_payment_status(order_id: str) -> dict:
    """Retrieve payment status, amount and
    payment method using the order ID."""

    return get_payment_by_order_id(order_id)