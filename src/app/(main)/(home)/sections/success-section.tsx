import Link from 'next/link'

import { successStories } from '@/data/success-stories-data'
import { getLingoMessage, getMessages, getRequestLocale } from '@/i18n/server'
import { getLandingI18n } from './i18n'

export async function SuccessSection() {
  const { href, t: translate } = await getLandingI18n()
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const translateStory = (
    slug: string,
    key: 'category' | 'title' | 'description',
    fallback: string,
  ) =>
    getLingoMessage(
      locale,
      messages,
      `successStories.items.${slug}.${key}`,
      fallback,
    )

  return (
    <section className="border-border border-b bg-card py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-8 max-w-4xl">
          <h2 className="demo-heading demo-section-title">
            {translate('success.title', 'Real-World Success Stories')}
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-muted-foreground">
            {translate(
              'success.copy',
              "Discover how leading companies are leveraging Phala's confidential AI to build exceptional digital experiences, while maintaining complete data privacy and regulatory compliance.",
            )}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {successStories.slice(0, 4).map((story) => (
            <Link
              key={story.id}
              href={href(`/success-stories/${story.slug}`)}
              className="group block overflow-hidden border border-border bg-background transition-colors hover:border-foreground/30"
            >
              <div className="relative h-40 overflow-hidden border-border border-b bg-muted md:h-44">
                <img
                  alt=""
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  src={story.bgImage}
                />
              </div>
              <div className="p-4">
                <p className="mb-5 whitespace-pre-line text-[13px] text-muted-foreground">
                  {translateStory(story.slug, 'category', story.category)}
                </p>
                <h3 className="text-[21px] font-medium leading-tight transition-colors group-hover:text-primary-700 dark:group-hover:text-primary">
                  {translateStory(story.slug, 'title', story.title)}
                </h3>
                <p className="mt-4 line-clamp-3 text-[15px] leading-6 text-muted-foreground">
                  {translateStory(
                    story.slug,
                    'description',
                    story.description,
                  )}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
