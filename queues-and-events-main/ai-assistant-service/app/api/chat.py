
from fastapi import APIRouter, HTTPException
from openai import OpenAIError
from langgraph.errors import GraphRecursionError

from app.schemas.chat import (
    ChatRequest,
    ChatResponse
)

from app.services.chat_service import (
    generate_chat_response
)


router = APIRouter()


@router.post("/ai/chat", response_model=ChatResponse)
def chat(request: ChatRequest):

    if not request.message.strip():

        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty"
        )

    try:

        result = generate_chat_response(
    request.message,
    request.history
)

        return ChatResponse(**result)

    except GraphRecursionError:

        raise HTTPException(
            status_code=503,
            detail=(
                "The AI assistant could not complete "
                "the request within its execution limit. "
                "Please try a more specific question."
            )
        )

    except OpenAIError:

        raise HTTPException(
            status_code=502,
            detail=(
                "AI service is currently unavailable"
            )
        )
