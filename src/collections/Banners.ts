import type { CollectionConfig } from 'payload'

export const Banners: CollectionConfig = {
  slug: 'banners',
  labels: { singular: 'Banner beranda', plural: 'Banner beranda' },
  admin: {
    group: 'Tampilan',
    useAsTitle: 'internalName',
    defaultColumns: ['internalName', 'active', 'priority', 'startsAt', 'endsAt'],
    description: 'Hero di halaman beranda. Semua banner yang aktif dan dalam rentang jadwal tampil bergantian (maksimal 6), urut dari prioritas tertinggi. Jika tidak ada, beranda memakai project unggulan.',
  },
  access: { read: () => true },
  defaultSort: '-priority',
  fields: [
    { name: 'internalName', type: 'text', required: true, label: 'Nama internal', admin: { description: 'Hanya untuk admin, contoh: Promo akhir tahun.' } },
    { name: 'active', type: 'checkbox', defaultValue: true, label: 'Aktif', admin: { position: 'sidebar' } },
    { name: 'priority', type: 'number', defaultValue: 0, label: 'Prioritas', admin: { position: 'sidebar', description: 'Angka lebih besar tampil lebih dulu dalam rotasi.' } },
    { name: 'startsAt', type: 'date', label: 'Mulai tayang', admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' }, description: 'Kosong = langsung.' } },
    { name: 'endsAt', type: 'date', label: 'Selesai tayang', admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' }, description: 'Kosong = tanpa batas.' } },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Gambar latar', admin: { description: 'Disarankan 1920x800 atau lebih lebar. Jika kosong, dipakai banner bawaan.' } },
    { name: 'eyebrow', type: 'text', localized: true, label: 'Label kecil di atas judul' },
    { name: 'heading', type: 'text', required: true, localized: true, label: 'Judul' },
    { name: 'body', type: 'textarea', localized: true, label: 'Teks pendukung' },
    {
      type: 'row',
      fields: [
        { name: 'primaryLabel', type: 'text', localized: true, label: 'Tombol utama: teks', admin: { width: '40%' } },
        { name: 'primaryUrl', type: 'text', label: 'Tombol utama: link', admin: { width: '60%', description: 'Contoh /projects/esp32-modbus-logger atau https://wa.me/...' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'secondaryLabel', type: 'text', localized: true, label: 'Tombol kedua: teks', admin: { width: '40%' } },
        { name: 'secondaryUrl', type: 'text', label: 'Tombol kedua: link', admin: { width: '60%' } },
      ],
    },
  ],
}
