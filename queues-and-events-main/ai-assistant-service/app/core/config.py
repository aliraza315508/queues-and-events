
import os
from pathlib import Path

from dotenv import load_dotenv


# AI Assistant service root.
SERVICE_ROOT = Path(__file__).resolve().parents[2]


# Load environment variables.
load_dotenv(SERVICE_ROOT / ".env")


# Microservice configuration.
ORDER_SERVICE_URL = os.getenv(
    "ORDER_SERVICE_URL",
    "http://localhost:8081"
)

CUSTOMER_SERVICE_URL = os.getenv(
    "CUSTOMER_SERVICE_URL",
    "http://localhost:8082"
)

PRODUCT_SERVICE_URL = os.getenv(
    "PRODUCT_SERVICE_URL",
    "http://localhost:8083"
)

INVENTORY_SERVICE_URL = os.getenv(
    "INVENTORY_SERVICE_URL",
    "http://localhost:8084"
)

PAYMENT_SERVICE_URL = os.getenv(
    "PAYMENT_SERVICE_URL",
    "http://localhost:8085"
)

NOTIFICATION_SERVICE_URL = os.getenv(
    "NOTIFICATION_SERVICE_URL",
    "http://localhost:8086"
)


# HTTP client configuration.
HTTP_TIMEOUT = float(
    os.getenv("HTTP_TIMEOUT", "5.0")
)


# OpenAI configuration.
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")


# Database configuration.
# Database configuration.
AI_DATABASE_URL = os.getenv("AI_DATABASE_URL")

VECTOR_TABLE_NAME = os.getenv(
    "VECTOR_TABLE_NAME",
    "project_documents"
)


# LLM configuration.
LLM_MODEL = os.getenv(
    "LLM_MODEL",
    "gpt-4.1-mini"
)

LLM_TEMPERATURE = float(
    os.getenv("LLM_TEMPERATURE", "0")
)

LLM_MAX_TOKENS = int(
    os.getenv("LLM_MAX_TOKENS", "1000")
)

LLM_TIMEOUT = float(
    os.getenv("LLM_TIMEOUT", "30")
)

LLM_MAX_RETRIES = int(
    os.getenv("LLM_MAX_RETRIES", "2")
)


# Embedding configuration.
EMBEDDING_MODEL = os.getenv(
    "EMBEDDING_MODEL",
    "text-embedding-3-small"
)

EMBEDDING_DIMENSIONS = int(
    os.getenv("EMBEDDING_DIMENSIONS", "1536")
)

