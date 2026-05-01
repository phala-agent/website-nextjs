import {
  CommandPanel,
  ProductHero,
  ProductVisualStack,
  ProofPanel,
} from '@/components/product/marketing'
import { MotionArt } from '@/components/product/motion-art'
import trainingWorkflowAnimation from '@/components/solutions/training-workflow-animation.json'

const gpuMetrics = [
  ['GPUs', 'H100 / H200 / B200'],
  ['Memory', '80GB - 192GB'],
  ['Runtime', 'Intel TDX + NVIDIA CC'],
  ['Scale', '1-8 GPUs'],
]

const GpuTeeHero = () => {
  return (
    <ProductHero
      eyebrow="GPU TEE Marketplace"
      title="Private GPUs for AI."
      subtitle="Rent capacity. Run confidential jobs. Verify execution."
      description="Deploy training, inference, and fine-tuning workloads on NVIDIA GPUs protected by TEE infrastructure."
      primaryCta={{
        label: 'Open GPU marketplace',
        href: 'https://cloud.phala.com/dashboard/gpu-tee',
        external: true,
      }}
      secondaryCta={{ label: 'View pricing', href: '#pricing' }}
      tertiaryCta={{ label: 'Contact sales', href: '/contact' }}
      visual={
        <ProductVisualStack>
          <MotionArt
            animationData={trainingWorkflowAnimation}
            title="Confidential GPU job"
            caption="Provision in dashboard, verify inside the running environment."
          />
          <div className="grid gap-3 rounded-lg border bg-background p-4 sm:grid-cols-2">
            {gpuMetrics.map(([label, value]) => (
              <div key={label} className="rounded-md bg-muted/60 p-4">
                <p className="text-muted-foreground text-xs">{label}</p>
                <p className="mt-2 font-display text-lg font-semibold">
                  {value}
                </p>
              </div>
            ))}
          </div>
          <CommandPanel
            title="Verify GPU TEE"
            command={[
              'nvidia-smi',
              'nvidia-smi conf-compute -q',
              'python -m verifier.cc_admin',
            ]}
            result="Real verification flow: confirm GPU, confidential compute mode, and attestation."
          />
          <ProofPanel
            title="GPU verification"
            items={[
              { label: 'driver', value: 'confidential' },
              { label: 'GPU memory', value: 'protected' },
              { label: 'workload', value: 'attested' },
            ]}
          />
        </ProductVisualStack>
      }
    />
  )
}

export { GpuTeeHero }
