
export async function sendChatMessage(message, signal) {

  const response = await fetch('/ai/chat', {

    method: 'POST',

    headers: {
      'Content-Type': 'application/json'
    },

    body: JSON.stringify({
      message: message
    }),

    signal
  })

  if (!response.ok) {
    throw new Error(
      `Could not get AI response: ${response.status}`
    )
  }

  return response.json()
}
