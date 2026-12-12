import type { L10n, Locale } from './types'

export const LOCALES: Locale[] = ['id', 'en']

/** Indonesian is the source language. Phase 3 resolves this per request. */
export const DEFAULT_LOCALE: Locale = 'id'

export function tr<T>(value: L10n<T>, locale: Locale = DEFAULT_LOCALE): T {
  return value[locale]
}

export function formatIDR(n: number): string {
  return 'Rp ' + n.toLocaleString('id-ID')
}

export function formatDate(iso: string | null | undefined, locale: Locale = DEFAULT_LOCALE): string {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta' })
}
