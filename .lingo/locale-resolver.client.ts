import { defaultLocale, getLocaleFromPathname } from '@/i18n/config'

export function getClientLocale() {
  if (typeof window === 'undefined') {
    return defaultLocale
  }

  return getLocaleFromPathname(window.location.pathname) ?? defaultLocale
}

export function persistLocale(locale: string) {
  if (typeof document === 'undefined') {
    return
  }

  document.cookie = `phala_locale=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`
}
