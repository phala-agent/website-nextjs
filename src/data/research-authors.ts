// Maps paper author names to Phala team members so the research pages can reuse
// the team headshots from /public/team (the same assets the About page uses).
// Authors not in this map render as initial monograms and are treated external.

export interface AuthorInfo {
  name: string
  /** Team headshot path under /public, when the author is a Phala member. */
  avatar?: string
  github?: string
  role?: string
  /** True when the author is not a Phala team member (no headshot). */
  external: boolean
}

// Keyed by the exact author string used in research-papers.ts.
// "Shunfan Zhou" is the publishing name for Shelven Zhou (github: shelvenzhou).
const PHALA_AUTHORS: Record<
  string,
  { avatar: string; github?: string; role?: string }
> = {
  'Hang Yin': {
    avatar: '/team/hang-yin/teamhang.jpg',
    github: 'h4x3rotab',
    role: 'Co-founder & CTO',
  },
  'Shunfan Zhou': {
    avatar: '/team/shelven-zhou/teamshelven.jpeg',
    github: 'shelvenzhou',
    role: 'Research',
  },
  'Kevin Wang': {
    avatar: '/team/kevin-wang/teamkevin.png',
    github: 'kvinwang',
    role: 'Core Engineering',
  },
  'Wenfeng Wang': {
    avatar: '/team/wenfeng-wang/teamwenfeng.jpeg',
    github: 'tolak',
    role: 'Core Engineering',
  },
}

export function getAuthor(name: string): AuthorInfo {
  const member = PHALA_AUTHORS[name]
  if (member) return { name, external: false, ...member }
  return { name, external: true }
}

export function getAuthors(names: string[]): AuthorInfo[] {
  return names.map(getAuthor)
}

/** Up to two initials for the monogram fallback. */
export function authorInitials(name: string): string {
  const parts = name
    .replace(/[^\p{L}\s-]/gu, '')
    .split(/[\s-]+/)
    .filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}
