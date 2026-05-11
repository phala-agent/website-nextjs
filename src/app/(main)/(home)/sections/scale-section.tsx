import type { CSSProperties } from 'react'

import { JumpNumber } from '../../art-direction-demo/demo-interactions'
import { formatCompactNumber, getOpenRouterUsage, metrics } from './data'
import { getLandingI18n } from './i18n'

export async function ScaleSection() {
  const { t: translate } = await getLandingI18n()
  const metricRows = metrics.map((metric, index) => ({
    ...metric,
    label: translate(`scale.metrics.${index}.label`, metric.label),
    description: translate(`scale.metrics.${index}.description`, metric.description),
  }))

  return (
    <section className="border-border border-b bg-background py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-8">
          <h2 className="demo-heading demo-section-title">
            {translate('scale.title', 'Proven at Scale')}
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-muted-foreground">
            {translate(
              'scale.copy',
              'Built for enterprise security and regulatory requirements.',
            )}
          </p>
        </div>

        <div className="grid border-border md:grid-cols-3 md:border-l md:border-t">
          {metricRows.map((metric, index) => (
            <div
              className="relative overflow-hidden border border-border bg-card p-6 md:border-l-0 md:border-t-0"
              key={metric.label}
            >
              <p className="text-[15px] leading-6 text-muted-foreground">
                {metric.description}
              </p>
              <p className="demo-heading mt-7 text-[42px] leading-none">
                <JumpNumber value={metric.value} suffix={metric.suffix} />
              </p>
              <div className="mt-5 h-2 bg-muted">
                <div
                  className="metric-rail-grow h-2 bg-primary"
                  style={
                    {
                      '--i': index,
                      '--w': index === 2 ? '.95' : index === 1 ? '.86' : '.72',
                    } as CSSProperties
                  }
                />
              </div>
              <p className="mt-3 text-[18px] font-medium text-muted-foreground">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
        <NetworkChartPanel />
      </div>
    </section>
  )
}

async function NetworkChartPanel() {
  const { t: translate } = await getLandingI18n()
  const openRouterUsage = await getOpenRouterUsage()
  const maxTokens = Math.max(
    ...openRouterUsage.series.map((point) => point.total),
    1,
  )
  const chartPoints = openRouterUsage.series

  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-[1.08fr_.92fr] lg:items-stretch">
      <div className="overflow-hidden border border-border bg-card">
        <div className="flex items-center justify-between border-border border-b px-4 py-3">
          <div>
            <p className="text-[13px] font-medium">
              {translate('scale.vmChart.title', 'Total VMs')}
            </p>
            <p className="mt-1 text-[12px] text-muted-foreground">
              {translate('scale.vmChart.copy', 'Live network source from Dune')}
            </p>
          </div>
          <a
            className="text-[13px] font-medium text-muted-foreground transition hover:text-foreground"
            href="https://dune.com/queries/4614059/7689150"
            rel="noopener noreferrer"
            target="_blank"
          >
            {translate('scale.vmChart.link', 'Open source')}
          </a>
        </div>
        <div className="h-[320px] overflow-hidden bg-background md:h-[380px] lg:h-[420px]">
          <iframe
            className="h-full w-full bg-background"
            loading="lazy"
            src="https://dune.com/embeds/4614059/7689150"
            title="Phala total VM chart"
          />
        </div>
      </div>

      <div className="border border-border bg-base-1000 p-5 text-base-50">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[13px] font-medium text-base-400">
            {translate('scale.tokens.title', 'Confidential model tokens/day')}
          </p>
          <span className="rounded-[4px] border border-base-50/12 px-2 py-1 text-[12px] text-base-300">
            {openRouterUsage.latestDate ?? 'live'}
          </span>
        </div>
        <p className="demo-heading mt-6 text-[48px] leading-none">
          {formatCompactNumber(openRouterUsage.latestTokens)}
        </p>
        <p className="mt-4 text-[15px] leading-6 text-base-300">
          {translate(
            'scale.tokens.copy',
            "Crawled from Phala's OpenRouter provider chart during server render.",
          )}
        </p>
        <div className="mt-6 border border-base-50/12 bg-base-950 p-4">
          <div className="mb-5 flex items-center justify-between text-[12px] text-base-400">
            <span>{translate('scale.tokens.dailyLabel', 'daily tokens')}</span>
            <span>
              {openRouterUsage.modelCount
                ? translate('scale.tokens.activeModels', '{count} active models').replace(
                    '{count}',
                    String(openRouterUsage.modelCount),
                  )
                : translate('scale.tokens.unavailable', 'source unavailable')}
            </span>
          </div>
          <div className="flex h-32 items-end gap-1.5">
            {chartPoints.length ? (
              chartPoints.map((point, index) => (
                <div
                  className="flex min-w-0 flex-1 flex-col items-center gap-2"
                  key={point.date}
                >
                  <div
                    className="w-full bg-primary transition"
                    style={{
                      height: `${Math.max(8, (point.total / maxTokens) * 112)}px`,
                      opacity:
                        0.34 +
                        (index / Math.max(chartPoints.length - 1, 1)) * 0.66,
                    }}
                    title={`${point.date}: ${formatCompactNumber(point.total)} tokens`}
                  />
                </div>
              ))
            ) : (
              <div className="flex h-full w-full items-center justify-center border border-base-50/10 text-[13px] text-base-400">
                {translate(
                  'scale.tokens.openRouterUnavailable',
                  'OpenRouter source unavailable',
                )}
              </div>
            )}
          </div>
        </div>
        <a
          className="mt-8 inline-flex h-11 items-center rounded-[4px] bg-primary px-3 text-[14px] font-medium text-primary-foreground"
          href={openRouterUsage.source}
          rel="noopener noreferrer"
          target="_blank"
        >
          {translate('scale.tokens.sourceCta', 'View token source')}
        </a>
      </div>
    </div>
  )
}
