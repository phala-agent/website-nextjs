import { demoMono, typeVars } from './data'
import type { Model } from '@/lib/ai-models'
import { fetchAiModels } from '@/lib/ai-models'
import { ComplianceSection } from './compliance-section'
import { FAQSection } from './faq-section'
import { FeatureShowcases } from './feature-showcases'
import { FinalCTASection } from './final-cta-section'
import { HeroSection } from './hero-section'
import { LogoBand } from './logo-band'
import { PlatformSection } from './platform-section'
import { ProductSection } from './product-section'
import { ScaleSection } from './scale-section'
import { SuccessSection } from './success-section'

export { dynamic, metadata } from './data'

export default async function LandingPageContent({
  models,
}: {
  models?: Model[]
} = {}) {
  const modelRows = models ?? (await fetchAiModels(12))

  return (
    <main
      className={`${demoMono.variable} min-h-screen bg-background text-foreground`}
      style={typeVars}
    >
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

        main {
          font-family: var(--demo-body);
          font-weight: 400;
          line-height: 1.4;
        }

        main a,
        main button {
          font-family: var(--demo-ui);
          font-weight: 500;
        }

        .demo-sans {
          font-family: var(--demo-body);
          font-weight: 400;
        }

        .demo-heading {
          font-family: var(--demo-heading);
          font-weight: 400;
          letter-spacing: 0;
          line-height: 1.125;
        }

        .demo-section-title {
          font-size: clamp(32px, 3.6vw, 48px);
          line-height: 1.125;
        }

        .demo-copy {
          font-family: var(--demo-body);
          font-weight: 400;
          line-height: 1.4;
        }

        .demo-mono {
          font-family: var(--demo-mono);
          font-weight: 400;
        }

        @keyframes request-flow {
          0% { transform: translateX(-178px) scale(.86); opacity: 0; }
          16% { opacity: 1; }
          46% { transform: translateX(0) scale(1); opacity: 1; }
          64%, 100% { transform: translateX(0) scale(.78); opacity: 0; }
        }

        @keyframes proof-flow {
          0%, 52% { transform: translateX(0) scale(.8); opacity: 0; }
          66% { opacity: 1; }
          100% { transform: translateX(184px) scale(1); opacity: 1; }
        }

        @keyframes seal-runtime {
          0%, 34% { background: white; box-shadow: inset 0 0 0 1px var(--border); }
          48%, 84% { background: var(--base-950); box-shadow: inset 0 0 0 1px var(--primary); }
          100% { background: white; box-shadow: inset 0 0 0 1px var(--border); }
        }

        @keyframes mask-data {
          0%, 32% { opacity: 1; filter: blur(0); }
          46%, 82% { opacity: .35; filter: blur(4px); }
          100% { opacity: 1; filter: blur(0); }
        }

        @keyframes stamp-proof {
          0%, 56% { opacity: 0; transform: scale(.9); }
          68%, 100% { opacity: 1; transform: scale(1); }
        }

        @keyframes quiet-pulse {
          0%, 100% { opacity: .34; }
          50% { opacity: .9; }
        }

        @keyframes proof-check {
          0%, 38% { transform: translateX(0); opacity: .28; }
          56%, 100% { transform: translateX(188px); opacity: 1; }
        }

        @keyframes proof-reveal {
          0%, 44% { opacity: 0; transform: translateY(6px); }
          62%, 100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes square-in {
          0% { opacity: 0; transform: scale(.72); }
          100% { opacity: 1; transform: scale(1); }
        }

        @keyframes signal-in {
          0% { transform: translateX(-140px); opacity: 0; }
          18% { opacity: 1; }
          54% { transform: translateX(0); opacity: 1; }
          70%, 100% { transform: translateX(0) scale(.45); opacity: 0; }
        }

        @keyframes signal-out {
          0%, 48% { transform: translateX(0) scale(.45); opacity: 0; }
          62% { opacity: 1; }
          100% { transform: translateX(142px) scale(1); opacity: 1; }
        }

        @keyframes core-glow {
          0%, 100% { box-shadow: inset 0 0 0 1px var(--border), 0 0 0 0 color-mix(in oklab, var(--primary) 0%, transparent); }
          48%, 72% { box-shadow: inset 0 0 0 1px var(--primary), 0 0 0 18px color-mix(in oklab, var(--primary) 18%, transparent); }
        }

        @keyframes proof-ring {
          0%, 48% { transform: scale(.78); opacity: 0; }
          68%, 100% { transform: scale(1); opacity: 1; }
        }

        @keyframes graph-rise {
          0% { transform: scaleX(.08); opacity: .45; }
          100% { transform: scaleX(1); opacity: 1; }
        }

        @keyframes model-stream {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes particle-field {
          0%, 100% { transform: translate3d(0, 0, 0) scale(.8); opacity: .28; }
          50% { transform: translate3d(var(--x), var(--y), 0) scale(1); opacity: .9; }
        }

        @keyframes pane-shift {
          0%, 100% { transform: translateY(0) skewY(-4deg); }
          50% { transform: translateY(-10px) skewY(-4deg); }
        }

        @keyframes line-reveal {
          0%, 100% { transform: scaleX(.18); opacity: .35; }
          50% { transform: scaleX(1); opacity: 1; }
        }

        @keyframes workload-lane {
          0% { transform: translateX(-22%); opacity: 0; }
          14% { opacity: 1; }
          58% { transform: translateX(48%); opacity: 1; }
          74%, 100% { transform: translateX(48%) scale(.55); opacity: 0; }
        }

        @keyframes trust-machine {
          0%, 100% { background: var(--card); }
          45%, 76% { background: var(--base-950); }
        }

        @keyframes proof-dot {
          0%, 45% { opacity: 0; transform: translateX(0) scale(.6); }
          68%, 100% { opacity: 1; transform: translateX(128px) scale(1); }
        }

        @keyframes gear-rotate-cw {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes gear-rotate-ccw {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }

        @keyframes proof-token {
          0%, 58% { opacity: 0; transform: translate(0, 0) scale(.72); }
          70% { opacity: 1; transform: translate(18px, -10px) scale(1); }
          100% { opacity: 1; transform: translate(108px, -58px) scale(1); }
        }

        @keyframes proof-card-one {
          0%, 8% { opacity: 0; transform: translateY(10px); }
          14%, 30% { opacity: 1; transform: translateY(0); }
          38%, 100% { opacity: 0; transform: translateY(-8px); }
        }

        @keyframes terminal-print {
          0%, 18% { opacity: 0; transform: translateY(8px); }
          28%, 100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes proof-flash {
          0%, 60% { opacity: 0; transform: scale(.84); }
          72%, 100% { opacity: 1; transform: scale(1); }
        }

        @keyframes room-line {
          0%, 100% { opacity: .22; }
          50% { opacity: .72; }
        }

        @keyframes workload-packet {
          0% { opacity: 0; transform: translateX(-72px) scale(.72); }
          16% { opacity: 1; }
          58% { opacity: 1; transform: translateX(170px) scale(1); }
          72%, 100% { opacity: 0; transform: translateX(170px) scale(.64); }
        }

        @keyframes trust-step-1 {
          0%, 30% { background: color-mix(in oklab, var(--primary) 18%, var(--card)); border-color: var(--primary); }
          40%, 100% { background: var(--card); border-color: var(--border); }
        }

        @keyframes trust-step-2 {
          0%, 30% { background: var(--card); border-color: var(--border); }
          34%, 64% { background: color-mix(in oklab, var(--primary) 18%, var(--card)); border-color: var(--primary); }
          74%, 100% { background: var(--card); border-color: var(--border); }
        }

        @keyframes trust-step-3 {
          0%, 66% { background: var(--card); border-color: var(--border); }
          70%, 100% { background: color-mix(in oklab, var(--primary) 18%, var(--card)); border-color: var(--primary); }
        }

        @keyframes product-proof-pulse {
          0% { transform: translateX(-24%) scaleX(.7); opacity: 0; }
          18% { opacity: 1; }
          72% { opacity: 1; }
          100% { transform: translateX(124%) scaleX(1); opacity: 0; }
        }

        @keyframes proof-rail-pulse {
          0% { transform: translateX(-18%); opacity: 0; }
          16% { opacity: 1; }
          78% { opacity: 1; }
          100% { transform: translateX(112%); opacity: 0; }
        }

        @keyframes metric-rail-grow {
          0% { transform: scaleX(.08); opacity: .35; }
          100% { transform: scaleX(var(--w)); opacity: 1; }
        }

        @keyframes verification-card {
          0% { transform: translateY(10px); opacity: 0; }
          28%, 100% { transform: translateY(0); opacity: 1; }
        }

        @keyframes vibe-step-1 {
          0%, 30% { background: color-mix(in oklab, var(--primary) 22%, white); border-color: var(--primary); }
          38%, 100% { background: white; border-color: rgba(10,12,8,.12); }
        }

        @keyframes vibe-step-2 {
          0%, 30% { background: white; border-color: rgba(10,12,8,.12); }
          34%, 64% { background: color-mix(in oklab, var(--primary) 22%, white); border-color: var(--primary); }
          72%, 100% { background: white; border-color: rgba(10,12,8,.12); }
        }

        @keyframes vibe-step-3 {
          0%, 64% { background: white; border-color: rgba(10,12,8,.12); }
          68%, 96% { background: color-mix(in oklab, var(--primary) 22%, white); border-color: var(--primary); }
          100% { background: white; border-color: rgba(10,12,8,.12); }
        }

        @keyframes vibe-terminal-line {
          0%, 8% { opacity: 0; transform: translateY(6px); }
          14%, 82% { opacity: 1; transform: translateY(0); }
          100% { opacity: .22; transform: translateY(0); }
        }

        @keyframes radar-fill {
          0%, 100% { transform: scale(.96); opacity: .58; }
          50% { transform: scale(1.015); opacity: .86; }
        }

        @keyframes vibe-cursor {
          0%, 48% { opacity: 1; }
          49%, 100% { opacity: .18; }
        }

        .request-flow { animation: request-flow 4.8s cubic-bezier(.2,.72,.2,1) infinite; }
        .proof-flow { animation: proof-flow 4.8s cubic-bezier(.2,.72,.2,1) infinite; }
        .seal-runtime { animation: seal-runtime 4.8s ease-in-out infinite; }
        .mask-data { animation: mask-data 4.8s ease-in-out infinite; }
        .stamp-proof { animation: stamp-proof 4.8s ease-out infinite; }
        .quiet-pulse { animation: quiet-pulse 4.8s ease-in-out infinite; }
        .proof-check { animation: proof-check 3.8s cubic-bezier(.2,.72,.2,1) infinite; }
        .proof-reveal { animation: proof-reveal 3.8s ease-out infinite; }
        .square-in {
          animation: square-in .42s ease-out both;
          animation-delay: calc(var(--i) * 40ms);
        }
        .signal-in { animation: signal-in 4.8s cubic-bezier(.2,.72,.2,1) infinite; }
        .signal-out { animation: signal-out 4.8s cubic-bezier(.2,.72,.2,1) infinite; }
        .core-glow { animation: core-glow 4.8s ease-in-out infinite; }
        .proof-ring { animation: proof-ring 4.8s ease-out infinite; }
        .graph-rise {
          animation: graph-rise 1.1s cubic-bezier(.2,.72,.2,1) both;
          animation-delay: calc(var(--i) * 120ms);
          transform-origin: left;
        }
        .model-stream { animation: model-stream 22s linear infinite; }
        .particle-field {
          animation: particle-field 5.6s ease-in-out infinite;
          animation-delay: calc(var(--i) * 65ms);
        }
        .pane-shift { animation: pane-shift 5s ease-in-out infinite; }
        .line-reveal {
          animation: line-reveal 4.2s ease-in-out infinite;
          animation-delay: calc(var(--i) * 160ms);
          transform-origin: left;
        }
        .workload-lane {
          animation: workload-lane 4.8s cubic-bezier(.2,.72,.2,1) infinite;
          animation-delay: calc(var(--i) * 180ms);
        }
        .trust-machine {
          animation: trust-machine 4.8s ease-in-out infinite;
          animation-delay: calc(var(--i) * 70ms);
        }
        .proof-dot {
          animation: proof-dot 4.8s cubic-bezier(.2,.72,.2,1) infinite;
          animation-delay: calc(var(--i) * 120ms);
        }
        .gear-spin {
          animation: gear-rotate-cw 22s linear infinite;
          animation-delay: var(--gear-delay, 0ms);
          transform-box: fill-box;
          transform-origin: center;
        }
        .gear-spin-reverse {
          animation: gear-rotate-ccw 22s linear infinite;
          animation-delay: var(--gear-delay, 0ms);
          transform-box: fill-box;
          transform-origin: center;
        }
        .proof-token {
          animation: proof-token 6.2s cubic-bezier(.2,.72,.2,1) infinite;
        }
        .proof-flash { animation: proof-flash 6.2s ease-out infinite; }
        .room-line {
          animation: room-line 6.2s ease-in-out infinite;
          animation-delay: calc(var(--i) * 180ms);
        }
        .workload-packet {
          animation: workload-packet 10.8s cubic-bezier(.2,.72,.2,1) infinite;
          animation-delay: calc(var(--i) * 240ms);
        }
        .proof-card-one {
          animation: proof-card-one 12s ease-in-out infinite;
          animation-delay: calc(var(--i) * 4s);
        }
        .terminal-print {
          animation: terminal-print 6s ease-out infinite both;
          animation-delay: calc(var(--i) * 520ms);
        }
        .trust-highlight-0 { animation: trust-step-1 5.4s ease-in-out infinite; }
        .trust-highlight-1 { animation: trust-step-2 5.4s ease-in-out infinite; }
        .trust-highlight-2 { animation: trust-step-3 5.4s ease-in-out infinite; }
        .product-proof-pulse { animation: product-proof-pulse 4.8s cubic-bezier(.2,.72,.2,1) infinite; }
        .proof-rail-pulse {
          animation: proof-rail-pulse 5.6s cubic-bezier(.2,.72,.2,1) infinite;
          animation-delay: calc(var(--i) * 520ms);
        }
        .metric-rail-grow {
          animation: metric-rail-grow 1.4s cubic-bezier(.2,.72,.2,1) both;
          animation-delay: calc(var(--i) * 120ms);
          transform-origin: left;
        }
        .verification-card {
          animation: verification-card 3.8s ease-in-out infinite;
          animation-delay: calc(var(--i) * 130ms);
        }
        .vibe-step-1 { animation: vibe-step-1 9.2s ease-in-out infinite; }
        .vibe-step-2 { animation: vibe-step-2 9.2s ease-in-out infinite; }
        .vibe-step-3 { animation: vibe-step-3 9.2s ease-in-out infinite; }
        .vibe-terminal-line {
          animation: vibe-terminal-line 9.2s ease-in-out infinite both;
          animation-delay: calc(var(--i) * 520ms);
        }
        .radar-fill {
          animation: radar-fill 4.8s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
        .vibe-cursor { animation: vibe-cursor .9s steps(2, end) infinite; }

      `}</style>

      <HeroSection />
      <FeatureShowcases />
      <LogoBand />
      <ProductSection models={modelRows} />
      <PlatformSection />
      <ScaleSection />
      <SuccessSection />
      <ComplianceSection />
      <FAQSection />
      <FinalCTASection />
    </main>
  )
}
