import type { CollectionConfig } from 'payload'
import { artOptions, publishedOnly, slugField } from '../fields/shared'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Artikel blog', plural: 'Artikel blog' },
  admin: {
    group: 'Konten',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    listSearchableFields: ['title', 'slug'],
  },
  versions: { drafts: true, maxPerDoc: 15 },
  access: { read: publishedOnly },
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', type: 'text', required: true, localized: true, label: 'Judul' },
    { name: 'excerpt', type: 'textarea', required: true, localized: true, label: 'Ringkasan', admin: { description: 'Tampil di kartu dan meta description.' } },
    { name: 'coverImage', type: 'upload', relationTo: 'media', label: 'Gambar sampul' },
    { name: 'content', type: 'richText', required: true, localized: true, label: 'Isi artikel' },
    slugField(),
    { name: 'publishedAt', type: 'date', label: 'Tanggal terbit', admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } } },
    { name: 'category', type: 'relationship', relationTo: 'categories', label: 'Kategori', admin: { position: 'sidebar' } },
    { name: 'tags', type: 'text', hasMany: true, label: 'Tag', admin: { position: 'sidebar' } },
    { name: 'relatedProject', type: 'relationship', relationTo: 'projects', label: 'Project terkait', admin: { position: 'sidebar' } },
    { name: 'art', type: 'select', options: artOptions, defaultValue: 'board', label: 'Ilustrasi placeholder', admin: { position: 'sidebar', description: 'Dipakai jika gambar sampul kosong.' } },
  ],
}
