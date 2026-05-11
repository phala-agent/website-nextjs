import { PlatformFeatureSwitch } from '../../art-direction-demo/demo-interactions'
import { platformCards } from './data'
import { getLandingI18n } from './i18n'

export async function PlatformSection() {
  const { t: translate } = await getLandingI18n()
  const cards = platformCards.map((card, index) => ({
    ...card,
    title: translate(`platform.cards.${index}.title`, card.title),
    subtitle: translate(`platform.cards.${index}.subtitle`, card.subtitle),
  }))

  return (
    <section className="border-border border-b bg-card py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-6 max-w-3xl">
          <h2 className="demo-heading demo-section-title">
            {translate(
              'platform.title',
              'All-in-one confidential compute platform for AI workloads.',
            )}
          </h2>
        </div>

        <PlatformFeatureSwitch cards={cards} />
      </div>
    </section>
  )
}
