export type Locale = 'id' | 'en'

/** Bilingual field. Phase 3 replaces this with Payload localized fields. */
export type L10n<T = string> = Record<Locale, T>

export type CategoryKey = 'iot' | '3dp' | 'laser' | 'lab'
export type ArtKind = 'board' | 'print' | 'laser' | 'rack' | 'sensor' | 'jig'

export type Category = {
  key: CategoryKey
  name: L10n
  description: L10n
  art: ArtKind
}

export type BomItem = {
  part: L10n
  spec: L10n
  qty: number
  price: number
}

export type PinRow = { pin: string; to: string; fn: L10n }

export type Tutorial = {
  story: { v1: L10n; v2: L10n }
  gallery: { art: ArtKind; caption: L10n }[]
  videoUrl?: string
  bom: BomItem[]
  wiring: { pins: PinRow[]; note: L10n }
  code: { filename: string; language: string; source: string }
  steps: { title: L10n; body: L10n }[]
  gotchas: { title: L10n; body: L10n }[]
  downloads: { name: string; size: string; href: string }[]
}

export type Project = {
  slug: string
  category: CategoryKey
  art: ArtKind
  level: 1 | 2 | 3
  buildTime: L10n
  cost: string
  platform: string
  version: string
  title: L10n
  summary: L10n
  /** Only projects with a full write-up carry a tutorial. */
  tutorial?: Tutorial
}

export type Service = {
  key: string
  art: ArtKind
  name: L10n
  price: string
  description: L10n
  highlights: L10n<string[]>
}
