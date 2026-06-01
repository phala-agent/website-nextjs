import { type NextRequest, NextResponse } from 'next/server'

import {
  defaultLocale,
  getLocaleFromPathname,
  getLocalePrefix,
  type Locale,
  localizeHref,
  normalizeLocale,
  stripLocalePrefix,
} from '@/i18n/config'

const localeCookieName = 'phala_locale'

function getPreferredLocale(request: NextRequest): Locale {
  const cookieLocale = normalizeLocale(
    request.cookies.get(localeCookieName)?.value,
  )

  if (cookieLocale) {
    return cookieLocale
  }

  const acceptedLanguages = request.headers
    .get('accept-language')
    ?.split(',')
    .map((entry) => entry.trim().split(';')[0])

  for (const language of acceptedLanguages ?? []) {
    const locale = normalizeLocale(language)

    if (locale) {
      return locale
    }
  }

  return defaultLocale
}

function withLocaleHeaders(request: NextRequest, locale: Locale): Headers {
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-phala-locale', locale)
  requestHeaders.set('x-phala-locale-prefix', getLocalePrefix(locale))
  return requestHeaders
}

function setLocaleCookie(response: NextResponse, locale: Locale): NextResponse {
  response.cookies.set(localeCookieName, locale, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })

  return response
}

function isDstackHost(request: NextRequest): boolean {
  const host = request.headers.get('host') ?? ''
  const hostname = host.split(':')[0]?.toLowerCase() ?? ''
  return hostname === 'dstack.org' || hostname.endsWith('.dstack.org')
}

function isDstackStandaloneRequest(pathname: string): boolean {
  return pathname === '/'
}

function isStaticBlogPath(pathname: string): boolean {
  return stripLocalePrefix(pathname) === '/blog'
}

function encodeModelPathSegments(pathname: string): string | null {
  const segments = pathname.split('/')
  const modelsIndex = segments.indexOf('models')

  if (modelsIndex < 0 || segments.length <= modelsIndex + 2) {
    return null
  }

  let changed = false
  const nextSegments = segments.map((segment, index) => {
    if (index <= modelsIndex || segment.length === 0) {
      return segment
    }

    let decoded = segment
    try {
      decoded = decodeURIComponent(segment)
    } catch {
      decoded = segment
    }

    const encoded = encodeURIComponent(decoded).replace(/\./g, '%2E')
    if (encoded !== segment) changed = true
    return encoded
  })

  return changed ? nextSegments.join('/') : null
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const encodedModelPathname = encodeModelPathSegments(pathname)

  if (encodedModelPathname) {
    const destination = request.nextUrl.clone()
    destination.pathname = encodedModelPathname
    return NextResponse.redirect(destination, 301)
  }

  if (isStaticBlogPath(pathname)) {
    return NextResponse.next()
  }

  const pathLocale = getLocaleFromPathname(pathname)
  const locale = pathLocale ?? getPreferredLocale(request)
  const requestHeaders = withLocaleHeaders(request, locale)

  if (isDstackHost(request) && !isDstackStandaloneRequest(pathname)) {
    const destination = request.nextUrl.clone()
    destination.pathname = '/_not-found'

    return NextResponse.rewrite(destination, {
      request: {
        headers: requestHeaders,
      },
    })
  }

  if (pathLocale) {
    const destination = request.nextUrl.clone()
    destination.pathname = stripLocalePrefix(pathname)

    return setLocaleCookie(
      NextResponse.rewrite(destination, {
        request: {
          headers: requestHeaders,
        },
      }),
      pathLocale,
    )
  }

  if (
    !isDstackHost(request) &&
    request.method === 'GET' &&
    locale !== defaultLocale
  ) {
    const destination = request.nextUrl.clone()
    destination.pathname = localizeHref(pathname, locale)

    return setLocaleCookie(NextResponse.redirect(destination), locale)
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
}

export const config = {
  matcher: [
    '/((?!api|_next|relay-ph|favicon.ico|icon.png|opengraph-image.png|twitter-image.png|sitemap.xml|robots.txt|rss.xml|atom.xml|.*\\..*).*)',
    '/models/:path*',
    '/:locale/models/:path*',
  ],
}
