import type { L10n } from './types'

const d = (id: string, en: string): L10n => ({ id, en })

/** UI strings, ported from the approved mockup. */
export const ui = {
  nav: {
    home: d('Beranda', 'Home'),
    projects: d('Project', 'Projects'),
    services: d('Jasa', 'Services'),
  },
  seeProject: d('Lihat project', 'View project'),
  orderSimilar: d('Pesan yang serupa', 'Order something similar'),
  catsTitle: d('Jelajahi per bidang', 'Browse by field'),
  featured: d('Project terbaru', 'Latest projects'),
  allProjects: d('Semua project', 'All projects'),
  svcTitle: d('Butuh dibuatkan? Kami kerjakan juga.', 'Need one built? We make them too.'),
  svcSub: d(
    'Setiap project di sini bisa dipesan versi custom-nya.',
    'Every project here can be ordered as a custom build.',
  ),
  from: d('Mulai', 'From'),
  projectsLead: d(
    'Build yang bisa Anda tiru: lengkap dengan daftar komponen, wiring, kode, dan catatan masalah yang kami temui.',
    'Builds you can replicate, with parts lists, wiring, code and the problems we ran into.',
  ),
  filterAll: d('Semua', 'All'),
  level: d('Tingkat', 'Level'),
  category: d('Kategori', 'Category'),
  version: d('Versi', 'Version'),
  platform: d('Platform', 'Platform'),
  buildTime: d('Waktu build', 'Build time'),
  estCost: d('Estimasi biaya', 'Est. cost'),
  story: d('Cerita build: V1 ke V2', 'Build story: V1 to V2'),
  gallery: d('Galeri', 'Gallery'),
  video: d('Video', 'Video'),
  bom: d('Daftar komponen (BOM)', 'Bill of materials'),
  wiring: d('Wiring', 'Wiring'),
  code: d('Kode', 'Code'),
  steps: d('Langkah pembuatan', 'Build steps'),
  gotchas: d('Gotchas: masalah yang sering muncul', 'Gotchas: common problems'),
  downloads: d('File unduhan', 'Downloads'),
  copy: d('Salin kode', 'Copy code'),
  copied: d('Tersalin', 'Copied'),
  part: d('Komponen', 'Part'),
  spec: d('Spesifikasi', 'Spec'),
  qty: d('Qty', 'Qty'),
  price: d('Harga (Rp)', 'Price (IDR)'),
  total: d('Total estimasi', 'Estimated total'),
  pin: d('Pin ESP32', 'ESP32 pin'),
  to: d('Ke', 'To'),
  fn: d('Fungsi', 'Function'),
  noTutorial: d(
    'Tutorial lengkap untuk project ini (BOM, wiring, kode, langkah) sedang disiapkan.',
    'The full tutorial for this project (BOM, wiring, code, steps) is being prepared.',
  ),
  ctaTitle: d('Mau versi siap pakai?', 'Want a ready-made one?'),
  ctaText: d(
    'Kami rakit, uji, dan kalibrasi untuk kebutuhan Anda. Tanya dulu juga boleh.',
    'We assemble, test and calibrate it for your use case. Questions are welcome too.',
  ),
  wa: d('Konsultasi via WhatsApp', 'Ask on WhatsApp'),
  tokopedia: d('Beli di Tokopedia', 'Buy on Tokopedia'),
  shopee: d('Beli di Shopee', 'Buy on Shopee'),
  watchVideo: d('Tonton video build', 'Watch the build video'),
  contact: d('Kontak', 'Contact'),
  footAbout: d(
    'Workshop engineering: IoT, 3D printing, laser cutting, dan desain. Project yang bisa Anda tiru, atau kami buatkan.',
    'Engineering workshop: IoT, 3D printing, laser cutting and design. Projects you can replicate, or have us build.',
  ),
  sampleNote: d(
    'Konten di halaman ini masih contoh (seed data). Konten final diisi dari admin.',
    'Content on this page is sample seed data. Final content comes from the admin.',
  ),
  notFoundTitle: d('Halaman tidak ditemukan', 'Page not found'),
  backHome: d('Kembali ke beranda', 'Back to home'),
}

export const levels: Record<1 | 2 | 3, L10n> = {
  1: d('Pemula', 'Beginner'),
  2: d('Menengah', 'Intermediate'),
  3: d('Lanjut', 'Advanced'),
}
