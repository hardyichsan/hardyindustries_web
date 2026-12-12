import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Fragment } from 'react'
import { CopyButton } from '@/components/CopyButton'
import { CtaBlock } from '@/components/CtaBlock'
import { Gallery } from '@/components/Gallery'
import { ProjectArt } from '@/components/ProjectArt'
import { Toc } from '@/components/Toc'
import { WiringDiagram } from '@/components/WiringDiagram'
import { getCategory, getProject, projects } from '@/data/seed'
import { levels, ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, formatIDR, tr } from '@/lib/i18n'
import { site } from '@/lib/site'

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProject((await params).slug)
  if (!p) return {}
  return { title: tr(p.title, loc), description: tr(p.summary, loc) }
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const p = getProject((await params).slug)
  if (!p) notFound()
  const cat = getCategory(p.category)
  const t = p.tutorial
  const idx = projects.indexOf(p)

  const sections = t
    ? [
        { id: 's-story', label: tr(ui.story, loc) },
        { id: 's-gallery', label: tr(ui.gallery, loc) },
        ...(t.videoUrl ? [{ id: 's-video', label: tr(ui.video, loc) }] : []),
        { id: 's-bom', label: tr(ui.bom, loc) },
        { id: 's-wiring', label: tr(ui.wiring, loc) },
        { id: 's-code', label: tr(ui.code, loc) },
        { id: 's-steps', label: tr(ui.steps, loc) },
        { id: 's-gotchas', label: tr(ui.gotchas, loc) },
        { id: 's-downloads', label: tr(ui.downloads, loc) },
      ]
    : []

  const facts: [string, string][] = [
    [tr(ui.level, loc), tr(levels[p.level], loc)],
    [tr(ui.category, loc), cat ? tr(cat.name, loc) : ''],
    [tr(ui.version, loc), p.version],
    [tr(ui.platform, loc), p.platform],
    [tr(ui.buildTime, loc), tr(p.buildTime, loc)],
    [tr(ui.estCost, loc), p.cost],
  ]

  const bomTotal = t?.bom.reduce((sum, b) => sum + b.price * b.qty, 0) ?? 0

  return (
    <>
      <section className="band">
        <div className="wrap p-hero">
          <div>
            <div className="meta" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {cat && <span className="tag">{tr(cat.name, loc)}</span>}
              <span className="tag">{p.version}</span>
            </div>
            <h1 style={{ marginTop: 14 }}>{tr(p.title, loc)}</h1>
            <p className="mute" style={{ fontSize: 17 }}>{tr(p.summary, loc)}</p>
            <div className="facts">
              {facts.map(([k, v]) => (
                <div key={k}><small>{k}</small><b>{v}</b></div>
              ))}
            </div>
            <div className="btns">
              <a className="btn pri" href={site.whatsapp}>{tr(ui.orderSimilar, loc)}</a>
            </div>
          </div>
          <div className="ph"><ProjectArt kind={p.art} variant={idx} label={tr(p.title, loc)} /></div>
        </div>
      </section>

      {t && <Toc items={sections} />}

      <div className="band" style={{ paddingTop: 8 }}>
        <div className="doc">
          {t ? (
            <>
              <section id="s-story">
                <h2>{tr(ui.story, loc)}</h2>
                <div className="vv">
                  <div><h3>V1</h3><p>{tr(t.story.v1, loc)}</p></div>
                  <div className="v2"><h3>{p.version}</h3><p>{tr(t.story.v2, loc)}</p></div>
                </div>
              </section>

              <section id="s-gallery">
                <h2>{tr(ui.gallery, loc)}</h2>
                <Gallery
                  closeLabel="Tutup"
                  items={t.gallery.map((g, i) => ({
                    node: <ProjectArt kind={g.art} variant={i} label={tr(g.caption, loc)} />,
                    caption: tr(g.caption, loc),
                  }))}
                />
              </section>

              {t.videoUrl && (
                <section id="s-video">
                  <h2>{tr(ui.video, loc)}</h2>
                  <div className="video">
                    <iframe src={t.videoUrl} title={tr(p.title, loc)} loading="lazy" allowFullScreen />
                  </div>
                </section>
              )}

              <section id="s-bom">
                <h2>{tr(ui.bom, loc)}</h2>
                <div className="scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>{tr(ui.part, loc)}</th>
                        <th>{tr(ui.spec, loc)}</th>
                        <th className="n">{tr(ui.qty, loc)}</th>
                        <th className="n">{tr(ui.price, loc)}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {t.bom.map((b, i) => (
                        <tr key={i}>
                          <td>{tr(b.part, loc)}</td>
                          <td>{tr(b.spec, loc)}</td>
                          <td className="n">{b.qty}</td>
                          <td className="n">{b.price.toLocaleString('id-ID')}</td>
                        </tr>
                      ))}
                      <tr className="tbl-total">
                        <td colSpan={3}>{tr(ui.total, loc)}</td>
                        <td className="n">{formatIDR(bomTotal)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="s-wiring">
                <h2>{tr(ui.wiring, loc)}</h2>
                <div className="fig scroll"><WiringDiagram title={tr(ui.wiring, loc)} note={tr(t.wiring.note, loc)} /></div>
                <div className="scroll" style={{ marginTop: 16 }}>
                  <table>
                    <thead><tr><th>{tr(ui.pin, loc)}</th><th>{tr(ui.to, loc)}</th><th>{tr(ui.fn, loc)}</th></tr></thead>
                    <tbody>
                      {t.wiring.pins.map((r) => (
                        <tr key={r.pin}>
                          <td style={{ whiteSpace: 'nowrap' }}>{r.pin}</td>
                          <td>{r.to}</td>
                          <td>{tr(r.fn, loc)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="s-code">
                <h2>{tr(ui.code, loc)}</h2>
                <div className="codeh">
                  <code>{t.code.filename}</code>
                  <CopyButton text={t.code.source} label={tr(ui.copy, loc)} doneLabel={tr(ui.copied, loc)} />
                </div>
                <pre><code>{t.code.source}</code></pre>
              </section>

              <section id="s-steps">
                <h2>{tr(ui.steps, loc)}</h2>
                <ol className="steps">
                  {t.steps.map((s, i) => (
                    <li key={i}>
                      <div><h3>{tr(s.title, loc)}</h3><p>{tr(s.body, loc)}</p></div>
                    </li>
                  ))}
                </ol>
              </section>

              <section id="s-gotchas">
                <h2>{tr(ui.gotchas, loc)}</h2>
                {t.gotchas.map((g, i) => (
                  <Fragment key={i}>
                    <div className="gotcha"><b>{tr(g.title, loc)}</b>{tr(g.body, loc)}</div>
                  </Fragment>
                ))}
              </section>

              <section id="s-downloads">
                <h2>{tr(ui.downloads, loc)}</h2>
                <div className="dl">
                  {t.downloads.map((d) => (
                    <a key={d.name} href={d.href}>{d.name}<small>{d.size}</small></a>
                  ))}
                </div>
              </section>
            </>
          ) : (
            <section><p className="mute">{tr(ui.noTutorial, loc)}</p></section>
          )}
          <section style={{ border: 0 }}><CtaBlock /></section>
        </div>
      </div>
    </>
  )
}
