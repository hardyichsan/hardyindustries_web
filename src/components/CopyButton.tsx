'use client'

import { useState } from 'react'

export function CopyButton({ text, label, doneLabel }: { text: string; label: string; doneLabel: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className="btn"
      onClick={() => {
        navigator.clipboard
          .writeText(text)
          .then(() => {
            setDone(true)
            setTimeout(() => setDone(false), 2000)
          })
          .catch(() => {})
      }}
    >
      {done ? doneLabel : label}
    </button>
  )
}
