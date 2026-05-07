'use client'

import { useCallback } from 'react'

import { cn } from '@/lib/utils'
import { useAsciiAnime } from './ascii-renderer'

// AI SaaS Platform: tenant table rendered INSIDE a CRT/TV bezel. The TV
// chrome (top + bottom rails, side bars, base stand) frames the table
// so the visual reads as "data on a screen". Inside the screen, every
// `|` and `+` of the table aligns to fixed column positions for clean
// grid look.

const COLS = 58
const ROWS = 26

// Table column separators (cols within the screen interior).
// Screen interior spans cols 2..49 (inside front bezel). 3D side panel
// extends from cols 52..57.
// STATUS widened (was 31..39 → innerWidth 5, truncated `STATUS` to `STATU`).
const SEPS = [3, 8, 20, 30, 40, 48]
const HEADERS = ['ID', 'TENANT', 'KEY', 'STATUS', 'CALLS']
// Front bezel right edge (was the canvas right edge before 3D panel added).
const FRONT_RIGHT = 51

interface Tenant {
  id: string
  name: string
  key: string
  status: string
}

const TENANTS: Tenant[] = [
  { id: '01', name: 'acme.io', key: '0xa1b2', status: 'OK' },
  { id: '02', name: 'brave.co', key: '0xc3d4', status: 'OK' },
  { id: '03', name: 'corp.net', key: '0xe5f6', status: 'OK' },
  { id: '04', name: 'dyna.ai', key: '0x7890', status: '--' },
  { id: '05', name: 'edge.app', key: '0x12ab', status: 'OK' },
  { id: '06', name: 'flux.dev', key: '0xcd34', status: 'OK' },
  { id: '07', name: 'gamma.com', key: '0x56ef', status: 'OK' },
  { id: '08', name: 'helix.io', key: '0x78aa', status: 'OK' },
]

function makeBorderRow(
  cols: number,
  startCol: number,
  endCol: number,
  seps: number[],
  fill: string,
  junction: string,
): string[] {
  const arr = new Array(cols).fill(' ')
  for (let c = startCol; c <= endCol; c++) arr[c] = fill
  for (const s of seps) if (s >= startCol && s <= endCol) arr[s] = junction
  return arr
}

function makeBlankTableRow(
  cols: number,
  seps: number[],
  leftCh = '|',
  rightCh = '|',
): string[] {
  const arr = new Array(cols).fill(' ')
  for (let i = 0; i < seps.length; i++) {
    const s = seps[i]
    if (s < 0 || s >= cols) continue
    if (i === 0) arr[s] = leftCh
    else if (i === seps.length - 1) arr[s] = rightCh
    else arr[s] = '|'
  }
  return arr
}

function placeInColumn(
  row: string[],
  seps: number[],
  colIdx: number,
  text: string,
  align: 'left' | 'right' = 'left',
) {
  const left = seps[colIdx] + 1
  const right = seps[colIdx + 1] - 1
  const innerWidth = right - left - 1
  if (innerWidth <= 0) return
  const trunc = text.slice(0, innerWidth)
  const start = align === 'right' ? right - trunc.length : left + 1
  for (let i = 0; i < trunc.length; i++) {
    const x = start + i
    if (x >= 0 && x < row.length) row[x] = trunc[i]
  }
}

export function TableScanAnime({ className }: { className?: string }) {
  const render = useCallback((t: number, cols: number, rows: number) => {
    const grid: string[][] = []
    for (let r = 0; r < rows; r++) grid.push(new Array(cols).fill(' '))

    // ===== TV chrome (oblique 3D) =====
    // Front face: cols 0..FRONT_RIGHT, with double `||` bezel on each
    // side. Right cabinet (3D side panel) extends cols FRONT_RIGHT+1..cols-1
    // showing the box's depth.
    const TV_TOP = 0
    const TV_BOT = 21
    const SCREEN_LEFT = 0
    const drawRail = (r: number) => {
      // Top/bot rails of the FRONT face only (3D panel has its own).
      for (let c = SCREEN_LEFT; c <= FRONT_RIGHT; c++) grid[r][c] = '='
      grid[r][SCREEN_LEFT] = '+'
      grid[r][SCREEN_LEFT + 1] = '+'
      grid[r][FRONT_RIGHT - 1] = '+'
      grid[r][FRONT_RIGHT] = '+'
    }
    drawRail(TV_TOP)
    drawRail(TV_BOT)
    // Side bars of the front face (double for thickness).
    for (let r = TV_TOP + 1; r < TV_BOT; r++) {
      grid[r][SCREEN_LEFT] = '|'
      grid[r][SCREEN_LEFT + 1] = '|'
      grid[r][FRONT_RIGHT - 1] = '|'
      grid[r][FRONT_RIGHT] = '|'
    }

    // ===== 3D right cabinet (oblique side panel) =====
    // The right side of the TV box, drawn as a slanted parallelogram so
    // the box reads as a 3D extrusion behind the front face. Top/bottom
    // edges slant up-right with `\` chars; back-right wall is a vertical
    // `|`. Connects to the front bezel's right-side `++` corners.
    const PANEL_DEPTH_X = 4 // horizontal offset of back-right edge
    const PANEL_DEPTH_Y = 2 // vertical offset (up) of back-right edge
    // Top edge of the cabinet — slanting up-right from front-top-right.
    for (let i = 1; i <= PANEL_DEPTH_X; i++) {
      const x = FRONT_RIGHT + i
      const y = TV_TOP - Math.round((i / PANEL_DEPTH_X) * PANEL_DEPTH_Y)
      // The slant goes ABOVE row 0 — keep within bounds by shifting whole
      // canvas rendering, OR clamp slant. Simpler: clamp y to 0.
      const yClamped = Math.max(0, y)
      if (x < cols) grid[yClamped][x] = '\\'
    }
    // Top-right back corner.
    {
      const x = FRONT_RIGHT + PANEL_DEPTH_X + 1
      if (x < cols) grid[0][x] = '+'
    }
    // Back-right wall (vertical) — from top-right-back to bottom-right-back.
    const backX = FRONT_RIGHT + PANEL_DEPTH_X + 1
    for (let r = 1; r < TV_BOT; r++) {
      if (backX < cols) grid[r][backX] = '|'
    }
    // Bottom edge of the cabinet — slanting up-right from front-bot-right.
    for (let i = 1; i <= PANEL_DEPTH_X; i++) {
      const x = FRONT_RIGHT + i
      const y = TV_BOT - Math.round((i / PANEL_DEPTH_X) * PANEL_DEPTH_Y)
      if (x < cols && y >= 0 && y < rows) grid[y][x] = '\\'
    }
    // Bot-right back corner.
    {
      const x = FRONT_RIGHT + PANEL_DEPTH_X + 1
      const y = TV_BOT - PANEL_DEPTH_Y
      if (x < cols && y >= 0 && y < rows) grid[y][x] = '+'
    }

    // TV stand: 2 short legs + base under bezel.
    const STAND_TOP = TV_BOT + 1
    const STAND_BASE = TV_BOT + 3
    const leftLeg = Math.floor(cols * 0.32)
    const rightLeg = Math.floor(cols * 0.68)
    if (STAND_TOP < rows) {
      grid[STAND_TOP][leftLeg] = '|'
      grid[STAND_TOP][leftLeg + 1] = '|'
      grid[STAND_TOP][rightLeg] = '|'
      grid[STAND_TOP][rightLeg + 1] = '|'
    }
    if (STAND_TOP + 1 < rows) {
      grid[STAND_TOP + 1][leftLeg] = '|'
      grid[STAND_TOP + 1][leftLeg + 1] = '|'
      grid[STAND_TOP + 1][rightLeg] = '|'
      grid[STAND_TOP + 1][rightLeg + 1] = '|'
    }
    if (STAND_BASE < rows) {
      const baseStart = leftLeg - 4
      const baseEnd = rightLeg + 5
      for (let c = baseStart; c <= baseEnd; c++) {
        if (c >= 0 && c < cols) grid[STAND_BASE][c] = '='
      }
    }

    // ===== Inside the screen — table =====
    // Screen interior: rows 1..TV_BOT-1, cols 2..cols-3.
    const HEADER_ROW = 3
    const HEAD_SEP = 4
    const TOP_BORDER = 2
    const DATA_START = 5
    const DATA_END = DATA_START + TENANTS.length - 1
    const BOT_BORDER = DATA_END + 1
    const STATUS_ROW = BOT_BORDER + 2
    const PROGRESS_ROW = STATUS_ROW + 1

    const tableLeft = SEPS[0]
    const tableRight = SEPS[SEPS.length - 1]
    const drawTableBorderRow = (r: number) => {
      if (r < 0 || r >= rows) return
      // Preserve the 3D side panel by limiting the row replacement to
      // the front-face cols only.
      const newRow = makeBorderRow(cols, tableLeft, tableRight, SEPS, '-', '+')
      for (let c = 0; c <= FRONT_RIGHT; c++) grid[r][c] = newRow[c]
      // Re-stamp TV front-bezel side bars.
      grid[r][SCREEN_LEFT] = '|'
      grid[r][SCREEN_LEFT + 1] = '|'
      grid[r][FRONT_RIGHT - 1] = '|'
      grid[r][FRONT_RIGHT] = '|'
    }
    drawTableBorderRow(TOP_BORDER)
    drawTableBorderRow(HEAD_SEP)
    drawTableBorderRow(BOT_BORDER)

    const drawDataRowBase = (r: number, leftCh: string, rightCh: string) => {
      if (r < 0 || r >= rows) return
      // Only replace cols 0..FRONT_RIGHT so the 3D side panel stays.
      const row = makeBlankTableRow(cols, SEPS, leftCh, rightCh)
      for (let c = 0; c <= FRONT_RIGHT; c++) grid[r][c] = row[c]
      grid[r][SCREEN_LEFT] = '|'
      grid[r][SCREEN_LEFT + 1] = '|'
      grid[r][FRONT_RIGHT - 1] = '|'
      grid[r][FRONT_RIGHT] = '|'
    }

    drawDataRowBase(HEADER_ROW, '|', '|')
    for (let i = 0; i < HEADERS.length; i++) {
      placeInColumn(grid[HEADER_ROW], SEPS, i, HEADERS[i])
    }

    // Row scan cycle.
    const stepDur = 0.55
    const totalRows = TENANTS.length
    const cycle = (totalRows + 1) * stepDur
    const tt = ((t % cycle) + cycle) % cycle
    const rawScan = Math.floor(tt / stepDur)
    const scanI = Math.max(
      0,
      Math.min(totalRows - 1, isFinite(rawScan) ? rawScan : 0),
    )

    for (let i = 0; i < TENANTS.length; i++) {
      const r = DATA_START + i
      if (r >= rows) break
      const tenant = TENANTS[i]
      const isScan = i === scanI
      const leftCh = isScan ? '>' : '|'
      const rightCh = isScan ? '<' : '|'
      drawDataRowBase(r, leftCh, rightCh)
      const calls = ((Math.sin(t * 0.5 + i * 1.7) + 1) * 1300 + 250) | 0
      placeInColumn(grid[r], SEPS, 0, tenant.id, 'left')
      placeInColumn(grid[r], SEPS, 1, tenant.name, 'left')
      placeInColumn(grid[r], SEPS, 2, tenant.key, 'left')
      placeInColumn(grid[r], SEPS, 3, tenant.status, 'left')
      placeInColumn(grid[r], SEPS, 4, String(calls), 'right')
    }

    // Status text (inside screen).
    if (STATUS_ROW < rows) {
      const tenant = TENANTS[scanI]
      const tag = tenant ? `scan tenant ${tenant.id}` : 'scanning'
      for (let i = 0; i < tag.length; i++) {
        const x = tableLeft + 1 + i
        if (x < tableRight) grid[STATUS_ROW][x] = tag[i]
      }
    }
    if (PROGRESS_ROW < rows) {
      const barLeft = tableLeft + 1
      const barRight = tableRight - 1
      const barW = barRight - barLeft - 1
      const filled = Math.floor(((scanI + 1) / totalRows) * barW)
      grid[PROGRESS_ROW][barLeft] = '['
      grid[PROGRESS_ROW][barRight] = ']'
      for (let i = 0; i < barW; i++) {
        grid[PROGRESS_ROW][barLeft + 1 + i] = i < filled ? '#' : '.'
      }
    }

    return grid.map((r) => r.join('')).join('\n')
  }, [])

  const { frame, ref } = useAsciiAnime(render, COLS, ROWS, 24)

  return (
    <div ref={ref} className={cn('text-current', className)}>
      <pre
        className="whitespace-pre font-mono text-[10px] leading-[1] sm:text-[11px]"
        aria-hidden
      >
        {frame}
      </pre>
    </div>
  )
}
