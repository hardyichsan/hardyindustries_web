import Link from 'next/link'
import { getCategories, getServices, getSite } from '@/lib/cms'
import { ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, tr } from '@/lib/i18n'
import { site as env } from '@/lib/site'

export async function Footer() {
  const [categories, services, site] = await Promise.all([getCategories(loc), getServices(loc), getSite(loc)])
  return (
    <footer className="band">
      <div className="wrap">
        <div className="cols">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-white.png" alt="Hardy Industries" style={{ height: 38, width: 'auto' }} />
            <p style={{ opacity: 0.8, maxWidth: '40ch' }}>{site.footerAbout ?? tr(ui.footAbout, loc)}</p>
          </div>
          <div>
            <b>{tr(ui.nav.projects, loc)}</b>
            {categories.map((c) => (
              <Link key={c.key} href={`/projects?c=${c.key}`}>
                {c.name}
              </Link>
            ))}
          </div>
          <div>
            <b>{tr(ui.nav.services, loc)}</b>
            {services.map((s) => (
              <a key={s.key} href={site.whatsapp}>
                {s.name}
              </a>
            ))}
          </div>
          <div>
            <b>{tr(ui.contact, loc)}</b>
            <a href={site.whatsapp}>WhatsApp</a>
            <a href={site.tokopedia}>Tokopedia</a>
            <a href={site.shopee}>Shopee</a>
            <Link href="/">{env.domain}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
