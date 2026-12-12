import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { DEFAULT_LOCALE } from '@/lib/i18n'
import { site } from '@/lib/site'
import './globals.css'

/** Content comes from Postgres at request time; the build must not need a database. */
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Hardy Industries: build, tutorial, dan jasa engineering', template: '%s | Hardy Industries' },
  description:
    'Workshop engineering: IoT, 3D printing, laser cutting, dan desain. Project yang bisa Anda tiru, atau kami buatkan.',
  icons: { icon: '/brand/icon.png' },
}

export const viewport: Viewport = { colorScheme: 'light dark' }

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={DEFAULT_LOCALE}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
