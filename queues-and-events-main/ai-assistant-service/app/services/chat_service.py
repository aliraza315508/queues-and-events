
from app.agents.graph import generate_agent_answer

from app.schemas.chat import ChatHistoryMessage


def generate_chat_response(
    message: str,
    history: list[ChatHistoryMessage] | None = None
) -> dict:

    return generate_agent_answer(
        message,
        history
    )
