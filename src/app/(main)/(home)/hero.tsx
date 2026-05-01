import {
  CommandPanel,
  ProductHero,
  ProductVisualStack,
  ProofPanel,
} from '@/components/product/marketing'
import { MotionArt } from '@/components/product/motion-art'
import deployAnimation from './deploy-animation.json'

export default function Hero() {
  return (
    <ProductHero
      title="Trust your AI"
      subtitle={
        <>
          Private execution.
          <br />
          Verifiable results.
        </>
      }
      description={
        <>
          Run agents, models, and GPU jobs inside hardware-backed TEEs. Keep
          secrets private, and prove what ran.
        </>
      }
      primaryCta={{
        label: 'Start building',
        href: 'https://cloud.phala.com/register',
        external: true,
      }}
      secondaryCta={{ label: 'Explore products', href: '#products' }}
      tertiaryCta={{ label: 'Talk to sales', href: '/contact' }}
      visual={
        <ProductVisualStack>
          <MotionArt
            animationData={deployAnimation}
            title="Deploy, seal, verify"
            caption="One flow for agents, services, and AI workloads."
          />
          <CommandPanel
            title="CVM deploy"
            command={[
              'phala login',
              'phala deploy -c docker-compose.yml -n my-app',
              'phala cvms attestation --json',
            ]}
            result="Real CLI flow: authenticate, deploy, inspect attestation."
          />
          <ProofPanel
            items={[
              { label: 'workload', value: 'agent runtime' },
              { label: 'privacy', value: 'TEE protected' },
              { label: 'proof', value: 'attested' },
            ]}
          />
        </ProductVisualStack>
      }
      className="pt-24 md:pt-32"
    />
  )
}
