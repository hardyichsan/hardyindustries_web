import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Fragment } from 'react'
import { CopyButton } from '@/components/CopyButton'
import { CtaBlock } from '@/components/CtaBlock'
import { Gallery } from '@/components/Gallery'
import { Toc } from '@/components/Toc'
import { WiringDiagram } from '@/components/WiringDiagram'
import { Photo } from '@/components/Media'
import { getProject } from '@/lib/cms'
import { levels, ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, formatIDR, tr } from '@/lib/i18n'

type Params = { slug: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = await getProject((await params).slug, loc)
  if (!p) return {}
  return { title: p.title, description: p.summary, openGraph: p.cover ? { images: [p.cover.url] } : undefined }
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const p = await getProject((await params).slug, loc)
  if (!p) notFound()
  const cat = p.category
  const t = p.tutorial
  const hasStory = !!(p.story.v1 || p.story.v2)

  const sections = [
    ...(hasStory ? [{ id: 's-story', label: tr(ui.story, loc) }] : []),
    ...(p.gallery.length ? [{ id: 's-gallery', label: tr(ui.gallery, loc) }] : []),
    ...(p.videoEmbedUrl ? [{ id: 's-video', label: tr(ui.video, loc) }] : []),
    ...(t?.bom.length ? [{ id: 's-bom', label: tr(ui.bom, loc) }] : []),
    ...(t && (t.wiring.pins.length || t.wiring.image) ? [{ id: 's-wiring', label: tr(ui.wiring, loc) }] : []),
    ...(t?.code.length ? [{ id: 's-code', label: tr(ui.code, loc) }] : []),
    ...(t?.steps.length ? [{ id: 's-steps', label: tr(ui.steps, loc) }] : []),
    ...(t?.gotchas.length ? [{ id: 's-gotchas', label: tr(ui.gotchas, loc) }] : []),
    ...(t?.downloads.length ? [{ id: 's-downloads', label: tr(ui.downloads, loc) }] : []),
  ]

  const facts = (
    [
      [tr(ui.level, loc), tr(levels[p.level], loc)],
      [tr(ui.category, loc), cat?.name ?? ''],
      [tr(ui.version, loc), p.version],
      [tr(ui.platform, loc), p.platform],
      [tr(ui.buildTime, loc), p.buildTime],
      [tr(ui.estCost, loc), p.cost ? formatIDR(p.cost) : ''],
    ] as [string, string][]
  ).filter(([, v]) => v)

  const bomTotal = t?.bom.reduce((sum, b) => sum + b.price * b.qty, 0) ?? 0

  return (
    <>
      <section className="band">
        <div className="wrap p-hero">
          <div>
            <div className="meta" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {cat && <span className="tag">{cat.name}</span>}
              <span className="tag">{p.version}</span>
            </div>
            <h1 style={{ marginTop: 14 }}>{p.title}</h1>
            <p className="mute" style={{ fontSize: 17 }}>{p.summary}</p>
            {p.tags.length > 0 && (
              <div className="meta" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
                {p.tags.map((x) => <span key={x} className="tag">{x}</span>)}
              </div>
            )}
            <div className="facts">
              {facts.map(([k, v]) => (
                <div key={k}><small>{k}</small><b>{v}</b></div>
              ))}
            </div>
            <div className="btns">
              <a className="btn pri" href={p.cta.whatsapp}>{tr(ui.orderSimilar, loc)}</a>
            </div>
          </div>
          <div className="ph"><Photo image={p.cover} art={p.art} variant={1} label={p.title} priority /></div>
        </div>
      </section>

      {sections.length > 0 && <Toc items={sections} />}

      <div className="band" style={{ paddingTop: 8 }}>
        <div className="doc">
          {hasStory && (
            <section id="s-story">
              <h2>{tr(ui.story, loc)}</h2>
              <div className="vv">
                <div><h3>V1</h3><p>{p.story.v1}</p></div>
                <div className="v2"><h3>{p.version}</h3><p>{p.story.v2}</p></div>
              </div>
            </section>
          )}

          {p.gallery.length > 0 && (
            <section id="s-gallery">
              <h2>{tr(ui.gallery, loc)}</h2>
              <Gallery
                closeLabel="Tutup"
                items={p.gallery.map((g, i) => ({
                  node: <Photo image={g.image} art={p.art} variant={i} label={g.caption || p.title} />,
                  caption: g.caption,
                }))}
              />
            </section>
          )}

          {p.videoEmbedUrl && (
            <section id="s-video">
              <h2>{tr(ui.video, loc)}</h2>
              <div className="video">
                <iframe src={p.videoEmbedUrl} title={p.title} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
              </div>
            </section>
          )}

          {t ? (
            <>
              {t.bom.length > 0 && (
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
                            <td>
                              {b.part}
                              {b.buyUrl && (
                                <a className="buy" href={b.buyUrl} target="_blank" rel="noopener noreferrer sponsored">{tr(ui.buy, loc)} &rarr;</a>
                              )}
                            </td>
                            <td>{b.spec}</td>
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
              )}

              {(t.wiring.pins.length > 0 || t.wiring.image) && (
                <section id="s-wiring">
                  <h2>{tr(ui.wiring, loc)}</h2>
                  {t.wiring.image ? (
                    <div className="fig">
                      <Photo image={t.wiring.image} art={p.art} label={t.wiring.note || tr(ui.wiring, loc)} />
                      {t.wiring.note && <p className="mute">{t.wiring.note}</p>}
                    </div>
                  ) : (
                    // The built-in drawing is specific to ESP32 + MAX485 + sensor builds.
                    t.wiring.pins.some((r) => /MAX485/i.test(r.to)) && (
                      <div className="fig scroll"><WiringDiagram title={tr(ui.wiring, loc)} note={t.wiring.note} /></div>
                    )
                  )}
                  {t.wiring.pins.length > 0 && (
                    <div className="scroll" style={{ marginTop: 16 }}>
                      <table>
                        <thead><tr><th>{tr(ui.pin, loc)}</th><th>{tr(ui.to, loc)}</th><th>{tr(ui.fn, loc)}</th></tr></thead>
                        <tbody>
                          {t.wiring.pins.map((r, i) => (
                            <tr key={i}>
                              <td style={{ whiteSpace: 'nowrap' }}>{r.pin}</td>
                              <td>{r.to}</td>
                              <td>{r.fn}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              )}

              {t.code.length > 0 && (
                <section id="s-code">
                  <h2>{tr(ui.code, loc)}</h2>
                  {t.code.map((f, i) => (
                    <div key={i} style={{ marginTop: i ? 20 : 0 }}>
                      <div className="codeh">
                        <code>{f.filename}</code>
                        <CopyButton text={f.source} label={tr(ui.copy, loc)} doneLabel={tr(ui.copied, loc)} />
                      </div>
                      <pre><code>{f.source}</code></pre>
                    </div>
                  ))}
                </section>
              )}

              {t.steps.length > 0 && (
                <section id="s-steps">
                  <h2>{tr(ui.steps, loc)}</h2>
                  <ol className="steps">
                    {t.steps.map((s, i) => (
                      <li key={i}>
                        <div>
                          <h3>{s.title}</h3>
                          <p>{s.body}</p>
                          {s.image && <Photo image={s.image} art={p.art} label={s.title} />}
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {t.gotchas.length > 0 && (
                <section id="s-gotchas">
                  <h2>{tr(ui.gotchas, loc)}</h2>
                  {t.gotchas.map((g, i) => (
                    <Fragment key={i}>
                      <div className="gotcha"><b>{g.title}</b>{g.body}</div>
                    </Fragment>
                  ))}
                </section>
              )}

              {t.downloads.length > 0 && (
                <section id="s-downloads">
                  <h2>{tr(ui.downloads, loc)}</h2>
                  <div className="dl">
                    {t.downloads.map((d, i) => (
                      <a key={i} href={d.href} download>{d.name}<small>{d.size}</small></a>
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : (
            <section><p className="mute">{tr(ui.noTutorial, loc)}</p></section>
          )}
          <section style={{ border: 0 }}><CtaBlock cta={p.cta} /></section>
        </div>
      </div>
    </>
  )
}
