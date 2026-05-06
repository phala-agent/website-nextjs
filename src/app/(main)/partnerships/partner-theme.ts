export interface PartnerTone {
  accent: string
  background: string
  hover: string
  text: string
  border: string
}

// Unified palette: every tag tone is built from base (greige), primary (lime),
// or phala-blue. Categories that previously used purple/orange now reuse
// neutral or blue tones.
const tagTones: Record<string, PartnerTone> = {
  AI: {
    accent: '#c5ff2e', // primary-300 (lime)
    background: '#edffad', // primary-100
    hover: '#f4ffd8', // primary-50
    text: '#070908',
    border: '#c5ff2e',
  },
  GPU: {
    accent: '#aabbff', // phala-blue-300
    background: '#f0f2ff', // phala-blue-50
    hover: '#d5dbf8', // phala-blue-100
    text: '#2d3250', // phala-blue-900
    border: '#bfc8f0', // phala-blue-200
  },
  Data: {
    accent: '#8b9fe0', // phala-blue-400
    background: '#f0f2ff',
    hover: '#d5dbf8',
    text: '#2d3250',
    border: '#aabbff',
  },
  Agent: {
    accent: '#070908', // base-1000
    background: '#070908',
    hover: '#f7f8f3',
    text: '#ffffff',
    border: '#070908',
  },
  Security: {
    accent: '#6b80cc', // phala-blue-500
    background: '#f0f2ff',
    hover: '#d5dbf8',
    text: '#2d3250',
    border: '#8b9fe0',
  },
  Blockchain: {
    accent: '#070908',
    background: '#f7f8f3',
    hover: '#d8d6cc',
    text: '#070908',
    border: '#d8d6cc',
  },
  Privacy: {
    accent: '#aabbff',
    background: '#f0f2ff',
    hover: '#d5dbf8',
    text: '#2d3250',
    border: '#bfc8f0',
  },
}

const defaultTone: PartnerTone = {
  accent: '#c5ff2e',
  background: '#f7f8f3',
  hover: '#f7f8f3',
  text: '#070908',
  border: '#d8d6cc',
}

const partnerTonePriority = [
  'GPU',
  'Data',
  'Agent',
  'Security',
  'Privacy',
  'Blockchain',
  'AI',
]

export function getTagTone(tag: string): PartnerTone {
  return tagTones[tag] ?? defaultTone
}

export function getPartnerTone(tags: string[]): PartnerTone {
  const prioritizedTag = partnerTonePriority.find((tag) => tags.includes(tag))
  if (prioritizedTag) return getTagTone(prioritizedTag)

  return (
    tags.map(getTagTone).find((tone) => tone !== defaultTone) ?? defaultTone
  )
}
