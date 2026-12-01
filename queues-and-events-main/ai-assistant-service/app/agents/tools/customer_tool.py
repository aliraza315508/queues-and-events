from langchain_core.tools import tool

from app.integrations.customer_client import (
    get_customer_by_id
)


@tool
def get_customer_details(customer_id: str) -> dict:
    """Retrieve basic customer information
    using the customer ID."""

    customer = get_customer_by_id(customer_id)

    return {
        "id": customer.get("id"),
        "fullName": customer.get("fullName")
    }