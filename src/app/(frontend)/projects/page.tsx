import type { Metadata } from 'next'
import Link from 'next/link'
import { ProjectCard } from '@/components/ProjectCard'
import { getCategories, getProjects } from '@/lib/cms'
import { ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, tr } from '@/lib/i18n'

export const metadata: Metadata = { title: 'Project' }

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams
  const categories = await getCategories(loc)
  const active = categories.find((x) => x.key === c)?.key
  const list = await getProjects({ locale: loc, categoryKey: active })

  return (
    <section className="band">
      <div className="wrap">
        <h1>{tr(ui.nav.projects, loc)}</h1>
        <p className="mute" style={{ maxWidth: '60ch' }}>{tr(ui.projectsLead, loc)}</p>
        <div className="chips" role="group">
          <Link className="chip" href="/projects" aria-pressed={!active}>{tr(ui.filterAll, loc)}</Link>
          {categories.map((x) => (
            <Link key={x.key} className="chip" href={`/projects?c=${x.key}`} aria-pressed={active === x.key}>
              {x.name}
            </Link>
          ))}
        </div>
        <div className="grid pg">
          {list.map((p, i) => (
            <ProjectCard key={p.slug} project={p} variant={i} />
          ))}
        </div>
        {list.length === 0 && <p className="mute">{tr(ui.noProjects, loc)}</p>}
      </div>
    </section>
  )
}
