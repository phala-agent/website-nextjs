import {
  defaultLocale,
  getLocaleFromPathname,
  normalizeLocale,
} from '@/i18n/config'
import { headers } from 'next/headers'

export async function getServerLocale() {
  const requestHeaders = await headers()
  const routedLocale = normalizeLocale(requestHeaders.get('x-phala-locale'))

  if (routedLocale) {
    return routedLocale
  }

  const pathname =
    requestHeaders.get('x-invoke-path') ??
    requestHeaders.get('x-matched-path') ??
    requestHeaders.get('next-url') ??
    '/'

  return getLocaleFromPathname(pathname) ?? defaultLocale
}
