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
