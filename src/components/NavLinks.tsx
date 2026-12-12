'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE, tr } from '@/lib/i18n'

const items = [
  { href: '/', label: ui.nav.home, match: (p: string) => p === '/' },
  { href: '/projects', label: ui.nav.projects, match: (p: string) => p.startsWith('/projects') },
  { href: '/blog', label: ui.nav.blog, match: (p: string) => p.startsWith('/blog') },
] as const

export function NavLinks() {
  const pathname = usePathname()
  return (
    <nav className="links" aria-label="Main">
      {items.map((i) => (
        <Link key={i.href} href={i.href} className={i.match(pathname) ? 'on' : undefined} aria-current={i.match(pathname) ? 'page' : undefined}>
          {tr(i.label, DEFAULT_LOCALE)}
        </Link>
      ))}
    </nav>
  )
}
