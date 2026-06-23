'use client'

import type { CSSProperties, ReactNode } from 'react'

// Shared Exa typography scope for V3 product pages.
// Wrap a route's content in <ExaSurface> to opt into the editorial type system
// through the global V3 font tokens. This keeps page typography consistent.

const exaTypeVars = {
  fontFamily: 'var(--exa-body)',
  '--exa-heading': 'var(--v3-heading)',
  '--exa-body': 'var(--v3-body)',
  '--exa-ui': 'var(--v3-ui)',
  '--exa-label': 'var(--v3-label)',
  '--exa-mono': 'var(--v3-mono)',
} as CSSProperties

export function ExaFontStyles() {
  return (
    <style>{`
      .exa-surface {
        font-family: var(--exa-body);
        font-weight: 400;
        line-height: 1.4;
        --font-display: var(--exa-heading);
      }

      .exa-surface * {
        min-width: 0;
      }

      .exa-surface .container {
        width: 100%;
        max-width: min(100vw, 1440px);
        box-sizing: border-box;
      }

      .exa-surface .container.max-w-7xl {
        max-width: min(100vw, 80rem);
      }

      .exa-surface h1,
      .exa-surface h2,
      .exa-surface .font-display {
        font-family: var(--exa-heading);
        font-weight: 400;
        letter-spacing: 0;
      }

      .exa-surface h3,
      .exa-surface p,
      .exa-surface a,
      .exa-surface button {
        font-family: var(--exa-ui);
        font-weight: 400;
        overflow-wrap: break-word;
      }

      .exa-surface .exa-kicker {
        color: hsl(var(--muted-foreground));
        font-size: 14px;
        line-height: 1.2;
      }

      .exa-surface .exa-section-title {
        font-family: var(--exa-heading);
        font-size: clamp(30px, 2.8vw, 46px);
        line-height: 1.08;
        letter-spacing: 0;
      }

      .exa-surface .exa-hero-claim {
        font-family: var(--exa-heading);
        font-weight: 400;
        letter-spacing: 0;
        font-size: 38px;
        line-height: 0.98;
      }

      @media (min-width: 640px) {
        .exa-surface .exa-hero-claim {
          font-size: 68px;
        }
      }

      @media (min-width: 1024px) {
        .exa-surface .exa-hero-claim {
          font-size: 76px;
        }
      }

      .exa-surface .exa-blog-index-title {
        font-family: var(--exa-heading);
        font-weight: 400;
        letter-spacing: 0;
        font-size: clamp(40px, 5vw, 58px);
        line-height: 1.05;
      }

      .exa-surface .exa-blog-feature-title {
        font-family: var(--exa-heading);
        font-weight: 400;
        letter-spacing: 0;
        font-size: clamp(28px, 3vw, 40px);
        line-height: 1.08;
      }

      .exa-surface .exa-blog-card-title {
        font-family: var(--exa-ui);
        font-size: 18px;
        font-weight: 500;
        line-height: 1.35;
        letter-spacing: 0;
      }

      .exa-surface .exa-blog-detail-title {
        font-family: var(--exa-heading);
        font-weight: 400;
        letter-spacing: 0;
        font-size: clamp(31px, 4.2vw, 46px);
        line-height: 1.1;
      }

      .exa-surface .exa-blog-prose {
        font-family: var(--exa-ui);
      }

      .exa-surface .exa-blog-prose p,
      .exa-surface .exa-blog-prose li {
        font-size: 18px;
        line-height: 1.55;
      }

      .exa-surface .exa-blog-prose h2 {
        font-family: var(--exa-heading);
        font-size: clamp(28px, 3vw, 36px);
        line-height: 1.12;
        font-weight: 400;
      }

      .exa-surface .font-mono,
      .exa-surface .font-label {
        font-family: var(--exa-label);
        font-weight: 400;
      }

      .exa-surface pre,
      .exa-surface code {
        font-family: var(--exa-mono);
        font-weight: 400;
      }

      @media (max-width: 639px) {
        .exa-surface .exa-hero-claim {
          font-size: 31px;
          line-height: 1.2;
        }

        .exa-surface .exa-section-title {
          font-size: 30px;
          line-height: 1.08;
        }
      }

      /* Shared motion primitives for product diagrams */
      @keyframes exa-proof-pulse {
        0%, 100% { opacity: 0.45; transform: scaleX(0.18); }
        45%, 60% { opacity: 1; transform: scaleX(1); }
      }

      @keyframes exa-node-glow {
        0%, 100% {
          box-shadow: 0 0 0 0 rgba(197, 255, 46, 0);
        }
        50% {
          box-shadow: 0 0 0 4px rgba(197, 255, 46, 0.35),
            0 0 18px rgba(197, 255, 46, 0.35);
        }
      }

      @keyframes exa-status-blink {
        0%, 100% { opacity: 0.45; }
        50% { opacity: 1; }
      }

      @keyframes exa-cell-rise {
        0% { opacity: 0; transform: translateY(8px); }
        100% { opacity: 1; transform: translateY(0); }
      }

      @keyframes exa-meter-fill {
        0% { transform: scaleX(0); }
        100% { transform: scaleX(var(--meter, 1)); }
      }

      @keyframes exa-shimmer {
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
      }

      @keyframes exa-trace {
        0% { stroke-dashoffset: 100%; opacity: 0; }
        20% { opacity: 1; }
        100% { stroke-dashoffset: 0; opacity: 1; }
      }

      /* Apply the active-node glow to the inner card itself, NOT the React
       * Flow wrapper — the wrapper is sized by NODE_DIMS (often larger than
       * the card content), which made the glow look like a separate frame
       * around empty space. Targeting .flow-node-card keeps the ring tight. */
      .exa-surface .exa-active-node .flow-node-card {
        animation: exa-node-glow 2.4s ease-in-out infinite;
      }

      .exa-surface .exa-status-dot {
        animation: exa-status-blink 1.4s ease-in-out infinite;
      }

      .exa-surface .exa-cell-rise {
        animation: exa-cell-rise 0.6s ease-out both;
        animation-delay: calc(var(--i, 0) * 80ms);
      }

      .exa-surface .exa-meter {
        transform-origin: left;
        animation: exa-meter-fill 1.4s ease-out both;
        animation-delay: calc(var(--i, 0) * 120ms);
      }

      .exa-surface .exa-trace {
        stroke-dasharray: 1000;
        stroke-dashoffset: 1000;
        animation: exa-trace 2s ease-out 0.2s both;
      }

      .exa-surface .exa-shimmer {
        background: linear-gradient(
          90deg,
          transparent 0%,
          rgba(197, 255, 46, 0.18) 50%,
          transparent 100%
        );
        background-size: 200% 100%;
        animation: exa-shimmer 2.6s linear infinite;
      }

      @media (prefers-reduced-motion: reduce) {
        .exa-surface .exa-active-node .flow-node-card,
        .exa-surface .exa-status-dot,
        .exa-surface .exa-cell-rise,
        .exa-surface .exa-meter,
        .exa-surface .exa-trace,
        .exa-surface .exa-shimmer {
          animation: none;
        }
      }
    `}</style>
  )
}

export function ExaSurface({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <>
      <ExaFontStyles />
      <div className={`exa-surface ${className}`} style={exaTypeVars}>
        {children}
      </div>
    </>
  )
}
