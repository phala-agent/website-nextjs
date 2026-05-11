import { localizeHref } from '@/i18n/config'
import { getLingoMessage, getMessages, getRequestLocale } from '@/i18n/server'

export async function getLandingI18n() {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)

  return {
    locale,
    href: (href: string) => localizeHref(href, locale),
    t: (key: string, fallback: string) =>
      getLingoMessage(locale, messages, `landing.${key}`, fallback),
  }
}
