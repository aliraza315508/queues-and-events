
from langchain_core.documents import Document

from app.rag.vector_store import get_vector_store


# Number of final chunks returned to the LLM.
TOP_K = 4

# Number of initial candidate chunks.
FETCH_K = 12

# Balance relevance and diversity.
MMR_LAMBDA = 0.7


def get_project_retriever():

    vector_store = get_vector_store()

    retriever = vector_store.as_retriever(
        search_type="mmr",
        search_kwargs={
            "k": TOP_K,
            "fetch_k": FETCH_K,
            "lambda_mult": MMR_LAMBDA
        }
    )

    return retriever


def retrieve_project_documents(
    question: str
) -> list[Document]:

    if not question or not question.strip():
        raise ValueError(
            "Question cannot be empty."
        )

    retriever = get_project_retriever()

    documents = retriever.invoke(
        question.strip()
    )

    return documents


# Test semantic retrieval directly.
if __name__ == "__main__":

    question = (
        "What happens when payment fails for an order?"
    )

    documents = retrieve_project_documents(question)

    print(f"\nQuestion: {question}")
    print(f"Documents retrieved: {len(documents)}")

    for index, document in enumerate(
        documents,
        start=1
    ):

        print(f"\n--- Result {index} ---")

        print(
            f"Source: {document.metadata.get('source')}"
        )

        print(
            f"Chunk: {document.metadata.get('chunk_index')}"
        )

        print("Content:")
        print(document.page_content[:1000])
