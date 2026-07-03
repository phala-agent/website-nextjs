import {
  CommandPanel,
  ProductHero,
  ProductVisualStack,
  ProofPanel,
} from '@/components/product/marketing'
import { MotionArt } from '@/components/product/motion-art'
import cvmArchitectureAnimation from '../confidential-vm/cvm-architecture-animation.json'

interface Hero24Props {
  starCount: number
  isStandalone?: boolean
}

const Hero24 = ({ starCount, isStandalone = false }: Hero24Props) => {
  const formattedStars =
    starCount > 0 ? new Intl.NumberFormat('en-US').format(starCount) : null

  return (
    <ProductHero
      eyebrow="dstack"
      title="Open-source Confidential AI."
      subtitle="Deploy container workloads. Serve attested HTTPS. Prove runtime state."
      description={
        <>
          dstack is the portable root of trust for Confidential AI applications.
          {formattedStars ? ` ${formattedStars} GitHub stars.` : ''}
        </>
      }
      primaryCta={{
        label: 'Open GitHub',
        href: 'https://github.com/Dstack-TEE/dstack',
        external: true,
      }}
      secondaryCta={{
        label: 'Read docs',
        href: 'https://docs.phala.com/dstack/overview',
        external: true,
      }}
      tertiaryCta={
        isStandalone
          ? undefined
          : {
              label: 'Need a TEE?',
              href: 'https://cloud.phala.com/',
              external: true,
            }
      }
      visual={
        <ProductVisualStack>
          <MotionArt
            animationData={cvmArchitectureAnimation}
            title="Application runtime proof"
            caption="Container metadata, app key, and TEE quote bind into one report."
          />
          <CommandPanel
            title="Get a quote from inside the CVM"
            command={[
              'curl -X POST --unix-socket /var/run/dstack.sock',
              "-H 'Content-Type: application/json'",
              'http://dstack/GetQuote | jq .',
            ]}
            result="Real dstack flow: request an attestation quote over the guest socket."
          />
          <ProofPanel
            title="Runtime proof"
            items={[
              { label: 'image hash', value: 'measured' },
              { label: 'app key', value: 'bound' },
              { label: 'RA-HTTPS', value: 'served' },
            ]}
          />
        </ProductVisualStack>
      }
    />
  )
}

export { Hero24 }
