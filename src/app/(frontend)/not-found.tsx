import Link from 'next/link'
import { ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, tr } from '@/lib/i18n'

export default function NotFound() {
  return (
    <section className="band">
      <div className="wrap">
        <h1>{tr(ui.notFoundTitle, loc)}</h1>
        <p className="mute">404</p>
        <Link className="btn pri" href="/">{tr(ui.backHome, loc)}</Link>
      </div>
    </section>
  )
}
