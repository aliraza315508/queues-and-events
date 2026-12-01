from fastapi import APIRouter, HTTPException
from openai import OpenAIError

from app.schemas.chat import ChatRequest, ChatResponse
from app.services.chat_service import generate_chat_response


router = APIRouter()


@router.post("/ai/chat", response_model=ChatResponse)
def chat(request: ChatRequest):

    if not request.message.strip():
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty"
        )

    try:
        result = generate_chat_response(request.message)

        return ChatResponse(**result)

    except OpenAIError:
        raise HTTPException(
            status_code=502,
            detail="AI service is currently unavailable"
        )