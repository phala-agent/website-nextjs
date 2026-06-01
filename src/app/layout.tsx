import type { Viewport } from 'next'

import { defaultLocale, normalizeLocale } from '@/i18n/config'
import fontVariables from '@/lib/fonts'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params?: Promise<Record<string, string | string[] | undefined>>
}) {
  const resolvedParams = await params
  const localeParam = resolvedParams?.locale
  const locale =
    typeof localeParam === 'string'
      ? (normalizeLocale(localeParam) ?? defaultLocale)
      : defaultLocale

  return (
    <html lang={locale} className={fontVariables}>
      <body>{children}</body>
    </html>
  )
}
