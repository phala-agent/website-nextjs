import { getRequestLocale, getSourceT } from '@/i18n/server'

const faqs = [
  {
    question: 'How is this different from a normal LLM API?',
    answer:
      'A normal LLM API asks you to trust the provider boundary. Phala runs the model call inside hardware-backed TEEs and can attach runtime proof showing what protected the request.',
  },
  {
    question: 'How is this different from running models on-prem?',
    answer:
      'On-prem gives control, but you operate GPUs, model serving, upgrades, and capacity. Phala keeps the API workflow while adding private execution and verifiable runtime state.',
  },
  {
    question:
      'How difficult is it to integrate private LLMs into my existing app?',
    answer:
      'Use the OpenAI-compatible API shape: change the base URL, select a private model slug, and keep your existing SDK or agent framework.',
  },
  {
    question: 'What model types are available?',
    answer:
      'The catalog includes coding, reasoning, general chat, and open-weight model families from providers such as DeepSeek, Qwen, Meta, Mistral, Google, and OpenAI OSS.',
  },
  {
    question: 'How can customers verify that data was protected?',
    answer:
      'Each response can be checked against an ACI attestation report, signed receipt, response hash, and the upstream.verified session recorded by the gateway.',
  },
  {
    question: 'When should I use a dedicated private stack?',
    answer:
      'Use a dedicated stack when you need custom models, reserved GPUs, customer-specific deployments, or a stronger compliance and audit boundary than shared inference.',
  },
]

export default async function Faq() {
  const translateSource = getSourceT(await getRequestLocale())

  return (
    <section className="w-full border-t border-black/10 py-14 md:py-18">
      <div className="container mx-auto">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-medium text-muted-foreground">
              {translateSource('Questions')}
            </p>
            <h2 className="font-display max-w-3xl text-[34px] leading-[1.02] text-foreground md:text-[44px] lg:text-[50px]">
              {translateSource('What teams ask before they switch.')}
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            {translateSource(
              'Private LLMs are not just another endpoint. They are a deployment choice between SaaS convenience and self-operated AI infrastructure.',
            )}
          </p>
        </div>
        <div className="mx-auto mt-8 grid gap-px border border-black/10 bg-black/10 md:grid-cols-2">
          {faqs.map((faq, index) => (
            <div key={faq.question} className="flex gap-4 bg-[#fbfcf8] p-6">
              <span className="flex size-8 shrink-0 items-center justify-center bg-black font-mono text-sm font-semibold leading-5 text-white">
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold leading-7">
                  {translateSource(faq.question)}
                </h3>
                <p className="mt-3 text-base leading-6 text-muted-foreground">
                  {translateSource(faq.answer)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
