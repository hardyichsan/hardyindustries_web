import Link from 'next/link'
import { levels, ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, tr } from '@/lib/i18n'
import type { Project } from '@/lib/types'
import { Photo } from './Media'

export function ProjectCard({ project: p, big = false, variant = 0 }: { project: Project; big?: boolean; variant?: number }) {
  return (
    <Link className={`card${big ? ' big' : ''}`} href={`/projects/${p.slug}`}>
      <div className="ph">
        <Photo image={p.cover} art={p.art} variant={variant} label={p.title} />
        <div className="ov">
          <span>{[p.platform, tr(levels[p.level], loc)].filter(Boolean).join(' · ')}</span>
          <b>{tr(ui.seeProject, loc)}</b>
        </div>
      </div>
      <div className="meta">
        {p.category && <span className="tag">{p.category.name}</span>}
        <span className="tag">{tr(levels[p.level], loc)}</span>
        <span className="tag">{p.version}</span>
      </div>
      <h3>{p.title}</h3>
      <p>{p.summary}</p>
    </Link>
  )
}
