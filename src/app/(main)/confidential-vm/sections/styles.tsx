'use client'

import type { CSSProperties } from 'react'

export const cvmTypeVars = {
  fontFamily: 'var(--cvm-body)',
  '--cvm-heading': '"ABCArizonaFlare", Georgia, serif',
  '--cvm-body': '"ABCDiatype", "Trebuchet MS", sans-serif',
  '--cvm-ui': '"ABCDiatype", "Trebuchet MS", sans-serif',
  '--cvm-mono': '"SuisseIntlMono", "SFMono-Regular", Consolas, monospace',
} as CSSProperties

export function CvmFontStyles() {
  return (
    <style>{`
      @property --trust-progress {
        syntax: '<integer>';
        initial-value: 0;
        inherits: false;
      }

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

      .cvm-exa {
        font-family: var(--cvm-body);
        font-weight: 400;
        line-height: 1.4;
        overflow-x: hidden;
      }

      .cvm-exa * {
        min-width: 0;
      }

      .cvm-exa .container {
        width: 100%;
        max-width: min(100vw, 1440px);
        box-sizing: border-box;
      }

      .cvm-exa .container.max-w-7xl {
        max-width: min(100vw, 80rem);
      }

      .cvm-exa .font-display,
      .cvm-exa h1,
      .cvm-exa h2 {
        font-family: var(--cvm-heading);
        font-weight: 400;
        letter-spacing: 0;
      }

      .cvm-exa h3,
      .cvm-exa p,
      .cvm-exa a,
      .cvm-exa button {
        font-family: var(--cvm-ui);
        font-weight: 400;
        overflow-wrap: break-word;
      }

      .cvm-exa .cvm-kicker {
        color: hsl(var(--muted-foreground));
        font-size: 14px;
        line-height: 1.2;
      }

      .cvm-exa .cvm-section-title {
        font-family: var(--cvm-heading);
        font-size: clamp(30px, 2.8vw, 46px);
        line-height: 1.08;
        letter-spacing: 0;
      }

      .cvm-exa .cvm-panel {
        border: 1px solid hsl(var(--border));
        background: hsl(var(--background));
        box-shadow: none;
      }

      .cvm-exa .font-mono,
      .cvm-exa pre,
      .cvm-exa code {
        font-family: var(--cvm-mono);
        font-weight: 400;
      }

      .cvm-exa .trust-count {
        animation: trust-count 4.8s ease-in-out infinite;
        counter-reset: trust var(--trust-progress);
      }

      .cvm-exa .trust-count::after {
        content: counter(trust);
      }

      @keyframes trust-count {
        0%, 12% { --trust-progress: 0; }
        36%, 54% { --trust-progress: 38; }
        78%, 100% { --trust-progress: 100; }
      }

      .cvm-exa .terminal-line {
        opacity: 0;
        transform: translateY(4px);
        animation: terminal-line-reveal 12s linear infinite;
        animation-delay: calc(var(--line) * 720ms);
      }

      .cvm-exa .terminal-line .terminal-text {
        display: inline-block;
        max-width: calc(100% - 56px);
        overflow: hidden;
        vertical-align: top;
        white-space: nowrap;
        animation: terminal-type 12s steps(76, end) infinite;
        animation-delay: calc(var(--line) * 720ms);
      }

      @keyframes terminal-line-reveal {
        0%, 4% { opacity: 0; transform: translateY(4px); }
        7%, 82% { opacity: 1; transform: translateY(0); }
        92%, 100% { opacity: 0; transform: translateY(0); }
      }

      @keyframes terminal-type {
        0%, 5% { width: 0; }
        19%, 86% { width: 100%; }
        92%, 100% { width: 0; }
      }

      .cvm-exa .proof-pulse {
        animation: proof-pulse 4.8s ease-in-out infinite;
      }

      @keyframes proof-pulse {
        0%, 100% { transform: scaleX(.18); opacity: .42; }
        42%, 60% { transform: scaleX(1); opacity: 1; }
      }

      .cvm-exa .proof-flow-node {
        animation: proof-flow-node 5.6s ease-in-out infinite;
        animation-delay: calc(var(--i) * 720ms);
      }

      @keyframes proof-flow-node {
        0%, 100% { opacity: .42; transform: translateY(0); }
        36%, 58% { opacity: 1; transform: translateY(-2px); }
      }

      .cvm-exa .chip-chain-node {
        offset-path: path("M 8 170 C 120 40, 210 310, 334 168 S 560 34, 684 172");
        offset-rotate: 0deg;
        animation: chip-chain-flow 11s ease-in-out infinite;
        animation-delay: calc(var(--i) * -930ms);
      }

      @keyframes chip-chain-flow {
        0%, 100% { offset-distance: calc(var(--i) * 14%); transform: translate(-50%, -50%) rotate(var(--r)); }
        50% { offset-distance: calc(var(--i) * 14% + 8%); transform: translate(-50%, -50%) rotate(calc(var(--r) + 3deg)); }
      }

      .cvm-exa .proof-snake {
        stroke-dasharray: 18 18;
        animation: proof-snake 3.8s linear infinite;
      }

      @keyframes proof-snake {
        to { stroke-dashoffset: -72; }
      }

      .cvm-exa .pretext-chip-segment {
        transform: translate(-50%, -50%) rotate(var(--r)) scale(var(--s));
        transition: opacity 120ms ease-out;
        transform-origin: center;
        will-change: left, top, transform;
      }

      .cvm-exa .pretext-word-token {
        transform: translate3d(var(--tx), var(--ty), 0);
        transition: transform 120ms ease-out, opacity 120ms ease-out;
        white-space: nowrap;
      }

      .cvm-exa .pretext-highlight-token {
        -webkit-box-decoration-break: clone;
        box-decoration-break: clone;
      }

      .cvm-exa .pretext-manifest-word {
        transition: background 180ms ease, color 180ms ease, box-shadow 180ms ease;
      }

      .cvm-exa .pretext-ghost-line {
        animation: pretext-drift 11s ease-in-out infinite;
        animation-delay: calc(var(--i) * -820ms);
      }

      @keyframes pretext-drift {
        0%, 100% { transform: translate3d(0, 0, 0); opacity: .22; }
        50% { transform: translate3d(var(--x), var(--y), 0); opacity: .42; }
      }

      @media (max-width: 639px) {
        .cvm-exa .cvm-section-title {
          font-size: 30px;
          line-height: 1.08;
        }

        .cvm-exa h1 {
          font-size: 38px;
        }

        .cvm-exa h1,
        .cvm-exa h2,
        .cvm-exa h3,
        .cvm-exa p,
        .cvm-exa pre {
          width: min(100%, calc(100vw - 72px)) !important;
          max-width: calc(100vw - 72px) !important;
        }

        .cvm-exa img,
        .cvm-exa svg,
        .cvm-exa canvas {
          max-width: 100%;
        }
      }
    `}</style>
  )
}
