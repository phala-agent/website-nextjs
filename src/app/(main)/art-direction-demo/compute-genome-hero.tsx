'use client'

import {
  Canvas,
  ThreeEvent,
  useFrame,
  useLoader,
  useThree,
} from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import * as THREE from 'three'

import { useWebGLSupport } from '@/components/product/webgl-support'

type ChipAsset = {
  category: 'CPU' | 'GPU' | 'SoC' | 'TPU'
  label: string
  tee: string
  url: string
  vendor: string
}

type SceneChip = ChipAsset & {
  id: string
  kind: 'node' | 'rung'
  position: THREE.Vector3
  quaternion: THREE.Quaternion
  scale: number
}

const brand = '#c5ff2e'
const runCount = 16
const helixRadius = 3.2
const helixPitch = 1.05
const turnPerRung = (Math.PI * 2) / 10.5
const ignoreRaycast = () => undefined

const chipAssets: ChipAsset[] = [
  {
    category: 'GPU',
    label: 'NVIDIA H100 SXM5',
    tee: 'CC Mode (Hopper)',
    url: '/chips_final_webp/nvidia_h100.webp',
    vendor: 'NVIDIA',
  },
  {
    category: 'CPU',
    label: 'Intel Xeon 6980P',
    tee: 'TDX (Granite Rapids)',
    url: '/chips_final_webp/intel_xeon.webp',
    vendor: 'INTEL',
  },
  {
    category: 'GPU',
    label: 'AMD Instinct MI300X',
    tee: 'Infinity Guard',
    url: '/chips_final_webp/amd_instinct.webp',
    vendor: 'AMD',
  },
  {
    category: 'SoC',
    label: 'Apple M4',
    tee: 'Secure Enclave',
    url: '/chips_final_webp/apple_m4.webp',
    vendor: 'APPLE',
  },
  {
    category: 'TPU',
    label: 'Google TPU v5p',
    tee: 'Confidential VM (TPU)',
    url: '/chips_final_webp/google_tpu.webp',
    vendor: 'GOOGLE',
  },
  {
    category: 'GPU',
    label: 'NVIDIA B300 (HGX SXM6)',
    tee: 'CC Mode (Blackwell)',
    url: '/chips_final_webp/nvidia_b300.webp',
    vendor: 'NVIDIA',
  },
  {
    category: 'CPU',
    label: 'Intel Xeon CPU Max 9480',
    tee: 'TDX + SGX',
    url: '/chips_final_webp/intel_xeon_cpu_max.webp',
    vendor: 'INTEL',
  },
  {
    category: 'CPU',
    label: 'AMD EPYC 9654',
    tee: 'SEV-SNP + TDISP',
    url: '/chips_final_webp/amd_epyc.webp',
    vendor: 'AMD',
  },
  {
    category: 'SoC',
    label: 'Apple A17 Pro',
    tee: 'Secure Enclave',
    url: '/chips_final_webp/apple_a17.webp',
    vendor: 'APPLE',
  },
  {
    category: 'TPU',
    label: 'Google TPU v5e',
    tee: 'Confidential VM (TPU)',
    url: '/chips_final_webp/google_tpu_2.webp',
    vendor: 'GOOGLE',
  },
  {
    category: 'GPU',
    label: 'NVIDIA H200 SXM',
    tee: 'CC Mode (Hopper)',
    url: '/chips_final_webp/nvidia_h200.webp',
    vendor: 'NVIDIA',
  },
  {
    category: 'GPU',
    label: 'NVIDIA RTX PRO 6000 Blackwell',
    tee: 'CC Mode (Blackwell)',
    url: '/chips_final_webp/nvidia_rtx.webp',
    vendor: 'NVIDIA',
  },
  {
    category: 'SoC',
    label: 'Apple T2 Security Chip',
    tee: 'Secure Enclave',
    url: '/chips_final_webp/apple_t2.webp',
    vendor: 'APPLE',
  },
]

function helixPosition(index: number, phaseOffset: number) {
  const angle = index * turnPerRung + phaseOffset
  return new THREE.Vector3(
    Math.cos(angle) * helixRadius,
    (index - (runCount - 1) / 2) * helixPitch,
    Math.sin(angle) * helixRadius,
  )
}

function chipQuaternion(position: THREE.Vector3) {
  const radial = new THREE.Vector3(position.x, 0, position.z).normalize()
  const worldUp = new THREE.Vector3(0, 1, 0)
  const xAxis = new THREE.Vector3().crossVectors(worldUp, radial).normalize()
  const yAxis = new THREE.Vector3().crossVectors(radial, xAxis).normalize()
  const matrix = new THREE.Matrix4().makeBasis(xAxis, yAxis, radial)

  return new THREE.Quaternion().setFromRotationMatrix(matrix)
}

function rungQuaternion(index: number) {
  const a = helixPosition(index, 0)
  const b = helixPosition(index, Math.PI)
  const direction = new THREE.Vector3().subVectors(a, b).normalize()
  const up = new THREE.Vector3(0, 1, 0)
  const normal = new THREE.Vector3().crossVectors(direction, up).normalize()
  const matrix = new THREE.Matrix4().makeBasis(direction, up, normal)

  return new THREE.Quaternion().setFromRotationMatrix(matrix)
}

function createChipLayout() {
  const chips: SceneChip[] = []

  for (const strand of [0, 1] as const) {
    const phase = strand === 0 ? 0 : Math.PI
    const offset = strand === 0 ? 0 : 5

    for (let index = 0; index < runCount; index += 1) {
      const asset = chipAssets[(index + offset) % chipAssets.length]
      const position = helixPosition(index, phase)
      const radial = new THREE.Vector3(position.x, 0, position.z).normalize()

      chips.push({
        ...asset,
        id: `node-${strand}-${index}`,
        kind: 'node',
        position: position.clone().add(radial.multiplyScalar(0.02)),
        quaternion: chipQuaternion(position),
        scale: asset.category === 'GPU' ? 1.28 : 1.16,
      })
    }
  }

  for (let index = 0; index < runCount; index += 1) {
    const asset = chipAssets[(index + 9) % chipAssets.length]
    chips.push({
      ...asset,
      id: `rung-${index}`,
      kind: 'rung',
      position: new THREE.Vector3(
        0,
        (index - (runCount - 1) / 2) * helixPitch,
        0,
      ),
      quaternion: rungQuaternion(index),
      scale: asset.category === 'GPU' ? 0.88 : 0.78,
    })
  }

  return chips
}

function createBackboneSegmentGeometry(
  phaseOffset: number,
  segmentIndex: number,
) {
  const points = []
  const chipGap = 0.34

  for (let index = 0; index <= 24; index += 1) {
    const t = segmentIndex + chipGap + (1 - chipGap * 2) * (index / 24)
    const angle = t * turnPerRung + phaseOffset
    points.push(
      new THREE.Vector3(
        Math.cos(angle) * helixRadius,
        (t - (runCount - 1) / 2) * helixPitch,
        Math.sin(angle) * helixRadius,
      ),
    )
  }

  return new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(points),
    24,
    0.072,
    14,
    false,
  )
}

function createRungGeometry(index: number) {
  const a = helixPosition(index, 0)
  const b = helixPosition(index, Math.PI)
  const direction = new THREE.Vector3().subVectors(b, a).normalize()
  const inset = 0.9
  const start = a.clone().add(direction.clone().multiplyScalar(inset))
  const end = b.clone().add(direction.clone().multiplyScalar(-inset))
  const mid = start.clone().lerp(end, 0.5)

  return new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      start,
      mid.clone().add(new THREE.Vector3(0, Math.sin(index * 1.37) * 0.08, 0)),
      end,
    ]),
    16,
    0.04,
    10,
    false,
  )
}

function createRoundedPlate(size: number, radius: number, depth: number) {
  const half = size / 2
  const shape = new THREE.Shape()
  shape.moveTo(-half + radius, -half)
  shape.lineTo(half - radius, -half)
  shape.quadraticCurveTo(half, -half, half, -half + radius)
  shape.lineTo(half, half - radius)
  shape.quadraticCurveTo(half, half, half - radius, half)
  shape.lineTo(-half + radius, half)
  shape.quadraticCurveTo(-half, half, -half, half - radius)
  shape.lineTo(-half, -half + radius)
  shape.quadraticCurveTo(-half, -half, -half + radius, -half)

  const geometry = new THREE.ExtrudeGeometry(shape, {
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.012,
    bevelThickness: 0.012,
    depth,
    steps: 1,
  })
  geometry.translate(0, 0, -depth / 2)

  const uv = geometry.attributes.uv
  const position = geometry.attributes.position
  for (let index = 0; index < position.count; index += 1) {
    uv.setXY(
      index,
      (position.getX(index) + half) / size,
      (position.getY(index) + half) / size,
    )
  }
  uv.needsUpdate = true

  return geometry
}

function DnaLineMaterial({ opacity = 1 }: { opacity?: number }) {
  return (
    <meshPhysicalMaterial
      clearcoat={0.7}
      clearcoatRoughness={0.14}
      color={brand}
      emissive={brand}
      emissiveIntensity={0.72}
      metalness={0}
      opacity={opacity}
      roughness={0.24}
      transparent={opacity < 1}
    />
  )
}

function BackboneSegment({
  index,
  phaseOffset,
}: {
  index: number
  phaseOffset: number
}) {
  const geometry = useMemo(
    () => createBackboneSegmentGeometry(phaseOffset, index),
    [index, phaseOffset],
  )

  return (
    <mesh geometry={geometry} renderOrder={6}>
      <DnaLineMaterial />
    </mesh>
  )
}

function RungWire({ index }: { index: number }) {
  const geometry = useMemo(() => createRungGeometry(index), [index])

  return (
    <mesh geometry={geometry} renderOrder={5}>
      <DnaLineMaterial opacity={0.82} />
    </mesh>
  )
}

function ChipMesh({
  active,
  chip,
  onActivate,
  onHover,
  texture,
}: {
  active: boolean
  chip: SceneChip
  onActivate: (chip: SceneChip) => void
  onHover: (chip: SceneChip | null) => void
  texture: THREE.Texture
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)
  const geometry = useMemo(
    () =>
      createRoundedPlate(
        chip.kind === 'node' ? 1.32 : 0.92,
        chip.kind === 'node' ? 0.08 : 0.06,
        chip.kind === 'node' ? 0.16 : 0.12,
      ),
    [chip.kind],
  )
  const hitGeometry = useMemo(
    () =>
      createRoundedPlate(
        chip.kind === 'node' ? 1.72 : 1.22,
        chip.kind === 'node' ? 0.1 : 0.07,
        0.08,
      ),
    [chip.kind],
  )

  useFrame(() => {
    const mesh = meshRef.current
    const glow = glowRef.current
    if (!mesh) return

    mesh.scale.lerp(new THREE.Vector3(chip.scale, chip.scale, chip.scale), 0.12)
    ;(mesh.material as THREE.MeshPhysicalMaterial).emissiveIntensity +=
      ((active ? 0.75 : 0.42) -
        (mesh.material as THREE.MeshPhysicalMaterial).emissiveIntensity) *
      0.15

    if (glow) {
      glow.scale.copy(mesh.scale).multiplyScalar(active ? 1.18 : 1.08)
      ;(glow.material as THREE.MeshBasicMaterial).opacity +=
        ((active ? 0.22 : 0.035) -
          (glow.material as THREE.MeshBasicMaterial).opacity) *
        0.12
    }
  })

  const handleOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    document.body.style.cursor = 'pointer'
    onHover(chip)
  }

  const handleOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    document.body.style.cursor = ''
    onHover(null)
  }

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    onActivate(chip)
  }

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    onActivate(chip)
  }

  return (
    <group position={chip.position} quaternion={chip.quaternion}>
      <mesh
        geometry={geometry}
        raycast={ignoreRaycast}
        ref={glowRef}
        renderOrder={11}
      >
        <meshBasicMaterial
          blending={THREE.AdditiveBlending}
          color={brand}
          depthWrite={false}
          opacity={0.035}
          transparent
        />
      </mesh>
      <mesh
        geometry={geometry}
        raycast={ignoreRaycast}
        ref={meshRef}
        renderOrder={12}
      >
        <meshPhysicalMaterial
          clearcoat={0.3}
          clearcoatRoughness={0.4}
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={0.42}
          emissiveMap={texture}
          map={texture}
          metalness={0.25}
          roughness={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh
        geometry={hitGeometry}
        onClick={handleClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handleOver}
        onPointerOut={handleOut}
        onPointerOver={handleOver}
        position={[0, 0, 0.08]}
        renderOrder={20}
      >
        <meshBasicMaterial
          color="#ffffff"
          depthWrite={false}
          opacity={0}
          side={THREE.DoubleSide}
          transparent
        />
      </mesh>
    </group>
  )
}

function DnaScene({
  activeChip,
  onActivate,
  onHover,
}: {
  activeChip: SceneChip | null
  onActivate: (chip: SceneChip) => void
  onHover: (chip: SceneChip | null) => void
}) {
  const outerRef = useRef<THREE.Group>(null)
  const axisRef = useRef<THREE.Group>(null)
  const { size, viewport } = useThree()
  const isMobile = size.width < 640
  const chips = useMemo(() => createChipLayout(), [])
  const urls = useMemo(() => chipAssets.map((asset) => asset.url), [])
  const textures = useLoader(THREE.TextureLoader, urls)
  const textureMap = useMemo(() => {
    const map = new Map<string, THREE.Texture>()
    textures.forEach((texture, index) => {
      texture.colorSpace = THREE.SRGBColorSpace
      texture.anisotropy = 4
      map.set(chipAssets[index].url, texture)
    })
    return map
  }, [textures])

  // Anchor the helix's right edge to a safe fraction of the viewport so chips
  // never clip off-screen. The helix has radius 3.2 in unscaled coords; after
  // rotation.z tilt (~-32°), its effective horizontal extent is roughly
  // helixRadius * 1.15 from the cluster center. We solve for the cluster
  // center such that center + extent ≤ rightSafeLimit * halfWidth.
  const halfWidth = viewport.width / 2
  const aspect = viewport.width / viewport.height
  const aspectScale = THREE.MathUtils.clamp((aspect - 0.6) / 1.4, 0, 1)

  useFrame(({ clock, pointer }, delta) => {
    if (!outerRef.current || !axisRef.current) return

    axisRef.current.rotation.y += delta * 0.18
    axisRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.15) * 0.035

    const tilt = isMobile
      ? -0.48
      : THREE.MathUtils.lerp(-0.52, -0.56, aspectScale)
    const baseScale = isMobile
      ? THREE.MathUtils.lerp(0.4, 0.5, aspectScale)
      : THREE.MathUtils.lerp(0.46, 0.68, aspectScale)
    // helixRadius (3.2) scaled and inflated for the diagonal tilt → ≈ 1.15× radius.
    const clusterExtent = 3.2 * 1.15 * baseScale
    // Target the cluster center so its right edge sits at 95% of halfWidth.
    // Keep a hard upper cap at the original desktop value (7.15) so chips
    // don't drift further right than the design intends on ultra-wide screens.
    const baseX = Math.min(halfWidth * 0.95 - clusterExtent, 7.15)
    const baseY = isMobile
      ? -1.02
      : THREE.MathUtils.lerp(-0.4, -0.2, aspectScale)

    outerRef.current.rotation.x = pointer.y * 0.035
    outerRef.current.rotation.y = -0.22 + pointer.x * 0.035
    outerRef.current.rotation.z =
      tilt + Math.sin(clock.elapsedTime * 0.12) * 0.01
    outerRef.current.position.x = baseX + pointer.x * 0.08
    outerRef.current.position.y = baseY
    outerRef.current.scale.setScalar(baseScale)
  })

  return (
    <group ref={outerRef}>
      <group ref={axisRef}>
        {Array.from({ length: runCount - 1 }, (_, index) => (
          <BackboneSegment
            index={index}
            key={`backbone-a-${index}`}
            phaseOffset={0}
          />
        ))}
        {Array.from({ length: runCount - 1 }, (_, index) => (
          <BackboneSegment
            index={index}
            key={`backbone-b-${index}`}
            phaseOffset={Math.PI}
          />
        ))}
        {Array.from({ length: runCount }, (_, index) => (
          <RungWire index={index} key={`wire-${index}`} />
        ))}
        {chips.map((chip) => (
          <ChipMesh
            active={activeChip?.id === chip.id}
            chip={chip}
            key={chip.id}
            onActivate={onActivate}
            onHover={onHover}
            texture={textureMap.get(chip.url) ?? textures[0]}
          />
        ))}
      </group>
    </group>
  )
}

function ComputeGenomeFallback() {
  const fallbackChips = chipAssets.slice(0, 9)

  return (
    <div
      className="absolute inset-0 z-[2] overflow-hidden"
      data-lingo-skip
      translate="no"
    >
      <div className="absolute inset-y-[-12%] right-[-74%] w-[92%] opacity-55 sm:right-[-8%] sm:w-[68%] sm:opacity-100">
        <div className="absolute inset-0 rounded-[50%] border-[18px] border-[#c5ff2e]/35  [clip-path:polygon(8%_0,100%_0,100%_100%,22%_100%)]" />
        <div className="absolute left-[10%] top-[6%] h-[88%] w-[70%] rotate-[17deg] rounded-[50%] border-[28px] border-[#101310]/85 shadow-none" />
        <div className="absolute left-[18%] top-[18%] h-[62%] w-[50%] rotate-[17deg] rounded-[50%] border-[14px] border-[#c5ff2e]/80" />

        {fallbackChips.map((chip, index) => {
          const top = 8 + index * 9.6
          const left = index % 2 === 0 ? 26 + index * 2.2 : 47 + index * 1.4
          const scale = index < 3 ? 1.22 : index < 6 ? 1.02 : 0.86

          return (
            <img
              alt=""
              className="absolute drop-shadow-none"
              key={chip.url}
              src={chip.url}
              style={{
                left: `${left}%`,
                top: `${top}%`,
                transform: `translate(-50%, -50%) rotate(${index * 11 - 28}deg) scale(${scale})`,
                width: index < 2 ? '118px' : '92px',
              }}
            />
          )
        })}
      </div>
      <div className="absolute right-[18%] bottom-[18%] hidden border border-[#c5ff2e]/35 bg-[#070908]/90 px-4 py-3 text-white shadow-none sm:block">
        <div className="demo-mono text-[10px] uppercase tracking-[.2em] text-[#c5ff2e]">
          Secured Hardware
        </div>
        <div className="mt-1 text-[15px]">DNA visual fallback</div>
      </div>
    </div>
  )
}

export function ComputeGenomeHero({
  backgroundColor = '#f7f8f3',
}: {
  backgroundColor?: string
}) {
  const [hoveredChip, setHoveredChip] = useState<SceneChip | null>(null)
  const [pinnedChip, setPinnedChip] = useState<SceneChip | null>(null)
  const webglSupported = useWebGLSupport()
  const activeChip = hoveredChip ?? pinnedChip

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden"
      data-compute-genome-hero
      data-lingo-skip
      translate="no"
      style={{ '--compute-bg': backgroundColor } as CSSProperties}
    >
      <div className="absolute inset-0 bg-[var(--compute-bg)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_73%_43%,rgba(197,255,46,.18),transparent_31%),linear-gradient(90deg,var(--compute-bg)_0%,var(--compute-bg)_43%,rgba(247,248,243,.7)_60%,rgba(247,248,243,.06)_100%)]" />

      {webglSupported === false ? (
        <ComputeGenomeFallback />
      ) : (
        <div className="pointer-events-auto absolute inset-0 z-[2] opacity-[.18] sm:opacity-60 md:opacity-100">
          <Canvas
            camera={{ fov: 38, position: [0, 0, 24] }}
            className="absolute inset-0"
            dpr={[1, 1.35]}
            fallback={<ComputeGenomeFallback />}
            gl={{
              alpha: true,
              antialias: true,
              powerPreference: 'high-performance',
            }}
            onPointerMissed={() => setPinnedChip(null)}
          >
            <ambientLight intensity={0.72} />
            <directionalLight intensity={1.1} position={[6, 8, 10]} />
            <directionalLight
              color="#bfc8f0"
              intensity={0.45}
              position={[-8, -2, -4]}
            />
            <pointLight color={brand} intensity={0.55} position={[0, 0, 6]} />
            <DnaScene
              activeChip={activeChip}
              onActivate={setPinnedChip}
              onHover={setHoveredChip}
            />
          </Canvas>
        </div>
      )}

      {webglSupported !== false && activeChip ? (
        <div className="pointer-events-none absolute right-[28%] bottom-[38%] z-[4] hidden w-[200px] border border-[#c5ff2e]/35 bg-[#070908]/90 p-3 text-white shadow-none sm:block">
          <div className="demo-mono mb-2.5 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[.22em] text-[#c5ff2e]">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-none" />
            Secured Hardware
          </div>
          <div className="text-[14px] font-medium leading-tight">
            {activeChip.label}
          </div>
          <div className="demo-mono mt-2.5 grid grid-cols-[58px_1fr] gap-x-2.5 gap-y-1 text-[10px]">
            <span className="uppercase tracking-[.16em] text-white/45">
              Vendor
            </span>
            <span>{activeChip.vendor}</span>
            <span className="uppercase tracking-[.16em] text-white/45">
              Type
            </span>
            <span>{activeChip.category}</span>
          </div>
          <div className="mt-2.5 border border-[#c5ff2e]/25 bg-primary/[.04] px-2.5 py-2">
            <div className="demo-mono mb-1 text-[10px] uppercase tracking-[.2em] text-[#c5ff2e]/85">
              TEE Type
            </div>
            <div className="text-[12px] font-medium leading-snug">
              {activeChip.tee}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
