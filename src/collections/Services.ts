import type { CollectionConfig } from 'payload'
import { artOptions, slugField } from '../fields/shared'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Jasa', plural: 'Jasa' },
  admin: { group: 'Konten', useAsTitle: 'name', defaultColumns: ['name', 'price', 'order'] },
  access: { read: () => true },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true, localized: true, label: 'Nama jasa' },
    slugField({ auto: false, sidebar: false, description: 'Kunci unik, contoh: iot, 3dp.' }),
    { name: 'price', type: 'text', required: true, localized: true, label: 'Harga mulai dari', admin: { description: 'Teks bebas, contoh: Rp 1.500/gram' } },
    { name: 'description', type: 'textarea', localized: true, label: 'Deskripsi' },
    {
      name: 'highlights',
      type: 'array',
      label: 'Poin keunggulan',
      admin: { components: { RowLabel: '/components/admin/RowLabel#RowLabel' } },
      fields: [{ name: 'text', type: 'text', required: true, localized: true, label: 'Poin' }],
    },
    { name: 'art', type: 'select', options: artOptions, defaultValue: 'board', label: 'Ilustrasi placeholder' },
    { name: 'order', type: 'number', defaultValue: 10, label: 'Urutan', admin: { position: 'sidebar' } },
  ],
}
