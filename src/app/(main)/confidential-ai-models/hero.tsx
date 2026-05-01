'use client'

import {
  CommandPanel,
  ProductHero,
  ProductVisualStack,
  ProofPanel,
} from '@/components/product/marketing'
import { MotionArt } from '@/components/product/motion-art'
import chatAnimationData from './chat-animation.json'

const Hero = () => {
  return (
    <ProductHero
      eyebrow="Confidential AI Models"
      title="Private model APIs."
      subtitle="OpenAI-compatible. Verifiable at runtime."
      description="Send prompts to frontier models through private endpoints. Keep inputs and outputs protected, then verify the model ran inside TEE-backed infrastructure."
      primaryCta={{
        label: 'Call model API',
        href: 'https://docs.phala.com/phala-cloud/confidential-ai/confidential-model/confidential-ai-api',
        external: true,
      }}
      secondaryCta={{
        label: 'Try private chat',
        href: 'https://chat.redpill.ai/',
        external: true,
      }}
      tertiaryCta={{ label: 'Talk to experts', href: '/contact' }}
      visual={
        <ProductVisualStack>
          <MotionArt
            animationData={chatAnimationData}
            title="Private model call"
            caption="Prompts and responses move through a protected endpoint."
          />
          <CommandPanel
            title="OpenAI-compatible API"
            command={[
              "curl -X POST 'https://api.redpill.ai/v1/chat/completions'",
              "-H 'Authorization: Bearer <API_KEY>'",
              '-d \'{"model":"phala/deepseek-chat-v3-0324","messages":[...]}\'',
            ]}
            result="Real model API flow from the Confidential AI docs."
          />
          <ProofPanel
            items={[
              { label: 'prompt', value: 'private' },
              { label: 'endpoint', value: 'TEE backed' },
              { label: 'result', value: 'verifiable' },
            ]}
          />
        </ProductVisualStack>
      }
    />
  )
}

export default Hero
