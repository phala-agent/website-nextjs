import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'

import {
  fetchModelDetail,
  formatContextLength,
  formatModelCurrency,
  isGpuTeeModel,
} from '@/lib/ai-models'

export const runtime = 'nodejs'
export const revalidate = 7200

function pricePerMillion(price?: string) {
  const parsed = Number.parseFloat(price || '0')
  return Number.isFinite(parsed) ? parsed * 1_000_000 : 0
}

export async function GET(request: NextRequest) {
  const modelId = request.nextUrl.searchParams.get('id')
  const model = modelId ? await fetchModelDetail(modelId) : null
  const size = { width: 1200, height: 630 }

  return new ImageResponse(
    <div
      style={{
        alignItems: 'stretch',
        background: '#f7f8f3',
        color: '#101411',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Inter, Arial, sans-serif',
        height: '100%',
        justifyContent: 'space-between',
        padding: 58,
        width: '100%',
      }}
    >
      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              alignItems: 'center',
              background: '#c5ff2e',
              display: 'flex',
              fontSize: 42,
              fontWeight: 800,
              height: 68,
              justifyContent: 'center',
              width: 68,
            }}
          >
            P
          </div>
          <div style={{ fontSize: 30, fontWeight: 700 }}>PHALA</div>
        </div>
        <div
          style={{
            color: '#6b706c',
            fontFamily: 'monospace',
            fontSize: 24,
            letterSpacing: 4,
            textTransform: 'uppercase',
          }}
        >
          confidential model
        </div>
      </div>

      <div style={{ display: 'flex', gap: 44 }}>
        <div style={{ display: 'flex', flex: 1, flexDirection: 'column' }}>
          <div
            style={{
              color: '#6b80cc',
              fontFamily: 'monospace',
              fontSize: 25,
              letterSpacing: 5,
              marginBottom: 20,
              textTransform: 'uppercase',
            }}
          >
            {model?.id || 'model not found'}
          </div>
          <div
            style={{
              display: 'block',
              fontFamily: 'Georgia, serif',
              fontSize: model?.name && model.name.length > 42 ? 72 : 88,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 0.94,
              maxWidth: 760,
            }}
          >
            {model?.name || 'Model not found'}
          </div>
        </div>

        <div
          style={{
            background: '#101411',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            minWidth: 310,
            padding: 28,
          }}
        >
          <div
            style={{ color: '#c5ff2e', fontFamily: 'monospace', fontSize: 22 }}
          >
            {model && isGpuTeeModel(model.providers) ? 'GPU TEE' : 'INTEL TDX'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
            <Metric
              label="context"
              value={formatContextLength(model?.specs.context_length)}
            />
            <Metric
              label="input"
              value={`${formatModelCurrency(
                pricePerMillion(model?.pricing.prompt),
              )}/M`}
            />
            <Metric
              label="output"
              value={`${formatModelCurrency(
                pricePerMillion(model?.pricing.completion),
              )}/M`}
            />
          </div>
        </div>
      </div>

      <div
        style={{
          borderTop: '2px solid #dfe3da',
          color: '#4f5550',
          display: 'flex',
          fontSize: 24,
          justifyContent: 'space-between',
          paddingTop: 28,
        }}
      >
        <span>OpenAI-compatible API</span>
        <span>Private execution · verifiable results</span>
      </div>
    </div>,
    size,
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        border: '1px solid rgba(255,255,255,.18)',
        display: 'flex',
        flexDirection: 'column',
        padding: '14px 16px',
      }}
    >
      <span
        style={{
          color: 'rgba(255,255,255,.56)',
          fontFamily: 'monospace',
          fontSize: 18,
          letterSpacing: 3,
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
      <span style={{ fontSize: 34, fontWeight: 700, marginTop: 4 }}>
        {value}
      </span>
    </div>
  )
}
