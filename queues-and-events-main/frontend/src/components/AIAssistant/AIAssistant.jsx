
import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { sendChatMessage } from '../../api/aiAssistantApi'
import SourceReferences from './SourceReferences'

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

  const [failedMessage, setFailedMessage] = useState('')

  const messagesEndRef = useRef(null)

  const requestInProgressRef = useRef(false)

  const conversationHistoryRef = useRef([])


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

async function submitMessage(message, isRetry = false) {

  message = message.trim()

  if (!message || requestInProgressRef.current) {
    return
  }


  // Immediately lock new requests.
  requestInProgressRef.current = true

  setError('')
  setFailedMessage('')
  setIsLoading(true)


  // Do not duplicate the user message when retrying.
  if (!isRetry) {

    setMessages(previous => [
      ...previous,
      {
        role: 'user',
        content: message
      }
    ])

    setInput('')

  }


  try {

const response = await sendChatMessage(
  message,
  undefined,
  conversationHistoryRef.current
)

// Store successfully completed conversation turns.
conversationHistoryRef.current = [
  ...conversationHistoryRef.current,
  {
    role: 'user',
    content: message
  },
  {
    role: 'assistant',
    content: response.answer.slice(0, 6000)
  }
].slice(-10)
    setMessages(previous => [
      ...previous,
      {
        role: 'assistant',
        content: response.answer,
        sources: Array.isArray(response.sources)
          ? response.sources
          : []
      }
    ])


  } catch (error) {

    setError(
      error.message ||
      'Something went wrong. Please try again.'
    )

    setFailedMessage(message)


  } finally {

    requestInProgressRef.current = false

    setIsLoading(false)

  }
}


function handleSend(event) {

  event.preventDefault()

  submitMessage(input)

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

    {message.role === 'assistant' ? (

      <>

        <div className="ai-markdown">

          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            skipHtml
            disallowedElements={['img']}
            components={{
              a: ({ children }) => (
                <span>{children}</span>
              )
            }}
          >
            {message.content}
          </ReactMarkdown>

        </div>

        <SourceReferences
          sources={message.sources}
        />

      </>

    ) : (

      message.content

    )}

  </div>

))}



     
{isLoading && (

  <div className="ai-message ai-message-assistant">

    <div className="ai-thinking" role="status">

      <span>Thinking</span>

      <div
        className="ai-thinking-dots"
        aria-hidden="true"
      >

        <span />
        <span />
        <span />

      </div>

    </div>

  </div>

)}



    
{error && (

  <div className="ai-error-message">

    <div
      className="ai-error-title"
      role="alert"
    >

      Request failed

    </div>

    <div className="ai-error-description">

      {error}

    </div>


    {failedMessage && (

      <button

        type="button"

        className="ai-retry-button"

        disabled={isLoading}

        onClick={() =>
          submitMessage(failedMessage, true)
        }

      >

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 7v5h-5" />
          <path d="M4 17v-5h5" />
          <path d="M6 8a7 7 0 0 1 12-2l2 6" />
          <path d="M18 16a7 7 0 0 1-12 2l-2-6" />
        </svg>

        Retry

      </button>

    )}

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
