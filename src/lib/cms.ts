import 'server-only'
import { cache } from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import type { Banner as BannerDoc, Category as CategoryDoc, File as FileDoc, Media, Post as PostDoc, Project as ProjectDoc, Service as ServiceDoc } from '@/payload-types'
import { DEFAULT_LOCALE } from './i18n'
import { site as envSite } from './site'
import type { ArtKind, Banner, Category, Img, Locale, Post, Project, Service, SiteConfig, Tutorial } from './types'

/**
 * Single read layer between Payload and the pages. Everything comes back already
 * resolved to one locale (Phase 3 passes the request locale; default is Indonesian).
 */
const payload = cache(() => getPayload({ config: configPromise }))

type Ref<T> = number | T | null | undefined
const obj = <T extends object>(v: Ref<T>): T | null => (v && typeof v === 'object' ? v : null)

function img(ref: Ref<Media>, size: 'card' | 'hero' | 'full' = 'full'): Img | undefined {
  const m = obj(ref)
  if (!m?.url) return undefined
  const sized = size === 'full' ? undefined : m.sizes?.[size]
  const url = sized?.url ?? m.url
  return { url, alt: m.alt || '', width: sized?.width ?? m.width ?? undefined, height: sized?.height ?? m.height ?? undefined }
}

function formatSize(bytes?: number | null): string {
  if (!bytes) return ''
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} MB`
}

/** Accepts youtube.com/watch, youtu.be and /embed links; returns a privacy-friendly embed URL. */
export function youtubeEmbed(url?: string | null): string | undefined {
  if (!url) return undefined
  try {
    const u = new URL(url.trim())
    let id: string | null = null
    if (u.hostname === 'youtu.be') id = u.pathname.slice(1)
    else if (u.hostname.endsWith('youtube.com') || u.hostname.endsWith('youtube-nocookie.com')) {
      id = u.searchParams.get('v') ?? u.pathname.match(/^\/(?:embed|shorts)\/([\w-]+)/)?.[1] ?? null
    }
    return id && /^[\w-]{6,}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : undefined
  } catch {
    return undefined
  }
}

const mapCategory = (ref: Ref<CategoryDoc>): Category | null => {
  const c = obj(ref)
  return c ? { key: c.slug, name: c.name, description: c.description ?? '', art: (c.art as ArtKind) ?? 'board' } : null
}

function mapTutorial(d: ProjectDoc): Tutorial | undefined {
  if (!d.hasTutorial) return undefined
  return {
    bom: (d.bom ?? []).map((b) => ({
      part: b.part,
      spec: b.spec ?? '',
      qty: b.qty,
      price: b.price ?? 0,
      buyUrl: b.buyUrl || undefined,
      store: b.store ?? undefined,
    })),
    wiring: {
      note: d.wiringNote ?? '',
      image: img(d.wiringImage, 'hero'),
      pins: (d.pins ?? []).map((p) => ({ pin: p.pin, to: p.to, fn: p.fn ?? '' })),
    },
    code: (d.codeFiles ?? []).map((c) => ({ filename: c.filename, language: c.language, source: c.source })),
    steps: (d.steps ?? []).map((s) => ({ title: s.title, body: s.body, image: img(s.image, 'hero') })),
    gotchas: (d.gotchas ?? []).map((g) => ({ title: g.title, body: g.body })),
    downloads: (d.downloads ?? []).flatMap((x) => {
      const f = obj<FileDoc>(x.file)
      return f?.url ? [{ name: x.label || f.filename || 'file', size: formatSize(f.filesize), href: f.url }] : []
    }),
  }
}

function mapProject(d: ProjectDoc, s: SiteConfig): Project {
  return {
    slug: d.slug,
    category: mapCategory(d.category),
    art: (d.art as ArtKind) ?? 'board',
    cover: img(d.coverImage, 'card'),
    level: Number(d.level) as 1 | 2 | 3,
    buildTime: d.buildTime ?? '',
    cost: d.cost ?? null,
    platform: d.platform ?? '',
    version: d.version ?? 'V1',
    title: d.title,
    summary: d.summary,
    tags: d.tags ?? [],
    story: { v1: d.storyV1 ?? '', v2: d.storyV2 ?? '' },
    gallery: (d.gallery ?? []).flatMap((g) => {
      const image = img(g.image, 'hero')
      return image ? [{ image, caption: g.caption ?? '' }] : []
    }),
    videoEmbedUrl: youtubeEmbed(d.videoUrl),
    tutorial: mapTutorial(d),
    cta: {
      whatsapp: d.ctaWhatsappText ? `${s.whatsapp}${s.whatsapp.includes('?') ? '&' : '?'}text=${encodeURIComponent(d.ctaWhatsappText)}` : s.whatsapp,
      tokopedia: d.ctaTokopediaUrl || s.tokopedia,
      shopee: d.ctaShopeeUrl || s.shopee,
    },
  }
}

export const getSite = cache(async (locale: Locale = DEFAULT_LOCALE): Promise<SiteConfig> => {
  const p = await payload()
  const g = await p.findGlobal({ slug: 'site-settings', locale, overrideAccess: false }).catch(() => null)
  return {
    whatsapp: g?.whatsappUrl || envSite.whatsapp,
    tokopedia: g?.tokopediaUrl || envSite.tokopedia,
    shopee: g?.shopeeUrl || envSite.shopee,
    footerAbout: g?.footerAbout || undefined,
    ctaTitle: g?.ctaTitle || undefined,
    ctaText: g?.ctaText || undefined,
  }
})

export const getCategories = cache(async (locale: Locale = DEFAULT_LOCALE): Promise<Category[]> => {
  const p = await payload()
  const r = await p.find({ collection: 'categories', overrideAccess: false, locale, sort: 'order', limit: 50, pagination: false })
  return r.docs.flatMap((d) => mapCategory(d) ?? [])
})

export const getServices = cache(async (locale: Locale = DEFAULT_LOCALE): Promise<Service[]> => {
  const p = await payload()
  const r = await p.find({ collection: 'services', overrideAccess: false, locale, sort: 'order', limit: 50, pagination: false })
  return r.docs.map((d: ServiceDoc) => ({
    key: d.slug,
    art: (d.art as ArtKind) ?? 'board',
    name: d.name,
    price: d.price,
    description: d.description ?? '',
    highlights: (d.highlights ?? []).map((h) => h.text),
  }))
})

export async function getProjects(opts: { locale?: Locale; categoryKey?: string; limit?: number } = {}): Promise<Project[]> {
  const { locale = DEFAULT_LOCALE, categoryKey, limit = 100 } = opts
  const p = await payload()
  const s = await getSite(locale)
  let categoryId: number | undefined
  if (categoryKey) {
    const c = await p.find({ collection: 'categories', overrideAccess: false, where: { slug: { equals: categoryKey } }, limit: 1, depth: 0 })
    if (!c.docs[0]) return []
    categoryId = c.docs[0].id
  }
  const r = await p.find({
    collection: 'projects', overrideAccess: false,
    locale,
    depth: 2,
    limit,
    sort: ['-publishedAt', '-createdAt'],
    where: categoryId ? { category: { equals: categoryId } } : undefined,
    draft: false,
  })
  return r.docs.map((d) => mapProject(d, s))
}

export async function getProject(slug: string, locale: Locale = DEFAULT_LOCALE): Promise<Project | null> {
  const p = await payload()
  const r = await p.find({ collection: 'projects', overrideAccess: false, locale, depth: 2, limit: 1, where: { slug: { equals: slug } }, draft: false })
  return r.docs[0] ? mapProject(r.docs[0], await getSite(locale)) : null
}

export async function getFeaturedProject(locale: Locale = DEFAULT_LOCALE): Promise<Project | null> {
  const p = await payload()
  const s = await getSite(locale)
  const pick = async (featured: boolean) =>
    (
      await p.find({
        collection: 'projects', overrideAccess: false,
        locale,
        depth: 2,
        limit: 1,
        sort: ['-publishedAt', '-createdAt'],
        where: featured ? { featured: { equals: true } } : undefined,
        draft: false,
      })
    ).docs[0]
  const d = (await pick(true)) ?? (await pick(false))
  return d ? mapProject(d, s) : null
}

/** All banners that are active and inside their schedule window, highest priority first. */
export async function getActiveBanners(locale: Locale = DEFAULT_LOCALE, limit = 6): Promise<Banner[]> {
  const p = await payload()
  const now = new Date().toISOString()
  const r = await p.find({
    collection: 'banners',
    overrideAccess: false,
    locale,
    depth: 1,
    limit,
    sort: '-priority',
    where: {
      and: [
        { active: { equals: true } },
        { or: [{ startsAt: { exists: false } }, { startsAt: { less_than_equal: now } }] },
        { or: [{ endsAt: { exists: false } }, { endsAt: { greater_than_equal: now } }] },
      ],
    },
  })
  return r.docs.map((d: BannerDoc) => ({
    image: img(d.image, 'hero'),
    eyebrow: d.eyebrow ?? '',
    heading: d.heading,
    body: d.body ?? '',
    primary: d.primaryLabel && d.primaryUrl ? { label: d.primaryLabel, url: d.primaryUrl } : undefined,
    secondary: d.secondaryLabel && d.secondaryUrl ? { label: d.secondaryLabel, url: d.secondaryUrl } : undefined,
  }))
}

function mapPost(d: PostDoc, project: Project | null): Post {
  return {
    slug: d.slug,
    title: d.title,
    excerpt: d.excerpt,
    cover: img(d.coverImage, 'card'),
    art: (d.art as ArtKind) ?? 'board',
    content: d.content as unknown as Post['content'],
    publishedAt: d.publishedAt ?? null,
    category: mapCategory(d.category),
    tags: d.tags ?? [],
    relatedProject: project,
  }
}

export async function getPosts(opts: { locale?: Locale; limit?: number } = {}): Promise<Post[]> {
  const { locale = DEFAULT_LOCALE, limit = 50 } = opts
  const p = await payload()
  const r = await p.find({ collection: 'posts', overrideAccess: false, locale, depth: 1, limit, sort: ['-publishedAt', '-createdAt'], draft: false })
  return r.docs.map((d) => mapPost(d, null))
}

export async function getPost(slug: string, locale: Locale = DEFAULT_LOCALE): Promise<Post | null> {
  const p = await payload()
  const r = await p.find({ collection: 'posts', overrideAccess: false, locale, depth: 1, limit: 1, where: { slug: { equals: slug } }, draft: false })
  const d = r.docs[0]
  if (!d) return null
  const rel = obj(d.relatedProject)
  const project = rel?.slug ? await getProject(rel.slug, locale) : null
  return mapPost(d, project)
}
