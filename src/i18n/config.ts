export const defaultLocale = 'en'

export const localeEntries = [
  {
    code: 'en',
    prefix: '',
    label: 'English',
  },
  {
    code: 'zh-CN',
    prefix: 'zh',
    label: '简体中文',
  },
  {
    code: 'fr',
    prefix: 'fr',
    label: 'Français',
  },
  {
    code: 'de',
    prefix: 'de',
    label: 'Deutsch',
  },
  {
    code: 'nl',
    prefix: 'nl',
    label: 'Nederlands',
  },
  {
    code: 'tr',
    prefix: 'tr',
    label: 'Türkçe',
  },
] as const

export type Locale = (typeof localeEntries)[number]['code']

const localeByPrefix: Map<string, Locale> = new Map(
  localeEntries
    .filter((locale) => locale.prefix)
    .map((locale) => [locale.prefix, locale.code]),
)

const localeByCode = new Map<Locale, (typeof localeEntries)[number]>(
  localeEntries.map((locale) => [locale.code, locale]),
)

export function normalizeLocale(value?: string | null): Locale | null {
  if (!value) {
    return null
  }

  const candidate = value.toLowerCase().replace('_', '-')

  if (candidate === 'en' || candidate.startsWith('en-')) {
    return 'en'
  }

  if (
    candidate === 'zh' ||
    candidate === 'zh-cn' ||
    candidate === 'zh-hans' ||
    candidate.startsWith('zh-hans-')
  ) {
    return 'zh-CN'
  }

  if (candidate === 'fr' || candidate.startsWith('fr-')) {
    return 'fr'
  }

  if (candidate === 'de' || candidate.startsWith('de-')) {
    return 'de'
  }

  if (candidate === 'nl' || candidate.startsWith('nl-')) {
    return 'nl'
  }

  if (candidate === 'tr' || candidate.startsWith('tr-')) {
    return 'tr'
  }

  return null
}

export function getLocalePrefix(locale: Locale): string {
  return localeByCode.get(locale)?.prefix ?? ''
}

export function getLocaleFromPathname(pathname: string): Locale | null {
  const firstSegment = pathname.split('/').filter(Boolean)[0]

  if (!firstSegment) {
    return null
  }

  return localeByPrefix.get(firstSegment) ?? null
}

export function stripLocalePrefix(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean)
  const firstSegment = segments[0]

  if (!firstSegment || !localeByPrefix.has(firstSegment)) {
    return pathname
  }

  const stripped = `/${segments.slice(1).join('/')}`
  return stripped === '/' ? '/' : stripped.replace(/\/$/, '')
}

export function isExternalHref(href: string): boolean {
  return /^(https?:|mailto:|tel:|#)/.test(href)
}

export function localizeHref(href: string, locale: Locale): string {
  if (!href || isExternalHref(href)) {
    return href
  }

  const [pathWithQuery, hash = ''] = href.split('#')
  const [pathname, query = ''] = pathWithQuery.split('?')

  if (/\.[a-z0-9]+$/i.test(pathname)) {
    return href
  }

  const cleanPathname = pathname.startsWith('/') ? pathname : `/${pathname}`
  const strippedPathname = stripLocalePrefix(cleanPathname)
  const prefix = getLocalePrefix(locale)
  const localizedPathname =
    locale === defaultLocale || !prefix
      ? strippedPathname
      : `/${prefix}${strippedPathname === '/' ? '' : strippedPathname}`

  return `${localizedPathname}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`
}

export function getLocaleAlternates(pathname: string): Record<string, string> {
  const strippedPathname = stripLocalePrefix(pathname)

  return Object.fromEntries(
    localeEntries.map((locale) => [
      locale.code,
      localizeHref(strippedPathname, locale.code),
    ]),
  )
}
