import {
  CommandPanel,
  ProductVisualStack,
  ProofPanel,
} from '@/components/product/marketing'
import { MotionArt } from '@/components/product/motion-art'
import deployAnimation from './deploy-animation.json'

const steps = [
  {
    title: 'Run privately',
    description:
      'Move prompts, datasets, agents, and model services into TEE-backed runtimes.',
  },
  {
    title: 'Prove runtime state',
    description:
      'Expose signed measurements so users and systems can verify what executed.',
  },
  {
    title: 'Scale AI workloads',
    description:
      'Use CVMs, confidential GPU capacity, and model APIs under one privacy model.',
  },
]

export default function TrustSteps() {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1fr] lg:items-start">
          <div>
            <h2 className="max-w-2xl text-balance font-display text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl">
              AI systems need proof, not promises.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              Phala turns privacy into something deployable and verifiable:
              private execution for workloads, signed proof for users.
            </p>

            <div className="mt-8 grid gap-4">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-[2px] border bg-background p-5"
                >
                  <p className="text-muted-foreground text-xs">0{index + 1}</p>
                  <h3 className="mt-3 font-display text-lg font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <ProductVisualStack>
            <MotionArt
              animationData={deployAnimation}
              title="Private execution path"
              caption="Deploy the workload, seal secrets, expose proof."
            />
            <CommandPanel
              title="After deploy"
              command={[
                'phala cvms get my-app',
                'phala logs --cvm-id my-app',
                'phala cvms attestation --json',
              ]}
              result="Check status, inspect logs, and fetch attestation from the CLI."
            />
            <ProofPanel
              title="What users can verify"
              items={[
                { label: 'code', value: 'measured' },
                { label: 'secrets', value: 'sealed' },
                { label: 'result', value: 'signed' },
              ]}
            />
          </ProductVisualStack>
        </div>
      </div>
    </section>
  )
}
