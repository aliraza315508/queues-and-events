from app.rag.rag_chain import generate_rag_answer


def generate_chat_response(message: str) -> dict:
    return generate_rag_answer(message)