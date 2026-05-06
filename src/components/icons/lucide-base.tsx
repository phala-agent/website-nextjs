import type { LucideProps } from 'lucide-react'

// Restyle defaults that turn lucide's rounded/2px stroke into the v3
// schematic look: square caps, miter joins, 1.5px stroke. Pass-through to any
// lucide-react component via `<Cpu {...lucideRestyle} />` or merged into a
// wrapper.
export const lucideRestyle = {
  strokeLinecap: 'square',
  strokeLinejoin: 'miter',
  strokeWidth: 1.25,
} satisfies Partial<LucideProps>

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

export const sizeMap: Record<IconSize, number> = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
  '2xl': 48,
}
