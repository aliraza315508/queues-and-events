
from app.agents.tools.order_tool import (
    get_order_status
)

from app.agents.tools.customer_tool import (
    get_customer_details
)

from app.agents.tools.product_tool import (
    get_product_details
)

from app.agents.tools.inventory_tool import (
    get_inventory_status
)

from app.agents.tools.payment_tool import (
    get_payment_status
)

from app.agents.tools.notification_tool import (
    get_notification_status
)

from app.agents.tools.rag_tool import (
    search_project_knowledge
)


ADMIN_TOOLS = [
    get_order_status,
    get_customer_details,
    get_product_details,
    get_inventory_status,
    get_payment_status,
    get_notification_status,
    search_project_knowledge
]
