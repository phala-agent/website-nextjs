'use client'

import { ArrowLeft, Cpu, Filter, Zap } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useCallback, useState } from 'react'

import { GlobeErrorBoundary } from '@/components/globe-error-boundary'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  type PhalaNode,
  phalaGpuTeepods,
  phalaNetworkMetrics,
  phalaNodes,
} from '@/data/phala-nodes'

const ReactGlobeNetwork = dynamic(
  () =>
    import('@/components/react-globe-network').then(
      (mod) => mod.ReactGlobeNetwork,
    ),
  { ssr: false },
)

// Country flag emojis
const countryFlags: Record<string, string> = {
  US: '🇺🇸',
  GB: '🇬🇧',
  IN: '🇮🇳',
  FR: '🇫🇷',
}

export function PhalaNodeMap() {
  const [selectedNode, setSelectedNode] = useState<PhalaNode | null>(null)
  const [selectedNodeName, setSelectedNodeName] = useState<string | null>(null)
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null)
  const [filterType, setFilterType] = useState<'all' | 'GPU' | 'CPU'>('all')
  const [globeInstance, setGlobeInstance] = useState<any>(null)
  const handleGlobeReady = useCallback((globe: any) => {
    setGlobeInstance((current: any) => current ?? globe)
  }, [])
  const visibleNodes = phalaNodes.filter(
    (node) => node.location.region && node.allowed && node.status === 'active',
  )

  // Get unique locations
  const locations = Array.from(
    new Set(visibleNodes.map((n) => n.location.region)),
  ).sort()

  // Filter nodes by selected location and type
  const filteredNodes = visibleNodes.filter((node) => {
    const locationMatch = selectedLocation
      ? node.location.region === selectedLocation
      : true
    const typeMatch =
      filterType === 'all'
        ? true
        : filterType === 'GPU'
          ? node.serverType === 'GPU TEE'
          : node.serverType === 'TDX'
    return locationMatch && typeMatch
  })

  return (
    <section className="relative overflow-hidden bg-background py-10 md:py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="mb-6 border-border border-b pb-6">
          <div className="max-w-3xl">
            <p className="mb-5 text-muted-foreground text-sm">
              Global infrastructure
            </p>
            <h2 className="cvm-section-title text-foreground">
              Phala Cloud Worldwide Network
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
              Distributed CVM and GPU capacity across multiple continents for
              low-latency confidential compute.
            </p>
          </div>

          {/* Stats — 3 cells share the dstack guarantees palette
              (lime / dark / light-blue) so they read as visual primitives. */}
          <div className="mt-7 grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] sm:grid-cols-3">
            {[
              {
                label: 'vCPUs',
                value: phalaNetworkMetrics.totalVCPUs,
                icon: Cpu,
                note: `${phalaNetworkMetrics.allowedNamedNodes} allowed nodes`,
                tone: 'bg-primary text-[#070908]',
              },
              {
                label: 'GPU devices',
                value: phalaNetworkMetrics.gpuDevices,
                icon: Zap,
                note: `${phalaNetworkMetrics.gpuTeepods} teepods`,
                tone: 'bg-[#101310] text-white',
              },
              {
                label: 'named regions',
                value: phalaNetworkMetrics.namedRegions,
                icon: null,
                note: `${phalaNetworkMetrics.totalNodeRows} node rows`,
                tone: 'bg-[#d5dbf8] text-[#101310]',
              },
            ].map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.label}
                  className={`flex min-h-32 flex-col justify-between p-5 ${item.tone}`}
                >
                  <div className="flex items-start justify-between">
                    <p className="font-mono text-[11px] uppercase tracking-wider opacity-70">
                      {item.label}
                    </p>
                    {Icon ? (
                      <Icon className="size-5 opacity-75" />
                    ) : (
                      <span className="font-mono text-base opacity-75">◎</span>
                    )}
                  </div>
                  <div>
                    <p className="text-3xl leading-none">{item.value}</p>
                    <p className="mt-2 font-mono text-[11px] opacity-70">
                      {item.note}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Globe and Controls Layout */}
        <div className="mx-auto grid max-w-[1080px] min-w-0 gap-5 lg:grid-cols-[minmax(0,620px)_minmax(280px,1fr)] lg:gap-5">
          {/* Globe.gl Globe — column itself is capped at 620px so the globe
              sphere sits flush left in its column, no auto-margin gutter. */}
          <div
            className="relative aspect-[1.4/1] w-full overflow-hidden border border-border bg-background"
            suppressHydrationWarning
          >
            <GlobeErrorBoundary>
              <ReactGlobeNetwork
                nodes={visibleNodes}
                onNodeClick={(node) => {
                  console.log('onNodeClick called with:', node)
                  setSelectedNode(node)
                  setSelectedNodeName(node.name)
                  setSelectedLocation(node.location.region)
                }}
                onGlobeReady={handleGlobeReady}
              />
            </GlobeErrorBoundary>
          </div>

          {/* Right Side Panel - Same height as globe */}
          <div className="flex h-full min-h-[380px] flex-col gap-4">
            {/* Node Details Card - Always visible, takes full height */}
            <Card className="flex h-full flex-col rounded-none border-border bg-[#f7f8f3] p-3 shadow-none md:p-4">
              {selectedNode ? (
                <>
                  <div className="flex items-center gap-2 mb-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedNode(null)
                        setSelectedNodeName(null)
                      }}
                      className="gap-1"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </Button>
                    <h3 className="text-lg">Node Details</h3>
                  </div>
                  <div className="space-y-3 flex-1 overflow-y-auto">
                    <div>
                      <p className="text-sm text-muted-foreground">Region</p>
                      <p className="font-medium">{selectedNode.location.region}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Product</p>
                      <p className="font-medium">{selectedNode.productName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Hardware</p>
                      <p className="font-medium">{selectedNode.hardware}</p>
                    </div>
                    {selectedNode.cores && (
                      <div>
                        <p className="text-sm text-muted-foreground">Cores</p>
                        <p className="font-medium">{selectedNode.cores}</p>
                      </div>
                    )}
                    {selectedNode.serverType === 'GPU TEE' && (
                      <div>
                        <p className="text-sm text-muted-foreground">
                          GPU teepods
                        </p>
                        <p className="font-medium">
                          {phalaGpuTeepods.filter(
                            (teepod) =>
                              teepod.region === selectedNode.location.region,
                          ).length}{' '}
                          in region
                        </p>
                      </div>
                    )}
                    {selectedNode.gpuCount && (
                      <div>
                        <p className="text-sm text-muted-foreground">GPUs</p>
                        <p className="font-medium">
                          {selectedNode.gpuType} × {selectedNode.gpuCount}
                        </p>
                      </div>
                    )}
                    {selectedNode.serverType === 'GPU TEE' && (
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Product ID
                        </p>
                        <p className="font-mono text-sm">
                          10de:2335
                        </p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm text-muted-foreground">Memory</p>
                      <p className="font-medium">{selectedNode.ram}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium">
                        {selectedNode.location.city},{' '}
                        {selectedNode.location.country}
                      </p>
                    </div>
                    {selectedNode.remark && (
                      <div>
                        <p className="text-sm text-muted-foreground">Notes</p>
                        <p className="font-medium text-sm">
                          {selectedNode.remark}
                        </p>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  {/* Header with Filter */}
                  <div className="mb-3 flex items-center justify-between border-border border-b pb-3">
                    <h3 className="text-lg leading-none">
                      Nodes ({filteredNodes.length})
                    </h3>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 gap-2 rounded-none bg-background"
                        >
                          <Filter className="h-4 w-4" />
                          Filter
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-80" align="end">
                        <div className="space-y-4">
                          {/* Type Filter */}
                          <div>
                            <p className="text-sm font-medium mb-2">
                              Node Type
                            </p>
                            <div className="flex gap-2">
                              <button
                                onClick={() => setFilterType('all')}
                                className={`rounded-[4px] px-4 py-2 text-sm transition-colors ${
                                  filterType === 'all'
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted hover:bg-muted/80'
                                }`}
                              >
                                All
                              </button>
                              <button
                                onClick={() => setFilterType('GPU')}
                                className={`rounded-[4px] px-4 py-2 text-sm transition-colors ${
                                  filterType === 'GPU'
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-muted hover:bg-muted/80'
                                }`}
                              >
                                GPU
                              </button>
                              <button
                                onClick={() => setFilterType('CPU')}
                                className={`rounded-[4px] px-4 py-2 text-sm transition-colors ${
                                  filterType === 'CPU'
                                    ? 'bg-green-400 text-black'
                                    : 'bg-muted hover:bg-muted/80'
                                }`}
                              >
                                CPU
                              </button>
                            </div>
                          </div>

                          {/* Location Filter */}
                          <div>
                            <p className="text-sm font-medium mb-2">Location</p>
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() => setSelectedLocation(null)}
                                className={`rounded-[4px] px-3 py-1 text-sm transition-colors ${
                                  selectedLocation === null
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted hover:bg-muted/80'
                                }`}
                              >
                                All
                              </button>
                              {locations.map((location) => (
                                <button
                                  key={location}
                                  onClick={() => setSelectedLocation(location)}
                                  className={`rounded-[4px] px-3 py-1 text-sm transition-colors ${
                                    selectedLocation === location
                                      ? 'bg-primary text-primary-foreground'
                                      : 'bg-muted hover:bg-muted/80'
                                  }`}
                                >
                                  {location}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Node List */}
                  <div className="max-h-[250px] overflow-y-auto border border-border bg-border md:max-h-[280px]">
                    {filteredNodes.map((node) => (
                      <button
                        key={node.name}
                        onClick={() => {
                          setSelectedNode(node)
                          setSelectedNodeName(node.name)
                          // Rotate globe to node location
                          if (globeInstance) {
                            globeInstance.pointOfView(
                              {
                                lat: node.location.lat,
                                lng: node.location.lon,
                                altitude: 2,
                              },
                              1000,
                            ) // 1000ms transition
                          }
                        }}
                        className={`w-full border-0 border-b border-border p-2.5 text-left transition last:border-b-0 hover:bg-background ${
                          selectedNodeName === node.name
                            ? 'bg-primary/18'
                            : 'bg-[#f7f8f3]'
                        }`}
                      >
                        <div className="mb-1 flex items-center gap-2">
                          <span className="text-base leading-none">
                            {countryFlags[node.location.countryCode] ?? '•'}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="truncate text-sm leading-5">
                              {node.productName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {node.location.region}
                            </p>
                          </div>
                          <Badge
                            variant={
                              node.serverType === 'GPU TEE'
                                ? 'default'
                                : 'secondary'
                            }
                            className="text-xs shrink-0"
                          >
                            {node.serverType === 'GPU TEE' ? 'GPU' : 'CPU'}
                          </Badge>
                        </div>
                        <div className="truncate font-mono text-[11px] text-muted-foreground">
                          {node.hardware}
                          {node.cores && ` / ${node.cores} vCPUs`}
                          {node.gpuCount && ` / ${node.gpuType} x${node.gpuCount}`}
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
