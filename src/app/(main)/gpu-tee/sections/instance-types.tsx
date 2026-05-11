import { instanceTypes } from './data'
import { getRequestLocale, getSourceT } from '@/i18n/server'
import {
  ActionLink,
  cloudHref,
  GpuContainer,
  GpuSection,
  SectionHeading,
} from './shared'

export async function InstanceTypesSection() {
  const translateSource = getSourceT(await getRequestLocale())

  return (
    <GpuSection>
      <GpuContainer>
        <SectionHeading
          label={translateSource('Buying paths')}
          title={translateSource('Start small. Reserve when it works.')}
          copy={translateSource(
            'The marketplace is structured around how AI builders actually buy GPUs: test quickly, reserve capacity when a workload proves out, then move to enterprise deals when the cluster becomes production-critical.',
          )}
        />

        <div className="mt-10 grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] lg:grid-cols-3">
          {instanceTypes.map((item, index) => (
            <div
              key={item.label}
              className="flex min-h-72 flex-col justify-between bg-white p-6"
            >
              <div>
                <p className="font-mono text-[12px] text-[#686b63]">
                  0{index + 1} / {translateSource(item.label)}
                </p>
                <h3 className="gpu-display mt-6 text-[26px] leading-[1.08] text-[#202320]">
                  {translateSource(item.title)}
                </h3>
                <p className="mt-5 text-[16px] leading-6 text-[#5c6059]">
                  {translateSource(item.copy)}
                </p>
              </div>
              <div className="mt-8">
                <ActionLink
                  href={item.label === 'Enterprise' ? '/contact' : cloudHref}
                  external={item.label !== 'Enterprise'}
                  variant={index === 1 ? 'dark' : 'primary'}
                >
                  {translateSource(item.cta)}
                </ActionLink>
              </div>
            </div>
          ))}
        </div>
      </GpuContainer>
    </GpuSection>
  )
}
