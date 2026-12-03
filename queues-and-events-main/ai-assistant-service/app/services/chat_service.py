
from app.agents.graph import generate_agent_answer


def generate_chat_response(message: str) -> dict:

    return generate_agent_answer(message)
