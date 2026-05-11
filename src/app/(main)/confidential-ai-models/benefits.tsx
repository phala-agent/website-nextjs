'use client'

import { useState } from 'react'

import {
  DnaManifestSnake,
  type ManifestLines,
} from '@/components/product/dna-manifest-snake'
import { useSourceT } from '@/i18n/client'

const traditionalAI = [
  'Prompts, tools, keys, and memory can become provider-visible state',
  'Security depends on policy, contracts, and audit logs after the fact',
  'The model result cannot carry a hardware-backed runtime receipt',
]

const confidentialAI = [
  'Inference runs inside TEE-backed infrastructure',
  'The runtime can be verified before the result is trusted',
  'Customers can inspect proof without operating on-prem GPUs',
]

const confidentialAiManifest: ManifestLines = [
  [
    { text: 'Private AI', size: 'hero' },
    { text: 'calls', size: 'hero' },
  ],
  [
    { text: 'prompts,' },
    { text: 'keys,' },
    { text: 'tools,' },
    { text: 'and' },
    { text: 'memory' },
    { text: 'stay' },
    { text: 'inside' },
    { text: 'the' },
    { text: 'runtime.' },
  ],
  [
    { text: 'providers' },
    { text: 'route' },
    { text: 'the' },
    { text: 'request' },
    { text: 'without' },
    { text: 'becoming' },
    { text: 'the' },
    { text: 'trust' },
    { text: 'boundary.' },
  ],
  [
    { text: 'Proof follows', size: 'wide' },
    { text: 'the' },
    { text: 'answer.' },
  ],
  [
    { text: 'verify' },
    { text: 'GPU,' },
    { text: 'container,' },
    { text: 'model' },
    { text: 'route,' },
    { text: 'and' },
    { text: 'response.' },
  ],
  [
    { text: 'same' },
    { text: 'API' },
    { text: 'shape,' },
    { text: 'hardware-backed' },
    { text: 'receipt,' },
    { text: 'private' },
    { text: 'inference.' },
  ],
  [
    { text: 'streaming,' },
    { text: 'tool' },
    { text: 'calls,' },
    { text: 'and' },
    { text: 'agent' },
    { text: 'memory' },
    { text: 'keep' },
    { text: 'their' },
    { text: 'normal' },
    { text: 'developer' },
    { text: 'flow.' },
  ],
  [
    { text: 'auditors' },
    { text: 'can' },
    { text: 'inspect' },
    { text: 'evidence' },
    { text: 'without' },
    { text: 'reading' },
    { text: 'the' },
    { text: 'prompt.' },
  ],
  [
    { text: 'users' },
    { text: 'get' },
    { text: 'answers' },
    { text: 'plus' },
    { text: 'runtime' },
    { text: 'proof,' },
    { text: 'not' },
    { text: 'another' },
    { text: 'black' },
    { text: 'box.' },
  ],
]

const graphModes = {
  thirdParty: {
    title: 'Third-party LLM',
    eyebrow: 'Provider boundary',
    state: 'exposed',
    proof: ['same SDK', 'external runtime', 'policy trust'],
    heroTitle: 'Cloud API',
    heroSub: 'model provider runtime',
    status: 'Data exposed',
    providerSub: 'Sees request state',
    infraSub: 'Sees model traffic',
    receipt: 'no receipt',
  },
  privateLlm: {
    title: 'Phala private LLM',
    eyebrow: 'TEE boundary',
    state: 'secure',
    proof: ['same SDK', 'TEE endpoint', 'hardware receipt'],
    heroTitle: 'AI Model',
    heroSub: 'secured in TEE',
    status: 'Verified proof',
    providerSub: 'Cannot see data',
    infraSub: 'Cannot see data',
    receipt: 'hardware receipt',
  },
} as const

type GraphMode = keyof typeof graphModes

const modelMosaic = [
  '/confidential-ai-models/deepseek.svg',
  '/confidential-ai-models/qwen.svg',
  '/confidential-ai-models/meta.svg',
  '/confidential-ai-models/openai.svg',
  '/confidential-ai-models/mistral.svg',
  '/confidential-ai-models/gemini.svg',
]

function LockGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="6" y="10.5" width="12" height="9" rx="1.5" fill="currentColor" />
      <path
        d="M9 10.5V8a3 3 0 0 1 6 0v2.5"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    </svg>
  )
}

function WarningGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3l10 18H2L12 3Z" fill="currentColor" />
      <rect x="11" y="9" width="2" height="7" fill="white" />
      <rect x="11" y="17.5" width="2" height="2" fill="white" />
    </svg>
  )
}

function ProviderMark({ type }: { type: 'openai' | 'cloud' }) {
  if (type === 'cloud') {
    return (
      <svg viewBox="0 0 42 28" fill="none" aria-hidden="true">
        <path
          d="M13.4 23.5H31c4.4 0 8-3.4 8-7.6 0-4-3.2-7.3-7.3-7.6C29.8 4.2 25.5 1.5 20.8 2.2 16.4 2.8 13 6 12 10.1 7 10.5 3 13.3 3 17c0 3.6 4.5 6.5 10.4 6.5Z"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M26.3 12.1a6.9 6.9 0 0 0-.6-5.7 7 7 0 0 0-7.4-3 7 7 0 0 0-11.9 2.5 7 7 0 0 0-4.6 3.4 7 7 0 0 0 .8 8.2 6.9 6.9 0 0 0 .6 5.7 7 7 0 0 0 7.5 3.3 7 7 0 0 0 5.2 2.4 7 7 0 0 0 6.7-4.9 7 7 0 0 0 4.6-3.4 7 7 0 0 0-.9-8.2Zm-10.4 14.5a5.2 5.2 0 0 1-3.3-1.2l5.7-3.3c.4-.2.6-.6.6-1v-7.8l2.3 1.4v6.5a5.2 5.2 0 0 1-5.3 5.4Zm-11.1-4.8a5.2 5.2 0 0 1-.6-3.4l5.7 3.3c.4.2.8.2 1.2 0l6.7-3.9v2.7l-5.7 3.3a5.2 5.2 0 0 1-7.3-2Zm-1.5-12.1A5.2 5.2 0 0 1 6 7.4v6.7c0 .4.2.8.6 1l6.7 3.8-2.3 1.3-5.7-3.3a5.2 5.2 0 0 1-1.9-7.2Zm19.2 4.5-6.7-3.9 2.3-1.3 5.7 3.3a5.2 5.2 0 0 1-.8 9.4v-6.5c0-.4-.2-.8-.5-1Zm2.3-3.5-5.7-3.3c-.4-.2-.8-.2-1.2 0l-6.7 3.9V8.5l5.7-3.3a5.2 5.2 0 0 1 7.9 5.5Zm-14.5 4.8-2.3-1.3V7.7a5.2 5.2 0 0 1 8.5-4l-5.6 3.3c-.4.2-.6.6-.6 1v7.5Zm1.2-2.8 4.5-2.6 4.5 2.6v5.2L16 20.5l-4.5-2.6v-5.2Z" />
    </svg>
  )
}

function MethodGraph() {
  const translateSource = useSourceT()
  const [mode, setMode] = useState<GraphMode>('privateLlm')
  const active = graphModes[mode]
  const secure = mode === 'privateLlm'

  return (
    <div className="relative mx-auto flex h-full w-full max-w-[940px] flex-col overflow-hidden border border-white/12 bg-[#f7f8f3] p-5 text-[#161513] md:p-6">
      <div className="mb-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8b8b84]">
            {translateSource(active.eyebrow)}
          </p>
          <h3 className="mt-2 text-3xl font-semibold leading-none tracking-[-0.01em]">
            {translateSource(active.title)}
          </h3>
        </div>
        <div className="relative grid grid-cols-2 gap-1 border border-[#d8d6cc] bg-white p-1">
          <span
            className={`absolute top-1 bottom-1 w-[calc(50%-2px)] bg-[#161513] transition-transform duration-500 ease-out ${
              secure ? 'translate-x-full' : 'translate-x-0'
            }`}
          />
          {[
            ['thirdParty', 'Third-party API'],
            ['privateLlm', 'Private LLM'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={mode === key}
              onClick={() => setMode(key as GraphMode)}
              className={`relative z-10 h-10 px-4 text-sm font-medium transition-colors duration-300 ${
                mode === key ? 'text-white' : 'text-[#5c6059]'
              }`}
            >
              {translateSource(label)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid flex-1 gap-5 lg:grid-cols-[180px_minmax(0,1fr)]">
        <div className="grid content-start gap-px border border-[#d8d6cc] bg-[#d8d6cc]">
          {active.proof.map((item, index) => (
            <div
              key={item}
              className={`flex items-center gap-3 bg-white px-4 py-4 text-sm font-medium transition-colors duration-500 ${
                !secure && index > 0 ? 'text-[#8b8b84]' : 'text-[#161513]'
              }`}
            >
              <span
                className={`size-2 rounded-full transition-colors duration-500 ${
                  !secure && index > 0 ? 'bg-[#8b8b84]/40' : 'bg-primary'
                }`}
              />
              {translateSource(item)}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMode(secure ? 'thirdParty' : 'privateLlm')}
          className={`group relative h-full min-h-[460px] overflow-hidden border border-[#d8d6cc] text-left transition-colors duration-700 ${
            secure ? 'bg-[#f4ffd8]' : 'bg-[#f7f8f3]'
          }`}
          aria-label="Toggle private LLM diagram"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,.035)_1px,transparent_1px)] bg-[size:28px_28px]" />
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 534 534"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {[
              'M267 134L267 235',
              'M98 187C132 187 142 210 142 235',
              'M436 187C402 187 392 210 392 235',
              'M150 352L150 394',
              'M384 352L384 394',
            ].map((d) => (
              <path
                key={d}
                d={d}
                fill="none"
                stroke={secure ? '#161513' : '#686b63'}
                strokeDasharray="3 3"
                strokeLinecap="round"
                strokeWidth="2"
                className="transition-all duration-700"
              />
            ))}
            {[
              [267, 235],
              [142, 235],
              [392, 235],
              [150, 394],
              [384, 394],
            ].map(([cx, cy]) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="3.5"
                fill={secure ? '#c5ff2e' : '#686b63'}
                className="transition-all duration-700"
              />
            ))}
          </svg>

          <div className="absolute top-[7%] left-1/2 z-20 size-[18%] -translate-x-1/2 rounded-full border border-[#d8d6cc] bg-white p-1">
            <div className="relative size-full overflow-hidden rounded-full border border-[#d8d6cc] bg-[#d8d6cc]">
              <img
                src="/confidential-ai-models/privacy-switch-v2/avatar.png"
                alt=""
                className={`size-full object-cover transition-all duration-500 ${
                  secure ? '' : 'grayscale'
                }`}
              />
            </div>
            <span
              className={`absolute -top-1 -right-1 grid size-7 place-items-center rounded-full border-2 border-white text-white transition-colors duration-500 ${
                secure ? 'bg-emerald-600' : 'bg-[#dc2626]'
              }`}
            >
              {secure ? (
                <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
                  <path
                    d="M5 12.5 10 17 19 7"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                  />
                </svg>
              ) : (
                <WarningGlyph />
              )}
            </span>
          </div>
          <div className="absolute top-[14%] left-[60%] z-20 text-sm font-medium">
            {translateSource(active.status)}
          </div>

          {(['left', 'right'] as const).map((side) => (
            <div
              key={side}
              className={`absolute top-[32%] z-20 flex items-center gap-1.5 ${
                side === 'left' ? 'left-[8%]' : 'right-[8%]'
              }`}
            >
              {[0, 1].map((item) => (
                <span
                  key={item}
                  className={`grid size-7 place-items-center border transition-colors duration-500 ${
                    secure
                      ? 'border-black/10 bg-primary text-[#161513]'
                      : 'border-[#161513] bg-[#161513] text-white'
                  }`}
                >
                  <LockGlyph />
                </span>
              ))}
              <span className="font-mono text-sm text-[#5c6059]">⇌</span>
            </div>
          ))}

          {[
            ['api_key', 'top-[28%] left-[38%]'],
            ['memory_state', 'top-[38%] right-[15%]'],
            ['tool_output', 'bottom-[28%] left-[18%]'],
          ].map(([label, position]) => (
            <span
              key={label}
              className={`absolute z-30 border border-[#dc2626]/25 bg-[#f0f2ff] px-2 py-1 font-mono text-[10px] text-[#dc2626] transition-all duration-500 ${position} ${
                secure ? 'translate-y-2 opacity-0' : 'translate-y-0 opacity-100'
              }`}
            >
              {label}
            </span>
          ))}

          <div
            className={`absolute top-[44%] left-[12%] z-20 h-[22%] w-[76%] overflow-hidden border transition-colors duration-700 ${
              secure
                ? 'border-[#d8d6cc] bg-primary'
                : 'border-[#d8d6cc] bg-white'
            }`}
          >
            <div className="grid h-full grid-cols-[1fr_92px] items-center gap-3 px-5">
              <div>
                <p className="text-[15px] font-semibold">
                  {translateSource(active.heroTitle)}
                </p>
                <p className="mt-1 text-xs text-[#5c6059]">
                  {translateSource(active.heroSub)}
                </p>
              </div>
              <div className="relative h-16">
                <div
                  className={`absolute inset-0 grid grid-cols-3 grid-rows-2 gap-1 transition-all duration-700 ${
                    secure ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
                  }`}
                >
                  {modelMosaic.map((icon, index) => (
                    <span
                      key={icon}
                      className="grid place-items-center border border-black/10 bg-white/65 p-1"
                      style={{ transitionDelay: `${index * 45}ms` }}
                    >
                      <img
                        src={icon}
                        alt=""
                        className="size-full object-contain"
                      />
                    </span>
                  ))}
                </div>
                <div
                  className={`absolute inset-0 grid place-items-center transition-all duration-700 ${
                    secure ? 'scale-90 opacity-0' : 'scale-100 opacity-100'
                  }`}
                >
                  <ProviderMark type="cloud" />
                </div>
              </div>
            </div>
          </div>

          {[
            ['left', 'OpenAI', active.providerSub, 'openai' as const],
            ['right', 'Cloud', active.infraSub, 'cloud' as const],
          ].map(([side, title, subtitle, mark]) => (
            <div
              key={side}
              className={`absolute top-[74%] z-20 h-[19%] w-[44%] border border-[#d8d6cc] bg-white px-3 py-3 ${
                side === 'left' ? 'left-[6%]' : 'left-[50%]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold">
                    {translateSource(String(title))}
                  </p>
                  <p className="mt-1 truncate text-[11px] text-[#5c6059]">
                    {translateSource(String(subtitle))}
                  </p>
                </div>
                <span
                  className={`grid size-5 shrink-0 place-items-center rounded-full bg-[#dc2626] text-xs font-bold text-white transition-all duration-500 ${
                    secure ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                  }`}
                >
                  x
                </span>
              </div>
              <div className="absolute right-3 bottom-2 size-5 text-[#8b8b84]">
                <ProviderMark type={mark as 'openai' | 'cloud'} />
              </div>
            </div>
          ))}
        </button>
      </div>
    </div>
  )
}

function PrivacyMotion() {
  return (
    <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,900px)_minmax(460px,520px)] xl:items-stretch">
      <MethodGraph />

      <div className="min-h-[540px] xl:min-h-[620px]">
        <DnaManifestSnake
          copyClassName="!top-4 !bottom-4"
          manifestLines={confidentialAiManifest}
          minHeightClass="min-h-[540px] xl:min-h-[620px]"
          showCards={false}
          snakeHome={{ x: 70, y: 56 }}
        />
      </div>
    </div>
  )
}

const Benefits = () => {
  const translateSource = useSourceT()

  return (
    <section className="overflow-hidden bg-[#070908] py-14 text-white md:py-18">
      <div className="container">
        <div className="mb-8 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <h2 className="font-display max-w-3xl text-[34px] leading-[1.02] text-white md:text-[44px] lg:text-[50px]">
              {translateSource('AI calls carry more than prompt.')}
            </h2>
          </div>
        </div>

        <PrivacyMotion />

        <div className="hidden">
          <h3>Traditional AI</h3>
          <ul>
            {traditionalAI.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3>Confidential AI</h3>
          <ul>
            {confidentialAI.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Benefits
