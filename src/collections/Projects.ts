import type { CollectionConfig } from 'payload'
import { artOptions, publishedOnly, slugField } from '../fields/shared'

const languages = [
  { label: 'C / C++ (Arduino)', value: 'cpp' },
  { label: 'Python', value: 'python' },
  { label: 'JavaScript / TypeScript', value: 'javascript' },
  { label: 'Go', value: 'go' },
  { label: 'Bash', value: 'bash' },
  { label: 'YAML / docker-compose', value: 'yaml' },
  { label: 'JSON', value: 'json' },
  { label: 'INI / config', value: 'ini' },
  { label: 'Plain text', value: 'plaintext' },
]

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Project / Tutorial', plural: 'Project / Tutorial' },
  admin: {
    group: 'Konten',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'version', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'slug', 'platform'],
  },
  versions: { drafts: true, maxPerDoc: 15 },
  access: { read: publishedOnly },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Info',
          fields: [
            { name: 'title', type: 'text', required: true, localized: true, label: 'Judul' },
            { name: 'summary', type: 'textarea', required: true, localized: true, label: 'Ringkasan', admin: { description: '1-2 kalimat, tampil di kartu dan hero.' } },
            { name: 'coverImage', type: 'upload', relationTo: 'media', label: 'Foto sampul', admin: { description: 'Rasio 4:3 paling pas. Jika kosong, dipakai ilustrasi placeholder di bawah.' } },
            {
              type: 'row',
              fields: [
                { name: 'platform', type: 'text', label: 'Platform / material', admin: { description: 'Contoh: ESP32, PETG, Akrilik 3 mm', width: '50%' } },
                { name: 'version', type: 'text', defaultValue: 'V1', label: 'Versi terkini', admin: { description: 'Contoh: V2. Label V2 di bagian cerita.', width: '50%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'buildTime', type: 'text', localized: true, label: 'Waktu build', admin: { description: 'Contoh: 1 hari', width: '50%' } },
                { name: 'cost', type: 'number', min: 0, label: 'Estimasi biaya (Rp)', admin: { description: 'Angka saja, tanpa titik.', width: '50%' } },
              ],
            },
          ],
        },
        {
          label: 'Cerita & media',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'storyV1', type: 'textarea', localized: true, label: 'Cerita V1 (versi awal)', admin: { width: '50%' } },
                { name: 'storyV2', type: 'textarea', localized: true, label: 'Cerita versi terkini (V2/V3)', admin: { width: '50%' } },
              ],
            },
            {
              name: 'gallery',
              type: 'array',
              label: 'Galeri foto',
              labels: { singular: 'Foto', plural: 'Foto' },
              admin: { initCollapsed: true, components: { RowLabel: '/components/admin/RowLabel#RowLabel' } },
              fields: [
                { name: 'image', type: 'upload', relationTo: 'media', required: true, label: 'Foto' },
                { name: 'caption', type: 'text', localized: true, label: 'Keterangan' },
              ],
            },
            {
              name: 'videoUrl',
              type: 'text',
              label: 'Video (URL YouTube)',
              admin: { description: 'Tempel link YouTube biasa, contoh https://www.youtube.com/watch?v=xxxx' },
            },
          ],
        },
        {
          label: 'Tutorial',
          description: 'Aktifkan jika project ini punya tulisan lengkap yang bisa direplikasi. Jika tidak, halaman hanya menampilkan ringkasan dan CTA.',
          fields: [
            { name: 'hasTutorial', type: 'checkbox', defaultValue: false, label: 'Tampilkan bagian tutorial' },
            {
              name: 'bom',
              type: 'array',
              label: 'Bill of Materials (BOM)',
              labels: { singular: 'Komponen', plural: 'Komponen' },
              admin: { initCollapsed: true, components: { RowLabel: '/components/admin/RowLabel#RowLabel' } },
              fields: [
                { name: 'part', type: 'text', required: true, localized: true, label: 'Komponen' },
                { name: 'spec', type: 'text', localized: true, label: 'Spesifikasi' },
                {
                  type: 'row',
                  fields: [
                    { name: 'qty', type: 'number', defaultValue: 1, min: 1, required: true, label: 'Jumlah', admin: { width: '25%' } },
                    { name: 'price', type: 'number', min: 0, label: 'Harga satuan (Rp)', admin: { width: '25%' } },
                    {
                      name: 'store',
                      type: 'select',
                      label: 'Toko',
                      defaultValue: 'tokopedia',
                      options: [
                        { label: 'Tokopedia', value: 'tokopedia' },
                        { label: 'Shopee', value: 'shopee' },
                        { label: 'Toko lain', value: 'other' },
                      ],
                      admin: { width: '25%' },
                    },
                    { name: 'buyUrl', type: 'text', label: 'Link beli (opsional)', admin: { width: '25%', description: 'Jika diisi, nama komponen jadi tautan beli.' } },
                  ],
                },
              ],
            },
            {
              name: 'wiringNote',
              type: 'textarea',
              localized: true,
              label: 'Catatan wiring',
              admin: { description: 'Contoh: 5 V dari HLK-PM01 ke VIN ESP32 dan VCC sensor' },
            },
            { name: 'wiringImage', type: 'upload', relationTo: 'media', label: 'Gambar skematik / wiring (opsional)', admin: { description: 'Jika diisi, menggantikan diagram generik.' } },
            {
              name: 'pins',
              type: 'array',
              label: 'Tabel pin',
              labels: { singular: 'Pin', plural: 'Pin' },
              admin: { initCollapsed: true, components: { RowLabel: '/components/admin/RowLabel#RowLabel' } },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'pin', type: 'text', required: true, label: 'Pin', admin: { width: '30%' } },
                    { name: 'to', type: 'text', required: true, label: 'Ke', admin: { width: '35%' } },
                    { name: 'fn', type: 'text', localized: true, label: 'Fungsi', admin: { width: '35%' } },
                  ],
                },
              ],
            },
            {
              name: 'codeFiles',
              type: 'array',
              label: 'File kode',
              labels: { singular: 'File', plural: 'File' },
              admin: { initCollapsed: true, components: { RowLabel: '/components/admin/RowLabel#RowLabel' }, description: 'Bisa lebih dari satu file (misal main.ino dan config.h).' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'filename', type: 'text', required: true, label: 'Nama file', admin: { width: '60%' } },
                    { name: 'language', type: 'select', options: languages, defaultValue: 'cpp', required: true, label: 'Bahasa', admin: { width: '40%' } },
                  ],
                },
                { name: 'source', type: 'code', required: true, label: 'Kode', admin: { language: 'cpp' } },
              ],
            },
            {
              name: 'steps',
              type: 'array',
              label: 'Langkah-langkah',
              labels: { singular: 'Langkah', plural: 'Langkah' },
              admin: { initCollapsed: true, components: { RowLabel: '/components/admin/RowLabel#RowLabel' } },
              fields: [
                { name: 'title', type: 'text', required: true, localized: true, label: 'Judul langkah' },
                { name: 'body', type: 'textarea', required: true, localized: true, label: 'Penjelasan' },
                { name: 'image', type: 'upload', relationTo: 'media', label: 'Foto langkah (opsional)' },
              ],
            },
            {
              name: 'gotchas',
              type: 'array',
              label: 'Gotchas (masalah umum)',
              labels: { singular: 'Gotcha', plural: 'Gotcha' },
              admin: { initCollapsed: true, components: { RowLabel: '/components/admin/RowLabel#RowLabel' } },
              fields: [
                { name: 'title', type: 'text', required: true, localized: true, label: 'Gejala' },
                { name: 'body', type: 'textarea', required: true, localized: true, label: 'Penyebab dan solusi' },
              ],
            },
            {
              name: 'downloads',
              type: 'array',
              label: 'File unduhan',
              labels: { singular: 'File', plural: 'File' },
              admin: { initCollapsed: true, components: { RowLabel: '/components/admin/RowLabel#RowLabel' } },
              fields: [
                { name: 'file', type: 'upload', relationTo: 'files', required: true, label: 'File' },
                { name: 'label', type: 'text', localized: true, label: 'Label (opsional)', admin: { description: 'Jika kosong, dipakai nama file.' } },
              ],
            },
          ],
        },
        {
          label: 'CTA',
          description: 'Tombol di akhir halaman. Kosong = pakai default dari Pengaturan Situs.',
          fields: [
            { name: 'ctaWhatsappText', type: 'text', localized: true, label: 'Pesan awal WhatsApp', admin: { description: 'Teks yang sudah terisi saat pembaca membuka WhatsApp, contoh: Halo, saya tertarik dengan logger ESP32.' } },
            { name: 'ctaTokopediaUrl', type: 'text', label: 'Link Tokopedia khusus project ini' },
            { name: 'ctaShopeeUrl', type: 'text', label: 'Link Shopee khusus project ini' },
          ],
        },
      ],
    },
    // Sidebar
    slugField(),
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      label: 'Kategori',
      admin: { position: 'sidebar' },
    },
    {
      name: 'level',
      type: 'select',
      required: true,
      defaultValue: '1',
      label: 'Tingkat kesulitan',
      options: [
        { label: 'Pemula', value: '1' },
        { label: 'Menengah', value: '2' },
        { label: 'Mahir', value: '3' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'tags', type: 'text', hasMany: true, label: 'Tag', admin: { position: 'sidebar', description: 'Ketik lalu Enter. Contoh: modbus, mqtt, esp32' } },
    { name: 'art', type: 'select', options: artOptions, defaultValue: 'board', label: 'Ilustrasi placeholder', admin: { position: 'sidebar', description: 'Dipakai jika foto sampul kosong.' } },
    { name: 'featured', type: 'checkbox', defaultValue: false, label: 'Unggulan di beranda', admin: { position: 'sidebar' } },
    { name: 'publishedAt', type: 'date', label: 'Tanggal terbit', admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } } },
  ],
}
