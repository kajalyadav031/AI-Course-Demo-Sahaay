import { useEffect, useState } from 'react'
import './App.css'
import { supabase } from './supabaseClient'

// All data below is fictional and is for classroom demo use only.
const FAQS = [
  {
    question: 'How do I reset my password?',
    answer:
      'Select "Forgot password" on the sign-in page and follow the link we email you. (Demo data)',
  },
  {
    question: 'Where can I track my order?',
    answer:
      'Open "My Orders" in the menu. Each order shows its current shipping status. (Demo data)',
  },
  {
    question: 'What is your return policy?',
    answer:
      'Items can be returned within 30 days in original condition. (Demo data)',
  },
]

// Simple canned replies. No AI service is called; this is only a demo.
function getDemoReply(message) {
  const text = message.toLowerCase()
  if (text.includes('password')) {
    return 'You can reset your password from the "Forgot password" link. (Demo reply)'
  }
  if (text.includes('order') || text.includes('track')) {
    return 'Your demo order #1001 is on its way. (Demo reply)'
  }
  if (text.includes('return') || text.includes('refund')) {
    return 'Returns are accepted within 30 days. (Demo reply)'
  }
  return 'Thanks for your message! A support agent would reply here. (Demo reply)'
}

function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'bot',
      text: 'Hi, I am the Sahaay demo assistant. Ask me about orders, returns, or passwords.',
    },
  ])
  const [draft, setDraft] = useState('')
  const [faqs, setFaqs] = useState(FAQS)

  // Load published FAQs from Supabase. Row Level Security returns only published rows.
  // If Supabase is not configured or the request fails, the built-in demo FAQs stay on screen.
  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    supabase
      .from('faq_entries')
      .select('id, question, answer')
      .eq('is_published', true)
      .order('id')
      .then(({ data, error }) => {
        if (!cancelled && !error && data && data.length > 0) {
          setFaqs(data)
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  function handleSend(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return

    const nextId = messages.length + 1
    setMessages((prev) => [
      ...prev,
      { id: nextId, from: 'user', text },
      { id: nextId + 1, from: 'bot', text: getDemoReply(text) },
    ])
    setDraft('')
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Sahaay</h1>
        <p className="tagline">Friendly customer support, demo edition</p>
        <span className="demo-label">Demo data</span>
      </header>

      <main>
        <section className="card-section">
          <h2>Frequently asked questions</h2>
          <div className="faq-grid">
            {faqs.map((faq) => (
              <article className="faq-card" key={faq.id ?? faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="chat" aria-label="Demo chat">
          <h2>Try the chat</h2>
          <div className="chat-log">
            {messages.map((msg) => (
              <div key={msg.id} className={`bubble ${msg.from}`}>
                <span className="sender">
                  {msg.from === 'bot' ? 'Sahaay' : 'You'}
                </span>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>

          <form className="chat-form" onSubmit={handleSend}>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a message, for example: track my order"
              aria-label="Message"
            />
            <button type="submit">Send</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        Sahaay is a fictional demo. No real customers, orders, or accounts are used.
      </footer>
    </div>
  )
}

export default App
