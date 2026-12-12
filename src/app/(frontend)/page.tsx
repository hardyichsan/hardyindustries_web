import Link from 'next/link'
import { PostCard } from '@/components/PostCard'
import { ProjectCard } from '@/components/ProjectCard'
import { getActiveBanner, getCategories, getFeaturedProject, getPosts, getProjects, getServices, getSite } from '@/lib/cms'
import { ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, tr } from '@/lib/i18n'

const isExternal = (u: string) => /^https?:\/\//.test(u)
const A = ({ href, className, style, children }: { href: string; className?: string; style?: React.CSSProperties; children: React.ReactNode }) =>
  isExternal(href) ? <a className={className} style={style} href={href}>{children}</a> : <Link className={className} style={style} href={href}>{children}</Link>

export default async function HomePage() {
  const [banner, featured, categories, all, services, posts, site] = await Promise.all([
    getActiveBanner(loc),
    getFeaturedProject(loc),
    getCategories(loc),
    getProjects({ locale: loc, limit: 100 }),
    getServices(loc),
    getPosts({ locale: loc, limit: 3 }),
    getSite(loc),
  ])
  const latest = all.filter((p) => p.slug !== featured?.slug).slice(0, 5)

  // Hero text: an active Banner wins; otherwise the featured project.
  const hero = banner
    ? {
        image: banner.image?.url ?? '/brand/banner.jpg',
        tag: banner.eyebrow,
        title: banner.heading,
        body: banner.body,
        primary: banner.primary,
        secondary: banner.secondary,
      }
    : {
        image: '/brand/banner.jpg',
        tag: featured ? [featured.category?.name, featured.version].filter(Boolean).join(' · ') : '',
        title: featured?.title ?? 'Hardy Industries',
        body: featured?.summary ?? '',
        primary: featured ? { label: tr(ui.seeProject, loc), url: `/projects/${featured.slug}` } : undefined,
        secondary: { label: tr(ui.orderSimilar, loc), url: site.whatsapp },
      }

  return (
    <>
      <section className="hero">
        <div className="art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hero.image} alt="" fetchPriority="high" />
        </div>
        <div className="txt">
          <div className="box">
            <div>
              {hero.tag && <span className="tag">{hero.tag}</span>}
              <h1 style={{ marginTop: 12 }}>{hero.title}</h1>
              {hero.body && <p>{hero.body}</p>}
            </div>
            <div className="btns">
              {hero.primary && <A className="btn pri" href={hero.primary.url}>{hero.primary.label}</A>}
              {hero.secondary && (
                <A className="btn" style={{ background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,.5)' }} href={hero.secondary.url}>
                  {hero.secondary.label}
                </A>
              )}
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
                <b>{c.name}</b>
                <span>{c.description}</span>
                <span>{all.filter((p) => p.category?.key === c.key).length} project <span className="ar">&rarr;</span></span>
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
            {[...(featured ? [featured] : []), ...latest].slice(0, 6).map((p, i) => (
              <ProjectCard key={p.slug} project={p} big={i === 0} variant={i + 1} />
            ))}
          </div>
          {all.length === 0 && <p className="mute">{tr(ui.noProjects, loc)}</p>}
        </div>
      </section>

      {services.length > 0 && (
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
                  <h3>{s.name}</h3>
                  <span style={{ opacity: 0.85, fontSize: 15 }}>{s.description}</span>
                  <span className="pr">{tr(ui.from, loc)} {s.price}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="band">
          <div className="wrap">
            <div className="sec-h">
              <h2>{tr(ui.latestPosts, loc)}</h2>
              <Link className="btn" href="/blog">{tr(ui.allPosts, loc)}</Link>
            </div>
            <div className="grid">
              {posts.map((p, i) => <PostCard key={p.slug} post={p} big={i === 0} variant={i + 1} />)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
