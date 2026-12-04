
from typing import Literal

from pydantic import BaseModel, Field


class ChatHistoryMessage(BaseModel):

    role: Literal["user", "assistant"]

    content: str = Field(
        min_length=1,
        max_length=6000
    )


class ChatRequest(BaseModel):

    message: str = Field(
        min_length=1,
        max_length=2000,
        description="Administrator's question"
    )

    history: list[ChatHistoryMessage] = Field(
        default_factory=list,
        max_length=10
    )


class SourceReference(BaseModel):

    source: str

    chunk_index: int | str


class ChatResponse(BaseModel):

    answer: str

    sources: list[SourceReference] = Field(
        default_factory=list
    )
