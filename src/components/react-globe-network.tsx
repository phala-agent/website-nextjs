'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Globe from 'react-globe.gl'

import type { PhalaNode } from '@/data/phala-nodes'

interface ReactGlobeNetworkProps {
  nodes: PhalaNode[]
  onNodeClick?: (node: PhalaNode) => void
  onGlobeReady?: (globe: any) => void
}

export function ReactGlobeNetwork({
  nodes,
  onNodeClick,
  onGlobeReady,
}: ReactGlobeNetworkProps) {
  const globeRef = useRef<any>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const didNotifyReadyRef = useRef(false)
  const [countriesData, setCountriesData] = useState<any>({ features: [] })
  const [isMounted, setIsMounted] = useState(false)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!containerRef.current) return

    const updateDimensions = () => {
      if (!containerRef.current) return

      const { width, height } = containerRef.current.getBoundingClientRect()
      setDimensions((current) => {
        if (current.width === width && current.height === height) {
          return current
        }
        return { width, height }
      })
    }

    updateDimensions()
    const observer = new ResizeObserver(updateDimensions)
    observer.observe(containerRef.current)

    return () => observer.disconnect()
  }, [isMounted])

  useEffect(() => {
    if (!isMounted) return

    let cancelled = false
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 2500)

    fetch(
      'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson',
      { signal: controller.signal },
    )
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setCountriesData(data)
      })
      .catch(() => {
        if (!cancelled) setCountriesData({ features: [] })
      })

    return () => {
      cancelled = true
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [isMounted])

  useEffect(() => {
    if (!globeRef.current || !onGlobeReady) return
    if (didNotifyReadyRef.current) return

    didNotifyReadyRef.current = true
    globeRef.current.pointOfView({ lat: 22, lng: 10, altitude: 1.95 }, 0)
    onGlobeReady(globeRef.current)
  }, [onGlobeReady, countriesData])

  const { arcData, countryNodeMap, markersData, ringsData } = useMemo(() => {
    const GPU_TO_VCPU_RATIO = 200

    const nodesByLocation = new Map<string, PhalaNode[]>()
    nodes.forEach((node) => {
      const key = `${node.location.city}-${node.location.countryCode}`
      const group = nodesByLocation.get(key) || []
      group.push(node)
      nodesByLocation.set(key, group)
    })

    const locationMeta = new Map<string, any>()
    nodesByLocation.forEach((locationNodes, key) => {
      const hasGPU = locationNodes.some((n) => n.serverType === 'GPU TEE')
      const gpuCount = locationNodes
        .filter((n) => n.serverType === 'GPU TEE')
        .reduce((sum, n) => sum + (n.gpuCount || 0), 0)
      const vcpuCount = locationNodes
        .filter((n) => n.serverType !== 'GPU TEE')
        .reduce((sum, n) => sum + (n.cores || 0), 0)

      locationMeta.set(key, {
        city: locationNodes[0].location.city,
        countryCode: locationNodes[0].location.countryCode,
        lat: locationNodes[0].location.lat,
        lon: locationNodes[0].location.lon,
        hasGPU,
        gpuCount,
        vcpuCount,
        equivalentVCPUs: gpuCount * GPU_TO_VCPU_RATIO + vcpuCount,
        nodes: locationNodes,
        color: hasGPU ? '#aabbff' : '#c5ff2e',
      })
    })

    const nextCountryNodeMap = new Map<string, any>()
    locationMeta.forEach((meta) => {
      const countryCode = meta.countryCode
      if (!nextCountryNodeMap.has(countryCode)) {
        nextCountryNodeMap.set(countryCode, {
          hasGPU: false,
          hasCPU: false,
          locations: [],
        })
      }
      const countryData = nextCountryNodeMap.get(countryCode)!
      if (meta.hasGPU) countryData.hasGPU = true
      if (!meta.hasGPU) countryData.hasCPU = true
      countryData.locations.push(meta)
    })

    const nextMarkersData = Array.from(locationMeta.values())

    const nextRingsData = nextMarkersData.map((loc) => ({
      lat: loc.lat,
      lng: loc.lon,
      maxR: 5,
      propagationSpeed: 2,
      repeatPeriod: 2000,
      color: loc.color,
    }))

    const nextArcData: any[] = []
    const locations = Array.from(locationMeta.values())
    locations.forEach((sourceLocation, sourceIndex) => {
      const targetCount = Math.min(3, locations.length - 1)
      const targets = locations
        .filter((loc) => loc !== sourceLocation)
        .slice(sourceIndex % Math.max(1, locations.length - 1))
        .concat(locations.filter((loc) => loc !== sourceLocation))
        .slice(0, targetCount)

      targets.forEach((targetLocation) => {
        nextArcData.push({
          startLat: sourceLocation.lat,
          startLng: sourceLocation.lon,
          endLat: targetLocation.lat,
          endLng: targetLocation.lon,
          color: sourceLocation.hasGPU
            ? ['#aabbff', '#8b9fe0']
            : ['#c5ff2e', '#7aaa00'],
        })
      })
    })

    return {
      arcData: nextArcData,
      countryNodeMap: nextCountryNodeMap,
      markersData: nextMarkersData,
      ringsData: nextRingsData,
    }
  }, [nodes])

  if (!isMounted) {
    return (
      <div
        ref={containerRef}
        className="flex h-full w-full items-center justify-center bg-muted/20"
      >
        <div className="text-muted-foreground">Loading globe...</div>
      </div>
    )
  }

  if (dimensions.width === 0 || dimensions.height === 0) {
    return (
      <div
        ref={containerRef}
        className="flex h-full w-full items-center justify-center bg-muted/20"
      >
        <div className="text-muted-foreground">Initializing...</div>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="h-full w-full">
      <Globe
        ref={globeRef}
        width={dimensions.width}
        height={dimensions.height}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-night.jpg"
        hexPolygonsData={countriesData?.features}
        hexPolygonResolution={3}
        hexPolygonMargin={0.3}
        hexPolygonColor={(d: any) => {
          let countryCode = d.properties.ISO_A2
          if (countryCode === '-99' && d.properties.ADMIN === 'France') {
            countryCode = 'FR'
          }
          const nodeData = countryNodeMap.get(countryCode)
          if (!nodeData) return '#5c6059'
          return nodeData.hasGPU ? '#aabbff' : '#c5ff2e'
        }}
        htmlElementsData={markersData}
        htmlLat={(d: any) => d.lat}
        htmlLng={(d: any) => d.lon}
        htmlElement={(d: any) => {
          const wrapper = document.createElement('div')
          wrapper.style.width = '40px'
          wrapper.style.height = '40px'
          wrapper.style.display = 'flex'
          wrapper.style.alignItems = 'center'
          wrapper.style.justifyContent = 'center'
          wrapper.style.cursor = 'pointer'

          const el = document.createElement('div')
          el.style.width = '16px'
          el.style.height = '16px'
          el.style.borderRadius = '50%'
          el.style.backgroundColor = d.color
          el.style.border = '2px solid white'
          el.style.boxShadow = `0 0 15px ${d.color}`
          el.style.pointerEvents = 'none'

          wrapper.appendChild(el)
          wrapper.addEventListener('click', (e) => {
            e.stopPropagation()
            if (onNodeClick && d.nodes[0]) {
              onNodeClick(d.nodes[0])
            }
          })
          return wrapper
        }}
        ringsData={ringsData}
        ringColor={(d: any) => d.color}
        ringMaxRadius="maxR"
        ringPropagationSpeed="propagationSpeed"
        ringRepeatPeriod="repeatPeriod"
        arcsData={arcData}
        arcColor="color"
        arcDashLength={0.4}
        arcDashGap={0.2}
        arcDashAnimateTime={2000}
        arcStroke={0.5}
        arcAltitude={0.3}
      />
    </div>
  )
}
