'use client'

import type { CSSProperties, ReactNode } from 'react'

// Shared Exa typography scope for V3 product pages.
// Wrap a route's content in <ExaSurface> to opt into the editorial type system
// (ABCArizonaFlare display, ABCDiatype body, SuisseIntlMono mono) — the same
// system the home/confidential-vm/dstack pages use. This avoids duplicating
// font-face declarations and class definitions in every route.

const exaTypeVars = {
  fontFamily: 'var(--exa-body)',
  '--exa-heading': '"ABCArizonaFlare", Georgia, serif',
  '--exa-body': '"ABCDiatype", "Trebuchet MS", sans-serif',
  '--exa-ui': '"ABCDiatype", "Trebuchet MS", sans-serif',
  '--exa-mono': '"SuisseIntlMono", "SFMono-Regular", Consolas, monospace',
} as CSSProperties

export function ExaFontStyles() {
  return (
    <style>{`
      @font-face {
        font-family: 'ABCArizonaFlare';
        src: url('/fonts/exa/ABCArizonaFlare-Regular.woff2') format('woff2');
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }

      @font-face {
        font-family: 'ABCDiatype';
        src: url('/fonts/exa/ABCDiatype-Regular.woff2') format('woff2');
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }

      @font-face {
        font-family: 'SuisseIntlMono';
        src: url('/fonts/exa/SuisseIntlMono-Regular-WebTrial.woff2') format('woff2');
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }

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

      .exa-surface .font-mono,
      .exa-surface pre,
      .exa-surface code {
        font-family: var(--exa-mono);
        font-weight: 400;
      }

      @media (max-width: 639px) {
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
          box-shadow: 0 0 0 6px rgba(197, 255, 46, 0.35),
            0 0 24px rgba(197, 255, 46, 0.45);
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

      .exa-surface .exa-active-node {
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
        .exa-surface .exa-active-node,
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
