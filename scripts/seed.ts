/**
 * Fills an EMPTY database with the demo content from the mockup (ID + EN).
 * Safe to re-run: existing slugs are skipped, nothing is overwritten or deleted.
 * Usage: npm run seed
 */
import path from 'path'
import { getPayload } from 'payload'
import type { Payload } from 'payload'
import config from '../src/payload.config'
import { categories, posts, projects, services } from './seed-data'

type Loc = 'id' | 'en'
const locales: Loc[] = ['id', 'en']

const digits = (s: string) => Number(s.replace(/\D/g, '')) || null

/** Copies row ids from the created (id-locale) doc into the en payload so Payload updates the same rows. */
function inject(en: unknown, created: unknown): unknown {
  if (Array.isArray(en) && Array.isArray(created)) {
    return en.map((row, i) => {
      const c = created[i] as { id?: string } | undefined
      const r = inject(row, c) as Record<string, unknown>
      return c?.id && r && typeof r === 'object' ? { ...r, id: c.id } : r
    })
  }
  if (en && typeof en === 'object' && created && typeof created === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(en)) out[k] = inject(v, (created as Record<string, unknown>)[k])
    return out
  }
  return en
}

async function upsert(
  payload: Payload,
  collection: 'categories' | 'services' | 'projects' | 'posts',
  slug: string,
  build: (l: Loc) => Record<string, unknown>,
): Promise<{ id: number } | null> {
  const existing = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0 })
  if (existing.docs[0]) {
    console.log(`skip ${collection}/${slug} (exists)`)
    return null
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const created: any = await payload.create({ collection, locale: 'id', data: build('id') as any, draft: false, depth: 0 })
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await payload.update({ collection, id: created.id, locale: 'en', data: inject(build('en'), created) as any, draft: false, depth: 0 })
  console.log(`created ${collection}/${slug}`)
  return created
}

const text = (t: string) => ({ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })
const block = (type: string, children: unknown[], extra: Record<string, unknown> = {}) => ({
  type, children, direction: 'ltr', format: '', indent: 0, version: 1, ...extra,
})
const lexical = (rows: ['p' | 'h' | 'q', string][]) => ({
  root: block(
    'root',
    rows.map(([k, t]) =>
      k === 'h' ? block('heading', [text(t)], { tag: 'h2' }) : k === 'q' ? block('quote', [text(t)]) : block('paragraph', [text(t)], { textFormat: 0 }),
    ),
  ),
})

async function main() {
  const payload = await getPayload({ config })
  const catId: Record<string, number> = {}

  for (const [i, c] of categories.entries()) {
    const doc = await upsert(payload, 'categories', c.key, (l) => ({ slug: c.key, name: c.name[l], description: c.description[l], art: c.art, order: (i + 1) * 10 }))
    const found = doc ?? (await payload.find({ collection: 'categories', where: { slug: { equals: c.key } }, limit: 1, depth: 0 })).docs[0]
    catId[c.key] = found.id
  }

  for (const [i, s] of services.entries()) {
    await upsert(payload, 'services', s.key, (l) => ({
      slug: s.key, name: s.name[l], price: s.price, description: s.description[l], art: s.art, order: (i + 1) * 10,
      highlights: s.highlights[l].map((text) => ({ text })),
    }))
  }

  const projectId: Record<string, number> = {}
  for (const [i, p] of projects.entries()) {
    const t = p.tutorial
    const doc = await upsert(payload, 'projects', p.slug, (l) => ({
      slug: p.slug,
      title: p.title[l],
      summary: p.summary[l],
      category: catId[p.category],
      art: p.art,
      level: String(p.level),
      buildTime: p.buildTime[l],
      cost: digits(p.cost),
      platform: p.platform,
      version: p.version,
      featured: i === 0,
      publishedAt: new Date(Date.UTC(2026, 11, 10 - i)).toISOString(),
      _status: 'published',
      hasTutorial: !!t,
      ...(t && {
        storyV1: t.story.v1[l],
        storyV2: t.story.v2[l],
        bom: t.bom.map((b) => ({ part: b.part[l], spec: b.spec[l], qty: b.qty, price: b.price, store: 'tokopedia' })),
        wiringNote: t.wiring.note[l],
        pins: t.wiring.pins.map((x) => ({ pin: x.pin, to: x.to, fn: x.fn[l] })),
        codeFiles: [{ filename: t.code.filename, language: t.code.language, source: t.code.source }],
        steps: t.steps.map((x) => ({ title: x.title[l], body: x.body[l] })),
        gotchas: t.gotchas.map((x) => ({ title: x.title[l], body: x.body[l] })),
      }),
    }))
    const found = doc ?? (await payload.find({ collection: 'projects', where: { slug: { equals: p.slug } }, limit: 1, depth: 0 })).docs[0]
    projectId[p.slug] = found.id
  }

  for (const p of posts) {
    await upsert(payload, 'posts', p.slug, (l) => ({
      slug: p.slug,
      title: p.title[l],
      excerpt: p.excerpt[l],
      content: lexical(p.body[l]),
      category: catId[p.category],
      art: p.art,
      publishedAt: new Date(p.publishedAt).toISOString(),
      relatedProject: p.related ? projectId[p.related] : undefined,
      _status: 'published',
    }))
  }

  const banners = await payload.count({ collection: 'banners' })
  if (banners.totalDocs === 0) {
    const media = await payload.create({
      collection: 'media',
      data: { alt: 'Hardy Industries banner' },
      filePath: path.resolve(process.cwd(), 'public/brand/banner.jpg'),
    })
    const b = await payload.create({
      collection: 'banners',
      locale: 'id',
      data: {
        internalName: 'Banner default',
        active: true,
        priority: 0,
        image: media.id,
        eyebrow: 'Hardy Industries',
        heading: 'Build, tutorial, dan jasa engineering',
        body: 'Project IoT, 3D printing, dan laser cutting yang bisa Anda tiru, atau kami buatkan.',
        primaryLabel: 'Lihat project',
        primaryUrl: '/projects',
        secondaryLabel: 'Pesan project serupa',
        secondaryUrl: 'https://wa.me/',
      },
    })
    await payload.update({
      collection: 'banners',
      id: b.id,
      locale: 'en',
      data: {
        eyebrow: 'Hardy Industries',
        heading: 'Builds, tutorials and engineering services',
        body: 'IoT, 3D printing and laser cutting projects you can replicate, or have us build for you.',
        primaryLabel: 'View projects',
        secondaryLabel: 'Order something similar',
      },
    })
    console.log('created banners/default')
  }

  await payload.updateGlobal({ slug: 'site-settings', locale: 'id', data: {} })
  console.log('seed done')
  process.exit(0)
}

// `payload run` exits as soon as the module finishes evaluating, so it must be awaited here.
try {
  await main()
} catch (e) {
  console.error(e)
  process.exit(1)
}
