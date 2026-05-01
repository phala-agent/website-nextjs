import {
  CommandPanel,
  ProductHero,
  ProductVisualStack,
  ProofPanel,
} from '@/components/product/marketing'
import { MotionArt } from '@/components/product/motion-art'
import trainingWorkflowAnimation from '@/components/solutions/training-workflow-animation.json'

type Metric = {
  label: string
  value: string
}

type GpuSkuHeroProps = {
  name: string
  headline: string
  description: string
  metrics: Metric[]
  price: string
  reservedPrice: string
  savings: string
}

export function GpuSkuHero({
  name,
  headline,
  description,
  metrics,
  price,
  reservedPrice,
  savings,
}: GpuSkuHeroProps) {
  return (
    <ProductHero
      eyebrow={`NVIDIA ${name} GPU TEE`}
      title={headline}
      subtitle="Private GPU jobs. Verifiable execution."
      description={description}
      primaryCta={{
        label: `Open ${name} marketplace`,
        href: 'https://cloud.phala.com/dashboard/gpu-tee',
        external: true,
      }}
      secondaryCta={{ label: 'View pricing', href: '#pricing' }}
      tertiaryCta={{ label: 'Contact sales', href: '/contact' }}
      visual={
        <ProductVisualStack>
          <MotionArt
            animationData={trainingWorkflowAnimation}
            title={`${name} confidential job`}
            caption="Provision capacity, run the workload, verify CC mode."
          />
          <div className="grid gap-3 rounded-lg border bg-background p-4 sm:grid-cols-2">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-md bg-muted/60 p-4">
                <p className="text-muted-foreground text-xs">{metric.label}</p>
                <p className="mt-2 font-display text-2xl font-semibold leading-none">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
          <CommandPanel
            title={`${name} verification`}
            command={[
              'nvidia-smi conf-compute -q',
              'pip install nv-local-gpu-verifier nv_attestation_sdk',
              'python -m verifier.cc_admin',
            ]}
            result={`Pricing: on-demand ${price}/GPU/hr, reserved ${reservedPrice}/GPU/hr, ${savings} savings.`}
          />
          <ProofPanel
            title="Confidential GPU state"
            items={[
              { label: 'GPU memory', value: 'protected' },
              { label: 'driver', value: 'confidential' },
              { label: 'workload', value: 'attested' },
            ]}
          />
        </ProductVisualStack>
      }
    />
  )
}
