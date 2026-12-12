import type { Metadata } from 'next'
import { PostCard } from '@/components/PostCard'
import { getPosts } from '@/lib/cms'
import { ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, tr } from '@/lib/i18n'

export const metadata: Metadata = { title: 'Blog' }

export default async function BlogPage() {
  const posts = await getPosts({ locale: loc })
  return (
    <section className="band">
      <div className="wrap">
        <h1>{tr(ui.blogTitle, loc)}</h1>
        <p className="mute" style={{ maxWidth: '62ch', fontSize: 17 }}>{tr(ui.blogLead, loc)}</p>
        <div className="grid" style={{ marginTop: 28 }}>
          {posts.map((p, i) => <PostCard key={p.slug} post={p} big={i === 0} variant={i + 1} />)}
        </div>
        {posts.length === 0 && <p className="mute">{tr(ui.noPosts, loc)}</p>}
      </div>
    </section>
  )
}
