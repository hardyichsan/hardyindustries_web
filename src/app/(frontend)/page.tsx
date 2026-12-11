import Link from 'next/link'
import { ProjectCard } from '@/components/ProjectCard'
import { categories, getCategory, projects, services } from '@/data/seed'
import { ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, tr } from '@/lib/i18n'
import { site } from '@/lib/site'

export default function HomePage() {
  const featured = projects[0]
  const featuredCat = getCategory(featured.category)
  const latest = projects.slice(1, 6)

  return (
    <>
      <section className="hero">
        <div className="art">
          {/* Phase 2: banner image, text, button and schedule come from the Banner collection. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/banner.jpg" alt="Hardy Industries" fetchPriority="high" />
        </div>
        <div className="txt">
          <div className="box">
            <div>
              <span className="tag">{featuredCat && tr(featuredCat.name, loc)} · {featured.version}</span>
              <h1 style={{ marginTop: 12 }}>{tr(featured.title, loc)}</h1>
              <p>{tr(featured.summary, loc)}</p>
            </div>
            <div className="btns">
              <Link className="btn pri" href={`/projects/${featured.slug}`}>{tr(ui.seeProject, loc)}</Link>
              <a className="btn" style={{ background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,.5)' }} href={site.whatsapp}>
                {tr(ui.orderSimilar, loc)}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sec-h"><h2>{tr(ui.catsTitle, loc)}</h2></div>
          <div className="cats">
            {categories.map((c) => (
              <Link key={c.key} className="cat" href={`/projects?c=${c.key}`}>
                <b>{tr(c.name, loc)}</b>
                <span>{tr(c.description, loc)}</span>
                <span>{projects.filter((p) => p.category === c.key).length} project <span className="ar">&rarr;</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-h">
            <h2>{tr(ui.featured, loc)}</h2>
            <Link className="btn" href="/projects">{tr(ui.allProjects, loc)}</Link>
          </div>
          <div className="grid">
            {latest.map((p, i) => (
              <ProjectCard key={p.slug} project={p} big={i === 0} variant={i + 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="band svc-band">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <h2>{tr(ui.svcTitle, loc)}</h2>
              <p style={{ opacity: 0.85, margin: '8px 0 0' }}>{tr(ui.svcSub, loc)}</p>
            </div>
            <a className="btn pri" href={site.whatsapp}>{tr(ui.wa, loc)}</a>
          </div>
          <div className="svcs">
            {services.map((s) => (
              <div key={s.key} className="svc">
                <h3>{tr(s.name, loc)}</h3>
                <span style={{ opacity: 0.85, fontSize: 15 }}>{tr(s.description, loc)}</span>
                <span className="pr">{tr(ui.from, loc)} {s.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
