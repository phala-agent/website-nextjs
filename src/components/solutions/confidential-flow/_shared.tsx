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
  getBezierPath,
  getStraightPath,
  BaseEdge,
  type EdgeProps,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { useSourceT } from '@/i18n/client'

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
  cyan: { ring: '#8b9fe0', soft: 'rgb(6 182 212 / 0.10)', text: '#6b80cc' },
  violet: { ring: '#8b9fe0', soft: 'rgb(139 92 246 / 0.10)', text: '#6b80cc' },
  sky: { ring: '#aabbff', soft: 'rgb(14 165 233 / 0.10)', text: '#6b80cc' },
  orange: { ring: '#5c6059', soft: 'rgb(249 115 22 / 0.10)', text: '#5c6059' },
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
  const color = pct > 85 ? '#dc2626' : pct > 60 ? '#6b80cc' : '#7aaa00'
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
      <div className="absolute -inset-1.5 rounded-[2px] border border-dashed border-primary/25 pointer-events-none" />
      <div className="absolute -top-2.5 left-2 px-1.5 bg-background flex items-center gap-1 text-[9px] font-mono uppercase tracking-wider text-primary-700 dark:text-primary/80">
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

// Returns true if this node has an edge attached to the given handle —
// drives whether each <Handle> component renders a visible dot.
//   used(data, 'source')        → default Right source
//   used(data, 'target')        → default Left target
//   used(data, 'source', 'kms') → named source 'kms'
function used(
  data: Record<string, any>,
  kind: 'source' | 'target',
  id?: string,
) {
  const h = data?._usedHandles
  if (!h) return true // graph metadata not provided yet → fall back to visible
  if (!id) return kind === 'source' ? h.sourceDefault : h.targetDefault
  return h.ids.has(id)
}

// ===== Custom nodes =====
function ClientNode({ data }: FlowNodeProps) {
  return (
    <div
      className={`flow-node-card bg-card border rounded-[2px] p-3 w-[170px] h-full text-foreground ${data.verifier ? 'border-primary/30' : 'border-border'}`}
    >
      {used(data, 'target') && (
        <Handle
          type="target"
          position={Position.Left}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
        />
      )}
      {used(data, 'source') && (
        <Handle
          type="source"
          position={Position.Right}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
        />
      )}
      {used(data, 'target', 'receipt-in') && (
        <Handle
          id="receipt-in"
          type="target"
          position={Position.Right}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[70%]"
        />
      )}
      {used(data, 'source', 'kms') && (
        <Handle
          id="kms"
          type="source"
          position={Position.Top}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
      )}
      {used(data, 'source', 'verify-out') && (
        <Handle
          id="verify-out"
          type="source"
          position={Position.Bottom}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
      )}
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
              className="text-[9px] px-1 py-0.5 bg-primary/10 text-primary-700 dark:text-primary font-mono"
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
      <div className="flow-node-card bg-card border border-border rounded-[2px] p-3 w-[200px]">
        {used(data, 'target') && (
          <Handle
            type="target"
            position={Position.Bottom}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
          />
        )}
        {used(data, 'target', 'target-left') && (
          <Handle
            id="target-left"
            type="target"
            position={Position.Bottom}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !left-[25%]"
          />
        )}
        {used(data, 'target', 'target-right') && (
          <Handle
            id="target-right"
            type="target"
            position={Position.Bottom}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !left-[75%]"
          />
        )}
        {/* East-side target — pinned to a fixed pixel offset (NOT 50%) so it
         * lands at the exact same flow-Y as the matching `kms-side` source on
         * an east-neighbor CVM. NODE_DIMS heights differ (kms 140 vs cvm 180),
         * so 50% would resolve to different offsets → Z-bend. 70px ≈ KMS
         * vertical center. The CVM-side handle uses the SAME 70px so when
         * both card tops sit at the same flow-Y, the line is 100% horizontal. */}
        {used(data, 'target', 'right-in') && (
          <Handle
            id="right-in"
            type="target"
            position={Position.Right}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[70px]"
          />
        )}
        {used(data, 'source', 'keys-out') && (
          <Handle
            id="keys-out"
            type="source"
            position={Position.Bottom}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !left-[50%]"
          />
        )}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-primary-700 dark:text-primary"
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
          <span className="text-[9px] font-mono uppercase tracking-wider text-primary-700 dark:text-primary">
            Root of Trust
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">TDX quotes verified</span>
            <span className="text-primary-700 dark:text-primary font-mono">
              {data.attestedCount}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">App keys derived</span>
            <span className="text-primary-700 dark:text-primary font-mono">
              {data.keysDistributed}
            </span>
          </div>
        </div>
        <div className="flex gap-1 mt-2">
          {['dcap-qvl', 'On-chain', 'RA-TLS'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 bg-primary/10 text-primary-700 dark:text-primary font-mono"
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
      <div className="flow-node-card bg-card border border-border rounded-[2px] p-3 w-[190px]">
        {used(data, 'target') && (
          <Handle
            type="target"
            position={Position.Left}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
          />
        )}
        {used(data, 'source') && (
          <Handle
            type="source"
            position={Position.Right}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
          />
        )}
        {used(data, 'source', 'telemetry') && (
          <Handle
            id="telemetry"
            type="source"
            position={Position.Top}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
          />
        )}
        {used(data, 'source', 'receipt-out') && (
          <Handle
            id="receipt-out"
            type="source"
            position={Position.Bottom}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
          />
        )}
        <div className="flex items-center gap-1.5 mb-2">
          <svg
            className="w-3.5 h-3.5 text-phala-blue-500 dark:text-phala-blue-300"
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
            <span className="text-phala-blue-500 dark:text-phala-blue-300 font-mono">
              {data.attestationVerified ? 'Verified' : 'Pending'}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">RA-TLS</span>
            <span className="text-phala-blue-500 dark:text-phala-blue-300 font-mono">
              {data.raTlsBound ? 'Bound' : '—'}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">TLS term.</span>
            <span className="text-phala-blue-500 dark:text-phala-blue-300 font-mono">
              Inside CVM
            </span>
          </div>
        </div>
        <div className="flex gap-1 mt-2">
          {['ACME', 'RA-TLS', 'mTLS'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 bg-phala-blue-500/10 text-phala-blue-500 dark:text-phala-blue-300 font-mono"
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
        className={`flow-node-card bg-card border rounded-[2px] p-3 w-[210px] ${protectedNode ? 'border-border' : 'border-destructive/30 bg-destructive/10'}`}
        style={
          protectedNode
            ? {}
            : {
                boxShadow:
                  '0 0 12px rgba(239,68,68,0.15), inset 0 0 12px rgba(239,68,68,0.05)',
              }
        }
      >
        {used(data, 'target') && (
          <Handle
            type="target"
            position={Position.Left}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
          />
        )}
        {used(data, 'target', 'target-upper') && (
          <Handle
            id="target-upper"
            type="target"
            position={Position.Left}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[28%]"
          />
        )}
        {used(data, 'target', 'target-lower') && (
          <Handle
            id="target-lower"
            type="target"
            position={Position.Left}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[72%]"
          />
        )}
        {used(data, 'source', 'telemetry') && (
          <Handle
            id="telemetry"
            type="source"
            position={Position.Right}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
          />
        )}
        {protectedNode && used(data, 'source', 'kms') && (
          <Handle
            id="kms"
            type="source"
            position={Position.Top}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
          />
        )}
        {/* West-side source — same fixed 70px offset as KMS's `right-in`
         * target. With both card tops at the same flow-Y, this guarantees a
         * 100% horizontal connection (no Z, no wave). 70px places the dot in
         * the upper-third of the cvm card (180h) — visually offset from the
         * card's true center, but Y-matched to the KMS handle for a clean
         * straight line, which is what the user prioritized. */}
        {protectedNode && used(data, 'source', 'kms-side') && (
          <Handle
            id="kms-side"
            type="source"
            position={Position.Left}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[70px]"
          />
        )}
        {used(data, 'source', 'receipt-out') && (
          <Handle
            id="receipt-out"
            type="source"
            position={Position.Bottom}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
          />
        )}
        {/* Top target — for vertical NVLink-style edges where another CVM
         * sits directly above this one (e.g. gpu0 → gpu2 in the training
         * card's 2×2 mesh). Pairs with `receipt-out` (Bottom source) for a
         * clean perfectly-vertical line, no Right→Left wraparound. */}
        {used(data, 'target', 'top-in') && (
          <Handle
            id="top-in"
            type="target"
            position={Position.Top}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
          />
        )}
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1.5">
            <div
              className={`w-1.5 h-1.5 rounded-full ${data.status === 'processing' ? 'bg-primary animate-pulse' : 'bg-primary'}`}
            />
            <span className="text-sm font-medium text-foreground">
              {data.label || `App CVM ${data.id?.replace('cvm-', '')}`}
            </span>
          </div>
          <span className="text-[10px] font-mono uppercase text-primary-700 dark:text-primary">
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
              protectedNode ? '' : 'text-destructive font-medium'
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
      className={`flow-node-card border rounded-[2px] p-3 w-[180px] ${data.encrypted ? 'bg-card border-phala-blue-400/40' : 'bg-destructive/10 border-destructive/30'}`}
    >
      {used(data, 'source') && (
        <Handle
          type="source"
          position={Position.Right}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
        />
      )}
      <div className="flex items-center gap-1.5 mb-2">
        <svg
          className="w-3.5 h-3.5 text-phala-blue-500 dark:text-phala-blue-300"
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
            className={`font-mono text-[10px] ${data.encrypted ? 'text-phala-blue-500 dark:text-phala-blue-300' : 'text-destructive font-medium'}`}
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
              className="text-[9px] px-1 py-0.5 bg-phala-blue-300/10 text-phala-blue-500 dark:text-phala-blue-300 font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      ) : (
        <div className="text-[10px] text-destructive mt-2">
          Stored unencrypted
        </div>
      )}
    </div>
  )
}

function DataSourceNode({ data }: FlowNodeProps) {
  return (
    <div className="flow-node-card bg-card border border-phala-blue-400/50 rounded-[2px] p-3 w-[180px]">
      {used(data, 'source') && (
        <Handle
          type="source"
          position={Position.Right}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
        />
      )}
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
  const isSandbox = data.sandbox === true
  const Wrapper = isSandbox ? SandboxShell : (
    ({ children }: { children: React.ReactNode }) => (
      <CVMShell isProtected={true}>{children}</CVMShell>
    )
  )
  return (
    <Wrapper>
      <div className="flow-node-card bg-card border border-phala-blue-400/40 rounded-[2px] p-3 w-[180px] h-full">
        {used(data, 'target') && (
          <Handle
            type="target"
            position={Position.Left}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
          />
        )}
        {used(data, 'source') && (
          <Handle
            type="source"
            position={Position.Right}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
          />
        )}
        {used(data, 'source', 'telemetry') && (
          <Handle
            id="telemetry"
            type="source"
            position={Position.Top}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
          />
        )}
        {used(data, 'source', 'audit-out') && (
          <Handle
            id="audit-out"
            type="source"
            position={Position.Bottom}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
          />
        )}
        <div className="flex items-center gap-1.5 mb-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          <svg
            className="w-3.5 h-3.5 text-phala-blue-500 dark:text-phala-blue-300"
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
            <span className="text-primary-700 dark:text-primary font-mono text-[10px] uppercase">
              {data.status}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">Credentials</span>
            <span className="text-phala-blue-500 dark:text-phala-blue-300 font-mono text-[10px]">
              {data.credentials} sealed
            </span>
          </div>
        </div>
        <div className="flex gap-1 mt-2">
          {(isSandbox
            ? ['Sandbox', 'compose-bound', 'Scoped']
            : ['CVM', 'RA-TLS', 'Scoped']
          ).map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 bg-phala-blue-300/10 text-phala-blue-500 dark:text-phala-blue-300 font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Wrapper>
  )
}

// Large outer container: the "computer environment" CVM that hosts the
// agent runtime. Renders as a card-styled frame:
//   - 1.5px solid primary border on all 4 sides (clearly visible)
//   - SOLID card-bg header bar at top with "TDX CVM" badge + compose-hash
//   - SOLID card-bg footer bar at bottom (subtle)
//   - TRANSPARENT body in between → inner subagent→vault edges still show
// Handles are configurable per-card via `data.handles`:
//   { id, kind: 'source'|'target', side: 'left'|'right', topPx: number }[]
// Place this node FIRST in the nodes array so RF renders it behind the
// inner sandbox cards.
function ComputerNode({ data }: FlowNodeProps) {
  const handles = (data.handles ?? []) as {
    id: string
    kind: 'source' | 'target'
    side: 'left' | 'right'
    topPx: number
  }[]
  return (
    <div className="relative w-full h-full">
      {/* Frame with darker tinted body — bg-muted/50 gives the CVM card a
       * visible "filled" feel while staying translucent enough that inner
       * sandbox→vault edges remain readable through it. */}
      <div className="absolute inset-0 rounded-[2px] border-[1.5px] border-primary/50 bg-muted/50 pointer-events-none" />
      {/* Solid header bar with title + compose-hash — looks like a card chrome */}
      <div className="absolute top-0 inset-x-0 h-[30px] bg-card border-b border-primary/30 flex items-center px-3 gap-2 rounded-t-[2px]">
        <svg
          className="w-3.5 h-3.5 text-primary-700 dark:text-primary"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="M12 11v3M6 8V6a6 6 0 0112 0v2M5 11h14v9H5z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-[11px] font-medium text-foreground">
          {data.label ?? 'Agent Computer'}
        </span>
        <span className="text-[9px] font-mono uppercase tracking-wider text-primary-700 dark:text-primary/80 ml-1">
          TDX CVM
        </span>
        <span className="ml-auto text-[9px] font-mono text-muted-foreground">
          compose {data.composeHash ?? '0xa1b2…'}
        </span>
      </div>
      {/* Subtle solid footer bar */}
      <div className="absolute bottom-0 inset-x-0 h-[18px] bg-card border-t border-primary/20 flex items-center justify-end px-3 rounded-b-[2px]">
        <span className="text-[8px] font-mono text-muted-foreground/70">
          {data.footer ?? 'attested · isolated · per-sandbox keys'}
        </span>
      </div>
      {handles
        .filter((h) => used(data, h.kind, h.id))
        .map((h) => (
          <Handle
            key={h.id}
            id={h.id}
            type={h.kind}
            position={h.side === 'left' ? Position.Left : Position.Right}
            style={{ top: `${h.topPx}px` }}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
          />
        ))}
    </div>
  )
}

// Sandbox shell — used by AgentNode/VaultNode when data.sandbox === true.
// Replaces the dashed CVMShell with a tighter solid-thin frame and a
// "SANDBOX" tag, distinguishing isolated process slices INSIDE a CVM
// from the CVM itself. The semantic: a sandbox is a compose-hash-bound
// execution slice within an outer attested boundary, not a standalone
// attested unit. (Inner sandbox primitives in dstack roughly map to
// per-service docker isolation under one combined compose-hash.)
function SandboxShell({ children }: { children: React.ReactNode }) {
  // w-full h-full so the inner card's h-full / absolute children resolve
  // against the RF NODE's explicit dimensions (set by NODE_DIMS or the
  // per-instance data.width/height override). Without this, the inner
  // card was content-sized and tall containers like ChannelNode rendered
  // short — leaving Left handles at top-[374px] hanging in empty space
  // below the visible card.
  return (
    <div className="relative w-full h-full">
      <div className="absolute -top-2 left-2 px-1.5 bg-background flex items-center gap-1 text-[8px] font-mono uppercase tracking-wider text-phala-blue-500 dark:text-phala-blue-300/90 z-10">
        <svg
          width="8"
          height="8"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path
            d="M4 4h16v16H4z M4 9h16 M9 4v16"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Sandbox
      </div>
      {children}
    </div>
  )
}

// Vault sandbox: holds sealed credentials + DB/files.
// Handle layout (use whichever side is closest to each subagent):
//   target-top    Top, left-50%   — for an agent ABOVE the vault (vertical south)
//   target        Left, top-44    — for an agent on SAME ROW (horizontal east)
//   target-bottom Bottom, left-50% — for an agent BELOW the vault (vertical north)
// Each subagent picks the closest side → "best distance" routing.
function VaultNode({ data }: FlowNodeProps) {
  const isSandbox = data.sandbox === true
  const Wrapper = isSandbox ? SandboxShell : (
    ({ children }: { children: React.ReactNode }) => (
      <CVMShell isProtected={true}>{children}</CVMShell>
    )
  )
  return (
    <Wrapper>
      <div className="flow-node-card bg-card border border-phala-blue-400/50 rounded-[2px] p-3 w-[180px] h-full">
        {used(data, 'target') && (
          <Handle
            type="target"
            position={Position.Left}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
          />
        )}
        {used(data, 'target', 'target-top') && (
          <Handle
            id="target-top"
            type="target"
            position={Position.Top}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !left-[50%]"
          />
        )}
        {used(data, 'target', 'target-bottom') && (
          <Handle
            id="target-bottom"
            type="target"
            position={Position.Bottom}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !left-[50%]"
          />
        )}
        {used(data, 'source') && (
          <Handle
            type="source"
            position={Position.Right}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
          />
        )}
        <div className="flex items-center gap-1.5 mb-2">
          <svg
            className="w-3.5 h-3.5 text-phala-blue-500 dark:text-phala-blue-300"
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
            {data.label || 'Vault'}
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">Sealed keys</span>
            <span className="text-phala-blue-500 dark:text-phala-blue-300 font-mono">
              {data.keys ?? 7}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">DB / files</span>
            <span className="text-phala-blue-500 dark:text-phala-blue-300 font-mono">
              {data.dbSize ?? '34 MB'}
            </span>
          </div>
        </div>
        <div className="flex gap-1 mt-2">
          {['HKDF', 'sealed', 'compose-bound'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 bg-phala-blue-300/10 text-phala-blue-500 dark:text-phala-blue-300 font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Wrapper>
  )
}

// Channel sandbox: outbound tool-call relay. Stacked VERTICALLY with
// Vault — vault on top (y=130), channel below (y=300). Same x as vault,
// different rows. Each subagent picks its closest channel side:
//   target          Left,   top-44  — for SAME-ROW agent (personal, clean east)
//   target-top      Top,    left-50%— for ABOVE agent (daily.audit-out)
//   target-bottom   Bottom, left-50%— for BELOW agent (trading.telemetry)
//   out-upper       Right,  top-9   — productivity tools cluster
//   out-lower       Right,  top-120 — external services cluster
function ChannelNode({ data }: FlowNodeProps) {
  return (
    <SandboxShell>
      <div className="flow-node-card bg-card border border-phala-blue-400/50 rounded-[2px] p-3 w-[180px] h-full">
        {used(data, 'target') && (
          <Handle
            type="target"
            position={Position.Left}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
          />
        )}
        {used(data, 'target', 'target-top') && (
          <Handle
            id="target-top"
            type="target"
            position={Position.Top}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !left-[50%]"
          />
        )}
        {used(data, 'target', 'target-bottom') && (
          <Handle
            id="target-bottom"
            type="target"
            position={Position.Bottom}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !left-[50%]"
          />
        )}
        {used(data, 'source', 'out-upper') && (
          <Handle
            id="out-upper"
            type="source"
            position={Position.Right}
            style={{ top: '9px' }}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
          />
        )}
        {used(data, 'source', 'out-lower') && (
          <Handle
            id="out-lower"
            type="source"
            position={Position.Right}
            style={{ top: '120px' }}
            className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
          />
        )}
        <div className="flex items-center gap-1.5 mb-2">
          <svg
            className="w-3.5 h-3.5 text-phala-blue-500 dark:text-phala-blue-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 7h12m0 0l-4-4m4 4l-4 4M4 17h12m-12 0l4 4m-4-4l4-4"
            />
          </svg>
          <span className="text-sm font-medium text-foreground">
            {data.label || 'Channel'}
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">Outbound</span>
            <span className="text-phala-blue-500 dark:text-phala-blue-300 font-mono">
              {data.outbound ?? '5 services'}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">Scope</span>
            <span className="text-phala-blue-500 dark:text-phala-blue-300 font-mono">
              compose-hash
            </span>
          </div>
        </div>
        <div className="flex gap-1 mt-2">
          {['Sandbox', 'RA-TLS', 'whitelist'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 py-0.5 bg-phala-blue-300/10 text-phala-blue-500 dark:text-phala-blue-300 font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </SandboxShell>
  )
}

function PolicyContractNode({ data }: FlowNodeProps) {
  const multiSig = data.mode === 'multiSig'
  const owners: { name: string; approved: boolean }[] = data.owners ?? []
  return (
    <div className="flow-node-card bg-card border border-phala-blue-400/40 rounded-[2px] p-3 w-[210px]">
      {used(data, 'target') && (
        <Handle
          type="target"
          position={Position.Top}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
      )}
      {used(data, 'source', 'auth-out') && (
        <Handle
          id="auth-out"
          type="source"
          position={Position.Top}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !left-[75%]"
        />
      )}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <svg
            className="w-3.5 h-3.5 text-phala-blue-500 dark:text-phala-blue-300"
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
        <span className="text-[9px] font-mono uppercase tracking-wider text-phala-blue-500 dark:text-phala-blue-300">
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
                className={`font-mono text-[10px] ${o.approved ? 'text-primary-700 dark:text-primary' : 'text-muted-foreground/60'}`}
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
            <span className="text-phala-blue-500 dark:text-phala-blue-300 font-mono">
              {data.osImages ?? 1}
            </span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">DstackApp.sol</span>
            <span className="text-phala-blue-500 dark:text-phala-blue-300 font-mono">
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
            className="text-[9px] px-1 py-0.5 bg-phala-blue-300/10 text-phala-blue-500 dark:text-phala-blue-300 font-mono"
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
    <div className="flow-node-card bg-card border border-phala-blue-400/40 rounded-[2px] p-3 w-[200px]">
      {used(data, 'target') && (
        <Handle
          type="target"
          position={Position.Left}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0 !top-[44px]"
        />
      )}
      {used(data, 'target', 'top-in') && (
        <Handle
          id="top-in"
          type="target"
          position={Position.Top}
          className="!bg-muted-foreground/40 !w-1.5 !h-1.5 !border-0"
        />
      )}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <svg
            className="w-3.5 h-3.5 text-phala-blue-500 dark:text-phala-blue-300"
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
        <span className="text-[9px] font-mono uppercase tracking-wider text-phala-blue-500 dark:text-phala-blue-300">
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
            className="text-[9px] px-1 py-0.5 bg-phala-blue-300/10 text-phala-blue-500 dark:text-phala-blue-300 font-mono"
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
  computer: ComputerNode,
  vault: VaultNode,
  channel: ChannelNode,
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
  // Edge routing strategy (3 path types):
  //   1. STRAIGHT  — source/target are visually aligned (same Y for an
  //      east↔west pair, same X for a north↔south pair). Avoids the
  //      smoothstep "wave" — even with same-Y handles, smoothstep with
  //      borderRadius>0 introduces a subtle curve for any sub-pixel diff.
  //   2. BEZIER    — same-position pairs (Top↔Top, Bottom↔Bottom, etc.)
  //      OR loop-back routes where smoothstep would double back. Bezier
  //      arcs cleanly without sharp corners.
  //   3. SMOOTHSTEP — L-shape for true diagonals. borderRadius=0 keeps
  //      the corners sharp (no rounded "bumps" that masquerade as waves).
  const wouldLoopBack =
    (sourcePosition === Position.Right && targetX < sourceX - 8) ||
    (sourcePosition === Position.Left && targetX > sourceX + 8) ||
    (sourcePosition === Position.Top && targetY > sourceY + 8) ||
    (sourcePosition === Position.Bottom && targetY < sourceY - 8)
  const isParallelSides = sourcePosition === targetPosition
  const eastWest =
    (sourcePosition === Position.Right && targetPosition === Position.Left) ||
    (sourcePosition === Position.Left && targetPosition === Position.Right)
  const northSouth =
    (sourcePosition === Position.Top && targetPosition === Position.Bottom) ||
    (sourcePosition === Position.Bottom && targetPosition === Position.Top)
  const yAligned = Math.abs(sourceY - targetY) < 2
  const xAligned = Math.abs(sourceX - targetX) < 2
  const isStraight = (eastWest && yAligned) || (northSouth && xAligned)

  const [path] = wouldLoopBack || isParallelSides
    ? getBezierPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
        curvature: 0.3,
      })
    : isStraight
    ? getStraightPath({ sourceX, sourceY, targetX, targetY })
    : getSmoothStepPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
        borderRadius: 0,
      })
  const isNew = !!data?.newInStep
  const particleCount = data?.active ? (isNew ? 5 : 3) : 0
  const color = (data?.color as string) ?? '#aabbff'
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
    // maxZoom:1 keeps cards at native pixel size on wide viewports (priority
    // is keeping cards readable, not maxing canvas usage); the layout uses
    // tight nodesep/ranksep so wide viewports don't show big empty areas.
    const t = setTimeout(
      () =>
        fitView({ padding: 0.06, duration: 400, maxZoom: 1, minZoom: 0.55 }),
      50,
    )
    return () => clearTimeout(t)
  }, [nodesInitialized, currentStep, fitView])

  // Refit on container resize (column reflow).
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      fitView({ padding: 0.06, duration: 0, maxZoom: 1, minZoom: 0.55 })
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
      fitViewOptions={{ padding: 0.06, maxZoom: 1, minZoom: 0.55 }}
      onInit={(instance) => {
        // Fire after one frame so the parent grid column has measured itself.
        requestAnimationFrame(() =>
          instance.fitView({
            padding: 0.06,
            duration: 0,
            maxZoom: 1,
            minZoom: 0.55,
          }),
        )
        // Retry once more — covers cases where node DOM measurement lags.
        setTimeout(
          () =>
            instance.fitView({
              padding: 0.06,
              duration: 0,
              maxZoom: 1,
              minZoom: 0.55,
            }),
          400,
        )
      }}
      panOnDrag
      zoomOnScroll
      minZoom={0.55}
      maxZoom={1}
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
  const translateSource = useSourceT()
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

    // Build a set of "node:handle" keys that are referenced by some edge in
    // this graph. Each node component reads `data.usedHandles` and only
    // renders its connection dots if they appear in this set, so unused
    // Handle definitions don't leave orphan dots on the cards.
    // Convention: empty handle id = "" (the type-default Left/Right/etc.).
    const usedHandles = new Set<string>()
    graph.edges.forEach((e) => {
      usedHandles.add(`${e.source}:source:${e.sourceHandle ?? ''}`)
      usedHandles.add(`${e.target}:target:${e.targetHandle ?? ''}`)
    })
    // Provide width/height so xyflow can compute fitView bounds before DOM
    // measurement completes (otherwise fitView may run on incomplete bounds
    // and end up showing only one node in the viewport).
    const NODE_DIMS: Record<string, { width: number; height: number }> = {
      client: { width: 170, height: 90 },
      kms: { width: 200, height: 140 },
      gateway: { width: 190, height: 140 },
      cvm: { width: 210, height: 180 },
      modelRegistry: { width: 180, height: 130 },
      dataSource: { width: 180, height: 130 },
      agent: { width: 180, height: 130 },
      policyContract: { width: 210, height: 180 },
      signedArtifact: { width: 200, height: 150 },
      // Outer container — width/height are explicitly set per card via the
      // node's `data.width`/`data.height`; defaults match a typical agent
      // computer footprint (3 sandboxes wide, 2 rows tall).
      computer: { width: 540, height: 420 },
      vault: { width: 180, height: 130 },
      // Channel: short single-card so it sits on the same row as vault.
      channel: { width: 180, height: 130 },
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

    // Use the hand-tuned x/y from each card file. The designer already
    // aligns nodes at consistent Y per row (e.g. all main-flow cards at
    // y: 280); the Y-misalignment of *handles* is fixed via a fixed pixel
    // top on every Left/Right Handle component (see ClientNode etc., where
    // every horizontal handle uses style={{ top: HANDLE_Y_OFFSET }}). That
    // way regardless of NODE_DIMS height differences, all handles end up
    // at the same absolute Y.
    const isActive = (id: string) => activeNodeIds.has(id)
    const ns: Node[] = graph.nodes.map((n) => {
      // Per-instance width/height override via n.data (used by `computer`
      // container nodes whose footprint depends on the card's layout); falls
      // back to the type-default in NODE_DIMS.
      const typeDims = NODE_DIMS[n.type] ?? { width: 200, height: 130 }
      const dims = {
        width: (n.data?.width as number | undefined) ?? typeDims.width,
        height: (n.data?.height as number | undefined) ?? typeDims.height,
      }
      const active = isActive(n.id)
      // Build the per-node usedHandles map for this node id.
      const nodeHandles = {
        // Default-id handles (empty string): "<id>:source:" / "<id>:target:"
        sourceDefault: usedHandles.has(`${n.id}:source:`),
        targetDefault: usedHandles.has(`${n.id}:target:`),
        // Specific handle ids referenced by any edge.
        ids: new Set<string>(
          [...usedHandles]
            .filter((k) => k.startsWith(`${n.id}:`))
            .map((k) => k.split(':')[2])
            .filter((id) => id && id.length > 0),
        ),
      }
      return {
        id: n.id,
        type: n.type,
        position: { x: n.x, y: n.y },
        data: { ...n.data, _usedHandles: nodeHandles },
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
      // Pass through sourceHandle/targetHandle so React Flow attaches edges
      // to the closest (designed) handle pair on each node — without these,
      // RF defaults to the first handle, which produces the loop-back routing
      // visible on Gmail API and similar nodes.
      sourceHandle: e.sourceHandle,
      targetHandle: e.targetHandle,
      type: 'animated',
      data: {
        // Use per-edge color so different relationships read distinctly:
        //   data flow (phala-blue), key/proof (lime), revocation (destructive),
        //   etc. — driven by each card's edge definition.
        color: e.color ?? accent.ring,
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
      className="flow-node-card bg-card border border-border rounded-[2px] overflow-hidden flex flex-col"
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
              {translateSource(demo.title)}
            </h2>
          </div>
          <p className="text-[12px] text-muted-foreground truncate">
            {translateSource(demo.subtitle)}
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
            style={{ color: isProtected ? accent.text : '#dc2626' }}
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
              style={{ color: isProtected ? accent.text : '#dc2626' }}
            >
              dstack TEE
            </div>
            <div className="text-[10px] text-muted-foreground">
              {isProtected
                ? translateSource('Protection active · click to compare')
                : translateSource('Disabled · click to re-enable')}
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
            {translateSource('active edge')}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-muted-foreground/40" />
            {translateSource('inactive')}
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="inline-block h-px w-3 border-t border-dashed"
              style={{ borderColor: accent.ring }}
            />
            {translateSource('new in step')}
          </span>
        </div>
        <span>
          {translateSource('step')} {currentStep + 1} {translateSource('of')}{' '}
          {demo.steps.length} · {translateSource('scroll-aware')}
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
                {translateSource('Step')} {currentStep + 1} / {demo.steps.length}
              </span>
            </div>
            <h3 className="font-display text-[20px] font-semibold text-foreground leading-tight">
              {!isProtected && step.titleUnprotected
                ? translateSource(step.titleUnprotected)
                : translateSource(step.title)}
            </h3>
            <p className="text-[14px] text-muted-foreground mt-3 leading-7">
              {!isProtected && step.descriptionUnprotected
                ? translateSource(step.descriptionUnprotected)
                : translateSource(step.description)}
            </p>
            <div
              className="mt-4 px-3.5 py-2.5 rounded-[4px] border text-[13px] leading-6"
              style={{
                background: isProtected ? accent.soft : 'rgba(239,68,68,0.08)',
                borderColor: isProtected
                  ? accent.ring + '30'
                  : 'rgba(239,68,68,0.25)',
                color: isProtected ? accent.text : '#dc2626',
              }}
            >
              <span className="font-semibold">
                {isProtected
                  ? translateSource('With dstack: ')
                  : translateSource('Without dstack: ')}
              </span>
              <span
                className={
                  isProtected
                    ? 'text-foreground/80'
                    : 'text-destructive'
                }
              >
                {isProtected
                  ? translateSource(step.withConfidentialAI)
                  : translateSource(step.withoutConfidentialAI)}
              </span>
            </div>
          </div>

          <div className="border-t border-border px-5 py-3 flex items-center gap-2">
            <button
              onClick={reset}
              disabled={currentStep === 0}
              className="px-2.5 py-1 rounded-[4px] border border-border text-[11px] text-muted-foreground hover:bg-muted transition disabled:opacity-30"
            >
              {translateSource('Reset')}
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
              {translateSource('Prev')}
            </button>
            <button
              onClick={next}
              disabled={currentStep === demo.steps.length - 1}
              className="px-3 py-1 rounded-[4px] text-[11px] font-semibold transition disabled:opacity-30"
              style={{ background: accent.ring, color: '#ffffff' }}
            >
              {translateSource('Next')}
            </button>
          </div>
        </div>

        <div
          ref={flowContainerRef}
          className="relative bg-background min-h-[460px] h-full w-full hidden lg:block"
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
