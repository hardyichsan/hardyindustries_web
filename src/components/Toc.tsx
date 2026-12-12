'use client'

import { useEffect, useRef, useState } from 'react'

export type TocItem = { id: string; label: string }

/** Sticky section nav with scroll-spy. */
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id)
  const nav = useRef<HTMLElement>(null)

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    items.forEach((i) => {
      const el = document.getElementById(i.id)
      if (el) spy.observe(el)
    })
    return () => spy.disconnect()
  }, [items])

  useEffect(() => {
    const a = nav.current?.querySelector<HTMLElement>('a.on')
    if (a && nav.current) nav.current.scrollTo({ left: a.offsetLeft - nav.current.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' })
  }, [active])

  return (
    <nav className="toc" ref={nav} aria-label="Sections">
      {items.map((i) => (
        <a
          key={i.id}
          href={`#${i.id}`}
          className={active === i.id ? 'on' : undefined}
          onClick={(e) => {
            e.preventDefault()
            document.getElementById(i.id)?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          {i.label}
        </a>
      ))}
    </nav>
  )
}
