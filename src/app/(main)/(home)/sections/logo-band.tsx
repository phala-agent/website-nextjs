import { partnerLogos } from './data'
import { getLandingI18n } from './i18n'

export async function LogoBand() {
  const { t: translate } = await getLandingI18n()

  return (
    <section className="border-border border-b bg-card py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-[24px] font-medium leading-tight">
              {translate('logoBand.titlePrefix', 'Trusted by')}{' '}
              <span className="text-primary-700">5,000+</span>{' '}
              {translate('logoBand.titleSuffix', 'users')}
            </h2>
            <p className="mt-3 text-[15px] leading-6 text-muted-foreground">
              {translate(
                'logoBand.copy',
                'Trusted by industry leaders and developers worldwide.',
              )}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-3 lg:grid-cols-5">
            {partnerLogos.map((partner) => (
              <a
                className="flex h-20 items-center justify-center bg-background px-5 transition hover:bg-muted"
                href={partner.url}
                key={partner.name}
                rel="noopener noreferrer"
                target="_blank"
              >
                <img
                  alt={`${partner.name} logo`}
                  className="max-h-9 max-w-[132px] object-contain opacity-75 transition hover:opacity-100"
                  src={partner.icon}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
