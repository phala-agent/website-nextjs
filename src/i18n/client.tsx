'use client'

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
} from 'react'

import {
  defaultLocale,
  localizeHref,
  type Locale,
} from '@/i18n/config'
import type { Messages } from '@/i18n/server'
import type { SourceTranslations } from '@/i18n/server'

type I18nContextValue = {
  locale: Locale
  messages: Messages
  sourceTranslations: SourceTranslations
}

const I18nContext = createContext<I18nContextValue | null>(null)

function getMessage(messages: Messages, key: string): string | undefined {
  let cursor: unknown = messages

  for (const segment of key.split('.')) {
    if (!cursor || typeof cursor !== 'object' || !(segment in cursor)) {
      return undefined
    }

    cursor = (cursor as Record<string, unknown>)[segment]
  }

  return typeof cursor === 'string' ? cursor : undefined
}

export function I18nProvider({
  locale,
  messages,
  sourceTranslations,
  children,
}: {
  locale: Locale
  messages: Messages
  sourceTranslations: SourceTranslations
  children: ReactNode
}) {
  const value = useMemo(
    () => ({ locale, messages, sourceTranslations }),
    [locale, messages, sourceTranslations],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useLocale(): Locale {
  return useContext(I18nContext)?.locale ?? defaultLocale
}

export function useT(): (key: string, fallback: string) => string {
  const context = useContext(I18nContext)

  return useCallback((key: string, fallback: string) => {
    if (!context) {
      return fallback
    }

    return (
      context.sourceTranslations[fallback] ??
      getMessage(context.messages, key) ??
      fallback
    )
  }, [context])
}

export function useSourceT(): (fallback: string) => string {
  const context = useContext(I18nContext)

  return useCallback(
    (fallback: string) => context?.sourceTranslations[fallback] ?? fallback,
    [context],
  )
}

export function useSourceTranslations(): SourceTranslations {
  return useContext(I18nContext)?.sourceTranslations ?? {}
}

export function useLocalizedHref(): (href: string) => string {
  const locale = useLocale()

  return useCallback((href: string) => localizeHref(href, locale), [locale])
}
