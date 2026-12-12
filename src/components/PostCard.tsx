import Link from 'next/link'
import { ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, formatDate, tr } from '@/lib/i18n'
import type { Post } from '@/lib/types'
import { Photo } from './Media'

export function PostCard({ post: p, big = false, variant = 0 }: { post: Post; big?: boolean; variant?: number }) {
  return (
    <Link className={`card${big ? ' big' : ''}`} href={`/blog/${p.slug}`}>
      <div className="ph">
        <Photo image={p.cover} art={p.art} variant={variant} label={p.title} />
        <div className="ov">
          <span>{formatDate(p.publishedAt, loc)}</span>
          <b>{tr(ui.readMore, loc)}</b>
        </div>
      </div>
      <div className="meta">
        {p.category && <span className="tag">{p.category.name}</span>}
        {p.publishedAt && <span className="tag">{formatDate(p.publishedAt, loc)}</span>}
      </div>
      <h3>{p.title}</h3>
      <p>{p.excerpt}</p>
    </Link>
  )
}
