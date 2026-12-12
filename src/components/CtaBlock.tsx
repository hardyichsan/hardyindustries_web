import { getSite } from '@/lib/cms'
import { ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, tr } from '@/lib/i18n'
import type { Cta } from '@/lib/types'

export async function CtaBlock({ cta }: { cta?: Cta }) {
  const s = await getSite(loc)
  const links = cta ?? s
  return (
    <div className="cta">
      <div>
        <h2>{s.ctaTitle ?? tr(ui.ctaTitle, loc)}</h2>
        <p>{s.ctaText ?? tr(ui.ctaText, loc)}</p>
      </div>
      <div className="btns">
        <a className="btn pri" href={links.whatsapp}>{tr(ui.wa, loc)}</a>
        <a className="btn" href={links.tokopedia}>{tr(ui.tokopedia, loc)}</a>
        <a className="btn" href={links.shopee}>{tr(ui.shopee, loc)}</a>
      </div>
    </div>
  )
}
