// Inline line-icon set for PipelineVisual stages and UseCaseGrid mini diagrams.
// 22×22 viewBox, currentColor stroke, ~1.5 stroke width.
// Keep additions minimal — these need to read at 14×14 inside circles too.

const S = { stroke: 'currentColor', strokeWidth: 1.5, fill: 'none' } as const

export function VerifyShield() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <path
        d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z"
        strokeLinejoin="round"
      />
      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function TwoLocks() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <rect x="2" y="11" width="9" height="9" />
      <path d="M4 11V8a3 3 0 016 0v3" strokeLinecap="round" />
      <rect x="13" y="11" width="9" height="9" />
      <path d="M15 11V8a3 3 0 016 0v3" strokeLinecap="round" />
    </svg>
  )
}

export function CpuGpu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <rect x="3" y="3" width="9" height="9" />
      <rect x="12" y="12" width="9" height="9" />
      <path d="M5 5h5M5 7h3M14 14h5M14 16h3" strokeLinecap="round" />
    </svg>
  )
}

export function SignedDoc() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <rect x="4" y="3" width="13" height="18" />
      <path d="M8 8h8M8 12h6" strokeLinecap="round" />
      <circle cx="17" cy="17" r="4" />
      <path d="M15.5 17l1 1 2-2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function NoLog() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 5l18 14" strokeLinecap="round" />
    </svg>
  )
}

export function MultiOwner() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <rect x="3" y="3" width="8" height="8" />
      <rect x="13" y="3" width="8" height="8" />
      <rect x="3" y="13" width="8" height="8" />
      <path
        d="M16 17l1.5 1.5L21 15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function MultiSig() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <rect x="3" y="6" width="18" height="14" />
      <path
        d="M7 13l1.5 1.5L11 12M13 13l1.5 1.5L17 12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M3 9h18" />
    </svg>
  )
}

export function ReproducibleBuild() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <path d="M12 2L4 6v10l8 4 8-4V6l-8-4z" strokeLinejoin="round" />
      <path d="M4 6l8 4 8-4M12 10v10" strokeLinejoin="round" />
    </svg>
  )
}

export function RecipeSeal() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <rect x="3" y="3" width="14" height="18" />
      <path d="M6 8h8M6 12h8M6 16h6" strokeLinecap="round" />
      <circle cx="18" cy="18" r="3.5" />
      <path d="M16.5 18l1 1 2-2" strokeLinecap="round" />
    </svg>
  )
}

export function KeyDerive() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <circle cx="8" cy="13" r="4" />
      <path d="M11 13h10M17 13v3M21 13v2" strokeLinecap="round" />
    </svg>
  )
}

export function KillSwitch() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5" strokeLinecap="round" />
      <path d="M8 8a6 6 0 108 0" strokeLinecap="round" />
    </svg>
  )
}

export function AttestedLaunch() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <path
        d="M14 4l6 6c-2 5-6 9-11 11l-3-3c2-5 6-9 11-14h-3z"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="10" r="2" />
    </svg>
  )
}

export function Vault() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <rect x="3" y="4" width="18" height="16" />
      <circle cx="14" cy="12" r="3" />
      <path d="M14 9V6M14 18v-3M11 12H8M20 12h-3" strokeLinecap="round" />
    </svg>
  )
}

export function Handshake() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <path d="M3 12l4-4 4 4 3-3 7 7" strokeLinejoin="round" />
      <path d="M3 12l4 4M21 16l-4 4" strokeLinejoin="round" />
    </svg>
  )
}

export function BoundedOutbound() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <path d="M3 3h12v12H3z" strokeDasharray="2 2" />
      <path
        d="M11 8h10M17 4l4 4-4 4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SignedLog() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <path d="M4 5h12M4 9h10M4 13h12M4 17h8" strokeLinecap="round" />
      <circle cx="19" cy="17" r="3" />
      <path d="M17.5 17l1 1 2-2" strokeLinecap="round" />
    </svg>
  )
}

export function LockedData() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6" />
      <path d="M4 12v4c0 1.7 3.6 3 8 3" />
      <rect x="14" y="14" width="7" height="6" />
      <path d="M16 14v-2a2 2 0 014 0v2" strokeLinecap="round" />
    </svg>
  )
}

export function ComputeArrow() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <rect x="14" y="8" width="7" height="8" />
      <path
        d="M3 12h11M11 9l3 3-3 3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SignedAggregate() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <path
        d="M4 19V13M9 19V9M14 19v-3"
        strokeLinecap="round"
        strokeWidth="2"
      />
      <circle cx="19" cy="17" r="3" />
      <path d="M17.5 17l1 1 2-2" strokeLinecap="round" />
    </svg>
  )
}
