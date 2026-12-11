'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

export type GalleryItem = { node: ReactNode; caption: string }

export function Gallery({ items, closeLabel }: { items: GalleryItem[]; closeLabel: string }) {
  const track = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const [open, setOpen] = useState<number | null>(null)

  const step = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.8, behavior: 'smooth' })
  const move = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length])
  const close = useCallback(() => {
    setOpen(null)
    opener.current?.focus()
  }, [])

  useEffect(() => {
    if (open === null) return
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      removeEventListener('keydown', onKey)
    }
  }, [open, close, move])

  return (
    <>
      <div
        className="gal"
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {items.map((it, i) => (
          <figure
            key={i}
            tabIndex={0}
            role="button"
            aria-label={`Zoom: ${it.caption}`}
            onClick={(e) => {
              opener.current = e.currentTarget
              setOpen(i)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                opener.current = e.currentTarget
                setOpen(i)
              }
            }}
          >
            <div>{it.node}</div>
            <figcaption>{it.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="galnav">
        <button type="button" className="btn" aria-label="Previous" onClick={() => step(-1)}>&larr;</button>
        <button type="button" className="btn" aria-label="Next" onClick={() => step(1)}>&rarr;</button>
      </div>
      {open !== null && (
        <div className="lb open" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="inr">
            <div className="fr">{items[open].node}</div>
            <div className="bar">
              <span>{items[open].caption} ({open + 1}/{items.length})</span>
              <div>
                <button type="button" aria-label="Previous" onClick={() => move(-1)}>&larr;</button>
                <button type="button" aria-label="Next" onClick={() => move(1)}>&rarr;</button>
                <button type="button" className="x" ref={closeBtn} onClick={close}>{closeLabel}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
