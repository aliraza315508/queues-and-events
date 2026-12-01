
from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    message: str = Field(
        min_length=1,
        max_length=2000,
        description="Administrator's question"
    )



class SourceReference(BaseModel):
    source: str
    chunk_index: int | str



class ChatResponse(BaseModel):
    answer: str
    sources : list[SourceReference] = Field(

        default_factory=list
    )