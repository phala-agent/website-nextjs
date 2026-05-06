import { instanceTypes } from './data'
import {
  ActionLink,
  cloudHref,
  GpuContainer,
  GpuSection,
  SectionHeading,
} from './shared'

export function InstanceTypesSection() {
  return (
    <GpuSection>
      <GpuContainer>
        <SectionHeading
          label="Buying paths"
          title="Start small. Reserve when it works."
          copy="The marketplace is structured around how AI builders actually buy GPUs: test quickly, reserve capacity when a workload proves out, then move to enterprise deals when the cluster becomes production-critical."
        />

        <div className="mt-10 grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] lg:grid-cols-3">
          {instanceTypes.map((item, index) => (
            <div
              key={item.label}
              className="flex min-h-72 flex-col justify-between bg-white p-6"
            >
              <div>
                <p className="font-mono text-[12px] text-[#686b63]">
                  0{index + 1} / {item.label}
                </p>
                <h3 className="gpu-display mt-6 text-[26px] leading-[1.08] text-[#202320]">
                  {item.title}
                </h3>
                <p className="mt-5 text-[16px] leading-6 text-[#5c6059]">
                  {item.copy}
                </p>
              </div>
              <div className="mt-8">
                <ActionLink
                  href={item.label === 'Enterprise' ? '/contact' : cloudHref}
                  external={item.label !== 'Enterprise'}
                  variant={index === 1 ? 'dark' : 'primary'}
                >
                  {item.cta}
                </ActionLink>
              </div>
            </div>
          ))}
        </div>
      </GpuContainer>
    </GpuSection>
  )
}
