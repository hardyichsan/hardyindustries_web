'use client'

import { useRowLabel } from '@payloadcms/ui'

const KEYS = ['part', 'title', 'pin', 'filename', 'label', 'caption', 'text', 'name'] as const

/** Shows the row's own text (part name, step title, pin, ...) instead of "Item 01" in array fields. */
export const RowLabel = () => {
  const { data, rowNumber } = useRowLabel<Record<string, unknown>>()
  const key = KEYS.find((k) => typeof data?.[k] === 'string' && (data[k] as string).trim())
  const n = String((rowNumber ?? 0) + 1).padStart(2, '0')
  return <span>{key ? `${n}. ${String(data[key]).slice(0, 80)}` : `Baris ${n}`}</span>
}
