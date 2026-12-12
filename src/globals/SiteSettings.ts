import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Pengaturan situs',
  admin: { group: 'Tampilan' },
  access: { read: () => true },
  fields: [
    { name: 'whatsappUrl', type: 'text', label: 'Link WhatsApp', admin: { description: 'Format: https://wa.me/628xxxxxxxxxx (tanpa tanda + atau 0 di depan).' } },
    { name: 'tokopediaUrl', type: 'text', label: 'Link toko Tokopedia' },
    { name: 'shopeeUrl', type: 'text', label: 'Link toko Shopee' },
    { name: 'footerAbout', type: 'textarea', localized: true, label: 'Teks tentang di footer', admin: { description: 'Kosong = teks bawaan.' } },
    { name: 'ctaTitle', type: 'text', localized: true, label: 'Judul blok CTA bawaan' },
    { name: 'ctaText', type: 'textarea', localized: true, label: 'Teks blok CTA bawaan' },
  ],
}
