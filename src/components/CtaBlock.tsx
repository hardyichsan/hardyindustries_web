import { ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, tr } from '@/lib/i18n'
import { site } from '@/lib/site'

export function CtaBlock() {
  return (
    <div className="cta">
      <div>
        <h2>{tr(ui.ctaTitle, loc)}</h2>
        <p>{tr(ui.ctaText, loc)}</p>
      </div>
      <div className="btns">
        <a className="btn pri" href={site.whatsapp}>{tr(ui.wa, loc)}</a>
        <a className="btn" href={site.tokopedia}>{tr(ui.tokopedia, loc)}</a>
        <a className="btn" href={site.shopee}>{tr(ui.shopee, loc)}</a>
      </div>
    </div>
  )
}
