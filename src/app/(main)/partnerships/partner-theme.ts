export interface PartnerTone {
  accent: string
  background: string
  hover: string
  text: string
  border: string
}

const tagTones: Record<string, PartnerTone> = {
  AI: {
    accent: '#c5ff2e',
    background: '#edffad',
    hover: '#f4ffd8',
    text: '#070908',
    border: '#b6f61e',
  },
  GPU: {
    accent: '#dcecff',
    background: '#eef5ff',
    hover: '#eef5ff',
    text: '#13263a',
    border: '#b8cbea',
  },
  Data: {
    accent: '#918df0',
    background: '#eeeefe',
    hover: '#f1efff',
    text: '#17163f',
    border: '#b9b5ff',
  },
  Agent: {
    accent: '#111510',
    background: '#111510',
    hover: '#eceee7',
    text: '#ffffff',
    border: '#111510',
  },
  Security: {
    accent: '#df842a',
    background: '#fff0df',
    hover: '#fff4e8',
    text: '#2b1707',
    border: '#e5aa6a',
  },
  Blockchain: {
    accent: '#101310',
    background: '#e9ebe3',
    hover: '#eceee7',
    text: '#101310',
    border: '#b8bbb0',
  },
  Privacy: {
    accent: '#dcecff',
    background: '#eef5ff',
    hover: '#eef5ff',
    text: '#13263a',
    border: '#b8cbea',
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
