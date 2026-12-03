
import { useState } from 'react'
import { createPortal } from 'react-dom'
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


export default function AIAssistant() {

  const [isOpen, setIsOpen] = useState(false)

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

          <div className="ai-chat-body">

            <div className="ai-welcome-message">
              Hello! How can I help you manage
              your store today?
            </div>

          </div>

        </section>

      )}

    </div>,

    document.body

  )
}
