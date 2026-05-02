export function DstackFontStyles() {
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

      .dstack-v3 {
        background: #f7f8f3;
        color: #111412;
        font-family: var(--dstack-body);
        font-weight: 400;
        line-height: 1.4;
        overflow-x: hidden;
      }

      .dstack-v3 * {
        min-width: 0;
      }

      .dstack-v3 .dstack-heading,
      .dstack-v3 h1,
      .dstack-v3 h2 {
        font-family: var(--dstack-heading);
        font-weight: 400;
        letter-spacing: 0;
      }

      .dstack-v3 h3,
      .dstack-v3 p,
      .dstack-v3 a,
      .dstack-v3 button,
      .dstack-v3 span {
        font-family: var(--dstack-ui);
        font-weight: 400;
        overflow-wrap: break-word;
      }

      .dstack-v3 a,
      .dstack-v3 button {
        font-weight: 500;
      }

      .dstack-v3 .dstack-section-title {
        font-family: var(--dstack-heading);
        font-size: clamp(30px, 2.8vw, 46px);
        line-height: 1.08;
        letter-spacing: 0;
      }

      .dstack-v3 .dstack-panel {
        border: 1px solid hsl(var(--border));
        border-radius: 0;
        background: hsl(var(--background));
        box-shadow: none;
      }

      .dstack-v3 .font-mono,
      .dstack-v3 code,
      .dstack-v3 pre {
        font-family: var(--dstack-mono);
        font-weight: 400;
      }

      .dstack-v3 .dstack-grid {
        background-image:
          linear-gradient(to right, rgba(17, 20, 18, .055) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(17, 20, 18, .055) 1px, transparent 1px);
        background-size: 32px 32px;
      }
    `}</style>
  )
}
