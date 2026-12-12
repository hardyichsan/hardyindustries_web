import Link from 'next/link'
import { getCategory } from '@/data/seed'
import { levels, ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, tr } from '@/lib/i18n'
import type { Project } from '@/lib/types'
import { ProjectArt } from './ProjectArt'

export function ProjectCard({ project: p, big = false, variant = 0 }: { project: Project; big?: boolean; variant?: number }) {
  const cat = getCategory(p.category)
  return (
    <Link className={`card${big ? ' big' : ''}`} href={`/projects/${p.slug}`}>
      <div className="ph">
        <ProjectArt kind={p.art} variant={variant} label={tr(p.title, loc)} />
        <div className="ov">
          <span>{p.platform} · {tr(levels[p.level], loc)}</span>
          <b>{tr(ui.seeProject, loc)}</b>
        </div>
      </div>
      <div className="meta">
        {cat && <span className="tag">{tr(cat.name, loc)}</span>}
        <span className="tag">{tr(levels[p.level], loc)}</span>
        <span className="tag">{p.version}</span>
      </div>
      <h3>{tr(p.title, loc)}</h3>
      <p>{tr(p.summary, loc)}</p>
    </Link>
  )
}
