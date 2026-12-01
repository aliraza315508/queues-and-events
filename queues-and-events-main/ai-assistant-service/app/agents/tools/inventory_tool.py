from langchain_core.tools import tool

from app.integrations.inventory_client import (
    get_inventory_by_product_id
)


@tool
def get_inventory_status(product_id: str) -> dict:
    """Retrieve available and reserved inventory
    quantities using the product ID."""

    return get_inventory_by_product_id(product_id)