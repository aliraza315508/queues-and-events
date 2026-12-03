
import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { sendChatMessage } from '../../api/aiAssistantApi'
import './AIAssistant.css'


function BotIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="7" width="16" height="14" rx="4" />
      <path d="M12 3v4M1 12v5M23 12v5" />
      <path d="M9 12v2M15 12v2M9 17h6" />
    </svg>
  )
}


function SendIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m22 2-7 20-4-9-9-4 20-7Z" />
      <path d="M22 2 11 13" />
    </svg>
  )
}


export default function AIAssistant() {

  const [isOpen, setIsOpen] = useState(false)

  const [input, setInput] = useState('')

  const [messages, setMessages] = useState([])

  const [isLoading, setIsLoading] = useState(false)

  const [error, setError] = useState('')

  const messagesEndRef = useRef(null)


  // Automatically scroll to the latest message.
  useEffect(() => {

    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'end'
      })
    }

  }, [messages, isLoading, isOpen, error])


  // Submit a message to the AI service.
  async function handleSend(event) {

    event.preventDefault()

    const message = input.trim()

    if (!message || isLoading) {
      return
    }

    setError('')

    setMessages(previous => [
      ...previous,
      {
        role: 'user',
        content: message
      }
    ])

    setInput('')
    setIsLoading(true)

    try {

      const response = await sendChatMessage(message)

      setMessages(previous => [
        ...previous,
        {
          role: 'assistant',
          content: response.answer,
          sources: response.sources || []
        }
      ])

    } catch {

      setError(
        'Unable to connect to the AI Assistant. Please try again.'
      )

    } finally {

      setIsLoading(false)

    }
  }


  return createPortal(

    <div className="ai-assistant">

      {!isOpen ? (

        <button
          type="button"
          className="ai-chat-button"
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Assistant"
        >
          <BotIcon />
          <span>Chat</span>
        </button>

      ) : (

        <section
          className="ai-chat-window"
          aria-label="AI Assistant"
        >

          <header className="ai-chat-header">

            <div className="ai-chat-title">
              <BotIcon />
              <h2>AI Assistant</h2>
            </div>

            <button
              type="button"
              className="ai-chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI Assistant"
            >
              ×
            </button>

          </header>


          <div
            className="ai-chat-body"
            role="log"
            aria-live="polite"
          >

            <div className="ai-welcome-message">
              Hello! How can I help you manage
              your store today?
            </div>


            {messages.map((message, index) => (

              <div
                key={index}
                className={`ai-message ai-message-${message.role}`}
              >

                {message.content}

              </div>

            ))}


            {isLoading && (

              <div className="ai-message ai-message-assistant">
                Thinking...
              </div>

            )}


            {error && (

              <div className="ai-error-message">
                {error}
              </div>

            )}


            <div ref={messagesEndRef} />

          </div>


          <form
            className="ai-chat-form"
            onSubmit={handleSend}
          >

            <input
              type="text"
              className="ai-chat-input"
              placeholder="Ask me anything..."
              aria-label="Chat message"
              value={input}
              onChange={event => setInput(event.target.value)}
              maxLength={2000}
              autoComplete="off"
              autoFocus
            />

            <button
              type="submit"
              className="ai-send-button"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
            >
              <SendIcon />
            </button>

          </form>

        </section>

      )}

    </div>,

    document.body

  )
}
