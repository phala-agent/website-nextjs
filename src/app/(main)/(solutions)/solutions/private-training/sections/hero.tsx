'use client'

// Private Training hero. Right side: 6-party brain-assembly animation.
//   Phase 1 — matrix:   each party is a 4×4 square block of small boxes,
//                       laid out in a 3×2 grid, clearly separated.
//   Phase 2 — mixing:   all 96 boxes swarm to quasi-random points across
//                       the canvas (chaos).
//   Phase 3 — brain:    boxes converge into a brain silhouette (top-down
//                       view with longitudinal fissure between hemispheres).
// Loops with prefers-reduced-motion fallback.

import type { CSSProperties } from 'react'
import { ExternalLink } from 'lucide-react'

import { InlineAgentPromptButton } from '@/components/product/marketing'
import { useLocalizedHref, useSourceT } from '@/i18n/client'
import { TRAINING_RUN_PROMPT } from '@/lib/skills'

// Side-profile brain (24 × 14). Pixel-art lateral view facing left.
//   • rounded cortex on top
//   • frontal-lobe rounding into temporal lobe on the left
//   • cerebellum as a distinct bulge at lower-back, separated from cerebrum
//     by a clear notch (the . . . cluster in rows 9–11)
//   • brain stem trailing down at the bottom-centre
// Cell count = 216 to match 6 parties × 36 boxes.
const BRAIN = [
  '.........XXX............',
  '.......XXXXXXX..........',
  '.....XXXXXXXXXXXX.......',
  '...XXXXXXXXXXXXXXXX.....',
  '..XXXXXXXXXXXXXXXXXXX...',
  '.XXXXXXXXXXXXXXXXXXXXXX.',
  'XXXXXXXXXXXXXXXXXXXXXXXX',
  'XXXXXXXXXXXXXXXXXXXXXXXX',
  'XXXXXXXXXXXXXXXXXXXXXXXX',
  '.XXXXXXXXXXXXXXXXX.XXXXX',
  '.XXXXXXXXXXXXXXXX...XXXX',
  '..XXXXXXXXXXXX......XXX.',
  '....XXXXXXX.............',
  '......X.................',
]
const BRAIN_COLS = BRAIN[0].length // 24
const BRAIN_ROWS = BRAIN.length // 14

// 6 parties × 36 boxes per party = 216 boxes — matches brain cell count.
const PARTIES = 6
const BOXES_PER_PARTY = 36
const PARTY_SIDE = 6 // 6×6 grid per party
const TOTAL_BOXES = PARTIES * BOXES_PER_PARTY // 216

// Canvas coordinate space — the visual size is set by the card's max-width
// at render time; these are internal coords for box positioning.
const CELL = 16 // size of one box slot
const BOX = 15 // visual square — 1px gap so cells read individually
const CANVAS_W = 600
const CANVAS_H = 440

// Matrix layout: 3 cols × 2 rows of party squares.
const MATRIX_COLS = 3
const MATRIX_ROWS = 2
const MATRIX_GAP = 24 // gap between party squares
const SQUARE_SIDE = PARTY_SIDE * CELL // 6×6 boxes — fills the square densely
const MATRIX_W = MATRIX_COLS * SQUARE_SIDE + (MATRIX_COLS - 1) * MATRIX_GAP
const MATRIX_H = MATRIX_ROWS * SQUARE_SIDE + (MATRIX_ROWS - 1) * MATRIX_GAP
const MATRIX_OFFSET_X = (CANVAS_W - MATRIX_W) / 2
const MATRIX_OFFSET_Y = (CANVAS_H - MATRIX_H) / 2

// Brain offsets to centre the 15×9 grid on the canvas.
const BRAIN_W = BRAIN_COLS * CELL
const BRAIN_H = BRAIN_ROWS * CELL
const BRAIN_OFFSET_X = (CANVAS_W - BRAIN_W) / 2
const BRAIN_OFFSET_Y = (CANVAS_H - BRAIN_H) / 2

// Six theme colours
const COLORS = [
  '#c5ff2e', // primary lime
  '#7aaa00', // dark lime
  '#aabbff', // phala-blue-300
  '#8b9fe0', // phala-blue-400
  '#aabbff', // amber accent
  '#090b0a', // trust black
] as const

const PARTY_LABELS = [
  'Hospital A',
  'Hospital B',
  'Bank C',
  'Lab D',
  'Insurer E',
  'Research F',
] as const

// Build the brain cell list (row-major over the silhouette).
type Cell = { row: number; col: number }
const BRAIN_CELLS: Cell[] = (() => {
  const out: Cell[] = []
  BRAIN.forEach((line, row) => {
    line.split('').forEach((ch, col) => {
      if (ch === 'X') out.push({ row, col })
    })
  })
  return out
})()

// Deterministic mix: assign each brain cell to a party so colours
// interleave across the brain (not in vertical strips).
const CELL_TO_PARTY: number[] = BRAIN_CELLS.map((_, i) => (i * 7 + 1) % PARTIES)

// For each party, the list of brain-cell indices it owns. We iterate it in
// order so the kth box of party p maps to the kth brain cell of party p.
const PARTY_CELL_INDICES: number[][] = Array.from({ length: PARTIES }, () => [])
CELL_TO_PARTY.forEach((p, cellIdx) => PARTY_CELL_INDICES[p].push(cellIdx))

type BoxSpec = {
  party: number
  mx: number
  my: number
  bx: number
  by: number
}

const BOXES: BoxSpec[] = (() => {
  const out: BoxSpec[] = []
  for (let p = 0; p < PARTIES; p++) {
    const partyCol = p % MATRIX_COLS
    const partyRow = Math.floor(p / MATRIX_COLS)
    const sqX = MATRIX_OFFSET_X + partyCol * (SQUARE_SIDE + MATRIX_GAP)
    const sqY = MATRIX_OFFSET_Y + partyRow * (SQUARE_SIDE + MATRIX_GAP)
    for (let i = 0; i < BOXES_PER_PARTY; i++) {
      const ic = i % PARTY_SIDE
      const ir = Math.floor(i / PARTY_SIDE)
      const mx = sqX + ic * CELL
      const my = sqY + ir * CELL

      const cellIdx = PARTY_CELL_INDICES[p][i]
      const cell = BRAIN_CELLS[cellIdx]
      const bx = BRAIN_OFFSET_X + cell.col * CELL
      const by = BRAIN_OFFSET_Y + cell.row * CELL

      out.push({ party: p, mx, my, bx, by })
    }
  }
  return out
})()

function BrainAssembly() {
  const translateSource = useSourceT()

  return (
    <div className="relative w-full max-w-[600px] shrink-0 overflow-hidden border border-border bg-[#fbfcf8] shadow-none">
      {/* Header bar */}
      <div className="flex h-9 items-center justify-between border-black/10 border-b bg-white/70 px-4">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-red-400" />
          <span className="size-2 rounded-full bg-yellow-300" />
          <span className="size-2 rounded-full bg-green-400" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {translateSource('6 parties · 1 sealed model')}
        </span>
      </div>

      {/* Animation canvas — fixed aspect to match coordinate space */}
      <div
        className="relative w-full overflow-hidden bg-[linear-gradient(to_right,rgba(17,20,18,.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.04)_1px,transparent_1px)] bg-[size:21px_21px]"
        style={{ aspectRatio: `${CANVAS_W} / ${CANVAS_H}` }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,255,46,.12),transparent_55%)]" />

        {/* Coordinate stage that matches CANVAS_W × CANVAS_H */}
        <div
          className="absolute inset-0"
          style={
            {
              // Use viewport-relative scaling so px coords map cleanly
              // (the canvas already enforces aspect ratio).
            }
          }
        >
          {BOXES.map((b, i) => {
            // Stagger each box's start so the matrix dissolves in a wave
            // and the brain assembles in a flow — gives the "mixing" feel
            // without ever scattering through random positions.
            const animDelay = (b.party * 0.04 + (i % 7) * 0.06).toFixed(3)
            return (
              <span
                key={i}
                className="train-box absolute"
                style={
                  {
                    width: `${(BOX / CANVAS_W) * 100}%`,
                    height: `${(BOX / CANVAS_H) * 100}%`,
                    background: COLORS[b.party],
                    '--mx': `${(b.mx / CANVAS_W) * 100}%`,
                    '--my': `${(b.my / CANVAS_H) * 100}%`,
                    '--bx': `${(b.bx / CANVAS_W) * 100}%`,
                    '--by': `${(b.by / CANVAS_H) * 100}%`,
                    animationDelay: `${animDelay}s`,
                  } as CSSProperties
                }
              />
            )
          })}
        </div>

        {/* Party legend pinned to corners + edges */}
        <PartyChip i={0} className="absolute left-2 top-2" />
        <PartyChip i={1} className="absolute left-1/2 top-2 -translate-x-1/2" />
        <PartyChip i={2} className="absolute right-2 top-2" />
        <PartyChip i={3} className="absolute left-2 bottom-2" />
        <PartyChip
          i={4}
          className="absolute left-1/2 bottom-2 -translate-x-1/2"
        />
        <PartyChip i={5} className="absolute right-2 bottom-2" />
      </div>

      {/* Caption strip */}
      <div className="grid grid-cols-3 border-t border-border/60 bg-white/40 font-mono text-[9px] uppercase tracking-wider">
        <div className="border-r border-border/60 px-3 py-2 text-foreground">
          6 sealed parties
        </div>
        <div className="border-r border-border/60 px-3 py-2 text-center text-cyan-700">
          attested merge
        </div>
        <div className="px-3 py-2 text-right text-amber-700">
          1 signed model
        </div>
      </div>

      <style jsx>{`
        @keyframes train-cycle {
          0%, 22% {
            left: var(--mx);
            top: var(--my);
          }
          50%, 72% {
            left: var(--bx);
            top: var(--by);
          }
          100% {
            left: var(--mx);
            top: var(--my);
          }
        }
        .train-box {
          left: var(--mx);
          top: var(--my);
          animation: train-cycle 7s cubic-bezier(0.65, 0.05, 0.35, 1) infinite;
          will-change: left, top;
        }
        @media (prefers-reduced-motion: reduce) {
          .train-box {
            animation: none;
            left: var(--bx);
            top: var(--by);
          }
        }
      `}</style>
    </div>
  )
}

function PartyChip({ i, className = '' }: { i: number; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border bg-white/85  px-1.5 py-0.5 font-mono text-[9px] ${className}`}
      style={{ borderColor: `${COLORS[i]}80` }}
    >
      <span className="inline-block size-2" style={{ background: COLORS[i] }} />
      <span className="text-foreground">{PARTY_LABELS[i]}</span>
    </span>
  )
}

export function PrivateTrainingHero() {
  const translateSource = useSourceT()
  const localizedHref = useLocalizedHref()

  return (
    <section className="overflow-hidden border-border border-b bg-[#f7f8f3] pt-8 pb-10 md:pt-10 md:pb-14">
      <div className="container max-w-[1440px]">
        <div className="mx-auto flex max-w-[1180px] flex-col items-stretch gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="min-w-0">
            <p className="exa-kicker mb-4">
              {translateSource('Private Training')}
            </p>
            <h1 className="font-display max-w-2xl text-balance leading-[1.05] tracking-tight text-foreground text-[34px] sm:text-[44px] lg:text-[52px]">
              {translateSource('Train on data that never leaves the silo.')}
            </h1>
            <p className="mt-4 max-w-lg text-balance text-[16px] leading-[1.4] text-muted-foreground sm:text-[18px]">
              {translateSource(
                'SFT · DPO · RLHF · PEFT · continued pre-training. Your stack, sealed end-to-end. Signed manifest out, no logs by construction.',
              )}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <InlineAgentPromptButton prompt={TRAINING_RUN_PROMPT} />
              <a
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-border bg-card px-4 text-[15px] text-foreground transition hover:bg-muted"
                href="https://docs.phala.com/phala-cloud/confidential-ai/overview"
              target="_blank"
              rel="noopener noreferrer"
            >
                {translateSource('Read training docs')}
                <ExternalLink className="size-4" />
              </a>
              <a
                className="inline-flex h-11 items-center justify-center rounded-[4px] px-3 text-[15px] text-foreground transition hover:bg-muted"
                href={localizedHref('/contact')}
              >
                {translateSource('Talk to experts')}
              </a>
            </div>
          </div>
          <BrainAssembly />
        </div>
      </div>
    </section>
  )
}
