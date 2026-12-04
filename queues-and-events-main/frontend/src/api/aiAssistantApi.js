
const REQUEST_TIMEOUT = 120000


function getErrorMessage(status) {

  switch (status) {

    case 400:
      return 'Invalid request. Please check your message.'

    case 401:
      return 'Authentication is required.'

    case 403:
      return 'You do not have permission to access the AI Assistant.'

    case 422:
      return 'Invalid message. Please check your input.'

    case 429:
      return 'Too many requests. Please try again later.'

    case 500:
      return 'The AI Assistant encountered an internal error.'

    case 502:
    case 503:
      return 'The AI Assistant service is currently unavailable.'

    case 504:
      return 'The AI Assistant took too long to respond.'

    default:
      return `Request failed with HTTP status ${status}.`
  }
}


export async function sendChatMessage(
  message,
  signal,
  history = []
) {
  const controller = new AbortController()

  let timedOut = false

  const timeoutId = setTimeout(() => {

    timedOut = true
    controller.abort()

  }, REQUEST_TIMEOUT)


  const handleAbort = () => controller.abort()

  if (signal?.aborted) {
    controller.abort()
  } else {
    signal?.addEventListener('abort', handleAbort)
  }


  try {

    const response = await fetch('/ai/chat', {

      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

  body: JSON.stringify({
  message: message,
  history: history
}),

      signal: controller.signal

    })


    if (!response.ok) {

      throw new Error(
        getErrorMessage(response.status)
      )

    }


    const data = await response.json()

    if (
      typeof data?.answer !== 'string' ||
      !data.answer.trim()
    ) {

      throw new Error(
        'The AI Assistant returned an invalid response.'
      )

    }

    return data


  } catch (error) {

    if (timedOut) {

      throw new Error(
        'The request timed out. Please try again.'
      )

    }

    if (error.name === 'AbortError') {

      throw new Error(
        'The request was cancelled.'
      )

    }

    if (error instanceof TypeError) {

      throw new Error(
        'Unable to connect to the AI Assistant. Check that the service is running.'
      )

    }

    if (error instanceof SyntaxError) {

      throw new Error(
        'The AI Assistant returned an invalid JSON response.'
      )

    }

    throw error


  } finally {

    clearTimeout(timeoutId)

    signal?.removeEventListener(
      'abort',
      handleAbort
    )

  }
}
