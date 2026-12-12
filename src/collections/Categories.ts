import type { CollectionConfig } from 'payload'
import { artOptions, slugField } from '../fields/shared'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Kategori', plural: 'Kategori' },
  admin: { group: 'Konten', useAsTitle: 'name', defaultColumns: ['name', 'slug', 'order'] },
  access: { read: () => true },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true, localized: true, label: 'Nama' },
    slugField({ auto: false, description: 'Dipakai di URL filter, contoh: iot, 3dp, laser, lab.' }),
    { name: 'description', type: 'text', localized: true, label: 'Deskripsi singkat' },
    { name: 'art', type: 'select', options: artOptions, defaultValue: 'board', label: 'Ilustrasi placeholder' },
    { name: 'order', type: 'number', defaultValue: 10, label: 'Urutan', admin: { position: 'sidebar', description: 'Angka kecil tampil lebih dulu.' } },
  ],
}
