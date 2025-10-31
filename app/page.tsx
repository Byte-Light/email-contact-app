// app/page.tsx
'use client'

import React, { useState } from 'react'

export default function ContactPage(): JSX.Element {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorText, setErrorText] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    setErrorText('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })

      if (res.ok) {
        setStatus('success')
        setName('')
        setEmail('')
        setMessage('')
      } else {
        const body = await res.json().catch(() => ({}))
        setErrorText(body?.error || 'Failed to send')
        setStatus('error')
      }
    } catch (err) {
      setErrorText(String(err))
      setStatus('error')
    }
  }

  return (
    <main className="bg-white p-8 rounded-2xl shadow">
      <h1 className="text-2xl font-semibold mb-4">Contact</h1>
      <p className="text-sm text-gray-600 mb-6">Send me a message — it'll be emailed to me.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium" htmlFor="name">Name</label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="mt-1 block w-full rounded-md border px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium" htmlFor="email">Email</label>
          <input
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
            className="mt-1 block w-full rounded-md border px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium" htmlFor="message">Message</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={6}
            className="mt-1 block w-full rounded-md border px-3 py-2"
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
        </div>
      </form>

      <div className="mt-4" aria-live="polite">
        {status === 'success' && <p className="text-green-600">Message sent! Thank you.</p>}
        {status === 'error' && <p className="text-red-600">Error sending: {errorText}</p>}
      </div>
    </main>
  )
}
