'use client'

import { LingoProvider } from '@lingo.dev/compiler/react'
import type { ReactNode } from 'react'

import type { Locale } from '@/i18n/config'
import type { LingoCompilerTranslations } from '@/i18n/server'

export function LingoClientProvider({
  locale,
  translations,
  children,
}: {
  locale: Locale
  translations: LingoCompilerTranslations
  children: ReactNode
}) {
  return (
    <LingoProvider
      initialLocale={locale}
      initialTranslations={translations}
      devWidget={{ enabled: false }}
    >
      {children}
    </LingoProvider>
  )
}
