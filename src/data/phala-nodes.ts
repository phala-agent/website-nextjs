export type PhalaNodeStatus =
  | 'active'
  | 'maintenance'
  | 'online'
  | 'offline'
  | 'deleted'

export interface PhalaNode {
  name: string
  host: string
  productName: string
  serverType: 'TDX' | 'GPU TEE'
  hardware: string
  allowed: boolean
  cores?: number
  gpuCount?: number
  gpuType?: string
  ram: string
  location: {
    region: string
    city: string
    country: string
    countryCode: string
    lat: number
    lon: number
  }
  remark?: string
  status: PhalaNodeStatus
}

export interface PhalaGpuTeepod {
  teepod: string
  host: string
  region: string
  gpuCount: number
  gpuType: string
  productId: string
  cpuModel: string
  status: PhalaNodeStatus
}

const locations = {
  'US-WEST-1': {
    region: 'US-WEST-1',
    city: 'US West',
    country: 'United States',
    countryCode: 'US',
    lat: 37.5297,
    lon: -122.0402,
  },
  'US-EAST-1': {
    region: 'US-EAST-1',
    city: 'US East',
    country: 'United States',
    countryCode: 'US',
    lat: 38.958,
    lon: -77.3592,
  },
  'IN-DL-1': {
    region: 'IN-DL-1',
    city: 'New Delhi',
    country: 'India',
    countryCode: 'IN',
    lat: 28.5264,
    lon: 77.2888,
  },
  'EU-WEST-1': {
    region: 'EU-WEST-1',
    city: 'EU West',
    country: 'United Kingdom',
    countryCode: 'GB',
    lat: 51.4409,
    lon: 0.0985,
  },
  'FR-PARIS-1': {
    region: 'FR-PARIS-1',
    city: 'Paris',
    country: 'France',
    countryCode: 'FR',
    lat: 48.8566,
    lon: 2.3522,
  },
  unassigned: {
    region: '',
    city: 'Unassigned',
    country: 'Unassigned',
    countryCode: '',
    lat: 0,
    lon: 0,
  },
} as const

const gpuTeepodByName = new Map([
  ['gpu-in1', { gpuCount: 8, gpuType: 'H200' }],
  ['gpu-in2', { gpuCount: 8, gpuType: 'H200' }],
  ['gpu-use1', { gpuCount: 8, gpuType: 'H200' }],
  ['gpu-use2', { gpuCount: 8, gpuType: 'H200' }],
  ['gpu-use3', { gpuCount: 8, gpuType: 'H200' }],
])

function node(
  name: string,
  host: string,
  region: keyof typeof locations | '',
  allowed: boolean,
  cpuModel: string,
  cores: number | undefined,
  ramGb: number | undefined,
  status: PhalaNodeStatus,
): PhalaNode {
  const gpu = gpuTeepodByName.get(name)
  const location = region ? locations[region] : locations.unassigned

  return {
    name,
    host,
    productName: name,
    serverType: gpu ? 'GPU TEE' : 'TDX',
    hardware: cpuModel || 'Unknown CPU model',
    allowed,
    cores,
    gpuCount: gpu?.gpuCount,
    gpuType: gpu?.gpuType,
    ram: ramGb ? `${ramGb.toLocaleString()} GB` : 'unknown',
    location,
    status,
  }
}

export const phalaNodes: PhalaNode[] = [
  node(
    'gpu-04',
    'tdx-gpu4.phala.systems:9980',
    '',
    true,
    'Intel Xeon Platinum 8558',
    192,
    2147,
    'deleted',
  ),
  node(
    'gpu-08',
    'tdx-gpu8.phala.systems:9980',
    '',
    true,
    'Intel Xeon Platinum 8558',
    192,
    2147,
    'deleted',
  ),
  node(
    'gpu-in1',
    'tdx-in1.phala.systems:9980',
    'IN-DL-1',
    true,
    'Intel Xeon Platinum 8580',
    240,
    3041,
    'active',
  ),
  node(
    'gpu-in2',
    'tdx-in2.phala.systems:9980',
    'IN-DL-1',
    true,
    'Intel Xeon Platinum 8580',
    240,
    3166,
    'active',
  ),
  node(
    'gpu-use1',
    'tdx-use1.phala.systems:9980',
    'US-EAST-1',
    true,
    'Intel Xeon Platinum 8592+',
    256,
    2109,
    'active',
  ),
  node(
    'gpu-use2',
    'tdx-use2.phala.systems:9980',
    'US-EAST-1',
    true,
    'Intel Xeon Platinum 8592+',
    256,
    2109,
    'active',
  ),
  node(
    'gpu-use3',
    'tdx-use3.phala.systems:9980',
    'US-EAST-1',
    true,
    'Intel Xeon Platinum 8592+',
    256,
    2109,
    'active',
  ),
  node(
    'miner-f95319',
    '',
    'IN-DL-1',
    true,
    'Intel Xeon Platinum 8580',
    240,
    3114,
    'deleted',
  ),
  node(
    'near-h200-node1',
    '',
    '',
    true,
    'Intel Xeon Platinum 8568Y+',
    192,
    3114,
    'deleted',
  ),
  node(
    'prod1',
    'tdx-prod1.phala.systems:9980',
    'US-EAST-1',
    true,
    'Intel Xeon Gold 6554S',
    144,
    263,
    'active',
  ),
  node(
    'prod10',
    'tdx-prod10.phala.systems:9980',
    'FR-PARIS-1',
    true,
    'Intel Xeon Gold 5515+',
    32,
    263,
    'active',
  ),
  node(
    'prod11',
    'tdx-prod11.phala.systems:9980',
    'US-WEST-1',
    true,
    'Intel Xeon Gold 6530',
    128,
    1056,
    'active',
  ),
  node(
    'prod12',
    'tdx-prod12.phala.systems:9980',
    'US-WEST-1',
    true,
    'Intel Xeon Gold 6530',
    128,
    1056,
    'active',
  ),
  node(
    'prod2',
    'tdx-prod2.phala.systems',
    'US-WEST-1',
    true,
    'Intel Xeon Gold 5512U',
    56,
    792,
    'active',
  ),
  node(
    'prod3',
    'tdx-prod3.phala.systems:9980',
    'US-WEST-1',
    true,
    'Intel Xeon 6780E',
    288,
    3170,
    'active',
  ),
  node(
    'prod4',
    'tdx-prod4.phala.systems',
    'US-WEST-1',
    true,
    'Intel Xeon Gold 6530',
    128,
    1056,
    'active',
  ),
  node(
    'prod5',
    'tdx-prod5.phala.systems',
    'US-WEST-1',
    true,
    'Intel Xeon 6710E',
    128,
    2111,
    'active',
  ),
  node(
    'prod6',
    'tdx-prod6.phala.systems',
    'EU-WEST-1',
    true,
    'Intel Xeon Gold 6554S',
    144,
    528,
    'active',
  ),
  node(
    'prod7',
    'tdx-prod7.phala.systems:9980',
    'US-WEST-1',
    true,
    'Intel Xeon 6710E',
    128,
    3170,
    'active',
  ),
  node(
    'prod8',
    'tdx-prod8.phala.systems:9980',
    '',
    true,
    'Intel Xeon 6780E',
    288,
    1507,
    'deleted',
  ),
  node(
    'prod9',
    'tdx-prod9.phala.systems:9980',
    'US-WEST-1',
    true,
    'Intel Xeon 6710E',
    128,
    3137,
    'active',
  ),
  node(
    'tdxlab-testnet',
    '',
    'US-WEST-1',
    true,
    '',
    undefined,
    undefined,
    'active',
  ),
]

export const phalaGpuTeepods: PhalaGpuTeepod[] = [
  {
    teepod: 'gpu-in1',
    host: 'tdx-in1.phala.systems:9980',
    region: 'IN-DL-1',
    gpuCount: 8,
    gpuType: 'H200',
    productId: '10de:2335',
    cpuModel: 'Intel Xeon Platinum 8580',
    status: 'maintenance',
  },
  {
    teepod: 'gpu-in2',
    host: 'tdx-in2.phala.systems:9980',
    region: 'IN-DL-1',
    gpuCount: 8,
    gpuType: 'H200',
    productId: '10de:2335',
    cpuModel: 'Intel Xeon Platinum 8580',
    status: 'online',
  },
  {
    teepod: 'miner-f95319',
    host: 'f95319.deepstack.cloud:9082',
    region: 'IN-DL-1',
    gpuCount: 8,
    gpuType: 'H200',
    productId: '10de:2335',
    cpuModel: 'Intel Xeon Platinum 8580',
    status: 'deleted',
  },
  {
    teepod: 'gpu-use1',
    host: 'tdx-use1.phala.systems:9980',
    region: 'US-EAST-1',
    gpuCount: 8,
    gpuType: 'H200',
    productId: '10de:2335',
    cpuModel: 'Intel Xeon Platinum 8592+',
    status: 'online',
  },
  {
    teepod: 'gpu-use2',
    host: 'tdx-use2.phala.systems:9980',
    region: 'US-EAST-1',
    gpuCount: 8,
    gpuType: 'H200',
    productId: '10de:2335',
    cpuModel: 'Intel Xeon Platinum 8592+',
    status: 'online',
  },
  {
    teepod: 'gpu-use3',
    host: 'tdx-use3.phala.systems:9980',
    region: 'US-EAST-1',
    gpuCount: 8,
    gpuType: 'H200',
    productId: '10de:2335',
    cpuModel: 'Intel Xeon Platinum 8592+',
    status: 'online',
  },
  {
    teepod: 'gpu04',
    host: 'tdx-gpu4.phala.systems:9980',
    region: 'US-WEST-1',
    gpuCount: 8,
    gpuType: 'H200',
    productId: '10de:2335',
    cpuModel: 'Intel Xeon Platinum 8558',
    status: 'deleted',
  },
  {
    teepod: 'gpu08',
    host: 'tdx-gpu8.phala.systems:9980',
    region: 'US-WEST-1',
    gpuCount: 8,
    gpuType: 'H200',
    productId: '10de:2335',
    cpuModel: 'Intel Xeon Platinum 8558',
    status: 'deleted',
  },
]

const visibleNodes = phalaNodes.filter(
  (node) => node.location.region && node.allowed && node.status === 'active',
)

export const phalaNetworkMetrics = {
  totalNodeRows: phalaNodes.length,
  allowedNamedNodes: visibleNodes.length,
  totalVCPUs: visibleNodes.reduce((sum, node) => sum + (node.cores || 0), 0),
  gpuTeepods: phalaGpuTeepods.length,
  gpuDevices: phalaGpuTeepods.reduce(
    (sum, teepod) => sum + teepod.gpuCount,
    0,
  ),
  namedRegions: new Set(
    phalaNodes
      .filter((node) => node.location.region)
      .map((node) => node.location.region),
  ).size,
}
