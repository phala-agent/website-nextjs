'use client'

// Shared building blocks for the dstack / Phala confidential AI flow cards.
// One ConfidentialAICard wrapper, eight node renderers, one animated edge,
// step-by-step controls. Each card file contributes only data.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  ReactFlowProvider,
  useReactFlow,
  useNodesInitialized,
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
  targetHandle?: string
  dashed?: boolean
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
  accentColor: 'cyan' | 'violet' | 'sky' | 'orange' | 'phalaBlue'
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
  cyan: { ring: '#06b6d4', soft: 'rgb(6 182 212 / 0.10)', text: '#0891b2' },
  violet: { ring: '#8b5cf6', soft: 'rgb(139 92 246 / 0.10)', text: '#7c3aed' },
  sky: { ring: '#0ea5e9', soft: 'rgb(14 165 233 / 0.10)', text: '#0284c7' },
  orange: { ring: '#f97316', soft: 'rgb(249 115 22 / 0.10)', text: '#ea580c' },
  // Matches landing page GPU/performance section (phala-blue scale)
  phalaBlue: {
    ring: '#8b9fe0',
    soft: 'rgb(139 159 224 / 0.18)',
    text: '#6b80cc',
  },
}

// ===== Telemetry bar =====
function TelemetryBar({ label, value }: { label: string; value: number }) {
  const pct = Math.round(value)
  const color = pct > 85 ? '#dc2626' : pct > 60 ? '#0284c7' : '#059669'
  return (
    <div className="flex items-center gap-2">
      <span className="w-7 text-[10px] font-mono text-muted-foreground">
        {label}
      </span>
      <div className="flex-1 h-1 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className="w-7 text-right text-[10px] font-mono text-muted-foreground">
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
      <div className="absolute -inset-2 rounded-[2px] border border-dashed border-emerald-500/30 pointer-events-none" />
      <div className="absolute -top-2.5 left-2 px-1.5 bg-background flex items-center gap-1 text-[9px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400/80">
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
      className={`bg-card border rounded-[2px] p-3 w-[170px] text-foreground ${data.verifier ? 'border-emerald-500/30' : 'border-border'}`}
    >
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-muted-foreground !w-1.5 !h-1.5 !border-0"
      />
      <Handle
        id="receipt-in"
        type="target"
        position={Position.Right}
        className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[70%]"
      />
      {data.showKmsHandle && (
        <Handle
          id="kms"
          type="source"
          position={Position.Top}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
      )}
      <Handle
        id="verify-out"
        type="source"
        position={Position.Bottom}
        className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
      />
      <div className="flex items-center gap-2 mb-1.5">
        <svg
          className="w-3.5 h-3.5 text-muted-foreground"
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
      <div className="text-[11px] text-muted-foreground mb-1.5">
        <span className="text-foreground font-mono">{data.activeRequests}</span>{' '}
        requests
      </div>
      {data.verifier && (
        <div className="flex flex-wrap gap-1 mt-1">
          {['dcap-qvl', 'on-chain', 'verify'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-mono"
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
      <div className="bg-card border border-emerald-500/40 rounded-[2px] p-3 w-[200px]">
        <Handle
          type="target"
          position={Position.Bottom}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
        <Handle
          id="keys-out"
          type="source"
          position={Position.Bottom}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !left-[75%]"
        />
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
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
            <span className="text-sm font-medium text-foreground">
              {data.label || 'dstack-kms'}
            </span>
          </div>
          <span className="text-[9px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Root of Trust
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">TDX quotes verified</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-mono">
              {data.attestedCount}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">App keys derived</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-mono">
              {data.keysDistributed}
            </span>
          </div>
        </div>
        <div className="flex gap-1 mt-2">
          {['dcap-qvl', 'On-chain', 'RA-TLS'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-mono"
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
      <div className="bg-card border border-sky-500/40 rounded-[2px] p-3 w-[190px]">
        <Handle
          type="target"
          position={Position.Left}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
        <Handle
          type="source"
          position={Position.Right}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
        <Handle
          id="telemetry"
          type="source"
          position={Position.Top}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
        <div className="flex items-center gap-1.5 mb-2">
          <svg
            className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400"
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
          <span className="text-sm font-medium text-foreground">
            dstack-gateway
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">TDX quote</span>
            <span className="text-sky-600 dark:text-sky-400 font-mono">
              {data.attestationVerified ? 'Verified' : 'Pending'}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">RA-TLS</span>
            <span className="text-sky-600 dark:text-sky-400 font-mono">
              {data.raTlsBound ? 'Bound' : '—'}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">TLS term.</span>
            <span className="text-sky-700 dark:text-sky-300 font-mono">
              Inside CVM
            </span>
          </div>
        </div>
        <div className="flex gap-1 mt-2">
          {['ACME', 'RA-TLS', 'mTLS'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 bg-sky-500/10 text-sky-700 dark:text-sky-300 font-mono"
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
        className={`bg-card border rounded-[2px] p-3 w-[210px] ${protectedNode ? 'border-border' : 'border-red-500/30 bg-red-500/10'}`}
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
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
        <Handle
          id="telemetry"
          type="source"
          position={Position.Right}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
        {protectedNode && (
          <Handle
            id="kms"
            type="source"
            position={Position.Top}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
          />
        )}
        <Handle
          id="receipt-out"
          type="source"
          position={Position.Bottom}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1.5">
            <div
              className={`w-1.5 h-1.5 rounded-full ${data.status === 'processing' ? 'bg-emerald-400 animate-pulse' : 'bg-emerald-400'}`}
            />
            <span className="text-sm font-medium text-foreground">
              {data.label || `App CVM ${data.id?.replace('cvm-', '')}`}
            </span>
          </div>
          <span className="text-[10px] font-mono uppercase text-emerald-600 dark:text-emerald-400">
            {data.status}
          </span>
        </div>
        <div className="text-[11px] text-muted-foreground font-mono mb-2">
          {data.modelLoaded}
        </div>
        <div className="space-y-0.5 mb-2">
          <TelemetryBar label="CPU" value={data.telemetry?.cpu ?? 0} />
          <TelemetryBar label="GPU" value={data.telemetry?.gpu ?? 0} />
          <TelemetryBar label="MEM" value={data.telemetry?.mem ?? 0} />
        </div>
        <div className="flex justify-between text-[10px] text-muted-foreground">
          <span className="font-mono">{data.computeBadge ?? 'TDX + H100'}</span>
          <span
            className={
              protectedNode ? '' : 'text-red-700 dark:text-red-400 font-medium'
            }
          >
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
      className={`border rounded-[2px] p-3 w-[180px] ${data.encrypted ? 'bg-card border-violet-500/40' : 'bg-red-500/10 border-red-500/30'}`}
    >
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
      />
      <div className="flex items-center gap-1.5 mb-2">
        <svg
          className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400"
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
        <span className="text-sm font-medium text-foreground">
          Model Registry
        </span>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-[11px]">
          <span className="text-muted-foreground">Model</span>
          <span className="text-foreground font-mono text-[10px]">
            {data.modelName}
          </span>
        </div>
        <div className="flex justify-between text-[11px]">
          <span className="text-muted-foreground">Weights</span>
          <span
            className={`font-mono text-[10px] ${data.encrypted ? 'text-violet-600 dark:text-violet-400' : 'text-red-700 dark:text-red-400 font-medium'}`}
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
              className="text-[9px] px-1 py-0.5 bg-violet-500/10 text-violet-700 dark:text-violet-300 font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      ) : (
        <div className="text-[10px] text-red-700 dark:text-red-400 mt-2">
          Stored unencrypted
        </div>
      )}
    </div>
  )
}

function DataSourceNode({ data }: FlowNodeProps) {
  return (
    <div className="bg-card border border-phala-blue-400/50 rounded-[2px] p-3 w-[180px]">
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-phala-blue-400 !w-1.5 !h-1.5 !border-0"
      />
      <div className="flex items-center gap-1.5 mb-2">
        <svg
          className="w-3.5 h-3.5 text-phala-blue-500"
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
        <span className="text-sm font-medium text-foreground">
          {data.label || 'Data Source'}
        </span>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-[11px]">
          <span className="text-muted-foreground">Type</span>
          <span className="text-foreground font-mono text-[10px]">
            {data.dataType}
          </span>
        </div>
        <div className="flex justify-between text-[11px]">
          <span className="text-muted-foreground">Records</span>
          <span className="text-foreground font-mono text-[10px]">
            {data.recordCount}
          </span>
        </div>
      </div>
      <div className="flex flex-wrap gap-1 mt-2">
        {(data.tags ?? ['Sealed', 'Audited', 'GDPR']).map((t: string) => (
          <span
            key={t}
            className="text-[9px] px-1 py-0.5 bg-phala-blue-300/20 text-phala-blue-500 font-mono"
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
      <div className="bg-card border border-orange-500/40 rounded-[2px] p-3 w-[180px]">
        <Handle
          type="target"
          position={Position.Left}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
        <Handle
          type="source"
          position={Position.Right}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
        <Handle
          id="telemetry"
          type="source"
          position={Position.Top}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
        <div className="flex items-center gap-1.5 mb-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <svg
            className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400"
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
          <span className="text-sm font-medium text-foreground">
            {data.agentName}
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">Status</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-mono text-[10px] uppercase">
              {data.status}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">Credentials</span>
            <span className="text-orange-600 dark:text-orange-400 font-mono text-[10px]">
              {data.credentials} sealed
            </span>
          </div>
        </div>
        <div className="flex gap-1 mt-2">
          {['CVM', 'RA-TLS', 'Scoped'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 bg-orange-500/10 text-orange-700 dark:text-orange-300 font-mono"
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
    <div className="bg-card border border-amber-500/40 rounded-[2px] p-3 w-[210px]">
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
      />
      <Handle
        id="auth-out"
        type="source"
        position={Position.Top}
        className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !left-[75%]"
      />
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <svg
            className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400"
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
          <span className="text-sm font-medium text-foreground">
            {multiSig ? 'DstackApp.sol' : 'On-chain Policy'}
          </span>
        </div>
        <span className="text-[9px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400">
          {multiSig ? 'Multi-sig' : 'Ethereum'}
        </span>
      </div>
      {multiSig ? (
        <div className="space-y-1">
          <div className="text-[10px] text-muted-foreground font-mono mb-1">
            Owner = multi-sig · {owners.filter((o) => o.approved).length}/
            {owners.length} approved
          </div>
          {owners.map((o) => (
            <div
              key={o.name}
              className="flex items-center justify-between text-[11px]"
            >
              <span className="text-muted-foreground font-mono">{o.name}</span>
              <span
                className={`font-mono text-[10px] ${o.approved ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground/60'}`}
              >
                {o.approved ? '✓ approved' : '— pending'}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-1">
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">DstackKms.sol</span>
            <span className="text-amber-600 dark:text-amber-400 font-mono">
              {data.osImages ?? 1}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">DstackApp.sol</span>
            <span className="text-amber-600 dark:text-amber-400 font-mono">
              {data.apps ?? 1}
            </span>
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
            className="text-[9px] px-1 py-0.5 bg-amber-500/10 text-amber-700 dark:text-amber-300 font-mono"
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
    <div className="bg-card border border-amber-500/40 rounded-[2px] p-3 w-[200px]">
      <Handle
        type="target"
        position={Position.Left}
        className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
      />
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <svg
            className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400"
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
          <span className="text-sm font-medium text-foreground">
            {data.label || 'Signed Artifact'}
          </span>
        </div>
        <span className="text-[9px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400">
          Signed
        </span>
      </div>
      <div className="space-y-1">
        {(data.fields ?? []).map((f: { k: string; v: string }) => (
          <div key={f.k} className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">{f.k}</span>
            <span className="text-foreground font-mono text-[10px]">{f.v}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1 mt-2">
        {(data.tags ?? ['Sign RPC', 'app-key', 'TDX root']).map((t: string) => (
          <span
            key={t}
            className="text-[9px] px-1 py-0.5 bg-amber-500/10 text-amber-700 dark:text-amber-300 font-mono"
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
  const isNew = !!data?.newInStep
  const particleCount = data?.active ? (isNew ? 5 : 3) : 0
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
          stroke: data?.active ? color : 'rgba(127,127,127,0.45)',
          strokeWidth: isNew ? 2.5 : 1.5,
          opacity: data?.active ? (isNew ? 1 : 0.9) : 0.4,
          strokeDasharray: data?.dashed ? '4 4' : undefined,
          filter: isNew ? `drop-shadow(0 0 6px ${color})` : undefined,
          transition:
            'stroke-width 0.4s ease, opacity 0.4s ease, filter 0.4s ease',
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
  containerRef,
}: {
  nodes: Node[]
  edges: Edge[]
  currentStep: number
  containerRef: React.RefObject<HTMLDivElement | null>
}) {
  const { fitView } = useReactFlow()
  const nodesInitialized = useNodesInitialized()

  // Refit on step change once nodes have been measured.
  useEffect(() => {
    if (!nodesInitialized) return
    const t = setTimeout(() => fitView({ padding: 0.16, duration: 400 }), 50)
    return () => clearTimeout(t)
  }, [nodesInitialized, currentStep, fitView])

  // Refit on container resize (column reflow).
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      fitView({ padding: 0.16, duration: 0 })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [containerRef, fitView])

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      fitView
      fitViewOptions={{ padding: 0.16 }}
      onInit={(instance) => {
        // Fire after one frame so the parent grid column has measured itself.
        requestAnimationFrame(() =>
          instance.fitView({ padding: 0.16, duration: 0 }),
        )
        // Retry once more — covers cases where node DOM measurement lags.
        setTimeout(() => instance.fitView({ padding: 0.16, duration: 0 }), 400)
      }}
      panOnDrag
      zoomOnScroll
      minZoom={0.3}
      maxZoom={1.5}
      nodesDraggable={false}
      nodesConnectable={false}
      elementsSelectable={false}
      proOptions={{ hideAttribution: true }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={24}
        size={1}
        color="rgba(127,127,127,0.18)"
      />
    </ReactFlow>
  )
}

// ===== Public Card component =====
export function ConfidentialAICard({
  demo,
  height = 620,
}: {
  demo: DemoData
  height?: number
}) {
  const flowContainerRef = useRef<HTMLDivElement>(null)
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
    // Provide width/height so xyflow can compute fitView bounds before DOM
    // measurement completes (otherwise fitView may run on incomplete bounds
    // and end up showing only one node in the viewport).
    const NODE_DIMS: Record<string, { width: number; height: number }> = {
      client: { width: 170, height: 110 },
      kms: { width: 200, height: 140 },
      gateway: { width: 190, height: 140 },
      cvm: { width: 210, height: 180 },
      modelRegistry: { width: 180, height: 130 },
      dataSource: { width: 180, height: 130 },
      agent: { width: 180, height: 130 },
      policyContract: { width: 210, height: 180 },
      signedArtifact: { width: 200, height: 150 },
    }
    // Track which edges are NEW in this step (not lit in any prior step) so
    // we can pulse them and the nodes they touch — every step then has a
    // clearly-visible "what changed" affordance.
    const previousEdges = new Set<string>()
    for (let i = 0; i < currentStep; i++) {
      const list = isProtected
        ? demo.steps[i].activeEdges
        : demo.steps[i].activeEdgesUnprotected
      list.forEach((e) => previousEdges.add(e))
    }
    const currentList = isProtected
      ? demo.steps[currentStep].activeEdges
      : demo.steps[currentStep].activeEdgesUnprotected
    const newEdgeIds = new Set<string>(
      currentList.filter((e) => !previousEdges.has(e)),
    )
    const newNodeIds = new Set<string>()
    graph.edges.forEach((e) => {
      if (newEdgeIds.has(e.id)) {
        newNodeIds.add(e.source)
        newNodeIds.add(e.target)
      }
    })

    const isActive = (id: string) => activeNodeIds.has(id)
    const ns: Node[] = graph.nodes.map((n) => {
      const dims = NODE_DIMS[n.type] ?? { width: 200, height: 130 }
      const active = isActive(n.id)
      return {
        id: n.id,
        type: n.type,
        position: { x: n.x, y: n.y },
        data: n.data,
        width: dims.width,
        height: dims.height,
        className: newNodeIds.has(n.id) ? 'exa-active-node' : undefined,
        style: {
          opacity: active ? 1 : 0.45,
          filter: active ? undefined : 'grayscale(0.6)',
          transition: 'opacity 0.4s ease, filter 0.4s ease',
        },
      }
    })
    const es: Edge[] = graph.edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      // Skip explicit source/target handles — let React Flow auto-pick the
      // shortest path. Bespoke "receipt-out"/"receipt-in" handles forced
      // looping geometry (e.g., the receipt edge snaking around DstackApp.sol).
      type: 'animated',
      data: {
        // Unified to the card's accent color — drop per-edge multi-hue
        // semantics (blue/green/orange/red) which were over-encoding info
        // already conveyed by the active/inactive state + step description.
        // Revocation edges keep their dashed style for distinction.
        color: accent.ring,
        active: activeEdgeIds.has(e.id),
        newInStep: newEdgeIds.has(e.id),
        dashed: e.dashed,
      },
    }))
    return { nodes: ns, edges: es }
  }, [graph, activeEdgeIds, currentStep, demo.steps, isProtected])

  const next = useCallback(
    () => setCurrentStep((s) => Math.min(s + 1, demo.steps.length - 1)),
    [demo.steps.length],
  )
  const prev = useCallback(() => setCurrentStep((s) => Math.max(s - 1, 0)), [])
  const reset = useCallback(() => setCurrentStep(0), [])

  return (
    <div
      className="bg-card border border-border rounded-[2px] overflow-hidden flex flex-col"
      style={{ height }}
    >
      <div className="px-5 py-4 border-b border-border flex flex-col gap-3 bg-muted/30 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: accent.ring }}
            />
            <h2 className="font-display text-[15px] font-semibold text-foreground truncate">
              {demo.title}
            </h2>
          </div>
          <p className="text-[12px] text-muted-foreground truncate">
            {demo.subtitle}
          </p>
        </div>
        <button
          onClick={() => setIsProtected((p) => !p)}
          aria-pressed={isProtected}
          aria-label={
            isProtected
              ? 'dstack TEE protection is active. Click to see what happens without it.'
              : 'dstack TEE protection is disabled. Click to re-enable it.'
          }
          className="flex shrink-0 items-center gap-2.5 px-3 py-1.5 rounded-[4px] border transition-colors"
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
            aria-hidden="true"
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
            <div className="text-[10px] text-muted-foreground">
              {isProtected ? 'Protection active · click to compare' : 'Disabled · click to re-enable'}
            </div>
          </div>
          <div
            className="ml-1 w-8 h-4 rounded-full relative transition-colors"
            style={{
              background: isProtected ? accent.ring : 'var(--muted-foreground)',
            }}
          >
            <div
              className="absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all"
              style={{ left: isProtected ? 'calc(100% - 14px)' : '2px' }}
            />
          </div>
        </button>
      </div>

      {/* Legend strip — explains the visual conventions so first-time
          viewers don't have to play through to figure out the encoding. */}
      <div className="hidden lg:flex items-center justify-between gap-4 border-b border-border bg-card/40 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span
              className="size-1.5 rounded-full"
              style={{ background: accent.ring }}
            />
            active edge
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-muted-foreground/40" />
            inactive
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="inline-block h-px w-3 border-t border-dashed"
              style={{ borderColor: accent.ring }}
            />
            new in step
          </span>
        </div>
        <span>
          step {currentStep + 1} of {demo.steps.length} · scroll-aware
        </span>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(320px,400px)_1fr] grid-rows-[1fr] overflow-hidden">
        <div className="flex flex-col bg-muted/30 border-b lg:border-b-0 lg:border-r border-border overflow-hidden">
          <div className="flex-1 px-6 py-5 overflow-y-auto">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-[4px] border flex items-center justify-center shrink-0"
                style={{
                  borderColor: accent.ring + '30',
                  background: accent.soft,
                }}
              >
                <span
                  className="text-[15px] font-bold"
                  style={{ color: accent.text }}
                >
                  {currentStep + 1}
                </span>
              </div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                Step {currentStep + 1} / {demo.steps.length}
              </span>
            </div>
            <h3 className="font-display text-[20px] font-semibold text-foreground leading-tight">
              {!isProtected && step.titleUnprotected
                ? step.titleUnprotected
                : step.title}
            </h3>
            <p className="text-[14px] text-muted-foreground mt-3 leading-7">
              {!isProtected && step.descriptionUnprotected
                ? step.descriptionUnprotected
                : step.description}
            </p>
            <div
              className="mt-4 px-3.5 py-2.5 rounded-[4px] border text-[13px] leading-6"
              style={{
                background: isProtected ? accent.soft : 'rgba(239,68,68,0.08)',
                borderColor: isProtected
                  ? accent.ring + '30'
                  : 'rgba(239,68,68,0.25)',
                color: isProtected ? accent.text : '#fca5a5',
              }}
            >
              <span className="font-semibold">
                {isProtected ? 'With dstack: ' : '⚠ Without dstack: '}
              </span>
              <span
                className={
                  isProtected
                    ? 'text-foreground/80'
                    : 'text-red-700 dark:text-red-300'
                }
              >
                {isProtected
                  ? step.withConfidentialAI
                  : step.withoutConfidentialAI}
              </span>
            </div>
          </div>

          <div className="border-t border-border px-5 py-3 flex items-center gap-2">
            <button
              onClick={reset}
              disabled={currentStep === 0}
              className="px-2.5 py-1 rounded-[4px] border border-border text-[11px] text-muted-foreground hover:bg-muted transition disabled:opacity-30"
            >
              Reset
            </button>
            <div className="flex-1 flex items-center justify-center gap-1">
              {demo.steps.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentStep(i)}
                  className="w-5 h-5 rounded-[2px] flex items-center justify-center text-[10px] font-medium transition-all hover:scale-110"
                  style={
                    i < currentStep
                      ? { background: accent.ring, color: '#ffffff' }
                      : i === currentStep
                        ? {
                            background: accent.soft,
                            color: accent.text,
                            boxShadow: `0 0 0 1px ${accent.ring}80`,
                          }
                        : {
                            background: 'var(--muted)',
                            color: 'var(--muted-foreground)',
                          }
                  }
                >
                  {i < currentStep ? '✓' : i + 1}
                </button>
              ))}
            </div>
            <button
              onClick={prev}
              disabled={currentStep === 0}
              className="px-3 py-1 rounded-[4px] border border-border text-[11px] text-foreground hover:bg-muted transition disabled:opacity-30"
            >
              Prev
            </button>
            <button
              onClick={next}
              disabled={currentStep === demo.steps.length - 1}
              className="px-3 py-1 rounded-[4px] text-[11px] font-semibold transition disabled:opacity-30"
              style={{ background: accent.ring, color: '#ffffff' }}
            >
              Next
            </button>
          </div>
        </div>

        <div
          ref={flowContainerRef}
          className="relative bg-background min-h-[420px] h-full w-full hidden lg:block"
          role="img"
          aria-label={`Architecture diagram: ${demo.title}. Step ${currentStep + 1} of ${demo.steps.length}: ${step.title}.`}
        >
          <ReactFlowProvider>
            <FlowInner
              nodes={nodes}
              edges={edges}
              currentStep={currentStep}
              containerRef={flowContainerRef}
            />
          </ReactFlowProvider>
        </div>
      </div>
    </div>
  )
}
