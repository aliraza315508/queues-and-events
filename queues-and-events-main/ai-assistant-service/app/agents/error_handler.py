
import logging

import httpx


logger = logging.getLogger(__name__)


def handle_tool_error(error: Exception) -> str:

    logger.warning(
        "Agent tool execution failed: %s",
        type(error).__name__
    )

    if isinstance(error, httpx.TimeoutException):

        return (
            "Tool execution failed: "
            "The microservice request timed out."
        )

    if isinstance(error, httpx.ConnectError):

        return (
            "Tool execution failed: "
            "The microservice is currently unavailable."
        )

    if isinstance(error, httpx.HTTPStatusError):

        status_code = error.response.status_code

        if status_code == 404:

            return (
                "Tool execution failed: "
                "The requested resource was not found."
            )

        if status_code in (401, 403):

            return (
                "Tool execution failed: "
                "Access to the requested resource was denied."
            )

        if status_code >= 500:

            return (
                "Tool execution failed: "
                "The microservice encountered "
                "an internal error."
            )

        return (
            "Tool execution failed: "
            f"HTTP status {status_code}."
        )

    return (
        "Tool execution failed due to "
        "an unexpected error."
    )
