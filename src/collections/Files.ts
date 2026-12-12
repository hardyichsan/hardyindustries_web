import path from 'path'
import { fileURLToPath } from 'url'
import type { CollectionConfig } from 'payload'

const dirname = path.dirname(fileURLToPath(import.meta.url))

/** Downloadable assets for tutorials: STL, DXF, firmware .bin, PDF, zip. */
export const Files: CollectionConfig = {
  slug: 'files',
  labels: { singular: 'File unduhan', plural: 'File unduhan' },
  admin: { group: 'Konten', useAsTitle: 'filename', defaultColumns: ['filename', 'filesize', 'updatedAt'] },
  access: { read: () => true },
  upload: {
    staticDir: process.env.FILES_DIR || path.resolve(dirname, '../../files'),
  },
  fields: [{ name: 'note', type: 'text', label: 'Catatan internal', admin: { description: 'Opsional, tidak tampil di website.' } }],
}
