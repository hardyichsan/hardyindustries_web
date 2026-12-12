import Link from 'next/link'
import { PostCard } from '@/components/PostCard'
import { HeroCarousel, type HeroSlide } from '@/components/HeroCarousel'
import { ProjectCard } from '@/components/ProjectCard'
import { getActiveBanners, getCategories, getFeaturedProject, getPosts, getProjects, getServices, getSite } from '@/lib/cms'
import { ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, tr } from '@/lib/i18n'

export default async function HomePage() {
  const [banners, featured, categories, all, services, posts, site] = await Promise.all([
    getActiveBanners(loc),
    getFeaturedProject(loc),
    getCategories(loc),
    getProjects({ locale: loc, limit: 100 }),
    getServices(loc),
    getPosts({ locale: loc, limit: 3 }),
    getSite(loc),
  ])
  const latest = all.filter((p) => p.slug !== featured?.slug).slice(0, 5)

  // Hero slides: active banners rotate; with none, the featured project is the single slide.
  const slides: HeroSlide[] = banners.length
    ? banners.map((b) => ({
        image: b.image?.url ?? '/brand/banner.jpg',
        tag: b.eyebrow,
        title: b.heading,
        body: b.body,
        primary: b.primary,
        secondary: b.secondary,
      }))
    : [
        {
          image: '/brand/banner.jpg',
          tag: featured ? [featured.category?.name, featured.version].filter(Boolean).join(' · ') : '',
          title: featured?.title ?? 'Hardy Industries',
          body: featured?.summary ?? '',
          primary: featured ? { label: tr(ui.seeProject, loc), url: `/projects/${featured.slug}` } : undefined,
          secondary: { label: tr(ui.orderSimilar, loc), url: site.whatsapp },
        },
      ]

  return (
    <>
      <HeroCarousel
        slides={slides}
        labels={{ prev: tr(ui.slidePrev, loc), next: tr(ui.slideNext, loc), go: tr(ui.slideGo, loc) }}
      />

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
