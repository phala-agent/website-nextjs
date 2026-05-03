'use client'

// Shared building blocks for the dstack / Phala confidential AI flow cards.
// One ConfidentialAICard wrapper, eight node renderers, one animated edge,
// step-by-step controls. Each card file contributes only data.

import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  ReactFlowProvider,
  useReactFlow,
  Handle,
  Position,
  type NodeProps,
  type Node,
  type Edge,
  getSmoothStepPath,
  BaseEdge,
  type EdgeProps,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

// ===== Types =====
export interface DemoNode {
  id: string
  type: string
  x: number
  y: number
  data: any
}
export interface DemoEdge {
  id: string
  source: string
  target: string
  color: string
  sourceHandle?: string
}
export interface DemoStep {
  id: string
  title: string
  titleUnprotected?: string
  description: string
  descriptionUnprotected?: string
  withConfidentialAI: string
  withoutConfidentialAI: string
  activeEdges: string[]
  activeEdgesUnprotected: string[]
}
export interface DemoData {
  id: string
  label: string
  title: string
  subtitle: string
  accentColor: 'cyan' | 'violet' | 'sky' | 'orange'
  steps: DemoStep[]
  graph: {
    protected: { nodes: DemoNode[]; edges: DemoEdge[] }
    unprotected: { nodes: DemoNode[]; edges: DemoEdge[] }
  }
}

type FlowNodeProps = NodeProps<Node<Record<string, any>>>

export const ACCENT: Record<
  string,
  { ring: string; soft: string; text: string }
> = {
  cyan: { ring: '#22d3ee', soft: 'rgba(34,211,238,0.12)', text: '#67e8f9' },
  violet: { ring: '#a78bfa', soft: 'rgba(167,139,250,0.12)', text: '#c4b5fd' },
  sky: { ring: '#38bdf8', soft: 'rgba(56,189,248,0.12)', text: '#7dd3fc' },
  orange: { ring: '#fb923c', soft: 'rgba(251,146,60,0.12)', text: '#fdba74' },
}

// ===== Telemetry bar =====
function TelemetryBar({ label, value }: { label: string; value: number }) {
  const pct = Math.round(value)
  const color = pct > 85 ? '#f87171' : pct > 60 ? '#58a6ff' : '#34d399'
  return (
    <div className="flex items-center gap-2">
      <span className="w-7 text-[10px] font-mono text-[#777]">{label}</span>
      <div className="flex-1 h-1 rounded-full bg-[#222] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className="w-7 text-right text-[10px] font-mono text-[#777]">
        {pct}%
      </span>
    </div>
  )
}

// ===== CVM shell (dashed border + tag) =====
function CVMShell({
  isProtected,
  children,
}: {
  isProtected: boolean
  children: React.ReactNode
}) {
  if (!isProtected) return <>{children}</>
  return (
    <div className="relative">
      <div className="absolute -inset-2 rounded-2xl border border-dashed border-emerald-500/30 pointer-events-none" />
      <div className="absolute -top-2.5 left-2 px-1.5 bg-[#0a0a0a] flex items-center gap-1 text-[9px] font-mono uppercase tracking-wider text-emerald-400/80">
        <svg
          width="9"
          height="9"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path
            d="M12 11v3M6 8V6a6 6 0 0112 0v2M5 11h14v9H5z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        TDX CVM
      </div>
      {children}
    </div>
  )
}

// ===== Custom nodes =====
function ClientNode({ data }: FlowNodeProps) {
  return (
    <div
      className={`bg-[#1a1a1a] border rounded-xl p-3 w-[170px] text-[#d4d4d4] ${data.verifier ? 'border-emerald-500/30' : 'border-[#262626]'}`}
    >
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-[#777] !w-1.5 !h-1.5 !border-0"
      />
      <Handle
        id="receipt-in"
        type="target"
        position={Position.Right}
        className="!bg-amber-400 !w-1.5 !h-1.5 !border-0 !top-[70%]"
      />
      {data.showKmsHandle && (
        <Handle
          id="kms"
          type="source"
          position={Position.Top}
          className="!bg-emerald-400 !w-1.5 !h-1.5 !border-0"
        />
      )}
      <div className="flex items-center gap-2 mb-1.5">
        <svg
          className="w-3.5 h-3.5 text-[#777]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
        <span className="text-sm font-medium">{data.label ?? 'Client'}</span>
      </div>
      <div className="text-[11px] text-[#777] mb-1.5">
        <span className="text-[#d4d4d4] font-mono">{data.activeRequests}</span>{' '}
        requests
      </div>
      {data.verifier && (
        <div className="flex flex-wrap gap-1 mt-1">
          {['dcap-qvl', 'on-chain', 'verify'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 rounded bg-emerald-950/30 text-emerald-400/70 font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

function KMSNode({ data }: FlowNodeProps) {
  return (
    <CVMShell isProtected={true}>
      <div className="bg-[#1a1a1a] border border-emerald-500/40 rounded-xl p-3 w-[200px]">
        <Handle
          type="target"
          position={Position.Bottom}
          className="!bg-emerald-400 !w-1.5 !h-1.5 !border-0"
        />
        <Handle
          id="keys-out"
          type="source"
          position={Position.Bottom}
          className="!bg-emerald-400 !w-1.5 !h-1.5 !border-0 !left-[75%]"
        />
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-emerald-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
              />
            </svg>
            <span className="text-sm font-medium text-[#d4d4d4]">
              {data.label || 'dstack-kms'}
            </span>
          </div>
          <span className="text-[9px] font-mono uppercase tracking-wider text-emerald-400">
            Root of Trust
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[11px]">
            <span className="text-[#777]">TDX quotes verified</span>
            <span className="text-emerald-400 font-mono">
              {data.attestedCount}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-[#777]">App keys derived</span>
            <span className="text-emerald-400 font-mono">
              {data.keysDistributed}
            </span>
          </div>
        </div>
        <div className="flex gap-1 mt-2">
          {['dcap-qvl', 'On-chain', 'RA-TLS'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 rounded bg-emerald-950/30 text-emerald-400/70 font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </CVMShell>
  )
}

function GatewayNode({ data }: FlowNodeProps) {
  return (
    <CVMShell isProtected={true}>
      <div className="bg-[#1a1a1a] border border-sky-500/40 rounded-xl p-3 w-[190px]">
        <Handle
          type="target"
          position={Position.Left}
          className="!bg-sky-400 !w-1.5 !h-1.5 !border-0"
        />
        <Handle
          type="source"
          position={Position.Right}
          className="!bg-sky-400 !w-1.5 !h-1.5 !border-0"
        />
        <Handle
          id="telemetry"
          type="source"
          position={Position.Top}
          className="!bg-emerald-400 !w-1.5 !h-1.5 !border-0"
        />
        <div className="flex items-center gap-1.5 mb-2">
          <svg
            className="w-3.5 h-3.5 text-sky-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
          <span className="text-sm font-medium text-[#d4d4d4]">
            dstack-gateway
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[11px]">
            <span className="text-[#777]">TDX quote</span>
            <span className="text-sky-400 font-mono">
              {data.attestationVerified ? 'Verified' : 'Pending'}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-[#777]">RA-TLS</span>
            <span className="text-sky-400 font-mono">
              {data.raTlsBound ? 'Bound' : '—'}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-[#777]">TLS term.</span>
            <span className="text-[#58a6ff] font-mono">Inside CVM</span>
          </div>
        </div>
        <div className="flex gap-1 mt-2">
          {['ACME', 'RA-TLS', 'mTLS'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 rounded bg-sky-950/30 text-sky-400/70 font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </CVMShell>
  )
}

function CVMNode({ data }: FlowNodeProps) {
  const protectedNode = data.attestationVerified
  return (
    <CVMShell isProtected={protectedNode}>
      <div
        className={`bg-[#1a1a1a] border rounded-xl p-3 w-[210px] ${protectedNode ? 'border-[#262626]' : 'border-red-500/30 bg-red-950/20'}`}
        style={
          protectedNode
            ? {}
            : {
                boxShadow:
                  '0 0 12px rgba(239,68,68,0.15), inset 0 0 12px rgba(239,68,68,0.05)',
              }
        }
      >
        <Handle
          type="target"
          position={Position.Left}
          className="!bg-[#58a6ff] !w-1.5 !h-1.5 !border-0"
        />
        <Handle
          id="telemetry"
          type="source"
          position={Position.Right}
          className="!bg-amber-400 !w-1.5 !h-1.5 !border-0"
        />
        {protectedNode && (
          <Handle
            id="kms"
            type="source"
            position={Position.Top}
            className="!bg-emerald-400 !w-1.5 !h-1.5 !border-0"
          />
        )}
        <Handle
          id="receipt-out"
          type="source"
          position={Position.Bottom}
          className="!bg-amber-400 !w-1.5 !h-1.5 !border-0"
        />
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1.5">
            <div
              className={`w-1.5 h-1.5 rounded-full ${data.status === 'processing' ? 'bg-emerald-400 animate-pulse' : 'bg-emerald-400'}`}
            />
            <span className="text-sm font-medium text-[#d4d4d4]">
              {data.label || `App CVM ${data.id?.replace('cvm-', '')}`}
            </span>
          </div>
          <span className="text-[10px] font-mono uppercase text-emerald-400">
            {data.status}
          </span>
        </div>
        <div className="text-[11px] text-[#777] font-mono mb-2">
          {data.modelLoaded}
        </div>
        <div className="space-y-0.5 mb-2">
          <TelemetryBar label="CPU" value={data.telemetry?.cpu ?? 0} />
          <TelemetryBar label="GPU" value={data.telemetry?.gpu ?? 0} />
          <TelemetryBar label="MEM" value={data.telemetry?.mem ?? 0} />
        </div>
        <div className="flex justify-between text-[10px] text-[#777]">
          <span className="font-mono">{data.computeBadge ?? 'TDX + H100'}</span>
          <span className={protectedNode ? '' : 'text-red-400 font-medium'}>
            {protectedNode ? 'Attested' : 'Unattested'}
          </span>
        </div>
      </div>
    </CVMShell>
  )
}

function ModelRegistryNode({ data }: FlowNodeProps) {
  return (
    <div
      className={`border rounded-xl p-3 w-[180px] ${data.encrypted ? 'bg-[#1a1a1a] border-violet-500/40' : 'bg-red-950/20 border-red-500/30'}`}
    >
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-violet-400 !w-1.5 !h-1.5 !border-0"
      />
      <div className="flex items-center gap-1.5 mb-2">
        <svg
          className="w-3.5 h-3.5 text-violet-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
          />
        </svg>
        <span className="text-sm font-medium text-[#d4d4d4]">
          Model Registry
        </span>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-[11px]">
          <span className="text-[#777]">Model</span>
          <span className="text-[#d4d4d4] font-mono text-[10px]">
            {data.modelName}
          </span>
        </div>
        <div className="flex justify-between text-[11px]">
          <span className="text-[#777]">Weights</span>
          <span
            className={`font-mono text-[10px] ${data.encrypted ? 'text-violet-400' : 'text-red-400 font-medium'}`}
          >
            {data.encrypted ? 'Sealed (KMS-DEK)' : 'Plaintext'}
          </span>
        </div>
      </div>
      {data.encrypted ? (
        <div className="flex gap-1 mt-2">
          {['AES-256', 'KMS-wrapped', 'Versioned'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 rounded bg-violet-950/30 text-violet-400/70 font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      ) : (
        <div className="text-[10px] text-red-400 mt-2">Stored unencrypted</div>
      )}
    </div>
  )
}

function DataSourceNode({ data }: FlowNodeProps) {
  return (
    <div className="bg-[#1a1a1a] border border-sky-500/40 rounded-xl p-3 w-[180px]">
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-sky-400 !w-1.5 !h-1.5 !border-0"
      />
      <div className="flex items-center gap-1.5 mb-2">
        <svg
          className="w-3.5 h-3.5 text-sky-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
          />
        </svg>
        <span className="text-sm font-medium text-[#d4d4d4]">
          {data.label || 'Data Source'}
        </span>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-[11px]">
          <span className="text-[#777]">Type</span>
          <span className="text-[#d4d4d4] font-mono text-[10px]">
            {data.dataType}
          </span>
        </div>
        <div className="flex justify-between text-[11px]">
          <span className="text-[#777]">Records</span>
          <span className="text-[#d4d4d4] font-mono text-[10px]">
            {data.recordCount}
          </span>
        </div>
      </div>
      <div className="flex flex-wrap gap-1 mt-2">
        {(data.tags ?? ['Sealed', 'Audited', 'GDPR']).map((t: string) => (
          <span
            key={t}
            className="text-[9px] px-1 py-0.5 rounded bg-sky-950/30 text-sky-400/70 font-mono"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

function AgentNode({ data }: FlowNodeProps) {
  return (
    <CVMShell isProtected={true}>
      <div className="bg-[#1a1a1a] border border-orange-500/40 rounded-xl p-3 w-[180px]">
        <Handle
          type="target"
          position={Position.Left}
          className="!bg-orange-400 !w-1.5 !h-1.5 !border-0"
        />
        <Handle
          type="source"
          position={Position.Right}
          className="!bg-orange-400 !w-1.5 !h-1.5 !border-0"
        />
        <Handle
          id="telemetry"
          type="source"
          position={Position.Top}
          className="!bg-emerald-400 !w-1.5 !h-1.5 !border-0"
        />
        <div className="flex items-center gap-1.5 mb-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <svg
            className="w-3.5 h-3.5 text-orange-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <span className="text-sm font-medium text-[#d4d4d4]">
            {data.agentName}
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[11px]">
            <span className="text-[#777]">Status</span>
            <span className="text-emerald-400 font-mono text-[10px] uppercase">
              {data.status}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-[#777]">Credentials</span>
            <span className="text-orange-400 font-mono text-[10px]">
              {data.credentials} sealed
            </span>
          </div>
        </div>
        <div className="flex gap-1 mt-2">
          {['CVM', 'RA-TLS', 'Scoped'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 rounded bg-orange-950/30 text-orange-400/70 font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </CVMShell>
  )
}

function PolicyContractNode({ data }: FlowNodeProps) {
  const multiSig = data.mode === 'multiSig'
  const owners: { name: string; approved: boolean }[] = data.owners ?? []
  return (
    <div className="bg-[#1a1a1a] border border-amber-500/40 rounded-xl p-3 w-[210px]">
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-amber-400 !w-1.5 !h-1.5 !border-0"
      />
      <Handle
        id="auth-out"
        type="source"
        position={Position.Top}
        className="!bg-amber-400 !w-1.5 !h-1.5 !border-0 !left-[75%]"
      />
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <svg
            className="w-3.5 h-3.5 text-amber-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12l2 2 4-4M5 12a7 7 0 1014 0 7 7 0 00-14 0z"
            />
          </svg>
          <span className="text-sm font-medium text-[#d4d4d4]">
            {multiSig ? 'DstackApp.sol' : 'On-chain Policy'}
          </span>
        </div>
        <span className="text-[9px] font-mono uppercase tracking-wider text-amber-400">
          {multiSig ? 'Multi-sig' : 'Ethereum'}
        </span>
      </div>
      {multiSig ? (
        <div className="space-y-1">
          <div className="text-[10px] text-[#888] font-mono mb-1">
            Owner = multi-sig · {owners.filter((o) => o.approved).length}/
            {owners.length} approved
          </div>
          {owners.map((o) => (
            <div
              key={o.name}
              className="flex items-center justify-between text-[11px]"
            >
              <span className="text-[#777] font-mono">{o.name}</span>
              <span
                className={`font-mono text-[10px] ${o.approved ? 'text-emerald-400' : 'text-[#555]'}`}
              >
                {o.approved ? '✓ approved' : '— pending'}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-1">
          <div className="flex justify-between text-[11px]">
            <span className="text-[#777]">DstackKms.sol</span>
            <span className="text-amber-400 font-mono">
              {data.osImages ?? 1}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-[#777]">DstackApp.sol</span>
            <span className="text-amber-400 font-mono">{data.apps ?? 1}</span>
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-1 mt-2">
        {(multiSig
          ? ['compose-hash', 'addAllowedHash', 'k-of-n']
          : ['osImageHash', 'compose-hash', 'app-id']
        ).map((t) => (
          <span
            key={t}
            className="text-[9px] px-1 py-0.5 rounded bg-amber-950/30 text-amber-400/70 font-mono"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

function SignedArtifactNode({ data }: FlowNodeProps) {
  return (
    <div className="bg-[#1a1a1a] border border-amber-500/40 rounded-xl p-3 w-[200px]">
      <Handle
        type="target"
        position={Position.Left}
        className="!bg-amber-400 !w-1.5 !h-1.5 !border-0"
      />
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <svg
            className="w-3.5 h-3.5 text-amber-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <span className="text-sm font-medium text-[#d4d4d4]">
            {data.label || 'Signed Artifact'}
          </span>
        </div>
        <span className="text-[9px] font-mono uppercase tracking-wider text-amber-400">
          Signed
        </span>
      </div>
      <div className="space-y-1">
        {(data.fields ?? []).map((f: { k: string; v: string }) => (
          <div key={f.k} className="flex justify-between text-[11px]">
            <span className="text-[#777]">{f.k}</span>
            <span className="text-[#d4d4d4] font-mono text-[10px]">{f.v}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1 mt-2">
        {(data.tags ?? ['Sign RPC', 'app-key', 'TDX root']).map((t: string) => (
          <span
            key={t}
            className="text-[9px] px-1 py-0.5 rounded bg-amber-950/30 text-amber-400/70 font-mono"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

const nodeTypes = {
  client: ClientNode,
  kms: KMSNode,
  gateway: GatewayNode,
  cvm: CVMNode,
  modelRegistry: ModelRegistryNode,
  dataSource: DataSourceNode,
  agent: AgentNode,
  policyContract: PolicyContractNode,
  signedArtifact: SignedArtifactNode,
}

// ===== Animated edge =====
const PARTICLE_OFFSETS = [0, 0.3, 0.15, 0.45, 0.1, 0.35, 0.25, 0.5]

function AnimatedEdge(props: EdgeProps) {
  const {
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    data,
  } = props
  const [path] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 16,
  })
  const particleCount = data?.active ? 3 : 0
  const color = (data?.color as string) ?? '#22d3ee'
  const particles = useMemo(
    () =>
      Array.from({ length: particleCount }, (_, i) => ({
        dur: 1.4 + (PARTICLE_OFFSETS[i % PARTICLE_OFFSETS.length] ?? 0) * 0.6,
        begin: (i / Math.max(particleCount, 1)) * 1.4,
      })),
    [particleCount],
  )
  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        style={{
          stroke: data?.active ? color : '#2a2a2a',
          strokeWidth: 1.5,
          opacity: data?.active ? 0.9 : 0.4,
        }}
      />
      {particles.length > 0 && (
        <g>
          {particles.map((p, i) => (
            <circle
              key={`${id}-p-${i}`}
              r={3}
              fill={color}
              opacity={0.85}
              cx={-9999}
              cy={-9999}
            >
              <animateMotion
                dur={`${p.dur}s`}
                repeatCount="indefinite"
                path={path}
                begin={`${-p.begin}s`}
              />
            </circle>
          ))}
        </g>
      )}
    </>
  )
}

const edgeTypes = { animated: AnimatedEdge }

function FlowInner({
  nodes,
  edges,
  currentStep,
}: {
  nodes: Node[]
  edges: Edge[]
  currentStep: number
}) {
  const { fitView } = useReactFlow()
  useEffect(() => {
    const t = setTimeout(() => fitView({ padding: 0.25, duration: 400 }), 80)
    return () => clearTimeout(t)
  }, [currentStep, fitView, nodes.length, edges.length])
  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      fitView
      fitViewOptions={{ padding: 0.25 }}
      panOnDrag
      zoomOnScroll
      minZoom={0.4}
      maxZoom={1.5}
      nodesDraggable={false}
      nodesConnectable={false}
      elementsSelectable={false}
      proOptions={{ hideAttribution: true }}
    >
      <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="#2a2a2a" />
    </ReactFlow>
  )
}

// ===== Public Card component =====
export function ConfidentialAICard({
  demo,
  height = 640,
}: {
  demo: DemoData
  height?: number
}) {
  const [isProtected, setIsProtected] = useState(true)
  const [currentStep, setCurrentStep] = useState(0)
  const accent = ACCENT[demo.accentColor] ?? ACCENT.cyan
  const step = demo.steps[currentStep]

  const activeEdgeIds = useMemo(() => {
    const set = new Set<string>()
    for (let i = 0; i <= currentStep; i++) {
      const list = isProtected
        ? demo.steps[i].activeEdges
        : demo.steps[i].activeEdgesUnprotected
      list.forEach((e) => set.add(e))
    }
    return set
  }, [demo.steps, currentStep, isProtected])

  const graph = isProtected ? demo.graph.protected : demo.graph.unprotected

  const { nodes, edges } = useMemo(() => {
    const activeNodeIds = new Set<string>()
    graph.edges.forEach((e) => {
      if (activeEdgeIds.has(e.id)) {
        activeNodeIds.add(e.source)
        activeNodeIds.add(e.target)
      }
    })
    const ns: Node[] = graph.nodes.map((n) => ({
      id: n.id,
      type: n.type,
      position: { x: n.x, y: n.y },
      data: n.data,
      style: activeNodeIds.has(n.id)
        ? { opacity: 1, transition: 'opacity 0.4s ease, filter 0.4s ease' }
        : {
            opacity: 0.18,
            filter: 'grayscale(1)',
            transition: 'opacity 0.4s ease, filter 0.4s ease',
          },
    }))
    const es: Edge[] = graph.edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      sourceHandle: e.sourceHandle,
      type: 'animated',
      data: { color: e.color, active: activeEdgeIds.has(e.id) },
    }))
    return { nodes: ns, edges: es }
  }, [graph, activeEdgeIds])

  const next = useCallback(
    () => setCurrentStep((s) => Math.min(s + 1, demo.steps.length - 1)),
    [demo.steps.length],
  )
  const prev = useCallback(
    () => setCurrentStep((s) => Math.max(s - 1, 0)),
    [],
  )
  const reset = useCallback(() => setCurrentStep(0), [])

  return (
    <div
      className="bg-[#0d0d0d] border border-[#1f1f1f] rounded-2xl overflow-hidden flex flex-col"
      style={{ height }}
    >
      <div className="px-5 py-4 border-b border-[#1f1f1f] flex items-center justify-between gap-4 bg-[#0a0a0a]">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: accent.ring }}
            />
            <h2 className="text-[15px] font-medium text-[#e8e8e8] truncate">
              {demo.title}
            </h2>
          </div>
          <p className="text-[12px] text-[#777] truncate">{demo.subtitle}</p>
        </div>
        <button
          onClick={() => setIsProtected((p) => !p)}
          className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl border transition-colors"
          style={{
            borderColor: isProtected
              ? accent.ring + '40'
              : 'rgba(239,68,68,0.3)',
            background: isProtected ? accent.soft : 'rgba(239,68,68,0.08)',
          }}
        >
          <svg
            className="w-3.5 h-3.5"
            style={{ color: isProtected ? accent.text : '#f87171' }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
          <div className="text-left">
            <div
              className="text-[12px] font-semibold"
              style={{ color: isProtected ? accent.text : '#fca5a5' }}
            >
              dstack TEE
            </div>
            <div className="text-[10px] text-[#777]">
              {isProtected ? 'Protection active' : 'Disabled'}
            </div>
          </div>
          <div
            className="ml-1 w-8 h-4 rounded-full relative transition-colors"
            style={{ background: isProtected ? accent.ring : '#3a3a3a' }}
          >
            <div
              className="absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all"
              style={{ left: isProtected ? 'calc(100% - 14px)' : '2px' }}
            />
          </div>
        </button>
      </div>

      <div className="flex-1 relative bg-[#0a0a0a]">
        <ReactFlowProvider>
          <FlowInner nodes={nodes} edges={edges} currentStep={currentStep} />
        </ReactFlowProvider>
      </div>

      <div className="border-t border-[#1f1f1f] px-5 py-4 bg-[#0a0a0a]">
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 mt-0.5"
            style={{ borderColor: accent.ring + '30', background: accent.soft }}
          >
            <span
              className="text-[12px] font-bold"
              style={{ color: accent.text }}
            >
              {currentStep + 1}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-[14px] font-medium text-[#e8e8e8]">
              {!isProtected && step.titleUnprotected
                ? step.titleUnprotected
                : step.title}
            </h3>
            <p className="text-[12px] text-[#999] mt-0.5 leading-relaxed">
              {!isProtected && step.descriptionUnprotected
                ? step.descriptionUnprotected
                : step.description}
            </p>
            <div
              className="mt-2 px-2.5 py-1.5 rounded-md border text-[11px] leading-relaxed"
              style={{
                background: isProtected
                  ? accent.soft
                  : 'rgba(239,68,68,0.08)',
                borderColor: isProtected
                  ? accent.ring + '30'
                  : 'rgba(239,68,68,0.25)',
                color: isProtected ? accent.text : '#fca5a5',
              }}
            >
              <span className="font-semibold">
                {isProtected
                  ? 'With dstack: '
                  : '⚠ Without dstack: '}
              </span>
              <span
                className={isProtected ? 'text-[#bbb]' : 'text-[#fca5a5]'}
              >
                {isProtected
                  ? step.withConfidentialAI
                  : step.withoutConfidentialAI}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={reset}
            disabled={currentStep === 0}
            className="px-2.5 py-1 rounded-md border border-[#262626] text-[11px] text-[#888] hover:bg-white/5 transition disabled:opacity-30"
          >
            Reset
          </button>
          <div className="flex-1 flex items-center justify-center gap-1.5">
            {demo.steps.map((s, i) => (
              <div key={s.id} className="flex items-center gap-1.5">
                <button
                  onClick={() => setCurrentStep(i)}
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-medium transition-all hover:scale-110"
                  style={
                    i < currentStep
                      ? { background: accent.ring, color: '#0a0a0a' }
                      : i === currentStep
                        ? {
                            background: accent.soft,
                            color: accent.text,
                            boxShadow: `0 0 0 1px ${accent.ring}80`,
                          }
                        : { background: '#1a1a1a', color: '#666' }
                  }
                >
                  {i < currentStep ? '✓' : i + 1}
                </button>
                {i < demo.steps.length - 1 && (
                  <div
                    className="w-6 h-px"
                    style={{
                      background: i < currentStep ? accent.ring : '#222',
                    }}
                  />
                )}
              </div>
            ))}
          </div>
          <button
            onClick={prev}
            disabled={currentStep === 0}
            className="px-3 py-1 rounded-md border border-[#262626] text-[11px] text-[#ddd] hover:bg-white/5 transition disabled:opacity-30"
          >
            Prev
          </button>
          <button
            onClick={next}
            disabled={currentStep === demo.steps.length - 1}
            className="px-3 py-1 rounded-md text-[11px] font-semibold transition disabled:opacity-30"
            style={{ background: accent.ring, color: '#0a0a0a' }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
