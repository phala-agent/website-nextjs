import Link from 'next/link'

import { compliance } from './data'
import { getLandingI18n } from './i18n'

export async function ComplianceSection() {
  const { href, t: translate } = await getLandingI18n()
  const items = compliance.map((item, index) =>
    translate(`compliance.items.${index}`, item),
  )

  return (
    <section className="border-border border-b bg-muted/50 py-14 md:py-20">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 xl:px-16">
        <div>
          <h2 className="demo-heading demo-section-title">
            {translate(
              'compliance.title',
              'Enterprise-Grade Compliance & Security',
            )}
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-muted-foreground">
            {translate(
              'compliance.copy',
              'Deploy confidential AI with confidence. Phala is SOC 2 Type I certified and HIPAA compliant, with ISO 27001 certification in progress and privacy-by-design controls aligned with GDPR.',
            )}
          </p>
          <Link
            className="mt-6 inline-flex h-11 items-center rounded-[4px] border border-border bg-card px-4 text-[15px] font-medium"
            href={href('/trust')}
          >
            {translate('compliance.cta', 'Visit Trust Center')}
          </Link>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {items.map((item) => (
            <div
              className="flex items-center gap-3 border border-border bg-card p-4 text-[15px] font-medium"
              key={item}
            >
              <span className="size-3 bg-primary" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
