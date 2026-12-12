'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'

export type HeroSlide = {
  image: string
  tag: string
  title: string
  body: string
  primary?: { label: string; url: string }
  secondary?: { label: string; url: string }
}

const INTERVAL_MS = 7000

function Btn({ href, className, style, children }: { href: string; className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  return /^https?:\/\//.test(href) ? (
    <a className={className} style={style} href={href}>{children}</a>
  ) : (
    <Link className={className} style={style} href={href}>{children}</Link>
  )
}

/**
 * Home hero. One slide renders exactly like a static hero. With several slides it rotates,
 * pauses on hover/focus and never auto-plays for visitors who prefer reduced motion.
 * All slides stay in the DOM (stacked in one grid cell) so the height does not jump.
 */
export function HeroCarousel({ slides, labels }: { slides: HeroSlide[]; labels: { prev: string; next: string; go: string } }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(true)
  const n = slides.length

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n])

  useEffect(() => {
    if (n < 2 || paused || reduced) return
    const t = setInterval(() => go(1), INTERVAL_MS)
    return () => clearInterval(t)
  }, [n, paused, reduced, go])

  return (
    <section
      className="hero"
      aria-roledescription={n > 1 ? 'carousel' : undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={(e) => e.target.matches(':focus-visible') && setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="slides">
        {slides.map((s, k) => (
          <div
            key={k}
            className={`slide${k === i ? ' on' : ''}`}
            aria-hidden={k === i ? undefined : true}
            inert={k === i ? undefined : true}
            role={n > 1 ? 'group' : undefined}
            aria-roledescription={n > 1 ? 'slide' : undefined}
            aria-label={n > 1 ? `${k + 1} / ${n}` : undefined}
          >
            <div className="art">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image} alt="" fetchPriority={k === 0 ? 'high' : 'low'} loading={k === 0 ? 'eager' : 'lazy'} />
            </div>
            <div className="txt">
              <div className="box">
                <div>
                  {s.tag && <span className="tag">{s.tag}</span>}
                  {k === 0 ? <h1 style={{ marginTop: 12 }}>{s.title}</h1> : <h2 className="h1" style={{ marginTop: 12 }}>{s.title}</h2>}
                  {s.body && <p>{s.body}</p>}
                </div>
                <div className="btns">
                  {s.primary && <Btn className="btn pri" href={s.primary.url}>{s.primary.label}</Btn>}
                  {s.secondary && (
                    <Btn className="btn" style={{ background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,.5)' }} href={s.secondary.url}>
                      {s.secondary.label}
                    </Btn>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {n > 1 && (
        <div className="hero-nav">
          <button type="button" aria-label={labels.prev} onClick={() => go(-1)}>&larr;</button>
          <div className="dots">
            {slides.map((_, k) => (
              <button key={k} type="button" aria-label={`${labels.go} ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />
            ))}
          </div>
          <button type="button" aria-label={labels.next} onClick={() => go(1)}>&rarr;</button>
        </div>
      )}
    </section>
  )
}
