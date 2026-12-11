import Link from 'next/link'
import { NavLinks } from './NavLinks'

export function Header() {
  return (
    <header className="nav">
      <div className="wrap">
        <Link className="logo" href="/" aria-label="Hardy Industries">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lg-l" src="/brand/logo.png" alt="Hardy Industries" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lg-d" src="/brand/logo-white.png" alt="" aria-hidden="true" />
        </Link>
        <NavLinks />
        {/* Language switcher (ID/EN) arrives in Phase 3. */}
      </div>
    </header>
  )
}
