from langchain_core.tools import tool

from app.integrations.product_client import (
    get_product_by_id
)


@tool
def get_product_details(product_id: str) -> dict:
    """Retrieve product details, including name,
    SKU, price and active status using the product ID."""

    return get_product_by_id(product_id)