import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'

import {
  fetchModelDetail,
  formatContextLength,
  formatModelCurrency,
  getModelProviderIcon,
  icons,
  isGpuTeeModel,
} from '@/lib/ai-models'

export const runtime = 'nodejs'
export const revalidate = 7200

const PHALA_LIME = '#c5ff2e'
const INK = '#101411'
const PAPER = '#f5f6ef'
const LINE = '#dfe4d7'
const MUTED = '#687067'
const BLUE = '#6b80cc'
const INTEL_BLUE = '#0068b5'
const NVIDIA_GREEN = '#76b900'

function pricePerMillion(price?: string) {
  const parsed = Number.parseFloat(price || '0')
  return Number.isFinite(parsed) ? parsed * 1_000_000 : 0
}

function providerName(modelId?: string) {
  const provider = modelId?.split('/')[0] || 'model'
  const normalized = provider.toLowerCase()
  const brandNames: Record<string, string> = {
    openai: 'OpenAI',
    phala: 'Phala',
    qwen: 'Qwen',
    anthropic: 'Anthropic',
    google: 'Google',
    deepseek: 'DeepSeek',
    'x-ai': 'xAI',
    'z-ai': 'Z.ai',
  }
  if (brandNames[normalized]) return brandNames[normalized]

  return provider
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function providerInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function titleSize(title?: string) {
  const length = title?.length || 0
  if (length > 64) return 30
  if (length > 48) return 34
  if (length > 34) return 38
  return 68
}

function modelIcon(modelName: string, modelId: string) {
  const lowerName = modelName.toLowerCase()
  const lowerId = modelId.toLowerCase()
  const localIcon = icons.find(
    (icon) => lowerName.includes(icon.name) || lowerId.startsWith(icon.name),
  )

  if (localIcon) return localIcon.icon
  return getModelProviderIcon(modelId.split('/')[0] || 'model')
}

function absoluteImageUrl(src: string | undefined, origin: string) {
  if (!src) return undefined
  if (src.startsWith('http://') || src.startsWith('https://')) return src
  return `${origin}${src.startsWith('/') ? src : `/${src}`}`
}

export async function GET(request: NextRequest) {
  const modelId = request.nextUrl.searchParams.get('id')
  const model = modelId ? await fetchModelDetail(modelId) : null
  const size = { width: 1200, height: 630 }
  const cacheControl =
    'public, max-age=0, s-maxage=7200, stale-while-revalidate=86400'
  const name = model?.name || 'Model not found'
  const id = model?.id || modelId || 'unknown/model'
  const provider = providerName(id)
  const isGpuTee = model ? isGpuTeeModel(model.providers) : false
  const runtimeLabel = isGpuTee ? 'encrypted' : 'api'
  const initials = providerInitials(provider)
  const iconSrc = absoluteImageUrl(
    model?.thumbnail_url ||
      model?.thumbnail ||
      model?.icon_url ||
      model?.icon ||
      model?.logo_url ||
      model?.logo ||
      model?.avatar_url ||
      model?.avatar ||
      modelIcon(name, id),
    request.nextUrl.origin,
  )
  const phalaLogo = absoluteImageUrl(
    '/confidential-ai-models/phala.svg',
    request.nextUrl.origin,
  )
  const intelLogo = absoluteImageUrl('/home/intel.svg', request.nextUrl.origin)
  const nvidiaLogo = absoluteImageUrl(
    '/home/nvidia.svg',
    request.nextUrl.origin,
  )

  return new ImageResponse(
    <div
      style={{
        alignItems: 'stretch',
        background: PAPER,
        color: INK,
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'system-ui, sans-serif',
        height: '100%',
        padding: 38,
        width: '100%',
      }}
    >
      <div
        style={{
          background: '#eef1e6',
          border: `1px solid ${LINE}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          height: '100%',
          overflow: 'hidden',
          width: '100%',
        }}
      >
        <div
          style={{
            background: '#fbfcf7',
            display: 'flex',
            flex: 1,
            gap: 1,
            width: '100%',
          }}
        >
          <div
            style={{
              background: '#fbfcf7',
              display: 'flex',
              flex: 1,
              flexDirection: 'column',
              padding: 44,
            }}
          >
            <div
              style={{
                alignItems: 'center',
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 42,
              }}
            >
              <div style={{ alignItems: 'center', display: 'flex', gap: 18 }}>
                <div
                  style={{
                    alignItems: 'center',
                    background: PHALA_LIME,
                    color: INK,
                    display: 'flex',
                    fontSize: 35,
                    fontWeight: 900,
                    height: 62,
                    justifyContent: 'center',
                    width: 62,
                  }}
                >
                  P
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3,
                  }}
                >
                  <div
                    style={{ display: 'flex', fontSize: 28, fontWeight: 850 }}
                  >
                    Phala
                  </div>
                  <div
                    style={{
                      color: MUTED,
                      fontFamily: 'monospace',
                      fontSize: 13,
                    }}
                  >
                    confidential AI
                  </div>
                </div>
              </div>
              <div
                style={{
                  alignItems: 'center',
                  background:
                    runtimeLabel === 'encrypted' ? PHALA_LIME : '#d5dbf8',
                  color: runtimeLabel === 'encrypted' ? INK : '#31448d',
                  display: 'flex',
                  fontSize: 18,
                  fontWeight: 700,
                  padding: '10px 16px',
                }}
              >
                {runtimeLabel}
              </div>
            </div>

            <div style={{ alignItems: 'center', display: 'flex', gap: 20 }}>
              <div
                style={{
                  alignItems: 'center',
                  background: '#ffffff',
                  border: `1px solid ${LINE}`,
                  color: INK,
                  display: 'flex',
                  flexShrink: 0,
                  fontSize: initials.length > 1 ? 28 : 34,
                  fontWeight: 850,
                  height: 88,
                  justifyContent: 'center',
                  width: 88,
                }}
              >
                {iconSrc ? (
                  // biome-ignore lint/performance/noImgElement: ImageResponse renders public SVG logos with plain img tags.
                  <img
                    alt=""
                    height={52}
                    src={iconSrc}
                    style={{ objectFit: 'contain' }}
                    width={52}
                  />
                ) : (
                  initials
                )}
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 7,
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    color: BLUE,
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  {provider}
                </div>
                <div
                  style={{
                    color: MUTED,
                    fontSize: 21,
                  }}
                >
                  {id}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                fontFamily: 'Georgia, serif',
                fontSize: titleSize(name),
                fontWeight: 700,
                lineHeight: 1.04,
                marginTop: 30,
                maxWidth: 710,
              }}
            >
              {name}
            </div>

            <div
              style={{
                display: 'flex',
                gap: 1,
                marginTop: 'auto',
                width: '100%',
              }}
            >
              <MetricCard
                label="Context"
                value={formatContextLength(model?.specs.context_length)}
              />
              <MetricCard
                label="Input"
                value={`${formatModelCurrency(
                  pricePerMillion(model?.pricing.prompt),
                )}/M`}
              />
              <MetricCard
                label="Output"
                value={`${formatModelCurrency(
                  pricePerMillion(model?.pricing.completion),
                )}/M`}
              />
            </div>
          </div>

          <div
            style={{
              background: '#f7f8f3',
              display: 'flex',
              flexDirection: 'column',
              flexShrink: 0,
              gap: 1,
              width: 332,
            }}
          >
            <div
              style={{
                background: '#ffffff',
                display: 'flex',
                flex: 1,
                flexDirection: 'column',
                padding: 30,
              }}
            >
              <div
                style={{
                  alignItems: 'center',
                  display: 'flex',
                  gap: 14,
                }}
              >
                <div
                  style={{
                    alignItems: 'center',
                    background: '#f7f8f3',
                    border: `1px solid ${LINE}`,
                    display: 'flex',
                    height: 54,
                    justifyContent: 'center',
                    width: 54,
                  }}
                >
                  {phalaLogo ? (
                    // biome-ignore lint/performance/noImgElement: ImageResponse renders public SVG logos with plain img tags.
                    <img
                      alt=""
                      height={32}
                      src={phalaLogo}
                      style={{ objectFit: 'contain' }}
                      width={32}
                    />
                  ) : (
                    'P'
                  )}
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      fontSize: 20,
                      fontWeight: 800,
                    }}
                  >
                    Phala runtime
                  </div>
                  <div
                    style={{
                      color: MUTED,
                      display: 'flex',
                      fontSize: 14,
                    }}
                  >
                    verified execution
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: PHALA_LIME,
                  display: 'flex',
                  height: 6,
                  marginTop: 30,
                  width: 72,
                }}
              />

              <div
                style={{
                  color: INK,
                  display: 'flex',
                  fontFamily: 'Georgia, serif',
                  fontSize: 31,
                  fontWeight: 700,
                  lineHeight: 1.05,
                  marginTop: 20,
                }}
              >
                Verification
              </div>

              <div
                style={{
                  color: MUTED,
                  display: 'flex',
                  fontSize: 15,
                  marginTop: 8,
                }}
              >
                hardware-backed runtime
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 13,
                  marginTop: 'auto',
                }}
              >
                <VerificationBadge label="TDX" logo={intelLogo} tone="intel" />
                {isGpuTee && (
                  <VerificationBadge
                    label="CC"
                    logo={nvidiaLogo}
                    tone="nvidia"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            alignItems: 'center',
            borderTop: `1px solid ${LINE}`,
            display: 'flex',
            justifyContent: 'space-between',
            padding: '18px 46px',
            position: 'relative',
          }}
        >
          <div
            style={{
              color: MUTED,
              display: 'flex',
              fontFamily: 'monospace',
              fontSize: 16,
            }}
          >
            model catalog
          </div>
          <div
            style={{
              color: MUTED,
              display: 'flex',
              fontFamily: 'monospace',
              fontSize: 16,
            }}
          >
            phala.com{model ? `/models/${id}` : ''}
          </div>
        </div>
      </div>
    </div>,
    {
      ...size,
      headers: {
        'Cache-Control': cacheControl,
        'CDN-Cache-Control': cacheControl,
        'Vercel-CDN-Cache-Control': cacheControl,
      },
    },
  )
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        background: '#ffffff',
        display: 'flex',
        flex: 1,
        flexDirection: 'column',
        gap: 7,
        padding: '18px 20px',
      }}
    >
      <div
        style={{
          color: MUTED,
          display: 'flex',
          fontSize: 15,
        }}
      >
        {label.toLowerCase()}
      </div>
      <div
        style={{
          color: INK,
          display: 'flex',
          fontSize: 30,
          fontWeight: 800,
        }}
      >
        {value}
      </div>
    </div>
  )
}

function VerificationBadge({
  label,
  logo,
  tone,
}: {
  label: string
  logo: string | undefined
  tone: 'intel' | 'nvidia'
}) {
  const isIntel = tone === 'intel'
  const color = isIntel ? INTEL_BLUE : NVIDIA_GREEN
  const background = isIntel ? '#eff6ff' : '#f0fdf4'
  const border = isIntel ? '#bfdbfe' : '#bbf7d0'

  return (
    <div
      style={{
        alignItems: 'center',
        background,
        border: `1px solid ${border}`,
        display: 'flex',
        gap: 16,
        minHeight: 68,
        padding: '10px 17px',
      }}
    >
      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          height: 46,
          justifyContent: 'center',
          width: 104,
        }}
      >
        {logo ? (
          // biome-ignore lint/performance/noImgElement: ImageResponse renders public logo assets with plain img tags.
          <img
            alt=""
            height={46}
            src={logo}
            style={{ objectFit: 'contain' }}
            width={104}
          />
        ) : (
          <div
            style={{ color, display: 'flex', fontSize: 18, fontWeight: 800 }}
          >
            {tone}
          </div>
        )}
      </div>
      <div
        style={{
          color,
          display: 'flex',
          fontSize: 20,
          fontWeight: 800,
        }}
      >
        {label}
      </div>
    </div>
  )
}
