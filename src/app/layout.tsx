import fontVariables from '@/lib/fonts'
import { I18nProvider } from '@/i18n/client'
import {
  getLingoCompilerTranslations,
  getMessages,
  getRequestLocale,
  getSourceTranslations,
} from '@/i18n/server'
import { LingoClientProvider } from '@/i18n/lingo-client-provider'
import { RuntimeTranslationBridge } from '@/i18n/runtime-translation-bridge'
import type { Viewport } from 'next'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const lingoCompilerTranslations = getLingoCompilerTranslations(locale)
  const sourceTranslations = getSourceTranslations(locale)

  return (
    <html lang={locale} className={fontVariables}>
      <body>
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
      </body>
    </html>
  )
}
