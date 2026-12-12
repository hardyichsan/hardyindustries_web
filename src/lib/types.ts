import type { SerializedEditorState } from 'lexical'

export type Locale = 'id' | 'en'

/** Bilingual UI string (see lib/dictionary.ts). Content from the CMS is already resolved to one locale. */
export type L10n<T = string> = Record<Locale, T>

export type ArtKind = 'board' | 'print' | 'laser' | 'rack' | 'sensor' | 'jig'

export type Img = { url: string; alt: string; width?: number; height?: number }

export type Category = {
  key: string
  name: string
  description: string
  art: ArtKind
}

export type BomItem = {
  part: string
  spec: string
  qty: number
  price: number
  buyUrl?: string
  store?: string
}

export type Tutorial = {
  bom: BomItem[]
  wiring: { pins: { pin: string; to: string; fn: string }[]; note: string; image?: Img }
  code: { filename: string; language: string; source: string }[]
  steps: { title: string; body: string; image?: Img }[]
  gotchas: { title: string; body: string }[]
  downloads: { name: string; size: string; href: string }[]
}

export type Cta = { whatsapp: string; tokopedia: string; shopee: string }

export type Project = {
  slug: string
  category: Category | null
  art: ArtKind
  cover?: Img
  level: 1 | 2 | 3
  buildTime: string
  cost: number | null
  platform: string
  version: string
  title: string
  summary: string
  tags: string[]
  /** Story and media are shown for any project; the step-by-step part only when hasTutorial. */
  story: { v1: string; v2: string }
  gallery: { image: Img; caption: string }[]
  videoEmbedUrl?: string
  tutorial?: Tutorial
  cta: Cta
}

export type Service = {
  key: string
  art: ArtKind
  name: string
  price: string
  description: string
  highlights: string[]
}

export type Post = {
  slug: string
  title: string
  excerpt: string
  cover?: Img
  art: ArtKind
  content: SerializedEditorState
  publishedAt: string | null
  category: Category | null
  tags: string[]
  relatedProject: Project | null
}

export type Banner = {
  image?: Img
  eyebrow: string
  heading: string
  body: string
  primary?: { label: string; url: string }
  secondary?: { label: string; url: string }
}

export type SiteConfig = {
  whatsapp: string
  tokopedia: string
  shopee: string
  footerAbout?: string
  ctaTitle?: string
  ctaText?: string
}
