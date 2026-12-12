import type { Field, FieldHook, Option } from 'payload'

/** Placeholder drawings used by ProjectArt when no photo has been uploaded yet. */
export const artOptions: Option[] = [
  { label: 'Board / PCB', value: 'board' },
  { label: '3D print', value: 'print' },
  { label: 'Laser cut', value: 'laser' },
  { label: 'Server rack', value: 'rack' },
  { label: 'Sensor', value: 'sensor' },
  { label: 'Jig / tool', value: 'jig' },
]

export const slugify = (s: string): string =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

/** Fills the slug from the title when left empty. Editors can still override it. */
export const slugFromTitle: FieldHook = ({ value, data, siblingData }) => {
  if (typeof value === 'string' && value.trim()) return slugify(value)
  const title = (siblingData as { title?: unknown } | undefined)?.title ?? (data as { title?: unknown } | undefined)?.title
  return typeof title === 'string' ? slugify(title) : value
}

export const slugField = (opts: { auto?: boolean; description?: string; sidebar?: boolean } = {}): Field => {
  const { auto = true, sidebar = true, description } = opts
  return {
    name: 'slug',
    type: 'text',
    required: true,
    unique: true,
    index: true,
    admin: {
      ...(sidebar ? { position: 'sidebar' as const } : {}),
      description:
        description ??
        'Bagian URL, contoh: esp32-modbus-logger. Kosongkan untuk dibuat otomatis dari judul. Jangan diubah setelah dipublikasikan.',
    },
    hooks: auto ? { beforeValidate: [slugFromTitle] } : {},
  }
}

/** Public can read published docs only; signed-in editors see drafts too. */
export const publishedOnly = ({ req }: { req: { user?: unknown } }) =>
  req.user ? true : ({ _status: { equals: 'published' } } as const)
