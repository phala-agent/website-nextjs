import 'server-only'

import type { SuccessStory } from '@/data/success-stories-data'
import type { Locale } from '@/i18n/config'
import { getLingoMessage, type Messages } from '@/i18n/server'

export function localizeSuccessStory(
  locale: Locale,
  messages: Messages,
  story: SuccessStory,
): SuccessStory {
  const prefix = `successStories.items.${story.slug}`

  return {
    ...story,
    category: getLingoMessage(locale, messages, `${prefix}.category`, story.category),
    title: getLingoMessage(locale, messages, `${prefix}.title`, story.title),
    description: getLingoMessage(
      locale,
      messages,
      `${prefix}.description`,
      story.description,
    ),
    stats: story.stats.map((stat, index) =>
      getLingoMessage(locale, messages, `${prefix}.stats.${index}`, stat),
    ),
  }
}
