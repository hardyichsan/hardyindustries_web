import './BeforeDashboard.scss'

const links: [string, string, string][] = [
  ['Tulis project / tutorial', '/admin/collections/projects/create', 'BOM, wiring, kode, langkah, gotchas, unduhan'],
  ['Tulis artikel blog', '/admin/collections/posts/create', 'Editor rich text dengan gambar dan heading'],
  ['Ganti banner beranda', '/admin/collections/banners', 'Teks, gambar, tombol, dan jadwal tayang'],
  ['Link WhatsApp, Tokopedia, Shopee', '/admin/globals/site-settings', 'Berlaku di seluruh situs'],
]

export const BeforeDashboard = () => (
  <div className="hi-welcome">
    <h2>Hardy Industries CMS</h2>
    <p>
      Konten ditulis dalam Bahasa Indonesia (sumber). Simpan sebagai <b>Draft</b> untuk mengecek dulu, lalu <b>Publish</b> agar tampil di website.
    </p>
    <div className="hi-quick">
      {links.map(([label, href, hint]) => (
        <a key={href} href={href}>
          <b>{label}</b>
          <span>{hint}</span>
        </a>
      ))}
      <a href="/" target="_blank" rel="noreferrer">
        <b>Lihat website</b>
        <span>Buka di tab baru</span>
      </a>
    </div>
  </div>
)
