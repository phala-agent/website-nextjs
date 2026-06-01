import type { ReactNode } from 'react'

import { I18nProvider } from '@/i18n/client'
import type { Locale } from '@/i18n/config'
import { LingoClientProvider } from '@/i18n/lingo-client-provider'
import { RuntimeTranslationBridge } from '@/i18n/runtime-translation-bridge'
import {
  getLingoCompilerTranslations,
  getMessages,
  getSourceTranslations,
} from '@/i18n/server'

export function I18nServerProvider({
  locale,
  children,
}: {
  locale: Locale
  children: ReactNode
}) {
  const messages = getMessages(locale)
  const lingoCompilerTranslations = getLingoCompilerTranslations(locale)
  const sourceTranslations = getSourceTranslations(locale)

  return (
    <LingoClientProvider
      locale={locale}
      translations={lingoCompilerTranslations}
    >
      <I18nProvider
        locale={locale}
        messages={messages}
        sourceTranslations={sourceTranslations}
      >
        <RuntimeTranslationBridge />
        {children}
      </I18nProvider>
    </LingoClientProvider>
  )
}
