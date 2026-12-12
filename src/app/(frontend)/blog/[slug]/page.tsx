import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { CtaBlock } from '@/components/CtaBlock'
import { Photo } from '@/components/Media'
import { ProjectCard } from '@/components/ProjectCard'
import { getPost } from '@/lib/cms'
import { ui } from '@/lib/dictionary'
import { DEFAULT_LOCALE as loc, formatDate, tr } from '@/lib/i18n'

type Params = { slug: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = await getPost((await params).slug, loc)
  if (!p) return {}
  return { title: p.title, description: p.excerpt, openGraph: p.cover ? { images: [p.cover.url] } : undefined }
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const p = await getPost((await params).slug, loc)
  if (!p) notFound()
  return (
    <article className="band">
      <div className="doc">
        <Link href="/blog" className="mute" style={{ textDecoration: 'none' }}>&larr; {tr(ui.backBlog, loc)}</Link>
        <div className="meta" style={{ display: 'flex', gap: 8, margin: '18px 0 12px', flexWrap: 'wrap' }}>
          {p.category && <span className="tag">{p.category.name}</span>}
          {p.publishedAt && <span className="tag">{formatDate(p.publishedAt, loc)}</span>}
          {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
        <h1>{p.title}</h1>
        <p className="mute" style={{ fontSize: 19, margin: '14px 0 24px' }}>{p.excerpt}</p>
        <div className="ph" style={{ aspectRatio: '16/9', borderRadius: 14, overflow: 'hidden' }}>
          <Photo image={p.cover} art={p.art} variant={2} label={p.title} priority />
        </div>
        <div className="rich" style={{ marginTop: 28 }}>
          <RichText data={p.content} />
        </div>
        {p.relatedProject && (
          <>
            <h2 style={{ margin: '40px 0 16px' }}>{tr(ui.related, loc)}</h2>
            <div className="grid"><ProjectCard project={p.relatedProject} /></div>
          </>
        )}
        <div style={{ marginTop: 40 }}><CtaBlock /></div>
      </div>
    </article>
  )
}
