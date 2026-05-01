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
      title="Private LLMs without on-prem complexity."
      subtitle="OpenAI-compatible inference with hardware-backed privacy and runtime proof."
      description="Use frontier models without sending sensitive prompts into a black-box provider or operating your own GPU stack. Phala keeps prompts, tools, memory, and outputs protected inside TEEs."
      primaryCta={{
        label: 'Call a private LLM',
        href: 'https://docs.phala.com/phala-cloud/confidential-ai/confidential-model/confidential-ai-api',
        external: true,
      }}
      secondaryCta={{
        label: 'View models',
        href: '#models',
      }}
      tertiaryCta={{ label: 'Talk to sales', href: '/contact' }}
      visual={
        <ProductVisualStack className="ai-flat-panel bg-[#fbfcf8]">
          <MotionArt
            animationData={chatAnimationData}
            title="Private model call"
            caption="The request stays private while the runtime produces a verifiable result."
          />
          <CommandPanel
            title="Private LLM endpoint"
            command={[
              'base_url=https://api.redpill.ai/v1',
              'model=phala/deepseek-chat-v3-0324',
              'verify=response.proof',
            ]}
            result="Keep the OpenAI SDK shape. Change the endpoint, choose a private model, verify the receipt."
          />
          <ProofPanel
            items={[
              { label: 'prompt', value: 'encrypted' },
              { label: 'runtime', value: 'attested' },
              { label: 'result', value: 'receipted' },
            ]}
          />
        </ProductVisualStack>
      }
    />
  )
}

export default Hero
