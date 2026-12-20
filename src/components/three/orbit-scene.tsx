import './quiet-three'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { usePointer } from './use-pointer'

interface SceneProps {
  active: boolean
  onReady: () => void
}

const RINGS = [
  { radius: 2.3, tilt: [1.2, 0.2, 0], speed: 0.22, color: '#8fb0ff', opacity: 0.7 },
  { radius: 2.9, tilt: [0.5, 0.9, 0.3], speed: -0.16, color: '#5a85f5', opacity: 0.85 },
  { radius: 3.6, tilt: [-0.7, 0.3, 1.0], speed: 0.1, color: '#ffffff', opacity: 0.3 },
]

const BELT_RADIUS = 1.75
const BELT_SEGMENTS = 4

/**
 * The scene is composed for a canvas about this many CSS px on its short side (the desktop band). On smaller canvases
 * the camera zooms in by the same ratio, so the globe and the brand belt stay at a readable size instead of
 * shrinking with the screen; the outer rings simply run off the edge.
 */
const REFERENCE_SIZE = 470
const MAX_ZOOM = 1.7

/**
 * The brand name as a horizontal strip, drawn once to an offscreen canvas. Wrapped around an open cylinder it
 * becomes a belt of text that circles the globe. Redrawn when the web font arrives so the first frame never
 * shows the fallback face. The mid royal reads on both the pale light-mode band and the navy dark-mode band.
 */
function makeBrandBeltTexture() {
  const width = 4096
  const height = 256
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const texture = new THREE.CanvasTexture(canvas)
  texture.anisotropy = 8
  texture.colorSpace = THREE.SRGBColorSpace

  const draw = () => {
    const ctx = canvas.getContext('2d')!
    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = '#6f95ff'
    ctx.font = '700 100px "Outfit Variable", Outfit, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const cell = width / BELT_SEGMENTS
    for (let k = 0; k < BELT_SEGMENTS; k++) {
      ctx.fillText('T E K P R E N U E R S', k * cell + cell / 2, height / 2 + 4)
      ctx.fillText('•', k * cell, height / 2 + 4)
    }
    ctx.fillText('•', width, height / 2 + 4)
    texture.needsUpdate = true
  }
  draw()
  void document.fonts?.load('700 100px "Outfit Variable"').then(draw)
  return texture
}

/** Faceted core with orbiting rings and a particle shell: a calm backdrop for the call-to-action band. */
function Orbit({ onReady }: Pick<SceneProps, 'onReady'>) {
  const root = useRef<THREE.Group>(null)
  const core = useRef<THREE.Group>(null)
  const rings = useRef<THREE.Group>(null)
  const belt = useRef<THREE.Group>(null)
  const beltTexture = useMemo(() => makeBrandBeltTexture(), [])
  const pointer = usePointer()
  const smooth = useRef({ x: 0, y: 0 })
  const reported = useRef(false)

  const shell = useMemo(() => {
    const positions = new Float32Array(160 * 3)
    for (let i = 0; i < 160; i++) {
      // Fibonacci sphere keeps the points evenly spread without a random generator.
      const y = 1 - (i / 159) * 2
      const radius = Math.sqrt(1 - y * y)
      const theta = i * 2.399963
      const r = 4.2 + (i % 5) * 0.12
      positions[i * 3] = Math.cos(theta) * radius * r
      positions[i * 3 + 1] = y * r
      positions[i * 3 + 2] = Math.sin(theta) * radius * r
    }
    return positions
  }, [])

  useFrame((state, delta) => {
    if (!reported.current) {
      reported.current = true
      onReady()
    }
    const t = state.clock.elapsedTime
    const zoom = THREE.MathUtils.clamp(REFERENCE_SIZE / Math.min(state.size.width, state.size.height), 1, MAX_ZOOM)
    if (state.camera.zoom !== zoom) {
      state.camera.zoom = zoom
      state.camera.updateProjectionMatrix()
    }
    smooth.current.x = THREE.MathUtils.damp(smooth.current.x, pointer.current.x, 2.5, delta)
    smooth.current.y = THREE.MathUtils.damp(smooth.current.y, pointer.current.y, 2.5, delta)

    if (root.current) {
      root.current.rotation.y = t * 0.12 + smooth.current.x * 0.6
      root.current.rotation.x = smooth.current.y * 0.3
      root.current.scale.setScalar(0.85 + 0.15 * Math.min(1, t / 1.2))
    }
    if (core.current) {
      core.current.rotation.x = t * 0.25
      core.current.rotation.z = t * 0.18
    }
    rings.current?.children.forEach((ring, i) => {
      const config = RINGS[i]
      if (config) ring.rotation.z = t * config.speed
    })
    if (belt.current) belt.current.rotation.y = -t * 0.35
  })

  return (
    <>
      <hemisphereLight args={['#bcd0ff', '#050c2b', 1]} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      <pointLight position={[-4, -2, 3]} intensity={30} distance={14} color="#8fb0ff" />

      <group ref={root}>
        <group ref={core}>
          <mesh>
            <icosahedronGeometry args={[1.2, 1]} />
            <meshStandardMaterial color="#2f5ae0" metalness={0.7} roughness={0.25} flatShading />
          </mesh>
          <mesh scale={1.04}>
            <icosahedronGeometry args={[1.2, 1]} />
            <meshBasicMaterial color="#8fb0ff" wireframe transparent opacity={0.55} />
          </mesh>
        </group>

        <group ref={rings}>
          {RINGS.map((ring) => (
            <group key={ring.radius} rotation={ring.tilt as [number, number, number]}>
              <mesh>
                <torusGeometry args={[ring.radius, 0.016, 12, 160]} />
                <meshBasicMaterial color={ring.color} transparent opacity={ring.opacity} />
              </mesh>
            </group>
          ))}
        </group>

        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[shell, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#8fb0ff" size={0.04} sizeAttenuation transparent opacity={0.7} depthWrite={false} />
        </points>

        {/* The brand belt hugs the globe: tilted like an orbit, spinning on its own axis. The back face is faint so the far side reads as seen through the band. */}
        <group rotation={[0.42, 0, -0.28]}>
          <group ref={belt}>
            <mesh>
              <cylinderGeometry args={[BELT_RADIUS, BELT_RADIUS, (2 * Math.PI * BELT_RADIUS) / 16, 128, 1, true]} />
              <meshBasicMaterial map={beltTexture} transparent side={THREE.FrontSide} depthWrite={false} />
            </mesh>
            <mesh>
              <cylinderGeometry args={[BELT_RADIUS, BELT_RADIUS, (2 * Math.PI * BELT_RADIUS) / 16, 128, 1, true]} />
              <meshBasicMaterial map={beltTexture} transparent opacity={0.3} side={THREE.BackSide} depthWrite={false} />
            </mesh>
          </group>
        </group>
      </group>
    </>
  )
}

export default function OrbitScene({ active, onReady }: SceneProps) {
  const coarse = window.matchMedia('(pointer: coarse)').matches
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, coarse ? 1.25 : 1.75]}
      camera={{ fov: 38, position: [0, 0, 10], near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      resize={{ scroll: false }}
    >
      <Orbit onReady={onReady} />
    </Canvas>
  )
}
