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
import { type PhalaNode, phalaNodes } from '@/data/phala-nodes'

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

  // Get unique locations
  const locations = Array.from(
    new Set(phalaNodes.map((n) => n.location.city)),
  ).sort()

  // Filter nodes by selected location and type
  const filteredNodes = phalaNodes.filter((node) => {
    const locationMatch = selectedLocation
      ? node.location.city === selectedLocation
      : true
    const typeMatch =
      filterType === 'all'
        ? true
        : filterType === 'GPU'
          ? node.serverType === 'GPU TEE'
          : node.serverType === 'TDX'
    return locationMatch && typeMatch
  })

  // Calculate total stats based on vCPU and GPU requirements
  const totalVCPUs = phalaNodes.reduce((sum, node) => {
    // For CPU nodes, use cores count as vCPUs
    return sum + (node.cores || 0)
  }, 0)

  const totalGPUs = phalaNodes.reduce((sum, node) => {
    // Each GPU node has 8 H200 GPUs
    return sum + (node.gpuCount || 0)
  }, 0)

  const uniqueLocations = new Set(
    phalaNodes.map((n) => `${n.location.city},${n.location.country}`),
  ).size

  return (
    <section className="relative overflow-hidden bg-background py-12 md:py-16">
      <div className="container">
        <div className="mb-8 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-start">
          <div>
            <p className="mb-5 text-muted-foreground text-sm">
              Global infrastructure
            </p>
            <h2 className="cvm-section-title text-foreground">
              Phala Cloud Worldwide Network
            </h2>
          </div>
          <div className="lg:pt-8">
            <p className="max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              Distributed CVM and GPU capacity across multiple continents for
              low-latency confidential compute.
            </p>

            {/* Stats */}
            <div className="mt-6 grid gap-px border border-border bg-border md:grid-cols-3">
              {[
                { label: 'vCPUs', value: totalVCPUs, icon: Cpu },
                { label: 'H200 GPUs', value: totalGPUs, icon: Zap },
                { label: 'locations', value: uniqueLocations, icon: null },
              ].map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.label}
                    className="grid min-h-20 grid-cols-[32px_1fr] items-center gap-3 bg-background p-3"
                  >
                    <div className="flex size-8 items-center justify-center bg-primary/10 text-primary">
                      {Icon ? (
                        <Icon className="size-4" />
                      ) : (
                        <span className="font-mono text-base">◎</span>
                      )}
                    </div>
                    <div>
                      <p className="text-2xl leading-none text-foreground">
                        {item.value}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {item.label}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Globe and Controls Layout */}
        <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.48fr)_minmax(300px,0.52fr)] lg:gap-8">
          {/* Globe.gl Globe */}
          <div
            className="relative aspect-[1.55/1] w-full overflow-hidden border border-border bg-background"
            suppressHydrationWarning
          >
            <GlobeErrorBoundary>
              <ReactGlobeNetwork
                nodes={phalaNodes}
                onNodeClick={(node) => {
                  console.log('onNodeClick called with:', node)
                  setSelectedNode(node)
                  setSelectedNodeName(node.name)
                  setSelectedLocation(node.location.city)
                }}
                onGlobeReady={handleGlobeReady}
              />
            </GlobeErrorBoundary>
          </div>

          {/* Right Side Panel - Same height as globe */}
          <div className="flex h-[360px] flex-col gap-4 md:h-[420px] lg:h-[390px]">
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
                    {selectedNode.gpuCount && (
                      <div>
                        <p className="text-sm text-muted-foreground">GPUs</p>
                        <p className="font-medium">
                          {selectedNode.gpuType} × {selectedNode.gpuCount}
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
                        <Button variant="outline" size="sm" className="h-8 gap-2 rounded-none bg-background">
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
                  <div className="max-h-[300px] overflow-y-auto border border-border bg-border md:max-h-[332px]">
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
                            {countryFlags[node.location.countryCode]}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="truncate text-sm leading-5">
                              {node.productName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {node.location.city}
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
                          {node.cores && ` / ${node.cores} cores`}
                          {node.gpuCount &&
                            ` / ${node.gpuType} x${node.gpuCount}`}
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
