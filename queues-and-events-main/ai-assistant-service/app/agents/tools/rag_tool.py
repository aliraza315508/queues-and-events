
from langchain_core.tools import tool

from app.rag.retriever import (
    retrieve_project_documents
)

from app.rag.rag_chain import build_context


@tool(response_format="content_and_artifact")
def search_project_knowledge(
    question: str
) -> tuple[str, dict]:
    """Search project source code and documentation
    to explain architecture, business logic,
    Kafka events, RabbitMQ, error handling
    and microservice behavior."""

    documents = retrieve_project_documents(question)

    if not documents:
        return (
            "No relevant project information was found.",
            {"sources": []}
        )

    context = build_context(documents)

    sources = []

    for document in documents:

        sources.append({
            "source": document.metadata.get(
                "source", "Unknown"
            ),
            "chunk_index": document.metadata.get(
                "chunk_index", "Unknown"
            )
        })

    return context, {"sources": sources}
